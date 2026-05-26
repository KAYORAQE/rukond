<script>
import PublicLayout from '../../Layouts/PublicLayout.vue';

export default {
    components: {
        PublicLayout,
    },
    props: ['products'],
    data() {
        return {
            cart: JSON.parse(localStorage.getItem('cart') || '[]'),
            allProducts: [
                { id: 101, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-09T10:00:00Z', category: '-', is_new: true, discount: '-40%' },
                { id: 102, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-10T12:30:00Z', category: '-', is_new: true },
                { id: 103, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-11-20T08:15:00Z', category: '-', is_new: false },
                { id: 104, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-01T09:00:00Z', category: '-', is_new: false, discount: '-10%' },
                { id: 105, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-11T07:45:00Z', category: '-', is_new: true },
                { id: 106, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-02T11:20:00Z', category: '-', is_new: false },
                { id: 107, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-08T14:00:00Z', category: '-', is_new: false }
            ],
            newArrivals: [],
            windowWidth: typeof window !== 'undefined' ? window.innerWidth : 1600,
            sliderIndex: 0,
            sliderAutoplayTimer: null,
            sliderPointerActive: false,
            sliderPointerId: null,
            sliderPointerStartX: 0,
            sliderPointerCurrentX: 0,
            sliderDragMoved: false,
            isSliderTransitioning: true,
            sliderCardWidth: 0,
            debugSlider: true,
        };
    },
    computed: {
        visibleRelatedCount() {
            if (this.windowWidth < 768) return 2;
            if (this.windowWidth < 1200) return 3;
            return 5;
        },
        relatedProductsBase() {
            return Array.isArray(this.newArrivals) ? this.newArrivals : [];
        },
        relatedBaseCopies() {
            const base = this.relatedProductsBase;
            if (!base.length) return 1;
            return Math.max(1, Math.ceil(this.visibleRelatedCount / base.length));
        },
        relatedCarouselBase() {
            const base = this.relatedProductsBase;
            const copies = this.relatedBaseCopies;
            const result = [];
            for (let i = 0; i < copies; i += 1) {
                result.push(...base);
            }
            return result;
        },
        relatedProductsSlides() {
            const base = this.relatedCarouselBase;
            if (!base.length) return [];
            const prefix = base.slice(-this.visibleRelatedCount);
            const suffix = base.slice(0, this.visibleRelatedCount);
            return [...prefix, ...base, ...suffix];
        },
        firstRelatedIndex() {
            return this.visibleRelatedCount;
        },
        trackStep() {
            if (!this.visibleRelatedCount) return 0;
            const gap = 20;
            if (this.sliderCardWidth > 0) {
                return this.sliderCardWidth + gap;
            }
            if (this.$refs.sliderViewport) {
                return this.$refs.sliderViewport.clientWidth / this.visibleRelatedCount;
            }
            return 0;
        },
        relatedTrackStyle() {
            return {
                transform: `translate3d(-${this.sliderIndex * this.trackStep}px, 0, 0)`,
                transition: this.isSliderTransitioning ? 'transform .45s ease' : 'none',
            };
        },
    },
    watch: {
        relatedProductsSlides: {
            handler(val) {
                if (val.length) {
                    this.$nextTick(() => {
                        this.resetRelatedSliderPosition();
                        this.startRelatedAutoplay();
                    });
                }
            },
            immediate: true,
        },
        visibleRelatedCount: {
            handler() {
                if (this.relatedProductsSlides.length) {
                    this.$nextTick(() => {
                        this.resetRelatedSliderPosition();
                        this.startRelatedAutoplay();
                    });
                }
            },
            immediate: true,
        },
    },
    mounted() {
        if (this.cart && this.cart.length > 0) {
            this.$inertia.visit('/cart');
            return;
        }
        if (this.products && Array.isArray(this.products) && this.products.length) {
            this.populateProductsFromProps();
        }
        this.prepareNewArrivals();
        this.loadWishlistFromStorage();
        this.$nextTick(() => {
            this.updateSliderViewport();
            window.addEventListener('resize', this.updateSliderViewport);
            window.addEventListener('orientationchange', this.updateSliderViewport);
            this.resetRelatedSliderPosition();
            this.startRelatedAutoplay();
        });
    },
    beforeUnmount() {
        this.stopRelatedAutoplay();
        window.removeEventListener('resize', this.updateSliderViewport);
        window.removeEventListener('orientationchange', this.updateSliderViewport);
    },
    methods: {
        populateProductsFromProps() {
            try {
                const items = Array.isArray(this.products) ? this.products : [];
                const mapped = items.map(p => {
                    const rawImage = p.image_url || p.image || (p.productImages && p.productImages[0] ? p.productImages[0].image_url : null) || (p.product_images && p.product_images[0] ? p.product_images[0].image_url : null) || p.preview_image || null;
                    const image = this.normalizeImagePath(rawImage);
                    return {
                        id: p.id || p.product_id || null,
                        title: p.title || p.name || p.product_name || '',
                        price: p.price || p.amount || 0,
                        stock: p.stock ?? p.count ?? p.quantity ?? p.available ?? p.in_stock ?? p.inventory ?? p.stock_level ?? p.quantity_available ?? p.available_qty ?? null,
                        image: image,
                        hover_image: image,
                        created_at: p.created_at || p.createdAt || null,
                        category: (p.category && (p.category.title || p.category.name)) || p.category_name || '',
                        is_new: false,
                        discount: p.discount || null,
                    };
                }).filter(Boolean);
                if (mapped.length) this.allProducts = mapped;
            } catch (e) {
                console && console.warn && console.warn('populateProductsFromProps failed', e);
            }
        },
        normalizeImagePath(raw) {
            if (!raw) return null;
            if (typeof raw !== 'string') return null;
            const trimmed = raw.trim();
            if (trimmed === '') return null;
            if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
            if (trimmed.startsWith('/')) return trimmed;
            if (trimmed.startsWith('storage/')) return '/' + trimmed.replace(/^\/+/, '');
            if (trimmed.startsWith('products/') || trimmed.startsWith('images/')) return '/storage/' + trimmed.replace(/^\/+/, '');
            if (!trimmed.includes('/')) return '/storage/images/' + trimmed;
            return '/storage/' + trimmed.replace(/^\/+/, '');
        },
        prepareNewArrivals() {
            try {
                const arr = Array.isArray(this.allProducts) ? this.allProducts.slice() : [];
                arr.sort((a, b) => {
                    const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
                    const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
                    return tb - ta;
                });
                const sliced = arr.slice(0, 6);
                sliced.forEach(p => {
                    try {
                        const b = this.getBadge ? this.getBadge(p) : null;
                        if (b) { p.badge = b.label ?? String(b); p.badge_obj = b; }
                        else if (p.badge && typeof p.badge === 'object') { p.badge_obj = p.badge; p.badge = p.badge.label ?? String(p.badge); }
                    } catch (e) {}
                });
                this.newArrivals = sliced;
            } catch (e) {
                console && console.warn && console.warn('prepareNewArrivals failed', e);
                this.newArrivals = Array.isArray(this.allProducts) ? this.allProducts.slice(0, 6) : [];
            }
        },
        formatPrice(val) {
            if (val === null || val === undefined || val === '') return '';
            const n = Number(val);
            if (!Number.isFinite(n)) return String(val);
            return n.toFixed(2) + ' ₽';
        },
        getBadge(p) {
            if (!p) return null;
            if (p.badge && typeof p.badge === 'object') return p.badge;
            const oldp = Number(p?.old_price ?? 0) || 0;
            const price = Number(p?.price ?? 0) || 0;
            if (oldp > 0 && price > 0 && oldp > price) {
                const pct = Math.round(((oldp - price) / oldp) * 100);
                if (pct > 0) return { type: 'discount', label: `-${pct}%`, value: pct };
            }
            try {
                if (p.created_at) {
                    const created = new Date(p.created_at);
                    const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 30);
                    if (created > cutoff) return { type: 'new', label: 'НОВИНКА' };
                }
            } catch (e) {}
            const sold = Number(p?.sold_count ?? p?.sold ?? 0) || 0;
            if (sold >= 50) return { type: 'hit', label: 'ХИТ', value: sold };
            try {
                if (p.tags && Array.isArray(p.tags)) {
                    for (const t of p.tags) {
                        const title = (t?.title ?? t?.name ?? '').toString().toLowerCase();
                        if (title.includes('хит') || title.includes('лучшее') || title.includes('популяр')) return { type: 'hit', label: 'ХИТ' };
                    }
                }
            } catch (e) {}
            return null;
        },
        getBadgeClass(b) {
            if (!b) return '';
            if (b.type === 'discount') return 'bg_black badge discount';
            if (b.type === 'new') return 'bg_base badge new';
            return 'bg_base badge hit';
        },
        addToCard(id, qty = 1) {
            if (!id) return;
            qty = parseInt(qty) || 1;
            const product = this.newArrivals.find(p => String(p.id) === String(id)) || this.allProducts.find(p => String(p.id) === String(id));
            if (!product) {
                console.warn('Product not found for id:', id);
                return;
            }
            const stored = JSON.parse(localStorage.getItem('cart') || '[]');
            const newCart = Array.isArray(stored) ? stored.slice() : [];
            const existingIndex = newCart.findIndex(item => String(item.id) === String(id));
            if (existingIndex !== -1) {
                const existing = Object.assign({}, newCart[existingIndex]);
                existing.qty = (parseInt(existing.qty) || 0) + qty;
                newCart[existingIndex] = existing;
            } else {
                newCart.push({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    qty: qty,
                });
            }
            try {
                localStorage.setItem('cart', JSON.stringify(newCart));
                this.cart = newCart;
                this.$inertia.visit('/cart');
            } catch (err) {
                console && console.warn && console.warn('addToCard localStorage failed', err);
            }
        },
        loadWishlistFromStorage() {
            try {
                const raw = localStorage.getItem('wishlist');
                const parsed = raw ? JSON.parse(raw) : [];
                this.wishlist = Array.isArray(parsed) ? parsed.filter(item => this.extractProductId(item) !== null) : [];
            } catch (e) {
                console.warn('loadWishlistFromStorage failed', e);
                this.wishlist = [];
            }
        },
        saveWishlistToStorage() {
            try {
                localStorage.setItem('wishlist', JSON.stringify(this.wishlist || []));
            } catch (e) {
                console.warn('saveWishlistToStorage failed', e);
            }
        },
        isInWishlist(product) {
            const pid = this.extractProductId(product);
            if (!pid) return false;
            return this.wishlist.some(item => String(item.id) === String(pid));
        },
        toggleWishlist(product) {
            const pid = this.extractProductId(product);
            if (!pid) {
                console.warn('toggleWishlist: invalid product passed', product);
                return;
            }
            const id = String(pid);
            const idx = this.wishlist.findIndex(item => String(item.id) === id);
            if (idx !== -1) {
                this.wishlist.splice(idx, 1);
            } else {
                this.wishlist.push({
                    id,
                    title: product?.title || product?.name || '',
                    image: product?.image || product?.image_url || '',
                    price: product?.price ?? null,
                    stock: product?.stock ?? product?.count ?? product?.quantity ?? product?.available ?? product?.in_stock ?? product?.inventory ?? product?.stock_level ?? product?.quantity_available ?? product?.available_qty ?? null,
                });
            }
            this.saveWishlistToStorage();
        },
        extractProductId(product) {
            if (!product) return null;
            if (typeof product === 'number') return String(product);
            if (typeof product === 'string') {
                if (/^\d+$/.test(product)) return product;
                return null;
            }
            const fields = [product.id, product.product_id, product._id, product.sku, product.slug];
            for (const field of fields) {
                if (field !== undefined && field !== null && field !== '') {
                    return String(field);
                }
            }
            return null;
        },
        debugLog(name, payload = null) {
            // removed debug logging
        },
        updateSliderCardWidth() {
            if (!this.$refs.sliderViewport || !this.visibleRelatedCount) return;
            const viewportWidth = this.$refs.sliderViewport.clientWidth;
            const count = this.visibleRelatedCount;
            const gapTotal = Math.max(0, (count - 1) * 20);
            const width = Math.max(0, Math.floor((viewportWidth - gapTotal) / count));
            this.sliderCardWidth = width;
            this.$refs.sliderViewport.style.setProperty('--related-card-width', `${width}px`);
            this.debugLog('updateSliderCardWidth', { viewportWidth, count, width });
        },
        updateSliderViewport() {
            this.windowWidth = typeof window !== 'undefined' ? window.innerWidth : this.windowWidth;
            if (this.$refs.sliderViewport) {
                this.$refs.sliderViewport.style.setProperty('touch-action', 'pan-y', 'important');
                this.updateSliderCardWidth();
            }
        },
        resetRelatedSliderPosition(targetIndex = this.firstRelatedIndex) {
            this.isSliderTransitioning = false;
            this.sliderIndex = targetIndex;
            this.$nextTick(() => {
                if (this.$refs.sliderTrack) {
                    void this.$refs.sliderTrack.offsetWidth;
                }
                this.isSliderTransitioning = true;
            });
        },
        startRelatedAutoplay() {
            this.stopRelatedAutoplay();
            if (this.relatedProductsSlides.length <= this.visibleRelatedCount) return;
            this.sliderAutoplayTimer = window.setInterval(() => {
                this.nextRelatedSlide();
            }, 3500);
        },
        stopRelatedAutoplay() {
            if (this.sliderAutoplayTimer) {
                clearInterval(this.sliderAutoplayTimer);
                this.sliderAutoplayTimer = null;
            }
        },
        nextRelatedSlide() {
            if (!this.relatedProductsSlides.length || !this.visibleRelatedCount || this.relatedProductsSlides.length <= this.visibleRelatedCount) return;
            this.sliderIndex += 1;
        },
        prevRelatedSlide() {
            this.debugLog('prevRelatedSlide', { sliderIndex: this.sliderIndex, trackStep: this.trackStep, slides: this.relatedProductsSlides.length });
            if (!this.relatedProductsSlides.length) return;
            this.isSliderTransitioning = true;
            this.sliderIndex -= 1;
        },
        onRelatedTrackTransitionEnd(event) {
            if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
            const base = this.relatedCarouselBase;
            if (!base.length) return;
            const boundary = base.length + this.visibleRelatedCount;
            this.debugLog('onRelatedTrackTransitionEnd', { sliderIndex: this.sliderIndex, boundary, baseLength: base.length });
            if (this.sliderIndex <= 0) {
                this.resetRelatedSliderPosition(base.length);
            } else if (this.sliderIndex >= boundary) {
                this.resetRelatedSliderPosition(this.firstRelatedIndex);
            }
        },
        onSliderPointerDown(event) {
            if (!this.$refs.sliderViewport) return;
            this.$refs.sliderViewport.setPointerCapture(event.pointerId);
            this.sliderPointerActive = true;
            this.sliderPointerId = event.pointerId;
            this.sliderPointerStartX = event.clientX;
            this.sliderPointerCurrentX = event.clientX;
            this.sliderDragMoved = false;
            this.stopRelatedAutoplay();
        },
        onSliderPointerMove(event) {
            if (!this.sliderPointerActive || this.sliderPointerId !== event.pointerId) return;
            this.sliderPointerCurrentX = event.clientX;
            this.sliderDragMoved = true;
        },
        onSliderPointerUp(event) {
            if (!this.sliderPointerActive || this.sliderPointerId !== event.pointerId) return;
            const delta = this.sliderPointerCurrentX - this.sliderPointerStartX;
            const threshold = 40;
            if (delta > threshold) {
                this.prevRelatedSlide();
            } else if (delta < -threshold) {
                this.nextRelatedSlide();
            }
            this.sliderPointerActive = false;
            this.sliderPointerId = null;
            this.startRelatedAutoplay();
        },
    },
};
</script>

<template>
    <PublicLayout>
        <main class="notfound-page d-flex align-items-center justify-content-center">
            <div class="notfound-inner text-center">
                <div class="notfound-image mb-4">
                    <img src="/assets/images/cart/cart.png" alt="Not found" />
                </div>

                <h1 class="notfound-title">В корзине пока пусто</h1>
                <p class="notfound-text">
                    Но здесь может быть так вкусно!
                </p>

                <div class="mt-4">
                    <button
                        class="btn-home"
                        @click.prevent="$inertia.visit('/')"
                    >
                        Начать покупки
                    </button>
                </div>
            </div>
        </main>

        <section class="recent-products pt-60 pb-120 wow fadeInUp overflow-hidden">
            <div class="container">
                <div class="row">
                    <div class="col-12 wow fadeInUp animated">
                        <div class="section-head text-center">
                            <h2>Новые поступления</h2>
                        </div>
                    </div>
                </div>
                <div class="row wow fadeInUp animated">
                    <div class="col-12">
                        <div class="related-products-slider" @mouseenter="stopRelatedAutoplay" @mouseleave="startRelatedAutoplay">
                            <div class="related-products-viewport"
                                 ref="sliderViewport"
                                 @pointerdown="onSliderPointerDown"
                                 @pointermove="onSliderPointerMove"
                                 @pointerup="onSliderPointerUp"
                                 @pointercancel="onSliderPointerUp">
                                <div class="related-products-track"
                                     ref="sliderTrack"
                                     :style="relatedTrackStyle"
                                     @transitionend="onRelatedTrackTransitionEnd">
                                    <div class="related-product-card"
                                         v-for="(p, idx) in relatedProductsSlides"
                                         :key="`related-${idx}-${p.id}`"
                                         :data-id="p.id">
                                        <div class="products-three-single no-hover-swap">
                                            <div class="products-three-single-img">
                                                <a :href="`/products/${p.id}`" class="d-block" @pointerdown.stop>
                                                    <img :src="p.image || 'assets/images/home-three/products-1.jpg'" class="first-img" alt="" loading="lazy" />
                                                </a>
                                                <div class="products-grid-one__badge-box">
                                                    <span v-if="getBadge(p)" :class="getBadgeClass(getBadge(p))">{{ getBadge(p).label }}</span>
                                                </div>
                                                <button class="addcart btn--primary style2" @pointerdown.stop @click.prevent.stop="addToCard(p.id)" :data-id="p.id">Добавить в корзину</button>
                                                <div class="products-grid__usefull-links">
                                                    <ul>
                                                        <li>
                                                            <a href="#"
                                                               @pointerdown.stop
                                                               @click.prevent.stop="toggleWishlist(p)"
                                                               :class="{ active: isInWishlist(p) }"
                                                               :aria-pressed="isInWishlist(p)"
                                                               :data-id="p.id"
                                                               :data-title="p.title"
                                                               :data-price="p.price"
                                                               :data-image="p.image || p.image_url || ''"
                                                               :data-stock="p.stock ?? p.count ?? p.quantity ?? p.available ?? p.in_stock ?? p.inventory ?? p.stock_level ?? p.quantity_available ?? p.available_qty ?? 0">
                                                                <i class="flaticon-heart"> </i> <span>Избранное</span>
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div class="products-three-single-content text-center">
                                                <span>{{ p.category || '' }}</span>
                                                <h5><a :href="`/products/${p.id}`" class="product-title">{{ p.title }}</a></h5>
                                                <p>{{ formatPrice(p.price) }}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="related-products-controls">
                                <button type="button" class="category-slider-arrow category-slider-prev" @click.prevent="prevRelatedSlide" aria-label="Previous product">
                                    <i class="flaticon-left-arrow-1"></i>
                                </button>
                                <button type="button" class="category-slider-arrow category-slider-next" @click.prevent="nextRelatedSlide" aria-label="Next product">
                                    <i class="flaticon-next-1"></i>
                                </button>
                            </div>
                        </div>
                        <div class="loder" v-if="relatedProductsSlides.length === 0">
                            <div id="overlay" class="empty-inline-2">
                                <div class="spinner"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </PublicLayout>
</template>

<style scoped>
.empty-inline-1 { opacity: 1; visibility: visible; }
.empty-inline-2 { display: none; }
</style>
