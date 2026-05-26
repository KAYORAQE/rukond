import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCartStore = defineStore('cart', () => {
    const cart = ref([]);

    function load() {
        try {
            const raw = localStorage.getItem('cart');
            const parsed = raw ? JSON.parse(raw) : [];
            cart.value = Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.warn('Не удалось загрузить корзину из localStorage', e);
            cart.value = [];
        }
    }

    function save() {
        try {
            localStorage.setItem('cart', JSON.stringify(cart.value || []));
        } catch (e) {
            console.warn('Не удалось сохранить корзину в localStorage', e);
        }
    }

    const products = computed(() => {
        return (cart.value || []).map(item => {
            const id = String(item.id ?? item.product_id ?? item.productId ?? item);
            const qty = Number(item.qty || item.quantity || 1) || 1;
            const title = item.title ?? item.name ?? '';
            const price = Number(item.price ?? item.unit_price ?? 0) || 0;
            const image = item.image ?? item.image_url ?? item.preview_image ?? '';
            return {
                id,
                qty,
                title,
                price,
                image,
                subtotal: price * qty,
            };
        });
    });

    function recalc() {
        // products is computed; recalc triggers via save/load
    }

    // Helper: detect stock for a product id or from a provided product object
    function detectStock(productOrId) {
        try {
            let id = null;
            let fromObj = null;
            if (typeof productOrId === 'object' && productOrId !== null) {
                fromObj = productOrId;
                if (productOrId.id !== undefined) id = String(productOrId.id);
            } else if (productOrId !== undefined && productOrId !== null) {
                id = String(productOrId);
            }

            // prefer explicit fields on object
            if (fromObj) {
                const cand = fromObj.stock ?? fromObj.available ?? fromObj.stock_quantity ?? fromObj.qty_available ?? fromObj.available_qty ?? fromObj.in_stock ?? fromObj.inventory ?? fromObj.stock_level ?? fromObj.quantity_available ?? null;
                if (cand !== undefined && cand !== null) {
                    const n = Number(cand);
                    // Treat zero from an object as non-authoritative (server may omit/zero it).
                    if (Number.isFinite(n) && n > 0) return Math.max(0, Math.floor(n));
                }
            }

            // If no id, nothing else to do
            if (!id) return null;

            // DOM detection (best-effort)
            if (typeof window !== 'undefined' && typeof document !== 'undefined' && document.querySelector) {
                try {
                    const rootSelectors = [`[data-id="${id}"]`, `[data-product-id="${id}"]`];
                    for (let rs of rootSelectors) {
                        const rootEl = document.querySelector(rs);
                        if (!rootEl) continue;
                        const dsVal = rootEl.dataset && (rootEl.dataset.stock || rootEl.dataset.available);
                        if (dsVal !== undefined && dsVal !== null) {
                            const m0 = String(dsVal).match(/(\d+)/);
                            if (m0 && m0[1]) { return Number(m0[1]); }
                        }
                        const childSelectors = ['[data-stock]', '.stock-qty', '.availability', '.product-stock'];
                        for (let cs of childSelectors) {
                            const child = rootEl.querySelector(cs);
                            if (!child) continue;
                            const dsChild = child.dataset && (child.dataset.stock || child.dataset.available);
                            const rawText = dsChild !== undefined && dsChild !== null ? String(dsChild) : (child.textContent || '').trim();
                            // Only accept numeric text when element class suggests it's a stock indicator
                            const classHint = (child.className || '') || '';
                            const hasHintClass = /stock-qty|availability|product-stock/i.test(classHint);
                            const hasKeyword = /в наличии|в наличии:|шт\.?|остат|остаток|available|in stock|pieces|pcs/i.test(rawText);
                            if (!dsChild && !hasHintClass && !hasKeyword) continue;
                            const m = String(rawText).match(/(\d+)/);
                            if (m && m[1]) { return Number(m[1]); }
                        }
                        if (detectedStock !== undefined) break;
                    }

                    // As a last resort, search anywhere for an element with data-stock and matching data-id in same node
                    const candidates = document.querySelectorAll('[data-stock], [data-available]');
                    for (let i = 0; i < candidates.length; i++) {
                        const el = candidates[i];
                        let foundId = null;
                        try {
                            if (el.dataset && (el.dataset.id || el.dataset.productId)) foundId = el.dataset.id || el.dataset.productId;
                            else {
                                const ancestor = el.closest('[data-id], [data-product-id]');
                                if (ancestor && ancestor.dataset) foundId = ancestor.dataset.id || ancestor.dataset.productId;
                            }
                        } catch (ee) { foundId = null; }
                        if (!foundId) continue;
                        if (String(foundId) !== String(id)) continue;
                        const v = el.dataset && (el.dataset.stock || el.dataset.available);
                        const raw = v !== undefined && v !== null ? String(v) : (el.textContent || '').trim();
                        // require either dataset or context keywords to avoid reading prices
                        const hasKeyword = /в наличии|шт\.?|остат|остаток|available|in stock|pieces|pcs/i.test(raw);
                        if (v === undefined && !hasKeyword) continue;
                        const m = String(raw).match(/(\d+)/);
                        if (m && m[1]) { return Number(m[1]); }
                    }
                } catch (e) { /* ignore */ }
            }
        } catch (e) { /* ignore */ }
        return null;
    }

    function add(productOrId, qty = 1) {
        if (!productOrId) return;
        let id;
        let title = '';
        let price = 0;
        let image = '';
        const DEDUP_MS = 600;
        try {
            if (typeof window !== 'undefined' && !window.__recent_cart_adds__) window.__recent_cart_adds__ = {};
        } catch (e) {}
        if (typeof productOrId === 'object' && productOrId.id !== undefined) {
            id = String(productOrId.id);
            title = productOrId.title ?? '';
            price = Number(productOrId.price) || 0;
            image = productOrId.image_url ?? productOrId.image ?? '';
        } else {
            id = String(productOrId);
        }
        // If a recent add for this id was recorded, skip to avoid duplicate adds
        try {
            const last = (typeof window !== 'undefined' && window.__recent_cart_adds__ && window.__recent_cart_adds__[String(id)]) || 0;
            if (last && (Date.now() - last) < DEDUP_MS) {
                // send blocked event so UI can explain why (too-fast clicks)
                try {
                    if (typeof window !== 'undefined') {
                        window.dispatchEvent(new CustomEvent('cart-item-add-blocked', { detail: { id: String(id), reason: 'debounce', message: 'Вы слишком быстро кликаете — пожалуйста, подождите.' } }));
                    }
                } catch (ee) { /* ignore */ }
                return false;
            }
        } catch (e) { /* ignore */ }

        const addQty = Math.max(1, Number(qty) || 1);

        // If caller provided stock/available info on the product object, enforce it here
        let detectedStock = null;
        try {
            if (typeof productOrId === 'object' && productOrId !== null) {
                const cand = productOrId.stock ?? productOrId.available ?? productOrId.stock_quantity ?? productOrId.qty_available ?? productOrId.available_qty;
                if (cand !== undefined && cand !== null) {
                    const n = Number(cand);
                    // Do not trust zero coming from the product object; prefer DOM or other sources.
                    if (Number.isFinite(n) && n > 0) detectedStock = Math.max(0, Math.floor(n));
                }
            }
        } catch (e) { /* ignore */ }

        const existing = cart.value.find(item => String(item.id) === String(id));
        const currentQty = existing ? (Number(existing.qty) || 0) : 0;

        // If not provided by caller, use the centralized detector which inspects both object and DOM
        if (detectedStock === null) {
            try {
                const ds = detectStock(productOrId);
                if (ds !== null && ds !== undefined) detectedStock = ds;
            } catch (e) { /* ignore */ }
        }

        if (detectedStock !== null && detectedStock !== undefined && Number.isFinite(Number(detectedStock))) {
            // Enforce strictly: if detectedStock is known (including 0), do not allow exceeding it
            if ((currentQty + addQty) > Number(detectedStock)) {
                // dispatch an out-of-stock event so UI can show the error toast
                try {
                    if (typeof window !== 'undefined') {
                        const detail = { id: String(id), requested: addQty, current: currentQty, available: Number(detectedStock), title, message: `Доступно: ${Number(detectedStock)} шт., вы попытались добавить ${currentQty + addQty} шт.` };
                        window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail }));
                    }
                } catch (e) { /* ignore */ }
                return false;
            }
        }

        if (existing) {
            existing.qty = Number(existing.qty) + addQty;
        } else {
            // store stock if provided so later operations can also respect it
            const entry = { id: id, qty: addQty, title, price, image };
            if (detectedStock !== null) entry.stock = detectedStock;
            cart.value.push(entry);
        }
        save();
        // mark recent add timestamp so other handlers can dedupe
        try { if (typeof window !== 'undefined' && window.__recent_cart_adds__) window.__recent_cart_adds__[String(id)] = Date.now(); } catch (e) {}
        // emit a global event so UI (toasts) can react to any add
        try {
            if (typeof window !== 'undefined') {
                const detail = { id: String(id), qty: addQty, title, price, image };
                window.dispatchEvent(new CustomEvent('cart-item-added', { detail }));
            }
        } catch (e) { /* ignore */ }
        return true;
    }

    function remove(id) {
        cart.value = cart.value.filter(x => String(x.id) !== String(id));
        save();
    }

    function setQty(id, qty) {
        const idx = cart.value.findIndex(c => String(c.id) === String(id));
        const v = Math.max(1, Number(qty) || 1);

        // Detect stock (prefer stored entry.stock, then DOM/product data)
        let stock = null;
        try {
            if (idx !== -1 && cart.value[idx].stock !== undefined && cart.value[idx].stock !== null) stock = Number(cart.value[idx].stock);
            if (stock === null) stock = detectStock(id);
        } catch (e) { stock = null; }

        if (stock !== null && v > Number(stock)) {
            // dispatch out-of-stock event
            try {
                if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { id: String(id), requested: v, available: stock, message: `Доступно: ${stock} шт., вы попытались установить ${v} шт.` } }));
            } catch (e) {}
            return false;
        }

        if (idx !== -1) {
            cart.value[idx].qty = v;
        } else {
            const entry = { id: id, qty: v };
            if (stock !== null) entry.stock = stock;
            cart.value.push(entry);
        }
        save();
        return true;
    }

    function increase(id) {
        const idx = cart.value.findIndex(c => String(c.id) === String(id));
        if (idx === -1) return false;
        const current = Number(cart.value[idx].qty || 0) || 0;
        const ok = setQty(id, current + 1);
        return ok;
    }

    function decrease(id) {
        const idx = cart.value.findIndex(c => String(c.id) === String(id));
        if (idx !== -1) {
            cart.value[idx].qty = Math.max(1, Number(cart.value[idx].qty || 1) - 1);
            save();
        }
    }

    const totals = computed(() => {
        const subtotal = products.value.reduce((s, p) => s + (Number(p.price) || 0) * (Number(p.qty) || 0), 0);
        const shipping = 0; // delivery excluded from totals
        return {
            subtotal,
            shipping,
            total: subtotal, // do not include shipping
        };
    });

    // Initialize
    load();

    // react to storage changes from other tabs
    if (typeof window !== 'undefined') {
        window.addEventListener('storage', (ev) => {
            if (ev.key === 'cart') load();
        });
    }

    return {
        cart,
        products,
        totals,
        load,
        save,
        add,
        remove,
        setQty,
        increase,
        decrease,
        detectStock,
    };
});
