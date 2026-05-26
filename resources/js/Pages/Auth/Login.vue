<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
import '/assets/css/style.css';
import { ref, computed, onUnmounted, onMounted } from 'vue';
import { useForm, Link } from '@inertiajs/inertia-vue3';
import { Inertia } from '@inertiajs/inertia';
import axios from 'axios';
import { getBreadcrumbImage } from '../../breadcrumbs';
import { usePage } from '@inertiajs/inertia-vue3';
const page = usePage();
const breadcrumbImage = computed(() => {
    try {
        const server = page.props?.value?.breadcrumbs ?? (window.page && window.page.props && window.page.props.breadcrumbs) ?? null;
        if (server && server['Auth/Login']) return server['Auth/Login'];
    } catch (e) {}
    return getBreadcrumbImage('Auth/Login');
});

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

const showPassword = ref(false);
const clientErrors = ref([]);
const serverErrors = ref([]);
const clientFieldErrors = ref({});
// forgot password modal state
const showForgotModal = ref(false);
const forgotEmail = ref('');
const forgotError = ref('');
const forgotSuccess = ref('');
const forgotProcessing = ref(false);
// code verification & new password modals
const showCodeModal = ref(false);
const codeValue = ref('');
const codeError = ref('');

const showNewPasswordModal = ref(false);
const newPassword = ref('');
const newPasswordConfirm = ref('');
const newPassError = ref('');
const newPassSuccess = ref('');

function handleKeydown(e) {
    if (e.key === 'Escape' && showForgotModal.value) closeForgot();
}

function openForgot() {
    forgotEmail.value = form.email || '';
    forgotError.value = '';
    forgotSuccess.value = '';
    showForgotModal.value = true;
    document.body.style.overflow = 'hidden';
}

function closeForgot() {
    showForgotModal.value = false;
    document.body.style.overflow = '';
}

async function sendReset() {
    forgotError.value = '';
    forgotSuccess.value = '';
    if (!forgotEmail.value || !/^\S+@\S+\.\S+$/.test(forgotEmail.value)) {
        forgotError.value = 'Введите корректный адрес электронной почты';
        return;
    }
    forgotProcessing.value = true;
    try {
        // request server to send numeric code
        const tokenMeta = document.querySelector('meta[name="csrf-token"]');
        const headers = {};
        if (tokenMeta) headers['X-CSRF-TOKEN'] = tokenMeta.getAttribute('content');
        await axios.post('/password/request-code', { email: forgotEmail.value }, { headers, withCredentials: true });
        // open code entry modal
        showForgotModal.value = false;
        showCodeModal.value = true;
        document.body.style.overflow = 'hidden';
    } catch (e) {
        // extract useful message from various Laravel/axios shapes
        let msg = 'Ошибка при отправке кода. Попробуйте позже.';
        if (e && e.response && e.response.data) {
            const d = e.response.data;
            if (d.message) msg = d.message;
            else if (d.errors) {
                const keys = Object.keys(d.errors || {});
                if (keys.length) {
                    const first = d.errors[keys[0]];
                    msg = Array.isArray(first) ? first[0] : String(first);
                }
            }
        }
        forgotError.value = msg;
        // also set client-side field error for email to keep UI consistent
        try {
            clientFieldErrors.value = clientFieldErrors.value || {};
            clientFieldErrors.value.email = msg;
        } catch (err) {}
        // ensure error element is visible and scroll into view (modal is teleported to body)
        setTimeout(() => {
            const el = document.querySelector('.forgot-modal__dialog .invalid-feedback');
            if (el) {
                el.style.display = 'block';
                try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
            }
        }, 40);
    } finally {
        forgotProcessing.value = false;
    }
}

async function verifyCode() {
    codeError.value = '';
    if (!codeValue.value) { codeError.value = 'Введите код'; return; }
    try {
        const tokenMeta = document.querySelector('meta[name="csrf-token"]');
        const headers = {};
        if (tokenMeta) headers['X-CSRF-TOKEN'] = tokenMeta.getAttribute('content');
        await axios.post('/password/verify-code', { email: forgotEmail.value, code: codeValue.value }, { headers, withCredentials: true });
        // open new password modal
        showCodeModal.value = false;
        showNewPasswordModal.value = true;
        document.body.style.overflow = 'hidden';
    } catch (e) {
        if (e.response && e.response.data && e.response.data.message) codeError.value = e.response.data.message;
        else codeError.value = 'Ошибка проверки кода.';
    }
}

async function submitNewPassword() {
    newPassError.value = '';
    newPassSuccess.value = '';
    if (!newPassword.value || newPassword.value.length < 8) { newPassError.value = 'Пароль должен быть не менее 8 символов'; return; }
    if (newPassword.value !== newPasswordConfirm.value) { newPassError.value = 'Пароли не совпадают'; return; }
    try {
        const tokenMeta = document.querySelector('meta[name="csrf-token"]');
        const headers = {};
        if (tokenMeta) headers['X-CSRF-TOKEN'] = tokenMeta.getAttribute('content');
        await axios.post('/password/reset', {
            email: forgotEmail.value,
            code: codeValue.value,
            password: newPassword.value,
            password_confirmation: newPasswordConfirm.value,
        }, { headers, withCredentials: true });
        newPassSuccess.value = 'Пароль успешно изменён. Сейчас вы будете перенаправлены.';
        // close modal and redirect home after short delay
        setTimeout(() => { window.location.href = '/'; }, 1200);
    } catch (e) {
        if (e.response && e.response.data && e.response.data.message) newPassError.value = e.response.data.message;
        else newPassError.value = 'Ошибка при смене пароля.';
    }
}

onUnmounted(() => { document.body.style.overflow = ''; window.removeEventListener('keydown', handleKeydown); });
window.addEventListener('keydown', handleKeydown);

// Redirect authenticated users away from login page
onMounted(() => {
    try {
        const props = page && page.props && page.props.value ? page.props.value : (typeof window !== 'undefined' && window.page && window.page.props ? window.page.props : null);
        const isAuth = Boolean(props && ((props.auth && props.auth.user) || props.user));
        if (isAuth) {
            Inertia.visit('/');
        }
    } catch (e) {}
});

const displayErrors = computed(() => {
    const out = [];
    clientErrors.value.forEach(e => { if (!out.includes(e)) out.push(e); });
    serverErrors.value.forEach(e => { if (!out.includes(e)) out.push(e); });
    return out;
});

function fieldError(field) {
    if (form.errors && form.errors[field]) {
        const v = form.errors[field];
        return Array.isArray(v) ? v.join(', ') : v;
    }
    return clientFieldErrors.value[field] || '';
}

function mapServerErrors(errors) {
    const out = [];
    Object.keys(errors || {}).forEach(key => {
        const val = errors[key];
        const arr = Array.isArray(val) ? val : [val];
        arr.forEach(m => {
            const lower = String(m).toLowerCase();
            if (key === 'email' || key === 'password') {
                if (lower.includes('invalid') || lower.includes('credentials') || lower.includes('невер')) out.push('Неверный email или пароль');
                else out.push(m);
            } else {
                out.push(m);
            }
        });
    });
    if (!out.length && errors && Object.keys(errors || {}).length) out.push('Произошла ошибка. Попробуйте позже');
    return out;
}

function submit(e) {
    e.preventDefault();
    clientErrors.value = [];
    serverErrors.value = [];
    clientFieldErrors.value = {};

    const c = [];
    if (!form.email || String(form.email).trim() === '') c.push('Введите адрес электронной почты');
    else if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) c.push('Некорректный формат электронной почты');
    if (!form.password || String(form.password).trim() === '') c.push('Введите пароль');

    if (c.length) {
        clientErrors.value = c;
        if (!form.email || String(form.email).trim() === '') clientFieldErrors.value.email = 'Введите адрес электронной почты';
        else if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) clientFieldErrors.value.email = 'Некорректный формат электронной почты';
        if (!form.password || String(form.password).trim() === '') clientFieldErrors.value.password = 'Введите пароль';
        return;
    }

    form.post('/login', {
        onError: (errors) => {
            serverErrors.value = mapServerErrors(errors || {});
            clientFieldErrors.value = {};
            Object.keys(errors || {}).forEach(k => {
                const arr = Array.isArray(errors[k]) ? errors[k] : [errors[k]];
                clientFieldErrors.value[k] = arr.join(', ');
            });
        },
        onFinish: () => {
            // Some server responses populate `form.errors` instead of calling onError.
            // Ensure those are surfaced in the UI as well.
            const fe = form.errors || {};
            if (fe && Object.keys(fe).length) {
                serverErrors.value = mapServerErrors(fe || {});
                clientFieldErrors.value = {};
                Object.keys(fe).forEach(k => {
                    const arr = Array.isArray(fe[k]) ? fe[k] : [fe[k]];
                    clientFieldErrors.value[k] = arr.join(', ');
                });
            }
        }
    });
}

function togglePassword() {
    showPassword.value = !showPassword.value;
}

</script>
<template>
    <PublicLayout>
            <main class="overflow-hidden ">
        <!--Start Breadcrumb Style2-->
        <section class="breadcrumb-area" data-breadcrumb-key="Auth/Login" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                        <div class="breadcrumb-content text-center wow fadeInUp animated">
                            <h2>Вход</h2>
                            <div class="breadcrumb-menu">
                                <ul>
                                    <li><Link href="/"><i class="flaticon-home pe-2"></i> Главная</Link></li>
                                    <li> <i class="flaticon-next-1"></i> </li>
                                    <li class="active">Вход</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!--End Breadcrumb Style2-->
        <!--Start Login Page-->
        <section class="login-page pt-120 pb-120 wow fadeInUp animated">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-xl-6 col-lg-8 col-md-9">
                        <div class="login-register-form login-inline-1"
                           >
                            <div class="top-title text-center ">
                                <h2>Вход</h2>
                                <p>Нет аккаунта? <Link href="/register">Зарегистрироваться!</Link></p>
                            </div>
                            <form class="common-form" @submit.prevent="submit">
                                <div class="form-group">
                                    <input type="email" name="email" autocomplete="email" :class="['form-control', fieldError('email') ? 'is-invalid' : '']" v-model="form.email"
                                        placeholder="Почта"> 
                                    <div v-if="fieldError('email')" class="invalid-feedback login-inline-2">{{ fieldError('email') }}</div>
                                </div>

                                <div class="form-group eye">
                                    <div class="icon icon-1 login-inline-3" @click="togglePassword"> <i :class="showPassword ? 'flaticon-visibility' : 'flaticon-hidden'"></i></div>
                                    <input :type="showPassword ? 'text' : 'password'" id="password-field" name="password" autocomplete="current-password" :class="['form-control', fieldError('password') ? 'is-invalid' : '']" v-model="form.password" placeholder="Пароль">
                                    <div v-if="fieldError('password')" class="invalid-feedback login-inline-4">{{ fieldError('password') }}</div>
                                    <div class="icon icon-2  login-inline-5" @click="togglePassword"><i :class="showPassword ? 'flaticon-hidden' : 'flaticon-visibility'"></i> </div>
                                </div>

                                <div class="checkk ">
                                    <div class="form-check p-0 m-0"> <input type="checkbox" id="remember" v-model="form.remember"> <label
                                            class="p-0" for="remember"> Запомнить меня</label> </div>
                                        <a href="#" class="forgot" @click.prevent="openForgot"> Забыли пароль?</a>
                                </div>

                                <!-- Error messages block (Russian). Appears right after checkbox -->
                                <div v-if="displayErrors.length" class="error-message-block__7-j- form-entry-or-registry__error__94ie">
                                    <ul>
                                        <li v-for="(err, idx) in displayErrors" :key="idx">{{ err }}</li>
                                    </ul>
                                </div>

                                <button type="submit" class="btn--primary style2" :disabled="form.processing">
                                    <span v-if="form.processing">Вход...</span>
                                    <span v-else>ВХОД</span>
                                </button>
                            </form>
                        
                        <!-- Forgot password modal -->
                        <teleport to="body">
                            <div v-if="showForgotModal" class="forgot-modal__overlay" @click.self="closeForgot">
                                <div class="forgot-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="forgot-title">
                                    <button class="forgot-modal__close" @click="closeForgot" aria-label="Закрыть">×</button>
                                    <h3 id="forgot-title" class="forgot-modal__title">Восстановление пароля</h3>
                                    <div class="forgot-modal__body">
                                        <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                            <label class="base-ui-input-row__label__T7rC">Электронная почта</label>
                                            <div class="base-ui-input-row__input-container__8-6K">
                                                <input v-model="forgotEmail" class="base-ui-input-row__input__-AGe" type="email" autocomplete="email" placeholder="Почта">
                                            </div>
                                            <div v-if="forgotError" class="invalid-feedback login-inline-6">{{ forgotError }}</div>
                                        </div>
                                        <div class="login-inline-7">
                                            <button class="btn--primary style2 save-btn" @click.prevent="sendReset" :disabled="forgotProcessing">
                                                <span v-if="forgotProcessing">Отправка...</span>
                                                <span v-else>Сбросить текущий пароль</span>
                                            </button>
                                        </div>
                                        <div class="login-inline-8">
                                            <div v-if="forgotSuccess" class="error-message-block__7-j- form-entry-or-registry__error__94ie">
                                                <ul><li>{{ forgotSuccess }}</li></ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </teleport>
                        <!-- Code entry modal -->
                        <teleport to="body">
                            <div v-if="showCodeModal" class="forgot-modal__overlay">
                                <div class="forgot-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="code-title">
                                    <button class="forgot-modal__close" @click="showCodeModal = false; document.body.style.overflow = '';" aria-label="Закрыть">×</button>
                                    <h3 id="code-title" class="forgot-modal__title">Подтверждение почты</h3>
                                    <div class="forgot-modal__body">
                                        <p>Укажите проверочный код — он придёт на вашу почту.</p>
                                        <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                            <label class="base-ui-input-row__label__T7rC">Код подтверждения</label>
                                            <div class="base-ui-input-row__input-container__8-6K">
                                                <input v-model="codeValue" class="base-ui-input-row__input__-AGe" type="text" placeholder="Код из письма">
                                            </div>
                                            <div v-if="codeError" class="invalid-feedback login-inline-9">{{ codeError }}</div>
                                        </div>
                                        <div class="login-inline-10">
                                            <button class="btn--primary style2 save-btn" @click.prevent="verifyCode">Подтвердить</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </teleport>

                        <!-- New password modal -->
                        <teleport to="body">
                            <div v-if="showNewPasswordModal" class="forgot-modal__overlay">
                                <div class="forgot-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="newpass-title">
                                    <button class="forgot-modal__close" @click="showNewPasswordModal = false; document.body.style.overflow = '';" aria-label="Закрыть">×</button>
                                    <h3 id="newpass-title" class="forgot-modal__title">Новый пароль</h3>
                                    <div class="forgot-modal__body">
                                        <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5">
                                            <label class="base-ui-input-row__label__T7rC">Новый пароль</label>
                                            <div class="base-ui-input-row__input-container__8-6K">
                                                <input type="hidden" name="email" :value="forgotEmail" autocomplete="email" />
                                                <input v-model="newPassword" class="base-ui-input-row__input__-AGe" type="password" autocomplete="new-password" placeholder="Новый пароль">
                                            </div>
                                        </div>
                                        <div class="base-ui-input-row__1jwn base-ui-input-row_grey__jlm5 login-inline-11">
                                            <label class="base-ui-input-row__label__T7rC">Подтвердите пароль</label>
                                            <div class="base-ui-input-row__input-container__8-6K">
                                                <input v-model="newPasswordConfirm" class="base-ui-input-row__input__-AGe" type="password" placeholder="Повторите пароль">
                                            </div>
                                        </div>
                                        <div v-if="newPassError" class="invalid-feedback login-inline-12">{{ newPassError }}</div>
                                        <div class="login-inline-13">
                                            <button class="btn--primary style2 save-btn" @click.prevent="submitNewPassword">Сохранить</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </teleport>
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

