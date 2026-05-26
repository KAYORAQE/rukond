<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
// use global stylesheet from public assets so component styles are consistent
import '/assets/css/style.css';
import '/assets/css/custom.css';
import { onMounted, ref, watch, reactive, computed, onUnmounted, nextTick } from 'vue';
import { usePage } from '@inertiajs/inertia-vue3';
import { useCartStore } from '../../stores/cart';
// temporary: allow reading debug flag from query string
function readDebugFlag() {
    try {
        const params = new URLSearchParams(window.location.search);
        return params.get('debug') === '1' || params.get('debug') === 'true';
    } catch (e) {
        return false;
    }
}
const __debug_ui = readDebugFlag();

// Add a page-specific body class so global CSS overrides apply only here
function addBodyClass() {
    try { document.body.classList.add('page-product-show'); } catch (e) { /* ignore */ }
}
function removeBodyClass() {
    try { document.body.classList.remove('page-product-show'); } catch (e) { /* ignore */ }
}

onMounted(() => addBodyClass());
onUnmounted(() => removeBodyClass());
import noUiSlider from 'nouislider';
import 'nouislider/dist/nouislider.css';

// Состояние для фильтров
const filterList = ref({
    categories: [],
    tags: [],
    price: null
});

// (formatCurrency removed — не используется в этом шаблоне)

// Получение данных для фильтров
async function getFilterList() {
    try {
        const response = await axios.get('/api/products/filters');
        // Приводим min/max к числам, чтобы избежать ошибок типа toFixed is not a function
        const data = response.data || {};
        if (data.price) {
            data.price.min = Number(data.price.min);
            data.price.max = Number(data.price.max);
        }
        filterList.value = data;
    } catch (error) {
        console.error('Ошибка при загрузке фильтров:', error);
    }
}

// 1. ИНЕРЦИЯ: Определение пропсов (Props) для приема данных из Laravel
// Предполагается, что контроллер Laravel передает данные о продуктах
// как объект (чаще всего это пагинированная коллекция).
const props = defineProps({
    products: {
        type: [Object, Array], // Может быть коллекция или массив
        required: false,
    },
    product: {
        type: Object,
        required: false,
    },
    // Дополнительные пропсы могут включать фильтры, поисковые запросы и т.д.
    filters: Object,
});

// Утилита форматирования цены с символом рубля
function formatPrice(val) {
    if (val === null || val === undefined || val === '') return '';
    // Попробуем привести к числу
    const n = Number(val);
    if (!Number.isFinite(n)) return String(val);
    // Отображаем с двумя знаками после запятой и символом ₽
    return n.toFixed(2) + ' ₽';
}

// Вычисляемые значения для категории и тегов (поддержка разных имен полей)
const categoryTitle = computed(() => {
    if (!props.product) return '';
    return props.product.category?.title ?? props.product.category?.name ?? '';
});

const tagsText = computed(() => {
    if (!props.product) return '';
    const tags = props.product.tags;
    if (!tags) return '';
    if (Array.isArray(tags)) {
        return tags.map(t => t.title ?? t.name ?? '').filter(Boolean).join(', ');
    }
    // если передали строку
    return String(tags || '');
});

// Stock / quantity on hand
const stockCount = computed(() => {
    if (!props.product) return 0;
    // Поддерживаем разные имена поля: count, quantity, stock и другие варианты
    const raw = props.product.count ?? props.product.quantity ?? props.product.stock ?? props.product.available ?? props.product.in_stock ?? props.product.inventory ?? props.product.stock_level ?? props.product.quantity_available ?? props.product.available_qty ?? 0;
    const n = Number(raw);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.trunc(n));
});

const stockText = computed(() => {
    if (stockCount.value <= 0) return 'Out of stock';
    return `Order Now, Only ${stockCount.value} Left !`;
});

// Собираем галерею изображений продукта в правильном порядке
function resolveImg(url) {
    if (!url) return '/assets/images/placeholder.png';
    if (typeof url !== 'string') return '/assets/images/placeholder.png';
    const trimmed = url.trim();
    if (trimmed.startsWith('http') || trimmed.startsWith('/')) return trimmed;
    if (trimmed.startsWith('storage/')) return `/${trimmed.replace(/^\/+/, '')}`;
    if (trimmed.startsWith('assets/')) return `/${trimmed.replace(/^\/+/, '')}`;
    // If frontend stored path begins with images/, normalize to assets/images/shop/<file>
    if (trimmed.startsWith('images/')) return `/assets/images/shop/${trimmed.replace(/^images\//, '')}`;
    // If the value looks like a plain filename (no slashes), prefer storage images (uploaded files)
    if (!trimmed.includes('/')) {
        return `/storage/images/${trimmed}`;
    }

    // Default: assume the value is a path relative to assets/images/shop
    return `/assets/images/shop/${trimmed.replace(/^\/+/, '')}`;
}

// Helpers to read product fields with fallbacks
function getProductTitle(p) {
    return p?.title || p?.name || p?.product_title || p?.title_ru || p?.name_ru || '';
}

function getProductCategoryTitle(p) {
    return p?.category?.title || p?.category_name || p?.category_title || p?.category?.name || '';
}

function getProductPriceValue(p) {
    // try common price fields
    const candidates = [p?.price, p?.final_price, p?.price_amount, p?.min_price, p?.sale_price, p?.amount];
    for (const c of candidates) {
        if (c !== undefined && c !== null && c !== '') return Number(c);
    }
    return null;
}

function getProductDiscount(p) {
    const oldp = Number(p?.old_price ?? p?.original_price ?? p?.compare_price ?? p?.regular_price ?? 0);
    const price = getProductPriceValue(p) || 0;
    if (!oldp || !price || oldp <= price) return null;
    return Math.round(((oldp - price) / oldp) * 100);
}

// Клиентский fallback для бейджа (если сервер не вернул badge)
function getBadge(p) {
    if (!p) return null;
    if (p.badge && typeof p.badge === 'object') return p.badge;
    if (p.badge_obj && typeof p.badge_obj === 'object') return p.badge_obj;
    const oldp = Number(p?.old_price ?? 0) || 0;
    const price = Number(getProductPriceValue(p) ?? 0) || 0;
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
}

function getBadgeClass(b) {
    if (!b) return '';
    if (b.type === 'discount') return 'bg_black badge discount';
    if (b.type === 'new') return 'bg_base badge new';
    return 'bg_base badge hit';
}

const productGallery = computed(() => {
    if (!props.product) return ['/assets/images/placeholder.png'];
    const p = props.product;
    const images = [];

    if (p.image_url) images.push(p.image_url);
    if (p.preview_image) images.push(p.preview_image);
    if (p.preview_image_url) images.push(p.preview_image_url);
    if (p.image) images.push(p.image);

    const extra = p.product_images ?? p.productImages ?? p.product_images ?? [];
    if (Array.isArray(extra)) {
        extra.forEach(img => {
            if (!img) return;
            if (typeof img === 'string') {
                images.push(img);
            } else {
                images.push(img.image_url ?? img.preview_image ?? img.url ?? img.path ?? null);
            }
        });
    }

    // Нормализация и фильтрация
    const normalized = images.map(resolveImg).filter(Boolean);

    // Удаляем дубликаты по имени файла, отдаем приоритет файлам в /storage/images
    const map = new Map();
    normalized.forEach(url => {
        const parts = String(url).split('/');
        const name = parts[parts.length - 1];
        if (!map.has(name)) {
            map.set(name, url);
            return;
        }
        const existing = map.get(name);
        // Если ранее была версия в assets, а теперь есть в storage — заменим на storage
        if (existing.includes('/assets/images/shop/') && url.includes('/storage/')) {
            map.set(name, url);
        }
    });

    const deduped = Array.from(map.values());
    return deduped.length ? deduped : ['/assets/images/placeholder.png'];
});

const currentSlide = ref(0);
const touchStartX = ref(null);
const touchCurrentX = ref(null);
const touchHasMoved = ref(false);
const thumbListRef = ref(null);
const mobileGallery = computed(() => productGallery.value.slice(0, 4));
const isSingleImage = computed(() => mobileGallery.value.length <= 1);
const showMainControls = computed(() => mobileGallery.value.length > 1);
const galleryTrackStyle = computed(() => ({
    transform: `translateX(-${currentSlide.value * 100}%)`,
    transition: 'transform 0.35s ease',
}));

function scrollActiveThumbnailIntoView() {
    nextTick(() => {
        const container = thumbListRef.value;
        if (!container) return;
        const active = container.querySelector('.thumbnail-button.active');
        if (active && typeof active.scrollIntoView === 'function') {
            active.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        }
    });
}

function goToSlide(index) {
    const lastIndex = mobileGallery.value.length - 1;
    currentSlide.value = Math.min(Math.max(index, 0), lastIndex);
}

function prevSlide() {
    if (currentSlide.value > 0) {
        currentSlide.value -= 1;
    }
}

function nextSlide() {
    if (currentSlide.value < mobileGallery.value.length - 1) {
        currentSlide.value += 1;
    }
}

function selectThumbnail(index) {
    goToSlide(index);
}

function onMainTouchStart(event) {
    if (!event.touches || event.touches.length === 0) return;
    touchStartX.value = event.touches[0].clientX;
    touchCurrentX.value = touchStartX.value;
    touchHasMoved.value = false;
}

function onMainTouchMove(event) {
    if (touchStartX.value === null || !event.touches || event.touches.length === 0) return;
    touchCurrentX.value = event.touches[0].clientX;
    touchHasMoved.value = true;
}

function onMainTouchEnd() {
    if (touchStartX.value === null || !touchHasMoved.value) {
        touchStartX.value = null;
        touchCurrentX.value = null;
        touchHasMoved.value = false;
        return;
    }
    const delta = touchCurrentX.value - touchStartX.value;
    const threshold = 45;
    if (delta > threshold) {
        prevSlide();
    } else if (delta < -threshold) {
        nextSlide();
    }
    touchStartX.value = null;
    touchCurrentX.value = null;
    touchHasMoved.value = false;
}

onUnmounted(() => {
    stopRelatedAutoplay();
    window.removeEventListener('resize', updateSliderViewport);
    window.removeEventListener('orientationchange', updateSliderViewport);
});

watch(currentSlide, () => {
    scrollActiveThumbnailIntoView();
});

onMounted(() => {
    scrollActiveThumbnailIntoView();
});

// Вычисляемый процент скидки (если есть old_price и price)
const discountPercent = computed(() => {
    const p = props.product;
    if (!p) return null;
    const oldp = Number(p.old_price ?? p.original_price ?? p.compare_price ?? 0);
    const price = Number(p.price ?? 0);
    if (!oldp || !price || oldp <= price) return null;
    return Math.round(((oldp - price) / oldp) * 100);
});
// Локальное отображаемое состояние продуктов (можно обновлять клиентски после POST)
const displayedProducts = ref([]);

// Похожие товары: отбираем по категории, затем по совпадающим тегам, максимум 5
const similarProducts = computed(() => {
    if (!props.product) return [];
    // Получаем пул товаров из props.products (если это пагинатор, используем data)
    let pool = [];
    if (props.products) {
        if (Array.isArray(props.products)) pool = props.products;
        else if (props.products.data && Array.isArray(props.products.data)) pool = props.products.data;
        else pool = Array.isArray(props.products) ? props.products : [];
    }
    // Если пул пуст — нет данных для подбора
    if (!pool || !pool.length) return [];

    const curId = props.product.id; 
    const curCat = props.product.category?.id ?? props.product.category_id ?? null;
    const curTags = Array.isArray(props.product.tags) ? props.product.tags.map(t => (t?.id ?? t)).map(String) : [];

    // Удаляем текущий товар
    pool = pool.filter(p => String(p.id) !== String(curId));

    const byCategory = pool.filter(p => {
        const pc = p.category?.id ?? p.category_id ?? null;
        return pc && curCat && String(pc) === String(curCat);
    });

    const byTags = pool.filter(p => {
        const pts = Array.isArray(p.tags) ? p.tags.map(t => (t?.id ?? t)).map(String) : [];
        for (const t of pts) if (curTags.includes(t)) return true;
        return false;
    });

    // Собираем уникальный список: сначала категория, затем теги, затем дополняем из пула
    const map = new Map();
    byCategory.forEach(p => map.set(String(p.id), p));
    byTags.forEach(p => { if (!map.has(String(p.id))) map.set(String(p.id), p); });
    pool.forEach(p => { if (!map.has(String(p.id))) map.set(String(p.id), p); });

    return Array.from(map.values()).slice(0, 5);
});
// ensure badges attached to similar products
const similarProductsWithBadges = computed(() => {
    return similarProducts.value.map(p => {
        try {
            const b = getBadge(p);
            if (b) { p.badge = b.label ?? String(b); p.badge_obj = b; }
            else if (p.badge && typeof p.badge === 'object') { p.badge_obj = p.badge; p.badge = p.badge.label ?? String(p.badge); }
        } catch (e) {}
        return p;
    });
});

const sliderViewportRef = ref(null);
const sliderTrackRef = ref(null);
const sliderPointerActive = ref(false);
const sliderPointerId = ref(null);
const sliderPointerStartX = ref(0);
const sliderPointerCurrentX = ref(0);
const sliderDragMoved = ref(false);
const sliderAutoplayTimer = ref(null);
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1600);
const isSliderTransitioning = ref(true);

const visibleRelatedCount = computed(() => {
    if (windowWidth.value < 768) return 2;
    if (windowWidth.value < 1200) return 3;
    return 5;
});

const relatedProductsBase = computed(() => similarProductsWithBadges.value || []);
const relatedBaseCopies = computed(() => {
    const base = relatedProductsBase.value;
    if (!base.length) return 1;
    return Math.max(1, Math.ceil(visibleRelatedCount.value / base.length));
});

const relatedCarouselBase = computed(() => {
    const base = relatedProductsBase.value;
    const copies = relatedBaseCopies.value;
    const result = [];
    for (let i = 0; i < copies; i += 1) {
        result.push(...base);
    }
    return result;
});

const relatedProductsSlides = computed(() => {
    const base = relatedCarouselBase.value;
    if (!base.length) return [];
    const prefix = base.slice(-visibleRelatedCount.value);
    const suffix = base.slice(0, visibleRelatedCount.value);
    return [...prefix, ...base, ...suffix];
});

const firstRelatedIndex = computed(() => visibleRelatedCount.value);
const sliderIndex = ref(firstRelatedIndex.value);

const trackStep = computed(() => {
    if (!sliderViewportRef.value || !visibleRelatedCount.value) return 0;
    const style = window.getComputedStyle(sliderViewportRef.value);
    const cardWidth = parseFloat(style.getPropertyValue('--related-card-width')) || 0;
    const gap = 20;
    if (!cardWidth) {
        return sliderViewportRef.value.clientWidth / visibleRelatedCount.value;
    }
    return cardWidth + gap;
});

const relatedTrackStyle = computed(() => ({
    transform: `translate3d(-${sliderIndex.value * trackStep.value}px, 0, 0)`,
    transition: isSliderTransitioning.value ? 'transform .45s ease !important' : 'none !important',
}));

function updateSliderCardWidth() {
    if (!sliderViewportRef.value || !visibleRelatedCount.value) return;
    const viewportWidth = sliderViewportRef.value.clientWidth;
    const count = visibleRelatedCount.value;
    const gapTotal = Math.max(0, (count - 1) * 20);
    const width = Math.max(0, Math.floor((viewportWidth - gapTotal) / count));
    sliderViewportRef.value.style.setProperty('--related-card-width', `${width}px`);
}

function updateSliderViewport() {
    windowWidth.value = typeof window !== 'undefined' ? window.innerWidth : windowWidth.value;
    if (sliderViewportRef.value) {
        sliderViewportRef.value.style.setProperty('touch-action', 'pan-y', 'important');
        updateSliderCardWidth();
    }
}

function resetRelatedSliderPosition(targetIndex = firstRelatedIndex.value) {
    isSliderTransitioning.value = false;
    sliderIndex.value = targetIndex;
    nextTick(() => {
        if (sliderTrackRef.value) {
            void sliderTrackRef.value.offsetWidth;
        }
        isSliderTransitioning.value = true;
    });
}

function startRelatedAutoplay() {
    stopRelatedAutoplay();
    if (relatedProductsSlides.value.length <= visibleRelatedCount.value) return;
    sliderAutoplayTimer.value = window.setInterval(() => {
        nextRelatedSlide();
    }, 3500);
}

function stopRelatedAutoplay() {
    if (sliderAutoplayTimer.value) {
        clearInterval(sliderAutoplayTimer.value);
        sliderAutoplayTimer.value = null;
    }
}

function nextRelatedSlide() {
    if (!relatedProductsSlides.value.length) return;
    isSliderTransitioning.value = true;
    sliderIndex.value += 1;
}

function prevRelatedSlide() {
    if (!relatedProductsSlides.value.length) return;
    isSliderTransitioning.value = true;
    sliderIndex.value -= 1;
}

function onRelatedTrackTransitionEnd() {
    const base = relatedCarouselBase.value;
    if (!base.length) return;
    const boundary = base.length + visibleRelatedCount.value;
    if (sliderIndex.value <= 0) {
        resetRelatedSliderPosition(base.length);
    } else if (sliderIndex.value >= boundary) {
        resetRelatedSliderPosition(firstRelatedIndex.value);
    }
}

function onSliderPointerDown(event) {
    if (!sliderViewportRef.value) return;
    sliderViewportRef.value.setPointerCapture(event.pointerId);
    sliderPointerActive.value = true;
    sliderPointerId.value = event.pointerId;
    sliderPointerStartX.value = event.clientX;
    sliderPointerCurrentX.value = event.clientX;
    sliderDragMoved.value = false;
    stopRelatedAutoplay();
}

function onSliderPointerMove(event) {
    if (!sliderPointerActive.value || sliderPointerId.value !== event.pointerId) return;
    sliderPointerCurrentX.value = event.clientX;
    sliderDragMoved.value = true;
}

function onSliderPointerUp(event) {
    if (!sliderPointerActive.value || sliderPointerId.value !== event.pointerId) return;
    const delta = sliderPointerCurrentX.value - sliderPointerStartX.value;
    const threshold = 40;
    if (delta > threshold) {
        prevRelatedSlide();
    } else if (delta < -threshold) {
        nextRelatedSlide();
    }
    sliderPointerActive.value = false;
    sliderPointerId.value = null;
    startRelatedAutoplay();
}

watch([relatedProductsSlides, visibleRelatedCount], () => {
    if (relatedProductsSlides.value.length) {
        resetRelatedSliderPosition();
        startRelatedAutoplay();
    }
}, { immediate: true });

onMounted(() => {
    updateSliderViewport();
    window.addEventListener('resize', updateSliderViewport);
    window.addEventListener('orientationchange', updateSliderViewport);
    startRelatedAutoplay();
});

// временный watcher / логирование для отладки фронтенда
watch(similarProducts, (val) => {
    // removed debug logging
}, { immediate: true });

// 2. УДАЛЕНИЕ: Убираем ручной запрос данных (axios/this.getProducts)
// Используем onMounted только для инициализации внешних библиотек (если необходимо).
// Состояние фильтров
const selectedCategories = ref([]);
const selectedTags = ref([]);
const currentPriceRange = ref({
    min: 0,
    max: 0
});

// Опция сортировки: 'default' | 'price_asc' | 'price_desc'
// По умолчанию — серверная сортировка (Default)
const sortOption = ref('default');

let priceSlider = ref(null);
let sliderInstance = null;

// Функция инициализации слайдера
function initPriceSlider() {
    if (!filterList.value.price) return;
    
    currentPriceRange.value = {
        min: Number(filterList.value.price.min),
        max: Number(filterList.value.price.max)
    };

    // Если слайдер уже существует, удаляем его
    if (sliderInstance) {
        sliderInstance.destroy();
    }

    // Создаем новый слайдер
    if (priceSlider.value) {
        sliderInstance = noUiSlider.create(priceSlider.value, {
            start: [Number(filterList.value.price.min), Number(filterList.value.price.max)],
            connect: true,
            range: {
                'min': Number(filterList.value.price.min),
                'max': Number(filterList.value.price.max)
            },
            // используем формат без лишних преобразований, noUiSlider отдаёт строки
            // мы сами приведём их к Number при обновлении
        });

        // Обновление значений при перемещении слайдера
        sliderInstance.on('update', (values) => {
            currentPriceRange.value = {
                min: Number(values[0]),
                max: Number(values[1])
            };
        });
    }
}

// Применяет клиентскую сортировку к displayedProducts на основе sortOption
function sortDisplayedProducts() {
    if (!displayedProducts.value || !Array.isArray(displayedProducts.value)) return;

    const opt = sortOption.value;
    if (opt === 'price_asc') {
        displayedProducts.value.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (opt === 'price_desc') {
        displayedProducts.value.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    }
}

// Watch для отслеживания изменений в filterList
// Инициализируем слайдер только один раз при первой загрузке диапазона цен
// Чтобы последующие обновления filterList (от сервера) не пересоздавали слайдер
// и не сбрасывали позицию, используем флаг наличия sliderInstance.
watch(() => filterList.value.price, (newValue) => {
    if (newValue && !sliderInstance) {
        initPriceSlider();
    }
}, { immediate: true });

onMounted(async () => {
    await getFilterList();
    // Инициализируем продукты из пропсов (в зависимости от структуры)
    if (props.products) {
        // Если передана пагинация/ресурс, попробуем взять data, иначе — сам объект/массив
        // attach badges when initializing from server props
        try {
            displayedProducts.value = (props.products.data ? props.products.data : props.products).map(p => {
                try {
                    const b = getBadge(p);
                    if (b) { p.badge = b.label ?? String(b); p.badge_obj = b; }
                    else if (p.badge && typeof p.badge === 'object') { p.badge_obj = p.badge; p.badge = p.badge.label ?? String(p.badge); }
                } catch(e) {}
                return p;
            });
        } catch(e) { displayedProducts.value = props.products.data ? props.products.data : props.products }

        // Если props.products выглядит как пагинатор — инициализируем pagination
        try {
            const p = props.products;
            // Laravel paginator обычно присылает current_page, last_page, per_page, total и links
            if (p.current_page || (p.data && p.data.length && (p.last_page || p.links))) {
                pagination.value = {
                    current_page: p.current_page ?? (p.meta?.current_page),
                    last_page: p.last_page ?? (p.meta?.last_page),
                    per_page: p.per_page ?? (p.meta?.per_page),
                    total: p.total ?? (p.meta?.total),
                    links: p.links ?? (p.meta?.links ?? []),
                };
            }
        } catch (e) {
            // ignore
        }
    }

    // debug logs removed

    // NOTE: убираем чтение из localStorage — требование: при перезагрузке страницы
    // значения фильтра (включая позицию слайдера) должны сбрасываться.
    // После нажатия кнопки Filter значения сохраняются в памяти (текущие реактивные переменные),
    // поэтому слайдер останется там, где пользователь его поставил до перезагрузки.
    // Инициализируем локальную корзину и вишлист
    try { loadCartFromStorage(); } catch (e) { /* handled in loader */ }
    try { loadWishlistFromStorage(); } catch (e) { /* handled in loader */ }
});

// add/remove body class so we can scope global CSS overrides to this page only
onMounted(() => {
    try { document && document.body && document.body.classList.add('page-product-show'); } catch (e) {}
});
onUnmounted(() => {
    try { document && document.body && document.body.classList.remove('page-product-show'); } catch (e) {}
});

// Инициализация слайдеров, когда компонент монтирован в DOM
onMounted(() => {
    scrollActiveThumbnailIntoView();
});

// legacy DOM-based quick view removed — используем Vue-quickview реализацию

// Vue quickview removed — functions deleted

function nextImage() {
    if (quickViewImages.value.length <= 1) return;
    currentImageIndex.value = (currentImageIndex.value + 1) % quickViewImages.value.length;
}

function selectImage(i) {
    currentImageIndex.value = i;
}

function increaseQty() { quickViewQty.value = Number(quickViewQty.value) + 1; }
function decreaseQty() { if (quickViewQty.value > 1) quickViewQty.value = Number(quickViewQty.value) - 1; }

function addToCartQuickView() {
    if (!quickViewProduct.value) return;
    addToCart(quickViewProduct.value, quickViewQty.value);
}

// Cart state (localStorage) and helpers — same scheme as в Products.vue
const cart = ref([]);

function loadCartFromStorage() {
    try {
        const raw = localStorage.getItem('cart');
        const parsed = raw ? JSON.parse(raw) : [];
        cart.value = Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.warn('Не удалось загрузить корзину из localStorage', e);
        cart.value = [];
    }
}

function saveCartToStorage() {
    try {
        localStorage.setItem('cart', JSON.stringify(cart.value || []));
    } catch (e) {
        console.warn('Не удалось сохранить корзину в localStorage', e);
    }
}

// Wishlist implementation (localStorage)
const wishlist = ref([]);

function loadWishlistFromStorage() {
    try {
        const raw = localStorage.getItem('wishlist');
        const parsed = raw ? JSON.parse(raw) : [];
        const arr = Array.isArray(parsed) ? parsed : [];
        // sanitize existing entries to avoid old/invalid formats (e.g. saved "Нет в наличии")
        const cleaned = sanitizeWishlist(arr);
        wishlist.value = cleaned;
        // if sanitized removed/changed anything, persist cleaned version
        if (JSON.stringify(cleaned) !== JSON.stringify(arr)) {
            try { localStorage.setItem('wishlist', JSON.stringify(cleaned)); } catch (e) {}
        }
    } catch (e) {
        console.warn('Не удалось загрузить wishlist из localStorage', e);
        wishlist.value = [];
    }
}

function saveWishlistToStorage() {
    try {
        localStorage.setItem('wishlist', JSON.stringify(wishlist.value || []));
    } catch (e) {
        console.warn('Не удалось сохранить wishlist в localStorage', e);
    }
}

function isInWishlist(product) {
    const pid = extractProductId(product);
    if (!pid) return false;
    return wishlist.value.some(i => String(i.id) === String(pid));
}

function toggleWishlist(product) {
    const pid = extractProductId(product);
    if (!pid) {
        return;
    }
    const id = String(pid);
    const idx = wishlist.value.findIndex(i => String(i.id) === id);
    if (idx !== -1) {
        wishlist.value.splice(idx, 1);
    } else {
        // Build normalized wishlist entry with price/stock/qty when available
        const entry = {
            id: id,
            title: product?.title ?? product?.name ?? '',
            image: product?.image_url ?? product?.image ?? '',
            price: null,
            stock: null,
            qty: 1
        };

        // Try to read common price/stock fields from the product object
        try {
            entry.price = getProductPriceValue(product) ?? (product?.price ?? null);
        } catch (e) { entry.price = product?.price ?? null; }
        entry.stock = product?.stock ?? product?.count ?? product?.quantity ?? product?.available ?? product?.in_stock ?? product?.inventory ?? product?.stock_level ?? product?.quantity_available ?? product?.available_qty ?? null;

        // If price/stock still missing, try to find product in available pools and fill
        if ((entry.price === null || entry.price === undefined) || (entry.stock === null || entry.stock === undefined)) {
            const found = findProductById(id);
            if (found) {
                if (entry.price === null || entry.price === undefined) entry.price = getProductPriceValue(found) ?? found?.price ?? null;
                if (entry.stock === null || entry.stock === undefined) entry.stock = found?.stock ?? found?.count ?? found?.quantity ?? found?.available ?? found?.in_stock ?? found?.inventory ?? found?.stock_level ?? found?.quantity_available ?? found?.available_qty ?? null;
            }
        }

        wishlist.value.push(entry);
    }
    saveWishlistToStorage();
}

// Robust extractor for product id values. Returns string id or null if not found/invalid.
function extractProductId(product) {
    if (!product) return null;
    // If product is a primitive numeric/string id
    if (typeof product === 'number') return String(product);
    if (typeof product === 'string') {
        // If string looks like an integer id, accept it
        if (/^\d+$/.test(product)) return product;
        // Otherwise treat as invalid (prevents saving UI text like "Нет в наличии")
        return null;
    }
    // object: check common id fields
    const candidates = [product.id, product.product_id, product._id, product.sku, product.slug];
    for (const c of candidates) {
        if (c !== undefined && c !== null && c !== '') {
            // Accept numeric-like ids or string ids
            if (typeof c === 'number') return String(c);
            if (typeof c === 'string' && c.trim() !== '') return c.trim();
        }
    }
    return null;
}

// Sanitize a loaded wishlist array: keep only items with valid ids,
// convert primitive ids to objects, and remove clearly invalid entries
function sanitizeWishlist(arr) {
    if (!Array.isArray(arr)) return [];
    const out = [];
    for (const item of arr) {
        // If item is primitive number/string representing id
        if (typeof item === 'number' || typeof item === 'string') {
            const pid = extractProductId(item);
            if (pid) out.push({ id: String(pid), title: '', image: '' });
            continue;
        }

        // If item is object, try extract id from item or from item.id
        const pid = extractProductId(item) || extractProductId(item.id);
        if (!pid) {
            // Skip invalid entry
            continue;
        }

        const normalized = {
            id: String(pid),
            title: (item.title ?? item.name ?? '') || '',
            image: item.image ?? item.image_url ?? item.img ?? '',
            price: item.price ?? null,
            stock: item.stock ?? item.count ?? item.quantity ?? item.available ?? item.in_stock ?? item.inventory ?? item.stock_level ?? item.quantity_available ?? item.available_qty ?? null,
            qty: item.qty ?? 1
        };
        // If price/stock missing, try to find in known pools
        if ((normalized.price === null || normalized.price === undefined) || (normalized.stock === null || normalized.stock === undefined)) {
            const found = findProductById(normalized.id);
            if (found) {
                if (normalized.price === null || normalized.price === undefined) normalized.price = getProductPriceValue(found) ?? found?.price ?? null;
                if (normalized.stock === null || normalized.stock === undefined) normalized.stock = found?.stock ?? found?.count ?? found?.quantity ?? found?.available ?? found?.in_stock ?? found?.inventory ?? found?.stock_level ?? found?.quantity_available ?? found?.available_qty ?? null;
            }
        }
        out.push(normalized);
    }
    return out;
}

// Try to locate a product by id in common sources (props.product, displayedProducts, props.products)
function findProductById(id) {
    if (!id) return null;
    const sid = String(id);
    try {
        // Check current shown product
        if (props.product && String(props.product.id) === sid) return props.product;

        // Check displayedProducts
        if (Array.isArray(displayedProducts.value)) {
            const f = displayedProducts.value.find(p => String(p.id) === sid);
            if (f) return f;
        }

        // Check props.products if it is an array or paginator
        if (props.products) {
            if (Array.isArray(props.products)) {
                const f2 = props.products.find(p => String(p.id) === sid);
                if (f2) return f2;
            } else if (props.products.data && Array.isArray(props.products.data)) {
                const f3 = props.products.data.find(p => String(p.id) === sid);
                if (f3) return f3;
            }
        }

        // Check similarProducts (computed)
        if (Array.isArray(similarProducts.value)) {
            const f4 = similarProducts.value.find(p => String(p.id) === sid);
            if (f4) return f4;
        }
    } catch (e) {
        // ignore
    }
    return null;
}

// Prefer using Pinia cart store so header updates instantly; fallback to local storage
const cartStore = (() => {
    try { return useCartStore(); } catch (e) { return null; }
})();

function addToCart(productOrId, qty = 1) {
    if (!productOrId) return;
    const addQty = Math.max(1, Number(qty) || 1);
    try {
        if (cartStore && typeof cartStore.add === 'function') {
            const ok = cartStore.add(productOrId, addQty);
            if (!ok) {
                try { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { id: (productOrId && productOrId.id) ? productOrId.id : productOrId, requested: addQty } })); } catch (e) {}
                return;
            }
            try { cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart && cartStore.cart.value ? cartStore.cart.value.slice() : []) : []; } catch (e) {}
            return;
        }
    } catch (e) {
        // fall through to local implementation
    }

    // Local fallback if Pinia unavailable
    let id;
    let title = '';
    let price = 0;
    let image = '';
    if (typeof productOrId === 'object' && productOrId.id !== undefined) {
        id = String(productOrId.id);
        title = productOrId.title ?? '';
        price = Number(productOrId.price) || 0;
        image = productOrId.image_url ?? productOrId.image ?? '';
    } else {
        id = String(productOrId);
    }
    const existing = cart.value.find(item => String(item.id) === String(id));
    if (existing) {
        existing.qty = Number(existing.qty) + addQty;
    } else {
        cart.value.push({ id: id, qty: addQty, title, price, image });
    }
    saveCartToStorage();
}

// qtyMap для главной страницы и popup'ов
const qtyMap = reactive({});

function ensureQtyFor(id) {
    const key = String(id);
    if (!qtyMap[key] || Number(qtyMap[key]) < 1) qtyMap[key] = 1;
    return qtyMap[key];
}

function incQtyFor(id) {
    const key = String(id);
    ensureQtyFor(key);
    try {
        // Prefer store detection, fallback to computed/product lookup
        const stock = getAvailableStock(id);
        if (stock !== Infinity && (Number(qtyMap[key]) + 1) > Number(stock)) {
            try { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { id: id, requested: Number(qtyMap[key]) + 1, available: stock } })); } catch (e) {}
            return;
        }
    } catch (e) { /* ignore */ }
    qtyMap[key] = Number(qtyMap[key]) + 1;
}

function decQtyFor(id) {
    const key = String(id);
    ensureQtyFor(key);
    if (Number(qtyMap[key]) > 1) qtyMap[key] = Number(qtyMap[key]) - 1;
}

function getQty(id) {
    const key = String(id);
    if (!qtyMap[key] || Number(qtyMap[key]) < 1) return 1;
    return Number(qtyMap[key]);
}

function setQty(id, value) {
    const key = String(id);
    let v = Number(value);
    if (Number.isNaN(v) || v < 1) v = 1;
    try {
        // Respect available stock from multiple sources (store, current product, pools)
        const stock = getAvailableStock(id);
        if (stock !== Infinity && v > Number(stock)) {
            try { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { id: id, requested: v, available: stock } })); } catch (e) {}
            qtyMap[key] = Number(stock) || 1;
            return;
        }
    } catch (e) { /* ignore */ }
    qtyMap[key] = v;
}

// Возвращает доступное количество товара по id или объекту товара.
// Если запас неизвестен — возвращает Infinity (т.е. без ограничения).
function getAvailableStock(idOrProduct) {
    try {
        // If passed a product object, try read stock directly
        if (idOrProduct && typeof idOrProduct === 'object') {
            const p = idOrProduct;
            const raw = p.stock ?? p.count ?? p.quantity ?? p.available ?? p.in_stock ?? p.inventory ?? p.stock_level ?? p.quantity_available ?? p.available_qty ?? null;
            const n = Number(raw);
            if (Number.isFinite(n)) return Math.max(0, Math.trunc(n));
        }

        const id = idOrProduct ? String(idOrProduct) : null;
        if (!id) return Infinity;

        // If this is the main product shown on the page — use `stockCount` computed
        if (props.product && String(props.product.id) === id) return Number(stockCount.value || 0);

        // Try cartStore.detectStock if available
        try {
            if (cartStore && typeof cartStore.detectStock === 'function') {
                const s = cartStore.detectStock(id);
                if (s !== null && s !== undefined && Number.isFinite(Number(s))) return Math.max(0, Math.trunc(Number(s)));
            }
        } catch (e) {}

        // Try to find product in known pools
        const found = findProductById(id);
        if (found) {
            const raw = found.stock ?? found.count ?? found.quantity ?? found.available ?? found.in_stock ?? found.inventory ?? found.stock_level ?? found.quantity_available ?? found.available_qty ?? null;
            const n = Number(raw);
            if (Number.isFinite(n)) return Math.max(0, Math.trunc(n));
        }

        return Infinity;
    } catch (e) {
        return Infinity;
    }
}

function addToCartFromMain(product) {
    const id = product?.id ?? 'main';
    const qty = getQty(id);
    // Hard-check against known stock on this product page (use computed stockCount)
    try {
        const avail = Number(stockCount.value || 0);
        if (avail !== null && Number.isFinite(avail) && avail >= 0) {
            if (avail > 0 && Number(qty) > avail) {
                try { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { id: id, requested: Number(qty), available: avail, message: `Доступно: ${avail} шт., вы попытались добавить ${qty} шт.` } })); } catch (e) {}
                return;
            }
            if (avail === 0) {
                try { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { id: id, requested: Number(qty), available: 0, message: `Товар закончился на складе.` } })); } catch (e) {}
                return;
            }
        }
    } catch (e) { /* ignore */ }

    let prod = (typeof product === 'object' && product !== null) ? Object.assign({}, product) : product;
    try {
        // If not the main product, attempt to detect stock via store (DOM or product fields)
        if (cartStore && typeof cartStore.detectStock === 'function') {
            const detected = cartStore.detectStock(product?.id ?? id);
            if (detected !== null && Number.isFinite(Number(detected))) {
                prod = Object.assign({}, prod, { stock: Number(detected) });
            }
        }
        // If this is the main product and we have stockCount, prefer it
        if (String(product?.id) === String(props.product?.id)) prod = Object.assign({}, prod, { stock: Number(stockCount.value || 0) });
    } catch (e) { /* ignore */ }

    addToCart(prod ?? id, qty);
}

// `computed` already imported at the top

// Pagination state
const pagination = ref(null); // will hold meta from server: current_page, last_page, links[]

// Helper: construct visibleLinks according to requested rules
const visibleLinks = computed(() => {
    if (!pagination.value || !Array.isArray(pagination.value.links)) return [];
    const links = pagination.value.links.map((l, idx) => ({ ...l, key: idx }));
    const current = pagination.value.current_page;
    const last = pagination.value.last_page;

    // Build result with ellipsis logic
    const result = [];

    links.forEach(link => {
        const labelNum = Number(link.label);

        if (!Number.isFinite(labelNum)) {
            // keep non-numeric (could be prev/next) but skip — we handle arrows separately
            return;
        }

        // Always include first and last
        if (labelNum === 1 || labelNum === last) {
            result.push(link);
            return;
        }

        // Include numbers near current (within 1)
        if (Math.abs(current - labelNum) <= 1) {
            result.push(link);
            return;
        }

        // Include current-2 and current+2 as potential places to show ellipsis
        // we'll insert '...' markers later if gap exists
    });

    // Ensure sequence sorted and insert ellipses where gaps > 1
    const labels = result.map(r => Number(r.label)).sort((a,b)=>a-b);
    const final = [];
    let lastAdded = null;
    labels.forEach(n => {
        if (lastAdded !== null && n - lastAdded > 1) {
            final.push({ label: '...' , key: `e-${lastAdded}-${n}`});
        }
        const raw = links.find(l => Number(l.label) === n);
        final.push(raw);
        lastAdded = n;
    });

    return final;
});

// Main method to fetch products with current filters and requested page
async function getProducts(page = 1) {
    // Ensure we send numeric ids
    const categories = (selectedCategories.value || []).map(v => Number(v)).filter(n => !Number.isNaN(n));
    const tags = (selectedTags.value || []).map(v => Number(v)).filter(n => !Number.isNaN(n));
    const prices = [currentPriceRange.value.min, currentPriceRange.value.max];

    try {
        const resp = await axios.post('/api/products', {
            categories,
            tags,
            prices,
            sort: sortOption.value,
            page: page,
        });

        const data = resp.data || {};

        // Products may be provided as resource array
        if (data.products) {
            const list = Array.isArray(data.products) ? data.products : (data.products.data ? data.products.data : data.products);
            try {
                displayedProducts.value = list.map(p => {
                    try {
                        const b = getBadge(p);
                        if (b) { p.badge = b.label ?? String(b); p.badge_obj = b; }
                        else if (p.badge && typeof p.badge === 'object') { p.badge_obj = p.badge; p.badge = p.badge.label ?? String(p.badge); }
                    } catch(e) {}
                    return p;
                });
            } catch(e) { displayedProducts.value = list }
            // Client-side sort as fallback
            sortDisplayedProducts();
        }

        // Update filters if returned
        if (data.filters) {
            filterList.value = Object.assign({}, filterList.value, data.filters);
        }

        // Accept pagination meta (we expect meta.current_page, meta.last_page, meta.links)
        if (data.meta) {
            // Some APIs nest 'meta' differently; adapt if necessary
            pagination.value = data.meta;
        } else if (data.pagination) {
            pagination.value = data.pagination;
        }

    } catch (error) {
        console.error('Ошибка при получении продуктов:', error);
    }
}

// Метод для применения фильтров
// Метод для применения фильтров — отправляет POST на /api/products
async function filterProducts() {
    // Delegate to getProducts with page reset to 1
    return getProducts(1);
}

// wrapper чтобы сохранить совместимость с сабмитом кнопки цен
function applyPriceFilter() {
    return filterProducts();
}

// quick-buy modal logic (Composition API helpers already imported above)
const page = usePage();
const showQuickBuy = ref(false);
const quickBuyLoading = ref(false);
const quickBuySuccess = ref('');
const showQuickBuySuccessModal = ref(false);
const quickBuyErrors = reactive({ name: null, phone: null, email: null });
const quickBuyForm = reactive({ name: '', phone: '', email: '', product_id: null, qty: 1 });
const editingAuth = ref(false);

const isPhoneValid = computed(() => {
    try {
        return String(quickBuyForm.phone || '').replace(/\D/g, '').length >= 11;
    } catch (e) { return false; }
});

const isAuth = computed(() => !!(page && page.props && page.props.user));

function resetQuickBuyForm() {
    quickBuyForm.name = '';
    quickBuyForm.phone = '';
    quickBuyForm.email = '';
    quickBuyForm.product_id = null;
    quickBuyForm.qty = 1;
    quickBuyErrors.name = null;
    quickBuyErrors.phone = null;
    quickBuyErrors.email = null;
}

function openQuickBuy(product) {
    resetQuickBuyForm();
    if (product && product.id) quickBuyForm.product_id = product.id;
    // Подхватываем текущее выбранное количество для этого товара
    try {
        const id = product && product.id ? product.id : (props.product && props.product.id ? props.product.id : 'main');
        let q = getQty(id);
        if (!q || Number.isNaN(Number(q))) q = 1;
        q = Math.max(1, Math.min(MAX_QUICK_BUY_QTY, Number(q)));
        const avail = getAvailableStock(product?.id ?? id);
        if (avail !== Infinity && Number.isFinite(Number(avail)) && q > avail) q = Math.max(1, Math.trunc(Number(avail)));
        quickBuyForm.qty = q;
    } catch (e) {}
    // prefill from Inertia page props user
    try {
        const user = page.props.user;
        if (user) {
            quickBuyForm.name = user.name ?? user.full_name ?? '';
            quickBuyForm.phone = user.phone ?? user.phone_number ?? user.tel ?? '';
            quickBuyForm.email = user.email ?? '';
        }
    } catch (e) {}
    editingAuth.value = false;
    showQuickBuy.value = true;
}

function closeQuickBuy() {
    showQuickBuy.value = false;
}

function closeQuickBuySuccess() {
    showQuickBuySuccessModal.value = false;
}

function formatPhoneInput(e) {
    // simple ru-phone mask: delegate to helper
    const val = e.target.value || '';
    const digits = String(val).replace(/\D/g, '');
    quickBuyForm.phone = formatPhoneFromDigits(digits);
    quickBuyErrors.phone = null;
}

const MAX_NAME = 50;
const MAX_EMAIL = 100;
const MAX_PHONE_DIGITS = 11; // digits-only limit
const MAX_QUICK_BUY_QTY = 99;

function formatPhoneFromDigits(digits) {
    let v = String(digits || '').replace(/[^0-9]/g, '');
    if (v.startsWith('8')) v = '7' + v.slice(1);
    if (v.length > MAX_PHONE_DIGITS) v = v.slice(0, MAX_PHONE_DIGITS);
    let out = '';
    if (v.length > 0) out = '+' + v[0];
    if (v.length >= 2) out += ' (' + v.slice(1, Math.min(4, v.length));
    if (v.length >= 4) out += ') ' + v.slice(4, Math.min(7, v.length));
    if (v.length >= 7) out += '-' + v.slice(7, Math.min(9, v.length));
    if (v.length >= 9) out += '-' + v.slice(9, Math.min(11, v.length));
    // ensure overall display limit
    return out.slice(0, 18);
}

function sanitizeName(value) {
    if (!value) return '';
    // allow latin, cyrillic (including ёЁ), space and hyphen
    return String(value).replace(/[^a-zA-Z\u0400-\u04FFёЁ\s-]/g, '').slice(0, MAX_NAME);
}

function onNameInput(e) {
    const val = e.target.value || '';
    const cleaned = sanitizeName(val);
    quickBuyForm.name = cleaned;
    quickBuyErrors.name = null;
}

function onPasteName(e) {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text') || '';
    const cleaned = sanitizeName(text);
    const el = e.target;
    const start = (el.selectionStart != null) ? el.selectionStart : (quickBuyForm.name || '').length;
    const end = (el.selectionEnd != null) ? el.selectionEnd : start;
    const cur = quickBuyForm.name || '';
    const next = (cur.slice(0, start) + cleaned + cur.slice(end)).slice(0, MAX_NAME);
    quickBuyForm.name = next;
    quickBuyErrors.name = null;
    nextTick(() => { try { el.setSelectionRange(start + cleaned.length, start + cleaned.length); } catch (e) {} });
}

function onEmailInput(e) {
    let v = e.target.value || '';
    if (v.length > MAX_EMAIL) v = v.slice(0, MAX_EMAIL);
    quickBuyForm.email = v;
    quickBuyErrors.email = null;
}

function onPasteEmail(e) {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text') || '';
    const cleaned = String(text).slice(0, MAX_EMAIL);
    const el = e.target;
    const start = (el.selectionStart != null) ? el.selectionStart : (quickBuyForm.email || '').length;
    const end = (el.selectionEnd != null) ? el.selectionEnd : start;
    const cur = quickBuyForm.email || '';
    const next = (cur.slice(0, start) + cleaned + cur.slice(end)).slice(0, MAX_EMAIL);
    quickBuyForm.email = next;
    quickBuyErrors.email = null;
    nextTick(() => { try { el.setSelectionRange(start + cleaned.length, start + cleaned.length); } catch (e) {} });
}

function onPastePhone(e) {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text') || '';
    const pasteDigits = String(text).replace(/\D/g, '');
    const curDigits = String(quickBuyForm.phone || '').replace(/\D/g, '');
    const combined = (curDigits + pasteDigits).slice(0, MAX_PHONE_DIGITS);
    quickBuyForm.phone = formatPhoneFromDigits(combined);
    quickBuyErrors.phone = null;
}

async function submitQuickBuy() {
    quickBuyErrors.name = quickBuyErrors.phone = quickBuyErrors.email = null;
    quickBuyLoading.value = true;
    quickBuySuccess.value = '';
    // basic client-side validation
    if (!quickBuyForm.phone) {
        quickBuyErrors.phone = 'Введите телефон';
        quickBuyLoading.value = false;
        return;
    }
    if (!isPhoneValid.value) {
        quickBuyErrors.phone = 'Неверный формат телефона';
        quickBuyLoading.value = false;
        return;
    }
    if (!quickBuyForm.name) {
        quickBuyErrors.name = 'Введите имя';
        quickBuyLoading.value = false;
        return;
    }
    try {
        let qty = Number(quickBuyForm.qty) || 1;
        // Clamp qty to sensible limits and available stock
        qty = Math.max(1, Math.min(MAX_QUICK_BUY_QTY, qty));
        const avail = getAvailableStock(quickBuyForm.product_id ?? props.product?.id ?? null);
        if (avail !== Infinity && Number.isFinite(Number(avail)) && qty > avail) {
            qty = Math.max(1, Math.trunc(Number(avail)));
        }
        quickBuyForm.qty = qty;
        const price = Number(getProductPriceValue(props.product) ?? props.product?.price ?? 0) || 0;
        const payload = {
            name: quickBuyForm.name,
            phone: quickBuyForm.phone,
            email: quickBuyForm.email,
            // legacy fields kept for compatibility
            product_id: quickBuyForm.product_id,
            qty: qty,
            // Items array required by server validation
            items: [
                {
                    id: quickBuyForm.product_id,
                    qty: qty,
                    price: price,
                    title: props.product?.title ?? props.product?.name ?? null,
                }
            ],
            totals: { total: qty * price }
        };
        const res = await axios.post('/quick-order', payload);
        // assume success — show informative modal
        quickBuyLoading.value = false;
        try { closeQuickBuy(); } catch (e) {}
        showQuickBuySuccessModal.value = true;
        resetQuickBuyForm();
    } catch (err) {
        quickBuyLoading.value = false;
        if (err.response && err.response.status === 422) {
            const data = err.response.data || {};
            quickBuyErrors.name = data.errors?.name?.[0] ?? null;
            quickBuyErrors.phone = data.errors?.phone?.[0] ?? null;
            quickBuyErrors.email = data.errors?.email?.[0] ?? null;
        } else {
            quickBuySuccess.value = 'Ошибка отправки. Попробуйте позже.';
            setTimeout(() => { quickBuySuccess.value = ''; }, 3000);
        }
    }
}
</script>
<template>
    <PublicLayout>
            <main>
        <!--Start Shop Details Breadcrumb-->
        <div class="shop-details-breadcrumb wow fadeInUp animated overflow-hidden ">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                                <div class="shop-details-inner">
                            <ul class="shop-details-menu">
                                <li><a href="/products">Продукты</a></li>
                                <li class="active product-title">{{ props.product?.title ?? props.product?.name ?? 'Product' }}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!--End Shop Details Breadcrumb-->
        <!--Start Shop Details Top-->
        <section class="shop-details-top two ">
            <div class="container">
                <div class="row mt--30">
                    <div class="col-xl-6 col-lg-6 mt-30 wow fadeInUp animated">
                        <div class="single-product-box one">
                            <div class="page-product-show-gallery">
                                <div class="mobile-gallery-viewport" @touchstart.passive="onMainTouchStart" @touchmove.passive="onMainTouchMove" @touchend.passive="onMainTouchEnd" @touchcancel.passive="onMainTouchEnd">
                                    <div class="mobile-gallery-track" :style="galleryTrackStyle">
                                        <template v-for="(img, idx) in mobileGallery" :key="`main-mobile-${idx}`">
                                            <div class="mobile-gallery-slide">
                                                <div class="single-item">
                                                    <img :src="img" alt="" loading="lazy" />
                                                    <div class="ptag">
                                                        <span v-if="getBadge(props.product)" :class="getBadgeClass(getBadge(props.product))">{{ getBadge(props.product).label }}</span>
                                                    </div>
                                                    <a href="#0" class="love" @click.prevent.stop="toggleWishlist(props.product)"> <i class="flaticon-like"></i> </a>
                                                </div>
                                            </div>
                                        </template>
                                    </div>
                                </div>
                                <div class="mobile-gallery-controls" v-if="showMainControls">
                                    <button type="button" class="mobile-slider-arrow mobile-slider-prev" @click.prevent="prevSlide" :disabled="currentSlide === 0" aria-label="Previous slide">
                                        <i class="flaticon-left-arrow-1"></i>
                                    </button>
                                    <button type="button" class="mobile-slider-arrow mobile-slider-next" @click.prevent="nextSlide" :disabled="currentSlide === mobileGallery.length - 1" aria-label="Next slide">
                                        <i class="flaticon-next-1"></i>
                                    </button>
                                </div>
                                <div class="mobile-gallery-thumbs" ref="thumbListRef">
                                    <button v-for="(img, idx) in mobileGallery" :key="`thumb-${idx}`" type="button" class="thumbnail-button" :class="{ active: idx === currentSlide }" @click.prevent="selectThumbnail(idx)">
                                        <img :src="img" :alt="`thumbnail-${idx}`" loading="lazy" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xl-6 col-lg-6 mt-30 wow fadeInUp animated">
                        <div class="shop-details-top-right ">
                            <div class="shop-details-top-right-content-box">
                                <div class="shop-details-top-title">
                                    <h3 class="product-title">{{ props.product?.title ?? props.product?.name ?? 'Product' }}</h3>
                                </div>
                                <div class="shop-details-top-price-box">
                                    <h3>
                                        {{ formatPrice(props.product?.price) }}
                                        <del v-if="props.product?.old_price">{{ formatPrice(props.product?.old_price) }}</del>
                                    </h3>
                                </div>
                                <div class="product-quantity">
                                    <h4>Количество</h4>
                                    <div class="product-quantity-box d-flex align-items-center flex-wrap">
                                        <div class="qty mr-2">
                                            <div class="qtySelector text-center">
                                                <span class="decreaseQty" @click.prevent="decQtyFor(props.product?.id ?? 'main')"><i class="flaticon-minus"></i></span>
                                                <input type="number" class="qtyValue" :value="getQty(props.product?.id ?? 'main')" @input="(e) => setQty(props.product?.id ?? 'main', e.target.value)" :min="1" :max="getAvailableStock(props.product?.id ?? 'main')" />
                                                <span class="increaseQty" @click.prevent="incQtyFor(props.product?.id ?? 'main')"> <i class="flaticon-plus"></i> </span>
                                            </div>
                                        </div>
                                        <div class="product-quantity-check"> <i class="flaticon-select"></i>
                                            <p>В наличии</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="shop-details-top-order-now">
                                    <i class="flaticon-point"></i>
                                    <p v-if="stockCount > 0">Закажите сейчас, осталось всего {{ stockCount }}!</p>
                                    <p v-else>Нет в наличии</p>
                                </div>
                                <div class="shop-details-top-cart-box-btn"> <button class="btn--primary style2 " @click.prevent.stop="addToCartFromMain(props.product)">Добавить в корзину</button> </div>
                                <div class="shop-details-top-buy-now-btn"> <button class="btn--primary" @click.prevent.stop="openQuickBuy(props.product)">Купить в 1 клик</button> </div>
                                <hr class="shop-details-separator my-3" />

                                <!-- Product description inserted inside right column (vertical: description then content) -->
                                <div class="product-drescription">
                                    <div class="description-block mt-30">
                                            <h4>Описание</h4>
                                            <p class="product-description" :style="{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word' }">{{ props.product?.description || 'Описание отсутствует.' }}</p>
                                        </div>
                                    <div class="content-block mt-3">
                                        <h4>Характеристики товара</h4>
                                        <div v-if="props.product?.content" class="product-content" v-html="props.product.content" :style="{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word' }"></div>
                                        <p v-else class="mb-0 product-description" :style="{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowWrap: 'break-word' }">{{ props.product?.description || 'Описание отсутствует.' }}</p>
                                    </div>
                                </div>

                                <hr class="shop-details-separator my-3" />

                                <ul class="shop-details-top-category-tags">
                                    <li class="show-inline-1">Категория: <span>{{ categoryTitle || '—' }}</span></li>
                                    <li class="show-inline-2">Тег: <span v-if="tagsText">{{ tagsText }}</span><span v-else>—</span></li>
                                </ul>
                                <ul class="shop-details-top-feature">
                                    <li>
                                        <div class="icon"> <i class="flaticon-portfolio"></i> </div>
                                        <div class="text">
                                            <p>Гарантия возврата денег</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="icon"> <i class="flaticon-truck"></i> </div>
                                        <div class="text">
                                            <p>Бесплатная доставка и возврат</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div class="icon"> <i class="flaticon-security"></i> </div>
                                        <div class="text">
                                            <p>Онлайн техподдержка</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!--End Shop Details Top-->

        <!-- Categories tab Start -->
        <section class="recent-products pt-60 pb-120 wow fadeInUp overflow-hidden">
            <!-- Temporary debug UI (visible when ?debug=1) -->
            <div v-if="__debug_ui" class="show-inline-3">
                <strong>Debug:</strong>
                <div>Similar products count: <strong>{{ similarProducts.length }}</strong></div>
                <div class="show-inline-4">
                    <template v-for="p in similarProducts" :key="`debug-${p.id}`">
                        <div class="show-inline-5">
                            ID: <strong>{{ p.id }}</strong>
                            — Title: <span>{{ getProductTitle(p) }}</span>
                            — Image src: <code class="show-inline-6">{{ resolveImg(p.image_url ?? p.image ?? p.preview_image) }}</code>
                        </div>
                    </template>
                </div>
            </div>
            <div class="container ">
                <div class="row">
                    <div class="col-12 wow fadeInUp animated">
                        <div class="section-head text-center">
                            <h2>Похожие продукты </h2>
                        </div>
                    </div>
                </div>
                <div class="row wow fadeInUp animated">
                    <div class="page-product-show-category-slider">
                        <template v-if="relatedProductsSlides && relatedProductsSlides.length">
                            <div class="related-products-slider" @mouseenter="stopRelatedAutoplay" @mouseleave="startRelatedAutoplay">
                                <div class="related-products-viewport"
                                     ref="sliderViewportRef"
                                     @pointerdown="onSliderPointerDown"
                                     @pointermove="onSliderPointerMove"
                                     @pointerup="onSliderPointerUp"
                                     @pointercancel="onSliderPointerUp">
                                    <div class="related-products-track"
                                         ref="sliderTrackRef"
                                         :style="relatedTrackStyle"
                                         @transitionend="onRelatedTrackTransitionEnd">
                                        <div class="related-product-card"
                                             v-for="(p, idx) in relatedProductsSlides"
                                             :key="`related-${idx}-${p.id}`"
                                             :data-id="p.id"
                                             :data-stock="p.stock ?? p.count ?? p.quantity ?? p.available ?? p.in_stock ?? p.inventory ?? p.stock_level ?? p.quantity_available ?? p.available_qty ?? null">
                                            <div class="products-three-single no-hover-swap">
                                                <div class="products-three-single-img" :data-id="p.id" :data-stock="p.stock ?? p.count ?? p.quantity ?? p.available ?? p.in_stock ?? p.inventory ?? p.stock_level ?? p.quantity_available ?? p.available_qty ?? null">
                                                    <a :href="`/products/${p.id}`" class="d-block" @pointerdown.stop>
                                                        <img :src="resolveImg(p.image_url ?? p.image ?? p.preview_image)" class="first-img show-inline-7" alt="" loading="lazy" />
                                                    </a>
                                                    <div class="products-grid-one__badge-box">
                                                        <span v-if="getBadge(p)" :class="getBadgeClass(getBadge(p))">{{ getBadge(p).label }}</span>
                                                    </div>
                                                    <button class="addcart btn--primary style2" @pointerdown.stop @click.prevent.stop="addToCartFromMain(p)" :data-id="p.id" :data-stock="p.stock ?? p.count ?? p.quantity ?? p.available ?? p.in_stock ?? p.inventory ?? p.stock_level ?? p.quantity_available ?? p.available_qty ?? null">Добавить в корзину</button>
                                                    <div class="products-grid__usefull-links">
                                                        <ul>
                                                            <li>
                                                                <a href="#" @pointerdown.stop @click.prevent.stop="toggleWishlist(p)" :class="{ active: isInWishlist(p) }" :aria-pressed="isInWishlist(p)">
                                                                    <i class="flaticon-heart"> </i>
                                                                    <span> ИЗБРАННОЕ</span>
                                                                </a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                                <div class="products-three-single-content text-center">
                                                    <span>{{ getProductCategoryTitle(p) }}</span>
                                                    <h5><a :href="`/products/${p.id}`" class="product-title">{{ getProductTitle(p) }}</a></h5>
                                                    <p>{{ formatPrice(getProductPriceValue(p)) }}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="related-products-controls">
                                    <button type="button" class="category-slider-arrow category-slider-prev" @click.prevent="prevRelatedSlide" aria-label="Previous similar product">
                                        <i class="flaticon-left-arrow-1"></i>
                                    </button>
                                    <button type="button" class="category-slider-arrow category-slider-next" @click.prevent="nextRelatedSlide" aria-label="Next similar product">
                                        <i class="flaticon-next-1"></i>
                                    </button>
                                </div>
                            </div>
                        </template>
                        <template v-else>
                            <div class="products-three-single">
                                <div class="products-three-single-img"> 
                                    <a href="/" class="d-block"> <img src="/assets/images/home-three/products-1.jpg" class="first-img" alt="" /> </a>
                                    <div class="products-grid-one__badge-box"> <span class="bg_black badge discount">-30%</span> </div>
                                    <a href="#" class="addcart btn--primary style2" @click.prevent="addToCart({ id: 'fallback-'+(Date.now()), title: 'Product', price: 100, image: '/assets/images/home-three/products-1.jpg' })"> Добавить в корзину </a>
                                </div>
                                <div class="products-three-single-content text-center"> <span>Ошибка!</span>
                                    <h5><a href="/">Временно не доступно</a></h5>
                                    <p>100.00</p>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
            </div>
        </section> <!-- Categories tab End -->
    </main>
        <!-- Quick-buy modal (teleported to body) -->
        <teleport to="body">
            <div v-if="showQuickBuy" class="qb-backdrop" @click.self="closeQuickBuy">
                <div class="qb-modal" role="dialog" aria-modal="true">
                    <button class="qb-close" type="button" aria-label="Закрыть" @click="closeQuickBuy">×</button>
                    <h3>Купить в 1 клик</h3>
                    <div v-if="quickBuySuccess" class="qb-success">{{ quickBuySuccess }} <button class="qb-ok" v-if="quickBuySuccess" @click="closeQuickBuy">Ок</button></div>
                    <form @submit.prevent="submitQuickBuy" novalidate>
                        <template v-if="!isAuth || editingAuth">
                            <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                <label class="base-ui-input-row__label__T7rC">Имя</label>
                                <input class="base-ui-input-row__input__-AGe" placeholder="Имя" type="text" v-model="quickBuyForm.name" maxlength="50" @input="onNameInput" @paste="onPasteName" />
                                <div v-if="quickBuyErrors.name" class="qb-error">{{ quickBuyErrors.name }}</div>
                            </div>
                            <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                <label class="base-ui-input-row__label__T7rC">Телефон</label>
                                <input class="base-ui-input-row__input__-AGe" placeholder="Телефон" type="tel" v-model="quickBuyForm.phone" @input="formatPhoneInput" @paste="onPastePhone" maxlength="18" />
                                <div v-if="quickBuyErrors.phone" class="qb-error">{{ quickBuyErrors.phone }}</div>
                            </div>
                            <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                <label class="base-ui-input-row__label__T7rC">Почта</label>
                                <input class="base-ui-input-row__input__-AGe" placeholder="Почта" type="email" v-model="quickBuyForm.email" maxlength="100" @input="onEmailInput" @paste="onPasteEmail" />
                                <div v-if="quickBuyErrors.email" class="qb-error">{{ quickBuyErrors.email }}</div>
                            </div>
                        </template>
                        <template v-else>
                            <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                <p>Заказ будет оформлен на:</p>
                                <p><strong>{{ quickBuyForm.name || (page.props.user?.name ?? '—') }}</strong></p>
                                <p>{{ quickBuyForm.phone || (page.props.user?.phone ?? '—') }}</p>
                                <p>{{ quickBuyForm.email || (page.props.user?.email ?? '—') }}</p>
                                <button type="button" class="btn--link" @click="editingAuth = true">Изменить</button>
                            </div>
                        </template>
                        <div class="qb-actions">
                            <button type="submit" class="btn--primary" :disabled="quickBuyLoading || !isPhoneValid || !quickBuyForm.name">{{ quickBuyLoading ? 'Отправка...' : 'Подтвердить заказ' }}</button>
                        </div>
                    </form>
                </div>
            </div>
        </teleport>
        <!-- Quick-buy success modal -->
        <teleport to="body">
                <div v-if="showQuickBuySuccessModal" class="qb-backdrop" @click.self="closeQuickBuySuccess">
                <div class="qb-modal" role="dialog" aria-modal="true">
                    <button class="forgot-modal__close" type="button" aria-label="Закрыть" @click="closeQuickBuySuccess">×</button>
                    <h3>Заказ оформлен</h3>
                    <div class="qb-body">
                        <p>Спасибо за ваш заказ. Мы свяжемся с вами в ближайшее время для подтверждения.</p>
                        <p class="qb-secondary" style="font-size:0.85em;color:#6b7280;margin-top:8px;">Подробности отправлены на вашу электронную почту.</p>
                        <div class="qb-actions" style="margin-top:12px; text-align:right;">
                            <button class="btn--primary" @click="closeQuickBuySuccess">Ок</button>
                        </div>
                    </div>
                </div>
            </div>
        </teleport>
    </PublicLayout>
</template>

