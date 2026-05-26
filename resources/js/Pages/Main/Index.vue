<template>
    <div>  
            <main class="overflow-hidden">

        <!-- newsLetter_popup removed -->


        <!-- Start Main Slider -->
        <section class="banner-style-3 overflow-hidden">
            <!-- Banner Carousel -->
            <div class="banner-slide3 slick" data-slick='{"dots": true, "infinite": true, "speed": 600, "slidesToShow": 1, 
                "slidesToScroll": 1, "arrows": false, "autoplay": true, "autoplaySpeed": 3000,
                 "fade": false, "pauseOnHover": false}'>

                <template v-if="banners && banners.length">
                    <div class="slide" v-for="banner in banners" :key="banner.id">
                        <div class="contant-box position-relative">
                            <img class="bg-img index-inline-1" :src="banner.image || 'assets/images/home-three/home-3-bg.jpg'" alt="image">
                            <div class="content-holder p-0 absolute-content">
                                <div class="container  w-100 h-100">
                                    <div class="row align-items-center justify-content-start w-100 h-100">
                                        <div class="col-xl-6 col-md-9">
                                            <div class="content-common home3c slideup position-relative">
                                                <h6 class="new wow animated fadeInUp">{{ banner.subtitle || 'Технические работы' }}</h6>
                                                <h1 class="wow animated fadeInUp" data-wow-delay="0.4s">{{ banner.title || 'Скоро здесь\nчто-то будет...' }}</h1>
                                                <p class="text wow animated fadeInUp">{{ banner.description || 'Внимание! На сайте ведутся технические работы, просьба ожидать.' }}</p>
                                                <a :href="banner.link || '/'" class="btn--primary button style2 wow animated fadeInUp">{{ banner.button_text || 'Главная' }}</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>

                <template v-else>
                    <!-- fallback static slides when no banners in DB -->
                    <div class="slide">
                        <div class="contant-box position-relative">
                            <img class="bg-img index-inline-2" src="assets/images/home-three/home-3-bg.jpg" alt="image">
                            <div class="content-holder p-0 absolute-content">
                                <div class="container  w-100 h-100">
                                    <div class="row align-items-center justify-content-start w-100 h-100">
                                        <div class="col-xl-6 col-md-9">
                                            <div class="content-common home3c slideup position-relative">
                                                <h6 class="new wow animated fadeInUp">Технические работы</h6>
                                                <h1 class="wow animated fadeInUp" data-wow-delay="0.4s">Скоро здесь <br> что-то будет...</h1>
                                                <p class="text wow animated fadeInUp">Внимание! На сайте ведутся технические работы, просьба ожидать.</p>
                                                <a href="/" class="btn--primary button style2 wow animated fadeInUp">Главная</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </section>
        <!-- End Main Slider -->

                <!-- 1 слайдер товаров -->
        <section class="categories-tab pt-60 pb-60 wow fadeInUp">
            <div class="container auto-container">
                <div class="row">
                    <div class="col-12">
                        <ul class="nav three nav-pills justify-content-center" id="pills-tab-two" role="tablist">
                                <li class="nav-item" role="presentation">
                                 <button class="nav-link active"
                                    id="pills-best-sellers-tab" data-bs-toggle="pill"
                                    data-bs-target="#pills-best-sellers" type="button" role="tab"
                                    aria-controls="pills-best-sellers" aria-selected="true"> Новые поступления </button>
                                </li>
                        </ul>
                    </div>
                </div>
                <div class="row">
                    <div class="tab-content" id="pills-tabContent-two">
                        <div class="tab-pane fade show active" id="pills-best-sellers" role="tabpanel"
                            aria-labelledby="pills-best-sellers-tab">
                            <div class="catagory-slider-three">
                                <div class="products-three__inner">
                                    <template v-for="p in newArrivals" :key="p.id">
                                        <div class="products-three-single w-100 no-hover-swap">
                                            <div class="products-three-single-img">
                                                <a :href="`/products/${p.id}`" class="d-block">
                                                    <img :src="p.image || 'assets/images/home-three/products-1.jpg'" class="first-img index-inline-3" :alt="p.title || ''" />
                                                </a>
                                                <div class="products-grid-one__badge-box">
                                                    <span v-if="getBadge(p)" :class="getBadgeClass(getBadge(p))">{{ getBadge(p).label }}</span>
                                                </div>
                                                <a href="#" class="addcart btn--primary style2" :data-id="p.id" :data-stock="p.stock ?? p.count ?? p.quantity ?? p.available ?? p.in_stock ?? p.inventory ?? p.stock_level ?? p.quantity_available ?? p.available_qty ?? null"> Добавить в корзину </a>
                                                <div class="products-grid__usefull-links">
                                                    <ul>
                                                        <li>
                                                            <a :href="`/wishlist`"
                                                               :data-id="p.id"
                                                               :data-title="p.title"
                                                               :data-price="p.price"
                                                               :data-image="p.image || p.image_url || ''"
                                                               :data-stock="p.stock ?? p.count ?? p.quantity ?? p.available ?? p.in_stock ?? p.inventory ?? p.stock_level ?? p.quantity_available ?? p.available_qty ?? null">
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
                                    </template>
                                </div>
                            </div>
                        </div>
                        <div class="loder">
                            <div id="overlay" class="index-inline-4">
                                <div class="spinner"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- Categories tab End -->

        <!-- catagory4 Start -->
        <div class="catagory4 pt-60 pb-60">
            <div class="container">
                <div class="row mt--30">
                    <template v-if="homeCategories && homeCategories.length">
                        <div class="col-lg-6 h-100 mt-30" v-if="homeCategories[0]">
                            <a :href="homeCategories[0].link || '/login'" class="catagory-single one home3cat">
                                <img :src="homeCategories[0].image || 'assets/images/home-three/cat-1.png'" alt="#" class="background-img bg-img imgone">
                                <div class="content">
                                    <div class="row w-100 h-100 align-items-center">
                                        <div class="col-xl-7 col-md-9">
                                            <h5 class="wow animated fadeInUp" data-wow-delay="0.2s">{{ homeCategories[0].subtitle || '' }}</h5>
                                            <h3 class="wow animated fadeInUp" data-wow-delay="0.3s">{{ homeCategories[0].title || '' }}</h3>
                                            <span class=" link wow animated fadeInUp" data-wow-delay="0.4s">{{ homeCategories[0].description || 'explore now' }}</span>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div class="col-lg-6" v-if="homeCategories.length > 1">
                            <div class="row">
                                <div class="co-12 mt-30 " v-if="homeCategories[1]">
                                    <a :href="homeCategories[1].link || '/login'" class="catagory-single home3cat">
                                        <img :src="homeCategories[1].image || 'assets/images/home-three/catbg-3.png'" alt="" class="background-img bg-img">

                                        
                                        <div class="content">
                                            <div class="row w-100 h-100 align-items-center">
                                                <div class="col-12">
                                                    <h5 class=" wow animated red fadeInUp" data-wow-delay="0.2s">{{ homeCategories[1].subtitle || '' }}</h5>
                                                    <h3 class=" wow animated fadeInUp" data-wow-delay="0.3s">{{ homeCategories[1].title || '' }}</h3>
                                                    <span class="link wow animated fadeInUp" data-wow-delay="0.4s">{{ homeCategories[1].description || 'explore now' }}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                                <div class="col-12 mt-30" v-if="homeCategories[2]">
                                    <a :href="homeCategories[2].link || '/login'" class="catagory-single home3cat">
                                        <img :src="homeCategories[2].image || 'assets/images/home-three/catbg-2.png'" alt="" class="background-img bg-img">
                                        <div class="content">
                                            <div class="row w-100 h-100 align-items-center">
                                                <div class="col-xxl-6 col-lg-9">
                                                    <h5 class=" wow animated fadeInUp" data-wow-delay="0.2s">{{ homeCategories[2].subtitle || '' }}</h5>
                                                    <h3 class=" wow animated fadeInUp" data-wow-delay="0.3s">{{ homeCategories[2].title || '' }}</h3>
                                                    <span class="link wow animated fadeInUp" data-wow-delay="0.4s">{{ homeCategories[2].description || 'explore now' }}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <!-- fallback static content when no categories -->
                        <div class="col-lg-6 h-100 mt-30">
                            <a href="/login" class="catagory-single one home3cat">
                                <img src="assets/images/home-three/cat-1.png" alt="#" class="background-img bg-img imgone">
                                <div class="content">
                                    <div class="row w-100 h-100 align-items-center">
                                        <div class="col-xl-7 col-md-9">
                                            <h5 class="wow animated fadeInUp" data-wow-delay="0.2s"> Категория</h5>
                                            <h3 class="wow animated fadeInUp" data-wow-delay="0.3s"> Описание</h3>
                                            <span class=" link wow animated fadeInUp" data-wow-delay="0.4s"> Подробнее</span>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div class="col-lg-6">
                            <div class="row">
                                <div class="co-12 mt-30 ">
                                    <a href="/login" class="catagory-single home3cat">
                                        <img src="assets/images/home-three/catbg-3.png" alt="" class="background-img bg-img">
                                        <div class="content">
                                            <div class="row w-100 h-100 align-items-center">
                                                <div class="col-12">
                                                    <h5 class=" wow animated red fadeInUp" data-wow-delay="0.2s"> Категория</h5>
                                                    <h3 class=" wow animated fadeInUp" data-wow-delay="0.3s"> Описание</h3>
                                                    <span class="link wow animated fadeInUp" data-wow-delay="0.4s"> Подробнее</span>
                                                </div>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                                <div class="col-12 mt-30">
                                    <a href="/login" class="catagory-single home3cat">
                                        <img src="assets/images/home-three/catbg-2.png" alt="" class="background-img bg-img">
                                        <div class="content">
                                            <div class="row w-100 h-100 align-items-center">
                                                <div class="col-xxl-6 col-lg-9">
                                                    <h5 class=" wow animated fadeInUp" data-wow-delay="0.2s"> Категория</h5>
                                                    <h3 class=" wow animated fadeInUp" data-wow-delay="0.3s"> Описание</h3>
                                                    <span class="link wow animated fadeInUp" data-wow-delay="0.4s"> Подробнее</span>
                                                </div>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </div>
        <!-- catagory4 End -->

        <!-- core-features Start -->
        <section class="core-features pt-120 mb-60 overflow-hidden">
            <div class="container auto-container">
                <div class="row mt--30">
                    <div class="col-xxl-3 col-md-6 mt-30 wow fadeInUp animated " data-wow-delay="0.2s">
                        <div class="core-features__box d-flex ms-0"> <span class="one"></span> <span class="two"></span>
                            <div class="icon"> <img src="assets/images/icon/f-icon-1.png" alt=""> </div>
                            <div class="core-features__box-content"> <a href="/login" class="d-block">
                                    <h4> Безопасная оплата </h4>
                                </a>
                                <p>Мы используем защищённые платёжные системы, поэтому ваши данные всегда в безопасности.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-xxl-3 col-md-6 mt-30 wow fadeInUp animated " data-wow-delay="0.3s">
                        <div class="core-features__box d-flex "> <span class="one"></span> <span class="two"></span>
                            <div class="icon"> <img src="assets/images/icon/f-icon-2.png" alt=""> </div>
                            <div class="core-features__box-content"> <a href="/login" class="d-block">
                                    <h4> 24/7 быстрая доставка </h4>
                                </a>
                                <p>Доставляем заказы в любое время суток - быстро, аккуратно и точно к вашему празднику.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-xxl-3 col-md-6 mt-30 wow fadeInUp animated " data-wow-delay="0.4s">
                        <div class="core-features__box d-flex "> <span class="one"></span> <span class="two"></span>
                            <div class="icon"> <img src="assets/images/icon/f-icon-3.png" alt=""> </div>
                            <div class="core-features__box-content"> <a href="/login" class="d-block">
                                    <h4> Возврат средств </h4>
                                </a>
                                <p>Если с заказом возникнет проблема, мы быстро оформим возврат или компенсируем стоимость.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-xxl-3 col-md-6 mt-30 wow fadeInUp animated " data-wow-delay="0.5s">
                        <div class="core-features__box d-flex me-0"> <span class="one"></span> <span class="two"></span>
                            <div class="icon"> <img src="assets/images/icon/f-icon-4.png" alt=""> </div>
                            <div class="core-features__box-content"> <a href="/login" class="d-block">
                                    <h4> Быстрая поддержка </h4>
                                </a>
                                <p>Мы всегда на связи и готовы помочь с выбором, оформлением заказа или любым вопросом.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>


        <!-- review-one Start -->
        <section class="review-one pt-60 pb-60">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-12">
                        <div class="review-one__section-head text-center wow fadeInUp animated">
                            <div class="title">
                                <h2>Что говорят клиенты</h2>
                            </div>
                            <p>Наши отзывы</p>
                        </div>
                    </div>
                    <div class="col-12 wow fadeInUp animated">
                        <div class="reviewOneSlider owl-carousel">
                            <template v-if="testimonials && testimonials.length">
                                <div class="review-one__single-review" v-for="t in testimonials" :key="t.id">
                                    <div class="review-one__single-content">
                                        <div class="review-one__aurthor">
                                            <div class="thumb">
                                                <img :src="t.avatar || 'assets/images/testimonial/testimonial-v1-1.png'" alt="" />
                                            </div>
                                            <span class="quate"> <i class="flaticon-right-quotes-symbol"></i> </span>
                                        </div>
                                        <div class="review-one__review-text">
                                            <p>{{ t.text || '—' }}</p>
                                            <h4><a href="#0">{{ t.author || 'Anonymous' }}</a></h4>
                                            <span>{{ t.city || '' }}</span>
                                        </div>
                                    </div>
                                </div>
                            </template>
                            <template v-else>
                                <div class="review-one__single-review">
                                    <div class="review-one__single-content">
                                        <div class="review-one__aurthor">
                                            <div class="thumb"> <img src="assets/images/testimonial/testimonial-v1-1.png" alt=""> </div> <span class="quate"> <i class="flaticon-right-quotes-symbol"></i> </span>
                                        </div>
                                        <div class="review-one__review-text">
                                            <p> “Отзыв клиента” </p>
                                            <h4> <a href="#0">Имя Фамилия </a> </h4> <span> Город</span>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- newsLetter-one Start -->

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
    </div>
</template>
<script>


import PublicLayout from '../../Layouts/PublicLayout.vue';
import axios from 'axios';
import $ from 'jquery';
import 'slick-carousel';
import { useCartStore } from '../../stores/cart';

export default {
    name: "Index",
    props: ['banners', 'homeCategories', 'testimonials', 'products'],
    layout: PublicLayout,
    mounted() {
        // If server passed `products` prop, populate local products list from it
        if (this.products && Array.isArray(this.products) && this.products.length) {
            this.populateProductsFromProps();
        }
        // Prepare the list of new arrivals before sliders initialize
        if (typeof this.prepareNewArrivals === 'function') this.prepareNewArrivals();
        // Initialize slider specifically for new arrivals container (ensure horizontal carousel)
        this.$nextTick(() => {
            try {
                const $inner = $('.catagory-slider-three .products-three__inner');
                if ($inner.length && typeof $inner.slick === 'function') {
                    // Delay initialization slightly to allow layout/styles to settle
                    setTimeout(() => {
                        try {
                                if (!$inner.hasClass('slick-initialized')) {
                                $inner.slick({
                                    slidesToShow: 5,
                                    slidesToScroll: 1,
                                    arrows: true,
                                    dots: false,
                                    prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
                                    nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
                                    responsive: [
                                        { breakpoint: 1600, settings: { slidesToShow: 5 } },
                                        { breakpoint: 1200, settings: { slidesToShow: 4 } },
                                        { breakpoint: 992, settings: { slidesToShow: 3 } },
                                        { breakpoint: 576, settings: { slidesToShow: 1 } }
                                    ]
                                });
                            } else {
                                $inner.slick('refresh');
                            }
                            // Ensure sizing is correct
                            $inner.slick('setPosition');
                            // trigger a window resize to help some responsive layouts
                            $(window).trigger('resize');
                        } catch (err) {
                            console && console.warn && console.warn('inner slick init/refresh failed', err);
                        }
                    }, 60);
                }
            } catch (e) {
                console && console.warn && console.warn('newArrivals slider init failed', e);
            }
        });
        // Инициализация slick для главного слайдера
        this.$nextTick(() => {
            const $banner = $('.banner-slide3.slick');
            if ($banner.length && typeof $banner.slick === 'function') {
                $banner.not('.slick-initialized').slick({
                    dots: true,
                    infinite: true,
                    speed: 600,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                    autoplay: true,
                    autoplaySpeed: 6000,
                    fade: false,
                    pauseOnHover: false
                });
            }
        });
        // Инициализация дополнительных slick-слайдеров (галереи и карусели)
        this.$nextTick(() => {
            try {
                const $for = $('.big-product.single-product-one.slider-for');
                const $nav = $('.product-slicknav.single-product-one-nav.slider-nav');

                if ($for.length && typeof $for.slick === 'function') {
                    $for.not('.slick-initialized').slick({
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        arrows: true,
                        fade: false,
                        autoplay: true,
                        autoplaySpeed: 4000,
                        pauseOnHover: false,
                        prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
                        nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
                        asNavFor: $nav.length ? '.product-slicknav.single-product-one-nav.slider-nav' : null,
                    });
                }

                if ($nav.length && typeof $nav.slick === 'function') {
                    $nav.not('.slick-initialized').slick({
                        slidesToShow: 4,
                        slidesToScroll: 1,
                        asNavFor: '.big-product.single-product-one.slider-for',
                        dots: false,
                        centerMode: false,
                        focusOnSelect: true,
                        arrows: false,
                        infinite: false,
                        swipe: false,
                        draggable: false,
                        touchMove: false,
                        responsive: [
                            { breakpoint: 768, settings: { slidesToShow: 4 } },
                            { breakpoint: 480, settings: { slidesToShow: 4 } }
                        ]
                    });
                }

                // initialize generic category sliders but exclude .catagory-slider-three
                // because it has a custom inner slider initialized separately to avoid nested slicks
                const $cat = $('.catagory-slider').not('.catagory-slider-three');
                if ($cat.length && typeof $cat.slick === 'function') {
                    $cat.not('.slick-initialized').slick({
                        slidesToShow: 4,
                        slidesToScroll: 1,
                        arrows: true,
                        dots: false,
                        prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
                        nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
                        responsive: [
                            { breakpoint: 1200, settings: { slidesToShow: 3 } },
                            { breakpoint: 992, settings: { slidesToShow: 2 } },
                            { breakpoint: 576, settings: { slidesToShow: 1 } }
                        ]
                    });
                }

                const $productSliderMain = $('.product-slider-main');
                if ($productSliderMain.length && typeof $productSliderMain.slick === 'function') {
                    $productSliderMain.not('.slick-initialized').slick({
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        arrows: true,
                        dots: false,
                        prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
                        nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
                        responsive: [
                            { breakpoint: 1200, settings: { slidesToShow: 3 } },
                            { breakpoint: 992, settings: { slidesToShow: 2 } },
                            { breakpoint: 576, settings: { slidesToShow: 1 } }
                        ]
                    });
                }
                // gallery-two slider (small gallery of images)
                const $galleryTwo = $('.gallery-two__slider');
                if ($galleryTwo.length && typeof $galleryTwo.slick === 'function') {
                    $galleryTwo.not('.slick-initialized').slick({
                        slidesToShow: 5,
                        slidesToScroll: 1,
                        arrows: true,
                        dots: false,
                        prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
                        nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
                        responsive: [
                            { breakpoint: 1200, settings: { slidesToShow: 4 } },
                            { breakpoint: 992, settings: { slidesToShow: 3 } },
                            { breakpoint: 576, settings: { slidesToShow: 2 } }
                        ]
                    });
                }
                // review-one: testimonials slider may be initialized by global scripts,
                // but in SPA/Vue it can appear after those scripts run — initialize here.
                try {
                    const $review = $('.reviewOneSlider');
                    if ($review.length) {
                        if (typeof $.fn.owlCarousel === 'function') {
                            // initialize owlCarousel to show 3 items on desktop like the reference image
                            $review.not('.owl-loaded').owlCarousel({
                                items: 3,
                                loop: true,
                                autoplay: true,
                                autoplayTimeout: 2000,
                                autoplayHoverPause: true,
                                nav: true,
                                dots: false,
                                margin: 30,
                                navText: ['<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>', '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>'],
                                responsive: {
                                    0: { items: 1 },
                                    576: { items: 1 },
                                    768: { items: 2 },
                                    992: { items: 3 }
                                }
                            });
                        } else if (typeof $review.slick === 'function') {
                            // fallback to slick if owl is not available — show 3 slides on large screens
                            $review.not('.slick-initialized').slick({
                                slidesToShow: 3,
                                slidesToScroll: 1,
                                arrows: true,
                                dots: false,
                                prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
                                nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
                                autoplay: true,
                                autoplaySpeed: 2000,
                                pauseOnHover: true,
                                responsive: [
                                    { breakpoint: 992, settings: { slidesToShow: 2 } },
                                    { breakpoint: 768, settings: { slidesToShow: 2 } },
                                    { breakpoint: 576, settings: { slidesToShow: 1 } }
                                ]
                            });
                        }
                    }
                } catch (err) {
                    // ignore errors; we don't want initialization failures to break the page
                    console && console.warn && console.warn('reviewOneSlider init failed', err);
                }
            } catch (e) {
                // ignore initialization errors if slick is not available
            }
        });
        // Делегированный обработчик для кнопок "Add To Cart"
        this.$nextTick(() => {
            const vm = this;
            $(document).off('click', '.addcart').on('click', '.addcart', function (e) {
                e.preventDefault();
                const $btn = $(this);
                // Попытка получить id из data-атрибута
                let id = $btn.data('id');
                // Если нет id, пытаемся извлечь уникальную часть из src картинки в карточке
                const $product = $btn.closest('.products-three-single, .products-three__inner');
                if (!id) {
                    const imgSrc = $product.find('img').first().attr('src') || '';
                    if (imgSrc) {
                        // взять имя файла без расширения как fallback-id
                        const parts = imgSrc.split('/');
                        const filename = parts.length ? parts.pop() : '';
                        id = filename ? filename.split('.').slice(0, -1).join('.') : Date.now();
                    } else {
                        id = Date.now();
                    }
                }
                // Количество: сначала из data-qty, затем из поля .qtyValue внутри карточки, иначе 1
                let qty = parseInt($btn.data('qty')) || parseInt($product.find('.qtyValue').val()) || 1;
                if (isNaN(qty) || qty < 1) qty = 1;
                vm.addToCard(id, qty);
            });
        });
        // Prepare new arrivals list
        if (typeof this.prepareNewArrivals === 'function') this.prepareNewArrivals();
        // If arrived with hash #reviews — scroll to reviews section
        try {
            const h = (typeof window !== 'undefined' && window.location) ? (window.location.hash || '') : '';
            if (h === '#reviews') {
                this.$nextTick(() => {
                    setTimeout(() => {
                        try {
                            const el = document.querySelector('.review-one.pt-60.pb-60');
                            if (el) {
                                const header = document.querySelector('header.header-style-3');
                                const offset = header ? header.offsetHeight + 10 : 0;
                                const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
                                window.scrollTo({ top, behavior: 'smooth' });
                                // remove hash from URL to avoid persistent state on reload
                                try { history.replaceState({}, '', window.location.pathname); } catch (e) {}
                            }
                        } catch (e) { console.warn('scroll to #reviews failed', e); }
                    }, 120);
                });
            }
        } catch (e) {}
    },
    data() {
        return {
            cart: JSON.parse(localStorage.getItem('cart') || '[]'),
            cartStore: null,
            // Static fallback dataset for Новые поступления (used only if no `products` prop)
            allProducts: [
                { id: 101, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-09T10:00:00Z', category: '-', is_new: true, discount: '-40%' },
                { id: 102, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-10T12:30:00Z', category: '-', is_new: true },
                { id: 103, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-11-20T08:15:00Z', category: '-', is_new: false },
                { id: 104, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-01T09:00:00Z', category: '-', is_new: false, discount: '-10%' },
                { id: 105, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-11T07:45:00Z', category: '-', is_new: true },
                { id: 106, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-02T11:20:00Z', category: '-', is_new: false },
                { id: 107, title: 'Данных временно нет', price: 0.00, image: 'assets/images/home-three/products-1.jpg', hover_image: 'assets/images/home-three/products-hover-1.png', created_at: '2025-12-08T14:00:00Z', category: '-', is_new: false }
            ],
            newArrivals: []
            ,
            newsletterEmail: '',
            newsletterAgree: false
        }
    },
    methods: {
        // Map Inertia-provided product objects to the UI product shape
        populateProductsFromProps() {
            try {
                const items = Array.isArray(this.products) ? this.products : [];
                const mapped = items.map(p => {
                    // p may be a plain object from Laravel; map commonly used fields
                    // Prefer appended `image_url` from model, then product_images, then preview_image
                    const rawImage = p.image_url || p.image || (p.product_images && p.product_images[0] ? p.product_images[0].image_url : null) || p.preview_image || null;
                    const image = this.normalizeImagePath(rawImage);
                    return {
                        id: p.id || p.product_id || null,
                        title: p.title || p.name || p.product_name || '',
                        price: p.price || p.amount || 0,
                        image: image,
                        stock: p.stock ?? p.count ?? p.quantity ?? null,
                        hover_image: image,
                        created_at: p.created_at || p.createdAt || null,
                        category: (p.category && (p.category.title || p.category.name)) || p.category_name || '',
                        is_new: false,
                        discount: p.discount || null
                    };
                }).filter(Boolean);
                if (mapped.length) {
                    // attach badge to mapped products
                    mapped.forEach(m => { try { const b = this.getBadge ? this.getBadge(m) : null; if (b) { m.badge = b.label ?? String(b); m.badge_obj = b; } else if (m.badge && typeof m.badge === 'object') { m.badge_obj = m.badge; m.badge = m.badge.label ?? String(m.badge); } } catch(e){} });
                    this.allProducts = mapped;
                }
            } catch (e) {
                console && console.warn && console.warn('populateProductsFromProps failed', e);
            }
        },
        // Normalize various stored image values into a URL usable in <img src>
        normalizeImagePath(raw) {
            if (!raw) return null;
            if (typeof raw !== 'string') return null;
            const trimmed = raw.trim();
            if (trimmed === '') return null;
            // Absolute URL -> leave as is
            if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
            // If already starts with slash, use as-is
            if (trimmed.startsWith('/')) return trimmed;
            // If path looks like storage/... or products/... or images/..., prefix with /storage/ or /images as appropriate
            // Prefer /storage when path seems to be a storage path
            if (trimmed.startsWith('storage/')) return '/' + trimmed.replace(/^\/+/, '');
            if (trimmed.startsWith('products/') || trimmed.startsWith('images/')) return '/storage/' + trimmed.replace(/^\/+/, '');
            // If single filename (no slash), assume stored under storage/images/
            if (!trimmed.includes('/')) return '/storage/images/' + trimmed;
            // Default fallback: prefix with /storage/
            return '/storage/' + trimmed.replace(/^\/+/, '');
        },
        // Prepare the newArrivals array: sort allProducts by created_at desc and limit to 6
        prepareNewArrivals() {
            try {
                const arr = Array.isArray(this.allProducts) ? this.allProducts.slice() : [];
                arr.sort((a, b) => {
                    const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
                    const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
                    return tb - ta;
                });
                const sliced = arr.slice(0, 6);
                // attach badges
                sliced.forEach(p => { try { p.badge = this.getBadge ? this.getBadge(p) || p.badge || null : p.badge || null; } catch(e){} });
                this.newArrivals = sliced;
            } catch (e) {
                console && console.warn && console.warn('prepareNewArrivals failed', e);
                this.newArrivals = Array.isArray(this.allProducts) ? this.allProducts.slice(0, 6) : [];
            }
        },
        
        // Helper to format price values consistently
        formatPrice(val) {
            if (val === null || val === undefined || val === '') return '';
            const n = Number(val);
            if (!Number.isFinite(n)) return String(val);
            return n.toFixed(2) + ' ₽';
        },
        // Клиентский fallback для бейджа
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
        // addToCard принимает id и qty (число)
        addToCard(id, qty = 1) {
            if (!id) return;
            qty = parseInt(qty) || 1;

            // If Pinia cartStore is available, use it so header updates immediately
            try {
                if (!this.cartStore) {
                    try { this.cartStore = useCartStore(); if (typeof this.cartStore.load === 'function') this.cartStore.load(); } catch (e) { this.cartStore = null; }
                }
                if (this.cartStore && typeof this.cartStore.add === 'function') {
                    // Try to locate a richer product object from known lists
                    let prod = { id };
                    try {
                        const found = (Array.isArray(this.newArrivals) ? this.newArrivals.find(p => String(p.id) === String(id)) : null)
                            || (Array.isArray(this.allProducts) ? this.allProducts.find(p => String(p.id) === String(id)) : null);
                        if (found) {
                            prod = { id: found.id, title: found.title ?? found.name ?? '', price: Number(found.price) || 0, image: found.image_url ?? found.image ?? '' };
                        }
                    } catch (e) {}
                    this.cartStore.add(prod, qty);
                    return;
                }
            } catch (e) {
                // fallthrough to localStorage fallback
            }

            // Загрузим текущую корзину (в случае, если её меняют в другом месте)
            const stored = JSON.parse(localStorage.getItem('cart') || '[]');
            // Создаём копию чтобы не мутировать напрямую
            const newCart = Array.isArray(stored) ? stored.slice() : [];
            // Ищем товар по id
            const existingIndex = newCart.findIndex(item => String(item.id) === String(id));
            if (existingIndex !== -1) {
                // Увеличиваем qty
                const existing = Object.assign({}, newCart[existingIndex]);
                existing.qty = (parseInt(existing.qty) || 0) + qty;
                newCart[existingIndex] = existing;
            } else {
                // Добавляем новый элемент — попытаемся взять дополнительные данные из списка отображаемых продуктов
                let title = '';
                let price = 0;
                let image = '';
                try {
                    const found = (Array.isArray(this.newArrivals) ? this.newArrivals.find(p => String(p.id) === String(id)) : null)
                        || (Array.isArray(this.allProducts) ? this.allProducts.find(p => String(p.id) === String(id)) : null);
                    if (found) {
                        title = found.title ?? found.name ?? '';
                        price = Number(found.price) || 0;
                        image = found.image_url ?? found.image ?? '';
                    }
                } catch (e) {}
                newCart.push({ id: id, qty: qty, title: title, price: price, image: image });
            }
            // Сохраняем в localStorage и в reactive-состояние
            try {
                localStorage.setItem('cart', JSON.stringify(newCart));
                this.cart = newCart;
                try { document.dispatchEvent(new CustomEvent('cart-updated', { detail: newCart })); } catch (e) {}
            } catch (err) {
                console.error('Failed to save cart', err);
            }
        }
        ,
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
}
</script>
<style>

</style>
