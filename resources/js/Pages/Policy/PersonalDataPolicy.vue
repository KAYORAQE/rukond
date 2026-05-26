<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
import '/assets/css/style.css';
import { getBreadcrumbImage } from '../../breadcrumbs';
import { computed } from 'vue';
import { usePage } from '@inertiajs/inertia-vue3';
const page = usePage();
const breadcrumbImage = computed(() => {
    try {
        const server = page.props?.value?.breadcrumbs ?? (window.page && window.page.props && window.page.props.breadcrumbs) ?? null;
        if (server && server['Policy/PersonalDataPolicy']) return server['Policy/PersonalDataPolicy'];
    } catch (e) {}
    return getBreadcrumbImage('Policy/PersonalDataPolicy');
});
</script>
<template>
    <PublicLayout>
        <main class="overflow-hidden">
            <!--Start Breadcrumb Style2-->
            <section class="breadcrumb-area" data-breadcrumb-key="Policy/PersonalDataPolicy" :style="{ backgroundImage: `url('${breadcrumbImage}')` }">
                <div class="container">
                    <div class="row">
                        <div class="col-xl-12">
                            <div class="breadcrumb-content text-center wow fadeInUp animated">
                                <h2>Политика обработки персональных данных</h2>
                                <div class="breadcrumb-menu">
                                    <ul>
                                        <li><a href="/"> <i class="flaticon-home pe-2"></i> Главная</a></li>
                                        <li> <i class="flaticon-next-1"></i> </li>
                                        <li class="active">Политика обработки персональных данных</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <!--End Breadcrumb Style2-->

            <!-- Privacy Policy Content -->
            <section class="privacy-policy pt-120 pb-120">
                <div class="container">
                    <div class="row justify-content-center">
                        <div class="col-lg-10">
                            <div class="content">
                                <h3>Политика обработки персональных данных</h3>
                                <p>Мы уважаем вашу конфиденциальность и обязуемся защищать ваши персональные данные. Настоящая политика описывает, какие данные мы собираем, как они используются и какие права вы имеете.</p>

                                <h4>Сбор информации</h4>
                                <p>Мы можем собирать информацию, которую вы предоставляете при оформлении заказа, регистрации или при подписке на рассылку: имя, адрес электронной почты, телефон и адрес доставки.</p>

                                <h4>Использование информации</h4>
                                <p>Собранные данные используются для обработки заказов, связи с вами, улучшения качества сервиса и предоставления персонализированных предложений.</p>

                                <h4>Безопасность</h4>
                                <p>Мы принимаем разумные меры для защиты ваших данных, однако ни одна передача данных не может быть гарантированно защищена на 100%.</p>

                                <h4>Контакты</h4>
                                <p>Если у вас есть вопросы по политике конфиденциальности, свяжитесь с нами через страницу контактов или по электронной почте, указанной на сайте.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    </PublicLayout>
</template>
<style scoped>

</style>
