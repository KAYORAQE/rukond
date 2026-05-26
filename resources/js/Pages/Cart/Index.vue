<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
import '/assets/css/style.css';
import { onMounted, onBeforeUnmount, ref, computed, nextTick, watch } from 'vue';
import axios from 'axios';
import { Link } from '@inertiajs/inertia-vue3';
import { useCartStore } from '../../stores/cart';
import { Inertia } from '@inertiajs/inertia';
import { usePage } from '@inertiajs/inertia-vue3';
import { getBreadcrumbImage } from '../../breadcrumbs';
const page = usePage();
const breadcrumbImage = computed(() => {
    try {
        const server = page.props?.value?.breadcrumbs;
        if (server && server['Cart/Empty']) return server['Cart/Empty'];
    } catch (e) {}
    return getBreadcrumbImage('Cart/Empty');
});

// Minimal, normalized cart logic — only what template requires
const cart = ref([]);
const cartProducts = ref([]);

let cartStore = null;
try { cartStore = useCartStore(); if (typeof cartStore.load === 'function') cartStore.load(); } catch (e) { cartStore = null; }

// Make Inertia available to template
const inertia = { visit: (url) => Inertia.visit(url) };

// User data from Inertia page props (works with shared `auth.user` or `user`)
const user = computed(() => page.props.value?.auth?.user ?? page.props.value?.user ?? null);

// Checkout contact fields bound to user data (empty if not present)
const name = ref('');
const phone = ref('');
const email = ref('');
// Agreement checkbox state — required to enable apply button
const agree = ref(false);
const loading = ref(false);
const errors = ref({});
const couponCode = ref('');
const appliedPromo = ref(null);
const couponLoading = ref(false);
const couponError = ref('');
const comment = ref('');
const successMessage = ref('');
const showSuccessModal = ref(false);

watch(() => user.value, (u) => {
        name.value = u?.name ?? '';
        phone.value = u?.phone ?? u?.phone_number ?? u?.mobile ?? '';
        email.value = u?.email ?? '';
}, { immediate: true });

// Phone input masking for Russian format: +7 (XXX) XXX-XX-XX
const onPhoneInput = (e) => {
    const raw = (e && e.target && e.target.value) ? e.target.value : phone.value || '';
    // Extract digits
    let digits = raw.replace(/\D/g, '');
    if (digits.length === 0) {
        phone.value = '';
        if (e && e.target) e.target.value = '';
        return;
    }
    // Normalize leading digit: allow 8 -> 7, ensure leading 7
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    if (digits[0] !== '7') digits = '7' + digits;
    // Keep up to country(1)+10 digits = 11 total
    digits = digits.slice(0, 11);
    const rest = digits.slice(1); // after leading 7

    let out = '+7';
    if (rest.length > 0) {
        out += ' (' + rest.slice(0, Math.min(3, rest.length));
        if (rest.length >= 3) out += ')';
    }
    if (rest.length > 3) out += ' ' + rest.slice(3, Math.min(6, rest.length));
    if (rest.length > 6) out += '-' + rest.slice(6, Math.min(8, rest.length));
    if (rest.length > 8) out += '-' + rest.slice(8, Math.min(10, rest.length));

    phone.value = out;
    if (e && e.target) e.target.value = out;
};

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem('cart');
    cart.value = raw ? JSON.parse(raw) : [];
  } catch (e) {
    cart.value = [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem('cart', JSON.stringify(cart.value || []));
  } catch (e) { /* ignore */ }
}

function formatMoney(val) {
  if (val === null || val === undefined || val === '') return '';
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
    return n.toFixed(2) + ' ₽';
}

function resolveImg(url) {
  if (!url) return '/assets/images/placeholder.png';
  if (typeof url !== 'string') return '/assets/images/placeholder.png';
  const t = url.trim();
  if (t.startsWith('http') || t.startsWith('/')) return t;
  if (t.startsWith('storage/')) return `/${t.replace(/^\/+/, '')}`;
  if (!t.includes('/')) return `/storage/images/${t}`;
  return `/assets/images/shop/${t.replace(/^\/+/, '')}`;
}

async function getCartProducts() {
  try {
        // Prefer Pinia store when available
        if (cartStore && cartStore.products) {
            try {
                cartProducts.value = (cartStore.products || []).map(item => ({ id: item.id, qty: item.qty, title: item.title, price: item.price, image: item.image, subtotal: (Number(item.price)||0)*(Number(item.qty)||0) }));
                // keep local mirror for legacy fallback
                cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart.value || []).slice() : [];
                return;
            } catch (e) { /* fall back to local storage */ }
        }
        loadCartFromStorage();
        cartProducts.value = (cart.value || []).map(item => {
      const id = String(item.id ?? item.product_id ?? item.productId ?? item);
      const qty = Number(item.qty || item.quantity || 1) || 1;
      const title = item.title ?? item.name ?? '';
      const price = Number(item.price ?? item.unit_price ?? 0) || 0;
      const image = item.image ?? item.image_url ?? item.preview_image ?? '';
      return { id, qty, title, price, image, subtotal: price * qty };
    });
  } catch (e) {
    cartProducts.value = [];
  }
}

function recalcCartProducts() {
  cartProducts.value.forEach(p => {
    p.subtotal = (Number(p.price) || 0) * (Number(p.qty) || 0);
  });
}

function onQtyChange(p) {
  if (!p) return;
  if (!Number.isFinite(Number(p.qty)) || Number(p.qty) < 1) p.qty = 1;
    const desired = Number(p.qty);
    // If Pinia store available, use setQty which enforces stock
    try {
        if (cartStore && typeof cartStore.setQty === 'function') {
            const ok = cartStore.setQty(p.id, desired);
            if (!ok) {
                // revert to previous quantity from store or local copy
                try {
                    const prev = (cartStore && cartStore.products) ? (cartStore.products.find(x => String(x.id) === String(p.id)) || null) : null;
                    if (prev) p.qty = Number(prev.qty) || 1;
                } catch (e) {}
                return;
            }
            // sync local mirror
            try { cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart.value || []).slice() : cart.value; } catch (e) {}
            getCartProducts();
            return;
        }
    } catch (e) { /* ignore */ }

    const idx = cart.value.findIndex(c => String(c.id) === String(p.id));
    if (idx !== -1) {
        cart.value[idx].qty = Number(p.qty);
    } else {
        cart.value.push({ id: p.id, qty: Number(p.qty), title: p.title, price: p.price, image: p.image });
    }
    recalcCartProducts();
    saveCartToStorage();
}

function increase(p) {
    if (!p) return;
    try {
        if (cartStore && typeof cartStore.increase === 'function') {
            const ok = cartStore.increase(p.id);
            if (!ok) return;
            // sync mirror and UI
            try { cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart.value || []).slice() : cart.value; } catch (e) {}
            getCartProducts();
            return;
        }
    } catch (e) { /* ignore */ }
    p.qty = Number(p.qty || 0) + 1; onQtyChange(p);
}

function decrease(p) {
    if (!p) return;
    try {
        if (cartStore && typeof cartStore.decrease === 'function') {
            cartStore.decrease(p.id);
            try { cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart.value || []).slice() : cart.value; } catch (e) {}
            getCartProducts();
            return;
        }
    } catch (e) { /* ignore */ }
    p.qty = Math.max(1, Number(p.qty || 1) - 1); onQtyChange(p);
}

function removeItem(p) {
  cartProducts.value = cartProducts.value.filter(x => String(x.id) !== String(p.id));
  cart.value = cart.value.filter(x => String(x.id) !== String(p.id));
  saveCartToStorage();
  // Если корзина стала пустой, перенаправить
  if (cartProducts.value.length === 0) {
    Inertia.visit(route('cart.empty'));
  }
}

const cartTotals = computed(() => {
    const subtotal = cartProducts.value.reduce((s, p) => s + (Number(p.price) || 0) * (Number(p.qty) || 0), 0);
    return { subtotal, shipping: 0, total: subtotal };
});

// Totals shown in UI taking applied promo into account
const displayedTotals = computed(() => {
    const subtotal = Number(cartTotals.value.subtotal) || 0;
    const discount = appliedPromo.value && Number(appliedPromo.value.discount) ? Number(appliedPromo.value.discount) : 0;
    const total = Math.max(0, subtotal - discount);
    return { subtotal, discount, total };
});

onMounted(() => {
  getCartProducts();
  // Если корзина пуста, перенаправить на пустую страницу
  nextTick(() => {
    if (cartProducts.value.length === 0) {
      Inertia.visit(route('cart.empty'));
    }
        try {
            const params = (typeof window !== 'undefined' && window.location) ? new URLSearchParams(window.location.search) : null;
            if (params && (params.get('checkout') === '1' || params.get('checkout') === 'true')) {
                goToCheckout();
                try { history.replaceState({}, '', window.location.pathname); } catch (e) {}
            }
        } catch (e) { /* ignore */ }
  });
    // listen for external checkout triggers (e.g. from layout)
    try {
        document.addEventListener('checkout:trigger', handleCheckoutClick);
    } catch (e) { /* ignore */ }
});

onBeforeUnmount(() => {
    try { document.removeEventListener('checkout:trigger', handleCheckoutClick); } catch (e) {}
});

// Переключатель: при клике на оформить заказ показываем статическую форму
const showCheckoutForm = ref(false);

function goToCheckout() {
    showCheckoutForm.value = true;
    nextTick(() => {
        // Prevent browser auto-scrolling by blurring any active element.
        try {
            const active = document.activeElement;
            if (active && typeof active.blur === 'function') active.blur();
        } catch (e) {
            // ignore
        }
        // Intentionally do not call scrollIntoView — keep user's current position.
    });
}

function validateContact() {
    errors.value = {};
    if (!name.value || String(name.value).trim() === '') errors.value.name = 'Укажите имя';
    if (!phone.value || String(phone.value).replace(/\D/g,'').length < 11) errors.value.phone = 'Укажите корректный телефон';
    if (!email.value || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email.value))) errors.value.email = 'Укажите корректный email';
    return Object.keys(errors.value).length === 0;
}

async function submitOrder() {
    if (!validateContact()) return;
    if (!agree.value) {
        errors.value.agree = 'Необходимо принять условия соглашения';
        return;
    }
    if (!user.value) {
        alert('Войдите в аккаунт для оформления заказа');
        return;
    }

    loading.value = true;
    try {
        const payload = {
            name: name.value,
            phone: phone.value,
            email: email.value,
            comment: comment.value,
            items: cartProducts.value.map(p => ({ id: p.id, title: p.title, qty: Number(p.qty)||1, price: Number(p.price)||0 })),
            totals: {
                subtotal: (displayedTotals.value ? Number(displayedTotals.value.subtotal) : Number(cartTotals.value.subtotal)) || 0,
                discount: (displayedTotals.value ? Number(displayedTotals.value.discount) : 0) || 0,
                total: (displayedTotals.value ? Number(displayedTotals.value.total) : Number(cartTotals.value.total)) || 0,
            },
            promo: appliedPromo.value ? { id: appliedPromo.value.id, code: appliedPromo.value.code, discount: appliedPromo.value.discount } : null,
        };

        const resp = await axios.post('/orders', payload);
        if (resp && (resp.status === 201 || resp.status === 200)) {
            // clear cart
            cart.value = [];
            cartProducts.value = [];
            saveCartToStorage();
            // show success modal
            successMessage.value = 'В ближайшее время мы свяжемся с вами. Детали заказа будут отправлены на вашу почту после подтверждения.';
            showSuccessModal.value = true;
            // Optionally close checkout form
            showCheckoutForm.value = false;
        } else {
            errors.value.form = 'Не удалось оформить заказ';
        }
    } catch (e) {
        if (e.response && e.response.data && e.response.data.errors) {
            errors.value = e.response.data.errors;
        } else if (e.response && e.response.data && e.response.data.message) {
            errors.value.form = e.response.data.message;
        } else {
            errors.value.form = 'Серверная ошибка';
        }
    } finally {
        loading.value = false;
    }
}

function handleCheckoutClick() {
    if (!user.value) {
        Inertia.visit(route('login'));
        return;
    }
    if (!showCheckoutForm.value) return goToCheckout();
    return submitOrder();
}

async function applyCoupon() {
    couponError.value = '';
    appliedPromo.value = null;
    if (!couponCode.value || String(couponCode.value).trim() === '') {
        couponError.value = 'Введите код';
        return;
    }
    couponLoading.value = true;
    try {
        const resp = await axios.post(route('promo.apply'), { code: couponCode.value.trim(), amount: Number(cartTotals.value.subtotal) || 0 });
        if (resp && resp.data && resp.data.ok) {
            appliedPromo.value = {
                ...resp.data.promo,
                discount: resp.data.discount,
                total: resp.data.total,
            };
            couponError.value = '';
        } else {
            couponError.value = (resp.data && resp.data.message) ? resp.data.message : 'Неизвестная ошибка';
        }
    } catch (e) {
        if (e.response && e.response.data && e.response.data.message) {
            couponError.value = e.response.data.message;
        } else {
            couponError.value = 'Ошибка сервера';
        }
    } finally {
        couponLoading.value = false;
    }
}

function goToOrders() {
    Inertia.visit('/profile?tab=orders');
}
</script>
<template>
    <PublicLayout>
    <main class="overflow-hidden ">
        <!--Start Breadcrumb Style2-->
        <section class="breadcrumb-area breadcrumb-bg" data-breadcrumb-key="Cart/Empty" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                        <div class="breadcrumb-content text-center wow fadeInUp animated">
                            <h2>Корзина</h2>
                            <div class="breadcrumb-menu">
                                <ul>
                                    <li><Link href="/"><i class="flaticon-home pe-2"></i> Главная</Link></li>
                                    <li> <i class="flaticon-next-1"></i> </li>
                                    <li class="active">Корзина</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!--End Breadcrumb Style2-->
        <!--Start cart area-->
        <section class="cart-area pt-120 pb-120">
            <div class="container">
                <div class="row wow fadeInUp animated">
                    <div class="col-xl-8 col-lg-8 col-md-12 col-sm-12">
                        <template v-if="!showCheckoutForm">
                            <div class="cart-table-box cart-table-desktop">
                                <div class="table-outer">
                                    <table class="cart-table">
                                        <thead class="cart-header">
                                            <tr>
                                                <th class="image">Изображение</th>
                                                <th class="">Наименование</th>
                                                <th class="price">Цена</th>
                                                <th>Количество</th>
                                                <th>Итоговая цена</th>
                                                <th class="hide-me"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="(p, idx) in cartProducts" :key="p.id">
                                                <td>
                                                    <div class="thumb-box">
                                                        <a :href="`/products/${p.id}`" class="thumb" @click.prevent="inertia.visit(`/products/${p.id}`)">
                                                            <img :src="resolveImg(p.image)" :alt="p.title || 'product'">
                                                        </a>
                                                    </div>
                                                </td>
                                                <td>
                                                    <a :href="`/products/${p.id}`" class="title" @click.prevent="inertia.visit(`/products/${p.id}`)">
                                                        <h5 class="product-title">{{ p.title || 'Product' }}</h5>
                                                    </a>
                                                </td>
                                                <td>{{ formatMoney(p.price) }}</td>
                                                <td class="qty">
                                                    <div class="qtySelector text-center">
                                                        <span class="decreaseQty" @click.prevent="decrease(p)"><i class="flaticon-minus"></i></span>
                                                        <input type="number" class="qtyValue" v-model.number="p.qty" @change="onQtyChange(p)" />
                                                        <span class="increaseQty" @click.prevent="increase(p)"> <i class="flaticon-plus"></i> </span>
                                                    </div>
                                                </td>
                                                <td class="sub-total">{{ formatMoney((Number(p.price)||0) * (Number(p.qty)||0)) }}</td>
                                                <td>
                                                    <div class="remove" @click.prevent="removeItem(p)"> <i class="flaticon-cross"></i> </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </template>

                        <template v-else>
                            <div class="cart-table-box">
                                <div class="order-box">
                                    <h3 class="order-title">Контактные данные</h3>
                                    <div class="checkout-form index-inline-1">
                                        <div class="index-inline-2">
                                            <label>Имя</label>
                                            <input type="text" autocomplete="name" class="coupon-input" placeholder="Ваше имя" v-model="name" />
                                        </div>
                                        <div class="index-inline-3">
                                            <label>Телефон</label>
                                            <input
                                                type="text"
                                                autocomplete="tel"
                                                class="coupon-input"
                                                placeholder="+7 (___) ___-__-__"
                                                v-model="phone"
                                                @input="onPhoneInput"
                                            />
                                        </div>
                                        <div class="index-inline-4">
                                            <label>Email</label>
                                            <input type="email" autocomplete="email" class="coupon-input" placeholder="Ваш email" v-model="email" />
                                        </div>
                                        <div class="index-inline-4">
                                            <label>Комментарий</label>
                                            <textarea class="coupon-input index-inline-5" placeholder="Пожелания к заказу" v-model="comment"></textarea>
                                            <div v-if="errors.comment" class="index-inline-6">{{ errors.comment }}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </div>
                    <div class="col-xl-4 col-lg-4">
                        <aside class="cart-sidebar cart-sidebar-desktop">
                            <div class="order-box">
                                <h3 class="order-title">Ваш заказ</h3>
                                <div class="order-thumbs">
                                    <ul class="order-thumbs-list">
                                        <li v-for="(p,i) in cartProducts.slice(0,4)" :key="p.id" class="order-thumb-item">
                                            <img :src="resolveImg(p.image)" alt="" class="order-thumb-img">
                                        </li>
                                        <li v-if="cartProducts.length>4" class="order-count-bubble">+{{ cartProducts.length - 4 }}</li>
                                    </ul>
                                </div>
                            </div>
                            <div class="checkout-box">
                                <h3 class="checkout-title">Сумма</h3>
                                <ul class="cart-check-out-list">
                                    <li class="cart-row subtotal-row">
                                        <div class="left"><p class="subtotal-label">Товары ({{ cartProducts.length }})</p></div>
                                        <div class="right"><p class="subtotal-value">{{ formatMoney(displayedTotals.subtotal) }}</p></div>
                                    </li>
                                    <li v-if="displayedTotals.discount > 0" class="cart-row">
                                        <div class="left"><p class="subtotal-label">Скидка</p></div>
                                        <div class="right"><p class="subtotal-value">-{{ formatMoney(displayedTotals.discount) }}</p></div>
                                    </li>
                                    <li class="cart-row total-row">
                                        <div class="left"><p class="total-label">Итого:</p></div>
                                        <div class="right"><p class="total-value">{{ formatMoney(displayedTotals.total) }}</p></div>
                                    </li>
                                </ul>
                                <div class="apply-coupon" v-if="!showCheckoutForm">
                                    <input v-model="couponCode" type="text" name="coupon-code" placeholder="Промокод" class="coupon-input" />
                                    <button class="btn-apply" type="button" @click.prevent="applyCoupon" :disabled="couponLoading">{{ couponLoading ? 'Проверка...' : 'Применить' }}</button>
                                </div>
                                <div v-if="couponError" class="index-inline-7">{{ couponError }}</div>
                                
                                <div v-if="showCheckoutForm" class="agree-box index-inline-8">
                                    <div class="form-check p-0 m-0">
                                        <input type="checkbox" id="agree-sidebar" v-model="agree">
                                        <label class="p-0" for="agree-sidebar"> Я принимаю условия соглашения.</label>
                                    </div>
                                </div>
                                <!-- success message shown in modal -->
                                <div v-if="errors.form" class="index-inline-9">{{ errors.form }}</div>
                                <div class="cart-actions">
                                    <button class="btn--primary" type="button" @click.prevent="handleCheckoutClick" :disabled="(showCheckoutForm && !agree) || loading">{{ showCheckoutForm ? (loading ? 'Отправка...' : 'Оформить заказ') : 'Оформить заказ' }}</button>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </section>
    </main>
    <!-- Success modal (teleported to body) -->
    <teleport to="body">
        <div v-if="showSuccessModal" class="forgot-modal__overlay" @click.self="showSuccessModal = false">
            <div class="forgot-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="success-title">
                <button class="forgot-modal__close" @click.prevent="showSuccessModal = false" aria-label="Закрыть">×</button>
                <h3 id="success-title" class="forgot-modal__title">Заказ успешно оформлен</h3>
                <div class="forgot-modal__body">
                    <p class="index-inline-10">{{ successMessage }}</p>
                    <div class="index-inline-11">
                        <button class="btn--primary style2" @click.prevent="goToOrders">Мои заказы</button>
                    </div>
                </div>
            </div>
        </div>
    </teleport>
    </PublicLayout>
</template>
