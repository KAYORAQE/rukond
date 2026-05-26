/* header-sticky.js
   Скрипт вычисляет высоту видимого хедера и записывает её в
   CSS-переменную --mobile-header-height, чтобы избежать перекрытия
   фиксированного хедера с контентом на мобильных устройствах.
*/
(function () {
  'use strict';
  var MOBILE_BREAKPOINT = 992; // px

  function queryHeader() {
    return document.querySelector('.header-style-3 .mobile-menu') || document.querySelector('header, .main-header, .site-header, .top-header, .header');
  }

  var headerEl = null;
  var secondElement = null;
  var headerHeight = 0;
  var lastKnownScrollY = 0;
  var lastScrollY = 0;
  var ticking = false;
  var isHidden = false;
  
  function updateSecondElement() {
    if (!headerEl) return;
    secondElement = headerEl.nextElementSibling || null;
  }

  function updateHeaderHeight() {
    headerEl = queryHeader();
    if (!headerEl) return;
    headerHeight = headerEl.offsetHeight || 0;
    updateSecondElement();
    // (это может случиться если скрипт выполнился до полной отрисовки или до загрузки шрифтов)
    if (headerHeight && headerHeight > 8) {
      document.documentElement.style.setProperty('--mobile-header-height', headerHeight + 'px');
      document.documentElement.style.setProperty('--header-height', headerHeight + 'px');
    }
  }

  function showHeader() {
    if (!isHidden) return;
    isHidden = false;
    document.body.classList.remove('header-hidden');
    // вернуть переменную отступа
    // padding оставляем неизменной (чтобы не дергать контент)
  }

  function hideHeader() {
    if (isHidden) return;
    isHidden = true;
    document.body.classList.add('header-hidden');
  }

  function handleScroll(now) {
    var current = now;
    // Если класс отключения поведения поставлен — показываем хедер и выходим
    if (document.body.classList.contains('no-sticky-header')) {
      showHeader();
      lastScrollY = current;
      return;
    }

    var delta = current - lastScrollY;
    // Игнорируем мелкие дрожания
    if (Math.abs(delta) < 6) {
      lastScrollY = current;
      return;
    }

    // Если вверху страницы — всегда показываем
    if (current <= 0) {
      showHeader();
      lastScrollY = current;
      return;
    }

    // Если второй элемент скроллится под меню, скрываем mobile-menu плавно.
    var secondCrossed = false;
    if (secondElement && typeof secondElement.getBoundingClientRect === 'function') {
      try {
        secondCrossed = secondElement.getBoundingClientRect().top <= headerHeight + 2;
      } catch (e) {
        secondCrossed = false;
      }
    }

    if (current > lastScrollY && (secondCrossed || current > headerHeight + 10)) {
      hideHeader();
    } else if (current < lastScrollY) {
      // Показ при скролле вверх
      showHeader();
    } else if (!secondCrossed && current <= headerHeight + 10) {
      showHeader();
    }

    lastScrollY = current;
  }

  function onScroll() {
    lastKnownScrollY = window.scrollY || window.pageYOffset || 0;
    if (!ticking) {
      window.requestAnimationFrame(function () {
        handleScroll(lastKnownScrollY);
        ticking = false;
      });
      ticking = true;
    }
  }

  // Обновляем при загрузке и ресайзе
  // Попробуем установить высоту сразу при исполнении скрипта (быстрая компенсация до load)
  try { updateHeaderHeight(); } catch (e) { /* ignore */ }

  window.addEventListener('load', function () {
    updateHeaderHeight();
    lastScrollY = window.scrollY || window.pageYOffset || 0;
    // initial visibility
    showHeader();
  }, { passive: true });

  window.addEventListener('resize', function () {
    updateHeaderHeight();
    // если ширина экрана стала больше мобильной, гарантируем показ
    if (window.innerWidth > MOBILE_BREAKPOINT) showHeader();
  });

  // Добавляем слушатель скролла (легковесно, с rAF)
  window.addEventListener('scroll', onScroll, { passive: true });

  // Наблюдаем за изменениями DOM, чтобы подстроиться, если хедер меняет размер (например, меню раскрывается)
  var observer = new MutationObserver(function () { updateHeaderHeight(); });
  observer.observe(document.body, { childList: true, subtree: true, attributes: true });

  // Тригер один раз через небольшой таймаут для SPA-изменений
  setTimeout(function () { updateHeaderHeight(); }, 250);

})();
