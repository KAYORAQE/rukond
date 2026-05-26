<script>
import PublicLayout from '../../Layouts/PublicLayout.vue';
import axios from 'axios';
import '/assets/css/style.css';
        import { getBreadcrumbImage } from '../../breadcrumbs';
        import { computed } from 'vue';
        import { usePage } from '@inertiajs/inertia-vue3';
        const page = usePage();

export default {
    name: 'About',
    components: { PublicLayout },
    data() {
        return {
            newsletterEmail: '',
            newsletterAgree: false
        };
    },
    computed: {
        breadcrumbImage() {
            try {
                const server = page.props?.value?.breadcrumbs ?? (window.page && window.page.props && window.page.props.breadcrumbs) ?? null;
                if (server && server['About']) return server['About'];
            } catch (e) {}
            return getBreadcrumbImage('About');
        }
    },
    methods: {
        async subscribeNewsletter() {
            if (!this.newsletterAgree) {
                alert('Пожалуйста, согласитесь на получение рассылки');
                return;
            }
            const email = (this.newsletterEmail || '').trim();
            if (!email) {
                alert('Пожалуйста, введите email');
                return;
            }
            try {
                await axios.post('/subscribe', { email });
                this.newsletterEmail = '';
                alert('Спасибо! Письмо отправлено.');
            } catch (err) {
                console.error('subscribeNewsletter failed', err);
                if (err.response && err.response.data && err.response.data.message) {
                    alert(err.response.data.message);
                    return;
                }
                alert('Ошибка сети при отправке');
            }
        },
        onSubscribeClick(event) {
            if (!this.newsletterAgree) {
                event && event.preventDefault && event.preventDefault();
                event && event.stopImmediatePropagation && event.stopImmediatePropagation();
                return false;
            }
            return true;
        }
    }
};
</script>
<template>
    <PublicLayout>
    <main class="overflow-hidden">
        <!--Start Breadcrumb Style2-->
        <section class="breadcrumb-area" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                        <div class="breadcrumb-content text-center wow fadeInUp animated">
                            <h2>О нас</h2>
                            <div class="breadcrumb-menu">
                                <ul>
                                    <li><Link href="/"><i class="flaticon-home pe-2"></i> Главная</Link></li>
                                    <li> <i class="flaticon-next-1"></i> </li>
                                    <li class="active">О нас</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!--End Breadcrumb Style2-->
        <!--Start About One-->
        <section class="about pt-120 pb-120">
            <div class="container">
                <div
                    class="row g-0 about__background align-items-center justify-content-lg-between justify-content-center">
                    <!--Start About One Img-->
                    <div class="col-lg-5 col-10 wow fadeInLeft animated ">
                        <div class="about__img">
                            <div class="img-box"><img src="assets/images/inner-pages/about-v1-img2.png" alt="" /></div>
                            <div class="about__img-inner"> <img src="assets/images/inner-pages/abouts.png"
                                    alt="" /> </div>
                        </div>
                    </div>
                    <!--End About One Img-->
                    <!--Start About One Content-->
                    <div class="col-lg-7 col-md-11 ">
                        <div class="about__content text-center">
                            <div class="shape1"><img src="assets/images/shape/about-v1-shape1.png" alt="" /></div>
                            <div class="shape2"><img src="assets/images/shape/about-v1-shape2.png" alt="" /></div>
                            <div class="title wow fadeInUp animated">
                                <h6>О компании</h6>
                                <h2>Продукты высочайшего качества</h2>
                            </div>
                            <div class="text wow fadeInUp animated">
                                <p>Русская Кондитери - это новая кондитерская мастерская, где каждый продукт создаётся под заказ. Мы только начинаем свой путь, поэтому уделяем максимум внимания качеству, вкусу и деталям. Для нас важно, чтобы каждый клиент остался доволен результатом. Мы не работаем на поток и не делаем «как у всех» - каждый заказ для нас особенный и создаётся с заботой и ответственностью.</p>
                            </div>
                        </div>
                    </div>
                    <!--End About One Content-->
                </div>
            </div>
        </section>
        <!--End About One-->
        <!--Start Mission One-->
        <section class="mission">
            <div class="shape1"><img src="assets/images/shape/mission-v1-shape1.png" alt="" /></div>
            <div class="shape2"><img src="assets/images/shape/mission-v1-shape2.png" alt="" /></div>
            <div class="auto-container container mission__background pt-120 pb-120">
                <div class="container">
                    <div class="row mt--30 align-items-center justify-content-center">
                        <!--Start Mission One Content-->
                        <div class="col-lg-6 col-md-10 mt-30">
                            <div class="mission__content text-lg-start text-center">
                                <h2 class=" wow fadeInUp animated">Наша миссия</h2>
                                <p class=" wow fadeInUp animated">Наша миссия - создавать вкусные и красивые продукты, которые становятся частью важных моментов в жизни людей. Мы хотим, чтобы заказ у нас был простым и приятным, а результат радовал не только внешним видом, но и вкусом. Мы стремимся к честному подходу, свежим ингредиентам и доверию клиентов, которое для нас важнее громкого имени. </p>
                                <div class="btn-box wow fadeInUp animated"> <a href="/products"
                                    class="btn--secondary style2">К ПОКУПКАМ</a> </div>
                            </div>
                        </div>
                        <!--End Mission One Content-->
                        <!--Start Mission One Img-->
                        <div class="col-lg-6 mt-30">
                            <div class="mission__thumb wow fadeInRight animated"> <img
                                    src="assets/images/inner-pages/abouts2.png" alt="" />
                                <div class="content-box">
                                    <div class="icon"> <i class="flaticon-quote"></i> </div>
                                    <h3>Настоящая ценность рождается там, где внимание к деталям важнее скорости.</h3>
                                    <div class="author-box">
                                        <h5>Елена Реброва <span> Основатель компании. </span> </h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!--End Mission One Img-->
                    </div>
                </div>
            </div>
        </section>
        <!--End Mission One-->
        <!-- newsLetter-one style-two Start -->
        <section class="newsLetter-one border-0 style-two pt-60 pb-60 overflow-hidden">
            <div class="container">
                <div class="row">
                    <div class="col-lg-4 col-md-6">
                        <div class="newsLetter-one__content-box d-flex align-items-center justify-content-md-start justify-content-center wow fadeInUp animated"
                            data-wow-delay="0.1s">
                                        <div class="thumb"> <img src="assets/images/home-two/envalop.png" alt="" class="envelope-60"> </div>
                            <h3 class="t36"> <span>Подпишись на </span>Рассылку </h3>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="newsLetter-one__content-box d-flex align-items-center justify-content-md-start justify-content-center wow fadeInUp animated "
                            data-wow-delay="0.2s">
                                <div class="w-100">
                                <h6 class="text-md-start text-center">Подпишитесь на рассылку и получайте еженедельные скидки на заказы! </h6>
                                
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="newsLetter-one__content-box three d-flex align-items-center justify-content-md-start justify-content-center wow fadeInUp animated"
                            data-wow-delay="0.3s">
                            <form @submit.prevent="subscribeNewsletter" class="form">
                                <div class="newsLetter-one__subscribe-box"> <input type="email"
                                        placeholder="Ваш email" name="email" v-model="newsletterEmail" required>
                                    <button type="submit"
                                        class="subscrib-btn"
                                        :class="{ disabled: !newsletterAgree }"
                                        :disabled="!newsletterAgree"
                                        :aria-disabled="!newsletterAgree"
                                        @click="onSubscribeClick"
                                    > Подписаться </button> </div>
                                    <div class="form-group d-flex align-items-center justify-content-md-start justify-content-center mt-2">
                                    <input type="checkbox" id="newsletterAgree" v-model="newsletterAgree" />
                                    <label for="newsletterAgree" class="ms-2">Я согласен получать рассылку</label>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- newsLetter-one style-two End -->
    </main>
    </PublicLayout>
</template>

<style scoped>

</style>
