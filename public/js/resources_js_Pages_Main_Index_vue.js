"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_Pages_Main_Index_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/PublicLayout.vue?vue&type=script&lang=js"
/*!***************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/PublicLayout.vue?vue&type=script&lang=js ***!
  \***************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _stores_cart__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../stores/cart */ "./resources/js/stores/cart.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: "PublicLayout",
  components: {},
  data: function data() {
    return {
      cartStore: null,
      wishlistCount: 0,
      // universal notifications queue (support multiple simultaneous)
      universalNotifications: [],
      // each: { id, type, title, message, image, timerId }
      // toast state
      toastVisible: false,
      toastProduct: {
        id: '',
        title: '',
        qty: 0,
        price: 0,
        image: ''
      },
      toastTimerId: null,
      // error toast state (out of stock)
      errorToastVisible: false,
      errorToastData: {
        title: '',
        subtitle: '',
        message: '',
        image: ''
      },
      errorToastTimerId: null
    };
  },
  computed: {
    isAuthenticated: function isAuthenticated() {
      try {
        var p = this.$page && this.$page.props ? this.$page.props : typeof window !== 'undefined' ? window.page && window.page.props : null;
        if (!p) return false;
        return Boolean(p.auth && p.auth.user || p.user);
      } catch (e) {
        return false;
      }
    },
    userName: function userName() {
      try {
        var p = this.$page && this.$page.props ? this.$page.props : typeof window !== 'undefined' ? window.page && window.page.props : null;
        if (!p) return '';
        return p.auth && p.auth.user && (p.auth.user.name || p.auth.user.email) || p.user && (p.user.name || p.user.email) || '';
      } catch (e) {
        return '';
      }
    },
    cartProducts: function cartProducts() {
      return this.cartStore ? this.cartStore.products : [];
    },
    cartCount: function cartCount() {
      return this.cartStore ? this.cartStore.products.reduce(function (s, p) {
        return s + (Number(p.qty) || 0);
      }, 0) : 0;
    },
    cartTotals: function cartTotals() {
      return this.cartStore ? this.cartStore.totals : {
        subtotal: 0,
        shipping: 0,
        total: 0
      };
    },
    isWishlistActive: function isWishlistActive() {
      try {
        return typeof window !== 'undefined' && window.location && String(window.location.pathname).startsWith('/wishlist');
      } catch (e) {
        return false;
      }
    },
    currentYear: function currentYear() {
      try {
        return new Date().getFullYear();
      } catch (e) {
        return 2025;
      }
    }
  },
  methods: {
    onHeaderSearchSubmit: function onHeaderSearchSubmit(e) {
      try {
        var input = e.target.querySelector('.header-search__input');
        var query = input ? (input.value || '').trim() : '';
        var currentPath = typeof window !== 'undefined' && window.location ? String(window.location.pathname) : '';

        // If already on /products — emit event so Products.vue will fetch and update.
        if (currentPath && currentPath.startsWith('/products')) {
          document.dispatchEvent(new CustomEvent('site-search', {
            detail: {
              query: query
            }
          }));
          // Update URL query without reloading so link is shareable
          try {
            history.replaceState({}, '', "/products".concat(query ? '?search=' + encodeURIComponent(query) : ''));
          } catch (e) {}
          return;
        }

        // If the form lives inside the mobile menu (or on small screens) perform a full redirect
        var inMobileMenu = e && e.target && typeof e.target.closest === 'function' && e.target.closest('.menu-info');
        var smallScreen = typeof window !== 'undefined' && window.innerWidth && window.innerWidth < 992;
        if (inMobileMenu || smallScreen) {
          if (typeof window !== 'undefined') {
            window.location.href = "/products".concat(query ? '?search=' + encodeURIComponent(query) : '');
          }
          return;
        }

        // Otherwise navigate to /products with search param (Inertia-aware if available)
        if (this && this.$inertia && typeof this.$inertia.get === 'function') {
          this.$inertia.get('/products', {
            search: query
          }, {
            preserveState: false,
            preserveScroll: true
          });
        } else if (typeof window !== 'undefined') {
          window.location.href = "/products".concat(query ? '?search=' + encodeURIComponent(query) : '');
        }
      } catch (err) {
        console.warn('header search submit failed', err);
      }
    },
    onReviewsClick: function onReviewsClick() {
      try {
        var currentPath = typeof window !== 'undefined' && window.location ? String(window.location.pathname) : '';
        // If already on home page, just scroll
        if (currentPath === '/' || currentPath === '') {
          try {
            var el = document.querySelector('.review-one.pt-60.pb-60');
            if (el) {
              var header = document.querySelector('header.header-style-3');
              var offset = header ? header.offsetHeight + 10 : 0;
              var top = el.getBoundingClientRect().top + window.pageYOffset - offset;
              window.scrollTo({
                top: top,
                behavior: 'smooth'
              });
            }
          } catch (e) {
            console.warn('scroll to reviews failed', e);
          }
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
    onFooterProfileClick: function onFooterProfileClick() {
      try {
        if (this.isAuthenticated) {
          var dest = typeof route === 'function' ? route('profile.index') : '/profile';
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
    updateWishlistCount: function updateWishlistCount() {
      try {
        if (typeof window === 'undefined') return;
        var raw = window.localStorage.getItem('wishlist');
        if (!raw) {
          this.wishlistCount = 0;
          return;
        }
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) this.wishlistCount = parsed.length;else if (_typeof(parsed) === 'object' && parsed !== null) this.wishlistCount = Object.keys(parsed).length;else this.wishlistCount = 0;
      } catch (e) {
        this.wishlistCount = 0;
      }
    },
    // storage event handler placeholder (will be set in mounted)
    handleStorageChange: function handleStorageChange() {},
    // custom event handler placeholder (will be set in mounted)
    handleWishlistUpdated: function handleWishlistUpdated() {},
    resolveImg: function resolveImg(url) {
      if (!url) return '/assets/images/placeholder.png';
      if (typeof url !== 'string') return '/assets/images/placeholder.png';
      var trimmed = url.trim();
      if (trimmed.startsWith('http') || trimmed.startsWith('/')) return trimmed;
      if (trimmed.startsWith('storage/')) return "/".concat(trimmed.replace(/^\/+/, ''));
      if (trimmed.startsWith('assets/')) return "/".concat(trimmed.replace(/^\/+/, ''));
      if (trimmed.startsWith('images/')) return "/assets/images/shop/".concat(trimmed.replace(/^images\//, ''));
      if (!trimmed.includes('/')) {
        return "/storage/images/".concat(trimmed);
      }
      return "/assets/images/shop/".concat(trimmed.replace(/^\/+/, ''));
    },
    formatMoney: function formatMoney(val) {
      if (val === null || val === undefined || val === '') return '';
      var n = Number(val);
      if (!Number.isFinite(n)) return String(val);
      return n.toFixed(2) + ' ₽';
    },
    removeItem: function removeItem(p) {
      if (!this.cartStore) return;
      this.cartStore.remove(p.id);
    },
    showToast: function showToast(prod) {
      var _this = this;
      try {
        this.toastProduct = Object.assign({
          id: '',
          title: '',
          qty: 0,
          price: 0,
          image: ''
        }, prod || {});
        // If an error toast is visible, hide it immediately and clear its timer
        if (this.errorToastVisible) {
          this.errorToastVisible = false;
          if (this.errorToastTimerId) {
            clearTimeout(this.errorToastTimerId);
            this.errorToastTimerId = null;
          }
        }
        // Ensure quantity reflects the actual cart quantity for this product (if store available)
        try {
          if (this.cartStore && this.toastProduct && this.toastProduct.id !== undefined && this.toastProduct.id !== null) {
            var found = (this.cartStore.products || []).find(function (p) {
              return String(p.id) === String(_this.toastProduct.id);
            });
            if (found && found.qty !== undefined && found.qty !== null) {
              this.toastProduct.qty = Number(found.qty) || this.toastProduct.qty || 1;
            }
          }
        } catch (ee) {/* ignore */}
        this.toastVisible = true;
        // clear existing timer
        if (this.toastTimerId) clearTimeout(this.toastTimerId);
        // auto-hide after 4s
        this.toastTimerId = setTimeout(function () {
          _this.hideToast();
          _this.toastTimerId = null;
        }, 4000);
      } catch (e) {
        console.warn('showToast failed', e);
      }
    },
    showErrorToast: function showErrorToast(data) {
      var _this2 = this;
      try {
        this.errorToastData = Object.assign({
          title: 'Ошибка',
          subtitle: '',
          message: '',
          image: '/assets/images/error/ban.png'
        }, data || {});
        // If a regular toast is visible, hide it immediately and clear its timer
        if (this.toastVisible) {
          this.toastVisible = false;
          if (this.toastTimerId) {
            clearTimeout(this.toastTimerId);
            this.toastTimerId = null;
          }
        }
        this.errorToastVisible = true;
        if (this.errorToastTimerId) clearTimeout(this.errorToastTimerId);
        this.errorToastTimerId = setTimeout(function () {
          _this2.hideErrorToast();
          _this2.errorToastTimerId = null;
        }, 4000);
      } catch (e) {
        console.warn('showErrorToast failed', e);
      }
    },
    // Universal notification API (queue)
    showUniversalNotification: function showUniversalNotification(type, data) {
      var _this3 = this;
      try {
        var defaults = {
          success: {
            title: 'Успех',
            message: 'Ваш вопрос отправлен — ответим в ближайшее время',
            image: '/assets/images/shop/add.png'
          },
          error: {
            title: 'Ошибка',
            message: 'Не удалось отправить вопрос. Попробуйте позже.',
            image: '/assets/images/error/ban.png'
          }
        };
        var base = defaults[type] || {
          title: '',
          message: '',
          image: ''
        };

        // If existing universal notifications exist, mark them inactive immediately
        // so the new notification can appear without waiting for their removal.
        try {
          var existing = this.universalNotifications || [];
          existing.forEach(function (n) {
            try {
              if (n.timerId) {
                clearTimeout(n.timerId);
                n.timerId = null;
              }
            } catch (e) {}
            try {
              n.active = false;
            } catch (e) {}
          });
        } catch (e) {}
        var item = Object.assign({
          id: String(Date.now()) + '-' + Math.random().toString(36).slice(2),
          type: type,
          active: true
        }, base, data || {});
        // push to queue and activate immediately so it shows without delay
        this.universalNotifications.push(item);
        // Auto-hide after timeout (default 4000ms). Can be overridden by passing `timeout` in data.
        var timeout = item.timeout !== undefined && item.timeout !== null ? Number(item.timeout) : 4000;
        if (timeout > 0) {
          var tid = setTimeout(function () {
            try {
              _this3.hideUniversalNotification(item.id);
            } catch (e) {}
          }, timeout);
          // attach timer id so hideUniversalNotification can clear it if user closes early
          try {
            var idx = this.universalNotifications.findIndex(function (n) {
              return n.id === item.id;
            });
            if (idx !== -1) this.universalNotifications[idx].timerId = tid;
          } catch (e) {}
        }
      } catch (e) {
        console.warn('showUniversalNotification failed', e);
      }
    },
    isNavActive: function isNavActive(href) {
      try {
        if (typeof window === 'undefined') return false;
        var path = window.location && window.location.pathname ? String(window.location.pathname) : '';
        if (!path) return false;
        if (href === '/') return path === '/' || path === '';
        return path === href || path.startsWith(href + '/') || path.startsWith(href);
      } catch (e) {
        return false;
      }
    },
    hideUniversalNotification: function hideUniversalNotification(id) {
      var _this4 = this;
      try {
        if (!id) return;
        var idx = this.universalNotifications.findIndex(function (n) {
          return n.id === id;
        });
        if (idx === -1) return;
        var found = this.universalNotifications[idx];
        try {
          if (found.timerId) {
            clearTimeout(found.timerId);
            found.timerId = null;
          }
        } catch (e) {}

        // If already hidden, remove immediately
        if (!found.active) {
          this.universalNotifications.splice(idx, 1);
          return;
        }

        // Start hide animation by clearing active flag
        try {
          this.universalNotifications[idx].active = false;
        } catch (e) {}

        // Remove from array after CSS transition (~300ms)
        setTimeout(function () {
          try {
            var i = _this4.universalNotifications.findIndex(function (n) {
              return n.id === id;
            });
            if (i !== -1) _this4.universalNotifications.splice(i, 1);
          } catch (e) {}
        }, 320);
      } catch (e) {
        console.warn('hideUniversalNotification failed', e);
      }
    },
    hideErrorToast: function hideErrorToast() {
      try {
        this.errorToastVisible = false;
        if (this.errorToastTimerId) {
          clearTimeout(this.errorToastTimerId);
          this.errorToastTimerId = null;
        }
      } catch (e) {
        console.warn('hideErrorToast failed', e);
      }
    },
    hideToast: function hideToast() {
      try {
        this.toastVisible = false;
        if (this.toastTimerId) {
          clearTimeout(this.toastTimerId);
          this.toastTimerId = null;
        }
      } catch (e) {
        console.warn('hideToast failed', e);
      }
    },
    onSideCartCheckoutClick: function onSideCartCheckoutClick() {
      try {
        // close side cart UI if jQuery available
        if (typeof window !== 'undefined' && window.$) {
          window.$('.side-cart').removeClass('active');
          window.$('.side-cart-closer').removeClass('active');
          window.$('body').removeClass('side-cart-open');
        }
        var currentPath = typeof window !== 'undefined' && window.location ? String(window.location.pathname) : '';
        // If already on cart page, trigger checkout action in Cart page
        if (currentPath && currentPath.startsWith('/cart')) {
          try {
            document.dispatchEvent(new CustomEvent('checkout:trigger'));
          } catch (e) {/* ignore */}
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
  mounted: function mounted() {
    var _this5 = this;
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
          var $el = $(this);
          var id = Number($el.data('id')) || null;
          if (!id) return;

          // Try to collect richer product data from the surrounding product card DOM
          var $card = $el.closest('.products-three-single, .product-grid-two, .items, .product-card');
          var img = ($card.find('img.first-img').first().attr('src') || $card.find('img').first().attr('src') || '').trim();
          var title = ($card.find('h5 a').first().text() || $card.find('.title h6').first().text() || '').trim();
          if (!title) title = ($card.find('.products-three-single-content h5').first().text() || '').trim();

          // Extract price as number from the nearest price element
          var price = 0;
          try {
            var priceText = ($card.find('.products-three-single-content p').first().text() || $card.find('.product-grid-two-content p').first().text() || '').trim();
            var m = priceText.match(/[\d\s\.,]+/);
            if (m && m[0]) {
              var cleaned = m[0].replace(/\s+/g, '').replace(',', '.').replace('₽', '').trim();
              var n = parseFloat(cleaned);
              if (!isNaN(n)) price = n;
            }
          } catch (e) {
            price = 0;
          }

          // Try to detect availability as a numeric stock value or explicit 'Нет в наличии'
          var stock = null;
          try {
            // 1) button/link level attributes
            var dataStock = $el.data && $el.data('stock');
            var attrStock = $el.attr && $el.attr('data-stock');
            var dataAvailable = $el.data && $el.data('available');
            var rawBtn = dataStock !== undefined && dataStock !== null ? String(dataStock) : attrStock !== undefined && attrStock !== null ? String(attrStock) : dataAvailable !== undefined && dataAvailable !== null ? String(dataAvailable) : null;
            if (rawBtn) {
              var m0 = String(rawBtn).match(/(\d+)/);
              if (m0 && m0[1]) stock = Number(m0[1]);else if (/нет в наличии|out of stock|no stock/i.test(rawBtn)) stock = 0;
            }

            // 2) fallback: look for explicit stock elements inside card
            if (stock === null) {
              var $stockEl = $card.find('[data-stock]').first();
              if (!$stockEl || !$stockEl.length) $stockEl = $card.find('.instock, .stock-qty, .availability, .product-stock').first();
              if ($stockEl && $stockEl.length) {
                var dataAttr = $stockEl.data && $stockEl.data('stock');
                var raw = dataAttr !== undefined && dataAttr !== null ? String(dataAttr) : $stockEl.text() || '';
                if (dataAttr !== undefined && dataAttr !== null) {
                  var _m = String(raw).match(/(\d+)/);
                  if (_m && _m[1]) stock = Number(_m[1]);
                } else {
                  // accept numeric if text contains stock keywords; otherwise keep null
                  var hasKeyword = /в наличии|шт\.?|остат|остаток|available|in stock|pieces|pcs/i.test(String(raw));
                  if (hasKeyword) {
                    var _m2 = String(raw).match(/(\d+)/);
                    if (_m2 && _m2[1]) stock = Number(_m2[1]);else if (/нет в наличии|out of stock|no stock/i.test(String(raw))) stock = 0;
                  }
                }
              }
            }
          } catch (e) {
            stock = null;
          }

          // Normalize image URL: strip current origin so stored path is server-relative when possible
          var image_url = img || '/assets/images/placeholder.png';
          try {
            if (typeof window !== 'undefined' && window.location && image_url) {
              var origin = window.location.origin || '';
              if (origin && image_url.startsWith(origin)) {
                image_url = image_url.slice(origin.length) || '/';
              }
            }
          } catch (e) {
            // ignore normalization errors
          }
          var item = {
            id: id,
            title: title || 'Product',
            price: Number(price) || 0,
            image_url: image_url,
            stock: stock,
            qty: 1
          };

          // Read existing wishlist from localStorage and merge
          var parsed = [];
          try {
            parsed = JSON.parse(localStorage.getItem('wishlist') || '[]');
          } catch (err) {
            parsed = [];
          }
          if (!Array.isArray(parsed)) parsed = [];
          var exists = parsed.some(function (i) {
            var _i$id;
            return Number(i && ((_i$id = i.id) !== null && _i$id !== void 0 ? _i$id : i) || i) === id;
          });
          if (!exists) {
            parsed.push(item);
            try {
              localStorage.setItem('wishlist', JSON.stringify(parsed));
            } catch (err) {}
            try {
              document.dispatchEvent(new CustomEvent('wishlist-updated', {
                detail: parsed
              }));
            } catch (err) {}
            try {
              window.dispatchEvent(new CustomEvent('wishlistUpdated', {
                detail: parsed
              }));
            } catch (err) {}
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
          var $btn = $(this);
          var id = $btn.data('id') || $btn.attr('data-id') || null;
          if (!id) return;
          var qty = Number($btn.data('qty') || $btn.attr('data-qty') || 1) || 1;

          // If the same product was added very recently, skip to avoid duplicates
          try {
            var last = window.__recent_cart_adds__ && window.__recent_cart_adds__[String(id)];
            if (last && Date.now() - last < 600) {
              return;
            }
          } catch (ee) {/* ignore */}

          // Attempt to collect product info from nearest card for richer add
          var $card = $btn.closest('.products-three-single, .product-grid-two, .items, .product-card, .product-grid-two__img');
          var product = {
            id: id
          };
          try {
            product.title = ($card.find('h5 a').first().text() || $card.find('.title h6').first().text() || '').trim();
          } catch (e) {}
          try {
            var priceText = ($card.find('.products-three-single-content p').first().text() || $card.find('.product-grid-two-content p').first().text() || '').trim();
            var m = priceText.match(/[\d\s\.,]+/);
            if (m && m[0]) {
              var cleaned = m[0].replace(/\s+/g, '').replace(',', '.').replace('₽', '').trim();
              var n = parseFloat(cleaned);
              if (!isNaN(n)) product.price = n;
            }
          } catch (e) {}
          try {
            product.image = $card.find('img').first().attr('src') || '/assets/images/placeholder.png';
          } catch (e) {
            product.image = '/assets/images/placeholder.png';
          }

          // Use the cartStore reference attached in mounted
          var vmThis = typeof window !== 'undefined' && window.__app_public_layout__ ? window.__app_public_layout__ : null;
          // Try to detect available stock quantity: prefer attributes on the button, then on the card
          var available = null;
          try {
            // 1) check button-level attributes: data-stock, data-available
            var btnDataStock = $btn.data && $btn.data('stock');
            var btnAttrStock = $btn.attr && $btn.attr('data-stock');
            var btnDataAvailable = $btn.data && $btn.data('available');
            var rawBtn = btnDataStock !== undefined && btnDataStock !== null ? String(btnDataStock) : btnAttrStock !== undefined && btnAttrStock !== null ? String(btnAttrStock) : btnDataAvailable !== undefined && btnDataAvailable !== null ? String(btnDataAvailable) : null;
            if (rawBtn) {
              var m0 = String(rawBtn).match(/(\d+)/);
              if (m0 && m0[1]) available = Number(m0[1]);
            }

            // 2) fallback: check common elements inside the card — be conservative when parsing text
            if (available === null) {
              var $stockEl = $card.find('[data-stock]').first();
              if (!$stockEl || !$stockEl.length) $stockEl = $card.find('.stock-qty, .availability, .product-stock').first();
              if ($stockEl && $stockEl.length) {
                var dataAttr = $stockEl.data && $stockEl.data('stock');
                var raw = dataAttr !== undefined && dataAttr !== null ? String(dataAttr) : $stockEl.text() || '';
                // only accept parsed number if there's an explicit data attr or the text contains stock-related keywords
                var hasKeyword = /в наличии|шт\.?|остат|остаток|available|in stock|pieces|pcs/i.test(String(raw));
                if (dataAttr !== undefined && dataAttr !== null) {
                  var _m3 = String(raw).match(/(\d+)/);
                  if (_m3 && _m3[1]) available = Number(_m3[1]);
                } else if (hasKeyword) {
                  var _m4 = String(raw).match(/(\d+)/);
                  if (_m4 && _m4[1]) available = Number(_m4[1]);
                }
              }
            }
          } catch (e) {/* ignore parsing errors */}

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
                window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', {
                  detail: {
                    title: 'Ошибка: Товар недоступен',
                    message: 'Выбранный товар закончился',
                    image: '/assets/images/error/ban.png'
                  }
                }));
              }
            } catch (e) {/* ignore */}
            return;
          }
          if (vmThis && vmThis.cartStore && typeof vmThis.cartStore.add === 'function') {
            // pass detected available stock into store so it can enforce limits
            if (available !== null) product.stock = available;
            var added = vmThis.cartStore.add(product, qty);
            if (!added) {
              // store rejected add (out of stock) — show error toast if available
              try {
                if (vmThis && typeof vmThis.showErrorToast === 'function') {
                  vmThis.showErrorToast({
                    title: 'Недостаточно на складе',
                    message: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E: ".concat(available !== null && available !== void 0 ? available : '0')
                  });
                }
              } catch (e) {}
              return;
            }
            // mark recent add
            try {
              window.__recent_cart_adds__[String(id)] = Date.now();
            } catch (e) {}
            // show side cart for immediate feedback
            try {
              $('.side-cart').addClass('active');
              $('.side-cart-closer').addClass('active');
              $('body').addClass('side-cart-open');
            } catch (e) {}
          } else {
            // fallback: update localStorage so other listeners pick it up
            try {
              var stored = JSON.parse(localStorage.getItem('cart') || '[]');
              var newCart = Array.isArray(stored) ? stored.slice() : [];
              var idx = newCart.findIndex(function (i) {
                return String(i.id) === String(id);
              });
              if (idx !== -1) newCart[idx].qty = Number(newCart[idx].qty || 0) + qty;else newCart.push({
                id: id,
                qty: qty,
                title: product.title || '',
                price: product.price || 0,
                image: product.image || ''
              });
              localStorage.setItem('cart', JSON.stringify(newCart));
              try {
                document.dispatchEvent(new CustomEvent('cart-updated', {
                  detail: newCart
                }));
              } catch (e) {}
              try {
                window.__recent_cart_adds__[String(id)] = Date.now();
              } catch (e) {}
            } catch (e) {
              console.warn('fallback addcart failed', e);
            }
          }
        } catch (err) {
          console.warn('Global addcart handler failed', err);
        }
      });
    }
    // Ensure page body has top padding equal to header height (fix: content hidden under header)
    try {
      var setBodyPadding = function setBodyPadding() {
        try {
          var el = _this5.$refs && _this5.$refs.pageBody ? _this5.$refs.pageBody : null;
          if (el) el.style.paddingTop = '0px';
        } catch (e) {/* ignore */}
      };
      setBodyPadding();
      this._onResizeHeader = function () {
        return setBodyPadding();
      };
      window.addEventListener('resize', this._onResizeHeader);
    } catch (e) {/* ignore */}

    // init pinia cart store
    try {
      this.cartStore = (0,_stores_cart__WEBPACK_IMPORTED_MODULE_0__.useCartStore)();
      // ensure loaded
      if (typeof this.cartStore.load === 'function') this.cartStore.load();
      // expose reference so global jQuery handlers can access the store
      try {
        if (typeof window !== 'undefined') window.__app_public_layout__ = this;
      } catch (e) {}
    } catch (e) {
      console.warn('Pinia cart store init failed', e);
    }

    // Listen for cart add events to show toast
    try {
      this.onCartItemAdded = function (ev) {
        try {
          var d = ev && ev.detail ? ev.detail : null;
          if (d) _this5.showToast(d);
        } catch (e) {/* ignore */}
      };
      if (typeof window !== 'undefined') window.addEventListener('cart-item-added', this.onCartItemAdded);
      // Listen for out-of-stock events to show error toast
      this.onCartItemOutOfStock = function (ev) {
        try {
          var d = ev && ev.detail ? ev.detail : null;
          if (d) _this5.showErrorToast(d);
        } catch (e) {/* ignore */}
      };
      if (typeof window !== 'undefined') window.addEventListener('cart-item-out-of-stock', this.onCartItemOutOfStock);
      // fallback for older code triggering document event
      this.onCartUpdatedForToast = function (ev) {
        try {
          var arr = ev && ev.detail ? ev.detail : null;
          if (Array.isArray(arr)) {
            // pick last added item
            var last = arr[arr.length - 1];
            if (last) _this5.showToast(last);
          }
        } catch (e) {}
      };
      document.addEventListener('cart-updated', this.onCartUpdatedForToast);
      // Listen for universal notifications dispatched from pages (e.g. Faq.vue)
      this.onUniversalNotification = function (ev) {
        try {
          var d = ev && ev.detail ? ev.detail : null;
          if (!d) return;
          var type = d.type || (d.success ? 'success' : d.error ? 'error' : null);
          if (!type) return;
          _this5.showUniversalNotification(type, d);
        } catch (e) {/* ignore */}
      };
      if (typeof window !== 'undefined') window.addEventListener('universal-notification', this.onUniversalNotification);
    } catch (e) {
      console.warn('toast listener init failed', e);
    }

    // init wishlist count and listeners
    try {
      this.updateWishlistCount();
      this.handleStorageChange = function (e) {
        if (e.key === 'wishlist') _this5.updateWishlistCount();
      };
      this.handleWishlistUpdated = function () {
        return _this5.updateWishlistCount();
      };
      window.addEventListener('storage', this.handleStorageChange);
      document.addEventListener('wishlist-updated', this.handleWishlistUpdated);
      // Listen for updates from pages to set header search input values
      document.addEventListener('search:update', function (ev) {
        try {
          var q = ev && ev.detail ? ev.detail.query || '' : '';
          var inputs = document.querySelectorAll('.header-search__input');
          inputs.forEach(function (i) {
            i.value = q;
          });
        } catch (e) {/* ignore */}
      });
    } catch (e) {
      console.warn('Wishlist init failed', e);
    }

    // ScrollToTop behavior: show button on scroll and smooth-scroll on click
    try {
      if (typeof $ !== 'undefined') {
        var $win = $(window);
        var $btn = $('.scrollToTop');
        // ensure hidden initially (global CSS moves it off-screen via transform)
        $btn.removeClass('active');

        // immediate state check (in case page already scrolled)
        try {
          if ($win.scrollTop && $win.scrollTop() > 300) $btn.addClass('active');
        } catch (e) {}

        // show after 300px scroll — toggle `active` class so global CSS handles animation/position
        var onScrollToTop = function onScrollToTop() {
          try {
            var y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
            if (y > 300) $btn.addClass('active');else $btn.removeClass('active');
          } catch (ee) {
            console.warn('scrollToTop scroll handler error', ee);
          }
        };
        // use passive listener to avoid blocking main thread on touch/scroll
        window.addEventListener('scroll', onScrollToTop, {
          passive: true
        });

        // store reference on element so we can remove it in unmounted
        $btn.data('onScrollToTopHandler', onScrollToTop);
        if (!$btn.length) console.warn('scrollToTop element not found in DOM');

        // smooth scroll to top
        $(document).on('click.scrollToTop', '.scrollToTop', function (e) {
          e.preventDefault();
          $('html, body').animate({
            scrollTop: 0
          }, 500);
          return false;
        });
      }
    } catch (e) {
      console.warn('scrollToTop init failed', e);
    }
  },
  unmounted: function unmounted() {
    try {
      window.removeEventListener('storage', this.handleStorageChange);
    } catch (e) {}
    try {
      document.removeEventListener('wishlist-updated', this.handleWishlistUpdated);
    } catch (e) {}
    try {
      if (typeof $ !== 'undefined') {
        // remove native scroll handler if we attached it
        var $btn = $('.scrollToTop');
        try {
          var handler = $btn.data && $btn.data('onScrollToTopHandler');
          if (handler) window.removeEventListener('scroll', handler, {
            passive: true
          });
        } catch (e) {}
        $(document).off('click.scrollToTop', '.scrollToTop');
      }
    } catch (e) {}
    try {
      if (typeof window !== 'undefined') window.__app_public_layout__ = null;
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && this.onCartItemAdded) window.removeEventListener('cart-item-added', this.onCartItemAdded);
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && this.onCartItemOutOfStock) window.removeEventListener('cart-item-out-of-stock', this.onCartItemOutOfStock);
    } catch (e) {}
    try {
      if (this.onCartUpdatedForToast) document.removeEventListener('cart-updated', this.onCartUpdatedForToast);
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && this.onUniversalNotification) window.removeEventListener('universal-notification', this.onUniversalNotification);
    } catch (e) {}
    try {
      if (this._onResizeHeader) window.removeEventListener('resize', this._onResizeHeader);
    } catch (e) {}
  }
});

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Index.vue?vue&type=script&lang=js"
/*!***********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Index.vue?vue&type=script&lang=js ***!
  \***********************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Layouts_PublicLayout_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Layouts/PublicLayout.vue */ "./resources/js/Layouts/PublicLayout.vue");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! axios */ "./node_modules/axios/lib/axios.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var slick_carousel__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! slick-carousel */ "./node_modules/slick-carousel/slick/slick.js");
/* harmony import */ var slick_carousel__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(slick_carousel__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _stores_cart__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../stores/cart */ "./resources/js/stores/cart.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }





/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: "Index",
  props: ['banners', 'homeCategories', 'testimonials', 'products'],
  layout: _Layouts_PublicLayout_vue__WEBPACK_IMPORTED_MODULE_0__["default"],
  mounted: function mounted() {
    var _this = this;
    // If server passed `products` prop, populate local products list from it
    if (this.products && Array.isArray(this.products) && this.products.length) {
      this.populateProductsFromProps();
    }
    // Prepare the list of new arrivals before sliders initialize
    if (typeof this.prepareNewArrivals === 'function') this.prepareNewArrivals();
    // Initialize slider specifically for new arrivals container (ensure horizontal carousel)
    this.$nextTick(function () {
      try {
        var $inner = jquery__WEBPACK_IMPORTED_MODULE_2___default()('.catagory-slider-three .products-three__inner');
        if ($inner.length && typeof $inner.slick === 'function') {
          // Delay initialization slightly to allow layout/styles to settle
          setTimeout(function () {
            try {
              if (!$inner.hasClass('slick-initialized')) {
                $inner.slick({
                  slidesToShow: 5,
                  slidesToScroll: 1,
                  arrows: true,
                  dots: false,
                  prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
                  nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
                  responsive: [{
                    breakpoint: 1600,
                    settings: {
                      slidesToShow: 5
                    }
                  }, {
                    breakpoint: 1200,
                    settings: {
                      slidesToShow: 4
                    }
                  }, {
                    breakpoint: 992,
                    settings: {
                      slidesToShow: 3
                    }
                  }, {
                    breakpoint: 576,
                    settings: {
                      slidesToShow: 1
                    }
                  }]
                });
              } else {
                $inner.slick('refresh');
              }
              // Ensure sizing is correct
              $inner.slick('setPosition');
              // trigger a window resize to help some responsive layouts
              jquery__WEBPACK_IMPORTED_MODULE_2___default()(window).trigger('resize');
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
    this.$nextTick(function () {
      var $banner = jquery__WEBPACK_IMPORTED_MODULE_2___default()('.banner-slide3.slick');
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
    this.$nextTick(function () {
      try {
        var $for = jquery__WEBPACK_IMPORTED_MODULE_2___default()('.big-product.single-product-one.slider-for');
        var $nav = jquery__WEBPACK_IMPORTED_MODULE_2___default()('.product-slicknav.single-product-one-nav.slider-nav');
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
            asNavFor: $nav.length ? '.product-slicknav.single-product-one-nav.slider-nav' : null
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
            responsive: [{
              breakpoint: 768,
              settings: {
                slidesToShow: 4
              }
            }, {
              breakpoint: 480,
              settings: {
                slidesToShow: 4
              }
            }]
          });
        }

        // initialize generic category sliders but exclude .catagory-slider-three
        // because it has a custom inner slider initialized separately to avoid nested slicks
        var $cat = jquery__WEBPACK_IMPORTED_MODULE_2___default()('.catagory-slider').not('.catagory-slider-three');
        if ($cat.length && typeof $cat.slick === 'function') {
          $cat.not('.slick-initialized').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            arrows: true,
            dots: false,
            prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
            nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
            responsive: [{
              breakpoint: 1200,
              settings: {
                slidesToShow: 3
              }
            }, {
              breakpoint: 992,
              settings: {
                slidesToShow: 2
              }
            }, {
              breakpoint: 576,
              settings: {
                slidesToShow: 1
              }
            }]
          });
        }
        var $productSliderMain = jquery__WEBPACK_IMPORTED_MODULE_2___default()('.product-slider-main');
        if ($productSliderMain.length && typeof $productSliderMain.slick === 'function') {
          $productSliderMain.not('.slick-initialized').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: true,
            dots: false,
            prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
            nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
            responsive: [{
              breakpoint: 1200,
              settings: {
                slidesToShow: 3
              }
            }, {
              breakpoint: 992,
              settings: {
                slidesToShow: 2
              }
            }, {
              breakpoint: 576,
              settings: {
                slidesToShow: 1
              }
            }]
          });
        }
        // gallery-two slider (small gallery of images)
        var $galleryTwo = jquery__WEBPACK_IMPORTED_MODULE_2___default()('.gallery-two__slider');
        if ($galleryTwo.length && typeof $galleryTwo.slick === 'function') {
          $galleryTwo.not('.slick-initialized').slick({
            slidesToShow: 5,
            slidesToScroll: 1,
            arrows: true,
            dots: false,
            prevArrow: '<button type="button" class="arrow-back slick-arrow" aria-label="Previous"><i class="flaticon-left-arrow-1"></i></button>',
            nextArrow: '<button type="button" class="arrow-next slick-arrow" aria-label="Next"><i class="flaticon-next-1"></i></button>',
            responsive: [{
              breakpoint: 1200,
              settings: {
                slidesToShow: 4
              }
            }, {
              breakpoint: 992,
              settings: {
                slidesToShow: 3
              }
            }, {
              breakpoint: 576,
              settings: {
                slidesToShow: 2
              }
            }]
          });
        }
        // review-one: testimonials slider may be initialized by global scripts,
        // but in SPA/Vue it can appear after those scripts run — initialize here.
        try {
          var $review = jquery__WEBPACK_IMPORTED_MODULE_2___default()('.reviewOneSlider');
          if ($review.length) {
            if (typeof (jquery__WEBPACK_IMPORTED_MODULE_2___default().fn).owlCarousel === 'function') {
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
                  0: {
                    items: 1
                  },
                  576: {
                    items: 1
                  },
                  768: {
                    items: 2
                  },
                  992: {
                    items: 3
                  }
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
                responsive: [{
                  breakpoint: 992,
                  settings: {
                    slidesToShow: 2
                  }
                }, {
                  breakpoint: 768,
                  settings: {
                    slidesToShow: 2
                  }
                }, {
                  breakpoint: 576,
                  settings: {
                    slidesToShow: 1
                  }
                }]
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
    this.$nextTick(function () {
      var vm = _this;
      jquery__WEBPACK_IMPORTED_MODULE_2___default()(document).off('click', '.addcart').on('click', '.addcart', function (e) {
        e.preventDefault();
        var $btn = jquery__WEBPACK_IMPORTED_MODULE_2___default()(this);
        // Попытка получить id из data-атрибута
        var id = $btn.data('id');
        // Если нет id, пытаемся извлечь уникальную часть из src картинки в карточке
        var $product = $btn.closest('.products-three-single, .products-three__inner');
        if (!id) {
          var imgSrc = $product.find('img').first().attr('src') || '';
          if (imgSrc) {
            // взять имя файла без расширения как fallback-id
            var parts = imgSrc.split('/');
            var filename = parts.length ? parts.pop() : '';
            id = filename ? filename.split('.').slice(0, -1).join('.') : Date.now();
          } else {
            id = Date.now();
          }
        }
        // Количество: сначала из data-qty, затем из поля .qtyValue внутри карточки, иначе 1
        var qty = parseInt($btn.data('qty')) || parseInt($product.find('.qtyValue').val()) || 1;
        if (isNaN(qty) || qty < 1) qty = 1;
        vm.addToCard(id, qty);
      });
    });
    // Prepare new arrivals list
    if (typeof this.prepareNewArrivals === 'function') this.prepareNewArrivals();
    // If arrived with hash #reviews — scroll to reviews section
    try {
      var h = typeof window !== 'undefined' && window.location ? window.location.hash || '' : '';
      if (h === '#reviews') {
        this.$nextTick(function () {
          setTimeout(function () {
            try {
              var el = document.querySelector('.review-one.pt-60.pb-60');
              if (el) {
                var header = document.querySelector('header.header-style-3');
                var offset = header ? header.offsetHeight + 10 : 0;
                var top = el.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                  top: top,
                  behavior: 'smooth'
                });
                // remove hash from URL to avoid persistent state on reload
                try {
                  history.replaceState({}, '', window.location.pathname);
                } catch (e) {}
              }
            } catch (e) {
              console.warn('scroll to #reviews failed', e);
            }
          }, 120);
        });
      }
    } catch (e) {}
  },
  data: function data() {
    return {
      cart: JSON.parse(localStorage.getItem('cart') || '[]'),
      cartStore: null,
      // Static fallback dataset for Новые поступления (used only if no `products` prop)
      allProducts: [{
        id: 101,
        title: 'Данных временно нет',
        price: 0.00,
        image: 'assets/images/home-three/products-1.jpg',
        hover_image: 'assets/images/home-three/products-hover-1.png',
        created_at: '2025-12-09T10:00:00Z',
        category: '-',
        is_new: true,
        discount: '-40%'
      }, {
        id: 102,
        title: 'Данных временно нет',
        price: 0.00,
        image: 'assets/images/home-three/products-1.jpg',
        hover_image: 'assets/images/home-three/products-hover-1.png',
        created_at: '2025-12-10T12:30:00Z',
        category: '-',
        is_new: true
      }, {
        id: 103,
        title: 'Данных временно нет',
        price: 0.00,
        image: 'assets/images/home-three/products-1.jpg',
        hover_image: 'assets/images/home-three/products-hover-1.png',
        created_at: '2025-11-20T08:15:00Z',
        category: '-',
        is_new: false
      }, {
        id: 104,
        title: 'Данных временно нет',
        price: 0.00,
        image: 'assets/images/home-three/products-1.jpg',
        hover_image: 'assets/images/home-three/products-hover-1.png',
        created_at: '2025-12-01T09:00:00Z',
        category: '-',
        is_new: false,
        discount: '-10%'
      }, {
        id: 105,
        title: 'Данных временно нет',
        price: 0.00,
        image: 'assets/images/home-three/products-1.jpg',
        hover_image: 'assets/images/home-three/products-hover-1.png',
        created_at: '2025-12-11T07:45:00Z',
        category: '-',
        is_new: true
      }, {
        id: 106,
        title: 'Данных временно нет',
        price: 0.00,
        image: 'assets/images/home-three/products-1.jpg',
        hover_image: 'assets/images/home-three/products-hover-1.png',
        created_at: '2025-12-02T11:20:00Z',
        category: '-',
        is_new: false
      }, {
        id: 107,
        title: 'Данных временно нет',
        price: 0.00,
        image: 'assets/images/home-three/products-1.jpg',
        hover_image: 'assets/images/home-three/products-hover-1.png',
        created_at: '2025-12-08T14:00:00Z',
        category: '-',
        is_new: false
      }],
      newArrivals: [],
      newsletterEmail: '',
      newsletterAgree: false
    };
  },
  methods: {
    // Map Inertia-provided product objects to the UI product shape
    populateProductsFromProps: function populateProductsFromProps() {
      var _this2 = this;
      try {
        var items = Array.isArray(this.products) ? this.products : [];
        var mapped = items.map(function (p) {
          var _ref, _ref2, _p$stock;
          // p may be a plain object from Laravel; map commonly used fields
          // Prefer appended `image_url` from model, then product_images, then preview_image
          var rawImage = p.image_url || p.image || (p.product_images && p.product_images[0] ? p.product_images[0].image_url : null) || p.preview_image || null;
          var image = _this2.normalizeImagePath(rawImage);
          return {
            id: p.id || p.product_id || null,
            title: p.title || p.name || p.product_name || '',
            price: p.price || p.amount || 0,
            image: image,
            stock: (_ref = (_ref2 = (_p$stock = p.stock) !== null && _p$stock !== void 0 ? _p$stock : p.count) !== null && _ref2 !== void 0 ? _ref2 : p.quantity) !== null && _ref !== void 0 ? _ref : null,
            hover_image: image,
            created_at: p.created_at || p.createdAt || null,
            category: p.category && (p.category.title || p.category.name) || p.category_name || '',
            is_new: false,
            discount: p.discount || null
          };
        }).filter(Boolean);
        if (mapped.length) {
          // attach badge to mapped products
          mapped.forEach(function (m) {
            try {
              var b = _this2.getBadge ? _this2.getBadge(m) : null;
              if (b) {
                var _b$label;
                m.badge = (_b$label = b.label) !== null && _b$label !== void 0 ? _b$label : String(b);
                m.badge_obj = b;
              } else if (m.badge && _typeof(m.badge) === 'object') {
                var _m$badge$label;
                m.badge_obj = m.badge;
                m.badge = (_m$badge$label = m.badge.label) !== null && _m$badge$label !== void 0 ? _m$badge$label : String(m.badge);
              }
            } catch (e) {}
          });
          this.allProducts = mapped;
        }
      } catch (e) {
        console && console.warn && console.warn('populateProductsFromProps failed', e);
      }
    },
    // Normalize various stored image values into a URL usable in <img src>
    normalizeImagePath: function normalizeImagePath(raw) {
      if (!raw) return null;
      if (typeof raw !== 'string') return null;
      var trimmed = raw.trim();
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
    prepareNewArrivals: function prepareNewArrivals() {
      var _this3 = this;
      try {
        var arr = Array.isArray(this.allProducts) ? this.allProducts.slice() : [];
        arr.sort(function (a, b) {
          var ta = a.created_at ? new Date(a.created_at).getTime() : 0;
          var tb = b.created_at ? new Date(b.created_at).getTime() : 0;
          return tb - ta;
        });
        var sliced = arr.slice(0, 6);
        // attach badges
        sliced.forEach(function (p) {
          try {
            p.badge = _this3.getBadge ? _this3.getBadge(p) || p.badge || null : p.badge || null;
          } catch (e) {}
        });
        this.newArrivals = sliced;
      } catch (e) {
        console && console.warn && console.warn('prepareNewArrivals failed', e);
        this.newArrivals = Array.isArray(this.allProducts) ? this.allProducts.slice(0, 6) : [];
      }
    },
    // Helper to format price values consistently
    formatPrice: function formatPrice(val) {
      if (val === null || val === undefined || val === '') return '';
      var n = Number(val);
      if (!Number.isFinite(n)) return String(val);
      return n.toFixed(2) + ' ₽';
    },
    // Клиентский fallback для бейджа
    getBadge: function getBadge(p) {
      var _p$old_price, _p$price, _ref3, _p$sold_count;
      if (!p) return null;
      if (p.badge && _typeof(p.badge) === 'object') return p.badge;
      var oldp = Number((_p$old_price = p === null || p === void 0 ? void 0 : p.old_price) !== null && _p$old_price !== void 0 ? _p$old_price : 0) || 0;
      var price = Number((_p$price = p === null || p === void 0 ? void 0 : p.price) !== null && _p$price !== void 0 ? _p$price : 0) || 0;
      if (oldp > 0 && price > 0 && oldp > price) {
        var pct = Math.round((oldp - price) / oldp * 100);
        if (pct > 0) return {
          type: 'discount',
          label: "-".concat(pct, "%"),
          value: pct
        };
      }
      try {
        if (p.created_at) {
          var created = new Date(p.created_at);
          var cutoff = new Date();
          cutoff.setDate(cutoff.getDate() - 30);
          if (created > cutoff) return {
            type: 'new',
            label: 'НОВИНКА'
          };
        }
      } catch (e) {}
      var sold = Number((_ref3 = (_p$sold_count = p === null || p === void 0 ? void 0 : p.sold_count) !== null && _p$sold_count !== void 0 ? _p$sold_count : p === null || p === void 0 ? void 0 : p.sold) !== null && _ref3 !== void 0 ? _ref3 : 0) || 0;
      if (sold >= 50) return {
        type: 'hit',
        label: 'ХИТ',
        value: sold
      };
      try {
        if (p.tags && Array.isArray(p.tags)) {
          var _iterator = _createForOfIteratorHelper(p.tags),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var _ref4, _t$title;
              var t = _step.value;
              var title = ((_ref4 = (_t$title = t === null || t === void 0 ? void 0 : t.title) !== null && _t$title !== void 0 ? _t$title : t === null || t === void 0 ? void 0 : t.name) !== null && _ref4 !== void 0 ? _ref4 : '').toString().toLowerCase();
              if (title.includes('хит') || title.includes('лучшее') || title.includes('популяр')) return {
                type: 'hit',
                label: 'ХИТ'
              };
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        }
      } catch (e) {}
      return null;
    },
    getBadgeClass: function getBadgeClass(b) {
      if (!b) return '';
      if (b.type === 'discount') return 'bg_black badge discount';
      if (b.type === 'new') return 'bg_base badge new';
      return 'bg_base badge hit';
    },
    // addToCard принимает id и qty (число)
    addToCard: function addToCard(id) {
      var qty = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      if (!id) return;
      qty = parseInt(qty) || 1;

      // If Pinia cartStore is available, use it so header updates immediately
      try {
        if (!this.cartStore) {
          try {
            this.cartStore = (0,_stores_cart__WEBPACK_IMPORTED_MODULE_4__.useCartStore)();
            if (typeof this.cartStore.load === 'function') this.cartStore.load();
          } catch (e) {
            this.cartStore = null;
          }
        }
        if (this.cartStore && typeof this.cartStore.add === 'function') {
          // Try to locate a richer product object from known lists
          var prod = {
            id: id
          };
          try {
            var found = (Array.isArray(this.newArrivals) ? this.newArrivals.find(function (p) {
              return String(p.id) === String(id);
            }) : null) || (Array.isArray(this.allProducts) ? this.allProducts.find(function (p) {
              return String(p.id) === String(id);
            }) : null);
            if (found) {
              var _ref5, _found$title, _ref6, _found$image_url;
              prod = {
                id: found.id,
                title: (_ref5 = (_found$title = found.title) !== null && _found$title !== void 0 ? _found$title : found.name) !== null && _ref5 !== void 0 ? _ref5 : '',
                price: Number(found.price) || 0,
                image: (_ref6 = (_found$image_url = found.image_url) !== null && _found$image_url !== void 0 ? _found$image_url : found.image) !== null && _ref6 !== void 0 ? _ref6 : ''
              };
            }
          } catch (e) {}
          this.cartStore.add(prod, qty);
          return;
        }
      } catch (e) {
        // fallthrough to localStorage fallback
      }

      // Загрузим текущую корзину (в случае, если её меняют в другом месте)
      var stored = JSON.parse(localStorage.getItem('cart') || '[]');
      // Создаём копию чтобы не мутировать напрямую
      var newCart = Array.isArray(stored) ? stored.slice() : [];
      // Ищем товар по id
      var existingIndex = newCart.findIndex(function (item) {
        return String(item.id) === String(id);
      });
      if (existingIndex !== -1) {
        // Увеличиваем qty
        var existing = Object.assign({}, newCart[existingIndex]);
        existing.qty = (parseInt(existing.qty) || 0) + qty;
        newCart[existingIndex] = existing;
      } else {
        // Добавляем новый элемент — попытаемся взять дополнительные данные из списка отображаемых продуктов
        var title = '';
        var price = 0;
        var image = '';
        try {
          var _found = (Array.isArray(this.newArrivals) ? this.newArrivals.find(function (p) {
            return String(p.id) === String(id);
          }) : null) || (Array.isArray(this.allProducts) ? this.allProducts.find(function (p) {
            return String(p.id) === String(id);
          }) : null);
          if (_found) {
            var _ref7, _found$title2, _ref8, _found$image_url2;
            title = (_ref7 = (_found$title2 = _found.title) !== null && _found$title2 !== void 0 ? _found$title2 : _found.name) !== null && _ref7 !== void 0 ? _ref7 : '';
            price = Number(_found.price) || 0;
            image = (_ref8 = (_found$image_url2 = _found.image_url) !== null && _found$image_url2 !== void 0 ? _found$image_url2 : _found.image) !== null && _ref8 !== void 0 ? _ref8 : '';
          }
        } catch (e) {}
        newCart.push({
          id: id,
          qty: qty,
          title: title,
          price: price,
          image: image
        });
      }
      // Сохраняем в localStorage и в reactive-состояние
      try {
        localStorage.setItem('cart', JSON.stringify(newCart));
        this.cart = newCart;
        try {
          document.dispatchEvent(new CustomEvent('cart-updated', {
            detail: newCart
          }));
        } catch (e) {}
      } catch (err) {
        console.error('Failed to save cart', err);
      }
    },
    subscribeNewsletter: function subscribeNewsletter() {
      var _this4 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var email, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              if (_this4.newsletterAgree) {
                _context.n = 1;
                break;
              }
              alert('Пожалуйста, согласитесь на получение рассылки');
              return _context.a(2);
            case 1:
              email = (_this4.newsletterEmail || '').trim();
              if (email) {
                _context.n = 2;
                break;
              }
              alert('Пожалуйста, введите email');
              return _context.a(2);
            case 2:
              _context.p = 2;
              _context.n = 3;
              return axios__WEBPACK_IMPORTED_MODULE_1__["default"].post('/subscribe', {
                email: email
              });
            case 3:
              _this4.newsletterEmail = '';
              alert('Спасибо! Письмо отправлено.');
              _context.n = 6;
              break;
            case 4:
              _context.p = 4;
              _t = _context.v;
              console.error('subscribeNewsletter failed', _t);
              if (!(_t.response && _t.response.data && _t.response.data.message)) {
                _context.n = 5;
                break;
              }
              alert(_t.response.data.message);
              return _context.a(2);
            case 5:
              alert('Ошибка сети при отправке');
            case 6:
              return _context.a(2);
          }
        }, _callee, null, [[2, 4]]);
      }))();
    },
    onSubscribeClick: function onSubscribeClick(event) {
      if (!this.newsletterAgree) {
        event && event.preventDefault && event.preventDefault();
        event && event.stopImmediatePropagation && event.stopImmediatePropagation();
        return false;
      }
      return true;
    }
  }
});

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/PublicLayout.vue?vue&type=template&id=d7ec6c12"
/*!*******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/PublicLayout.vue?vue&type=template&id=d7ec6c12 ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

var _hoisted_1 = {
  "class": "header-style-3"
};
var _hoisted_2 = {
  "class": "menubox"
};
var _hoisted_3 = {
  "class": "container-fluid"
};
var _hoisted_4 = {
  "class": "row d-lg-none d-block"
};
var _hoisted_5 = {
  "class": "mobile-menu"
};
var _hoisted_6 = {
  "class": "mobile-menu__menu-top border-bottom-0"
};
var _hoisted_7 = {
  "class": "container"
};
var _hoisted_8 = {
  "class": "row"
};
var _hoisted_9 = {
  "class": "menu-info d-flex justify-content-start align-items-center"
};
var _hoisted_10 = {
  "class": "logo"
};
var _hoisted_11 = {
  "class": "d-lg-block d-none"
};
var _hoisted_12 = {
  "class": "row g-0 position-relative"
};
var _hoisted_13 = {
  "class": "col-lg-3 d-flex align-items-center justify-content-center border-rit"
};
var _hoisted_14 = {
  "class": "logo"
};
var _hoisted_15 = {
  "class": "col-lg-9 g-0 p-0"
};
var _hoisted_16 = {
  "class": "row g-0 holder"
};
var _hoisted_17 = {
  "class": "col-12"
};
var _hoisted_18 = {
  "class": "some-info"
};
var _hoisted_19 = {
  key: 0,
  "class": "right d-flex align-items-center"
};
var _hoisted_20 = {
  key: 1,
  "class": "right d-flex align-items-center"
};
var _hoisted_21 = {
  "class": "row g-0 holder"
};
var _hoisted_22 = {
  "class": "col-12"
};
var _hoisted_23 = {
  "class": "mega-menu-default mega-menu d-lg-block d-none"
};
var _hoisted_24 = {
  "class": "d-flex align-items-center justify-content-between"
};
var _hoisted_25 = {
  "class": "page-dropdown-menu d-flex align-items-center justify-content-center"
};
var _hoisted_26 = {
  "class": "dropdown-list"
};
var _hoisted_27 = {
  "class": "right d-flex align-items-center justify-content-end"
};
var _hoisted_28 = {
  "class": "main-menu__widge-box d-flex align-items-center"
};
var _hoisted_29 = {
  "class": "d-lg-block d-none"
};
var _hoisted_30 = {
  "class": "d-lg-block d-none"
};
var _hoisted_31 = ["href"];
var _hoisted_32 = {
  "class": "count"
};
var _hoisted_33 = {
  "class": "cartm"
};
var _hoisted_34 = {
  href: "#0",
  "class": "number cart-icon"
};
var _hoisted_35 = {
  "class": "count"
};
var _hoisted_36 = {
  "class": "sticy-header"
};
var _hoisted_37 = {
  "class": "mobile-menu d-lg-none d-block"
};
var _hoisted_38 = {
  "class": "mobile-menu__menu-top border-bottom-0"
};
var _hoisted_39 = {
  "class": "container"
};
var _hoisted_40 = {
  "class": "row"
};
var _hoisted_41 = {
  "class": "menu-info d-flex justify-content-start align-items-center"
};
var _hoisted_42 = {
  "class": "logo"
};
var _hoisted_43 = {
  "class": "container position-relative d-lg-block d-none"
};
var _hoisted_44 = {
  "class": "d-flex align-items-center justify-content-between"
};
var _hoisted_45 = {
  "class": "mega-menu-default mega-menu d-lg-block d-none"
};
var _hoisted_46 = {
  "class": "container"
};
var _hoisted_47 = {
  "class": "row"
};
var _hoisted_48 = {
  "class": "page-dropdown-menu d-flex align-items-center justify-content-center"
};
var _hoisted_49 = {
  "class": "dropdown-list"
};
var _hoisted_50 = {
  "class": "side-cart d-flex flex-column justify-content-between"
};
var _hoisted_51 = {
  "class": "top"
};
var _hoisted_52 = {
  "class": "content d-flex justify-content-between align-items-center"
};
var _hoisted_53 = {
  "class": "text-uppercase"
};
var _hoisted_54 = {
  "class": "cart_items"
};
var _hoisted_55 = {
  "class": "left d-flex align-items-center"
};
var _hoisted_56 = ["src", "alt"];
var _hoisted_57 = {
  "class": "text"
};
var _hoisted_58 = {
  "class": "product-title"
};
var _hoisted_59 = {
  "class": "right"
};
var _hoisted_60 = ["onClick"];
var _hoisted_61 = {
  "class": "bottom"
};
var _hoisted_62 = {
  "class": "total-ammount d-flex justify-content-between align-items-center"
};
var _hoisted_63 = {
  "class": "ammount text-uppercase"
};
var _hoisted_64 = {
  "class": "button-box d-flex justify-content-between"
};
var _hoisted_65 = {
  "class": "cart-toast__inner"
};
var _hoisted_66 = {
  "class": "cart-toast__left"
};
var _hoisted_67 = ["src", "alt"];
var _hoisted_68 = {
  "class": "cart-toast__body"
};
var _hoisted_69 = {
  "class": "cart-toast__title product-title"
};
var _hoisted_70 = {
  "class": "cart-toast__meta"
};
var _hoisted_71 = {
  "class": "cart-toast__inner"
};
var _hoisted_72 = {
  "class": "cart-toast__left"
};
var _hoisted_73 = ["src", "alt"];
var _hoisted_74 = {
  "class": "cart-toast__body"
};
var _hoisted_75 = {
  "class": "cart-toast__title product-title"
};
var _hoisted_76 = {
  "class": "cart-toast__subtitle"
};
var _hoisted_77 = {
  "class": "cart-toast__meta"
};
var _hoisted_78 = {
  "class": "universal-notification",
  "aria-live": "polite"
};
var _hoisted_79 = {
  "class": "universal-notification__inner"
};
var _hoisted_80 = ["onClick"];
var _hoisted_81 = {
  "class": "universal-notification__top"
};
var _hoisted_82 = {
  "class": "universal-notification__left"
};
var _hoisted_83 = ["src", "alt"];
var _hoisted_84 = {
  "class": "universal-notification__body"
};
var _hoisted_85 = {
  "class": "universal-notification__title"
};
var _hoisted_86 = {
  "class": "universal-notification__message"
};
var _hoisted_87 = {
  ref: "pageBody",
  "class": "page-body"
};
var _hoisted_88 = {
  "class": "menu-nav",
  role: "navigation",
  "aria-label": "Mobile menu"
};
var _hoisted_89 = {
  "class": "menu-nav__list"
};
var _hoisted_90 = {
  "class": "menu-nav__item"
};
var _hoisted_91 = {
  "class": "menu-nav__item"
};
var _hoisted_92 = {
  "class": "menu-nav__item"
};
var _hoisted_93 = {
  "class": "menu-nav__item"
};
var _hoisted_94 = {
  "class": "menu-nav__item"
};
var _hoisted_95 = {
  "class": "footer-default footer-3"
};
var _hoisted_96 = {
  "class": "footer-default__main-footer position-relative"
};
var _hoisted_97 = {
  "class": "container"
};
var _hoisted_98 = {
  "class": "row"
};
var _hoisted_99 = {
  "class": "col-xl-2 col-lg-6 col-md-6 col-sm-12 mt-30 wow fadeInUp animated"
};
var _hoisted_100 = {
  "class": "footer-default__single-box"
};
var _hoisted_101 = {
  "class": "footer-links"
};
var _hoisted_102 = ["href"];
var _hoisted_103 = {
  "class": "col-xl-3 col-lg-6 col-md-6 col-sm-12 mt-30 wow fadeInUp animated"
};
var _hoisted_104 = {
  "class": "footer-default__single-box"
};
var _hoisted_105 = {
  "class": "footer-links"
};
var _hoisted_106 = {
  key: 0,
  "class": "col-xl-4 col-lg-6 col-md-6 col-sm-12 mt-30 wow fadeInUp animated"
};
var _hoisted_107 = {
  "class": "footer_bottom position-relative"
};
var _hoisted_108 = {
  "class": "container"
};
var _hoisted_109 = {
  "class": "footer_bottom_content"
};
var _hoisted_110 = {
  "class": "copyright wow fadeInUp animated"
};
var _hoisted_111 = {
  "class": "footer-bottom-menu wow fadeInUp animated"
};
var _hoisted_112 = {
  "class": "d-flex align-items-center"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_Link = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("Link");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Static CSS links to avoid webpack resolving asset URLs inside these files "), _cache[75] || (_cache[75] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<link rel=\"stylesheet\" href=\"/assets/css/bootstrap.5.1.1.min.css\"><link rel=\"stylesheet\" href=\"/assets/css/plugin/animate.css\"><link rel=\"stylesheet\" href=\"/assets/css/plugin/jquery-ui.min.css\"><link rel=\"stylesheet\" href=\"/assets/css/plugin/magnific-popup.css\"><link rel=\"stylesheet\" href=\"/assets/css/plugin/nice-select.v1.0.css\"><link rel=\"stylesheet\" href=\"/assets/css/plugin/owl.carousel.v2.3.4.min.css\"><link rel=\"stylesheet\" href=\"/assets/css/plugin/slick.css\"><link rel=\"stylesheet\" href=\"/assets/css/style.css\">", 8)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" header-default start "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("header", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Start Desktop Menu "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_8, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_10, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[0] || (_cache[0] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[36] || (_cache[36] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("picture", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("source", {
    media: "(max-width: 992px)",
    srcset: "/assets/images/logo/logo-2.png"
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: "/assets/images/logo/logo.png",
    alt: ""
  })], -1 /* CACHED */)])))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("form", {
    action: "#0",
    "class": "header-search m-0 p-0 w-100 mt-2",
    onSubmit: _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return $options.onHeaderSearchSubmit($event);
    }, ["prevent"]))
  }, _toConsumableArray(_cache[37] || (_cache[37] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "header-search__box"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "text",
    autocomplete: "off",
    placeholder: "Поиск товаров",
    name: "q",
    "class": "header-search__input"
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "submit",
    "class": "header-search__btn"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-magnifying-glass"
  })])], -1 /* CACHED */)])), 32 /* NEED_HYDRATION */)])])])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_11, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_12, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_13, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_14, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[38] || (_cache[38] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: "/assets/images/logo/logo.png",
    alt: ""
  }, null, -1 /* CACHED */)])))])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_15, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_16, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_17, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_18, [_cache[41] || (_cache[41] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
    "class": "d-flex align-items-center"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "icon"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-power"
  })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Добро Пожаловать!")], -1 /* CACHED */)), !$options.isAuthenticated ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_19, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "/login",
    "class": "me-2",
    onClick: _cache[3] || (_cache[3] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/login');
    }, ["prevent"]))
  }, "Войти"), _cache[39] || (_cache[39] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "mx-2"
  }, "/", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "/register",
    "class": "ms-2",
    onClick: _cache[4] || (_cache[4] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/register');
    }, ["prevent"]))
  }, "Зарегистрироваться")])) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_20, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" intentionally left empty: do not display the user's name here "), _cache[40] || (_cache[40] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, null, -1 /* CACHED */))]))])])]), _cache[47] || (_cache[47] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "border-one"
  }, null, -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_21, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_22, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_23, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_24, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("nav", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_25, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_26, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_Link, {
    href: "/products"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
        onClick: _cache[5] || (_cache[5] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return _ctx.$inertia.visit('/products');
        }, ["prevent"]))
      }, "Продукты")];
    }),
    _: 1 /* STABLE */
  })])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Static search form (desktop) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("form", {
    action: "#0",
    "class": "header-search m-0 p-0 header-search--ml",
    onSubmit: _cache[6] || (_cache[6] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return $options.onHeaderSearchSubmit($event);
    }, ["prevent"]))
  }, _toConsumableArray(_cache[42] || (_cache[42] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "header-search__box"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "text",
    autocomplete: "off",
    placeholder: "Поиск товаров",
    name: "q",
    "class": "header-search__input"
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "submit",
    "class": "header-search__btn"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-magnifying-glass"
  })])], -1 /* CACHED */)])), 32 /* NEED_HYDRATION */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_27, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_28, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_29, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[7] || (_cache[7] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit(typeof _ctx.route === 'function' ? _ctx.route('profile.index') : '/profile');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[43] || (_cache[43] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-user"
  }, null, -1 /* CACHED */)])))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_30, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: typeof _ctx.route === 'function' ? _ctx.route('wishlist.index') : '/wishlist',
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["number", {
      active: $options.isWishlistActive
    }])
  }, [_cache[44] || (_cache[44] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-heart"
  }, null, -1 /* CACHED */)), _cache[45] || (_cache[45] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)()), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_32, "(" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($data.wishlistCount) + ")", 1 /* TEXT */)], 10 /* CLASS, PROPS */, _hoisted_31)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_33, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", _hoisted_34, [_cache[46] || (_cache[46] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-shopping-cart"
  }, null, -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_35, "(" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($options.cartCount) + ")", 1 /* TEXT */)])])])])])])])])]), $options.isAuthenticated ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("a", {
    key: 0,
    href: "#",
    "class": "offer-link",
    onClick: _cache[8] || (_cache[8] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/profile?tab=orders');
    }, ["prevent"]))
  }, " Заказы ")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_36, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_37, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_38, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_39, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_40, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_41, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_42, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[9] || (_cache[9] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[48] || (_cache[48] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("picture", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("source", {
    media: "(max-width: 992px)",
    srcset: "/assets/images/logo/logo-2.png"
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: "/assets/images/logo/logo.png",
    alt: ""
  })], -1 /* CACHED */)])))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("form", {
    action: "#0",
    "class": "header-search m-0 p-0 w-100 mt-2",
    onSubmit: _cache[10] || (_cache[10] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return $options.onHeaderSearchSubmit($event);
    }, ["prevent"]))
  }, _toConsumableArray(_cache[49] || (_cache[49] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "header-search__box"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "text",
    autocomplete: "off",
    placeholder: "Поиск товаров",
    name: "q",
    "class": "header-search__input"
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "submit",
    "class": "header-search__btn"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-magnifying-glass"
  })])], -1 /* CACHED */)])), 32 /* NEED_HYDRATION */)])])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_43, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_44, [_cache[51] || (_cache[51] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "index.html",
    "class": "logo me-2"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: "/assets/images/logo/logo.png",
    alt: ""
  })], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_45, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_46, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_47, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("nav", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_48, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_49, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_Link, {
    href: "/products"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
        onClick: _cache[11] || (_cache[11] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return _ctx.$inertia.visit('/products');
        }, ["prevent"]))
      }, "Продукты")];
    }),
    _: 1 /* STABLE */
  })])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Static search form (desktop) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("form", {
    action: "#0",
    "class": "header-search m-0 p-0 header-search--ml",
    onSubmit: _cache[12] || (_cache[12] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return $options.onHeaderSearchSubmit($event);
    }, ["prevent"]))
  }, _toConsumableArray(_cache[50] || (_cache[50] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "header-search__box"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "text",
    autocomplete: "off",
    placeholder: "Поиск товаров",
    name: "q",
    "class": "header-search__input"
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "submit",
    "class": "header-search__btn"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-magnifying-glass"
  })])], -1 /* CACHED */)])), 32 /* NEED_HYDRATION */)])])])])])])]), _cache[58] || (_cache[58] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "side-cart-closer"
  }, null, -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_50, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_51, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_52, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h6", _hoisted_53, "Ваша Корзина (" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($options.cartCount) + ")", 1 /* TEXT */), _cache[52] || (_cache[52] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)()), _cache[53] || (_cache[53] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "cart-close text-uppercase"
  }, "X", -1 /* CACHED */))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_54, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($options.cartProducts, function (p, idx) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      key: p.id + '-' + idx,
      "class": "items d-flex justify-content-between align-items-center"
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_55, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_Link, {
      href: "/products/".concat(p.id),
      "class": "thumb d-flex justify-content-between align-items-center",
      onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
        return _ctx.$inertia.visit("/products/".concat(p.id));
      }, ["prevent"])
    }, {
      "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
        return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: $options.resolveImg(p.image),
          alt: p.title || 'product'
        }, null, 8 /* PROPS */, _hoisted_56)];
      }),
      _: 2 /* DYNAMIC */
    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["href", "onClick"]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_57, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_Link, {
      href: "/products/".concat(p.id),
      "class": "title",
      onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
        return _ctx.$inertia.visit("/products/".concat(p.id));
      }, ["prevent"])
    }, {
      "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
        return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h6", _hoisted_58, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(p.title || 'Product'), 1 /* TEXT */)];
      }),
      _: 2 /* DYNAMIC */
    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["href", "onClick"]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(p.qty), 1 /* TEXT */), _cache[54] || (_cache[54] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" X ", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($options.formatMoney(p.price)), 1 /* TEXT */)])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_59, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
      "class": "item-remove",
      onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
        return $options.removeItem(p);
      }, ["prevent"])
    }, _toConsumableArray(_cache[55] || (_cache[55] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
      "class": "flaticon-cross"
    }, null, -1 /* CACHED */)])), 8 /* PROPS */, _hoisted_60)])]);
  }), 128 /* KEYED_FRAGMENT */))])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_61, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_62, [_cache[56] || (_cache[56] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h6", {
    "class": "text-uppercase"
  }, "Сумма:", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h6", _hoisted_63, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($options.formatMoney($options.cartTotals.total)), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_64, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_Link, {
    href: "/cart",
    "class": "btn_black",
    onClick: _cache[13] || (_cache[13] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      _ctx.$inertia.visit('/cart');
      _ctx.window.$ && _ctx.window.$('.side-cart').removeClass('active');
      _ctx.window.$ && _ctx.window.$('.side-cart-closer').removeClass('active');
      _ctx.window.$ && _ctx.window.$('body').removeClass('side-cart-open');
    }, ["prevent"]))
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[57] || (_cache[57] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Просмотреть Корзину ", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    "class": "button-2 btn_theme",
    onClick: _cache[14] || (_cache[14] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {
      return $options.onSideCartCheckoutClick && $options.onSideCartCheckoutClick.apply($options, arguments);
    }, ["prevent"]))
  }, "Оформить Заказ")])])]), _cache[59] || (_cache[59] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "sidebar-content-closer"
  }, null, -1 /* CACHED */))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Toast added: appears top-right when item is added to cart "),  true ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
    key: 0,
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["cart-toast", {
      'active': $data.toastVisible
    }]),
    "aria-live": "polite"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_65, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "cart-toast__close",
    onClick: _cache[15] || (_cache[15] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {
      return $options.hideToast && $options.hideToast.apply($options, arguments);
    }, ["prevent"]))
  }, "×"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_66, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: $options.resolveImg($data.toastProduct.image),
    alt: $data.toastProduct.title || 'product'
  }, null, 8 /* PROPS */, _hoisted_67)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_68, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", _hoisted_69, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($data.toastProduct.title || 'Товар'), 1 /* TEXT */), _cache[60] || (_cache[60] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
    "class": "cart-toast__subtitle"
  }, "Добавлен в корзину", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_70, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($data.toastProduct.qty) + " × " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($options.formatMoney($data.toastProduct.price)), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "cart-toast__btn btn--primary",
    onClick: _cache[16] || (_cache[16] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/cart');
    }, ["prevent"]))
  }, "ПЕРЕЙТИ В КОРЗИНУ")])], 2 /* CLASS */)) : 0, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Error toast (out of stock) "),  true ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
    key: 1,
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["cart-toast cart-toast--error", {
      'active': $data.errorToastVisible
    }]),
    "aria-live": "polite"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_71, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "cart-toast__close",
    onClick: _cache[17] || (_cache[17] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {
      return $options.hideErrorToast && $options.hideErrorToast.apply($options, arguments);
    }, ["prevent"]))
  }, "×"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_72, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: $options.resolveImg($data.errorToastData.image),
    alt: $data.errorToastData.title || 'error'
  }, null, 8 /* PROPS */, _hoisted_73)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_74, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", _hoisted_75, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($data.errorToastData.title || 'Ошибка'), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_76, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($data.errorToastData.subtitle || 'Ошибка'), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_77, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($data.errorToastData.message || ''), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "cart-toast__btn btn--primary",
    onClick: _cache[18] || (_cache[18] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/cart');
    }, ["prevent"]))
  }, "ПЕРЕЙТИ В КОРЗИНУ")])], 2 /* CLASS */)) : 0, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Universal notifications (queue) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_78, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($data.universalNotifications, function (n) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      key: n.id,
      "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(['universal-notification__wrap', 'universal-notification--' + (n.type || ''), {
        'active': n.active
      }])
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_79, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
      "class": "universal-notification__close",
      onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
        return $options.hideUniversalNotification(n.id);
      }, ["prevent"])
    }, "×", 8 /* PROPS */, _hoisted_80), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_81, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_82, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
      src: $options.resolveImg(n.image),
      alt: n.title || n.type
    }, null, 8 /* PROPS */, _hoisted_83)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_84, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", _hoisted_85, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(n.title), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_86, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(n.message), 1 /* TEXT */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
      type: "button",
      "class": "universal-notification__btn btn--primary",
      onClick: _cache[19] || (_cache[19] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
        return _ctx.$inertia.visit('/');
      }, ["prevent"]))
    }, "К ПОКУПКАМ")])], 2 /* CLASS */);
  }), 128 /* KEYED_FRAGMENT */))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_87, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.renderSlot)(_ctx.$slots, "default")], 512 /* NEED_PATCH */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Mobile bottom navigation "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("nav", _hoisted_88, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_89, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_90, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "/",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["menu-nav__link", {
      'menu-nav__link_active': $options.isNavActive('/')
    }]),
    onClick: _cache[20] || (_cache[20] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[61] || (_cache[61] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__icon"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5",
    stroke: "currentColor",
    "class": "size-6"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
  })])], -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__title"
  }, "Главная", -1 /* CACHED */)])), 2 /* CLASS */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_91, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "/products",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["menu-nav__link", {
      'menu-nav__link_active': $options.isNavActive('/products')
    }]),
    onClick: _cache[21] || (_cache[21] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/products');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[62] || (_cache[62] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__icon"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5",
    stroke: "currentColor",
    "class": "size-6"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
  })])], -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__title"
  }, "Каталог", -1 /* CACHED */)])), 2 /* CLASS */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_92, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "/wishlist",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["menu-nav__link", {
      'menu-nav__link_active': $options.isNavActive('/wishlist')
    }]),
    onClick: _cache[22] || (_cache[22] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/wishlist');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[63] || (_cache[63] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__icon"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5",
    stroke: "currentColor",
    "class": "size-6"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
  })])], -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__title"
  }, "Избранное", -1 /* CACHED */)])), 2 /* CLASS */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_93, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "/cart",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["menu-nav__link", {
      'menu-nav__link_active': $options.isNavActive('/cart')
    }]),
    onClick: _cache[23] || (_cache[23] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/cart');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[64] || (_cache[64] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__icon"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5",
    stroke: "currentColor",
    "class": "size-6"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
  })])], -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__title"
  }, "Корзина", -1 /* CACHED */)])), 2 /* CLASS */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_94, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "/profile",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["menu-nav__link", {
      'menu-nav__link_active': $options.isNavActive('/profile')
    }]),
    onClick: _cache[24] || (_cache[24] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/profile');
    }, ["prevent"]))
  }, _toConsumableArray(_cache[65] || (_cache[65] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__icon"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    "stroke-width": "1.5",
    stroke: "currentColor",
    "class": "size-6"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    d: "M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
  })])], -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "menu-nav__title"
  }, "Профиль", -1 /* CACHED */)])), 2 /* CLASS */)])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("  Footer Three start "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("footer", _hoisted_95, [_cache[74] || (_cache[74] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "footer-default__shap_1 position-absolute"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: "/assets/images/shape/footer-shape-1.png",
    alt: ""
  })], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("Start Footer"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_96, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_97, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_98, [_cache[69] || (_cache[69] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<div class=\"col-xl-3 col-lg-6 col-md-6 col-sm-12 mt-30 wow fadeInU-p animated\"><div class=\"footer-default__single-box\"><div class=\"company-info\"><div class=\"footer-title\"><h4> Контакты</h4></div><div class=\"text1\"><p>Мы работаем онлайн</p></div><div class=\"text2\"><p>Email: boost87997@gmail.com</p></div><div class=\"text3\"><p>Телефон: +79016450064</p></div><div class=\"text3\"><p>Время работы: Пн–Сб 9:00–19:00</p></div></div></div></div>", 1)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_99, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_100, [_cache[66] || (_cache[66] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "footer-title"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", null, " Навигация ")], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_101, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[25] || (_cache[25] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {
      return $options.onFooterProfileClick && $options.onFooterProfileClick.apply($options, arguments);
    }, ["prevent"]))
  }, "Профиль")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[26] || (_cache[26] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/login');
    }, ["prevent"]))
  }, "Вход")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[27] || (_cache[27] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/products');
    }, ["prevent"]))
  }, "Продукты")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[28] || (_cache[28] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/cart');
    }, ["prevent"]))
  }, "Корзина")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: typeof _ctx.route === 'function' ? _ctx.route('wishlist.index') : '/wishlist',
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)({
      active: $options.isWishlistActive
    })
  }, "Избранное", 10 /* CLASS, PROPS */, _hoisted_102)])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_103, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_104, [_cache[67] || (_cache[67] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "footer-title"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", null, " Информация ")], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_105, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[29] || (_cache[29] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/about');
    }, ["prevent"]))
  }, "О нас")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[30] || (_cache[30] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {
      return $options.onReviewsClick && $options.onReviewsClick.apply($options, arguments);
    }, ["prevent"]))
  }, "Отзывы")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[31] || (_cache[31] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/faq');
    }, ["prevent"]))
  }, "Вопросы")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[32] || (_cache[32] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/privacy-policy');
    }, ["prevent"]))
  }, "Политика конфиденциальности")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    onClick: _cache[33] || (_cache[33] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
      return _ctx.$inertia.visit('/personal-data-policy');
    }, ["prevent"]))
  }, "Политика обработки данных")])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Mobile-only footer-brand: показываем после блока \"Информация\" только на малых экранах "), _cache[70] || (_cache[70] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<div class=\"footer-brand wow fadeInUp animated d-block d-lg-none mt-20\" style=\"visibility:visible;animation-name:fadeInUp;\"><a class=\"brand-icon\" href=\"https://t.me/rusweets_shop\" target=\"_blank\" rel=\"noopener noreferrer\"><img src=\"/assets/images/icon/tg.svg\" alt=\"Telegram\"></a><a class=\"brand-icon\" href=\"https://vk.com/rusweets_shop\" target=\"_blank\" rel=\"noopener noreferrer\"><img src=\"/assets/images/icon/vk.svg\" alt=\"VK\"></a></div>", 1)),  false ? (0) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" footer-bottom Footer"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_107, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_108, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_109, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_110, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("© " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($options.currentYear) + " ", 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_Link, {
    href: "/"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[71] || (_cache[71] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Русская Кондитери", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }), _cache[72] || (_cache[72] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Все права защищены.", -1 /* CACHED */))])]), _cache[73] || (_cache[73] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<div class=\"footer-brand wow fadeInUp animated d-none d-lg-flex\" style=\"visibility:visible;animation-name:fadeInUp;\"><a class=\"brand-icon\" href=\"https://t.me/rusweets_shop\" target=\"_blank\" rel=\"noopener noreferrer\"><img src=\"/assets/images/icon/tg.svg\" alt=\"Telegram\"></a><a class=\"brand-icon\" href=\"https://vk.com/rusweets_shop\" target=\"_blank\" rel=\"noopener noreferrer\"><img src=\"/assets/images/icon/vk.svg\" alt=\"VK\"></a></div>", 1)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_111, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_112, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_Link, {
    href: "/privacy-policy"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
        onClick: _cache[34] || (_cache[34] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return _ctx.$inertia.visit('/privacy-policy');
        }, ["prevent"]))
      }, "Политика конфиденциальности")];
    }),
    _: 1 /* STABLE */
  })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_Link, {
    href: "/personal-data-policy"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
        onClick: _cache[35] || (_cache[35] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return _ctx.$inertia.visit('/personal-data-policy');
        }, ["prevent"]))
      }, "Политика обработки данных")];
    }),
    _: 1 /* STABLE */
  })])])])])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("===scroll bottom to top==="), _cache[76] || (_cache[76] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#0",
    "class": "scrollToTop"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "flaticon-up-arrow"
  })], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("===scroll bottom to top==="), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("==== Js Scripts Start ====")]);
}

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Index.vue?vue&type=template&id=01e54d45"
/*!***************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Index.vue?vue&type=template&id=01e54d45 ***!
  \***************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

var _hoisted_1 = {
  "class": "overflow-hidden"
};
var _hoisted_2 = {
  "class": "banner-style-3 overflow-hidden"
};
var _hoisted_3 = {
  "class": "banner-slide3 slick",
  "data-slick": "{\"dots\": true, \"infinite\": true, \"speed\": 600, \"slidesToShow\": 1, \r\n                \"slidesToScroll\": 1, \"arrows\": false, \"autoplay\": true, \"autoplaySpeed\": 3000,\r\n                 \"fade\": false, \"pauseOnHover\": false}"
};
var _hoisted_4 = {
  "class": "contant-box position-relative"
};
var _hoisted_5 = ["src"];
var _hoisted_6 = {
  "class": "content-holder p-0 absolute-content"
};
var _hoisted_7 = {
  "class": "container w-100 h-100"
};
var _hoisted_8 = {
  "class": "row align-items-center justify-content-start w-100 h-100"
};
var _hoisted_9 = {
  "class": "col-xl-6 col-md-9"
};
var _hoisted_10 = {
  "class": "content-common home3c slideup position-relative"
};
var _hoisted_11 = {
  "class": "new wow animated fadeInUp"
};
var _hoisted_12 = {
  "class": "wow animated fadeInUp",
  "data-wow-delay": "0.4s"
};
var _hoisted_13 = {
  "class": "text wow animated fadeInUp"
};
var _hoisted_14 = ["href"];
var _hoisted_15 = {
  "class": "categories-tab pt-60 pb-60 wow fadeInUp"
};
var _hoisted_16 = {
  "class": "container auto-container"
};
var _hoisted_17 = {
  "class": "row"
};
var _hoisted_18 = {
  "class": "tab-content",
  id: "pills-tabContent-two"
};
var _hoisted_19 = {
  "class": "tab-pane fade show active",
  id: "pills-best-sellers",
  role: "tabpanel",
  "aria-labelledby": "pills-best-sellers-tab"
};
var _hoisted_20 = {
  "class": "catagory-slider-three"
};
var _hoisted_21 = {
  "class": "products-three__inner"
};
var _hoisted_22 = {
  "class": "products-three-single-img"
};
var _hoisted_23 = ["href"];
var _hoisted_24 = ["src", "alt"];
var _hoisted_25 = {
  "class": "products-grid-one__badge-box"
};
var _hoisted_26 = ["data-id", "data-stock"];
var _hoisted_27 = {
  "class": "products-grid__usefull-links"
};
var _hoisted_28 = ["data-id", "data-title", "data-price", "data-image", "data-stock"];
var _hoisted_29 = {
  "class": "products-three-single-content text-center"
};
var _hoisted_30 = ["href"];
var _hoisted_31 = {
  "class": "catagory4 pt-60 pb-60"
};
var _hoisted_32 = {
  "class": "container"
};
var _hoisted_33 = {
  "class": "row mt--30"
};
var _hoisted_34 = {
  key: 0,
  "class": "col-lg-6 h-100 mt-30"
};
var _hoisted_35 = ["href"];
var _hoisted_36 = ["src"];
var _hoisted_37 = {
  "class": "content"
};
var _hoisted_38 = {
  "class": "row w-100 h-100 align-items-center"
};
var _hoisted_39 = {
  "class": "col-xl-7 col-md-9"
};
var _hoisted_40 = {
  "class": "wow animated fadeInUp",
  "data-wow-delay": "0.2s"
};
var _hoisted_41 = {
  "class": "wow animated fadeInUp",
  "data-wow-delay": "0.3s"
};
var _hoisted_42 = {
  "class": "link wow animated fadeInUp",
  "data-wow-delay": "0.4s"
};
var _hoisted_43 = {
  key: 1,
  "class": "col-lg-6"
};
var _hoisted_44 = {
  "class": "row"
};
var _hoisted_45 = {
  key: 0,
  "class": "co-12 mt-30"
};
var _hoisted_46 = ["href"];
var _hoisted_47 = ["src"];
var _hoisted_48 = {
  "class": "content"
};
var _hoisted_49 = {
  "class": "row w-100 h-100 align-items-center"
};
var _hoisted_50 = {
  "class": "col-12"
};
var _hoisted_51 = {
  "class": "wow animated red fadeInUp",
  "data-wow-delay": "0.2s"
};
var _hoisted_52 = {
  "class": "wow animated fadeInUp",
  "data-wow-delay": "0.3s"
};
var _hoisted_53 = {
  "class": "link wow animated fadeInUp",
  "data-wow-delay": "0.4s"
};
var _hoisted_54 = {
  key: 1,
  "class": "col-12 mt-30"
};
var _hoisted_55 = ["href"];
var _hoisted_56 = ["src"];
var _hoisted_57 = {
  "class": "content"
};
var _hoisted_58 = {
  "class": "row w-100 h-100 align-items-center"
};
var _hoisted_59 = {
  "class": "col-xxl-6 col-lg-9"
};
var _hoisted_60 = {
  "class": "wow animated fadeInUp",
  "data-wow-delay": "0.2s"
};
var _hoisted_61 = {
  "class": "wow animated fadeInUp",
  "data-wow-delay": "0.3s"
};
var _hoisted_62 = {
  "class": "link wow animated fadeInUp",
  "data-wow-delay": "0.4s"
};
var _hoisted_63 = {
  "class": "review-one pt-60 pb-60"
};
var _hoisted_64 = {
  "class": "container"
};
var _hoisted_65 = {
  "class": "row align-items-center"
};
var _hoisted_66 = {
  "class": "col-12 wow fadeInUp animated"
};
var _hoisted_67 = {
  "class": "reviewOneSlider owl-carousel"
};
var _hoisted_68 = {
  "class": "review-one__single-content"
};
var _hoisted_69 = {
  "class": "review-one__aurthor"
};
var _hoisted_70 = {
  "class": "thumb"
};
var _hoisted_71 = ["src"];
var _hoisted_72 = {
  "class": "review-one__review-text"
};
var _hoisted_73 = {
  href: "#0"
};
var _hoisted_74 = {
  key: 1,
  "class": "review-one__single-review"
};
var _hoisted_75 = {
  "class": "newsLetter-one border-0 style-two pt-60 pb-60 overflow-hidden"
};
var _hoisted_76 = {
  "class": "container"
};
var _hoisted_77 = {
  "class": "row"
};
var _hoisted_78 = {
  "class": "col-lg-4 col-md-6"
};
var _hoisted_79 = {
  "class": "newsLetter-one__content-box three d-flex align-items-center justify-content-md-start justify-content-center wow fadeInUp animated",
  "data-wow-delay": "0.3s"
};
var _hoisted_80 = {
  "class": "newsLetter-one__subscribe-box"
};
var _hoisted_81 = ["disabled", "aria-disabled"];
var _hoisted_82 = {
  "class": "form-group d-flex align-items-center justify-content-md-start justify-content-center mt-2"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("main", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" newsLetter_popup removed "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Start Main Slider "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Banner Carousel "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [$props.banners && $props.banners.length ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
    key: 0
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($props.banners, function (banner) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      "class": "slide",
      key: banner.id
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
      "class": "bg-img index-inline-1",
      src: banner.image || 'assets/images/home-three/home-3-bg.jpg',
      alt: "image"
    }, null, 8 /* PROPS */, _hoisted_5), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_8, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_10, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h6", _hoisted_11, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(banner.subtitle || 'Технические работы'), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h1", _hoisted_12, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(banner.title || 'Скоро здесь\nчто-то будет...'), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_13, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(banner.description || 'Внимание! На сайте ведутся технические работы, просьба ожидать.'), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: banner.link || '/',
      "class": "btn--primary button style2 wow animated fadeInUp"
    }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(banner.button_text || 'Главная'), 9 /* TEXT, PROPS */, _hoisted_14)])])])])])])]);
  }), 128 /* KEYED_FRAGMENT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
    key: 1
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" fallback static slides when no banners in DB "), _cache[4] || (_cache[4] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<div class=\"slide\"><div class=\"contant-box position-relative\"><img class=\"bg-img index-inline-2\" src=\"assets/images/home-three/home-3-bg.jpg\" alt=\"image\"><div class=\"content-holder p-0 absolute-content\"><div class=\"container w-100 h-100\"><div class=\"row align-items-center justify-content-start w-100 h-100\"><div class=\"col-xl-6 col-md-9\"><div class=\"content-common home3c slideup position-relative\"><h6 class=\"new wow animated fadeInUp\">Технические работы</h6><h1 class=\"wow animated fadeInUp\" data-wow-delay=\"0.4s\">Скоро здесь <br> что-то будет...</h1><p class=\"text wow animated fadeInUp\">Внимание! На сайте ведутся технические работы, просьба ожидать.</p><a href=\"/\" class=\"btn--primary button style2 wow animated fadeInUp\">Главная</a></div></div></div></div></div></div></div>", 1))], 64 /* STABLE_FRAGMENT */))])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" End Main Slider "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" 1 слайдер товаров "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_15, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_16, [_cache[7] || (_cache[7] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "row"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "col-12"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", {
    "class": "nav three nav-pills justify-content-center",
    id: "pills-tab-two",
    role: "tablist"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", {
    "class": "nav-item",
    role: "presentation"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "nav-link active",
    id: "pills-best-sellers-tab",
    "data-bs-toggle": "pill",
    "data-bs-target": "#pills-best-sellers",
    type: "button",
    role: "tab",
    "aria-controls": "pills-best-sellers",
    "aria-selected": "true"
  }, " Новые поступления ")])])])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_17, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_18, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_19, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_20, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_21, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($data.newArrivals, function (p) {
    var _ref, _ref2, _ref3, _ref4, _ref5, _ref6, _ref7, _ref8, _p$stock, _ref9, _ref0, _ref1, _ref10, _ref11, _ref12, _ref13, _ref14, _p$stock2;
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      key: p.id,
      "class": "products-three-single w-100 no-hover-swap"
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_22, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "/products/".concat(p.id),
      "class": "d-block"
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
      src: p.image || 'assets/images/home-three/products-1.jpg',
      "class": "first-img index-inline-3",
      alt: p.title || ''
    }, null, 8 /* PROPS */, _hoisted_24)], 8 /* PROPS */, _hoisted_23), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_25, [$options.getBadge(p) ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", {
      key: 0,
      "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)($options.getBadgeClass($options.getBadge(p)))
    }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($options.getBadge(p).label), 3 /* TEXT, CLASS */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "#",
      "class": "addcart btn--primary style2",
      "data-id": p.id,
      "data-stock": (_ref = (_ref2 = (_ref3 = (_ref4 = (_ref5 = (_ref6 = (_ref7 = (_ref8 = (_p$stock = p.stock) !== null && _p$stock !== void 0 ? _p$stock : p.count) !== null && _ref8 !== void 0 ? _ref8 : p.quantity) !== null && _ref7 !== void 0 ? _ref7 : p.available) !== null && _ref6 !== void 0 ? _ref6 : p.in_stock) !== null && _ref5 !== void 0 ? _ref5 : p.inventory) !== null && _ref4 !== void 0 ? _ref4 : p.stock_level) !== null && _ref3 !== void 0 ? _ref3 : p.quantity_available) !== null && _ref2 !== void 0 ? _ref2 : p.available_qty) !== null && _ref !== void 0 ? _ref : null
    }, " Добавить в корзину ", 8 /* PROPS */, _hoisted_26), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_27, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "/wishlist",
      "data-id": p.id,
      "data-title": p.title,
      "data-price": p.price,
      "data-image": p.image || p.image_url || '',
      "data-stock": (_ref9 = (_ref0 = (_ref1 = (_ref10 = (_ref11 = (_ref12 = (_ref13 = (_ref14 = (_p$stock2 = p.stock) !== null && _p$stock2 !== void 0 ? _p$stock2 : p.count) !== null && _ref14 !== void 0 ? _ref14 : p.quantity) !== null && _ref13 !== void 0 ? _ref13 : p.available) !== null && _ref12 !== void 0 ? _ref12 : p.in_stock) !== null && _ref11 !== void 0 ? _ref11 : p.inventory) !== null && _ref10 !== void 0 ? _ref10 : p.stock_level) !== null && _ref1 !== void 0 ? _ref1 : p.quantity_available) !== null && _ref0 !== void 0 ? _ref0 : p.available_qty) !== null && _ref9 !== void 0 ? _ref9 : null
    }, _toConsumableArray(_cache[5] || (_cache[5] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
      "class": "flaticon-heart"
    }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, "Избранное", -1 /* CACHED */)])), 8 /* PROPS */, _hoisted_28)])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_29, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(p.category || ''), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "/products/".concat(p.id),
      "class": "product-title"
    }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(p.title), 9 /* TEXT, PROPS */, _hoisted_30)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($options.formatPrice(p.price)), 1 /* TEXT */)])]);
  }), 128 /* KEYED_FRAGMENT */))])])]), _cache[6] || (_cache[6] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "loder"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    id: "overlay",
    "class": "index-inline-4"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "spinner"
  })])], -1 /* CACHED */))])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Categories tab End "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" catagory4 Start "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_31, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_32, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_33, [$props.homeCategories && $props.homeCategories.length ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
    key: 0
  }, [$props.homeCategories[0] ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_34, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: $props.homeCategories[0].link || '/login',
    "class": "catagory-single one home3cat"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: $props.homeCategories[0].image || 'assets/images/home-three/cat-1.png',
    alt: "#",
    "class": "background-img bg-img imgone"
  }, null, 8 /* PROPS */, _hoisted_36), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_37, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_38, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_39, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", _hoisted_40, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[0].subtitle || ''), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", _hoisted_41, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[0].title || ''), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_42, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[0].description || 'explore now'), 1 /* TEXT */)])])])], 8 /* PROPS */, _hoisted_35)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $props.homeCategories.length > 1 ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_43, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_44, [$props.homeCategories[1] ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_45, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: $props.homeCategories[1].link || '/login',
    "class": "catagory-single home3cat"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: $props.homeCategories[1].image || 'assets/images/home-three/catbg-3.png',
    alt: "",
    "class": "background-img bg-img"
  }, null, 8 /* PROPS */, _hoisted_47), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_48, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_49, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_50, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", _hoisted_51, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[1].subtitle || ''), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", _hoisted_52, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[1].title || ''), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_53, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[1].description || 'explore now'), 1 /* TEXT */)])])])], 8 /* PROPS */, _hoisted_46)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $props.homeCategories[2] ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_54, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: $props.homeCategories[2].link || '/login',
    "class": "catagory-single home3cat"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: $props.homeCategories[2].image || 'assets/images/home-three/catbg-2.png',
    alt: "",
    "class": "background-img bg-img"
  }, null, 8 /* PROPS */, _hoisted_56), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_57, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_58, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_59, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", _hoisted_60, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[2].subtitle || ''), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", _hoisted_61, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[2].title || ''), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_62, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.homeCategories[2].description || 'explore now'), 1 /* TEXT */)])])])], 8 /* PROPS */, _hoisted_55)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)], 64 /* STABLE_FRAGMENT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
    key: 1
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" fallback static content when no categories "), _cache[8] || (_cache[8] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<div class=\"col-lg-6 h-100 mt-30\"><a href=\"/login\" class=\"catagory-single one home3cat\"><img src=\"assets/images/home-three/cat-1.png\" alt=\"#\" class=\"background-img bg-img imgone\"><div class=\"content\"><div class=\"row w-100 h-100 align-items-center\"><div class=\"col-xl-7 col-md-9\"><h5 class=\"wow animated fadeInUp\" data-wow-delay=\"0.2s\"> Категория</h5><h3 class=\"wow animated fadeInUp\" data-wow-delay=\"0.3s\"> Описание</h3><span class=\"link wow animated fadeInUp\" data-wow-delay=\"0.4s\"> Подробнее</span></div></div></div></a></div><div class=\"col-lg-6\"><div class=\"row\"><div class=\"co-12 mt-30\"><a href=\"/login\" class=\"catagory-single home3cat\"><img src=\"assets/images/home-three/catbg-3.png\" alt=\"\" class=\"background-img bg-img\"><div class=\"content\"><div class=\"row w-100 h-100 align-items-center\"><div class=\"col-12\"><h5 class=\"wow animated red fadeInUp\" data-wow-delay=\"0.2s\"> Категория</h5><h3 class=\"wow animated fadeInUp\" data-wow-delay=\"0.3s\"> Описание</h3><span class=\"link wow animated fadeInUp\" data-wow-delay=\"0.4s\"> Подробнее</span></div></div></div></a></div><div class=\"col-12 mt-30\"><a href=\"/login\" class=\"catagory-single home3cat\"><img src=\"assets/images/home-three/catbg-2.png\" alt=\"\" class=\"background-img bg-img\"><div class=\"content\"><div class=\"row w-100 h-100 align-items-center\"><div class=\"col-xxl-6 col-lg-9\"><h5 class=\"wow animated fadeInUp\" data-wow-delay=\"0.2s\"> Категория</h5><h3 class=\"wow animated fadeInUp\" data-wow-delay=\"0.3s\"> Описание</h3><span class=\"link wow animated fadeInUp\" data-wow-delay=\"0.4s\"> Подробнее</span></div></div></div></a></div></div></div>", 2))], 64 /* STABLE_FRAGMENT */))])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" catagory4 End "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" core-features Start "), _cache[14] || (_cache[14] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<section class=\"core-features pt-120 mb-60 overflow-hidden\"><div class=\"container auto-container\"><div class=\"row mt--30\"><div class=\"col-xxl-3 col-md-6 mt-30 wow fadeInUp animated\" data-wow-delay=\"0.2s\"><div class=\"core-features__box d-flex ms-0\"><span class=\"one\"></span> <span class=\"two\"></span><div class=\"icon\"><img src=\"assets/images/icon/f-icon-1.png\" alt=\"\"></div><div class=\"core-features__box-content\"><a href=\"/login\" class=\"d-block\"><h4> Безопасная оплата </h4></a><p>Мы используем защищённые платёжные системы, поэтому ваши данные всегда в безопасности.</p></div></div></div><div class=\"col-xxl-3 col-md-6 mt-30 wow fadeInUp animated\" data-wow-delay=\"0.3s\"><div class=\"core-features__box d-flex\"><span class=\"one\"></span> <span class=\"two\"></span><div class=\"icon\"><img src=\"assets/images/icon/f-icon-2.png\" alt=\"\"></div><div class=\"core-features__box-content\"><a href=\"/login\" class=\"d-block\"><h4> 24/7 быстрая доставка </h4></a><p>Доставляем заказы в любое время суток - быстро, аккуратно и точно к вашему празднику.</p></div></div></div><div class=\"col-xxl-3 col-md-6 mt-30 wow fadeInUp animated\" data-wow-delay=\"0.4s\"><div class=\"core-features__box d-flex\"><span class=\"one\"></span> <span class=\"two\"></span><div class=\"icon\"><img src=\"assets/images/icon/f-icon-3.png\" alt=\"\"></div><div class=\"core-features__box-content\"><a href=\"/login\" class=\"d-block\"><h4> Возврат средств </h4></a><p>Если с заказом возникнет проблема, мы быстро оформим возврат или компенсируем стоимость.</p></div></div></div><div class=\"col-xxl-3 col-md-6 mt-30 wow fadeInUp animated\" data-wow-delay=\"0.5s\"><div class=\"core-features__box d-flex me-0\"><span class=\"one\"></span> <span class=\"two\"></span><div class=\"icon\"><img src=\"assets/images/icon/f-icon-4.png\" alt=\"\"></div><div class=\"core-features__box-content\"><a href=\"/login\" class=\"d-block\"><h4> Быстрая поддержка </h4></a><p>Мы всегда на связи и готовы помочь с выбором, оформлением заказа или любым вопросом.</p></div></div></div></div></div></section>", 1)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" review-one Start "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_63, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_64, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_65, [_cache[11] || (_cache[11] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "col-12"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "review-one__section-head text-center wow fadeInUp animated"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "title"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h2", null, "Что говорят клиенты")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Наши отзывы")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_66, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_67, [$props.testimonials && $props.testimonials.length ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
    key: 0
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($props.testimonials, function (t) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      "class": "review-one__single-review",
      key: t.id
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_68, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_69, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_70, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
      src: t.avatar || 'assets/images/testimonial/testimonial-v1-1.png',
      alt: ""
    }, null, 8 /* PROPS */, _hoisted_71)]), _cache[9] || (_cache[9] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
      "class": "quate"
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
      "class": "flaticon-right-quotes-symbol"
    })], -1 /* CACHED */))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_72, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(t.text || '—'), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", _hoisted_73, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(t.author || 'Anonymous'), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(t.city || ''), 1 /* TEXT */)])])]);
  }), 128 /* KEYED_FRAGMENT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_74, _toConsumableArray(_cache[10] || (_cache[10] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<div class=\"review-one__single-content\"><div class=\"review-one__aurthor\"><div class=\"thumb\"><img src=\"assets/images/testimonial/testimonial-v1-1.png\" alt=\"\"></div> <span class=\"quate\"><i class=\"flaticon-right-quotes-symbol\"></i></span></div><div class=\"review-one__review-text\"><p> “Отзыв клиента” </p><h4><a href=\"#0\">Имя Фамилия </a></h4> <span> Город</span></div></div>", 1)]))))])])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" newsLetter-one Start "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" newsLetter-one style-two Start "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_75, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_76, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_77, [_cache[13] || (_cache[13] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<div class=\"col-lg-4 col-md-6\"><div class=\"newsLetter-one__content-box d-flex align-items-center justify-content-md-start justify-content-center wow fadeInUp animated\" data-wow-delay=\"0.1s\"><div class=\"thumb\"><img src=\"assets/images/home-two/envalop.png\" alt=\"\" class=\"envelope-60\"></div><h3 class=\"t36\"><span>Подпишись на </span>Рассылку </h3></div></div><div class=\"col-lg-4 col-md-6\"><div class=\"newsLetter-one__content-box d-flex align-items-center justify-content-md-start justify-content-center wow fadeInUp animated\" data-wow-delay=\"0.2s\"><div class=\"w-100\"><h6 class=\"text-md-start text-center\">Подпишитесь на рассылку и получайте еженедельные скидки на заказы! </h6></div></div></div>", 2)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_78, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_79, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("form", {
    onSubmit: _cache[3] || (_cache[3] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {
      return $options.subscribeNewsletter && $options.subscribeNewsletter.apply($options, arguments);
    }, ["prevent"])),
    "class": "form"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_80, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "email",
    placeholder: "Ваш email",
    name: "email",
    "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
      return $data.newsletterEmail = $event;
    }),
    required: ""
  }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $data.newsletterEmail]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "submit",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["subscrib-btn", {
      disabled: !$data.newsletterAgree
    }]),
    disabled: !$data.newsletterAgree,
    "aria-disabled": !$data.newsletterAgree,
    onClick: _cache[1] || (_cache[1] = function () {
      return $options.onSubscribeClick && $options.onSubscribeClick.apply($options, arguments);
    })
  }, " Подписаться ", 10 /* CLASS, PROPS */, _hoisted_81)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_82, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "checkbox",
    id: "newsletterAgree",
    "onUpdate:modelValue": _cache[2] || (_cache[2] = function ($event) {
      return $data.newsletterAgree = $event;
    })
  }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelCheckbox, $data.newsletterAgree]]), _cache[12] || (_cache[12] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
    "for": "newsletterAgree",
    "class": "ms-2"
  }, "Я согласен получать рассылку", -1 /* CACHED */))])], 32 /* NEED_HYDRATION */)])])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" newsLetter-one style-two End ")])]);
}

/***/ },

/***/ "./resources/js/stores/cart.js"
/*!*************************************!*\
  !*** ./resources/js/stores/cart.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useCartStore: () => (/* binding */ useCartStore)
/* harmony export */ });
/* harmony import */ var pinia__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! pinia */ "./node_modules/pinia/dist/pinia.mjs");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }


var useCartStore = (0,pinia__WEBPACK_IMPORTED_MODULE_0__.defineStore)('cart', function () {
  var cart = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)([]);
  function load() {
    try {
      var raw = localStorage.getItem('cart');
      var parsed = raw ? JSON.parse(raw) : [];
      cart.value = Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.warn('Не удалось загрузить корзину из localStorage', e);
      cart.value = [];
    }
  }
  function save() {
    try {
      localStorage.setItem('cart', JSON.stringify(cart.value || []));
    } catch (e) {
      console.warn('Не удалось сохранить корзину в localStorage', e);
    }
  }
  var products = (0,vue__WEBPACK_IMPORTED_MODULE_1__.computed)(function () {
    return (cart.value || []).map(function (item) {
      var _ref, _ref2, _item$id, _ref3, _item$title, _ref4, _item$price, _ref5, _ref6, _item$image;
      var id = String((_ref = (_ref2 = (_item$id = item.id) !== null && _item$id !== void 0 ? _item$id : item.product_id) !== null && _ref2 !== void 0 ? _ref2 : item.productId) !== null && _ref !== void 0 ? _ref : item);
      var qty = Number(item.qty || item.quantity || 1) || 1;
      var title = (_ref3 = (_item$title = item.title) !== null && _item$title !== void 0 ? _item$title : item.name) !== null && _ref3 !== void 0 ? _ref3 : '';
      var price = Number((_ref4 = (_item$price = item.price) !== null && _item$price !== void 0 ? _item$price : item.unit_price) !== null && _ref4 !== void 0 ? _ref4 : 0) || 0;
      var image = (_ref5 = (_ref6 = (_item$image = item.image) !== null && _item$image !== void 0 ? _item$image : item.image_url) !== null && _ref6 !== void 0 ? _ref6 : item.preview_image) !== null && _ref5 !== void 0 ? _ref5 : '';
      return {
        id: id,
        qty: qty,
        title: title,
        price: price,
        image: image,
        subtotal: price * qty
      };
    });
  });
  function recalc() {
    // products is computed; recalc triggers via save/load
  }

  // Helper: detect stock for a product id or from a provided product object
  function detectStock(productOrId) {
    try {
      var id = null;
      var fromObj = null;
      if (_typeof(productOrId) === 'object' && productOrId !== null) {
        fromObj = productOrId;
        if (productOrId.id !== undefined) id = String(productOrId.id);
      } else if (productOrId !== undefined && productOrId !== null) {
        id = String(productOrId);
      }

      // prefer explicit fields on object
      if (fromObj) {
        var _ref7, _ref8, _ref9, _ref0, _ref1, _ref10, _ref11, _ref12, _fromObj$stock;
        var cand = (_ref7 = (_ref8 = (_ref9 = (_ref0 = (_ref1 = (_ref10 = (_ref11 = (_ref12 = (_fromObj$stock = fromObj.stock) !== null && _fromObj$stock !== void 0 ? _fromObj$stock : fromObj.available) !== null && _ref12 !== void 0 ? _ref12 : fromObj.stock_quantity) !== null && _ref11 !== void 0 ? _ref11 : fromObj.qty_available) !== null && _ref10 !== void 0 ? _ref10 : fromObj.available_qty) !== null && _ref1 !== void 0 ? _ref1 : fromObj.in_stock) !== null && _ref0 !== void 0 ? _ref0 : fromObj.inventory) !== null && _ref9 !== void 0 ? _ref9 : fromObj.stock_level) !== null && _ref8 !== void 0 ? _ref8 : fromObj.quantity_available) !== null && _ref7 !== void 0 ? _ref7 : null;
        if (cand !== undefined && cand !== null) {
          var n = Number(cand);
          // Treat zero from an object as non-authoritative (server may omit/zero it).
          if (Number.isFinite(n) && n > 0) return Math.max(0, Math.floor(n));
        }
      }

      // If no id, nothing else to do
      if (!id) return null;

      // DOM detection (best-effort)
      if (typeof window !== 'undefined' && typeof document !== 'undefined' && document.querySelector) {
        try {
          var rootSelectors = ["[data-id=\"".concat(id, "\"]"), "[data-product-id=\"".concat(id, "\"]")];
          for (var _i = 0, _rootSelectors = rootSelectors; _i < _rootSelectors.length; _i++) {
            var rs = _rootSelectors[_i];
            var rootEl = document.querySelector(rs);
            if (!rootEl) continue;
            var dsVal = rootEl.dataset && (rootEl.dataset.stock || rootEl.dataset.available);
            if (dsVal !== undefined && dsVal !== null) {
              var m0 = String(dsVal).match(/(\d+)/);
              if (m0 && m0[1]) {
                return Number(m0[1]);
              }
            }
            var childSelectors = ['[data-stock]', '.stock-qty', '.availability', '.product-stock'];
            for (var _i2 = 0, _childSelectors = childSelectors; _i2 < _childSelectors.length; _i2++) {
              var cs = _childSelectors[_i2];
              var child = rootEl.querySelector(cs);
              if (!child) continue;
              var dsChild = child.dataset && (child.dataset.stock || child.dataset.available);
              var rawText = dsChild !== undefined && dsChild !== null ? String(dsChild) : (child.textContent || '').trim();
              // Only accept numeric text when element class suggests it's a stock indicator
              var classHint = child.className || '' || '';
              var hasHintClass = /stock-qty|availability|product-stock/i.test(classHint);
              var hasKeyword = /в наличии|в наличии:|шт\.?|остат|остаток|available|in stock|pieces|pcs/i.test(rawText);
              if (!dsChild && !hasHintClass && !hasKeyword) continue;
              var m = String(rawText).match(/(\d+)/);
              if (m && m[1]) {
                return Number(m[1]);
              }
            }
            if (detectedStock !== undefined) break;
          }

          // As a last resort, search anywhere for an element with data-stock and matching data-id in same node
          var candidates = document.querySelectorAll('[data-stock], [data-available]');
          for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            var foundId = null;
            try {
              if (el.dataset && (el.dataset.id || el.dataset.productId)) foundId = el.dataset.id || el.dataset.productId;else {
                var ancestor = el.closest('[data-id], [data-product-id]');
                if (ancestor && ancestor.dataset) foundId = ancestor.dataset.id || ancestor.dataset.productId;
              }
            } catch (ee) {
              foundId = null;
            }
            if (!foundId) continue;
            if (String(foundId) !== String(id)) continue;
            var v = el.dataset && (el.dataset.stock || el.dataset.available);
            var raw = v !== undefined && v !== null ? String(v) : (el.textContent || '').trim();
            // require either dataset or context keywords to avoid reading prices
            var _hasKeyword = /в наличии|шт\.?|остат|остаток|available|in stock|pieces|pcs/i.test(raw);
            if (v === undefined && !_hasKeyword) continue;
            var _m = String(raw).match(/(\d+)/);
            if (_m && _m[1]) {
              return Number(_m[1]);
            }
          }
        } catch (e) {/* ignore */}
      }
    } catch (e) {/* ignore */}
    return null;
  }
  function add(productOrId) {
    var qty = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    if (!productOrId) return;
    var id;
    var title = '';
    var price = 0;
    var image = '';
    var DEDUP_MS = 600;
    try {
      if (typeof window !== 'undefined' && !window.__recent_cart_adds__) window.__recent_cart_adds__ = {};
    } catch (e) {}
    if (_typeof(productOrId) === 'object' && productOrId.id !== undefined) {
      var _productOrId$title, _ref13, _productOrId$image_ur;
      id = String(productOrId.id);
      title = (_productOrId$title = productOrId.title) !== null && _productOrId$title !== void 0 ? _productOrId$title : '';
      price = Number(productOrId.price) || 0;
      image = (_ref13 = (_productOrId$image_ur = productOrId.image_url) !== null && _productOrId$image_ur !== void 0 ? _productOrId$image_ur : productOrId.image) !== null && _ref13 !== void 0 ? _ref13 : '';
    } else {
      id = String(productOrId);
    }
    // If a recent add for this id was recorded, skip to avoid duplicate adds
    try {
      var last = typeof window !== 'undefined' && window.__recent_cart_adds__ && window.__recent_cart_adds__[String(id)] || 0;
      if (last && Date.now() - last < DEDUP_MS) {
        // send blocked event so UI can explain why (too-fast clicks)
        try {
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('cart-item-add-blocked', {
              detail: {
                id: String(id),
                reason: 'debounce',
                message: 'Вы слишком быстро кликаете — пожалуйста, подождите.'
              }
            }));
          }
        } catch (ee) {/* ignore */}
        return false;
      }
    } catch (e) {/* ignore */}
    var addQty = Math.max(1, Number(qty) || 1);

    // If caller provided stock/available info on the product object, enforce it here
    var detectedStock = null;
    try {
      if (_typeof(productOrId) === 'object' && productOrId !== null) {
        var _ref14, _ref15, _ref16, _productOrId$stock;
        var cand = (_ref14 = (_ref15 = (_ref16 = (_productOrId$stock = productOrId.stock) !== null && _productOrId$stock !== void 0 ? _productOrId$stock : productOrId.available) !== null && _ref16 !== void 0 ? _ref16 : productOrId.stock_quantity) !== null && _ref15 !== void 0 ? _ref15 : productOrId.qty_available) !== null && _ref14 !== void 0 ? _ref14 : productOrId.available_qty;
        if (cand !== undefined && cand !== null) {
          var n = Number(cand);
          // Do not trust zero coming from the product object; prefer DOM or other sources.
          if (Number.isFinite(n) && n > 0) detectedStock = Math.max(0, Math.floor(n));
        }
      }
    } catch (e) {/* ignore */}
    var existing = cart.value.find(function (item) {
      return String(item.id) === String(id);
    });
    var currentQty = existing ? Number(existing.qty) || 0 : 0;

    // If not provided by caller, use the centralized detector which inspects both object and DOM
    if (detectedStock === null) {
      try {
        var ds = detectStock(productOrId);
        if (ds !== null && ds !== undefined) detectedStock = ds;
      } catch (e) {/* ignore */}
    }
    if (detectedStock !== null && detectedStock !== undefined && Number.isFinite(Number(detectedStock))) {
      // Enforce strictly: if detectedStock is known (including 0), do not allow exceeding it
      if (currentQty + addQty > Number(detectedStock)) {
        // dispatch an out-of-stock event so UI can show the error toast
        try {
          if (typeof window !== 'undefined') {
            var detail = {
              id: String(id),
              requested: addQty,
              current: currentQty,
              available: Number(detectedStock),
              title: title,
              message: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E: ".concat(Number(detectedStock), " \u0448\u0442., \u0432\u044B \u043F\u043E\u043F\u044B\u0442\u0430\u043B\u0438\u0441\u044C \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C ").concat(currentQty + addQty, " \u0448\u0442.")
            };
            window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', {
              detail: detail
            }));
          }
        } catch (e) {/* ignore */}
        return false;
      }
    }
    if (existing) {
      existing.qty = Number(existing.qty) + addQty;
    } else {
      // store stock if provided so later operations can also respect it
      var entry = {
        id: id,
        qty: addQty,
        title: title,
        price: price,
        image: image
      };
      if (detectedStock !== null) entry.stock = detectedStock;
      cart.value.push(entry);
    }
    save();
    // mark recent add timestamp so other handlers can dedupe
    try {
      if (typeof window !== 'undefined' && window.__recent_cart_adds__) window.__recent_cart_adds__[String(id)] = Date.now();
    } catch (e) {}
    // emit a global event so UI (toasts) can react to any add
    try {
      if (typeof window !== 'undefined') {
        var _detail = {
          id: String(id),
          qty: addQty,
          title: title,
          price: price,
          image: image
        };
        window.dispatchEvent(new CustomEvent('cart-item-added', {
          detail: _detail
        }));
      }
    } catch (e) {/* ignore */}
    return true;
  }
  function remove(id) {
    cart.value = cart.value.filter(function (x) {
      return String(x.id) !== String(id);
    });
    save();
  }
  function setQty(id, qty) {
    var idx = cart.value.findIndex(function (c) {
      return String(c.id) === String(id);
    });
    var v = Math.max(1, Number(qty) || 1);

    // Detect stock (prefer stored entry.stock, then DOM/product data)
    var stock = null;
    try {
      if (idx !== -1 && cart.value[idx].stock !== undefined && cart.value[idx].stock !== null) stock = Number(cart.value[idx].stock);
      if (stock === null) stock = detectStock(id);
    } catch (e) {
      stock = null;
    }
    if (stock !== null && v > Number(stock)) {
      // dispatch out-of-stock event
      try {
        if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', {
          detail: {
            id: String(id),
            requested: v,
            available: stock,
            message: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E: ".concat(stock, " \u0448\u0442., \u0432\u044B \u043F\u043E\u043F\u044B\u0442\u0430\u043B\u0438\u0441\u044C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C ").concat(v, " \u0448\u0442.")
          }
        }));
      } catch (e) {}
      return false;
    }
    if (idx !== -1) {
      cart.value[idx].qty = v;
    } else {
      var entry = {
        id: id,
        qty: v
      };
      if (stock !== null) entry.stock = stock;
      cart.value.push(entry);
    }
    save();
    return true;
  }
  function increase(id) {
    var idx = cart.value.findIndex(function (c) {
      return String(c.id) === String(id);
    });
    if (idx === -1) return false;
    var current = Number(cart.value[idx].qty || 0) || 0;
    var ok = setQty(id, current + 1);
    return ok;
  }
  function decrease(id) {
    var idx = cart.value.findIndex(function (c) {
      return String(c.id) === String(id);
    });
    if (idx !== -1) {
      cart.value[idx].qty = Math.max(1, Number(cart.value[idx].qty || 1) - 1);
      save();
    }
  }
  var totals = (0,vue__WEBPACK_IMPORTED_MODULE_1__.computed)(function () {
    var subtotal = products.value.reduce(function (s, p) {
      return s + (Number(p.price) || 0) * (Number(p.qty) || 0);
    }, 0);
    var shipping = 0; // delivery excluded from totals
    return {
      subtotal: subtotal,
      shipping: shipping,
      total: subtotal // do not include shipping
    };
  });

  // Initialize
  load();

  // react to storage changes from other tabs
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', function (ev) {
      if (ev.key === 'cart') load();
    });
  }
  return {
    cart: cart,
    products: products,
    totals: totals,
    load: load,
    save: save,
    add: add,
    remove: remove,
    setQty: setQty,
    increase: increase,
    decrease: decrease,
    detectStock: detectStock
  };
});

/***/ },

/***/ "./node_modules/vue-loader/dist/exportHelper.js"
/*!******************************************************!*\
  !*** ./node_modules/vue-loader/dist/exportHelper.js ***!
  \******************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
// runtime helper for setting properties on components
// in a tree-shakable way
exports["default"] = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
        target[key] = val;
    }
    return target;
};


/***/ },

/***/ "./resources/js/Layouts/PublicLayout.vue"
/*!***********************************************!*\
  !*** ./resources/js/Layouts/PublicLayout.vue ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _PublicLayout_vue_vue_type_template_id_d7ec6c12__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./PublicLayout.vue?vue&type=template&id=d7ec6c12 */ "./resources/js/Layouts/PublicLayout.vue?vue&type=template&id=d7ec6c12");
/* harmony import */ var _PublicLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./PublicLayout.vue?vue&type=script&lang=js */ "./resources/js/Layouts/PublicLayout.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_PublicLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_PublicLayout_vue_vue_type_template_id_d7ec6c12__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/Layouts/PublicLayout.vue"]])
/* hot reload */
if (false) // removed by dead control flow
{}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ },

/***/ "./resources/js/Pages/Main/Index.vue"
/*!*******************************************!*\
  !*** ./resources/js/Pages/Main/Index.vue ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Index_vue_vue_type_template_id_01e54d45__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=01e54d45 */ "./resources/js/Pages/Main/Index.vue?vue&type=template&id=01e54d45");
/* harmony import */ var _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js */ "./resources/js/Pages/Main/Index.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_Index_vue_vue_type_template_id_01e54d45__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/Pages/Main/Index.vue"]])
/* hot reload */
if (false) // removed by dead control flow
{}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ },

/***/ "./resources/js/Layouts/PublicLayout.vue?vue&type=script&lang=js"
/*!***********************************************************************!*\
  !*** ./resources/js/Layouts/PublicLayout.vue?vue&type=script&lang=js ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_PublicLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_PublicLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./PublicLayout.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/PublicLayout.vue?vue&type=script&lang=js");
 

/***/ },

/***/ "./resources/js/Pages/Main/Index.vue?vue&type=script&lang=js"
/*!*******************************************************************!*\
  !*** ./resources/js/Pages/Main/Index.vue?vue&type=script&lang=js ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Index.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Index.vue?vue&type=script&lang=js");
 

/***/ },

/***/ "./resources/js/Layouts/PublicLayout.vue?vue&type=template&id=d7ec6c12"
/*!*****************************************************************************!*\
  !*** ./resources/js/Layouts/PublicLayout.vue?vue&type=template&id=d7ec6c12 ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_PublicLayout_vue_vue_type_template_id_d7ec6c12__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_PublicLayout_vue_vue_type_template_id_d7ec6c12__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./PublicLayout.vue?vue&type=template&id=d7ec6c12 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/PublicLayout.vue?vue&type=template&id=d7ec6c12");


/***/ },

/***/ "./resources/js/Pages/Main/Index.vue?vue&type=template&id=01e54d45"
/*!*************************************************************************!*\
  !*** ./resources/js/Pages/Main/Index.vue?vue&type=template&id=01e54d45 ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Index_vue_vue_type_template_id_01e54d45__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Index_vue_vue_type_template_id_01e54d45__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Index.vue?vue&type=template&id=01e54d45 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Index.vue?vue&type=template&id=01e54d45");


/***/ }

}]);