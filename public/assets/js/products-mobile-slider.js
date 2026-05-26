/* products-mobile-slider.js
   Инициализирует мобильный слайдер для блока .products-three__inner
*/
(function () {
    var sliderSelector = '.products-three__inner';
    var initialized = false;

    function shouldInit() {
        return (window.innerWidth || document.documentElement.clientWidth) <= 768;
    }

    function initSlider() {
        var $el = window.jQuery ? window.jQuery(sliderSelector) : null;
        if (!$el || !$el.length) return;

        if (shouldInit() && !initialized) {
            try {
                $el.slick({
                    slidesToShow: 1.15,
                    slidesToScroll: 1,
                    infinite: true, // включаем бесконечное пролистывание
                    arrows: true, // показываем стрелки на мобильных
                    dots: false,
                    centerMode: false,
                    adaptiveHeight: true,
                    mobileFirst: true,
                    speed: 400,
                    cssEase: 'cubic-bezier(.2,.8,.2,1)',
                    autoplay: true,
                    autoplaySpeed: 3000,
                    pauseOnHover: true
                });
                initialized = true;
            } catch (e) {
                // slick not available or init failed
                console && console.warn && console.warn('products-mobile-slider init failed', e);
            }
        } else if (!shouldInit() && initialized) {
            try {
                $el.slick('unslick');
            } catch (e) { }
            initialized = false;
        }
    }

    // debounce resize
    var resizeTimer = null;
    function onResize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(initSlider, 150);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            initSlider();
            window.addEventListener('resize', onResize);
        });
    } else {
        initSlider();
        window.addEventListener('resize', onResize);
    }
})();
