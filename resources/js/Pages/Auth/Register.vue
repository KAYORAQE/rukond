<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
import '/assets/css/style.css';
import { ref, computed, onMounted } from 'vue';
import { useForm, Link } from '@inertiajs/inertia-vue3';
import axios from 'axios';
import { Inertia } from '@inertiajs/inertia';
import { getBreadcrumbImage } from '../../breadcrumbs';
import { usePage } from '@inertiajs/inertia-vue3';
const page = usePage();
const breadcrumbImage = computed(() => {
    try {
        const server = page.props?.value?.breadcrumbs ?? (window.page && window.page.props && window.page.props.breadcrumbs) ?? null;
        if (server && server['Auth/Register']) return server['Auth/Register'];
    } catch (e) {}
    return getBreadcrumbImage('Auth/Register');
});

const genderOptions = [
    { value: '', label: 'Выберите пол' },
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' },
    { value: 'other', label: 'Другой' },
];

const form = useForm({
    name: '',
    username: '',
    age: null,
    gender: '',
    email: '',
    password: '',
    agree: false,
});

const genderDropdownOpen = ref(false);

const showPassword = ref(false);
const clientErrors = ref([]);
const serverErrors = ref([]);
const clientFieldErrors = ref({});
const showVerifyModal = ref(false);

function fieldError(field) {
    // server errors stored in form.errors by useForm (may be array)
    if (form.errors && form.errors[field]) {
        const v = form.errors[field];
        return Array.isArray(v) ? v.join(', ') : v;
    }
    return clientFieldErrors.value[field] || '';
}

const genderLabel = computed(() => {
    const opt = genderOptions.find(o => o.value === form.gender);
    return opt ? opt.label : 'Выберите пол';
});

const displayErrors = computed(() => {
    const out = [];
    // client errors first
    clientErrors.value.forEach(e => { if (!out.includes(e)) out.push(e); });
    // then server errors (mapped)
    serverErrors.value.forEach(e => { if (!out.includes(e)) out.push(e); });
    return out;
});

function toggleGenderDropdown() {
    genderDropdownOpen.value = !genderDropdownOpen.value;
}

function selectGender(value) {
    form.gender = value;
    genderDropdownOpen.value = false;
}

function submit(e) {
    e.preventDefault();
    clientErrors.value = [];
    serverErrors.value = [];

    // Client-side validation
    const c = [];
    // required
    if (!form.name || String(form.name).trim() === '') c.push('Введите имя');
    if (!form.email || String(form.email).trim() === '') c.push('Введите адрес электронной почты');
    if (!form.password || String(form.password).trim() === '') c.push('Введите пароль');

    // name length and chars
    if (form.name && (String(form.name).length < 2 || String(form.name).length > 50)) c.push('Имя должно содержать от 2 до 50 символов');
    if (form.name && /[^\p{L}\s'-]/u.test(form.name)) c.push('Имя может содержать только буквы');

    // username (surname)
    if (form.username && (String(form.username).length < 2 || String(form.username).length > 50)) c.push('Фамилия должна содержать от 2 до 50 символов');
    if (form.username && /[^\p{L}\s'-]/u.test(form.username)) c.push('Фамилия может содержать только буквы');

    // age (only validate numeric if provided)
    if (form.age !== null && form.age !== '') {
        const n = Number(form.age);
        if (Number.isNaN(n)) c.push('Возраст должен быть числом');
        else if (n < 0) c.push('Введите корректный возраст');
    }

    // email format
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) c.push('Некорректный формат электронной почты');

    // password rules
    if (form.password && form.password.length < 8) c.push('Пароль должен быть не менее 8 символов');

    // agree
    if (!form.agree) c.push('Вы должны принять политику обработки данных и политику конфиденциальности.');

    if (c.length) {
        clientErrors.value = c;
        // propagate per-field client errors
        clientFieldErrors.value = {};
        // check known fields and assign first matching message
        if (!form.name || String(form.name).trim() === '') clientFieldErrors.value.name = 'Введите имя';
        else if (form.name && (String(form.name).length < 2 || String(form.name).length > 50)) clientFieldErrors.value.name = 'Имя должно содержать от 2 до 50 символов';
        else if (form.name && /[^\p{L}\s'-]/u.test(form.name)) clientFieldErrors.value.name = 'Имя может содержать только буквы';

        if (!form.username || String(form.username).trim() === '') { /* username optional */ }
        else if (form.username && (String(form.username).length < 2 || String(form.username).length > 50)) clientFieldErrors.value.username = 'Фамилия должна содержать от 2 до 50 символов';
        else if (form.username && /[^\p{L}\s'-]/u.test(form.username)) clientFieldErrors.value.username = 'Фамилия может содержать только буквы';

        if (form.age !== null && form.age !== '') {
            const n = Number(form.age);
            if (Number.isNaN(n)) clientFieldErrors.value.age = 'Возраст должен быть числом';
        }

        if (!form.email || String(form.email).trim() === '') clientFieldErrors.value.email = 'Введите адрес электронной почты';
        else if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) clientFieldErrors.value.email = 'Некорректный формат электронной почты';

        if (!form.password || String(form.password).trim() === '') clientFieldErrors.value.password = 'Введите пароль';
        else if (form.password && form.password.length < 8) clientFieldErrors.value.password = 'Пароль должен быть не менее 8 символов';

        if (!form.agree) clientFieldErrors.value.agree = 'Вы должны принять политику обработки данных и политику конфиденциальности.';

        return;
    }

    // submit using axios to avoid Inertia automatic redirect — this allows
    // showing a modal on success instead of navigating to `VerifyNotice.vue`.
    serverErrors.value = [];
    axios.post(route('register'), {
        name: form.name,
        username: form.username,
        age: form.age,
        gender: form.gender,
        email: form.email,
        password: form.password,
        agree: form.agree,
    }).then(() => {
        form.reset();
        showVerifyModal.value = true;
    }).catch(err => {
        const resp = err && err.response && err.response.data;
        const errors = (resp && resp.errors) ? resp.errors : {};
        serverErrors.value = mapServerErrors(errors || {});
        clientFieldErrors.value = {};
        Object.keys(errors || {}).forEach(k => {
            const arr = Array.isArray(errors[k]) ? errors[k] : [errors[k]];
            clientFieldErrors.value[k] = arr.map(m => mapServerFieldError(k, m)).join(', ');
        });
    }).finally(() => {
        // ensure form.processing etc handled by Inertia form object
    });
}

function mapServerFieldError(key, message) {
    const lower = String(message).toLowerCase();
    if (key === 'email') {
        if (lower.includes('unique') || lower.includes('already') || lower.includes('taken') || lower.includes('уже')) return 'Этот email уже используется';
        if (lower.includes('invalid') || lower.includes('email')) return 'Некорректный формат электронной почты';
        if (lower.includes('required')) return 'Введите адрес электронной почты';
        return 'Проверьте ваш email';
    }
    if (key === 'name') {
        if (lower.includes('required')) return 'Введите имя';
        return 'Имя должно содержать от 2 до 50 символов';
    }
    if (key === 'username') {
        if (lower.includes('required')) return 'Введите фамилию';
        return 'Фамилия должна содержать от 2 до 50 символов';
    }
    if (key === 'age') {
        if (lower.includes('numeric') || lower.includes('числ')) return 'Возраст должен быть числом';
        return 'Введите корректный возраст';
    }
    if (key === 'password') {
        if (lower.includes('min')) return 'Пароль должен быть не менее 8 символов';
        return 'Неверный пароль';
    }
    if (key === 'agree') {
        return 'Вы должны принять политику обработки данных и политику конфиденциальности.';
    }
    return message;
}

function mapServerErrors(errors) {
    const out = [];
    Object.keys(errors || {}).forEach(key => {
        const val = errors[key];
        const arr = Array.isArray(val) ? val : [val];
        arr.forEach(m => {
            out.push(mapServerFieldError(key, m));
        });
    });
    if (!out.length && errors && Object.keys(errors || {}).length) out.push('Произошла ошибка. Попробуйте позже');
    return out;
}

function togglePassword() {
    showPassword.value = !showPassword.value;
}

// Redirect authenticated users away from registration page
onMounted(() => {
    try {
        const props = page && page.props && page.props.value ? page.props.value : (typeof window !== 'undefined' && window.page && window.page.props ? window.page.props : null);
        const isAuth = Boolean(props && ((props.auth && props.auth.user) || props.user));
        if (isAuth) {
            Inertia.visit('/');
        }
    } catch (e) {}
});

</script>
<template>
    <PublicLayout>
    <main class="overflow-hidden ">
        <!--Start Breadcrumb Style2-->
        <section class="breadcrumb-area" data-breadcrumb-key="Auth/Register" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                        <div class="breadcrumb-content text-center wow fadeInUp animated">
                            <h2>Регистрация</h2>
                            <div class="breadcrumb-menu">
                                <ul>
                                    <li><Link href="/"><i class="flaticon-home pe-2"></i> Главная</Link></li>
                                    <li> <i class="flaticon-next-1"></i> </li>
                                    <li class="active">Регистрация</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!--End Breadcrumb Style2-->
        <!--Start Login Page-->
        <section class="login-page pt-120 pb-120">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-xl-6 col-lg-8 col-md-9 wow fadeInUp animated">
                        <div class="login-register-form register-inline-1"
                           >
                            <div class="top-title text-center ">
                                <h2>Регистрация</h2>
                                <p>Есть аккаунт? <Link href="/login">Войти!</Link></p>
                            </div>
                            <form class="common-form" @submit.prevent="submit">
                                <div class="form-group">
                                    <input type="text" autocomplete="name" :class="['form-control', fieldError('name') ? 'is-invalid' : '']" v-model="form.name"
                                        placeholder="Имя">
                                    <div v-if="fieldError('name')" class="invalid-feedback register-inline-2">{{ fieldError('name') }}</div>
                                </div>

                                <div class="form-group">
                                    <input type="text" autocomplete="family-name" :class="['form-control', fieldError('username') ? 'is-invalid' : '']" v-model="form.username" placeholder="Фамилия">
                                    <div v-if="fieldError('username')" class="invalid-feedback register-inline-3">{{ fieldError('username') }}</div>
                                </div>

                                <div class="form-group">
                                    <input type="number" min="0" :class="['form-control', fieldError('age') ? 'is-invalid' : '']" v-model.number="form.age" placeholder="Возраст">
                                    <div v-if="fieldError('age')" class="invalid-feedback register-inline-4">{{ fieldError('age') }}</div>
                                </div>

                                <div class="form-group">
                                    <div class="short-by">
                                        <div class="select-box">
                                            <div class="nice-select wide" :class="{ open: genderDropdownOpen }" @click="toggleGenderDropdown">
                                                <span class="current">{{ genderLabel }}</span>
                                                <ul class="list">
                                                    <li v-for="opt in genderOptions" :key="opt.value" class="option" :class="{ selected: form.gender === opt.value }" @click.stop="selectGender(opt.value)">
                                                        {{ opt.label }}
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="fieldError('gender')" class="invalid-feedback register-inline-5">{{ fieldError('gender') }}</div>
                                </div>

                                <div class="form-group">
                                    <input type="email" autocomplete="email" :class="['form-control', fieldError('email') ? 'is-invalid' : '']" v-model="form.email"
                                        placeholder="Почта"> 
                                    <div v-if="fieldError('email')" class="invalid-feedback register-inline-6">{{ fieldError('email') }}</div>
                                </div>

                                <div class="form-group eye">
                                    <div class="icon icon-1 register-inline-7" @click="togglePassword"> <i :class="showPassword ? 'flaticon-visibility' : 'flaticon-hidden'"></i></div>
                                    <input :type="showPassword ? 'text' : 'password'" id="password-field" autocomplete="new-password" :class="['form-control', fieldError('password') ? 'is-invalid' : '']" v-model="form.password" placeholder="Пароль">
                                    <div v-if="fieldError('password')" class="invalid-feedback register-inline-8">{{ fieldError('password') }}</div>
                                    <div class="icon icon-2  register-inline-9" @click="togglePassword"><i :class="showPassword ? 'flaticon-hidden' : 'flaticon-visibility'"></i> </div>
                                </div>

                                <div class="checkk ">
                                    <div class="form-check p-0 m-0">
                                        <input type="checkbox" id="agree" name="agree" v-model="form.agree">
                                        <label class="p-0" for="agree">
                                            Я принимаю
                                            <Link href="/personal-data-policy">политику обработки данных</Link>
                                            и
                                            <Link href="/privacy-policy">политику конфиденциальности</Link>.
                                        </label>
                                    </div>
                                </div>

                                <!-- Error messages block (Russian). Appears right after checkbox -->
                                <div v-if="displayErrors.length" class="error-message-block__7-j- form-entry-or-registry__error__94ie">
                                    <ul>
                                        <li v-for="(err, idx) in displayErrors" :key="idx">{{ err }}</li>
                                    </ul>
                                </div>

                                <button type="submit" class="btn--primary style2" :disabled="form.processing || !form.agree">
                                    <span v-if="form.processing">Отправка...</span>
                                    <span v-else>Зарегистрироваться</span>
                                </button>
                            </form>
                            <!-- Verification modal shown after successful registration -->
                            <div v-if="showVerifyModal" class="verify-modal-overlay">
                                <div class="verify-modal">
                                        <h2>Завершение регистрации</h2>
                                        <div class="divider"></div>
                                        <p class="main-verif">Мы отправили письмо с подтверждением на ваш e-mail.</p>
                                        <div class="divider"></div>
                                        <p class="muted">Если письмо не пришло, проверьте папку «Спам»</p>
                                        <p class="muted second-line">или попробуйте позже.</p>
                                        <div class="modal-actions">
                                            <button class="btn--primary" @click="showVerifyModal = false">Закрыть</button>
                                        </div>
                                    </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!--End Login Page-->
    </main>
    </PublicLayout>
</template>

<style scoped>

</style>
