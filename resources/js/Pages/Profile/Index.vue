<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
import { Link, usePage } from '@inertiajs/inertia-vue3';
import { getBreadcrumbImage } from '../../breadcrumbs';
import axios from 'axios';
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';
const page = usePage();
const breadcrumbImage = computed(() => {
    try {
        const server = page.props?.value?.breadcrumbs ?? (window.page && window.page.props && window.page.props.breadcrumbs) ?? null;
        if (server && server['Profile/Index']) return server['Profile/Index'];
    } catch (e) {}
    return getBreadcrumbImage('Profile/Index');
});

async function logout() {
    try {
        // try to read CSRF token if present
        const tokenMeta = document.querySelector('meta[name="csrf-token"]');
        const headers = {};
        if (tokenMeta) headers['X-CSRF-TOKEN'] = tokenMeta.getAttribute('content');
        await axios.post('/logout', {}, { headers, withCredentials: true });
    } catch (e) {
        // ignore
    }
    // redirect to home regardless
    window.location.href = '/';
}

const props = defineProps({
    user: Object,
});

// Reactive values and simple validation for fields
const name = ref('');
const surname = ref('');
const patronymic = ref('');
const gender = ref('');
const age = ref('');
const address = ref('');
const email = ref('');
const phone = ref('');

// Try to populate initial values from props.user synchronously (if present)
if (props.user) {
    name.value = props.user.name != null ? String(props.user.name) : '';
    surname.value = props.user.surname != null ? String(props.user.surname) : '';
    patronymic.value = props.user.patronymic != null ? String(props.user.patronymic) : '';
    gender.value = props.user.gender != null ? String(props.user.gender) : '';
    age.value = props.user.age != null ? String(props.user.age) : '';
    address.value = props.user.address != null ? String(props.user.address) : '';
    email.value = props.user.email != null ? String(props.user.email) : '';
    phone.value = props.user.phone != null ? String(props.user.phone) : '';
}

// NOTE: загрузку с `/user` отключаем — используем `props.user`, чтобы избежать 404 в окружениях без этого роута.

const phoneDigits = computed(() => String(phone.value || '').replace(/\D/g, ''));
const isPhoneValid = computed(() => phoneDigits.value.length >= 10);

// Format phone number to +7 ___ ___-__-__ from digits (max 10 digits after country)
function formatPhoneFromDigits(digits) {
    const d = String(digits || '').replace(/\D/g, '').slice(0, 10);
    if (!d || d.length === 0) return '+7';
    let out = '+7';
    if (d.length > 0) {
        out += ' ' + d.slice(0, Math.min(3, d.length));
    }
    if (d.length > 3) {
        out += ' ' + d.slice(3, Math.min(6, d.length));
    }
    if (d.length > 6) {
        out += '-' + d.slice(6, Math.min(8, d.length));
    }
    if (d.length > 8) {
        out += '-' + d.slice(8, Math.min(10, d.length));
    }
    return out;
}

function onPhoneInput(e) {
    const raw = String(e.target.value || '');
    let digits = raw.replace(/\D/g, '');
    // If user pasted or typed leading 8 or 7, remove it — we always use +7 prefix
    if (digits.startsWith('8') || digits.startsWith('7')) digits = digits.slice(1);
    digits = digits.slice(0, 10);
    phone.value = formatPhoneFromDigits(digits);
}

function onPhonePaste(e) {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text') || '';
    let digits = String(text).replace(/\D/g, '');
    if (digits.startsWith('8') || digits.startsWith('7')) digits = digits.slice(1);
    digits = digits.slice(0, 10);
    phone.value = formatPhoneFromDigits(digits);
}

function onPhoneKeydown(e) {
    const allowed = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab'];
    if (allowed.includes(e.key) || e.ctrlKey || e.metaKey) return;
    if (!/\d/.test(e.key)) {
        e.preventDefault();
    }
}

const isNameValid = computed(() => String(name.value || '').trim().length > 0);
const isSurnameValid = computed(() => String(surname.value || '').trim().length > 0);
const isPatronymicValid = computed(() => String(patronymic.value || '').trim().length > 0);
const isGenderValid = computed(() => (gender.value === '1' || gender.value === '2'));

// Custom div-based dropdown for `gender` (replaces native <select>)
const genderOpen = ref(false);
const genderOptions = [
    { label: 'Не выбрано', value: '' },
    { label: 'Мужской', value: '1' },
    { label: 'Женский', value: '2' },
];
const highlightedIndex = ref(-1);
const genderMenuRef = ref(null);
const genderToggleRef = ref(null);

const genderLabel = computed(() => {
    const found = genderOptions.find(o => String(o.value) === String(gender.value));
    return found ? found.label : 'Не выбрано';
});

function openGender() {
    genderOpen.value = true;
    highlightedIndex.value = genderOptions.findIndex(o => String(o.value) === String(gender.value));
    if (highlightedIndex.value < 0) highlightedIndex.value = 0;
    // focus menu for keyboard navigation
    setTimeout(() => {
        try { (genderMenuRef.value || genderToggleRef.value)?.focus(); } catch (e) {}
    }, 0);
}

function closeGender() {
    genderOpen.value = false;
    highlightedIndex.value = -1;
}

function toggleGender() {
    if (genderOpen.value) closeGender(); else openGender();
}

function selectGender(val) {
    gender.value = val;
    closeGender();
}

function highlightIndex(i) { highlightedIndex.value = i; }

function onGenderKeydown(e) {
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!genderOpen.value) { openGender(); return; }
        highlightedIndex.value = (highlightedIndex.value + 1) % genderOptions.length;
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!genderOpen.value) { openGender(); return; }
        highlightedIndex.value = (highlightedIndex.value - 1 + genderOptions.length) % genderOptions.length;
    } else if (e.key === 'Enter') {
        e.preventDefault();
        if (!genderOpen.value) openGender(); else {
            const idx = highlightedIndex.value;
            if (idx >= 0) selectGender(genderOptions[idx].value);
        }
    } else if (e.key === 'Escape') {
        e.preventDefault();
        closeGender();
    } else if (e.key === ' ' || e.key === 'Spacebar') {
        if (!genderOpen.value) { e.preventDefault(); openGender(); }
    }
}

function onDocumentClick(e) {
    const menu = genderMenuRef.value;
    const toggle = genderToggleRef.value;
    if (!menu || !toggle) return;
    if (menu.contains(e.target) || toggle.contains(e.target)) return;
    closeGender();
}

onMounted(() => document.addEventListener('click', onDocumentClick));
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick));
const isAgeValid = computed(() => { const d = String(age.value || '').replace(/\D/g, ''); return d.length > 0 && Number(d) > 0; });
const isAddressValid = computed(() => String(address.value || '').trim().length > 0);
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isEmailValid = computed(() => emailRe.test(String(email.value || '')));

// Проверка: есть ли хоть какие-то данные профиля
const hasProfileData = computed(() => {
    return [name.value, surname.value, patronymic.value, gender.value, age.value, address.value, email.value, phone.value]
        .some(v => v && String(v).trim().length > 0);
});

// Minimal profile page script: all unrelated product/cart/wishlist code removed.

const isSaving = ref(false);
const successMessage = ref('');
const serverErrors = ref({});

// Tab state (Vue-controlled so it works without Bootstrap JS)
const activeTab = ref('dashboard');

// Orders state
const orders = ref([]);
const loadingOrders = ref(false);
const ordersError = ref('');

// Which order is expanded — only one can be open at a time
const expandedOrders = ref({});

function toggleOrder(orderId) {
    const key = String(orderId);
    const currently = Boolean(expandedOrders.value[key]);
    if (currently) {
        // collapse
        expandedOrders.value = {};
    } else {
        // open only this one, close others
        const o = {};
        o[key] = true;
        expandedOrders.value = o;
    }
}

function isOrderExpanded(orderId) {
    return Boolean(expandedOrders.value[String(orderId)]);
}

// Load orders when component mounts
onMounted(async () => {
    await loadOrders();
});

// Fetch orders from API
async function loadOrders() {
    loadingOrders.value = true;
    ordersError.value = '';
    try {
        const response = await axios.get('/user-orders', { withCredentials: true });
        if (response.data && Array.isArray(response.data)) {
            orders.value = response.data;
        } else {
            orders.value = [];
        }
    } catch (e) {
        console.warn('Failed to load orders:', e);
        console.error('Error response:', e.response);
        ordersError.value = 'Ошибка при загрузке заказов. Пожалуйста, попробуйте позже.';
        orders.value = [];
    } finally {
        loadingOrders.value = false;
    }
}

// Format date like "24 апреля 2024, 14:30" с использованием локального времени браузера
function formatOrderDate(dateString) {
    try {
        // Если дата без Z, добавляем Z чтобы указать UTC
        const isoString = dateString.includes('Z') || dateString.includes('+') 
            ? dateString 
            : dateString + 'Z';
        
        const date = new Date(isoString);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        };
        return date.toLocaleString('ru-RU', options);
    } catch (e) {
        return dateString;
    }
}

// Format price
function formatPrice(price) {
    return Number(price).toFixed(2);
}

// Format product names list with max characters
function formatProductNames(items, maxChars = 80) {
    if (!items || items.length === 0) return 'N/A';
    const names = items.map(item => item.name || 'Unknown').join(', ');
    if (names.length > maxChars) {
        return names.substring(0, maxChars) + '...';
    }
    return names;
}

// Get first product image
function getFirstImage(items) {
    if (!items || items.length === 0) return '';
    return items[0].image || '';
}

// Password change fields and state
const currentPassword = ref('');
const newPassword = ref('');
const newPasswordConfirm = ref('');
// visibility toggles for password inputs
const showCurrent = ref(false);
const showNew = ref(false);
const showConfirm = ref(false);
const isChangingPassword = ref(false);
const passwordSuccess = ref('');
const passwordErrors = ref({});

function clearPasswordInputs() {
    currentPassword.value = '';
    newPassword.value = '';
    newPasswordConfirm.value = '';
}

// Email change fields and state
const currentEmailDisplay = computed(() => props.user?.email || '');
const newEmail = ref('');
const emailConfirmPassword = ref('');
const showEmailPassword = ref(false);
const isSendingEmail = ref(false);
const emailSuccess = ref('');
const emailErrors = ref({});

async function sendEmailConfirmation() {
    emailErrors.value = {};
    emailSuccess.value = '';

    // client validation
    if (!newEmail.value || !emailRe.test(newEmail.value)) {
        emailErrors.value.newEmail = 'Введите корректный адрес электронной почты';
        return;
    }
    if (!emailConfirmPassword.value) {
        emailErrors.value.password = 'Введите пароль для подтверждения';
        return;
    }

    try {
        isSendingEmail.value = true;
        const tokenMeta = document.querySelector('meta[name="csrf-token"]');
        const headers = {};
        if (tokenMeta) headers['X-CSRF-TOKEN'] = tokenMeta.getAttribute('content');

        // Use server route '/profile/email/change'
        const resp = await axios.post('/profile/email/change', {
            new_email: newEmail.value,
            current_password: emailConfirmPassword.value,
        }, { headers, withCredentials: true });

        // assume server returns { message: 'sent' } or similar
        emailSuccess.value = (resp && resp.data && resp.data.message) ? resp.data.message : 'Письмо с подтверждением отправлено на новую почту.';
        // clear inputs but keep current email displayed
        newEmail.value = '';
        emailConfirmPassword.value = '';
        setTimeout(() => { emailSuccess.value = ''; }, 6000);
    } catch (e) {
        if (e.response && e.response.status === 422 && e.response.data) {
            emailErrors.value = e.response.data.errors || {};
        } else if (e.response && e.response.data && e.response.data.message) {
            emailErrors.value.form = e.response.data.message;
        } else {
            emailErrors.value.form = 'Ошибка при отправке подтверждения. Попробуйте позже.';
        }
    } finally {
        isSendingEmail.value = false;
    }
}

async function savePassword() {
    passwordErrors.value = {};
    passwordSuccess.value = '';
    // client validation
    if (!currentPassword.value) {
        passwordErrors.value.currentPassword = 'Введите текущий пароль';
        return;
    }
    if (!newPassword.value || newPassword.value.length < 8) {
        passwordErrors.value.newPassword = 'Новый пароль должен быть не менее 8 символов';
        return;
    }
    if (newPassword.value !== newPasswordConfirm.value) {
        passwordErrors.value.newPasswordConfirm = 'Пароли не совпадают';
        return;
    }

    try {
        isChangingPassword.value = true;
        const tokenMeta = document.querySelector('meta[name="csrf-token"]');
        const headers = {};
        if (tokenMeta) headers['X-CSRF-TOKEN'] = tokenMeta.getAttribute('content');

        const resp = await axios.post('/profile/password', {
            current_password: currentPassword.value,
            password: newPassword.value,
            password_confirmation: newPasswordConfirm.value,
        }, { headers, withCredentials: true });

        if (resp && resp.data && resp.data.message) {
            passwordSuccess.value = resp.data.message;
        } else {
            passwordSuccess.value = 'Пароль успешно изменён.';
        }
        clearPasswordInputs();
        setTimeout(() => passwordSuccess.value = '', 4000);
    } catch (e) {
        if (e.response && e.response.status === 419) {
            passwordErrors.value.form = 'Ваша сессия устарела — обновите страницу и попробуйте снова.';
        } else if (e.response && e.response.status === 422 && e.response.data) {
            // Laravel validation errors
            const errs = e.response.data.errors || {};
            // Map possible keys to our frontend names
            if (errs.current_password) passwordErrors.value.currentPassword = errs.current_password[0];
            if (errs.password) {
                // password may be array with messages or contain password_confirmation rules
                passwordErrors.value.newPassword = errs.password[0];
            }
            if (errs.password_confirmation) passwordErrors.value.newPasswordConfirm = errs.password_confirmation[0];
            if (e.response.data.message && !Object.keys(errs).length) passwordErrors.value.form = e.response.data.message;
        } else if (e.response && e.response.data && e.response.data.message) {
            passwordErrors.value.form = e.response.data.message;
        } else {
            passwordErrors.value.form = 'Ошибка при смене пароля. Попробуйте позже.';
        }
    } finally {
        isChangingPassword.value = false;
    }
}

// Password input limits and helpers
const PASSWORD_MAX = 255;
function onPasswordInput(e, which) {
    try {
        let v = (e.target.value || '');
        if (v.length > PASSWORD_MAX) v = v.slice(0, PASSWORD_MAX);
        if (which === 'current') currentPassword.value = v;
        else if (which === 'new') newPassword.value = v;
        else if (which === 'confirm') newPasswordConfirm.value = v;
        // keep input value in sync
        e.target.value = v;
    } catch (err) {}
}

function onPasswordPaste(e, which) {
    try {
        e.preventDefault();
        const text = (e.clipboardData || window.clipboardData).getData('text') || '';
        const truncated = text.slice(0, PASSWORD_MAX);
        if (which === 'current') currentPassword.value = truncated;
        else if (which === 'new') newPassword.value = truncated;
        else if (which === 'confirm') newPasswordConfirm.value = truncated;
        // update the input element if available
        const target = e.target;
        if (target) target.value = truncated;
    } catch (err) {}
}
 
// Separate handlers for the email-confirmation password field
function onEmailPasswordInput(e) {
    try {
        let v = (e.target.value || '');
        if (v.length > PASSWORD_MAX) v = v.slice(0, PASSWORD_MAX);
        emailConfirmPassword.value = v;
        e.target.value = v;
    } catch (err) {}
}

function onEmailPasswordPaste(e) {
    try {
        e.preventDefault();
        const text = (e.clipboardData || window.clipboardData).getData('text') || '';
        const truncated = text.slice(0, PASSWORD_MAX);
        emailConfirmPassword.value = truncated;
        const target = e.target;
        if (target) target.value = truncated;
    } catch (err) {}
}

async function saveProfile() {
    const payload = {
        name: name.value,
        surname: surname.value,
        patronymic: patronymic.value,
        gender: gender.value,
        age: age.value,
        address: address.value,
        phone: phone.value,
        email: email.value,
    };

    isSaving.value = true;
    successMessage.value = '';
    serverErrors.value = {};

    try {
        const tokenMeta = document.querySelector('meta[name="csrf-token"]');
        const headers = {};
        if (tokenMeta) headers['X-CSRF-TOKEN'] = tokenMeta.getAttribute('content');

        const resp = await axios.patch('/profile', payload, { headers, withCredentials: true });

        // Support both redirect-based Inertia responses and JSON API responses.
        const data = resp && resp.data ? resp.data : null;
        const updated = data && data.user ? data.user : data;
        if (updated) {
            // Обновляем локальные значения из ответа сервера (безопасно)
            name.value = updated.name || '';
            surname.value = updated.surname || '';
            patronymic.value = updated.patronymic || '';
            gender.value = updated.gender || '';
            age.value = updated.age ? String(updated.age) : '';
            address.value = updated.address || '';
            email.value = updated.email || '';
            phone.value = updated.phone || '';
            successMessage.value = 'Данные успешно сохранены.';
        }
    } catch (e) {
        if (e.response && e.response.status === 422 && e.response.data) {
            // Laravel validation errors
            serverErrors.value = e.response.data.errors || {};
        } else {
            console.error('Save profile error', e);
            alert('Ошибка при сохранении профиля. Смотрите консоль.');
        }
    } finally {
        isSaving.value = false;
        // Скрыть сообщение через несколько секунд
        if (successMessage.value) setTimeout(() => successMessage.value = '', 4000);
    }
}

function deleteProfile() {
    if (!confirm('Вы уверены, что хотите удалить профиль? Это действие необратимо.')) return;
}

// Attach click handlers to existing nav buttons so Vue controls active tab
onMounted(() => {
    // Check if tab parameter is in URL
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam && ['dashboard', 'orders', 'password'].includes(tabParam)) {
        activeTab.value = tabParam;
    }
    
    const map = {
        'v-pills-dashboard-tab': 'dashboard',
        'v-pills-orders-tab': 'orders',
        'v-pills-downloads-tab': 'downloads',
        'v-pills-address-tab': 'address',
        'v-pills-account-tab': 'account',
    };
    Object.keys(map).forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('click', (ev) => {
            ev.preventDefault();
            activeTab.value = map[id];
        });
    });
});

// Keep DOM classes in sync with `activeTab` (adds/removes 'show'/'active' on panes)
watch(activeTab, (val) => {
    // list of pane ids
    const panes = ['v-pills-dashboard', 'v-pills-orders', 'v-pills-downloads', 'v-pills-address', 'v-pills-account'];
    panes.forEach(pid => {
        const el = document.getElementById(pid);
        if (!el) return;
        if (('v-pills-' + val) === pid) {
            el.classList.add('show');
            el.classList.add('active');
            el.style.display = '';
        } else {
            el.classList.remove('show');
            el.classList.remove('active');
            el.style.display = 'none';
        }
    });
});
</script>
<template>
    <PublicLayout>
        <main class="overflow-hidden ">
            <!--Start Breadcrumb Style2-->
            <section class="breadcrumb-area" data-breadcrumb-key="Profile/Index" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
                <div class="container">
                    <div class="row">
                        <div class="col-xl-12">
                            <div class="breadcrumb-content text-center wow fadeInUp animated">
                                <h2>Настройки профиля </h2>
                                <div class="breadcrumb-menu">
                                    <ul>
                                        <li>
                                            <Link href="/"><i class="flaticon-home pe-2"></i> Главная</Link>
                                        </li>
                                        <li> <i class="flaticon-next-1"></i> </li>
                                        <li class="active">Настройки профиля</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <!--End Breadcrumb Style2-->
            <!--Start My Account Page-->
            <section class="my-account-page pt-120 pb-120">
                <div class="container">
                    <div class="row wow fadeInUp animated">
                        <!--Start My Account Page Menu-->
                        <div class="col-xl-3 col-lg-4">
                            <div class="d-flex align-items-start">
                                <div class="nav my-account-page__menu flex-column nav-pills me-3" id="v-pills-tab"
                                    role="tablist" aria-orientation="vertical"> <button
                                        :class="['nav-link', activeTab === 'dashboard' ? 'active' : '']"
                                        id="v-pills-dashboard-tab" data-bs-toggle="pill"
                                        data-bs-target="#v-pills-dashboard" @click.prevent="activeTab = 'dashboard'"
                                        type="button" role="tab" aria-controls="v-pills-dashboard" aria-selected="true">
                                        <span> Профиль</span> </button> <button
                                        :class="['nav-link', activeTab === 'orders' ? 'active' : '']"
                                        id="v-pills-orders-tab" data-bs-toggle="pill" data-bs-target="#v-pills-orders"
                                        type="button" role="tab" @click.prevent="activeTab = 'orders'"
                                        aria-controls="v-pills-orders" :aria-selected="activeTab === 'orders'"> <span>
                                            Мои заказы</span> </button>
                                    <button :class="['nav-link', activeTab === 'password' ? 'active' : '']"
                                        id="v-pills-password-tab" data-bs-toggle="pill" data-bs-target="#v-pills-password"
                                        type="button" role="tab" @click.prevent="activeTab = 'password'"
                                        aria-controls="v-pills-password" :aria-selected="activeTab === 'password'"> <span>
                                            Безопасность</span>
                                    </button> <button class="nav-link" @click.prevent="logout"> <span> Выход </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-7">
                            <div class="tab-content " id="v-pills-tabContent">
                                <div v-show="activeTab === 'dashboard'"
                                    :class="['tab-pane', activeTab === 'dashboard' ? 'show' : '', activeTab === 'dashboard' ? 'active' : '']"
                                    id="v-pills-dashboard" role="tabpanel" aria-labelledby="v-pills-dashboard-tab">
                                    <div class="tabs-content__single profile-tab">
                                        <div class="profile-card">
                                            <h4 class="profile-card__title">Профиль</h4>
                                            <p class="index-inline-1">Здесь вы можете изменить свои данные.</p>

                                            <div class="profile-card__form">
                                                <!-- Если данных профиля нет, покажем подсказку -->
                                                <div v-if="!hasProfileData" class="profile-empty-note">Данные профиля не
                                                    переданы сервером или отсутствуют.</div>
                                                <div v-if="successMessage" class="profile-success-note">{{
                                                    successMessage }}</div>
                                                <div class="form-grid">
                                                    <div class="user-settings__input__T2Rw">
                                                        <div class="user-settings__buttons_container__RRQl">
                                                            <div class="user-settings__include_container__RcrB">
                                                                <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5 index-inline-2"
                                                                   >
                                                                    <label class="base-ui-input-row__label__T7rC"
                                                                        for="name" aria-hidden="true">Имя</label>
                                                                    <div
                                                                        class="base-ui-input-row__input-container__8-6K">
                                                                        <input v-model="name"
                                                                            autocomplete="name"
                                                                            class="base-ui-input-row__input__-AGe"
                                                                            id="name" aria-label="Имя" type="text"
                                                                            placeholder="">
                                                                        
                                                                    </div>
                                                                    <div role="alert" aria-live="assertive"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div class="user-settings__input__T2Rw">
                                                        <div class="user-settings__buttons_container__RRQl">
                                                            <div class="user-settings__include_container__RcrB">
                                                                <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5 index-inline-3"
                                                                   >
                                                                    <label class="base-ui-input-row__label__T7rC"
                                                                        for="surname" aria-hidden="true">Фамилия</label>
                                                                    <div
                                                                        class="base-ui-input-row__input-container__8-6K">
                                                                        <input v-model="surname"
                                                                            autocomplete="family-name"
                                                                            class="base-ui-input-row__input__-AGe"
                                                                            id="surname" aria-label="Фамилия"
                                                                            type="text" placeholder="">
                                                                        
                                                                    </div>
                                                                    <div role="alert" aria-live="assertive"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div class="user-settings__input__T2Rw">
                                                        <div class="user-settings__buttons_container__RRQl">
                                                            <div class="user-settings__include_container__RcrB">
                                                                <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5 index-inline-4"
                                                                   >
                                                                    <label class="base-ui-input-row__label__T7rC"
                                                                        for="patronymic"
                                                                        aria-hidden="true">Отчество</label>
                                                                    <div
                                                                        class="base-ui-input-row__input-container__8-6K">
                                                                        <input v-model="patronymic"
                                                                            class="base-ui-input-row__input__-AGe"
                                                                            id="patronymic" aria-label="Отчество"
                                                                            type="text" placeholder="">
                                                                        
                                                                    </div>
                                                                    <div role="alert" aria-live="assertive"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div class="user-settings__input__T2Rw">
                                                        <div class="user-settings__buttons_container__RRQl">
                                                            <div class="user-settings__include_container__RcrB">
                                                                <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5 index-inline-5"
                                                                   >
                                                                    <label class="base-ui-input-row__label__T7rC"
                                                                        for="gender" aria-hidden="true">Пол</label>
                                                                    <div class="base-ui-input-row__input-container__8-6K">
                                                                        <div class="custom-dropdown">
                                                                            <div
                                                                                ref="genderToggleRef"
                                                                                id="gender"
                                                                                class="base-ui-input-row__input__-AGe custom-dropdown__control"
                                                                                tabindex="0"
                                                                                role="combobox"
                                                                                :aria-expanded="genderOpen"
                                                                                aria-haspopup="listbox"
                                                                                @click="toggleGender"
                                                                                @keydown="onGenderKeydown"
                                                                            >
                                                                                <span class="custom-dropdown__value">{{ genderLabel }}</span>
                                                                                <span class="custom-dropdown__arrow" :class="{ open: genderOpen }" aria-hidden="true">▾</span>
                                                                            </div>
                                                                            <transition name="custom-dropdown-fade">
                                                                                <div v-if="genderOpen" ref="genderMenuRef" class="custom-dropdown__menu" role="listbox" :aria-activedescendant="`gd-opt-${highlightedIndex}`" tabindex="-1">
                                                                                    <div v-for="(opt, idx) in genderOptions" :key="opt.value" :id="`gd-opt-${idx}`" role="option"
                                                                                         class="custom-dropdown__option"
                                                                                         :class="{ selected: String(gender) === String(opt.value), highlighted: highlightedIndex === idx }"
                                                                                         @click="selectGender(opt.value)"
                                                                                         @mouseenter="highlightIndex(idx)">
                                                                                        {{ opt.label }}
                                                                                    </div>
                                                                                </div>
                                                                            </transition>
                                                                            
                                                                        </div>
                                                                    </div>
                                                                    <div role="alert" aria-live="assertive"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div class="user-settings__input__T2Rw">
                                                        <div class="user-settings__buttons_container__RRQl">
                                                            <div class="user-settings__include_container__RcrB">
                                                                <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5 index-inline-6"
                                                                   >
                                                                    <label class="base-ui-input-row__label__T7rC"
                                                                        for="age" aria-hidden="true">Возраст</label>
                                                                    <div
                                                                        class="base-ui-input-row__input-container__8-6K">
                                                                        <input v-model="age"
                                                                            class="base-ui-input-row__input__-AGe"
                                                                            id="age" aria-label="Возраст" type="text"
                                                                            placeholder="">
                                                                        
                                                                    </div>
                                                                    <div role="alert" aria-live="assertive"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div class="user-settings__input__T2Rw">
                                                        <div class="user-settings__buttons_container__RRQl">
                                                            <div class="user-settings__include_container__RcrB">
                                                                <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5 index-inline-7"
                                                                   >
                                                                    <label class="base-ui-input-row__label__T7rC"
                                                                        for="phone" aria-hidden="true">Телефон</label>
                                                                    <div
                                                                        class="base-ui-input-row__input-container__8-6K phone-row">
                                                                        <input v-model="phone"
                                                                            autocomplete="tel"
                                                                            class="base-ui-input-row__input__-AGe"
                                                                            id="phone" aria-label="Телефон" type="text"
                                                                            placeholder="+7 ___ ___-__-__"
                                                                            @input="onPhoneInput"
                                                                            @paste="onPhonePaste"
                                                                            @keydown="onPhoneKeydown">
                                                                        
                                                                    </div>
                                                                    <div role="alert" aria-live="assertive"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div class="user-settings__input__T2Rw index-inline-8">
                                                        <div class="user-settings__buttons_container__RRQl">
                                                            <div class="user-settings__include_container__RcrB">
                                                                <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5 index-inline-9"
                                                                   >
                                                                    <label class="base-ui-input-row__label__T7rC"
                                                                        for="address" aria-hidden="true">Адрес</label>
                                                                    <div
                                                                        class="base-ui-input-row__input-container__8-6K">
                                                                        <input v-model="address"
                                                                            autocomplete="street-address"
                                                                            class="base-ui-input-row__input__-AGe"
                                                                            id="address" aria-label="Адрес" type="text"
                                                                            placeholder="">
                                                                        
                                                                    </div>
                                                                    <div role="alert" aria-live="assertive"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="shop-details-top-cart-box-btn index-inline-10">
                                                    <div class="profile-actions">
                                                        <div class="profile-actions__save">
                                                            <button class="btn--primary style2 save-btn"
                                                                :disabled="isSaving" @click.prevent="saveProfile">
                                                                <span v-if="isSaving">Сохранение...</span>
                                                                <span v-else>Сохранить изменения</span>
                                                            </button>
                                                        </div>
                                                        <div class="profile-actions__delete">
                                                            <a href="#" class="delete-profile"
                                                                @click.prevent="deleteProfile">Удалить профиль</a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div v-show="activeTab === 'orders'"
                                :class="['tab-pane', activeTab === 'orders' ? 'show' : '', activeTab === 'orders' ? 'active' : '']"
                                id="v-pills-orders" role="tabpanel" aria-labelledby="v-pills-orders-tab">
                                <div class="tabs-content__single">
                                    <div class="profile-card">
                                        <h4 class="profile-card__title">Заказы</h4>
                                        <p class="index-inline-11">Здесь будут отображаться ваши заказы.</p>
                                        
                                        <div v-if="loadingOrders" class="index-inline-12">
                                            Загрузка заказов...
                                        </div>
                                        <div v-else-if="ordersError" class="index-inline-13">
                                            {{ ordersError }}
                                        </div>
                                        <div v-else-if="orders.length === 0" class="index-inline-14">
                                            У вас пока нет заказов.
                                        </div>
                                        <div v-else class="orders-list">
                                            <div v-for="order in orders" :key="order.id" :class="['order-item', { 'expanded-order': isOrderExpanded(order.id) }]">
                                                <div class="order-header">
                                                    <h5 class="order-number">Заказ #{{ order.id }}</h5>
                                                    <span class="order-date">{{ formatOrderDate(order.created_at) }}</span>
                                                </div>
                                                
                                                <div class="order-content">
                                                    <div :class="['order-item-row', { 'with-line': isOrderExpanded(order.id) }]">
                                                        <img v-if="getFirstImage(order.items)" :src="getFirstImage(order.items)" :alt="order.items[0]?.name" class="order-item-image">
                                                        <div v-else class="order-item-image-placeholder"></div>
                                                        <div class="order-item-info">
                                                            <p class="order-item-name">{{ formatProductNames(order.items) }}</p>
                                                        </div>
                                                        <div class="order-item-price">
                                                            <span class="price">{{ formatPrice(order.total) }} ₽</span>
                                                            <button class="btn-view" @click.prevent="toggleOrder(order.id)">
                                                                {{ isOrderExpanded(order.id) ? 'Скрыть' : 'Подробнее' }}
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div class="order-details" :class="{ expanded: isOrderExpanded(order.id) }">
                                                        <div class="order-products-list">
                                                            <div class="order-product" v-for="(it, idx) in order.items" :key="idx">
                                                                <img v-if="it.image" :src="it.image" :alt="it.name" class="order-product-img">
                                                                <div v-else class="order-product-img placeholder"></div>
                                                                <div class="order-product-meta">
                                                                    <div class="order-product-name product-title">{{ it.name || it.title || 'Товар' }}</div>
                                                                    <div class="order-product-qty">{{ it.qty ?? it.quantity ?? 1 }} x {{ formatPrice(it.price ?? it.unit_price ?? 0) }} ₽</div>
                                                                </div>
                                                                <div class="order-product-sum">{{ formatPrice((Number(it.price ?? it.unit_price ?? 0) || 0) * (Number(it.qty ?? it.quantity ?? 1) || 1)) }} ₽</div>
                                                            </div>
                                                        </div>
                                                        <div class="order-comment" v-if="order.comment">
                                                            <strong>Ваш комментарий:</strong>
                                                            <div class="order-comment-text">{{ order.comment }}</div>
                                                        </div>
                                                        <div class="order-total">
                                                            <span>Итоговая сумма:</span>
                                                            <span class="order-total-sum">{{ formatPrice(order.total) }} ₽</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div v-show="activeTab === 'password'"
                                :class="['tab-pane', activeTab === 'password' ? 'show' : '', activeTab === 'password' ? 'active' : '']"
                                id="v-pills-password" role="tabpanel" aria-labelledby="v-pills-password-tab">
                                <div class="tabs-content__single">
                                    <div class="profile-card">
                                        <h4 class="profile-card__title">Безопасность</h4>
                                        <p class="index-inline-15">Здесь вы можете изменить почту и пароль.</p>
                                        <hr class="index-inline-16" />
                                        <h5 class="index-inline-17">Смена пароля</h5>
                                        <form class="profile-card__form" @submit.prevent="savePassword">
                                            <input type="hidden" name="email" :value="currentEmailDisplay" autocomplete="email" />
                                            <div class="form-grid">
                                                <div class="index-inline-18">
                                                    <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                                        <label class="base-ui-input-row__label__T7rC">Текущий
                                                            пароль</label>
                                                        <div class="base-ui-input-row__input-container__8-6K">
                                                            <input v-model="currentPassword"
                                                                :type="showCurrent ? 'text' : 'password'"
                                                                class="base-ui-input-row__input__-AGe"
                                                                placeholder="Текущий пароль"
                                                                autocomplete="current-password"
                                                                :maxlength="PASSWORD_MAX"
                                                                @input="onPasswordInput($event,'current')"
                                                                @paste="onPasswordPaste($event,'current')">
                                                            <button type="button" class="password-toggle"
                                                                @click="showCurrent = !showCurrent"
                                                                :aria-pressed="showCurrent"
                                                                :title="showCurrent ? 'Скрыть пароль' : 'Показать пароль'">
                                                                <i
                                                                    :class="showCurrent ? 'flaticon-hidden' : 'flaticon-eye'"></i>
                                                            </button>
                                                        </div>
                                                        <div v-if="passwordErrors.currentPassword"
                                                            class="invalid-feedback index-inline-19">{{
                                                            passwordErrors.currentPassword }}</div>
                                                    </div>
                                                </div>
                                                <div class="index-inline-20">
                                                    <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                                        <label class="base-ui-input-row__label__T7rC">Новый
                                                            пароль</label>
                                                        <div class="base-ui-input-row__input-container__8-6K">
                                                            <input v-model="newPassword"
                                                                :type="showNew ? 'text' : 'password'"
                                                                class="base-ui-input-row__input__-AGe"
                                                                placeholder="Новый пароль"
                                                                autocomplete="new-password"
                                                                :maxlength="PASSWORD_MAX"
                                                                @input="onPasswordInput($event,'new')"
                                                                @paste="onPasswordPaste($event,'new')">
                                                            <button type="button" class="password-toggle"
                                                                @click="showNew = !showNew" :aria-pressed="showNew"
                                                                :title="showNew ? 'Скрыть пароль' : 'Показать пароль'">
                                                                <i
                                                                    :class="showNew ? 'flaticon-hidden' : 'flaticon-eye'"></i>
                                                            </button>
                                                        </div>
                                                        <div v-if="passwordErrors.newPassword" class="invalid-feedback index-inline-21"
                                                           >{{ passwordErrors.newPassword }}</div>
                                                    </div>
                                                </div>

                                                <div class="index-inline-22">
                                                    <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                                        <label class="base-ui-input-row__label__T7rC">Подтвердите новый
                                                            пароль</label>
                                                        <div class="base-ui-input-row__input-container__8-6K">
                                                            <input v-model="newPasswordConfirm"
                                                                :type="showConfirm ? 'text' : 'password'"
                                                                class="base-ui-input-row__input__-AGe"
                                                                placeholder="Повторите пароль"
                                                                autocomplete="new-password"
                                                                :maxlength="PASSWORD_MAX"
                                                                @input="onPasswordInput($event,'confirm')"
                                                                @paste="onPasswordPaste($event,'confirm')">
                                                            <button type="button" class="password-toggle"
                                                                @click="showConfirm = !showConfirm"
                                                                :aria-pressed="showConfirm"
                                                                :title="showConfirm ? 'Скрыть пароль' : 'Показать пароль'">
                                                                <i
                                                                    :class="showConfirm ? 'flaticon-hidden' : 'flaticon-eye'"></i>
                                                            </button>
                                                        </div>
                                                        <div v-if="passwordErrors.newPasswordConfirm"
                                                            class="invalid-feedback index-inline-23">{{
                                                            passwordErrors.newPasswordConfirm }}</div>
                                                    </div>
                                                </div>

                                            </div>

                                                <div class="index-inline-24">
                                                <div
                                                    class="index-inline-25">
                                                    <button type="submit" class="btn--primary style2 save-btn"
                                                        :disabled="isChangingPassword">
                                                        <span v-if="isChangingPassword">Сохранение...</span>
                                                        <span v-else>Сохранить пароль</span>
                                                    </button>
                                                </div>
                                                <div class="index-inline-26">
                                                    <div v-if="passwordSuccess"
                                                        class="error-message-block__7-j- form-entry-or-registry__error__94ie">
                                                        <ul>
                                                            <li>{{ passwordSuccess }}</li>
                                                        </ul>
                                                    </div>
                                                    <div v-if="passwordErrors.form" class="profile-empty-note">{{
                                                        passwordErrors.form }}</div>
                                                </div>
                                            </div>
                                        </form>

                                        <!-- Email change block (placed under password form) -->
                                        <hr class="index-inline-27" />

                                        <form class="profile-card__form" @submit.prevent="sendEmailConfirmation">
                                            <h5 class="index-inline-28">Смена электронной почты</h5>
                                            <p class="index-inline-29">Текущая почта: <strong>{{ currentEmailDisplay }}</strong></p>
                                            <div class="form-grid">
                                                <div class="index-inline-30">
                                                    <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                                        <label class="base-ui-input-row__label__T7rC">Новая почта</label>
                                                        <div class="base-ui-input-row__input-container__8-6K">
                                                            <input v-model="newEmail" type="email" autocomplete="email" class="base-ui-input-row__input__-AGe" placeholder="Введите новый e-mail">
                                                        </div>
                                                        <div v-if="emailErrors.newEmail" class="invalid-feedback index-inline-31">{{ emailErrors.newEmail }}</div>
                                                    </div>
                                                </div>

                                                <div class="index-inline-32">
                                                    <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                                        <label class="base-ui-input-row__label__T7rC">Пароль для подтверждения</label>
                                                        <div class="base-ui-input-row__input-container__8-6K">
                                                            <input v-model="emailConfirmPassword" :type="showEmailPassword ? 'text' : 'password'" class="base-ui-input-row__input__-AGe" placeholder="Введите пароль" autocomplete="current-password" :maxlength="PASSWORD_MAX" @input="onEmailPasswordInput" @paste="onEmailPasswordPaste">
                                                            <button type="button" class="password-toggle" @click="showEmailPassword = !showEmailPassword" :aria-pressed="showEmailPassword" :title="showEmailPassword ? 'Скрыть пароль' : 'Показать пароль'">
                                                                <i :class="showEmailPassword ? 'flaticon-hidden' : 'flaticon-eye'"></i>
                                                            </button>
                                                        </div>
                                                        <div v-if="emailErrors.password" class="invalid-feedback index-inline-33">{{ emailErrors.password }}</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="index-inline-34">
                                                <div class="index-inline-35">
                                                    <button type="submit" class="btn--primary style2 save-btn" :disabled="isSendingEmail">
                                                        <span v-if="isSendingEmail">Отправка...</span>
                                                        <span v-else>Отправить подтверждение</span>
                                                    </button>
                                                </div>
                                                <div class="index-inline-36">
                                                    <div v-if="emailSuccess" class="error-message-block__7-j- form-entry-or-registry__error__94ie">
                                                        <ul><li>{{ emailSuccess }}</li></ul>
                                                    </div>
                                                    <div v-if="emailErrors.form" class="profile-empty-note">{{ emailErrors.form }}</div>
                                                    <p class="index-inline-37">На новую почту будет отправлено письмо для подтверждения.</p>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
            <!--End My Account Page-->
        </main>
    </PublicLayout>
</template>

<style scoped>

</style>

<!-- Scoped inline styles moved to public/assets/css/custom.css -->
