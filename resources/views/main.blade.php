<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Русская Кондитери — интернет-магазин натуральных фрипсов, конфет и сладостей ручной работы с доставкой по России.">
    <meta name="keywords" content="фрипсы, конфеты, сладости, десерты, кондитерская, натуральные сладости, пастила, фруктовые чипсы">
    <meta property="og:type" content="website">
    <meta property="og:title" content="Русская Кондитери">
    <meta property="og:description" content="Фрипсы, конфеты и сладости ручной работы">
    <meta property="og:image" content="{{ asset('assets/images/logo/logo-2.png') }}">
    <meta property="og:url" content="{{ url('/') }}">
    <meta property="og:locale" content="ru_RU">
    <title>Русская Кондитери - Сладости и Фрипсы ручной работы</title>

    <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('assets/images/logo/favicon-32x32.png') }}">
    <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('assets/images/logo/favicon-16x16.png') }}">

    <link rel="canonical" href="{{ url()->current() }}">

    <!-- Bootstrap -->
    <link rel="stylesheet" href="{{ asset('assets/css/bootstrap.5.1.1.min.css') }}">

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

    <!-- Plugins -->
    <link rel="stylesheet" href="{{ asset('assets/fonts/flaticon.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/plugin/slick.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/plugin/jquery-ui.min.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/plugin/magnific-popup.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/plugin/nice-select.v1.0.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/plugin/animate.css') }}">

    <!-- Основная тема -->
    <link rel="stylesheet" href="{{ asset('assets/css/style.css') }}">

    <!-- ТВОИ СТИЛИ -->
    <link rel="stylesheet" href="{{ asset('assets/css/custom.css') }}">
    <link rel="apple-touch-icon" href="{{ asset('assets/images/logo/logo-2.png') }}">
    
    @routes
    @inertiaHead

</head>

<body>

<div class="main-content">
    <a href="#0" class="scrollToTop"><i class="flaticon-up-arrow"></i></a>

    @inertia
</div>

<!-- JS -->

<script src="{{ asset('assets/js/jquery.v3.6.0.min.js') }}"></script>
<script src="{{ mix('js/app.js') }}" defer></script>
<script src="{{ asset('assets/js/popper.v2.9.3.min.js') }}"></script>
<script src="{{ asset('assets/js/bootstrap.v5.1.1.min.js') }}"></script>
<script src="{{ asset('assets/js/plugin/jquery-ui.min.js') }}"></script>
<script src="{{ asset('assets/js/plugin/jarallax.min.js') }}"></script>
<script src="{{ asset('assets/js/plugin/isotope.js') }}"></script>
<script src="{{ asset('assets/js/plugin/slick.min.js') }}"></script>
<script src="{{ asset('assets/js/plugin/jquery.magnific-popup.min.js') }}"></script>
<script src="{{ asset('assets/js/plugin/tweenMax.min.js') }}"></script>
<script src="{{ asset('assets/js/plugin/nice-select.v1.0.min.js') }}"></script>
<!-- WOW.js is loaded via npm and bundled into mix('js/app.js') -->
<script src="{{ asset('assets/js/plugin/jquery.countdown.min.js') }}"></script>
<script src="{{ asset('assets/js/main.js') }}"></script>

<script src="{{ asset('assets/js/header-sticky.js') }}"></script>
<script src="{{ asset('assets/js/products-mobile-slider.js') }}"></script>

</body>

</html>