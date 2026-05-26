import $ from 'jquery';
import 'slick-carousel';
import 'magnific-popup';
import { WOW } from 'wowjs';

// expose WOW to window for scripts that expect global
if (typeof window !== 'undefined' && typeof WOW !== 'undefined') {
  window.WOW = WOW;
}

// theme-init.js — объединённая инициализация плагинов для вызова после Inertia
export function initTheme() {
  try {
    // WOW.js — Singleton + sync для Inertia SPA
    try {
      if (typeof WOW !== 'undefined') {
        if (!window.wowInstance) {
          // live:true чтобы отслеживать динамически добавляемые элементы
          window.wowInstance = new WOW({ live: true });
          window.wowInstance.init();
        } else if (typeof window.wowInstance.sync === 'function') {
          window.wowInstance.sync();
        }
      }
    } catch (e) {
      // игнорируем ошибку WOW
    }

    // jQuery-плагины
    if (typeof window !== 'undefined' && window.jQuery) {
      const $ = window.jQuery;

      // Минимальная унификация: используем .not('.slick-initialized') чтобы избежать повторной инициализации
      // Banner slider
      const $banner = $('.banner-slide3.slick');
      if ($banner.length && typeof $banner.slick === 'function') {
        $banner.not('.slick-initialized').slick({ slidesToShow: 1, slidesToScroll: 1, arrows: true, dots: false, autoplay: true, autoplaySpeed: 4000 });
      }

      // Category slider
      const $cat = $('.catagory-slider');
      if ($cat.length && typeof $cat.slick === 'function') {
        if (false) {
          $cat.not('.slick-initialized').slick({
            slidesToShow: 6,
            slidesToScroll: 1,
            arrows: false,
            dots: false,
            autoplay: false,
            responsive: [
              { breakpoint: 1200, settings: { slidesToShow: 5 } },
              { breakpoint: 992, settings: { slidesToShow: 4 } },
              { breakpoint: 768, settings: { slidesToShow: 3, arrows: true } },
              { breakpoint: 576, settings: { slidesToShow: 2, arrows: true } }
            ]
          });
        }
      }

      // Product small sliders (thumbnails)
      if (false) {
        const $sliderNav = $('.slider-nav');
        const $bigFor = $('.big-product.slider-for');
        if ($sliderNav.length && typeof $sliderNav.slick === 'function') {
          $sliderNav.not('.slick-initialized').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            asNavFor: '.big-product.slider-for',
            focusOnSelect: true,
            arrows: false,
            dots: false,
            infinite: false,
            swipe: false,
            draggable: false,
            touchMove: false,
            responsive: [
              { breakpoint: 768, settings: { slidesToShow: 4 } },
              { breakpoint: 576, settings: { slidesToShow: 4 } }
            ]
          });
        }
        if ($bigFor.length && typeof $bigFor.slick === 'function') {
          $bigFor.not('.slick-initialized').slick({ slidesToShow: 1, slidesToScroll: 1, arrows: true, asNavFor: '.slider-nav', dots: false, prevArrow: '<button type="button" class="slick-prev"><i class="fa fa-angle-left"></i></button>', nextArrow: '<button type="button" class="slick-next"><i class="fa fa-angle-right"></i></button>' });
        }
      }

      if (false) {
        const $productNav = $('.product-slicknav');
        if ($productNav.length && typeof $productNav.slick === 'function') {
          $productNav.not('.slick-initialized').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            arrows: true,
            dots: false,
            infinite: false,
            swipe: false,
            draggable: false,
            touchMove: false,
            responsive: [
              { breakpoint: 992, settings: { slidesToShow: 4 } },
              { breakpoint: 768, settings: { slidesToShow: 4 } },
              { breakpoint: 576, settings: { slidesToShow: 4 } }
            ]
          });
        }
      }

      // MagnificPopup — inline, video, gallery
      if ($('.popup_link').length && typeof $.fn.magnificPopup === 'function') {
        $('.popup_link').magnificPopup({ type: 'inline', midClick: true, mainClass: 'mfp-fade' });
      }
      if ($('.video-popup').length && typeof $.fn.magnificPopup === 'function') {
        $('.video-popup').magnificPopup({ type: 'iframe' });
      }
      if ($('.insta-slider').length && typeof $.fn.magnificPopup === 'function') {
        $('.insta-slider').magnificPopup({ delegate: 'a', type: 'image', gallery: { enabled: true } });
      }

      // On mobile, ensure slick prev/next use flaticon icons like desktop
      try {
        if (window.innerWidth && window.innerWidth <= 768) {
          $('.slick-prev').each(function () {
            const $btn = $(this);
            // if it already contains a flaticon icon, skip
            if ($btn.find('i.flaticon-left-arrow-1').length) return;
            $btn.html('<i class="flaticon-left-arrow-1"></i>');
            $btn.addClass('slick-arrow');
          });
          $('.slick-next').each(function () {
            const $btn = $(this);
            if ($btn.find('i.flaticon-next-1').length) return;
            $btn.html('<i class="flaticon-next-1"></i>');
            $btn.addClass('slick-arrow');
          });
        }
      } catch (e) {}

      // Also observe DOM mutations on mobile to handle sliders initialized later
      try {
        if (window.innerWidth && window.innerWidth <= 768 && typeof MutationObserver !== 'undefined') {
          const ensureIcons = (el) => {
            try {
              const $el = $(el);
              if ($el.hasClass('slick-prev') && !$el.find('i.flaticon-left-arrow-1').length) {
                $el.html('<i class="flaticon-left-arrow-1"></i>');
                $el.addClass('slick-arrow');
              }
              if ($el.hasClass('slick-next') && !$el.find('i.flaticon-next-1').length) {
                $el.html('<i class="flaticon-next-1"></i>');
                $el.addClass('slick-arrow');
              }
            } catch (e) {}
          };

          // initial pass for any existing buttons (including inside .container.auto-container)
          document.querySelectorAll('.slick-prev, .slick-next').forEach(node => ensureIcons(node));

          const mo = new MutationObserver(mutations => {
            for (const m of mutations) {
              if (!m.addedNodes) continue;
              m.addedNodes.forEach(n => {
                if (!(n instanceof HTMLElement)) return;
                if (n.matches && (n.matches('.slick-prev') || n.matches('.slick-next'))) {
                  ensureIcons(n);
                }
                // also check descendants
                n.querySelectorAll && n.querySelectorAll('.slick-prev, .slick-next').forEach(d => ensureIcons(d));
              });
            }
          });
          mo.observe(document.body, { childList: true, subtree: true });
        }
      } catch (e) {}
    }
  } catch (e) {
    // не ломаем приложение, логируем для отладки
    // console.warn('initTheme error', e);
  }
}

// Экспортируем глобально для совместимости со скриптами без сборки
if (typeof window !== 'undefined') {
  window.initTheme = initTheme;
  if (typeof document !== 'undefined') {
    document.addEventListener('inertia:finish', () => { try { initTheme(); } catch (e) {} });
    document.addEventListener('DOMContentLoaded', () => { try { initTheme(); } catch (e) {} });
  }
}
