<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
import '/assets/css/style.css';
import { ref, watch, computed } from 'vue';
import { usePage } from '@inertiajs/inertia-vue3';
import { getBreadcrumbImage } from '../../breadcrumbs';
const page = usePage();
const breadcrumbImage = computed(() => {
    try {
        const server = page.props?.value?.breadcrumbs ?? (window.page && window.page.props && window.page.props.breadcrumbs) ?? null;
        if (server && server['Wishlist/Index']) return server['Wishlist/Index'];
    } catch (e) {}
    return getBreadcrumbImage('Wishlist/Index');
});
import { Link } from '@inertiajs/inertia-vue3';
import { useCartStore } from '../../stores/cart';

let cartStore = null;
try { cartStore = useCartStore(); if (typeof cartStore.load === 'function') cartStore.load(); } catch (e) { cartStore = null; }

// Принимаем список элементов wishlist (массив продуктов) из Laravel контроллера
const props = defineProps({
    wishlist: {
        type: Array,
        default: () => []
    }
});

// Локальная реактивная копия списка для клиентских операций
const displayedWishlist = ref([]);

function normalizeItem(raw) {
    if (!raw) return null;
    // If raw is a numeric id -> return minimal object
    if (typeof raw === 'number' || (typeof raw === 'string' && raw.match(/^\d+$/))) {
        return { id: Number(raw), title: null, price: 0, image_url: null, stock: null, qty: 1 };
    }
    // If raw is Eloquent-like product (object with fields)
    if (typeof raw === 'object') {
        return {
            id: Number(raw.id ?? raw.product_id ?? raw.ID ?? 0),
            title: raw.title ?? raw.name ?? raw.product_name ?? null,
            price: Number(raw.price ?? raw.amount ?? 0) || 0,
                image_url: raw.image_url ?? raw.image ?? (raw.product_images && raw.product_images[0] ? raw.product_images[0].image_url : null),
                stock: raw.count ?? raw.quantity ?? raw.stock ?? raw.available ?? raw.in_stock ?? raw.inventory ?? raw.stock_level ?? raw.quantity_available ?? raw.available_qty ?? null,
            qty: Number(raw.qty ?? 1) || 1,
        };
    }
    return null;
}

// Инициализация displayedWishlist из пропсов
function initDisplayedWishlist(v) {
    const arr = Array.isArray(v) ? v : [];
    displayedWishlist.value = arr.map(normalizeItem).filter(Boolean);
}

// Следим за изменениями пропса
watch(() => props.wishlist, (v) => {
    initDisplayedWishlist(v);
}, { immediate: true });

// Listen for global wishlist updates (dispatched after add/remove)
function onWishlistUpdated(e) {
    const data = e?.detail ?? null;
    if (!data || !Array.isArray(data)) return;
    initDisplayedWishlist(data);
}

if (typeof window !== 'undefined') {
    window.addEventListener('wishlistUpdated', onWishlistUpdated);
}

import { onBeforeUnmount } from 'vue';
// Responsive flag: render a mobile-first wishlist when viewport <= 768px
const isMobile = ref(typeof window !== 'undefined' ? (window.innerWidth <= 768) : false);
function handleResize() {
    if (typeof window === 'undefined') return;
    isMobile.value = window.innerWidth <= 768;
}

onBeforeUnmount(() => {
    if (typeof window !== 'undefined') {
        window.removeEventListener('wishlistUpdated', onWishlistUpdated);
        window.removeEventListener('resize', handleResize);
    }
});

// Fallback: load wishlist from localStorage if server didn't provide items
function loadWishlistFromLocalStorage() {
    try {
        const raw = localStorage.getItem('wishlist');
        let parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) parsed = parsed ? [parsed] : [];
        const items = parsed.map(normalizeItem).filter(Boolean);
        if (items.length) {
            displayedWishlist.value = items;
        }
    } catch (e) {
        // ignore
    }
}

// If server prop was empty, try to populate from localStorage on mount
import { onMounted } from 'vue';
onMounted(() => {
    // wire resize listener and populate wishlist from localStorage if needed
    if (typeof window !== 'undefined') {
        window.addEventListener('resize', handleResize);
        handleResize();
    }

    if (!displayedWishlist.value || displayedWishlist.value.length === 0) {
        loadWishlistFromLocalStorage();
    }
});

function resolveImg(url) {
    if (!url) return '/assets/images/placeholder.png';
    if (typeof url !== 'string') return '/assets/images/placeholder.png';
    const trimmed = url.trim();
    if (trimmed === '') return '/assets/images/placeholder.png';
    if (trimmed.startsWith('http') || trimmed.startsWith('/')) return trimmed;
    if (trimmed.startsWith('storage/')) return `/${trimmed.replace(/^\/+/, '')}`;
    if (trimmed.startsWith('assets/')) return `/${trimmed.replace(/^\/+/, '')}`;
    if (trimmed.startsWith('images/')) return `/assets/images/shop/${trimmed.replace(/^images\//, '')}`;
    if (!trimmed.includes('/')) return `/storage/images/${trimmed}`;
    return `/assets/images/shop/${trimmed.replace(/^\/+/, '')}`;
}

function formatPrice(val) {
    if (val === null || val === undefined || val === '') return '';
    const n = Number(val);
    if (!Number.isFinite(n)) return String(val);
    return n.toFixed(2) + ' ₽';
}

function truncateTitle(value, maxLength = 25) {
    if (value === null || value === undefined) return '';
    const text = String(value).trim();
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength - 1).trimEnd() + '…';
}

// Добавление в корзину (локально) — сохраняем совместимость с существующей логикой
function addToCartFromMain(product) {
    try {
        // Prefer Pinia store for immediate header update
        try {
            if (!cartStore) { cartStore = useCartStore(); if (typeof cartStore.load === 'function') cartStore.load(); }
        } catch (e) { cartStore = null; }

        const id = product?.id ?? String(Math.random());
        const prod = { id: id, title: product?.title ?? product?.name ?? '', price: Number(product?.price) || 0, image: product?.image_url ?? product?.image ?? '' };
        (function(){
            const cand = product?.stock ?? product?.count ?? product?.quantity;
            if (cand !== undefined && cand !== null) {
                const n = Number(cand);
                if (Number.isFinite(n)) prod.stock = Math.max(0, Math.trunc(n));
            }
        })();

        if (cartStore && typeof cartStore.add === 'function') {
            const ok = cartStore.add(prod, 1);
            if (!ok) {
                try { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { id: id, requested: 1 } })); } catch (e) {}
                return;
            }
            try { document.dispatchEvent(new CustomEvent('cart-updated', { detail: cartStore.products })); } catch (e) {}
            return;
        }

        // Fallback: localStorage
        const raw = localStorage.getItem('cart');
        const cart = raw ? JSON.parse(raw) : [];
        const existing = cart.find(i => String(i.id) === String(id));
        if (existing) {
            existing.qty = Number(existing.qty) + 1;
        } else {
            cart.push({ id: id, qty: 1, title: prod.title, price: prod.price, image: prod.image });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        try { document.dispatchEvent(new CustomEvent('cart-updated', { detail: cart })); } catch (e) {}
    } catch (e) {
        console.warn('addToCartFromMain failed', e);
    }
}

// Удаление из wishlist: удаляем локально и пытаемся уведомить сервер
async function removeFromWishlist(id) {
    // Remember previous length before removal (used to validate server response)
    const prevLen = Array.isArray(displayedWishlist.value) ? displayedWishlist.value.length : null;

    // Remove item from the displayed list
    displayedWishlist.value = displayedWishlist.value.filter(i => String(i.id) !== String(id));

    // Build a normalized array from the current displayedWishlist (avoid reparsing raw localStorage)
    try {
        const normalized = displayedWishlist.value.map(item => normalizeItem(item)).filter(Boolean);
        localStorage.setItem('wishlist', JSON.stringify(normalized));
        try { window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: normalized })); } catch(e){}
    } catch (e) {
        console.warn('[wishlist] failed updating localStorage', e);
    }

    // Notify server and reconcile if needed
    try {
        const token = (function(){ try{ const m=document.querySelector('meta[name="csrf-token"]'); return m?m.getAttribute('content'):null;}catch(e){return null;} })();
        const opts = { withCredentials: true };
        if (token) opts.headers = { 'X-CSRF-TOKEN': token };
        const resp = await axios.delete(`/api/wishlist/${id}`, opts);
        if (resp && resp.data && Array.isArray(resp.data.wishlist)) {
            // Only apply server canonical copy if it matches expected count (prevLen - 1)
            const expected = (typeof prevLen === 'number') ? (prevLen - 1) : null;
            const serverCount = resp.data.wishlist.length;
            if (expected === null || serverCount === expected || serverCount > 0) {
                // sync displayedWishlist to server response (server canonical copy)
                initDisplayedWishlist(resp.data.wishlist);
                // update localStorage to server canonical copy (normalized)
                try { localStorage.setItem('wishlist', JSON.stringify(resp.data.wishlist.map(normalizeItem).filter(Boolean))); } catch(e){}
                try { window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: resp.data.wishlist })); } catch(e){}
            } else {
                // server returned unexpected empty wishlist
            }
        }
    } catch (e) {
        console.warn('removeFromWishlist failed', e);
    }
}

// Функция для правильного склонения слова "товара"
function declareItems(count) {
    const n = count % 100;
    if (n >= 11 && n <= 19) return 'товаров';
    const mod = count % 10;
    if (mod === 1) return 'товар';
    if (mod >= 2 && mod <= 4) return 'товара';
    return 'товаров';
}

</script>
<template>
    <PublicLayout>
            <main class="overflow-hidden">
        <section class="breadcrumb-area" data-breadcrumb-key="Wishlist/Index" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                        <div class="breadcrumb-content text-center wow fadeInUp animated">
                            <h2>Избранное</h2>
                            <div class="breadcrumb-menu">
                                <ul>
                                    <li><Link href="/"><i class="flaticon-home pe-2"></i> Главная</Link></li>
                                    <li> <i class="flaticon-next-1"></i> </li>
                                    <li class="active">Избранное</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- Desktop wishlist table (preserved) -->
        <section class="wishlist pt-120 pb-120" v-if="!isMobile">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12 wow fadeInUp animated">
                        <div class="wishlist-table-box">
                            <div class="wishlist-table-outer">
                                <table class="wishlist-table">
                                    <thead class="wishlist-header">
                                        <tr>
                                            <th>Изображение</th>
                                            <th>Наименование</th>
                                            <th>Цена</th>
                                            <th>Наличие</th>
                                            <th>Корзина</th>
                                            <th>Удалить</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="item in displayedWishlist" :key="item.id">
                                            <td>
                                                <div class="wishlist-thumb">
                                                    <Link :href="`/products/${item.id}`" @click.prevent="$inertia.visit(`/products/${item.id}`)">
                                                        <img :src="resolveImg(item.image_url ?? item.image ?? item.preview_image)" :alt="item.title ?? item.name ?? 'Product'">
                                                    </Link>
                                                </div>
                                            </td>
                                            <td>
                                                    <h5>
                                                    <Link
                                                        class="product-name product-title"
                                                        :href="`/products/${item.id}`"
                                                        :title="item.title ?? item.name ?? 'Product'"
                                                        @click.prevent="$inertia.visit(`/products/${item.id}`)">
                                                        {{ truncateTitle(item.title ?? item.name ?? 'Product') }}
                                                    </Link>
                                                </h5>
                                            </td>
                                            <td>
                                                <p class="price">{{ formatPrice(item.price) }}</p>
                                            </td>
                                            <td>
                                                <p class="instock" v-if="Number(item.stock ?? item.quantity ?? item.count ?? item.available ?? item.in_stock ?? item.inventory ?? item.stock_level ?? item.quantity_available ?? item.available_qty) > 0">В наличии</p>
                                                <p class="outstock" v-else>Нет в наличии</p>
                                            </td>
                                            <td class="add-to-cart-btn"> <button type="button" class="btn--primary style2" @click.prevent.stop="addToCartFromMain(item)">Добавить в корзину</button> </td>
                                            <td>
                                                <div class="remove" @click="removeFromWishlist(item.id)"> <i class="flaticon-cross"></i> </div>
                                            </td>
                                        </tr>
                                        <tr v-if="displayedWishlist.length === 0">
                                            <td colspan="6" class="text-center">В списке нет товаров.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Mobile-first wishlist (cards directly inside .wishlist-mobile) -->
        <section class="wishlist-mobile-section pt-60 pb-60" v-if="isMobile">
            <div class="wishlist-mobile">
                <div class="wishlist-card" v-for="item in displayedWishlist" :key="item.id">
                    <div class="card-row">
                        <div class="thumb">
                            <Link :href="`/products/${item.id}`" @click.prevent="$inertia.visit(`/products/${item.id}`)">
                                <img :src="resolveImg(item.image_url ?? item.image ?? item.preview_image)" :alt="item.title ?? item.name ?? 'Product'">
                            </Link>
                        </div>
                        <div class="card-body">
                            <h5 class="card-title"><Link :href="`/products/${item.id}`" @click.prevent="$inertia.visit(`/products/${item.id}`)">{{ item.title ?? item.name ?? 'Product' }}</Link></h5>
                            <p class="price">{{ formatPrice(item.price) }}</p>
                            <p class="instock" v-if="Number(item.stock ?? item.quantity ?? item.count ?? item.available ?? item.in_stock ?? item.inventory ?? item.stock_level ?? item.quantity_available ?? item.available_qty) > 0">В наличии</p>
                            <p class="outstock" v-else>Нет в наличии</p>
                        </div>
                        <div class="card-add-to-cart">
                            <button type="button" class="btn--primary mobile-add" @click.prevent.stop="addToCartFromMain(item)">Добавить в корзину</button>
                            <button type="button" class="mobile-remove" @click.prevent="removeFromWishlist(item.id)" aria-label="Удалить"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
</svg></button>
                        </div>
                    </div>
                </div>

                <div v-if="displayedWishlist.length === 0" class="empty text-center">В списке нет товаров.</div>

                <div v-if="displayedWishlist.length > 0" class="wishlist-info-card">
                    <div class="wishlist-info-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                    </div>
                    <div class="wishlist-info-content">
                        <h3 class="wishlist-info-title">В избранном {{ displayedWishlist.length }} {{ declareItems(displayedWishlist.length) }}</h3>
                        <p class="wishlist-info-subtitle">Не упустите свои любимые десерты!</p>
                    </div>
                </div>
            </div>
        </section>
    </main>
    </PublicLayout>
</template>

<style scoped>

</style>
