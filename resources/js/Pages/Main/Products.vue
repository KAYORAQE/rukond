<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
// use global stylesheet from public assets so component styles are consistent
import '/assets/css/style.css';
import { getBreadcrumbImage } from '../../breadcrumbs';
import { onMounted, onUnmounted, ref, watch, reactive, computed } from 'vue';
import { Link, usePage } from '@inertiajs/inertia-vue3';
import { useCartStore } from '../../stores/cart';
const page = usePage();
const breadcrumbImage = computed(() => {
    try {
        const server = page.props?.value?.breadcrumbs;
        if (server && server['Main/Products']) return server['Main/Products'];
    } catch (e) {}
    return getBreadcrumbImage('Main/Products');
});
import noUiSlider from 'nouislider';
import 'nouislider/dist/nouislider.css';

// Состояние для фильтров
const filterList = ref({
    categories: [],
    tags: [],
    price: null
});

// Небольшая утилита для форматирования цены
function formatCurrency(value) {
    if (value === null || value === undefined || value === '') return '';
    const num = Number(value);
    if (Number.isNaN(num)) return value;
    // Отображаем целые числа с разделителем тысяч пробелом и знаком ₽
    try {
        const rounded = Math.round(num);
        return new Intl.NumberFormat('ru-RU').format(rounded) + ' ₽';
    } catch (e) {
        return String(Math.round(num)) + ' ₽';
    }
}

// Русская форма множественного числа для слова "товар"
function pluralize(count, forms) {
    const n = Number(count) || 0;
    const n10 = n % 10;
    const n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return forms[0];
    if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
    return forms[2];
}

// Убираем HTML и усекаем строку до заданной длины
function stripHtml(text) {
    if (text === null || text === undefined) return '';
    return String(text).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

function truncate(text, length = 25) {
    const s = stripHtml(text);
    return s.length > length ? s.slice(0, length) + '...' : s;
}

// Поля и их лимиты в символах для отображения в list-view
const LIMITS = {
    description: 200,
    specs: 150,
    category: 40,
    tag: 20,
};

function displayCategory(product) {
    try {
        return product && product.category && product.category.title ? truncate(product.category.title, LIMITS.category) : '';
    } catch (e) { return '' }
}

function displayTags(product) {
    try {
        if (!product || !product.tags || !product.tags.length) return '';
        const titles = product.tags.map(t => (t && (t.title || t.name)) ? (t.title || t.name) : String(t)).slice(0, 3);
        return truncate(titles.join(', '), LIMITS.tag);
    } catch (e) { return '' }
}

function displaySpecs(product) {
    try {
        if (!product) return '';
        // Попробуем несколько распространённых полей
        const raw = product.specifications || product.specs || product.features || product.characteristics || '';
        if (!raw) return '';
        if (typeof raw === 'string') return truncate(raw, LIMITS.specs);
        if (Array.isArray(raw)) return truncate(raw.join(', '), LIMITS.specs);
        // object -> serialize first few entries
        if (typeof raw === 'object') return truncate(Object.entries(raw).map(([k,v])=>`${k}: ${v}`).slice(0,3).join('; '), LIMITS.specs);
        return '';
    } catch (e) { return '' }
}

// Определяет бейдж для продукта (клиентский fallback, если сервер не вернул badge)
function getBadge(product) {
    if (!product) return null;
    // Если сервер уже вернул объект badge — используем его
    if (product.badge && typeof product.badge === 'object') return product.badge;
    if (product.badge_obj && typeof product.badge_obj === 'object') return product.badge_obj;

    // Попытка вычислить скидку
    const oldp = Number(product.old_price ?? product.original_price ?? product.compare_price ?? 0) || 0;
    const price = Number(product.price ?? 0) || 0;
    if (oldp > 0 && price > 0 && oldp > price) {
        const pct = Math.round(((oldp - price) / oldp) * 100);
        if (pct > 0) return { type: 'discount', label: `-${pct}%`, value: pct };
    }

    // Новинка — создано в пределах 30 дней
    try {
        if (product.created_at) {
            const created = new Date(product.created_at);
            const days = 30;
            const cutoff = new Date();
            cutoff.setDate(cutoff.getDate() - days);
            if (created > cutoff) return { type: 'new', label: 'НОВИНКА' };
        }
    } catch (e) { /* ignore */ }

    // Хит — по sold_count >= 50
    const sold = Number(product.sold_count ?? product.sold ?? 0) || 0;
    if (sold >= 50) return { type: 'hit', label: 'ХИТ', value: sold };

    // Попробуем метки/теги как fallback
    try {
        if (product.tags && Array.isArray(product.tags)) {
            for (const t of product.tags) {
                const title = (t && (t.title || t.name)) ? String((t.title || t.name)).toLowerCase() : '';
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
    // Дополнительные пропсы могут включать фильтры, поисковые запросы и т.д.
    filters: Object,
});

// Локальное отображаемое состояние продуктов (можно обновлять клиентски после POST)
const displayedProducts = ref([]);
const searchQuery = ref('');
// Плейсхолдер для изображений, если у продукта нет картинки
const placeholder = '/assets/images/placeholder.png';

// Управление активной вкладкой 'grid' | 'list'
const activeTab = ref('grid');

// Нормализует URL изображения: возвращает абсолютный путь
function resolveImg(url) {
    // handle null/undefined quickly (but allow numeric 0 if ever used)
    if (url === null || url === undefined) return placeholder;

    // If an object/array is passed, try to extract common properties
    if (typeof url === 'object') {
        // arrays: take first element
        if (Array.isArray(url) && url.length) {
            url = url[0];
        } else {
            url = url.image_url ?? url.url ?? url.path ?? url.src ?? url[0] ?? null;
        }
    }

    if (url === null || url === undefined) return placeholder;

    // only strings left from here
    if (typeof url !== 'string') return placeholder;

    url = url.trim();
    if (!url) return placeholder;

    // Accept data URLs and blob URLs as-is
    if (url.startsWith('data:') || url.startsWith('blob:')) return url;

    // Accept protocol-relative and absolute URLs
    if (url.startsWith('//') || url.startsWith('http://') || url.startsWith('https://')) return url;

    // Normalize backslashes (Windows paths) and remove leading slashes
    url = url.replace(/\\+/g, '/').replace(/^\/+/, '');

    // Absolute path on the site (now normalized)
    if (url.startsWith('/')) return url;

    // Laravel storage paths
    if (url.startsWith('storage/')) return `/${url}`;

    // Common uploads directory (public/uploads or /uploads)
    if (url.startsWith('uploads/') || url.includes('/uploads/')) return `/${url}`;

    // Some imports may be relative filenames placed in assets/images/shop — keep existing fallback
    return `/assets/images/shop/${url}`;
}

// 2. УДАЛЕНИЕ: Убираем ручной запрос данных (axios/this.getProducts)
// Используем onMounted только для инициализации внешних библиотек (если необходимо).
// Состояние фильтров
const selectedCategories = ref([]);
const selectedTags = ref([]);
const shopSidebarRef = ref(null);
const currentPriceRange = ref({
    min: 0,
    max: 0
});

// Ручной ввод для полей "От" и "До"
const manualMin = ref(null);
const manualMax = ref(null);
// Флаги редактирования — предотвращают перезапись полей во время ввода
const editingMin = ref(false);
const editingMax = ref(false);

// Флаги ошибок для полей цены (true -> подсветка ошибки)
const priceErrors = reactive({ min: false, max: false });
function onFocusMin() { editingMin.value = true; }
function onBlurMin() {
    editingMin.value = false;
    // при уходе фокуса синхронизируем значение с слайдером, если введено число
    if (manualMin.value !== null && manualMin.value !== '' && !Number.isNaN(Number(manualMin.value))) {
        const n = Number(manualMin.value);
        currentPriceRange.value.min = n;
        try { if (sliderInstance) sliderInstance.set([n, currentPriceRange.value.max]); } catch(e){}
    }
}

function onFocusMax() { editingMax.value = true; }
function onBlurMax() {
    editingMax.value = false;
    if (manualMax.value !== null && manualMax.value !== '' && !Number.isNaN(Number(manualMax.value))) {
        const n = Number(manualMax.value);
        currentPriceRange.value.max = n;
        try { if (sliderInstance) sliderInstance.set([currentPriceRange.value.min, n]); } catch(e){}
    }
}

// Опция сортировки: 'default' | 'price_asc' | 'price_desc'
// По умолчанию — серверная сортировка (Default)
const sortOption = ref('default');

// Кастомный nice-select: состояние открытия и список опций
const dropdownOpen = ref(false);
const sortSelectRef = ref(null);
const sortOptionsList = [
    { value: 'default', label: 'По умолчанию' },
    { value: 'price_desc', label: 'По убыванию цены' },
    { value: 'price_asc', label: 'По возрастанию цены' },
];

function optionLabel(val) {
    const o = sortOptionsList.find(x => x.value === val);
    return o ? o.label : '';
}

function toggleSortDropdown() {
    dropdownOpen.value = !dropdownOpen.value;
}

function setSort(val) {
    sortOption.value = val;
    dropdownOpen.value = false;
    // применяем фильтр/перезапрос списка
    try { filterProducts(); } catch (e) { /* ignore */ }
}

onMounted(() => {
    const handler = (ev) => {
        try {
            const el = sortSelectRef.value || document.querySelector('.nice-select');
            if (!el) return;
            if (!el.contains(ev.target)) dropdownOpen.value = false;
        } catch (e) {}
    };
    document.addEventListener('click', handler);
    onUnmounted(() => document.removeEventListener('click', handler));
});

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
            const minV = Number(values[0]);
            const maxV = Number(values[1]);
            currentPriceRange.value = {
                min: minV,
                max: maxV
            };
            // синхронизируем поля ввода, но не перезаписываем поля, если пользователь сейчас вводит
            if (!editingMin.value) manualMin.value = String(Math.round(minV));
            if (!editingMax.value) manualMax.value = String(Math.round(maxV));
        });
    }
}

// если пользователь меняет поля вручную — обновляем слайдер и текущее состояние
watch(manualMin, (v) => {
    // игнорируем пустой ввод и изменения во время фокусного редактирования (чтобы не мешать набору числа)
    if (editingMin.value) return;
    if (v === null || v === undefined || v === '') return;
    const n = Number(v);
    if (Number.isNaN(n)) return;
    const newMin = n;
    if (Number.isFinite(currentPriceRange.value.max) && newMin > Number(currentPriceRange.value.max)) {
        currentPriceRange.value.max = newMin;
        manualMax.value = String(newMin);
    }
    currentPriceRange.value.min = newMin;
    try { if (sliderInstance) sliderInstance.set([newMin, currentPriceRange.value.max]); } catch(e){}
}, { immediate: false });

watch(manualMax, (v) => {
    if (editingMax.value) return;
    if (v === null || v === undefined || v === '') return;
    const n = Number(v);
    if (Number.isNaN(n)) return;
    const newMax = n;
    if (Number.isFinite(currentPriceRange.value.min) && newMax < Number(currentPriceRange.value.min)) {
        currentPriceRange.value.min = newMax;
        manualMin.value = String(newMax);
    }
    currentPriceRange.value.max = newMax;
    try { if (sliderInstance) sliderInstance.set([currentPriceRange.value.min, newMax]); } catch(e){}
}, { immediate: false });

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

// Attach computed badge to each product object if missing
function attachBadges(arr) {
    if (!Array.isArray(arr)) return arr;
    return arr.map((p) => { 
        try { 
            if (!p) return p; 
            const computed = (!p.badge && !p.badge_obj) ? getBadge(p) : (p.badge_obj ?? (typeof p.badge === 'object' ? p.badge : null));
            if (computed) {
                try { p.badge_obj = computed; } catch(e){}
                try { p.badge = computed.label ?? String(computed); } catch(e){}
            } else if (p.badge && typeof p.badge === 'object') {
                try { p.badge_obj = p.badge; p.badge = p.badge.label ?? String(p.badge); } catch(e){}
            }
            return p; 
        } catch (e) { return p; } 
    });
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
        displayedProducts.value = attachBadges(props.products.data ? props.products.data : props.products);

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

    // NOTE: убираем чтение из localStorage — требование: при перезагрузке страницы
    // значения фильтра (включая позицию слайдера) должны сбрасываться.
    // После нажатия кнопки Filter значения сохраняются в памяти (текущие реактивные переменные),
    // поэтому слайдер останется там, где пользователь его поставил до перезагрузки.
    // Инициализируем локальную корзину из localStorage
    try { loadCartFromStorage(); } catch (e) { /* already handled in loader */ }
        try { loadWishlistFromStorage(); } catch (e) { /* handled in loader */ }
    // listen for global site search events (from header layout or other components)
    try {
        document.addEventListener('site-search', (ev) => {
            try {
                const q = ev && ev.detail ? (ev.detail.query || '') : '';
                searchQuery.value = q;
                // perform search with current filters
                getProducts(1);
                // notify other listeners (header inputs) about current query
                document.dispatchEvent(new CustomEvent('search:update', { detail: { query: q } }));
            } catch (e) { console.warn('site-search handler error', e); }
        });
    } catch (e) {}
    // If page URL contains ?search=... use it to initialize searchQuery and fetch
    try {
        const params = (typeof window !== 'undefined' && window.location) ? new URLSearchParams(window.location.search) : null;
        const initial = params ? (params.get('search') || '') : '';

        // detect page reload (hard refresh) — then we want to reset search
        let isReload = false;
        try {
            const navEntries = (performance && typeof performance.getEntriesByType === 'function') ? performance.getEntriesByType('navigation') : null;
            if (navEntries && navEntries.length && navEntries[0].type) {
                isReload = navEntries[0].type === 'reload';
            } else if (performance && performance.navigation) {
                // deprecated API fallback
                isReload = performance.navigation.type === 1;
            }
        } catch (ee) {
            isReload = false;
        }

        if (initial) {
            if (isReload) {
                // On hard reload ignore the query and reset URL so results don't persist
                searchQuery.value = '';
                try { history.replaceState({}, '', '/products'); } catch (e) {}
                await getProducts(1);
            } else {
                searchQuery.value = initial;
                document.dispatchEvent(new CustomEvent('search:update', { detail: { query: initial } }));
                await getProducts(1);
            }
        }
    } catch (e) { /* ignore URL parsing errors */ }
});

// Handle local search form submit: propagate event and fetch products
function onSearchSubmit(e) {
    try {
        const q = (searchQuery.value || '').trim();
        // notify layout and other listeners
        document.dispatchEvent(new CustomEvent('site-search', { detail: { query: q } }));
        // fetch products using new query
        getProducts(1);
    } catch (e) { console.warn('onSearchSubmit failed', e); }
}

// Keep header inputs in sync when searchQuery changes locally
watch(searchQuery, (val) => {
    try {
        document.dispatchEvent(new CustomEvent('search:update', { detail: { query: val || '' } }));
    } catch (e) {}
});

// legacy DOM-based quick view removed — используем Vue-quickview

// quick view removed — legacy Vue-quickview implementation deleted

// Для legacy popup (внутри карточки продукта) — карта количеств по id продукта
const qtyMap = reactive({});

// Убедиться, что для продукта есть значение qty (по умолчанию 1)
function ensureQtyFor(id) {
    const key = String(id);
    if (!qtyMap[key] || Number(qtyMap[key]) < 1) qtyMap[key] = 1;
    return qtyMap[key];
}

function incQtyFor(id) {
    const key = String(id);
    ensureQtyFor(key);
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
    qtyMap[key] = v;
}

function addToCartFromPopup(product, id) {
    if (!product || !id) return;
    const key = String(id);
    const qty = Math.max(1, Number(qtyMap[key]) || 1);
    addToCart(product, qty);
}

// Инициализируем qtyMap для текущих отображаемых продуктов
watch(displayedProducts, (list) => {
    if (!Array.isArray(list)) return;
    list.forEach(p => {
        if (!p || p.id === undefined || p.id === null) return;
        const k = String(p.id);
        if (!qtyMap[k]) qtyMap[k] = 1;
    });
}, { immediate: true });

// Cart state and helpers (stored in localStorage as 'cart')
const cart = ref([]);

// Pinia cart store — keep in sync so header updates instantly
const cartStore = useCartStore();

function loadCartFromStorage() {
    try {
        // Prefer the Pinia store as the source of truth
        if (cartStore && typeof cartStore.load === 'function') {
            cartStore.load();
            // cartStore.cart is a ref, use its value
            cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : (Array.isArray(JSON.parse(localStorage.getItem('cart') || '[]')) ? JSON.parse(localStorage.getItem('cart') || '[]') : [])) ? (cartStore.cart && cartStore.cart.value ? cartStore.cart.value.slice() : JSON.parse(localStorage.getItem('cart') || '[]')) : [];
        } else {
            const raw = localStorage.getItem('cart');
            const parsed = raw ? JSON.parse(raw) : [];
            cart.value = Array.isArray(parsed) ? parsed : [];
        }
    } catch (e) {
        console.warn('Не удалось загрузить корзину из localStorage', e);
        cart.value = [];
    }
    // Sidebar: do NOT add `active` on load; only toggle via the filter button.
    // On resize we remove `active` and overlay when moving to larger screens.
    const updateSidebarActive = () => {
        try {
            const el = shopSidebarRef.value || document.querySelector('.shop-grid-sidebar');
            const overlayEl = document.querySelector('.sidebar-overlay');
            if (!el) return;
            if (window.innerWidth > 767) {
                el.classList.remove('active');
                if (overlayEl) overlayEl.classList.remove('active');
                try { document.body.classList.remove('no-scroll'); } catch(e){}
            }
        } catch (e) { /* ignore */ }
    };

    // ensure no `active` on initial load
    try {
        const el0 = shopSidebarRef.value || document.querySelector('.shop-grid-sidebar');
        const ov0 = document.querySelector('.sidebar-overlay');
        if (el0) el0.classList.remove('active');
        if (ov0) ov0.classList.remove('active');
        try { document.body.classList.remove('no-scroll'); } catch(e){}
    } catch(e){}

    window.addEventListener('resize', updateSidebarActive);

    // Open button and overlay for closing (mobile)
    const openBtn = document.querySelector('.slidebarfilter');
    const overlayEl = document.querySelector('.sidebar-overlay');

    const openHandler = () => {
        try {
            const el = shopSidebarRef.value || document.querySelector('.shop-grid-sidebar');
            if (el) el.classList.add('active');
            if (overlayEl) overlayEl.classList.add('active');
            try { document.body.classList.add('no-scroll'); } catch(e){}
        } catch(e){}
    };

    const closeHandler = () => {
        try {
            const el = shopSidebarRef.value || document.querySelector('.shop-grid-sidebar');
            if (el) el.classList.remove('active');
            if (overlayEl) overlayEl.classList.remove('active');
            try { document.body.classList.remove('no-scroll'); } catch(e){}
        } catch(e){}
    };

    if (openBtn) openBtn.addEventListener('click', openHandler);
    if (overlayEl) overlayEl.addEventListener('click', closeHandler);

    // remember to cleanup on unmount
    onUnmounted(() => {
        try { window.removeEventListener('resize', updateSidebarActive); } catch(e){}
        try { if (openBtn) openBtn.removeEventListener('click', openHandler); } catch(e){}
        try { if (overlayEl) overlayEl.removeEventListener('click', closeHandler); } catch(e){}
    });
}

function saveCartToStorage() {
    try {
        localStorage.setItem('cart', JSON.stringify(cart.value || []));
    } catch (e) {
        console.warn('Не удалось сохранить корзину в localStorage', e);
    }
}

// Wishlist state (localStorage fallback + API sync)
const wishlist = ref([]);

function loadWishlistFromStorage() {
    try {
        const raw = localStorage.getItem('wishlist');
        let parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) parsed = parsed ? [parsed] : [];
        wishlist.value = parsed.map(x => {
                // if stored as scalar id -> convert to object
            if (x === null || x === undefined) return null;
            if (typeof x === 'number' || (typeof x === 'string' && x.match(/^\d+$/))) {
                return { id: Number(x), qty: 1 };
            }
            if (typeof x === 'object') {
                return {
                    id: Number(x.id ?? x.product_id ?? x.productId ?? x[0] ?? null),
                    title: x.title ?? x.name ?? null,
                    price: x.price ?? x.amount ?? null,
                    image_url: x.image_url ?? x.image ?? null,
                    stock: x.stock ?? x.count ?? x.quantity ?? x.available ?? x.in_stock ?? x.inventory ?? x.stock_level ?? x.quantity_available ?? x.available_qty ?? null,
                    qty: Number(x.qty ?? 1)
                };
            }
            return null;
        }).filter(Boolean);
    } catch (e) {
        console.warn('Не удалось загрузить wishlist из localStorage', e);
        wishlist.value = [];
    }
}

function getCsrfToken() {
    try {
        const m = document.querySelector('meta[name="csrf-token"]');
        return m ? m.getAttribute('content') : null;
    } catch (e) {
        return null;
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
    if (!product || product.id === undefined || product.id === null) return false;
    const id = Number(product.id);
    return wishlist.value.some(i => Number(i.id) === id);
}

async function addToWishlist(product) {
    if (!product || !product.id) return;
    const id = Number(product.id);
    // Build snapshot for this product
        const item = {
        id: id,
        title: product.title ?? product.name ?? '',
        price: Number(product.price) || 0,
        image_url: product.image_url ?? product.image ?? null,
            stock: product.count ?? product.quantity ?? product.stock ?? product.available ?? product.in_stock ?? product.inventory ?? product.stock_level ?? product.quantity_available ?? product.available_qty ?? null,
        qty: Math.max(1, Number(getQty(id)) || 1)
    };

    // Merge with localStorage existing wishlist to avoid overwriting previous items
    try {
        const raw = localStorage.getItem('wishlist');
        let parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) parsed = [];

        // Normalize parsed into objects for comparison
        const parsedObjs = parsed.map(x => {
            if (x === null || x === undefined) return null;
            if (typeof x === 'number' || (typeof x === 'string' && String(x).match(/^\d+$/))) {
                return { id: Number(x), qty: 1 };
            }
            if (typeof x === 'object') {
                return {
                    id: Number(x.id ?? x.product_id ?? x.productId ?? x[0] ?? null),
                    title: x.title ?? x.name ?? null,
                    price: x.price ?? x.amount ?? null,
                    image_url: x.image_url ?? x.image ?? null,
                    stock: x.stock ?? x.count ?? x.quantity ?? x.available ?? x.in_stock ?? x.inventory ?? x.stock_level ?? x.quantity_available ?? x.available_qty ?? null,
                    qty: Number(x.qty ?? 1)
                };
            }
            return null;
        }).filter(Boolean);

        // Check if item already exists
        const exists = parsedObjs.some(i => Number(i.id) === id) || wishlist.value.some(i => Number(i.id) === id);
        if (!exists) {
            parsedObjs.push(item);
        }

        // Set local reactive value and persist
        wishlist.value = Array.from(parsedObjs);
        saveWishlistToStorage();
        try { window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: wishlist.value })); } catch(e){}
    } catch (e) {
        // fallback: push to reactive list
        if (!wishlist.value.some(i => Number(i.id) === id)) {
            wishlist.value.push(item);
            saveWishlistToStorage();
            try { window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: wishlist.value })); } catch(e){}
        }
    }

    // Send to server (best-effort); don't overwrite local list on failure
    try {
        const token = getCsrfToken();
        const opts = { withCredentials: true };
        if (token) opts.headers = { 'X-CSRF-TOKEN': token };
        const resp = await axios.post('/api/wishlist', { product_id: id, qty: item.qty }, opts);
        if (resp && resp.data && Array.isArray(resp.data.wishlist)) {
            // Normalize server items
            const respItems = resp.data.wishlist.map(x => ({
                id: Number(x.id),
                title: x.title ?? x.name ?? null,
                price: Number(x.price) || 0,
                image_url: x.image_url ?? x.image ?? null,
                stock: x.stock ?? null,
                qty: Number(x.qty ?? 1)
            }));

            // Merge server items with local wishlist (preserve existing local items)
            const map = new Map();
            // add existing local items first
            (wishlist.value || []).forEach(i => { if (i && i.id !== undefined) map.set(Number(i.id), i); });
            // add/overwrite with server items (server may contain fresher data)
            respItems.forEach(i => { if (i && i.id !== undefined) map.set(Number(i.id), i); });

            const merged = Array.from(map.values());
            wishlist.value = merged;
            saveWishlistToStorage();
            try { window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: wishlist.value })); } catch(e){}
        }
    } catch (e) {
        console.warn('Add to wishlist API failed', e);
    }
}

async function removeFromWishlist(productOrId) {
    const id = Number(productOrId?.id ?? productOrId);
    if (Number.isNaN(id)) return;
    const prevLen = Array.isArray(wishlist.value) ? wishlist.value.length : null;
    wishlist.value = wishlist.value.filter(x => Number(x.id) !== id);
    saveWishlistToStorage();
    try {
        const token = getCsrfToken();
        const opts = { withCredentials: true };
        if (token) opts.headers = { 'X-CSRF-TOKEN': token };
        const resp = await axios.delete(`/api/wishlist/${id}`, opts);
        if (resp && resp.data && Array.isArray(resp.data.wishlist)) {
            const expected = (typeof prevLen === 'number') ? (prevLen - 1) : null;
            const serverCount = resp.data.wishlist.length;
            if (expected === null || serverCount === expected || serverCount > 0) {
                wishlist.value = resp.data.wishlist.map(x => ({
                    id: Number(x.id),
                    title: x.title ?? x.name ?? null,
                    price: Number(x.price) || 0,
                    image_url: x.image_url ?? x.image ?? null,
                    stock: x.stock ?? null,
                    qty: Number(x.qty ?? 1)
                }));
                saveWishlistToStorage();
                try { window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: wishlist.value })); } catch(e){}
            } else {
                // server returned unexpected empty wishlist
            }
        }
    } catch (e) {
        console.warn('Remove from wishlist API failed', e);
    }
}

function toggleWishlist(product) {
    if (isInWishlist(product)) removeFromWishlist(product);
    else addToWishlist(product);
}

/**
 * Добавляет товар в корзину.
 * Если товар с таким id уже есть — увеличиваем qty, иначе добавляем новый элемент.
 * Сохраняет корзину в localStorage.
 */
function addToCart(product, qty = 1) {
    if (!product || !product.id) return;
    const id = Number(product.id);
    const addQty = Math.max(1, Number(qty) || 1);
    try {
        // Use Pinia store to update cart so header reacts immediately
        if (cartStore && typeof cartStore.add === 'function') {
            // ensure we pass known stock to the store when available (do not default to 0)
            const prod = Object.assign({}, product);
            (function(){
                const cand = product.stock ?? product.count ?? product.quantity ?? product.available ?? product.in_stock ?? product.inventory ?? product.stock_level ?? product.qty ?? product.quantity_available ?? product.available_qty ?? null;
                if (cand !== undefined && cand !== null) {
                    const n = Number(cand);
                    if (Number.isFinite(n)) prod.stock = Math.max(0, Math.trunc(n));
                }
            })();
            const ok = cartStore.add(prod, addQty);
            if (!ok) {
                try { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { id: product.id, requested: addQty } })); } catch (e) {}
                return;
            }
            // sync local reactive copy for this component
            try { cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? cartStore.cart.value.slice() : []; } catch (e) { /* ignore */ }
        } else {
            // fallback to local behaviour
            const existing = cart.value.find(item => Number(item.id) === id);
            if (existing) existing.qty = Number(existing.qty) + addQty;
            else cart.value.push({ id: id, qty: addQty, title: product.title ?? '', price: Number(product.price) || 0, image: product.image_url ?? '' });
            saveCartToStorage();
        }
    } catch (e) {
        console.warn('addToCart failed', e);
    }
}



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
            search: (searchQuery.value || '').trim(),
        });

        const data = resp.data || {};

        // Products may be provided as resource array — всегда устанавливаем displayedProducts (может быть пустым)
        let items = [];
        if (data.products) {
            if (Array.isArray(data.products)) items = data.products;
            else if (Array.isArray(data.products.data)) items = data.products.data;
            else items = [];
        }
        displayedProducts.value = attachBadges(items);
        // Client-side sort как fallback
        sortDisplayedProducts();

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
    // Валидация: если поля пустые — подсвечиваем их и не применяем фильтр
    try {
        const minEmpty = manualMin.value === null || manualMin.value === '' || manualMin.value === undefined;
        const maxEmpty = manualMax.value === null || manualMax.value === '' || manualMax.value === undefined;

        // если оба пустые — подсвечиваем оба
        if (minEmpty && maxEmpty) {
            priceErrors.min = true;
            priceErrors.max = true;
            return;
        }

        // если пуст только один — подсвечиваем только его
        if (minEmpty) {
            priceErrors.min = true;
            priceErrors.max = false;
            return;
        }
        if (maxEmpty) {
            priceErrors.max = true;
            priceErrors.min = false;
            return;
        }

        // Оба поля заполнены — чистим ошибки и применяем фильтр
        priceErrors.min = false;
        priceErrors.max = false;
        return filterProducts();
    } catch (e) {
        console.warn('applyPriceFilter validation failed', e);
        return filterProducts();
    }
}

// Очистка состояния ошибки по мере ввода пользователем значений
watch(manualMin, (v) => {
    if (v !== null && v !== undefined && v !== '') priceErrors.min = false;
});
watch(manualMax, (v) => {
    if (v !== null && v !== undefined && v !== '') priceErrors.max = false;
});

// Открывает страницу продукта в новой вкладке — метод явно нужен по требованиям
// Navigation to product page uses Inertia `Link` in template (client-side navigation)

</script>
<template>
    <PublicLayout>
    <main class="overflow-hidden ">
        <div class="breadcrumb-area" data-breadcrumb-key="Main/Products" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                        <div class="breadcrumb-content text-center wow fadeInUp animated">
                            <h2>Продукты</h2>
                            <div class="breadcrumb-menu">
                                <ul>
                                    <li><Link href="/"><i class="flaticon-home pe-2"></i> Главная</Link></li>
                                    <li> <i class="flaticon-next-1"></i> </li>
                                    <li class="active">Продукты</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="product-grid pt-60 pb-120">
            <div class="container">
                <div class="row gx-4">
                    <div class="col-xl-3 col-lg-4">
                        <div ref="shopSidebarRef" class="shop-grid-sidebar">
                            <div class="sidebar-holder">
                                <form action="#0" class="header-search m-0 p-0 products-inline-1" @submit.prevent="onSearchSubmit">
                                <div class="header-search__box">
                                    <input type="text" autocomplete="off" placeholder="Поиск товаров" name="q" class="header-search__input" v-model="searchQuery" />
                                    <button type="submit" class="header-search__btn"> <i class="flaticon-magnifying-glass"></i> </button>
                                </div>
                            </form>
                                <div class="single-sidebar-box mt-30 wow fadeInUp animated ">
                                    <h4>Выберите категории</h4>
                                    <div class="checkbox-item">
                                        <form>
                                            <div v-for="category in filterList.categories" :key="category.id" class="form-group">
                                                <input type="checkbox" :id="`cat-${category.id}`" :value="category.id" v-model="selectedCategories">
                                                <label :for="`cat-${category.id}`">{{ truncate(category.title, 25) }}</label>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                                <div class="single-sidebar-box mt-30 wow fadeInUp animated">
                                    <h4>Цена</h4>
                                    <div class="slider-box">
                                        <div ref="priceSlider" class="slider"></div>
                                        <div class="d-flex gap-2 mt-2">
                                            <div class="products-inline-2">
                                                <label class="small">От</label>
                                                <input type="number" :class="['form-control', { 'is-invalid': priceErrors.min }]" v-model="manualMin" @focus="onFocusMin" @blur="onBlurMin" />
                                            </div>
                                            <div class="products-inline-3">
                                                <label class="small">До</label>
                                                <input type="number" :class="['form-control', { 'is-invalid': priceErrors.max }]" v-model="manualMax" @focus="onFocusMax" @blur="onBlurMax" />
                                            </div>
                                        </div>
                                        
                                        <button class="filterbtn mt-3" @click="applyPriceFilter">
                                            Показать
                                        </button>
                                    </div>
                                </div>
                                <div class="single-sidebar-box mt-30 wow fadeInUp animated pb-0 border-bottom-0 ">
                                    <h4>Выберите теги </h4>
                                    <ul class="popular-tag">
    <li v-for="tag in filterList.tags" :key="tag.id">
        <a href="#0" @click.prevent="selectedTags.includes(tag.id) ? selectedTags = selectedTags.filter(id => id !== tag.id) : selectedTags.push(tag.id)"
           :class="{ active: selectedTags.includes(tag.id) }">
            {{ truncate(tag.title, 23) }}
        </a>
    </li>
</ul>
                                </div>
                            </div>
                        </div>
                        <div class="sidebar-overlay d-lg-none"></div>
                    </div>
                    <div class="col-xl-9 col-lg-8">
                        <div class="row">
                            <div class="col-xl-12">
                                <div
                                    class="shop-grid-page-top-info p-0 justify-content-md-between justify-content-center">
                                    <div class="left-box wow fadeInUp animated">
                                        <p>Найдено {{ displayedProducts.length }} {{ pluralize(displayedProducts.length, ['товар','товара','товаров']) }}</p>
                                    </div>
                                    <div
                                        class="right-box justify-content-md-between justify-content-center wow fadeInUp animated">
                                        <div class="short-by">
                                            <div class="select-box">
                                                <div ref="sortSelectRef" class="nice-select wide" :class="{ open: dropdownOpen }" @click="toggleSortDropdown">
                                                    <span class="current">{{ optionLabel(sortOption) }}</span>
                                                    <ul class="list">
                                                        <li v-for="opt in sortOptionsList" :key="opt.value" class="option" :class="{ selected: sortOption === opt.value }" @click.stop="setSort(opt.value)">{{ opt.label }}</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="product-view-style d-flex justify-content-md-between justify-content-center">  
                                            <ul class="nav nav-pills" id="pills-tab" role="tablist">
                                                <li class="nav-item" role="presentation">
                                                    <button :class="['nav-link', activeTab === 'grid' ? 'active' : '']" id="pills-grid-tab"
                                                        type="button" role="tab" :aria-selected="activeTab === 'grid'" @click.prevent="activeTab = 'grid'">
                                                        <i class="flaticon-grid"></i>
                                                    </button>
                                                </li>
                                                <li class="nav-item" role="presentation">
                                                    <button :class="['nav-link', activeTab === 'list' ? 'active' : '']" id="pills-list-tab"
                                                        type="button" role="tab" :aria-selected="activeTab === 'list'" @click.prevent="activeTab = 'list'">
                                                        <i class="flaticon-list"></i>
                                                    </button>
                                                </li>
                                            </ul>
                                             <button class="slidebarfilter d-lg-none d-flex"><i  class="flaticon-edit"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <div class="tab-content" id="pills-tabContent">
                                    <div :class="['tab-pane','fade', activeTab === 'grid' ? 'show active' : '']" id="pills-grid" role="tabpanel"
                                        aria-labelledby="pills-grid-tab">
                                        <div class="row">
                                                         <div v-for="product in displayedProducts" :key="product.id" class="col-xl-4 col-lg-6 col-6 ">
                                                            <div class="products-three-single w-100  mt-30 no-hover-swap">
                                                                <div class="products-three-single-img"> <Link
                                                                                                                :href="`/products/${product.id}`" class="d-block"> <img
                                                                                                                    :src="resolveImg(product.image_url)"
                                                                                                                    class="first-img products-inline-4" alt="Product image" />
                                                                                                            </Link>
                                                        <div class="products-grid-one__badge-box">
                                                            <span v-if="getBadge(product)" :class="getBadgeClass(getBadge(product))">{{ getBadge(product).label }}</span>
                                                        </div>
                                                        <a href="#" class="addcart btn--primary style2" :data-id="product.id" @click.prevent="addToCart(product)">Добавить в корзину</a>
                                                        
                                                        <div class="products-grid__usefull-links">
                                                            <ul>
                                                                <li>
                                                                    <a :href="`/wishlist`"
                                                                       :data-id="product.id"
                                                                       :data-title="product.title"
                                                                       :data-price="product.price"
                                                                       :data-image="resolveImg(product.image_url)"
                                                                       :data-stock="product.stock ?? product.count ?? product.quantity ?? product.available ?? product.in_stock ?? product.inventory ?? product.stock_level ?? product.quantity_available ?? product.available_qty ?? null">
                                                                        <i class="flaticon-heart"></i>
                                                                    </a>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                        <div class="products-three-single-content text-center"> <span>{{ displayCategory(product) }} </span>
                                                                    <h5><Link :href="`/products/${product.id}`" class="product-title"> {{ product.title }} </Link>
                                                                    </h5>
                                                        <p>
                                                            <template v-if="product.old_price !== null && product.old_price !== undefined && product.old_price !== ''">
                                                                <del>{{ formatCurrency(product.old_price) }}</del>
                                                                &nbsp;
                                                            </template>
                                                            {{ formatCurrency(product.price) }}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- List view: динамический список на основе шаблона -->
                                    <div :class="['tab-pane','fade', activeTab === 'list' ? 'show active' : '']" id="pills-list" role="tabpanel" aria-label5ledby="pills-list-tab">
                                        <div class="row ">
                                            <div class="col-12" v-for="product in displayedProducts" :key="`list-${product.id}`">
                                                <div class="product-grid-two list mt-30 no-hover-swap">
                                                    <div class="product-grid-two__img">
                                                        <Link :href="`/products/${product.id}`" class="d-block">
                                                            <img :src="resolveImg(product.image_url)" class="first-img products-inline-5" alt="" />
                                                        </Link>
                                                        <div class="products-grid-one__badge-box">
                                                            <span v-if="getBadge(product)" :class="getBadgeClass(getBadge(product))">{{ getBadge(product).label }}</span>
                                                            <span v-else class="badge">ЛУЧШЕЕ</span>
                                                        </div>
                                                    </div>
                                                        <div class="product-grid-two-content text-center">
                                                        <span>{{ displayCategory(product) }}</span>
                                                        <h5><Link :href="`/products/${product.id}`" class="product-title">{{ product.title }}</Link></h5>
                                                        <p>
                                                            <template v-if="product.old_price !== null && product.old_price !== undefined && product.old_price !== ''">
                                                                <del>{{ formatCurrency(product.old_price) }}</del>
                                                                &nbsp;
                                                            </template>
                                                            {{ formatCurrency(product.price) }}
                                                        </p>
                                                        <p class="text">{{ truncate(product.description ? product.description : (product.excerpt || ''), LIMITS.description) }}</p>
                                                        <p v-if="displaySpecs(product)" class="small text-muted products-inline-6">{{ displaySpecs(product) }}</p>
                                                        <p v-if="displayTags(product)" class="small text-muted products-inline-7">{{ displayTags(product) }}</p>
                                                        <div class="product-grid-two__overlay-box">
                                                            <div class="title">
                                                                    <h6><a href="#" class="addcart btn--primary style2" :data-id="product.id" @click.prevent="addToCart(product)">Добавить в корзину</a></h6>
                                                            </div>
                                                                    <div class="icon">
                                                                        <ul>
                                                                            <li>
                                                                                <a :href="`/wishlist`"
                                                                                   :data-id="product.id"
                                                                                   :data-title="product.title"
                                                                                   :data-price="product.price"
                                                                                   :data-image="resolveImg(product.image_url)"
                                                                                   :data-stock="product.stock ?? product.count ?? product.quantity ?? product.available ?? product.in_stock ?? product.inventory ?? product.stock_level ?? product.quantity_available ?? product.available_qty ?? null">
                                                                                    <i class="flaticon-heart"></i>
                                                                                </a>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12 d-flex justify-content-center wow fadeInUp animated">
                                                    <ul class="pagination text-center" v-if="pagination && pagination.last_page > 1">
                                                        <!-- Prev arrow: show only when not on first page -->
                                                        <li class="prev" v-if="pagination.current_page !== 1">
                                                            <a href="#0" @click.prevent="getProducts(pagination.current_page - 1)"><i class="flaticon-left-arrows" aria-hidden="true"></i></a>
                                                        </li>

                                                        <!-- Render visible links with ellipsis logic -->
                                                        <template v-for="link in visibleLinks" :key="link.key">
                                                            <li v-if="link.label === '...'">
                                                                <a href="#0">...</a>
                                                            </li>
                                                            <li v-else>
                                                                <a href="#0" @click.prevent="getProducts(Number(link.label))" :class="link.active ? 'active' : ''">{{ link.label }}</a>
                                                            </li>
                                                        </template>

                                                        <!-- Next arrow: show only when not on last page -->
                                                        <li class="next" v-if="pagination.current_page !== pagination.last_page">
                                                            <a href="#0" @click.prevent="getProducts(pagination.current_page + 1)"><i class="flaticon-next-1" aria-hidden="true"></i></a>
                                                        </li>
                                                    </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!--End product-grid-->
        <!-- Vue quickview removed -->
    </main>
    </PublicLayout>
</template>

<style scoped>

</style>
