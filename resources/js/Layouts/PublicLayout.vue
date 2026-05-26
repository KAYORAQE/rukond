<template>
    <div>
        <!-- Static CSS links to avoid webpack resolving asset URLs inside these files -->
        <link rel="stylesheet" href="/assets/css/bootstrap.5.1.1.min.css">
        <link rel="stylesheet" href="/assets/css/plugin/animate.css">
        <link rel="stylesheet" href="/assets/css/plugin/jquery-ui.min.css">
        <link rel="stylesheet" href="/assets/css/plugin/magnific-popup.css">
        <link rel="stylesheet" href="/assets/css/plugin/nice-select.v1.0.css">
        <link rel="stylesheet" href="/assets/css/plugin/owl.carousel.v2.3.4.min.css">
        <link rel="stylesheet" href="/assets/css/plugin/slick.css">
        <link rel="stylesheet" href="/assets/css/style.css">
    <!-- header-default start -->
    <header class="header-style-3">
        <!-- Start Desktop Menu -->
        <div class="menubox">
            <div class="container-fluid">
                <div class="row d-lg-none d-block">
                    <div class="mobile-menu ">
                        <div class="mobile-menu__menu-top border-bottom-0">
                            <div class="container">
                                <div class="row">
                                    <div class="menu-info d-flex justify-content-start align-items-center">
                                        <div class="logo"> <a href="#" @click.prevent="$inertia.visit('/')"> 
                                            <picture>
                                                <source media="(max-width: 992px)" srcset="/assets/images/logo/logo-2.png">
                                                <img src="/assets/images/logo/logo.png" alt="">
                                            </picture>
                                         </a></div>
                                        <form action="#0" class="header-search m-0 p-0 w-100 mt-2" @submit.prevent="onHeaderSearchSubmit($event)">
                                            <div class="header-search__box">
                                                <input type="text" autocomplete="off" placeholder="Поиск товаров" name="q" class="header-search__input" />
                                                <button type="submit" class="header-search__btn"> <i class="flaticon-magnifying-glass"></i> </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="d-lg-block d-none">
                    <div class="row g-0 position-relative">
                        <div class="col-lg-3 d-flex align-items-center justify-content-center border-rit ">
                            <div class="logo"> <a href="#" @click.prevent="$inertia.visit('/')"> <img src="/assets/images/logo/logo.png" alt=""> </a>
                            </div>
                        </div>
                        <div class="col-lg-9 g-0 p-0">
                            <div class="row g-0 holder">
                                <div class="col-12">
                                    <div class="some-info">
                                        <p class="d-flex align-items-center"> <span class="icon"> <i
                                                    class="flaticon-power"></i> </span> Добро Пожаловать!</p>
                                        <div class="right d-flex align-items-center " v-if="!isAuthenticated">
                                            <a href="/login" class="me-2" @click.prevent="$inertia.visit('/login')">Войти</a>
                                            <span class="mx-2">/</span>
                                            <a href="/register" class="ms-2" @click.prevent="$inertia.visit('/register')">Зарегистрироваться</a>
                                        </div>
                                        <div class="right d-flex align-items-center " v-else>
                                            <!-- intentionally left empty: do not display the user's name here -->
                                            <span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="border-one"> </div>
                            <div class="row g-0 holder">
                                <div class="col-12">
                                    <div class="mega-menu-default mega-menu d-lg-block d-none">
                                        <div class=" d-flex align-items-center justify-content-between ">
                                            <nav>
                                                <ul class="page-dropdown-menu d-flex align-items-center justify-content-center">
                                                    <li class="dropdown-list">
                                                        <Link href="/products">
                                                            <span @click.prevent="$inertia.visit('/products')">Продукты</span>
                                                        </Link>
                                                    </li>
                                                </ul>
                                                <!-- Static search form (desktop) -->
                                                <form action="#0" class="header-search m-0 p-0 header-search--ml" @submit.prevent="onHeaderSearchSubmit($event)">
                                                    <div class="header-search__box">
                                                        <input type="text" autocomplete="off" placeholder="Поиск товаров" name="q" class="header-search__input" />
                                                        <button type="submit" class="header-search__btn"> <i class="flaticon-magnifying-glass"></i> </button>
                                                    </div>
                                                </form>
                                            </nav>
 

                                            <div class="right d-flex align-items-center justify-content-end">
                                                <ul class="main-menu__widge-box d-flex align-items-center ">
                                                    <li class="d-lg-block d-none">
                                                        <a href="#" @click.prevent="$inertia.visit(typeof route === 'function' ? route('profile.index') : '/profile')">
                                                            <i class="flaticon-user"></i>
                                                        </a>
                                                    </li>
                                                    <li class="d-lg-block d-none"><a :href="(typeof route === 'function' ? route('wishlist.index') : '/wishlist')"
                                                            class="number" :class="{ active: isWishlistActive }"><i class="flaticon-heart"></i> <span
                                                                class="count">({{ wishlistCount }})</span> </a> </li>
                                                    <li class="cartm"> <a href="#0" class="number cart-icon"> <i

                                                        
                                                                class="flaticon-shopping-cart"></i><span
                                                                class="count">({{ cartCount }})</span> </a> </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <a v-if="isAuthenticated" href="#" class="offer-link" @click.prevent="$inertia.visit('/profile?tab=orders')"> Заказы </a>
                    </div>
                </div>
            </div>
        </div>




        <div class="sticy-header">
            <div class="mobile-menu d-lg-none d-block">
                <div class="mobile-menu__menu-top border-bottom-0">
                    <div class="container">
                        <div class="row">
                            <div class="menu-info d-flex justify-content-start align-items-center">
                                <div class="logo"> <a href="#" @click.prevent="$inertia.visit('/')"> 
                                    <picture>
                                        <source media="(max-width: 992px)" srcset="/assets/images/logo/logo-2.png">
                                        <img src="/assets/images/logo/logo.png" alt="">
                                    </picture>
                                 </a></div>
                                <form action="#0" class="header-search m-0 p-0 w-100 mt-2" @submit.prevent="onHeaderSearchSubmit($event)">
                                    <div class="header-search__box">
                                        <input type="text" autocomplete="off" placeholder="Поиск товаров" name="q" class="header-search__input" />
                                        <button type="submit" class="header-search__btn"> <i class="flaticon-magnifying-glass"></i> </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="container position-relative d-lg-block d-none">
                <div class="d-flex align-items-center justify-content-between"> <a href="index.html" class="logo me-2">
                        <img src="/assets/images/logo/logo.png" alt=""> </a>
                    <div class="mega-menu-default mega-menu d-lg-block d-none">
                        <div class="container ">
                            <div class="row">
                                <nav>
                                        <ul class="page-dropdown-menu d-flex align-items-center justify-content-center">
                                            <li class="dropdown-list">
                                                <Link href="/products">
                                                    <span @click.prevent="$inertia.visit('/products')">Продукты</span>
                                                </Link>
                                            </li>
                                        </ul>
                                        <!-- Static search form (desktop) -->
                                        <form action="#0" class="header-search m-0 p-0 header-search--ml" @submit.prevent="onHeaderSearchSubmit($event)">
                                            <div class="header-search__box">
                                                <input type="text" autocomplete="off" placeholder="Поиск товаров" name="q" class="header-search__input" />
                                                <button type="submit" class="header-search__btn"> <i class="flaticon-magnifying-glass"></i> </button>
                                            </div>
                                        </form>
                                </nav>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="side-cart-closer"></div>
        <div class="side-cart d-flex flex-column justify-content-between">
            <div class="top">
                <div class="content d-flex justify-content-between align-items-center">
                    <h6 class="text-uppercase">Ваша Корзина ({{ cartCount }})</h6> <span class="cart-close text-uppercase">X</span>
                </div>
                <div class="cart_items">
                    <div
                        v-for="(p, idx) in cartProducts"
                        :key="p.id + '-' + idx"
                        class="items d-flex justify-content-between align-items-center"
                    >
                        <div class="left d-flex align-items-center">
                            <Link :href="`/products/${p.id}`" class="thumb d-flex justify-content-between align-items-center" @click.prevent="$inertia.visit(`/products/${p.id}`)">
                                <img :src="resolveImg(p.image)" :alt="p.title || 'product'">
                            </Link>
                            <div class="text">
                                <Link :href="`/products/${p.id}`" class="title" @click.prevent="$inertia.visit(`/products/${p.id}`)">
                                        <h6 class="product-title">{{ p.title || 'Product' }}</h6>
                                    </Link>
                                <p>
                                    <span>{{ p.qty }}</span> X <span>{{ formatMoney(p.price) }}</span>
                                </p>
                            </div>
                        </div>
                        <div class="right">
                            <div class="item-remove" @click.prevent="removeItem(p)"> <i class="flaticon-cross"></i> </div>
                        </div>
                    </div>
                </div>
            </div>
                <div class="bottom">
                <div class="total-ammount d-flex justify-content-between align-items-center">
                    <h6 class="text-uppercase">Сумма:</h6>
                    <h6 class="ammount text-uppercase">{{ formatMoney(cartTotals.total) }}</h6>
                </div>
                <div class="button-box d-flex justify-content-between">
                    <Link
                        href="/cart"
                        class="btn_black"
                        @click.prevent="$inertia.visit('/cart'); window.$ && window.$('.side-cart').removeClass('active'); window.$ && window.$('.side-cart-closer').removeClass('active'); window.$ && window.$('body').removeClass('side-cart-open')"
                    >
                        Просмотреть Корзину
                    </Link>
                    <a href="#" class="button-2 btn_theme" @click.prevent="onSideCartCheckoutClick">Оформить Заказ</a>
                </div>
            </div>
        </div>
        <div class="sidebar-content-closer"></div>

    </header>

    <!-- Toast added: appears top-right when item is added to cart -->
    <div class="cart-toast" :class="{ 'active': toastVisible }" v-if="true" aria-live="polite">
        <div class="cart-toast__inner">
            <button class="cart-toast__close" @click.prevent="hideToast">×</button>
            <div class="cart-toast__left">
                <img :src="resolveImg(toastProduct.image)" :alt="toastProduct.title || 'product'">
            </div>
                <div class="cart-toast__body">
                <h5 class="cart-toast__title product-title">{{ toastProduct.title || 'Товар' }}</h5>
                <p class="cart-toast__subtitle">Добавлен в корзину</p>
                <p class="cart-toast__meta">{{ toastProduct.qty }} × {{ formatMoney(toastProduct.price) }}</p>
            </div>
            
                <button type="button" class="cart-toast__btn btn--primary" @click.prevent="$inertia.visit('/cart')">ПЕРЕЙТИ В КОРЗИНУ</button>
        </div>
    </div>

    <!-- Error toast (out of stock) -->
    <div class="cart-toast cart-toast--error" :class="{ 'active': errorToastVisible }" v-if="true" aria-live="polite">
        <div class="cart-toast__inner">
            <button class="cart-toast__close" @click.prevent="hideErrorToast">×</button>
            <div class="cart-toast__left">
                <img :src="resolveImg(errorToastData.image)" :alt="errorToastData.title || 'error'">
            </div>
            <div class="cart-toast__body">
                <h5 class="cart-toast__title product-title">{{ errorToastData.title || 'Ошибка' }}</h5>
                <p class="cart-toast__subtitle">{{ errorToastData.subtitle || 'Ошибка' }}</p>
                <p class="cart-toast__meta">{{ errorToastData.message || '' }}</p>
            </div>
            
                <button type="button" class="cart-toast__btn btn--primary" @click.prevent="$inertia.visit('/cart')">ПЕРЕЙТИ В КОРЗИНУ</button>
        </div>
    </div>

    <!-- Universal notifications (queue) -->
    <div class="universal-notification" aria-live="polite">
        <div v-for="n in universalNotifications" :key="n.id" :class="['universal-notification__wrap', 'universal-notification--' + (n.type || '') , { 'active': n.active }]">
            <div class="universal-notification__inner">
                <button class="universal-notification__close" @click.prevent="hideUniversalNotification(n.id)">×</button>

                <div class="universal-notification__top">
                    <div class="universal-notification__left">
                        <img :src="resolveImg(n.image)" :alt="n.title || n.type">
                    </div>
                    <div class="universal-notification__body">
                        <h5 class="universal-notification__title">{{ n.title }}</h5>
                        <p class="universal-notification__message">{{ n.message }}</p>
                    </div>
                </div>

                <button type="button" class="universal-notification__btn btn--primary" @click.prevent="$inertia.visit('/')">К ПОКУПКАМ</button>
            </div>
        </div>
    </div>

    <div ref="pageBody" class="page-body">
        <slot />
    </div>

    <!-- Mobile bottom navigation -->
    <nav class="menu-nav" role="navigation" aria-label="Mobile menu">
        <ul class="menu-nav__list">
            <li class="menu-nav__item">
                <a href="/" class="menu-nav__link" :class="{ 'menu-nav__link_active': isNavActive('/') }" @click.prevent="$inertia.visit('/')">
                    <span class="menu-nav__icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                        </svg>
                    </span>
                    <span class="menu-nav__title">Главная</span>
                </a>
            </li>
            <li class="menu-nav__item">
                <a href="/products" class="menu-nav__link" :class="{ 'menu-nav__link_active': isNavActive('/products') }" @click.prevent="$inertia.visit('/products')">
                    <span class="menu-nav__icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>
                    </span>
                    <span class="menu-nav__title">Каталог</span>
                </a>
            </li>
            <li class="menu-nav__item">
                <a href="/wishlist" class="menu-nav__link" :class="{ 'menu-nav__link_active': isNavActive('/wishlist') }" @click.prevent="$inertia.visit('/wishlist')">
                    <span class="menu-nav__icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                    </span>
                    <span class="menu-nav__title">Избранное</span>
                </a>
            </li>
            <li class="menu-nav__item">
                <a href="/cart" class="menu-nav__link" :class="{ 'menu-nav__link_active': isNavActive('/cart') }" @click.prevent="$inertia.visit('/cart')">
                    <span class="menu-nav__icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>
                    </span>
                    <span class="menu-nav__title">Корзина</span>
                </a>
            </li>
            <li class="menu-nav__item">
                <a href="/profile" class="menu-nav__link" :class="{ 'menu-nav__link_active': isNavActive('/profile') }" @click.prevent="$inertia.visit('/profile')">
                    <span class="menu-nav__icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                    </span>
                    <span class="menu-nav__title">Профиль</span>
                </a>
            </li>
        </ul>
    </nav>


    <!--  Footer Three start -->
    <footer class="footer-default footer-3 ">
        <div class="footer-default__shap_1 position-absolute "> <img src="/assets/images/shape/footer-shape-1.png"
                alt=""> </div>
        <!--Start Footer-->
        <div class="footer-default__main-footer position-relative">
            <div class="container">
                <div class="row">
                    <div class="col-xl-3 col-lg-6 col-md-6 col-sm-12 mt-30 wow fadeInU-p animated">
                        <div class="footer-default__single-box">
                            <div class="company-info">
                                <div class="footer-title">
                                    <h4> Контакты</h4>
                                </div>
                                <div class="text1">
                                    <p>Мы работаем онлайн</p>
                                </div>
                                <div class="text2">
                                    <p>Email: boost87997@gmail.com</p>
                                </div>
                                <div class="text3">
                                    <p>Телефон: +79016450064</p>
                                </div>
                                <div class="text3">
                                    <p>Время работы: Пн–Сб 9:00–19:00</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-xl-2 col-lg-6 col-md-6 col-sm-12 mt-30 wow fadeInUp animated">
                        <div class="footer-default__single-box">
                            <div class="footer-title">
                                <h4> Навигация </h4>
                            </div>
                            <ul class="footer-links">
                                <li><a href="#" @click.prevent="onFooterProfileClick">Профиль</a></li>
                                <li><a href="#" @click.prevent="$inertia.visit('/login')">Вход</a></li>
                                <li><a href="#" @click.prevent="$inertia.visit('/products')">Продукты</a></li>
                                <li><a href="#" @click.prevent="$inertia.visit('/cart')">Корзина</a></li>
                                <li><a :href="(typeof route === 'function' ? route('wishlist.index') : '/wishlist')" :class="{ active: isWishlistActive }">Избранное</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-xl-3 col-lg-6 col-md-6 col-sm-12 mt-30 wow fadeInUp animated">
                        <div class="footer-default__single-box">
                            <div class="footer-title">
                                <h4> Информация </h4>
                            </div>
                            <ul class="footer-links">
                                <li><a href="#" @click.prevent="$inertia.visit('/about')">О нас</a></li>
                                <li><a href="#" @click.prevent="onReviewsClick">Отзывы</a></li>
                                <li><a href="#" @click.prevent="$inertia.visit('/faq')">Вопросы</a></li>
                                <li><a href="#" @click.prevent="$inertia.visit('/privacy-policy')">Политика конфиденциальности</a></li>
                                <li><a href="#" @click.prevent="$inertia.visit('/personal-data-policy')">Политика обработки данных</a></li>
                            </ul>
                        </div>
                    </div>
                    <!-- Mobile-only footer-brand: показываем после блока "Информация" только на малых экранах -->
                    <div class="footer-brand wow fadeInUp animated d-block d-lg-none mt-20" style="visibility: visible; animation-name: fadeInUp;">
                        <a class="brand-icon" href="https://t.me/rusweets_shop" target="_blank" rel="noopener noreferrer">
                            <img src="/assets/images/icon/tg.svg" alt="Telegram" />
                        </a>
                        <a class="brand-icon" href="https://vk.com/rusweets_shop" target="_blank" rel="noopener noreferrer">
                            <img src="/assets/images/icon/vk.svg" alt="VK" />
                        </a>
                    </div>
                    <div v-if="false" class="col-xl-4 col-lg-6 col-md-6 col-sm-12 mt-30 wow fadeInUp animated">
                        <div class="footer-default__single-box">
                            <div class="footer-title">
                                <h4> Newsletter </h4>
                            </div>
                            <div class="footer-newsletter">
                                <p class="text">Enter your email to receive our latest updates about our products &
                                    promotions. </p>
                                <form action="#0" class="footer-default__subscrib-form">
                                    <div class="footer-input-box"> <input type="email" placeholder="Email address"
                                            name="email"> <button type="submit" class="subscribe_btn"> Subscribe
                                        </button> </div>
                                </form>
                                <div class="newsletter-bottom d-flex align-items-center">
                                    <div class="footer-title-box">
                                        <p>Follow Us:</p>
                                    </div>
                                    <div class="footer__medio-boxx  medio-boxx  d-flex align-items-center">
                                        <ul>
                                            <li><a href="https://www.facebook.com/" target="_blank" class="active"><i
                                                        class="flaticon-facebook-app-symbol"></i></a></li>
                                            <li><a href="https://www.youtube.com/" target="_blank"><i
                                                        class="flaticon-youtube"></i></a></li>
                                            <li><a href="https://twitter.com/"><i class="flaticon-twitter"
                                                        target="_blank"></i></a></li>
                                            <li><a href="https://www.instagram.com/"><i class="flaticon-instagram"
                                                        target="_blank"></i></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div> <!-- footer-bottom Footer-->
        <div class="footer_bottom position-relative">
            <div class="container">
                    <div class="footer_bottom_content">
                    <div class="copyright wow fadeInUp animated">
                        <p>© {{ currentYear }} <Link href="/">Русская Кондитери</Link> Все права защищены.</p>
                    </div>
                    <div class="footer-brand wow fadeInUp animated d-none d-lg-flex" style="visibility: visible; animation-name: fadeInUp;">
                        <a class="brand-icon" href="https://t.me/rusweets_shop" target="_blank" rel="noopener noreferrer">
                            <img src="/assets/images/icon/tg.svg" alt="Telegram" />
                        </a>
                        <a class="brand-icon" href="https://vk.com/rusweets_shop" target="_blank" rel="noopener noreferrer">
                            <img src="/assets/images/icon/vk.svg" alt="VK" />
                        </a>
                    </div>
                    <div class="footer-bottom-menu wow fadeInUp animated">
                        <ul class="d-flex align-items-center">
                            <li>
                                <Link href="/privacy-policy">
                                    <span @click.prevent="$inertia.visit('/privacy-policy')">Политика конфиденциальности</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/personal-data-policy">
                                    <span @click.prevent="$inertia.visit('/personal-data-policy')">Политика обработки данных</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    <!--===scroll bottom to top===-->
    <a href="#0" class="scrollToTop"><i class="flaticon-up-arrow"></i></a>
    <!--===scroll bottom to top===-->
    <!--==== Js Scripts Start ====-->
    </div>
</template>
<script>
import { useCartStore } from '../stores/cart';

export default {
    name: "PublicLayout",
    components: {},
    data() {
        return {
            cartStore: null,
            wishlistCount: 0,
            // universal notifications queue (support multiple simultaneous)
            universalNotifications: [], // each: { id, type, title, message, image, timerId }
            // toast state
            toastVisible: false,
            toastProduct: { id: '', title: '', qty: 0, price: 0, image: '' },
            toastTimerId: null,
            // error toast state (out of stock)
            errorToastVisible: false,
            errorToastData: { title: '', subtitle: '', message: '', image: '' },
            errorToastTimerId: null,
        }
    },
    computed: {
        isAuthenticated() {
            try {
                const p = this.$page && this.$page.props ? this.$page.props : (typeof window !== 'undefined' ? window.page && window.page.props : null);
                if (!p) return false;
                return Boolean((p.auth && p.auth.user) || p.user);
            } catch (e) {
                return false;
            }
        },
        userName() {
            try {
                const p = this.$page && this.$page.props ? this.$page.props : (typeof window !== 'undefined' ? window.page && window.page.props : null);
                if (!p) return '';
                return (p.auth && p.auth.user && (p.auth.user.name || p.auth.user.email)) || (p.user && (p.user.name || p.user.email)) || '';
            } catch (e) {
                return '';
            }
        },
        cartProducts() {
            return this.cartStore ? this.cartStore.products : [];
        },
        cartCount() {
            return this.cartStore ? this.cartStore.products.reduce((s,p)=>s + (Number(p.qty)||0),0) : 0;
        },
        cartTotals() {
            return this.cartStore ? this.cartStore.totals : { subtotal:0, shipping:0, total:0 };
        },
        isWishlistActive() {
            try {
                return typeof window !== 'undefined' && window.location && String(window.location.pathname).startsWith('/wishlist');
            } catch (e) {
                return false;
            }
        },
        currentYear() {
            try {
                return new Date().getFullYear();
            } catch (e) {
                return 2025;
            }
        }
    },
    methods: {
        onHeaderSearchSubmit(e) {
            try {
                const input = e.target.querySelector('.header-search__input');
                const query = input ? (input.value || '').trim() : '';

                const currentPath = (typeof window !== 'undefined' && window.location) ? String(window.location.pathname) : '';

                // If already on /products — emit event so Products.vue will fetch and update.
                if (currentPath && currentPath.startsWith('/products')) {
                    document.dispatchEvent(new CustomEvent('site-search', { detail: { query } }));
                    // Update URL query without reloading so link is shareable
                    try { history.replaceState({}, '', `/products${query ? '?search='+encodeURIComponent(query) : ''}`); } catch (e) {}
                    return;
                }

                // If the form lives inside the mobile menu (or on small screens) perform a full redirect
                const inMobileMenu = e && e.target && typeof e.target.closest === 'function' && e.target.closest('.menu-info');
                const smallScreen = (typeof window !== 'undefined' && window.innerWidth && window.innerWidth < 992);
                if (inMobileMenu || smallScreen) {
                    if (typeof window !== 'undefined') {
                        window.location.href = `/products${query ? '?search='+encodeURIComponent(query) : ''}`;
                    }
                    return;
                }

                // Otherwise navigate to /products with search param (Inertia-aware if available)
                if (this && this.$inertia && typeof this.$inertia.get === 'function') {
                    this.$inertia.get('/products', { search: query }, { preserveState: false, preserveScroll: true });
                } else if (typeof window !== 'undefined') {
                    window.location.href = `/products${query ? '?search='+encodeURIComponent(query) : ''}`;
                }
            } catch (err) {
                console.warn('header search submit failed', err);
            }
        },
        onReviewsClick() {
            try {
                const currentPath = (typeof window !== 'undefined' && window.location) ? String(window.location.pathname) : '';
                // If already on home page, just scroll
                if (currentPath === '/' || currentPath === '') {
                    try {
                        const el = document.querySelector('.review-one.pt-60.pb-60');
                        if (el) {
                            const header = document.querySelector('header.header-style-3');
                            const offset = header ? header.offsetHeight + 10 : 0;
                            const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
                            window.scrollTo({ top, behavior: 'smooth' });
                        }
                    } catch (e) { console.warn('scroll to reviews failed', e); }
                    return;
                }

                // Not on home — navigate to home with hash so Index.vue will scroll on mount
                if (this && this.$inertia && typeof this.$inertia.visit === 'function') {
                    this.$inertia.visit('/#reviews');
                } else if (typeof window !== 'undefined') {
                    window.location.href = '/#reviews';
                }
            } catch (e) {
                console.warn('onReviewsClick error', e);
            }
        },
        onFooterProfileClick() {
            try {
                if (this.isAuthenticated) {
                    const dest = (typeof route === 'function') ? route('profile.index') : '/profile';
                    if (this && this.$inertia && typeof this.$inertia.visit === 'function') {
                        this.$inertia.visit(dest);
                    } else {
                        window.location.href = dest;
                    }
                } else {
                    if (this && this.$inertia && typeof this.$inertia.visit === 'function') {
                        this.$inertia.visit('/login');
                    } else {
                        window.location.href = '/login';
                    }
                }
            } catch (e) {
                console.warn('onFooterProfileClick error', e);
            }
        },
        updateWishlistCount() {
            try {
                if (typeof window === 'undefined') return;
                const raw = window.localStorage.getItem('wishlist');
                if (!raw) {
                    this.wishlistCount = 0;
                    return;
                }
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) this.wishlistCount = parsed.length;
                else if (typeof parsed === 'object' && parsed !== null) this.wishlistCount = Object.keys(parsed).length;
                else this.wishlistCount = 0;
            } catch (e) {
                this.wishlistCount = 0;
            }
        },

        // storage event handler placeholder (will be set in mounted)
        handleStorageChange() {},

        // custom event handler placeholder (will be set in mounted)
        handleWishlistUpdated() {},

        resolveImg(url) {
            if (!url) return '/assets/images/placeholder.png';
            if (typeof url !== 'string') return '/assets/images/placeholder.png';
            const trimmed = url.trim();
            if (trimmed.startsWith('http') || trimmed.startsWith('/')) return trimmed;
            if (trimmed.startsWith('storage/')) return `/${trimmed.replace(/^\/+/, '')}`;
            if (trimmed.startsWith('assets/')) return `/${trimmed.replace(/^\/+/, '')}`;
            if (trimmed.startsWith('images/')) return `/assets/images/shop/${trimmed.replace(/^images\//, '')}`;
            if (!trimmed.includes('/')) {
                return `/storage/images/${trimmed}`;
            }
            return `/assets/images/shop/${trimmed.replace(/^\/+/, '')}`;
        },
        formatMoney(val) {
            if (val === null || val === undefined || val === '') return '';
            const n = Number(val);
            if (!Number.isFinite(n)) return String(val);
            return n.toFixed(2) + ' ₽';
        },
        removeItem(p) {
            if (!this.cartStore) return;
            this.cartStore.remove(p.id);
        }
        ,
        showToast(prod) {
            try {
                this.toastProduct = Object.assign({ id: '', title: '', qty: 0, price: 0, image: '' }, prod || {});
                // If an error toast is visible, hide it immediately and clear its timer
                if (this.errorToastVisible) {
                    this.errorToastVisible = false;
                    if (this.errorToastTimerId) { clearTimeout(this.errorToastTimerId); this.errorToastTimerId = null; }
                }
                // Ensure quantity reflects the actual cart quantity for this product (if store available)
                try {
                    if (this.cartStore && this.toastProduct && (this.toastProduct.id !== undefined && this.toastProduct.id !== null)) {
                        const found = (this.cartStore.products || []).find(p => String(p.id) === String(this.toastProduct.id));
                        if (found && (found.qty !== undefined && found.qty !== null)) {
                            this.toastProduct.qty = Number(found.qty) || this.toastProduct.qty || 1;
                        }
                    }
                } catch (ee) { /* ignore */ }
                this.toastVisible = true;
                // clear existing timer
                if (this.toastTimerId) clearTimeout(this.toastTimerId);
                // auto-hide after 4s
                this.toastTimerId = setTimeout(() => { this.hideToast(); this.toastTimerId = null; }, 4000);
            } catch (e) { console.warn('showToast failed', e); }
        },
        showErrorToast(data) {
            try {
                this.errorToastData = Object.assign({ title: 'Ошибка', subtitle: '', message: '', image: '/assets/images/error/ban.png' }, data || {});
                // If a regular toast is visible, hide it immediately and clear its timer
                if (this.toastVisible) {
                    this.toastVisible = false;
                    if (this.toastTimerId) { clearTimeout(this.toastTimerId); this.toastTimerId = null; }
                }
                this.errorToastVisible = true;
                if (this.errorToastTimerId) clearTimeout(this.errorToastTimerId);
                this.errorToastTimerId = setTimeout(() => { this.hideErrorToast(); this.errorToastTimerId = null; }, 4000);
            } catch (e) { console.warn('showErrorToast failed', e); }
        },
        // Universal notification API (queue)
        showUniversalNotification(type, data) {
            try {
                const defaults = {
                    success: { title: 'Успех', message: 'Ваш вопрос отправлен — ответим в ближайшее время', image: '/assets/images/shop/add.png' },
                    error: { title: 'Ошибка', message: 'Не удалось отправить вопрос. Попробуйте позже.', image: '/assets/images/error/ban.png' }
                };
                const base = defaults[type] || { title: '', message: '', image: '' };

                // If existing universal notifications exist, mark them inactive immediately
                // so the new notification can appear without waiting for their removal.
                try {
                    const existing = (this.universalNotifications || []);
                    existing.forEach(n => {
                        try { if (n.timerId) { clearTimeout(n.timerId); n.timerId = null; } } catch (e) {}
                        try { n.active = false; } catch (e) {}
                    });
                } catch (e) {}

                const item = Object.assign({ id: String(Date.now()) + '-' + Math.random().toString(36).slice(2), type: type, active: true }, base, data || {});
                // push to queue and activate immediately so it shows without delay
                this.universalNotifications.push(item);
                // Auto-hide after timeout (default 4000ms). Can be overridden by passing `timeout` in data.
                const timeout = (item.timeout !== undefined && item.timeout !== null) ? Number(item.timeout) : 4000;
                if (timeout > 0) {
                    const tid = setTimeout(() => { try { this.hideUniversalNotification(item.id); } catch (e) {} }, timeout);
                    // attach timer id so hideUniversalNotification can clear it if user closes early
                    try {
                        const idx = this.universalNotifications.findIndex(n => n.id === item.id);
                        if (idx !== -1) this.universalNotifications[idx].timerId = tid;
                    } catch (e) {}
                }
            } catch (e) { console.warn('showUniversalNotification failed', e); }
        },
        isNavActive(href) {
            try {
                if (typeof window === 'undefined') return false;
                const path = window.location && window.location.pathname ? String(window.location.pathname) : '';
                if (!path) return false;
                if (href === '/') return path === '/' || path === '';
                return path === href || path.startsWith(href + '/') || path.startsWith(href);
            } catch (e) { return false; }
        },
        hideUniversalNotification(id) {
            try {
                if (!id) return;
                const idx = this.universalNotifications.findIndex(n => n.id === id);
                if (idx === -1) return;
                const found = this.universalNotifications[idx];
                try { if (found.timerId) { clearTimeout(found.timerId); found.timerId = null; } } catch (e) {}

                // If already hidden, remove immediately
                if (!found.active) {
                    this.universalNotifications.splice(idx, 1);
                    return;
                }

                // Start hide animation by clearing active flag
                try { this.universalNotifications[idx].active = false; } catch (e) {}

                // Remove from array after CSS transition (~300ms)
                setTimeout(() => {
                    try {
                        const i = this.universalNotifications.findIndex(n => n.id === id);
                        if (i !== -1) this.universalNotifications.splice(i, 1);
                    } catch (e) {}
                }, 320);
            } catch (e) { console.warn('hideUniversalNotification failed', e); }
        },
        hideErrorToast() {
            try {
                this.errorToastVisible = false;
                if (this.errorToastTimerId) { clearTimeout(this.errorToastTimerId); this.errorToastTimerId = null; }
            } catch (e) { console.warn('hideErrorToast failed', e); }
        },
        hideToast() {
            try {
                this.toastVisible = false;
                if (this.toastTimerId) { clearTimeout(this.toastTimerId); this.toastTimerId = null; }
            } catch (e) { console.warn('hideToast failed', e); }
        },
        onSideCartCheckoutClick() {
            try {
                // close side cart UI if jQuery available
                if (typeof window !== 'undefined' && window.$) {
                    window.$('.side-cart').removeClass('active');
                    window.$('.side-cart-closer').removeClass('active');
                    window.$('body').removeClass('side-cart-open');
                }
                const currentPath = (typeof window !== 'undefined' && window.location) ? String(window.location.pathname) : '';
                // If already on cart page, trigger checkout action in Cart page
                if (currentPath && currentPath.startsWith('/cart')) {
                    try { document.dispatchEvent(new CustomEvent('checkout:trigger')); } catch (e) { /* ignore */ }
                    return;
                }
                // Otherwise navigate to /cart with query param to open checkout on mount
                if (this && this.$inertia && typeof this.$inertia.visit === 'function') {
                    this.$inertia.visit('/cart?checkout=1');
                } else if (typeof window !== 'undefined') {
                    window.location.href = '/cart?checkout=1';
                }
            } catch (e) {
                console.warn('onSideCartCheckoutClick error', e);
            }
        }
    },
    mounted() {
        if (typeof $ !== 'undefined') {
            $(document).trigger('change');

            // Open side cart when clicking the cart icon
            $(document).on('click', '.cart-icon', function (e) {
                e.preventDefault();
                $('.side-cart').addClass('active');
                $('.side-cart-closer').addClass('active');
                $('body').addClass('side-cart-open');
            });

            // Close side cart when clicking the close button or the closer overlay
            $(document).on('click', '.cart-close, .side-cart-closer, .close-side-widget', function (e) {
                e.preventDefault();
                $('.side-cart').removeClass('active');
                $('.side-cart-closer').removeClass('active');
                $('body').removeClass('side-cart-open');
            });

            // Global handler: add product to wishlist when clicking wishlist links that carry a data-id
            $(document).off('click', 'a[href="/wishlist"][data-id]').on('click', 'a[href="/wishlist"][data-id]', function (e) {
                e.preventDefault();
                try {
                    const $el = $(this);
                    const id = Number($el.data('id')) || null;
                    if (!id) return;

                    // Try to collect richer product data from the surrounding product card DOM
                    const $card = $el.closest('.products-three-single, .product-grid-two, .items, .product-card');
                    const img = ($card.find('img.first-img').first().attr('src') || $card.find('img').first().attr('src') || '').trim();
                    let title = ($card.find('h5 a').first().text() || $card.find('.title h6').first().text() || '').trim();
                    if (!title) title = ($card.find('.products-three-single-content h5').first().text() || '').trim();

                    // Extract price as number from the nearest price element
                    let price = 0;
                    try {
                        const priceText = ($card.find('.products-three-single-content p').first().text() || $card.find('.product-grid-two-content p').first().text() || '').trim();
                        const m = priceText.match(/[\d\s\.,]+/);
                        if (m && m[0]) {
                            const cleaned = m[0].replace(/\s+/g, '').replace(',', '.').replace('₽', '').trim();
                            const n = parseFloat(cleaned);
                            if (!isNaN(n)) price = n;
                        }
                    } catch (e) { price = 0; }

                    // Try to detect availability as a numeric stock value or explicit 'Нет в наличии'
                    let stock = null;
                    try {
                        // 1) button/link level attributes
                        const dataStock = $el.data && $el.data('stock');
                        const attrStock = $el.attr && $el.attr('data-stock');
                        const dataAvailable = $el.data && $el.data('available');
                        const rawBtn = (dataStock !== undefined && dataStock !== null) ? String(dataStock) : (attrStock !== undefined && attrStock !== null) ? String(attrStock) : (dataAvailable !== undefined && dataAvailable !== null) ? String(dataAvailable) : null;
                        if (rawBtn) {
                            const m0 = String(rawBtn).match(/(\d+)/);
                            if (m0 && m0[1]) stock = Number(m0[1]);
                            else if (/нет в наличии|out of stock|no stock/i.test(rawBtn)) stock = 0;
                        }

                        // 2) fallback: look for explicit stock elements inside card
                        if (stock === null) {
                            let $stockEl = $card.find('[data-stock]').first();
                            if (!$stockEl || !$stockEl.length) $stockEl = $card.find('.instock, .stock-qty, .availability, .product-stock').first();
                            if ($stockEl && $stockEl.length) {
                                const dataAttr = $stockEl.data && $stockEl.data('stock');
                                const raw = (dataAttr !== undefined && dataAttr !== null) ? String(dataAttr) : ($stockEl.text() || '');
                                if (dataAttr !== undefined && dataAttr !== null) {
                                    const m = String(raw).match(/(\d+)/);
                                    if (m && m[1]) stock = Number(m[1]);
                                } else {
                                    // accept numeric if text contains stock keywords; otherwise keep null
                                    const hasKeyword = /в наличии|шт\.?|остат|остаток|available|in stock|pieces|pcs/i.test(String(raw));
                                    if (hasKeyword) {
                                        const m = String(raw).match(/(\d+)/);
                                        if (m && m[1]) stock = Number(m[1]);
                                        else if (/нет в наличии|out of stock|no stock/i.test(String(raw))) stock = 0;
                                    }
                                }
                            }
                        }
                    } catch (e) { stock = null; }

                    // Normalize image URL: strip current origin so stored path is server-relative when possible
                    let image_url = img || '/assets/images/placeholder.png';
                    try {
                        if (typeof window !== 'undefined' && window.location && image_url) {
                            const origin = window.location.origin || '';
                            if (origin && image_url.startsWith(origin)) {
                                image_url = image_url.slice(origin.length) || '/';
                            }
                        }
                    } catch (e) {
                        // ignore normalization errors
                    }

                    const item = {
                        id: id,
                        title: title || 'Product',
                        price: Number(price) || 0,
                        image_url: image_url,
                        stock: stock,
                        qty: 1
                    };

                    // Read existing wishlist from localStorage and merge
                    let parsed = [];
                    try { parsed = JSON.parse(localStorage.getItem('wishlist') || '[]'); } catch (err) { parsed = []; }
                    if (!Array.isArray(parsed)) parsed = [];
                    const exists = parsed.some(i => Number((i && (i.id ?? i)) || i) === id);
                    if (!exists) {
                        parsed.push(item);
                        try { localStorage.setItem('wishlist', JSON.stringify(parsed)); } catch (err) {}
                        try { document.dispatchEvent(new CustomEvent('wishlist-updated', { detail: parsed })); } catch (err) {}
                        try { window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: parsed })); } catch (err) {}
                    }
                    // add visual active marker if present
                    $el.addClass('active');
                } catch (err) {
                    console.warn('Wishlist link handler failed', err);
                }
            });

            // Global handler: Add to cart links/buttons (prevent navigation and use Pinia store)
            // Dedup map to prevent double-add when both Vue and delegated handlers fire
            if (typeof window !== 'undefined' && !window.__recent_cart_adds__) window.__recent_cart_adds__ = {};

            $(document).off('click', '.addcart').on('click', '.addcart', function (e) {
                e.preventDefault();
                try {
                    const $btn = $(this);
                    const id = $btn.data('id') || $btn.attr('data-id') || null;
                    if (!id) return;
                    const qty = Number($btn.data('qty') || $btn.attr('data-qty') || 1) || 1;

                    // If the same product was added very recently, skip to avoid duplicates
                    try {
                        const last = window.__recent_cart_adds__ && window.__recent_cart_adds__[String(id)];
                        if (last && (Date.now() - last) < 600) {
                            return;
                        }
                    } catch (ee) { /* ignore */ }

                    // Attempt to collect product info from nearest card for richer add
                    const $card = $btn.closest('.products-three-single, .product-grid-two, .items, .product-card, .product-grid-two__img');
                    const product = { id: id };
                    try { product.title = ($card.find('h5 a').first().text() || $card.find('.title h6').first().text() || '').trim(); } catch (e) {}
                    try {
                        const priceText = ($card.find('.products-three-single-content p').first().text() || $card.find('.product-grid-two-content p').first().text() || '').trim();
                        const m = priceText.match(/[\d\s\.,]+/);
                        if (m && m[0]) {
                            const cleaned = m[0].replace(/\s+/g, '').replace(',', '.').replace('₽', '').trim();
                            const n = parseFloat(cleaned);
                            if (!isNaN(n)) product.price = n;
                        }
                    } catch (e) {}
                    try { product.image = $card.find('img').first().attr('src') || '/assets/images/placeholder.png'; } catch (e) { product.image = '/assets/images/placeholder.png'; }

                    // Use the cartStore reference attached in mounted
                    const vmThis = (typeof window !== 'undefined' && window.__app_public_layout__) ? window.__app_public_layout__ : null;
                    // Try to detect available stock quantity: prefer attributes on the button, then on the card
                    let available = null;
                    try {
                        // 1) check button-level attributes: data-stock, data-available
                        const btnDataStock = $btn.data && $btn.data('stock');
                        const btnAttrStock = $btn.attr && $btn.attr('data-stock');
                        const btnDataAvailable = $btn.data && $btn.data('available');
                        const rawBtn = (btnDataStock !== undefined && btnDataStock !== null) ? String(btnDataStock) : (btnAttrStock !== undefined && btnAttrStock !== null) ? String(btnAttrStock) : (btnDataAvailable !== undefined && btnDataAvailable !== null) ? String(btnDataAvailable) : null;
                        if (rawBtn) {
                            const m0 = String(rawBtn).match(/(\d+)/);
                            if (m0 && m0[1]) available = Number(m0[1]);
                        }

                        // 2) fallback: check common elements inside the card — be conservative when parsing text
                        if (available === null) {
                            let $stockEl = $card.find('[data-stock]').first();
                            if (!$stockEl || !$stockEl.length) $stockEl = $card.find('.stock-qty, .availability, .product-stock').first();
                            if ($stockEl && $stockEl.length) {
                                const dataAttr = $stockEl.data && $stockEl.data('stock');
                                const raw = (dataAttr !== undefined && dataAttr !== null) ? String(dataAttr) : ($stockEl.text() || '');
                                // only accept parsed number if there's an explicit data attr or the text contains stock-related keywords
                                const hasKeyword = /в наличии|шт\.?|остат|остаток|available|in stock|pieces|pcs/i.test(String(raw));
                                if (dataAttr !== undefined && dataAttr !== null) {
                                    const m = String(raw).match(/(\d+)/);
                                    if (m && m[1]) available = Number(m[1]);
                                } else if (hasKeyword) {
                                    const m = String(raw).match(/(\d+)/);
                                    if (m && m[1]) available = Number(m[1]);
                                }
                            }
                        }
                    } catch (e) { /* ignore parsing errors */ }

                    // If we detected available quantity and it's less than requested, show error toast and skip add
                    if (available !== null && Number(available) < Number(qty)) {
                        try {
                            if (vmThis && typeof vmThis.showErrorToast === 'function') {
                                vmThis.showErrorToast({
                                    title: 'Ошибка: Товар недоступен',
                                    subtitle: 'Выбранный товар',
                                    message: 'закончился',
                                    image: '/assets/images/error/ban.png'
                                });
                            } else if (typeof window !== 'undefined') {
                                window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', { detail: { title: 'Ошибка: Товар недоступен', message: 'Выбранный товар закончился', image: '/assets/images/error/ban.png' } }));
                            }
                        } catch (e) { /* ignore */ }
                        return;
                    }

                    if (vmThis && vmThis.cartStore && typeof vmThis.cartStore.add === 'function') {
                        // pass detected available stock into store so it can enforce limits
                        if (available !== null) product.stock = available;
                        const added = vmThis.cartStore.add(product, qty);
                        if (!added) {
                            // store rejected add (out of stock) — show error toast if available
                            try {
                                if (vmThis && typeof vmThis.showErrorToast === 'function') {
                                    vmThis.showErrorToast({ title: 'Недостаточно на складе', message: `Доступно: ${available ?? '0'}` });
                                }
                            } catch (e) {}
                            return;
                        }
                        // mark recent add
                        try { window.__recent_cart_adds__[String(id)] = Date.now(); } catch (e) {}
                        // show side cart for immediate feedback
                        try { $('.side-cart').addClass('active'); $('.side-cart-closer').addClass('active'); $('body').addClass('side-cart-open'); } catch (e) {}
                    } else {
                        // fallback: update localStorage so other listeners pick it up
                        try {
                            const stored = JSON.parse(localStorage.getItem('cart') || '[]');
                            const newCart = Array.isArray(stored) ? stored.slice() : [];
                            const idx = newCart.findIndex(i => String(i.id) === String(id));
                            if (idx !== -1) newCart[idx].qty = Number(newCart[idx].qty || 0) + qty; else newCart.push({ id: id, qty: qty, title: product.title || '', price: product.price || 0, image: product.image || '' });
                            localStorage.setItem('cart', JSON.stringify(newCart));
                            try { document.dispatchEvent(new CustomEvent('cart-updated', { detail: newCart })); } catch (e) {}
                            try { window.__recent_cart_adds__[String(id)] = Date.now(); } catch (e) {}
                        } catch (e) { console.warn('fallback addcart failed', e); }
                    }
                } catch (err) {
                    console.warn('Global addcart handler failed', err);
                }
            });
        }
        // Ensure page body has top padding equal to header height (fix: content hidden under header)
        try {
            const setBodyPadding = () => {
                try {
                    const el = this.$refs && this.$refs.pageBody ? this.$refs.pageBody : null;
                    if (el) el.style.paddingTop = '0px';
                } catch (e) { /* ignore */ }
            };
            setBodyPadding();
            this._onResizeHeader = () => setBodyPadding();
            window.addEventListener('resize', this._onResizeHeader);
        } catch (e) { /* ignore */ }

        // init pinia cart store
        try {
            this.cartStore = useCartStore();
            // ensure loaded
            if (typeof this.cartStore.load === 'function') this.cartStore.load();
            // expose reference so global jQuery handlers can access the store
            try { if (typeof window !== 'undefined') window.__app_public_layout__ = this; } catch (e) {}
        } catch (e) {
            console.warn('Pinia cart store init failed', e);
        }

        // Listen for cart add events to show toast
        try {
            this.onCartItemAdded = (ev) => {
                try {
                    const d = ev && ev.detail ? ev.detail : null;
                    if (d) this.showToast(d);
                } catch (e) { /* ignore */ }
            };
            if (typeof window !== 'undefined') window.addEventListener('cart-item-added', this.onCartItemAdded);
            // Listen for out-of-stock events to show error toast
            this.onCartItemOutOfStock = (ev) => {
                try {
                    const d = ev && ev.detail ? ev.detail : null;
                    if (d) this.showErrorToast(d);
                } catch (e) { /* ignore */ }
            };
            if (typeof window !== 'undefined') window.addEventListener('cart-item-out-of-stock', this.onCartItemOutOfStock);
            // fallback for older code triggering document event
            this.onCartUpdatedForToast = (ev) => {
                try {
                    const arr = ev && ev.detail ? ev.detail : null;
                    if (Array.isArray(arr)) {
                        // pick last added item
                        const last = arr[arr.length - 1];
                        if (last) this.showToast(last);
                    }
                } catch (e) {}
            };
            document.addEventListener('cart-updated', this.onCartUpdatedForToast);
            // Listen for universal notifications dispatched from pages (e.g. Faq.vue)
            this.onUniversalNotification = (ev) => {
                try {
                    const d = ev && ev.detail ? ev.detail : null;
                    if (!d) return;
                    const type = d.type || (d.success ? 'success' : (d.error ? 'error' : null));
                    if (!type) return;
                    this.showUniversalNotification(type, d);
                } catch (e) { /* ignore */ }
            };
            if (typeof window !== 'undefined') window.addEventListener('universal-notification', this.onUniversalNotification);
        } catch (e) { console.warn('toast listener init failed', e); }

        // init wishlist count and listeners
        try {
            this.updateWishlistCount();
            this.handleStorageChange = (e) => { if (e.key === 'wishlist') this.updateWishlistCount(); };
            this.handleWishlistUpdated = () => this.updateWishlistCount();
            window.addEventListener('storage', this.handleStorageChange);
            document.addEventListener('wishlist-updated', this.handleWishlistUpdated);
            // Listen for updates from pages to set header search input values
            document.addEventListener('search:update', (ev) => {
                try {
                    const q = ev && ev.detail ? (ev.detail.query || '') : '';
                    const inputs = document.querySelectorAll('.header-search__input');
                    inputs.forEach(i => { i.value = q; });
                } catch (e) { /* ignore */ }
            });
        } catch (e) {
            console.warn('Wishlist init failed', e);
        }

        // ScrollToTop behavior: show button on scroll and smooth-scroll on click
        try {
            if (typeof $ !== 'undefined') {
                const $win = $(window);
                const $btn = $('.scrollToTop');
                // ensure hidden initially (global CSS moves it off-screen via transform)
                $btn.removeClass('active');

                // immediate state check (in case page already scrolled)
                try {
                    if ($win.scrollTop && $win.scrollTop() > 300) $btn.addClass('active');
                } catch (e) {}

                // show after 300px scroll — toggle `active` class so global CSS handles animation/position
                const onScrollToTop = function () {
                    try {
                        const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
                        if (y > 300) $btn.addClass('active'); else $btn.removeClass('active');
                    } catch (ee) { console.warn('scrollToTop scroll handler error', ee); }
                };
                // use passive listener to avoid blocking main thread on touch/scroll
                window.addEventListener('scroll', onScrollToTop, { passive: true });

                // store reference on element so we can remove it in unmounted
                $btn.data('onScrollToTopHandler', onScrollToTop);

                if (!$btn.length) console.warn('scrollToTop element not found in DOM');

                // smooth scroll to top
                $(document).on('click.scrollToTop', '.scrollToTop', function (e) {
                    e.preventDefault();
                    $('html, body').animate({ scrollTop: 0 }, 500);
                    return false;
                });
            }
        } catch (e) {
            console.warn('scrollToTop init failed', e);
        }
    }

    ,
    unmounted() {
        try {
            window.removeEventListener('storage', this.handleStorageChange);
        } catch (e) {}
        try {
            document.removeEventListener('wishlist-updated', this.handleWishlistUpdated);
        } catch (e) {}
        try {
            if (typeof $ !== 'undefined') {
                // remove native scroll handler if we attached it
                const $btn = $('.scrollToTop');
                try {
                    const handler = $btn.data && $btn.data('onScrollToTopHandler');
                    if (handler) window.removeEventListener('scroll', handler, { passive: true });
                } catch (e) {}
                $(document).off('click.scrollToTop', '.scrollToTop');
            }
        } catch (e) {}
        try { if (typeof window !== 'undefined') window.__app_public_layout__ = null; } catch (e) {}
        try { if (typeof window !== 'undefined' && this.onCartItemAdded) window.removeEventListener('cart-item-added', this.onCartItemAdded); } catch (e) {}
        try { if (typeof window !== 'undefined' && this.onCartItemOutOfStock) window.removeEventListener('cart-item-out-of-stock', this.onCartItemOutOfStock); } catch (e) {}
        try { if (this.onCartUpdatedForToast) document.removeEventListener('cart-updated', this.onCartUpdatedForToast); } catch (e) {}
        try { if (typeof window !== 'undefined' && this.onUniversalNotification) window.removeEventListener('universal-notification', this.onUniversalNotification); } catch (e) {}
        try { if (this._onResizeHeader) window.removeEventListener('resize', this._onResizeHeader); } catch (e) {}
    }
}
</script>
<style>

</style>