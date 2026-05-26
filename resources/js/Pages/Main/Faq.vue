<script setup>
import { onMounted, onBeforeUnmount, computed, ref } from 'vue';
import { Inertia } from '@inertiajs/inertia';
import axios from 'axios';
import { usePage, Link } from '@inertiajs/inertia-vue3';
import { getBreadcrumbImage } from '../../breadcrumbs';
import PublicLayout from '../../Layouts/PublicLayout.vue';
import '/assets/css/style.css';

// Простая реализация поведения аккордеона, совместимая с markup'ом Bootstrap
// (data-bs-toggle, data-bs-target, data-bs-parent). Это позволяет работать
// без подключения полноценного Bootstrap JS в клиентский бандл.
function faqClickHandler(e) {
    const btn = e.target.closest && e.target.closest('.accordion-button');
    if (!btn) return;

    const targetSelector = btn.getAttribute('data-bs-target') || btn.dataset.bsTarget;
    if (!targetSelector) return;

    const target = document.querySelector(targetSelector);
    if (!target) return;

    const parentSelector = target.getAttribute('data-bs-parent');

    const isShown = target.classList.contains('show');

    // helper: smoothly open
    const openCollapse = (el, button) => {
        if (el.dataset.collapsing === '1') return;
        el.dataset.collapsing = '1';
        el.style.display = 'block';
        const height = el.scrollHeight;
        el.style.height = '0px';
        // force reflow
        void el.offsetHeight;
        el.style.transition = 'height 300ms ease';
        el.style.height = height + 'px';
        el.classList.add('show');
        if (button) {
            button.classList.remove('collapsed');
            button.setAttribute('aria-expanded', 'true');
        }
        const cleanup = () => {
            el.style.height = '';
            el.style.transition = '';
            delete el.dataset.collapsing;
            el.removeEventListener('transitionend', cleanup);
        };
        el.addEventListener('transitionend', cleanup);
    };

    // helper: smoothly close
    const closeCollapse = (el, button) => {
        if (el.dataset.collapsing === '1') return;
        el.dataset.collapsing = '1';
        const height = el.scrollHeight;
        el.style.height = height + 'px';
        // force reflow
        void el.offsetHeight;
        el.style.transition = 'height 300ms ease';
        el.style.height = '0px';
        const onEnd = () => {
            el.classList.remove('show');
            el.style.display = '';
            el.style.height = '';
            el.style.transition = '';
            delete el.dataset.collapsing;
            el.removeEventListener('transitionend', onEnd);
        };
        el.addEventListener('transitionend', onEnd);
        if (button) {
            button.classList.add('collapsed');
            button.setAttribute('aria-expanded', 'false');
        }
    };

    // Если задан data-bs-parent, закрываем другие открытые в этой группе с анимацией
    if (parentSelector) {
        try {
            const parent = document.querySelector(parentSelector);
            if (parent) {
                parent.querySelectorAll('.accordion-collapse.show').forEach((el) => {
                    if (el !== target) {
                        const headerId = el.getAttribute('aria-labelledby');
                        let otherBtn = null;
                        if (headerId) {
                            const header = document.getElementById(headerId);
                            if (header) otherBtn = header.querySelector('.accordion-button');
                        }
                        closeCollapse(el, otherBtn);
                    }
                });
            }
        } catch (err) {
            // ignore
        }
    }

    // Переключаем состояние целевого элемента с анимацией
    if (isShown) {
        const headerId = target.getAttribute('aria-labelledby');
        const header = headerId ? document.getElementById(headerId) : null;
        const relatedBtn = header ? header.querySelector('.accordion-button') : btn;
        closeCollapse(target, relatedBtn);
    } else {
        openCollapse(target, btn);
    }
}

onMounted(() => {
    document.addEventListener('click', faqClickHandler);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', faqClickHandler);
});

const page = usePage();
// Normalize various stored image values into a URL usable in <img src>
function normalizeImagePath(raw) {
    if (!raw) return null;
    if (typeof raw !== 'string') return null;
    const trimmed = raw.trim();
    if (trimmed === '') return null;
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
    if (trimmed.startsWith('/')) return trimmed;
    if (trimmed.startsWith('storage/')) return '/' + trimmed.replace(/^\/+/, '');
    if (trimmed.startsWith('products/') || trimmed.startsWith('images/') || trimmed.startsWith('uploads/')) return '/' + trimmed.replace(/^\/+/, '');
    if (!trimmed.includes('/')) return '/storage/images/' + trimmed;
    return '/' + trimmed.replace(/^\/+/, '');
}

const products = computed(() => {
    try {
        return page.props?.value?.products ?? page.props?.products ?? [];
    } catch (e) {
        return [];
    }
});
const breadcrumbImage = computed(() => {
    try {
        const server = page.props?.value?.breadcrumbs ?? (typeof window !== 'undefined' && window.page && window.page.props && window.page.props.breadcrumbs) ?? null;
        const raw = (server && server['Main/Faq']) ? server['Main/Faq'] : getBreadcrumbImage('Main/Faq');
        return normalizeImagePath(raw) || raw || '';
    } catch (e) {
        return getBreadcrumbImage('Main/Faq');
    }
});

// Phone input for the contact card — same behavior as in Profile page
const phone = ref('');
// error message for phone input
const phoneError = ref('');
// Agreement checkbox state for contact card
const agree = ref(false);
// Flag controlling whether agreement is required (shows checkbox). Default true.
const agreeRequired = ref(true);

const canSubmit = computed(() => {
    return !agreeRequired.value || agree.value;
});

// validate phone: full format +7 XXX XXX-XX-XX (spaces and dashes as shown)
const phoneValid = computed(() => {
    try {
        const v = String(phone.value || '').trim();
        if (!v) return false;
        const re = /^\+7\s\d{3}\s\d{3}-\d{2}-\d{2}$/;
        return re.test(v);
    } catch (e) {
        return false;
    }
});

const canSend = computed(() => {
    return canSubmit.value && phoneValid.value;
});

function onSubmitClick() {
    // agreement + phone validity check
    phoneError.value = '';
    if (!canSubmit.value) return;
    if (!phoneValid.value) {
        phoneError.value = 'Введите корректный номер в формате +7 XXX XXX-XX-XX';
        return;
    }
    // Отправляем данные на бекенд, затем очищаем форму и показываем уведомление по результату.
    const payload = {
        question: question.value,
        phone: phone.value,
    };
    axios.post('/faq/question', payload).then(() => {
        question.value = '';
        phone.value = '';
        agree.value = false;
        phoneError.value = '';
        try { window.dispatchEvent(new CustomEvent('universal-notification', { detail: { type: 'success', message: 'Ваш вопрос отправлен — ответим в ближайшее время', image: '/assets/images/shop/add.png' } })); } catch (e) {}
    }).catch(() => {
        try { window.dispatchEvent(new CustomEvent('universal-notification', { detail: { type: 'error', message: 'Не удалось отправить вопрос. Попробуйте позже.', image: '/assets/images/error/ban.png' } })); } catch (e) {}
    });
}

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
    if (digits.startsWith('8') || digits.startsWith('7')) digits = digits.slice(1);
    digits = digits.slice(0, 10);
    phone.value = formatPhoneFromDigits(digits);
    if (phoneValid.value) phoneError.value = '';
}

function onPhonePaste(e) {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text') || '';
    let digits = String(text).replace(/\D/g, '');
    if (digits.startsWith('8') || digits.startsWith('7')) digits = digits.slice(1);
    digits = digits.slice(0, 10);
    phone.value = formatPhoneFromDigits(digits);
    if (phoneValid.value) phoneError.value = '';
}

function onPhoneKeydown(e) {
    const allowed = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab'];
    if (allowed.includes(e.key) || e.ctrlKey || e.metaKey) return;
    if (!/\d/.test(e.key)) {
        e.preventDefault();
    }
}

// Question textarea: small textarea, limit and counter
const question = ref('');
const QUESTION_MAX = 300;
const questionLength = computed(() => String(question.value || '').length);

function onQuestionInput(e) {
    const raw = String(e.target.value || '');
    if (raw.length > QUESTION_MAX) {
        question.value = raw.slice(0, QUESTION_MAX);
    } else {
        question.value = raw;
    }
}

</script>

<template>
  <PublicLayout>
        <main class="overflow-hidden ">
        <!--Start Breadcrumb Style2-->
        <section class="breadcrumb-area" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                        <div class="breadcrumb-content text-center wow fadeInUp animated">
                            <h2>Часто задаваемые вопросы</h2>
                            <div class="breadcrumb-menu">
                                <ul>
                                    <li><Link href="/"><i class="flaticon-home pe-2"></i> Главная</Link></li>
                                    <li> <i class="flaticon-next-1"></i> </li>
                                    <li class="active">Часто задаваемые вопросы</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!--End Breadcrumb Style2-->
        <!-- faq-box start -->
        <div class="faq-box pt-120 pb-120 ">
            <div class="container">
                <div class="row g-0 mt--30 justify-content-lg-between justify-content-center">
                    <div class="col-lg-7">
                        <div class="accordion mt-30 " id="accordionExample">
                            <div class="accordion-item m-0 wow fadeInUp animated">
                                <h2 class="accordion-header" id="headingTwo"> <button class="accordion-button"
                                        type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo"
                                        aria-expanded="true" aria-controls="collapseTwo"> Как отследить заказ?
                                    </button> </h2>
                                <div id="collapseTwo" class="accordion-collapse collapse show"
                                    aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                    <div class="accordion-body">
                                        <p> Проверьте раздел Мои заказы в профиле — там показываются статусы и трек‑номер; 
                                            также мы отправляем уведомление на e‑mail. Если данных нет — напишите в поддержку, 
                                            укажите номер заказа и e‑mail. </p>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item wow fadeInUp animated">
                                <h2 class="accordion-header" id="headingThree"> <button
                                        class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseThree" aria-expanded="false"
                                        aria-controls="collapseThree"> Сколько идёт и сколько стоит доставка? </button> </h2>
                                <div id="collapseThree" class="accordion-collapse collapse"
                                    aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                    <div class="accordion-body">
                                        <p> Срок и стоимость рассчитываются на странице оформления заказа в зависимости от
                                             адреса и способа доставки; обычно — от 1–2 рабочих дней по городу до нескольких
                                              дней для регионов/международных отправок. Точную цену увидите перед подтверждением заказа. </p>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item wow fadeInUp animated">
                                <h2 class="accordion-header" id="headingFour"> <button
                                        class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseFour" aria-expanded="false"
                                        aria-controls="collapseFour"> Как вернуть или обменять товар? </button>
                                </h2>
                                <div id="collapseFour" class="accordion-collapse collapse" aria-labelledby="headingFour"
                                    data-bs-parent="#accordionExample">
                                    <div class="accordion-body">
                                        <p> Свяжитесь со службой поддержки в течение заявленного срока возврата (обычно 14 дней),
                                             укажите номер заказа и причину. Отправьте товар в оригинальной упаковке; возврат
                                              средств производится после проверки состояния товара на складе. </p>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item wow fadeInUp animated">
                                <h2 class="accordion-header" id="headingseven"> <button
                                        class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseseven" aria-expanded="false"
                                        aria-controls="collapseseven"> Какие способы оплаты поддерживаются? </button> </h2>
                                <div id="collapseseven" class="accordion-collapse collapse"
                                    aria-labelledby="headingseven" data-bs-parent="#accordionExample">
                                    <div class="accordion-body">
                                        <p> Оплата картой онлайн и (если доступно) оплата при получении/через платёжные системы
                                             — выбирайте метод на шаге оплаты. При проблемах с транзакцией напишите в поддержку
                                              с ID заказа и скриншотом ошибки. </p>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item wow fadeInUp animated">
                                <h2 class="accordion-header" id="headingeight"> <button
                                        class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseeight" aria-expanded="false"
                                        aria-controls="collapseeight"> Как сохранить товары в «Избранное» и перенести их в корзину? </button>
                                </h2>
                                <div id="collapseeight" class="accordion-collapse collapse"
                                    aria-labelledby="headingeight" data-bs-parent="#accordionExample">
                                    <div class="accordion-body">
                                        <p> Нажмите иконку «сердце» на карточке товара — он попадёт в ра
                                            здел Избранное; оттуда можно добавить нужные позиции в корзину и оформить покупку. </p>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item wow fadeInUp animated">
                                <h2 class="accordion-header" id="headingnine"> <button
                                        class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapsenine" aria-expanded="false"
                                        aria-controls="collapsenine"> Как изменить e‑mail, пароль или данные профиля? </button> </h2>
                                <div id="collapsenine" class="accordion-collapse collapse" aria-labelledby="headingnine"
                                    data-bs-parent="#accordionExample">
                                    <div class="accordion-body">
                                        <p> Откройте Профиль → Настройки (раздел «Аккаунт»). Для смены e‑mail мы обычно 
                                            отправляем ссылку подтверждения на новый адрес; смена пароля доступна в 
                                            профиле или через «Забыли пароль?» — потребуется ввести текущий пароль 
                                            или подтвердить через почту. </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-4">
                        <!-- Contact Card (замена сайдбара) -->
                        <div class="contact-card mt-30 wow fadeInUp animated">
                            <div class="contact-card-inner faq-contact-card-inner">
                                <h4 class="faq-contact-title">Задайте вопрос — ответим в ближайшее время</h4>
                                <label class="base-ui-input-row__label__T7rC">Ваш вопрос</label>
                                <textarea v-model="question" @input="onQuestionInput" maxlength="300"
                                    class="base-ui-input-row__input__-AGe faq-question-textarea"
                                    placeholder="Сроки доставки, оплата, состав…"
                                    rows="4"></textarea>
                                
                                <label class="base-ui-input-row__label__T7rC">Телефон</label>
                                <input v-model="phone" aria-label="Телефон" class="base-ui-input-row__input__-AGe faq-phone-input" id="faq-phone" type="text"
                                    placeholder="+7 ___ ___-__-__"
                                    @input="onPhoneInput"
                                    @paste="onPhonePaste"
                                    @keydown="onPhoneKeydown"
                                    />
                                <div v-if="phoneError" class="input-error text-danger faq-inline-1">{{ phoneError }}</div>
                                <div v-if="agreeRequired" class="agree-box">
                                    <div class="form-check p-0 m-0">
                                        <input type="checkbox" id="agree-sidebar" v-model="agree">
                                        <label class="p-0" for="agree-sidebar"> Я согласен на обработку <a href="/personal-data-policy" target="_blank" rel="noopener noreferrer">персональных данных</a></label>
                                    </div>
                                </div>
                                <button type="button" class="btn--primary style2 save-btn" :class="{ 'disabled-btn': !canSend }" :aria-disabled="!canSend" @click.prevent="onSubmitClick">Получить ответ</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div> <!-- faq-box End -->
        <!--Start Contact Page Info-->
        <section class="contact-page-info mb-120">
            <div class="container">
                <div class="row mt--30">
                    <div class="col-xl-4 col-lg-6 wow fadeInUp animated">
                        <div class="contact-page-info__single mt-30">
                            <div class="thumb"> <img src="assets/images/inner-pages/location.png" alt=""> </div>
                            <div class="contact-box">
                                <h4>Адрес</h4>
                                <p class="text1">Изготовлено</p>
                                <p class="text2">в Алтайском крае</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-xl-4 col-lg-6 wow fadeInUp animated">
                        <div class="contact-page-info__single mt-30">
                            <div class="thumb"> <img src="assets/images/inner-pages/contact.png" alt=""> </div>
                            <div class="contact-box">
                                <h4>Связь</h4>
                                <ul>
                                    <li>
                                        <p>Мобильный: <a href="tel:123456789">+ 7 901 645-00-64</a></p>
                                    </li>
                                    <li>
                                        <p>Горячая линия: <a href="tel:123456789">+ 7 901 645-00-64</a></p>
                                    </li>
                                    <li>
                                        <p>E-mail: <a href="mailto:yourmail@email.com">boost87997@gmail.com</a></p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="col-xl-4 col-lg-6 wow fadeInUp animated">
                        <div class="contact-page-info__single mt-30 ">
                            <div class="thumb"> <img src="assets/images/inner-pages/clockt.png" alt=""> </div>
                            <div class="contact-box">
                                <h4>Часы работы</h4>
                                <p class="text1">Пн–Сб 9:00–19:00</p>
                                <p class="text2">Воскресенье - закрыто</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
  </PublicLayout>
</template>

<style>

</style>
