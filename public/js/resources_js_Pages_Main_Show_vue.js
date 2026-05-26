"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_Pages_Main_Show_vue"],{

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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Show.vue?vue&type=script&setup=true&lang=js"
/*!*********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Show.vue?vue&type=script&setup=true&lang=js ***!
  \*********************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Layouts_PublicLayout_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Layouts/PublicLayout.vue */ "./resources/js/Layouts/PublicLayout.vue");
/* harmony import */ var _assets_css_style_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../assets/css/style.css */ "./public/assets/css/style.css");
/* harmony import */ var _assets_css_custom_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../assets/css/custom.css */ "./public/assets/css/custom.css");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @inertiajs/inertia-vue3 */ "./node_modules/@inertiajs/inertia-vue3/dist/index.js");
/* harmony import */ var _stores_cart__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../stores/cart */ "./resources/js/stores/cart.js");
/* harmony import */ var nouislider__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! nouislider */ "./node_modules/nouislider/dist/nouislider.mjs");
/* harmony import */ var nouislider_dist_nouislider_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! nouislider/dist/nouislider.css */ "./node_modules/nouislider/dist/nouislider.css");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n2 = 0, F = function F() {}; return { s: F, n: function n() { return _n2 >= r.length ? { done: !0 } : { done: !1, value: r[_n2++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

// use global stylesheet from public assets so component styles are consistent





// temporary: allow reading debug flag from query string



// Состояние для фильтров
var MAX_NAME = 50;
var MAX_EMAIL = 100;
var MAX_PHONE_DIGITS = 11; // digits-only limit
var MAX_QUICK_BUY_QTY = 99;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'Show',
  props: {
    products: {
      type: [Object, Array],
      // Может быть коллекция или массив
      required: false
    },
    product: {
      type: Object,
      required: false
    },
    // Дополнительные пропсы могут включать фильтры, поисковые запросы и т.д.
    filters: Object
  },
  setup: function setup(__props, _ref) {
    var __expose = _ref.expose;
    __expose();
    function readDebugFlag() {
      try {
        var params = new URLSearchParams(window.location.search);
        return params.get('debug') === '1' || params.get('debug') === 'true';
      } catch (e) {
        return false;
      }
    }
    var __debug_ui = readDebugFlag();

    // Add a page-specific body class so global CSS overrides apply only here
    function addBodyClass() {
      try {
        document.body.classList.add('page-product-show');
      } catch (e) {/* ignore */}
    }
    function removeBodyClass() {
      try {
        document.body.classList.remove('page-product-show');
      } catch (e) {/* ignore */}
    }
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onMounted)(function () {
      return addBodyClass();
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onUnmounted)(function () {
      return removeBodyClass();
    });
    var filterList = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)({
      categories: [],
      tags: [],
      price: null
    });

    // (formatCurrency removed — не используется в этом шаблоне)

    // Получение данных для фильтров
    function getFilterList() {
      return _getFilterList.apply(this, arguments);
    } // 1. ИНЕРЦИЯ: Определение пропсов (Props) для приема данных из Laravel
    // Предполагается, что контроллер Laravel передает данные о продуктах
    // как объект (чаще всего это пагинированная коллекция).
    function _getFilterList() {
      _getFilterList = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var response, data, _t;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              _context2.p = 0;
              _context2.n = 1;
              return axios.get('/api/products/filters');
            case 1:
              response = _context2.v;
              // Приводим min/max к числам, чтобы избежать ошибок типа toFixed is not a function
              data = response.data || {};
              if (data.price) {
                data.price.min = Number(data.price.min);
                data.price.max = Number(data.price.max);
              }
              filterList.value = data;
              _context2.n = 3;
              break;
            case 2:
              _context2.p = 2;
              _t = _context2.v;
              console.error('Ошибка при загрузке фильтров:', _t);
            case 3:
              return _context2.a(2);
          }
        }, _callee2, null, [[0, 2]]);
      }));
      return _getFilterList.apply(this, arguments);
    }
    var props = __props;

    // Утилита форматирования цены с символом рубля
    function formatPrice(val) {
      if (val === null || val === undefined || val === '') return '';
      // Попробуем привести к числу
      var n = Number(val);
      if (!Number.isFinite(n)) return String(val);
      // Отображаем с двумя знаками после запятой и символом ₽
      return n.toFixed(2) + ' ₽';
    }

    // Вычисляемые значения для категории и тегов (поддержка разных имен полей)
    var categoryTitle = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var _ref2, _props$product$catego, _props$product$catego2, _props$product$catego3;
      if (!props.product) return '';
      return (_ref2 = (_props$product$catego = (_props$product$catego2 = props.product.category) === null || _props$product$catego2 === void 0 ? void 0 : _props$product$catego2.title) !== null && _props$product$catego !== void 0 ? _props$product$catego : (_props$product$catego3 = props.product.category) === null || _props$product$catego3 === void 0 ? void 0 : _props$product$catego3.name) !== null && _ref2 !== void 0 ? _ref2 : '';
    });
    var tagsText = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      if (!props.product) return '';
      var tags = props.product.tags;
      if (!tags) return '';
      if (Array.isArray(tags)) {
        return tags.map(function (t) {
          var _ref3, _t$title;
          return (_ref3 = (_t$title = t.title) !== null && _t$title !== void 0 ? _t$title : t.name) !== null && _ref3 !== void 0 ? _ref3 : '';
        }).filter(Boolean).join(', ');
      }
      // если передали строку
      return String(tags || '');
    });

    // Stock / quantity on hand
    var stockCount = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var _ref4, _ref5, _ref6, _ref7, _ref8, _ref9, _ref0, _ref1, _props$product$count;
      if (!props.product) return 0;
      // Поддерживаем разные имена поля: count, quantity, stock и другие варианты
      var raw = (_ref4 = (_ref5 = (_ref6 = (_ref7 = (_ref8 = (_ref9 = (_ref0 = (_ref1 = (_props$product$count = props.product.count) !== null && _props$product$count !== void 0 ? _props$product$count : props.product.quantity) !== null && _ref1 !== void 0 ? _ref1 : props.product.stock) !== null && _ref0 !== void 0 ? _ref0 : props.product.available) !== null && _ref9 !== void 0 ? _ref9 : props.product.in_stock) !== null && _ref8 !== void 0 ? _ref8 : props.product.inventory) !== null && _ref7 !== void 0 ? _ref7 : props.product.stock_level) !== null && _ref6 !== void 0 ? _ref6 : props.product.quantity_available) !== null && _ref5 !== void 0 ? _ref5 : props.product.available_qty) !== null && _ref4 !== void 0 ? _ref4 : 0;
      var n = Number(raw);
      if (!Number.isFinite(n)) return 0;
      return Math.max(0, Math.trunc(n));
    });
    var stockText = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      if (stockCount.value <= 0) return 'Out of stock';
      return "Order Now, Only ".concat(stockCount.value, " Left !");
    });

    // Собираем галерею изображений продукта в правильном порядке
    function resolveImg(url) {
      if (!url) return '/assets/images/placeholder.png';
      if (typeof url !== 'string') return '/assets/images/placeholder.png';
      var trimmed = url.trim();
      if (trimmed.startsWith('http') || trimmed.startsWith('/')) return trimmed;
      if (trimmed.startsWith('storage/')) return "/".concat(trimmed.replace(/^\/+/, ''));
      if (trimmed.startsWith('assets/')) return "/".concat(trimmed.replace(/^\/+/, ''));
      // If frontend stored path begins with images/, normalize to assets/images/shop/<file>
      if (trimmed.startsWith('images/')) return "/assets/images/shop/".concat(trimmed.replace(/^images\//, ''));
      // If the value looks like a plain filename (no slashes), prefer storage images (uploaded files)
      if (!trimmed.includes('/')) {
        return "/storage/images/".concat(trimmed);
      }

      // Default: assume the value is a path relative to assets/images/shop
      return "/assets/images/shop/".concat(trimmed.replace(/^\/+/, ''));
    }

    // Helpers to read product fields with fallbacks
    function getProductTitle(p) {
      return (p === null || p === void 0 ? void 0 : p.title) || (p === null || p === void 0 ? void 0 : p.name) || (p === null || p === void 0 ? void 0 : p.product_title) || (p === null || p === void 0 ? void 0 : p.title_ru) || (p === null || p === void 0 ? void 0 : p.name_ru) || '';
    }
    function getProductCategoryTitle(p) {
      var _p$category, _p$category2;
      return (p === null || p === void 0 || (_p$category = p.category) === null || _p$category === void 0 ? void 0 : _p$category.title) || (p === null || p === void 0 ? void 0 : p.category_name) || (p === null || p === void 0 ? void 0 : p.category_title) || (p === null || p === void 0 || (_p$category2 = p.category) === null || _p$category2 === void 0 ? void 0 : _p$category2.name) || '';
    }
    function getProductPriceValue(p) {
      // try common price fields
      var candidates = [p === null || p === void 0 ? void 0 : p.price, p === null || p === void 0 ? void 0 : p.final_price, p === null || p === void 0 ? void 0 : p.price_amount, p === null || p === void 0 ? void 0 : p.min_price, p === null || p === void 0 ? void 0 : p.sale_price, p === null || p === void 0 ? void 0 : p.amount];
      for (var _i = 0, _candidates = candidates; _i < _candidates.length; _i++) {
        var c = _candidates[_i];
        if (c !== undefined && c !== null && c !== '') return Number(c);
      }
      return null;
    }
    function getProductDiscount(p) {
      var _ref10, _ref11, _ref12, _p$old_price;
      var oldp = Number((_ref10 = (_ref11 = (_ref12 = (_p$old_price = p === null || p === void 0 ? void 0 : p.old_price) !== null && _p$old_price !== void 0 ? _p$old_price : p === null || p === void 0 ? void 0 : p.original_price) !== null && _ref12 !== void 0 ? _ref12 : p === null || p === void 0 ? void 0 : p.compare_price) !== null && _ref11 !== void 0 ? _ref11 : p === null || p === void 0 ? void 0 : p.regular_price) !== null && _ref10 !== void 0 ? _ref10 : 0);
      var price = getProductPriceValue(p) || 0;
      if (!oldp || !price || oldp <= price) return null;
      return Math.round((oldp - price) / oldp * 100);
    }

    // Клиентский fallback для бейджа (если сервер не вернул badge)
    function getBadge(p) {
      var _p$old_price2, _getProductPriceValue, _ref13, _p$sold_count;
      if (!p) return null;
      if (p.badge && _typeof(p.badge) === 'object') return p.badge;
      if (p.badge_obj && _typeof(p.badge_obj) === 'object') return p.badge_obj;
      var oldp = Number((_p$old_price2 = p === null || p === void 0 ? void 0 : p.old_price) !== null && _p$old_price2 !== void 0 ? _p$old_price2 : 0) || 0;
      var price = Number((_getProductPriceValue = getProductPriceValue(p)) !== null && _getProductPriceValue !== void 0 ? _getProductPriceValue : 0) || 0;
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
      var sold = Number((_ref13 = (_p$sold_count = p === null || p === void 0 ? void 0 : p.sold_count) !== null && _p$sold_count !== void 0 ? _p$sold_count : p === null || p === void 0 ? void 0 : p.sold) !== null && _ref13 !== void 0 ? _ref13 : 0) || 0;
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
              var _ref14, _t$title2;
              var t = _step.value;
              var title = ((_ref14 = (_t$title2 = t === null || t === void 0 ? void 0 : t.title) !== null && _t$title2 !== void 0 ? _t$title2 : t === null || t === void 0 ? void 0 : t.name) !== null && _ref14 !== void 0 ? _ref14 : '').toString().toLowerCase();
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
    }
    function getBadgeClass(b) {
      if (!b) return '';
      if (b.type === 'discount') return 'bg_black badge discount';
      if (b.type === 'new') return 'bg_base badge new';
      return 'bg_base badge hit';
    }
    var productGallery = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var _ref15, _ref16, _p$product_images;
      if (!props.product) return ['/assets/images/placeholder.png'];
      var p = props.product;
      var images = [];
      if (p.image_url) images.push(p.image_url);
      if (p.preview_image) images.push(p.preview_image);
      if (p.preview_image_url) images.push(p.preview_image_url);
      if (p.image) images.push(p.image);
      var extra = (_ref15 = (_ref16 = (_p$product_images = p.product_images) !== null && _p$product_images !== void 0 ? _p$product_images : p.productImages) !== null && _ref16 !== void 0 ? _ref16 : p.product_images) !== null && _ref15 !== void 0 ? _ref15 : [];
      if (Array.isArray(extra)) {
        extra.forEach(function (img) {
          if (!img) return;
          if (typeof img === 'string') {
            images.push(img);
          } else {
            var _ref17, _ref18, _ref19, _img$image_url;
            images.push((_ref17 = (_ref18 = (_ref19 = (_img$image_url = img.image_url) !== null && _img$image_url !== void 0 ? _img$image_url : img.preview_image) !== null && _ref19 !== void 0 ? _ref19 : img.url) !== null && _ref18 !== void 0 ? _ref18 : img.path) !== null && _ref17 !== void 0 ? _ref17 : null);
          }
        });
      }

      // Нормализация и фильтрация
      var normalized = images.map(resolveImg).filter(Boolean);

      // Удаляем дубликаты по имени файла, отдаем приоритет файлам в /storage/images
      var map = new Map();
      normalized.forEach(function (url) {
        var parts = String(url).split('/');
        var name = parts[parts.length - 1];
        if (!map.has(name)) {
          map.set(name, url);
          return;
        }
        var existing = map.get(name);
        // Если ранее была версия в assets, а теперь есть в storage — заменим на storage
        if (existing.includes('/assets/images/shop/') && url.includes('/storage/')) {
          map.set(name, url);
        }
      });
      var deduped = Array.from(map.values());
      return deduped.length ? deduped : ['/assets/images/placeholder.png'];
    });
    var currentSlide = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(0);
    var touchStartX = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null);
    var touchCurrentX = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null);
    var touchHasMoved = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var thumbListRef = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null);
    var mobileGallery = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return productGallery.value.slice(0, 4);
    });
    var isSingleImage = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return mobileGallery.value.length <= 1;
    });
    var showMainControls = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return mobileGallery.value.length > 1;
    });
    var galleryTrackStyle = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return {
        transform: "translateX(-".concat(currentSlide.value * 100, "%)"),
        transition: 'transform 0.35s ease'
      };
    });
    function scrollActiveThumbnailIntoView() {
      (0,vue__WEBPACK_IMPORTED_MODULE_3__.nextTick)(function () {
        var container = thumbListRef.value;
        if (!container) return;
        var active = container.querySelector('.thumbnail-button.active');
        if (active && typeof active.scrollIntoView === 'function') {
          active.scrollIntoView({
            inline: 'center',
            block: 'nearest',
            behavior: 'smooth'
          });
        }
      });
    }
    function goToSlide(index) {
      var lastIndex = mobileGallery.value.length - 1;
      currentSlide.value = Math.min(Math.max(index, 0), lastIndex);
    }
    function prevSlide() {
      if (currentSlide.value > 0) {
        currentSlide.value -= 1;
      }
    }
    function nextSlide() {
      if (currentSlide.value < mobileGallery.value.length - 1) {
        currentSlide.value += 1;
      }
    }
    function selectThumbnail(index) {
      goToSlide(index);
    }
    function onMainTouchStart(event) {
      if (!event.touches || event.touches.length === 0) return;
      touchStartX.value = event.touches[0].clientX;
      touchCurrentX.value = touchStartX.value;
      touchHasMoved.value = false;
    }
    function onMainTouchMove(event) {
      if (touchStartX.value === null || !event.touches || event.touches.length === 0) return;
      touchCurrentX.value = event.touches[0].clientX;
      touchHasMoved.value = true;
    }
    function onMainTouchEnd() {
      if (touchStartX.value === null || !touchHasMoved.value) {
        touchStartX.value = null;
        touchCurrentX.value = null;
        touchHasMoved.value = false;
        return;
      }
      var delta = touchCurrentX.value - touchStartX.value;
      var threshold = 45;
      if (delta > threshold) {
        prevSlide();
      } else if (delta < -threshold) {
        nextSlide();
      }
      touchStartX.value = null;
      touchCurrentX.value = null;
      touchHasMoved.value = false;
    }
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onUnmounted)(function () {
      stopRelatedAutoplay();
      window.removeEventListener('resize', updateSliderViewport);
      window.removeEventListener('orientationchange', updateSliderViewport);
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.watch)(currentSlide, function () {
      scrollActiveThumbnailIntoView();
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onMounted)(function () {
      scrollActiveThumbnailIntoView();
    });

    // Вычисляемый процент скидки (если есть old_price и price)
    var discountPercent = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var _ref20, _ref21, _p$old_price3, _p$price;
      var p = props.product;
      if (!p) return null;
      var oldp = Number((_ref20 = (_ref21 = (_p$old_price3 = p.old_price) !== null && _p$old_price3 !== void 0 ? _p$old_price3 : p.original_price) !== null && _ref21 !== void 0 ? _ref21 : p.compare_price) !== null && _ref20 !== void 0 ? _ref20 : 0);
      var price = Number((_p$price = p.price) !== null && _p$price !== void 0 ? _p$price : 0);
      if (!oldp || !price || oldp <= price) return null;
      return Math.round((oldp - price) / oldp * 100);
    });
    // Локальное отображаемое состояние продуктов (можно обновлять клиентски после POST)
    var displayedProducts = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)([]);

    // Похожие товары: отбираем по категории, затем по совпадающим тегам, максимум 5
    var similarProducts = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var _ref22, _props$product$catego4, _props$product$catego5;
      if (!props.product) return [];
      // Получаем пул товаров из props.products (если это пагинатор, используем data)
      var pool = [];
      if (props.products) {
        if (Array.isArray(props.products)) pool = props.products;else if (props.products.data && Array.isArray(props.products.data)) pool = props.products.data;else pool = Array.isArray(props.products) ? props.products : [];
      }
      // Если пул пуст — нет данных для подбора
      if (!pool || !pool.length) return [];
      var curId = props.product.id;
      var curCat = (_ref22 = (_props$product$catego4 = (_props$product$catego5 = props.product.category) === null || _props$product$catego5 === void 0 ? void 0 : _props$product$catego5.id) !== null && _props$product$catego4 !== void 0 ? _props$product$catego4 : props.product.category_id) !== null && _ref22 !== void 0 ? _ref22 : null;
      var curTags = Array.isArray(props.product.tags) ? props.product.tags.map(function (t) {
        var _t$id;
        return (_t$id = t === null || t === void 0 ? void 0 : t.id) !== null && _t$id !== void 0 ? _t$id : t;
      }).map(String) : [];

      // Удаляем текущий товар
      pool = pool.filter(function (p) {
        return String(p.id) !== String(curId);
      });
      var byCategory = pool.filter(function (p) {
        var _ref23, _p$category$id, _p$category3;
        var pc = (_ref23 = (_p$category$id = (_p$category3 = p.category) === null || _p$category3 === void 0 ? void 0 : _p$category3.id) !== null && _p$category$id !== void 0 ? _p$category$id : p.category_id) !== null && _ref23 !== void 0 ? _ref23 : null;
        return pc && curCat && String(pc) === String(curCat);
      });
      var byTags = pool.filter(function (p) {
        var pts = Array.isArray(p.tags) ? p.tags.map(function (t) {
          var _t$id2;
          return (_t$id2 = t === null || t === void 0 ? void 0 : t.id) !== null && _t$id2 !== void 0 ? _t$id2 : t;
        }).map(String) : [];
        var _iterator2 = _createForOfIteratorHelper(pts),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var t = _step2.value;
            if (curTags.includes(t)) return true;
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        return false;
      });

      // Собираем уникальный список: сначала категория, затем теги, затем дополняем из пула
      var map = new Map();
      byCategory.forEach(function (p) {
        return map.set(String(p.id), p);
      });
      byTags.forEach(function (p) {
        if (!map.has(String(p.id))) map.set(String(p.id), p);
      });
      pool.forEach(function (p) {
        if (!map.has(String(p.id))) map.set(String(p.id), p);
      });
      return Array.from(map.values()).slice(0, 5);
    });
    // ensure badges attached to similar products
    var similarProductsWithBadges = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return similarProducts.value.map(function (p) {
        try {
          var b = getBadge(p);
          if (b) {
            var _b$label;
            p.badge = (_b$label = b.label) !== null && _b$label !== void 0 ? _b$label : String(b);
            p.badge_obj = b;
          } else if (p.badge && _typeof(p.badge) === 'object') {
            var _p$badge$label;
            p.badge_obj = p.badge;
            p.badge = (_p$badge$label = p.badge.label) !== null && _p$badge$label !== void 0 ? _p$badge$label : String(p.badge);
          }
        } catch (e) {}
        return p;
      });
    });
    var sliderViewportRef = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null);
    var sliderTrackRef = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null);
    var sliderPointerActive = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var sliderPointerId = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null);
    var sliderPointerStartX = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(0);
    var sliderPointerCurrentX = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(0);
    var sliderDragMoved = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var sliderAutoplayTimer = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null);
    var windowWidth = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(typeof window !== 'undefined' ? window.innerWidth : 1600);
    var isSliderTransitioning = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(true);
    var visibleRelatedCount = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      if (windowWidth.value < 768) return 2;
      if (windowWidth.value < 1200) return 3;
      return 5;
    });
    var relatedProductsBase = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return similarProductsWithBadges.value || [];
    });
    var relatedBaseCopies = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var base = relatedProductsBase.value;
      if (!base.length) return 1;
      return Math.max(1, Math.ceil(visibleRelatedCount.value / base.length));
    });
    var relatedCarouselBase = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var base = relatedProductsBase.value;
      var copies = relatedBaseCopies.value;
      var result = [];
      for (var i = 0; i < copies; i += 1) {
        result.push.apply(result, _toConsumableArray(base));
      }
      return result;
    });
    var relatedProductsSlides = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var base = relatedCarouselBase.value;
      if (!base.length) return [];
      var prefix = base.slice(-visibleRelatedCount.value);
      var suffix = base.slice(0, visibleRelatedCount.value);
      return [].concat(_toConsumableArray(prefix), _toConsumableArray(base), _toConsumableArray(suffix));
    });
    var firstRelatedIndex = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return visibleRelatedCount.value;
    });
    var sliderIndex = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(firstRelatedIndex.value);
    var trackStep = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      if (!sliderViewportRef.value || !visibleRelatedCount.value) return 0;
      var style = window.getComputedStyle(sliderViewportRef.value);
      var cardWidth = parseFloat(style.getPropertyValue('--related-card-width')) || 0;
      var gap = 20;
      if (!cardWidth) {
        return sliderViewportRef.value.clientWidth / visibleRelatedCount.value;
      }
      return cardWidth + gap;
    });
    var relatedTrackStyle = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return {
        transform: "translate3d(-".concat(sliderIndex.value * trackStep.value, "px, 0, 0)"),
        transition: isSliderTransitioning.value ? 'transform .45s ease !important' : 'none !important'
      };
    });
    function updateSliderCardWidth() {
      if (!sliderViewportRef.value || !visibleRelatedCount.value) return;
      var viewportWidth = sliderViewportRef.value.clientWidth;
      var count = visibleRelatedCount.value;
      var gapTotal = Math.max(0, (count - 1) * 20);
      var width = Math.max(0, Math.floor((viewportWidth - gapTotal) / count));
      sliderViewportRef.value.style.setProperty('--related-card-width', "".concat(width, "px"));
    }
    function updateSliderViewport() {
      windowWidth.value = typeof window !== 'undefined' ? window.innerWidth : windowWidth.value;
      if (sliderViewportRef.value) {
        sliderViewportRef.value.style.setProperty('touch-action', 'pan-y', 'important');
        updateSliderCardWidth();
      }
    }
    function resetRelatedSliderPosition() {
      var targetIndex = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : firstRelatedIndex.value;
      isSliderTransitioning.value = false;
      sliderIndex.value = targetIndex;
      (0,vue__WEBPACK_IMPORTED_MODULE_3__.nextTick)(function () {
        if (sliderTrackRef.value) {
          void sliderTrackRef.value.offsetWidth;
        }
        isSliderTransitioning.value = true;
      });
    }
    function startRelatedAutoplay() {
      stopRelatedAutoplay();
      if (relatedProductsSlides.value.length <= visibleRelatedCount.value) return;
      sliderAutoplayTimer.value = window.setInterval(function () {
        nextRelatedSlide();
      }, 3500);
    }
    function stopRelatedAutoplay() {
      if (sliderAutoplayTimer.value) {
        clearInterval(sliderAutoplayTimer.value);
        sliderAutoplayTimer.value = null;
      }
    }
    function nextRelatedSlide() {
      if (!relatedProductsSlides.value.length) return;
      isSliderTransitioning.value = true;
      sliderIndex.value += 1;
    }
    function prevRelatedSlide() {
      if (!relatedProductsSlides.value.length) return;
      isSliderTransitioning.value = true;
      sliderIndex.value -= 1;
    }
    function onRelatedTrackTransitionEnd() {
      var base = relatedCarouselBase.value;
      if (!base.length) return;
      var boundary = base.length + visibleRelatedCount.value;
      if (sliderIndex.value <= 0) {
        resetRelatedSliderPosition(base.length);
      } else if (sliderIndex.value >= boundary) {
        resetRelatedSliderPosition(firstRelatedIndex.value);
      }
    }
    function onSliderPointerDown(event) {
      if (!sliderViewportRef.value) return;
      sliderViewportRef.value.setPointerCapture(event.pointerId);
      sliderPointerActive.value = true;
      sliderPointerId.value = event.pointerId;
      sliderPointerStartX.value = event.clientX;
      sliderPointerCurrentX.value = event.clientX;
      sliderDragMoved.value = false;
      stopRelatedAutoplay();
    }
    function onSliderPointerMove(event) {
      if (!sliderPointerActive.value || sliderPointerId.value !== event.pointerId) return;
      sliderPointerCurrentX.value = event.clientX;
      sliderDragMoved.value = true;
    }
    function onSliderPointerUp(event) {
      if (!sliderPointerActive.value || sliderPointerId.value !== event.pointerId) return;
      var delta = sliderPointerCurrentX.value - sliderPointerStartX.value;
      var threshold = 40;
      if (delta > threshold) {
        prevRelatedSlide();
      } else if (delta < -threshold) {
        nextRelatedSlide();
      }
      sliderPointerActive.value = false;
      sliderPointerId.value = null;
      startRelatedAutoplay();
    }
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.watch)([relatedProductsSlides, visibleRelatedCount], function () {
      if (relatedProductsSlides.value.length) {
        resetRelatedSliderPosition();
        startRelatedAutoplay();
      }
    }, {
      immediate: true
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onMounted)(function () {
      updateSliderViewport();
      window.addEventListener('resize', updateSliderViewport);
      window.addEventListener('orientationchange', updateSliderViewport);
      startRelatedAutoplay();
    });

    // временный watcher / логирование для отладки фронтенда
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.watch)(similarProducts, function (val) {
      // removed debug logging
    }, {
      immediate: true
    });

    // 2. УДАЛЕНИЕ: Убираем ручной запрос данных (axios/this.getProducts)
    // Используем onMounted только для инициализации внешних библиотек (если необходимо).
    // Состояние фильтров
    var selectedCategories = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)([]);
    var selectedTags = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)([]);
    var currentPriceRange = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)({
      min: 0,
      max: 0
    });

    // Опция сортировки: 'default' | 'price_asc' | 'price_desc'
    // По умолчанию — серверная сортировка (Default)
    var sortOption = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)('default');
    var priceSlider = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null);
    var sliderInstance = null;

    // Функция инициализации слайдера
    function initPriceSlider() {
      if (!filterList.value.price) return;
      currentPriceRange.value = {
        min: Number(filterList.value.price.min),
        max: Number(filterList.value.price.max)
      };

      // Если слайдер уже существует, удаляем его
      if (sliderInstance) {
        sliderInstance.destroy();
      }

      // Создаем новый слайдер
      if (priceSlider.value) {
        sliderInstance = nouislider__WEBPACK_IMPORTED_MODULE_6__["default"].create(priceSlider.value, {
          start: [Number(filterList.value.price.min), Number(filterList.value.price.max)],
          connect: true,
          range: {
            'min': Number(filterList.value.price.min),
            'max': Number(filterList.value.price.max)
          }
          // используем формат без лишних преобразований, noUiSlider отдаёт строки
          // мы сами приведём их к Number при обновлении
        });

        // Обновление значений при перемещении слайдера
        sliderInstance.on('update', function (values) {
          currentPriceRange.value = {
            min: Number(values[0]),
            max: Number(values[1])
          };
        });
      }
    }

    // Применяет клиентскую сортировку к displayedProducts на основе sortOption
    function sortDisplayedProducts() {
      if (!displayedProducts.value || !Array.isArray(displayedProducts.value)) return;
      var opt = sortOption.value;
      if (opt === 'price_asc') {
        displayedProducts.value.sort(function (a, b) {
          return (Number(a.price) || 0) - (Number(b.price) || 0);
        });
      } else if (opt === 'price_desc') {
        displayedProducts.value.sort(function (a, b) {
          return (Number(b.price) || 0) - (Number(a.price) || 0);
        });
      }
    }

    // Watch для отслеживания изменений в filterList
    // Инициализируем слайдер только один раз при первой загрузке диапазона цен
    // Чтобы последующие обновления filterList (от сервера) не пересоздавали слайдер
    // и не сбрасывали позицию, используем флаг наличия sliderInstance.
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.watch)(function () {
      return filterList.value.price;
    }, function (newValue) {
      if (newValue && !sliderInstance) {
        initPriceSlider();
      }
    }, {
      immediate: true
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onMounted)(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var p, _p$current_page, _p$meta, _p$last_page, _p$meta2, _p$per_page, _p$meta3, _p$total, _p$meta4, _p$links, _p$meta$links, _p$meta5;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return getFilterList();
          case 1:
            // Инициализируем продукты из пропсов (в зависимости от структуры)
            if (props.products) {
              // Если передана пагинация/ресурс, попробуем взять data, иначе — сам объект/массив
              // attach badges when initializing from server props
              try {
                displayedProducts.value = (props.products.data ? props.products.data : props.products).map(function (p) {
                  try {
                    var b = getBadge(p);
                    if (b) {
                      var _b$label2;
                      p.badge = (_b$label2 = b.label) !== null && _b$label2 !== void 0 ? _b$label2 : String(b);
                      p.badge_obj = b;
                    } else if (p.badge && _typeof(p.badge) === 'object') {
                      var _p$badge$label2;
                      p.badge_obj = p.badge;
                      p.badge = (_p$badge$label2 = p.badge.label) !== null && _p$badge$label2 !== void 0 ? _p$badge$label2 : String(p.badge);
                    }
                  } catch (e) {}
                  return p;
                });
              } catch (e) {
                displayedProducts.value = props.products.data ? props.products.data : props.products;
              }

              // Если props.products выглядит как пагинатор — инициализируем pagination
              try {
                p = props.products; // Laravel paginator обычно присылает current_page, last_page, per_page, total и links
                if (p.current_page || p.data && p.data.length && (p.last_page || p.links)) {
                  pagination.value = {
                    current_page: (_p$current_page = p.current_page) !== null && _p$current_page !== void 0 ? _p$current_page : (_p$meta = p.meta) === null || _p$meta === void 0 ? void 0 : _p$meta.current_page,
                    last_page: (_p$last_page = p.last_page) !== null && _p$last_page !== void 0 ? _p$last_page : (_p$meta2 = p.meta) === null || _p$meta2 === void 0 ? void 0 : _p$meta2.last_page,
                    per_page: (_p$per_page = p.per_page) !== null && _p$per_page !== void 0 ? _p$per_page : (_p$meta3 = p.meta) === null || _p$meta3 === void 0 ? void 0 : _p$meta3.per_page,
                    total: (_p$total = p.total) !== null && _p$total !== void 0 ? _p$total : (_p$meta4 = p.meta) === null || _p$meta4 === void 0 ? void 0 : _p$meta4.total,
                    links: (_p$links = p.links) !== null && _p$links !== void 0 ? _p$links : (_p$meta$links = (_p$meta5 = p.meta) === null || _p$meta5 === void 0 ? void 0 : _p$meta5.links) !== null && _p$meta$links !== void 0 ? _p$meta$links : []
                  };
                }
              } catch (e) {
                // ignore
              }
            }

            // debug logs removed

            // NOTE: убираем чтение из localStorage — требование: при перезагрузке страницы
            // значения фильтра (включая позицию слайдера) должны сбрасываться.
            // После нажатия кнопки Filter значения сохраняются в памяти (текущие реактивные переменные),
            // поэтому слайдер останется там, где пользователь его поставил до перезагрузки.
            // Инициализируем локальную корзину и вишлист
            try {
              loadCartFromStorage();
            } catch (e) {/* handled in loader */}
            try {
              loadWishlistFromStorage();
            } catch (e) {/* handled in loader */}
          case 2:
            return _context.a(2);
        }
      }, _callee);
    })));

    // add/remove body class so we can scope global CSS overrides to this page only
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onMounted)(function () {
      try {
        document && document.body && document.body.classList.add('page-product-show');
      } catch (e) {}
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onUnmounted)(function () {
      try {
        document && document.body && document.body.classList.remove('page-product-show');
      } catch (e) {}
    });

    // Инициализация слайдеров, когда компонент монтирован в DOM
    (0,vue__WEBPACK_IMPORTED_MODULE_3__.onMounted)(function () {
      scrollActiveThumbnailIntoView();
    });

    // legacy DOM-based quick view removed — используем Vue-quickview реализацию

    // Vue quickview removed — functions deleted

    function nextImage() {
      if (quickViewImages.value.length <= 1) return;
      currentImageIndex.value = (currentImageIndex.value + 1) % quickViewImages.value.length;
    }
    function selectImage(i) {
      currentImageIndex.value = i;
    }
    function increaseQty() {
      quickViewQty.value = Number(quickViewQty.value) + 1;
    }
    function decreaseQty() {
      if (quickViewQty.value > 1) quickViewQty.value = Number(quickViewQty.value) - 1;
    }
    function addToCartQuickView() {
      if (!quickViewProduct.value) return;
      addToCart(quickViewProduct.value, quickViewQty.value);
    }

    // Cart state (localStorage) and helpers — same scheme as в Products.vue
    var cart = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)([]);
    function loadCartFromStorage() {
      try {
        var raw = localStorage.getItem('cart');
        var parsed = raw ? JSON.parse(raw) : [];
        cart.value = Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        console.warn('Не удалось загрузить корзину из localStorage', e);
        cart.value = [];
      }
    }
    function saveCartToStorage() {
      try {
        localStorage.setItem('cart', JSON.stringify(cart.value || []));
      } catch (e) {
        console.warn('Не удалось сохранить корзину в localStorage', e);
      }
    }

    // Wishlist implementation (localStorage)
    var wishlist = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)([]);
    function loadWishlistFromStorage() {
      try {
        var raw = localStorage.getItem('wishlist');
        var parsed = raw ? JSON.parse(raw) : [];
        var arr = Array.isArray(parsed) ? parsed : [];
        // sanitize existing entries to avoid old/invalid formats (e.g. saved "Нет в наличии")
        var cleaned = sanitizeWishlist(arr);
        wishlist.value = cleaned;
        // if sanitized removed/changed anything, persist cleaned version
        if (JSON.stringify(cleaned) !== JSON.stringify(arr)) {
          try {
            localStorage.setItem('wishlist', JSON.stringify(cleaned));
          } catch (e) {}
        }
      } catch (e) {
        console.warn('Не удалось загрузить wishlist из localStorage', e);
        wishlist.value = [];
      }
    }
    function saveWishlistToStorage() {
      try {
        localStorage.setItem('wishlist', JSON.stringify(wishlist.value || []));
      } catch (e) {
        console.warn('Не удалось сохранить wishlist в localStorage', e);
      }
    }
    function isInWishlist(product) {
      var pid = extractProductId(product);
      if (!pid) return false;
      return wishlist.value.some(function (i) {
        return String(i.id) === String(pid);
      });
    }
    function toggleWishlist(product) {
      var pid = extractProductId(product);
      if (!pid) {
        return;
      }
      var id = String(pid);
      var idx = wishlist.value.findIndex(function (i) {
        return String(i.id) === id;
      });
      if (idx !== -1) {
        wishlist.value.splice(idx, 1);
      } else {
        var _ref25, _product$title, _ref26, _product$image_url, _ref27, _ref28, _ref29, _ref30, _ref31, _ref32, _ref33, _ref34, _product$stock;
        // Build normalized wishlist entry with price/stock/qty when available
        var entry = {
          id: id,
          title: (_ref25 = (_product$title = product === null || product === void 0 ? void 0 : product.title) !== null && _product$title !== void 0 ? _product$title : product === null || product === void 0 ? void 0 : product.name) !== null && _ref25 !== void 0 ? _ref25 : '',
          image: (_ref26 = (_product$image_url = product === null || product === void 0 ? void 0 : product.image_url) !== null && _product$image_url !== void 0 ? _product$image_url : product === null || product === void 0 ? void 0 : product.image) !== null && _ref26 !== void 0 ? _ref26 : '',
          price: null,
          stock: null,
          qty: 1
        };

        // Try to read common price/stock fields from the product object
        try {
          var _getProductPriceValue2, _product$price;
          entry.price = (_getProductPriceValue2 = getProductPriceValue(product)) !== null && _getProductPriceValue2 !== void 0 ? _getProductPriceValue2 : (_product$price = product === null || product === void 0 ? void 0 : product.price) !== null && _product$price !== void 0 ? _product$price : null;
        } catch (e) {
          var _product$price2;
          entry.price = (_product$price2 = product === null || product === void 0 ? void 0 : product.price) !== null && _product$price2 !== void 0 ? _product$price2 : null;
        }
        entry.stock = (_ref27 = (_ref28 = (_ref29 = (_ref30 = (_ref31 = (_ref32 = (_ref33 = (_ref34 = (_product$stock = product === null || product === void 0 ? void 0 : product.stock) !== null && _product$stock !== void 0 ? _product$stock : product === null || product === void 0 ? void 0 : product.count) !== null && _ref34 !== void 0 ? _ref34 : product === null || product === void 0 ? void 0 : product.quantity) !== null && _ref33 !== void 0 ? _ref33 : product === null || product === void 0 ? void 0 : product.available) !== null && _ref32 !== void 0 ? _ref32 : product === null || product === void 0 ? void 0 : product.in_stock) !== null && _ref31 !== void 0 ? _ref31 : product === null || product === void 0 ? void 0 : product.inventory) !== null && _ref30 !== void 0 ? _ref30 : product === null || product === void 0 ? void 0 : product.stock_level) !== null && _ref29 !== void 0 ? _ref29 : product === null || product === void 0 ? void 0 : product.quantity_available) !== null && _ref28 !== void 0 ? _ref28 : product === null || product === void 0 ? void 0 : product.available_qty) !== null && _ref27 !== void 0 ? _ref27 : null;

        // If price/stock still missing, try to find product in available pools and fill
        if (entry.price === null || entry.price === undefined || entry.stock === null || entry.stock === undefined) {
          var found = findProductById(id);
          if (found) {
            var _ref35, _getProductPriceValue3, _ref36, _ref37, _ref38, _ref39, _ref40, _ref41, _ref42, _ref43, _found$stock;
            if (entry.price === null || entry.price === undefined) entry.price = (_ref35 = (_getProductPriceValue3 = getProductPriceValue(found)) !== null && _getProductPriceValue3 !== void 0 ? _getProductPriceValue3 : found === null || found === void 0 ? void 0 : found.price) !== null && _ref35 !== void 0 ? _ref35 : null;
            if (entry.stock === null || entry.stock === undefined) entry.stock = (_ref36 = (_ref37 = (_ref38 = (_ref39 = (_ref40 = (_ref41 = (_ref42 = (_ref43 = (_found$stock = found === null || found === void 0 ? void 0 : found.stock) !== null && _found$stock !== void 0 ? _found$stock : found === null || found === void 0 ? void 0 : found.count) !== null && _ref43 !== void 0 ? _ref43 : found === null || found === void 0 ? void 0 : found.quantity) !== null && _ref42 !== void 0 ? _ref42 : found === null || found === void 0 ? void 0 : found.available) !== null && _ref41 !== void 0 ? _ref41 : found === null || found === void 0 ? void 0 : found.in_stock) !== null && _ref40 !== void 0 ? _ref40 : found === null || found === void 0 ? void 0 : found.inventory) !== null && _ref39 !== void 0 ? _ref39 : found === null || found === void 0 ? void 0 : found.stock_level) !== null && _ref38 !== void 0 ? _ref38 : found === null || found === void 0 ? void 0 : found.quantity_available) !== null && _ref37 !== void 0 ? _ref37 : found === null || found === void 0 ? void 0 : found.available_qty) !== null && _ref36 !== void 0 ? _ref36 : null;
          }
        }
        wishlist.value.push(entry);
      }
      saveWishlistToStorage();
    }

    // Robust extractor for product id values. Returns string id or null if not found/invalid.
    function extractProductId(product) {
      if (!product) return null;
      // If product is a primitive numeric/string id
      if (typeof product === 'number') return String(product);
      if (typeof product === 'string') {
        // If string looks like an integer id, accept it
        if (/^\d+$/.test(product)) return product;
        // Otherwise treat as invalid (prevents saving UI text like "Нет в наличии")
        return null;
      }
      // object: check common id fields
      var candidates = [product.id, product.product_id, product._id, product.sku, product.slug];
      for (var _i2 = 0, _candidates2 = candidates; _i2 < _candidates2.length; _i2++) {
        var c = _candidates2[_i2];
        if (c !== undefined && c !== null && c !== '') {
          // Accept numeric-like ids or string ids
          if (typeof c === 'number') return String(c);
          if (typeof c === 'string' && c.trim() !== '') return c.trim();
        }
      }
      return null;
    }

    // Sanitize a loaded wishlist array: keep only items with valid ids,
    // convert primitive ids to objects, and remove clearly invalid entries
    function sanitizeWishlist(arr) {
      if (!Array.isArray(arr)) return [];
      var out = [];
      var _iterator3 = _createForOfIteratorHelper(arr),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var _ref44, _item$title, _ref45, _ref46, _item$image, _item$price, _ref47, _ref48, _ref49, _ref50, _ref51, _ref52, _ref53, _ref54, _item$stock, _item$qty;
          var item = _step3.value;
          // If item is primitive number/string representing id
          if (typeof item === 'number' || typeof item === 'string') {
            var _pid = extractProductId(item);
            if (_pid) out.push({
              id: String(_pid),
              title: '',
              image: ''
            });
            continue;
          }

          // If item is object, try extract id from item or from item.id
          var pid = extractProductId(item) || extractProductId(item.id);
          if (!pid) {
            // Skip invalid entry
            continue;
          }
          var normalized = {
            id: String(pid),
            title: ((_ref44 = (_item$title = item.title) !== null && _item$title !== void 0 ? _item$title : item.name) !== null && _ref44 !== void 0 ? _ref44 : '') || '',
            image: (_ref45 = (_ref46 = (_item$image = item.image) !== null && _item$image !== void 0 ? _item$image : item.image_url) !== null && _ref46 !== void 0 ? _ref46 : item.img) !== null && _ref45 !== void 0 ? _ref45 : '',
            price: (_item$price = item.price) !== null && _item$price !== void 0 ? _item$price : null,
            stock: (_ref47 = (_ref48 = (_ref49 = (_ref50 = (_ref51 = (_ref52 = (_ref53 = (_ref54 = (_item$stock = item.stock) !== null && _item$stock !== void 0 ? _item$stock : item.count) !== null && _ref54 !== void 0 ? _ref54 : item.quantity) !== null && _ref53 !== void 0 ? _ref53 : item.available) !== null && _ref52 !== void 0 ? _ref52 : item.in_stock) !== null && _ref51 !== void 0 ? _ref51 : item.inventory) !== null && _ref50 !== void 0 ? _ref50 : item.stock_level) !== null && _ref49 !== void 0 ? _ref49 : item.quantity_available) !== null && _ref48 !== void 0 ? _ref48 : item.available_qty) !== null && _ref47 !== void 0 ? _ref47 : null,
            qty: (_item$qty = item.qty) !== null && _item$qty !== void 0 ? _item$qty : 1
          };
          // If price/stock missing, try to find in known pools
          if (normalized.price === null || normalized.price === undefined || normalized.stock === null || normalized.stock === undefined) {
            var found = findProductById(normalized.id);
            if (found) {
              var _ref55, _getProductPriceValue4, _ref56, _ref57, _ref58, _ref59, _ref60, _ref61, _ref62, _ref63, _found$stock2;
              if (normalized.price === null || normalized.price === undefined) normalized.price = (_ref55 = (_getProductPriceValue4 = getProductPriceValue(found)) !== null && _getProductPriceValue4 !== void 0 ? _getProductPriceValue4 : found === null || found === void 0 ? void 0 : found.price) !== null && _ref55 !== void 0 ? _ref55 : null;
              if (normalized.stock === null || normalized.stock === undefined) normalized.stock = (_ref56 = (_ref57 = (_ref58 = (_ref59 = (_ref60 = (_ref61 = (_ref62 = (_ref63 = (_found$stock2 = found === null || found === void 0 ? void 0 : found.stock) !== null && _found$stock2 !== void 0 ? _found$stock2 : found === null || found === void 0 ? void 0 : found.count) !== null && _ref63 !== void 0 ? _ref63 : found === null || found === void 0 ? void 0 : found.quantity) !== null && _ref62 !== void 0 ? _ref62 : found === null || found === void 0 ? void 0 : found.available) !== null && _ref61 !== void 0 ? _ref61 : found === null || found === void 0 ? void 0 : found.in_stock) !== null && _ref60 !== void 0 ? _ref60 : found === null || found === void 0 ? void 0 : found.inventory) !== null && _ref59 !== void 0 ? _ref59 : found === null || found === void 0 ? void 0 : found.stock_level) !== null && _ref58 !== void 0 ? _ref58 : found === null || found === void 0 ? void 0 : found.quantity_available) !== null && _ref57 !== void 0 ? _ref57 : found === null || found === void 0 ? void 0 : found.available_qty) !== null && _ref56 !== void 0 ? _ref56 : null;
            }
          }
          out.push(normalized);
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      return out;
    }

    // Try to locate a product by id in common sources (props.product, displayedProducts, props.products)
    function findProductById(id) {
      if (!id) return null;
      var sid = String(id);
      try {
        // Check current shown product
        if (props.product && String(props.product.id) === sid) return props.product;

        // Check displayedProducts
        if (Array.isArray(displayedProducts.value)) {
          var f = displayedProducts.value.find(function (p) {
            return String(p.id) === sid;
          });
          if (f) return f;
        }

        // Check props.products if it is an array or paginator
        if (props.products) {
          if (Array.isArray(props.products)) {
            var f2 = props.products.find(function (p) {
              return String(p.id) === sid;
            });
            if (f2) return f2;
          } else if (props.products.data && Array.isArray(props.products.data)) {
            var f3 = props.products.data.find(function (p) {
              return String(p.id) === sid;
            });
            if (f3) return f3;
          }
        }

        // Check similarProducts (computed)
        if (Array.isArray(similarProducts.value)) {
          var f4 = similarProducts.value.find(function (p) {
            return String(p.id) === sid;
          });
          if (f4) return f4;
        }
      } catch (e) {
        // ignore
      }
      return null;
    }

    // Prefer using Pinia cart store so header updates instantly; fallback to local storage
    var cartStore = function () {
      try {
        return (0,_stores_cart__WEBPACK_IMPORTED_MODULE_5__.useCartStore)();
      } catch (e) {
        return null;
      }
    }();
    function addToCart(productOrId) {
      var qty = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      if (!productOrId) return;
      var addQty = Math.max(1, Number(qty) || 1);
      try {
        if (cartStore && typeof cartStore.add === 'function') {
          var ok = cartStore.add(productOrId, addQty);
          if (!ok) {
            try {
              if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', {
                detail: {
                  id: productOrId && productOrId.id ? productOrId.id : productOrId,
                  requested: addQty
                }
              }));
            } catch (e) {}
            return;
          }
          try {
            cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? cartStore.cart && cartStore.cart.value ? cartStore.cart.value.slice() : [] : [];
          } catch (e) {}
          return;
        }
      } catch (e) {
        // fall through to local implementation
      }

      // Local fallback if Pinia unavailable
      var id;
      var title = '';
      var price = 0;
      var image = '';
      if (_typeof(productOrId) === 'object' && productOrId.id !== undefined) {
        var _productOrId$title, _ref64, _productOrId$image_ur;
        id = String(productOrId.id);
        title = (_productOrId$title = productOrId.title) !== null && _productOrId$title !== void 0 ? _productOrId$title : '';
        price = Number(productOrId.price) || 0;
        image = (_ref64 = (_productOrId$image_ur = productOrId.image_url) !== null && _productOrId$image_ur !== void 0 ? _productOrId$image_ur : productOrId.image) !== null && _ref64 !== void 0 ? _ref64 : '';
      } else {
        id = String(productOrId);
      }
      var existing = cart.value.find(function (item) {
        return String(item.id) === String(id);
      });
      if (existing) {
        existing.qty = Number(existing.qty) + addQty;
      } else {
        cart.value.push({
          id: id,
          qty: addQty,
          title: title,
          price: price,
          image: image
        });
      }
      saveCartToStorage();
    }

    // qtyMap для главной страницы и popup'ов
    var qtyMap = (0,vue__WEBPACK_IMPORTED_MODULE_3__.reactive)({});
    function ensureQtyFor(id) {
      var key = String(id);
      if (!qtyMap[key] || Number(qtyMap[key]) < 1) qtyMap[key] = 1;
      return qtyMap[key];
    }
    function incQtyFor(id) {
      var key = String(id);
      ensureQtyFor(key);
      try {
        // Prefer store detection, fallback to computed/product lookup
        var stock = getAvailableStock(id);
        if (stock !== Infinity && Number(qtyMap[key]) + 1 > Number(stock)) {
          try {
            if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', {
              detail: {
                id: id,
                requested: Number(qtyMap[key]) + 1,
                available: stock
              }
            }));
          } catch (e) {}
          return;
        }
      } catch (e) {/* ignore */}
      qtyMap[key] = Number(qtyMap[key]) + 1;
    }
    function decQtyFor(id) {
      var key = String(id);
      ensureQtyFor(key);
      if (Number(qtyMap[key]) > 1) qtyMap[key] = Number(qtyMap[key]) - 1;
    }
    function getQty(id) {
      var key = String(id);
      if (!qtyMap[key] || Number(qtyMap[key]) < 1) return 1;
      return Number(qtyMap[key]);
    }
    function setQty(id, value) {
      var key = String(id);
      var v = Number(value);
      if (Number.isNaN(v) || v < 1) v = 1;
      try {
        // Respect available stock from multiple sources (store, current product, pools)
        var stock = getAvailableStock(id);
        if (stock !== Infinity && v > Number(stock)) {
          try {
            if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', {
              detail: {
                id: id,
                requested: v,
                available: stock
              }
            }));
          } catch (e) {}
          qtyMap[key] = Number(stock) || 1;
          return;
        }
      } catch (e) {/* ignore */}
      qtyMap[key] = v;
    }

    // Возвращает доступное количество товара по id или объекту товара.
    // Если запас неизвестен — возвращает Infinity (т.е. без ограничения).
    function getAvailableStock(idOrProduct) {
      try {
        // If passed a product object, try read stock directly
        if (idOrProduct && _typeof(idOrProduct) === 'object') {
          var _ref65, _ref66, _ref67, _ref68, _ref69, _ref70, _ref71, _ref72, _p$stock;
          var p = idOrProduct;
          var raw = (_ref65 = (_ref66 = (_ref67 = (_ref68 = (_ref69 = (_ref70 = (_ref71 = (_ref72 = (_p$stock = p.stock) !== null && _p$stock !== void 0 ? _p$stock : p.count) !== null && _ref72 !== void 0 ? _ref72 : p.quantity) !== null && _ref71 !== void 0 ? _ref71 : p.available) !== null && _ref70 !== void 0 ? _ref70 : p.in_stock) !== null && _ref69 !== void 0 ? _ref69 : p.inventory) !== null && _ref68 !== void 0 ? _ref68 : p.stock_level) !== null && _ref67 !== void 0 ? _ref67 : p.quantity_available) !== null && _ref66 !== void 0 ? _ref66 : p.available_qty) !== null && _ref65 !== void 0 ? _ref65 : null;
          var n = Number(raw);
          if (Number.isFinite(n)) return Math.max(0, Math.trunc(n));
        }
        var id = idOrProduct ? String(idOrProduct) : null;
        if (!id) return Infinity;

        // If this is the main product shown on the page — use `stockCount` computed
        if (props.product && String(props.product.id) === id) return Number(stockCount.value || 0);

        // Try cartStore.detectStock if available
        try {
          if (cartStore && typeof cartStore.detectStock === 'function') {
            var s = cartStore.detectStock(id);
            if (s !== null && s !== undefined && Number.isFinite(Number(s))) return Math.max(0, Math.trunc(Number(s)));
          }
        } catch (e) {}

        // Try to find product in known pools
        var found = findProductById(id);
        if (found) {
          var _ref73, _ref74, _ref75, _ref76, _ref77, _ref78, _ref79, _ref80, _found$stock3;
          var _raw = (_ref73 = (_ref74 = (_ref75 = (_ref76 = (_ref77 = (_ref78 = (_ref79 = (_ref80 = (_found$stock3 = found.stock) !== null && _found$stock3 !== void 0 ? _found$stock3 : found.count) !== null && _ref80 !== void 0 ? _ref80 : found.quantity) !== null && _ref79 !== void 0 ? _ref79 : found.available) !== null && _ref78 !== void 0 ? _ref78 : found.in_stock) !== null && _ref77 !== void 0 ? _ref77 : found.inventory) !== null && _ref76 !== void 0 ? _ref76 : found.stock_level) !== null && _ref75 !== void 0 ? _ref75 : found.quantity_available) !== null && _ref74 !== void 0 ? _ref74 : found.available_qty) !== null && _ref73 !== void 0 ? _ref73 : null;
          var _n = Number(_raw);
          if (Number.isFinite(_n)) return Math.max(0, Math.trunc(_n));
        }
        return Infinity;
      } catch (e) {
        return Infinity;
      }
    }
    function addToCartFromMain(product) {
      var _product$id;
      var id = (_product$id = product === null || product === void 0 ? void 0 : product.id) !== null && _product$id !== void 0 ? _product$id : 'main';
      var qty = getQty(id);
      // Hard-check against known stock on this product page (use computed stockCount)
      try {
        var avail = Number(stockCount.value || 0);
        if (avail !== null && Number.isFinite(avail) && avail >= 0) {
          if (avail > 0 && Number(qty) > avail) {
            try {
              if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', {
                detail: {
                  id: id,
                  requested: Number(qty),
                  available: avail,
                  message: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E: ".concat(avail, " \u0448\u0442., \u0432\u044B \u043F\u043E\u043F\u044B\u0442\u0430\u043B\u0438\u0441\u044C \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C ").concat(qty, " \u0448\u0442.")
                }
              }));
            } catch (e) {}
            return;
          }
          if (avail === 0) {
            try {
              if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cart-item-out-of-stock', {
                detail: {
                  id: id,
                  requested: Number(qty),
                  available: 0,
                  message: "\u0422\u043E\u0432\u0430\u0440 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0441\u044F \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435."
                }
              }));
            } catch (e) {}
            return;
          }
        }
      } catch (e) {/* ignore */}
      var prod = _typeof(product) === 'object' && product !== null ? Object.assign({}, product) : product;
      try {
        var _props$product;
        // If not the main product, attempt to detect stock via store (DOM or product fields)
        if (cartStore && typeof cartStore.detectStock === 'function') {
          var _product$id2;
          var detected = cartStore.detectStock((_product$id2 = product === null || product === void 0 ? void 0 : product.id) !== null && _product$id2 !== void 0 ? _product$id2 : id);
          if (detected !== null && Number.isFinite(Number(detected))) {
            prod = Object.assign({}, prod, {
              stock: Number(detected)
            });
          }
        }
        // If this is the main product and we have stockCount, prefer it
        if (String(product === null || product === void 0 ? void 0 : product.id) === String((_props$product = props.product) === null || _props$product === void 0 ? void 0 : _props$product.id)) prod = Object.assign({}, prod, {
          stock: Number(stockCount.value || 0)
        });
      } catch (e) {/* ignore */}
      addToCart(prod !== null && prod !== void 0 ? prod : id, qty);
    }

    // `computed` already imported at the top

    // Pagination state
    var pagination = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(null); // will hold meta from server: current_page, last_page, links[]

    // Helper: construct visibleLinks according to requested rules
    var visibleLinks = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      if (!pagination.value || !Array.isArray(pagination.value.links)) return [];
      var links = pagination.value.links.map(function (l, idx) {
        return _objectSpread(_objectSpread({}, l), {}, {
          key: idx
        });
      });
      var current = pagination.value.current_page;
      var last = pagination.value.last_page;

      // Build result with ellipsis logic
      var result = [];
      links.forEach(function (link) {
        var labelNum = Number(link.label);
        if (!Number.isFinite(labelNum)) {
          // keep non-numeric (could be prev/next) but skip — we handle arrows separately
          return;
        }

        // Always include first and last
        if (labelNum === 1 || labelNum === last) {
          result.push(link);
          return;
        }

        // Include numbers near current (within 1)
        if (Math.abs(current - labelNum) <= 1) {
          result.push(link);
          return;
        }

        // Include current-2 and current+2 as potential places to show ellipsis
        // we'll insert '...' markers later if gap exists
      });

      // Ensure sequence sorted and insert ellipses where gaps > 1
      var labels = result.map(function (r) {
        return Number(r.label);
      }).sort(function (a, b) {
        return a - b;
      });
      var _final = [];
      var lastAdded = null;
      labels.forEach(function (n) {
        if (lastAdded !== null && n - lastAdded > 1) {
          _final.push({
            label: '...',
            key: "e-".concat(lastAdded, "-").concat(n)
          });
        }
        var raw = links.find(function (l) {
          return Number(l.label) === n;
        });
        _final.push(raw);
        lastAdded = n;
      });
      return _final;
    });

    // Main method to fetch products with current filters and requested page
    function getProducts() {
      return _getProducts.apply(this, arguments);
    } // Метод для применения фильтров
    // Метод для применения фильтров — отправляет POST на /api/products
    function _getProducts() {
      _getProducts = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var page,
          categories,
          tags,
          prices,
          resp,
          data,
          list,
          _args3 = arguments,
          _t2;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              page = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : 1;
              // Ensure we send numeric ids
              categories = (selectedCategories.value || []).map(function (v) {
                return Number(v);
              }).filter(function (n) {
                return !Number.isNaN(n);
              });
              tags = (selectedTags.value || []).map(function (v) {
                return Number(v);
              }).filter(function (n) {
                return !Number.isNaN(n);
              });
              prices = [currentPriceRange.value.min, currentPriceRange.value.max];
              _context3.p = 1;
              _context3.n = 2;
              return axios.post('/api/products', {
                categories: categories,
                tags: tags,
                prices: prices,
                sort: sortOption.value,
                page: page
              });
            case 2:
              resp = _context3.v;
              data = resp.data || {}; // Products may be provided as resource array
              if (data.products) {
                list = Array.isArray(data.products) ? data.products : data.products.data ? data.products.data : data.products;
                try {
                  displayedProducts.value = list.map(function (p) {
                    try {
                      var b = getBadge(p);
                      if (b) {
                        var _b$label3;
                        p.badge = (_b$label3 = b.label) !== null && _b$label3 !== void 0 ? _b$label3 : String(b);
                        p.badge_obj = b;
                      } else if (p.badge && _typeof(p.badge) === 'object') {
                        var _p$badge$label3;
                        p.badge_obj = p.badge;
                        p.badge = (_p$badge$label3 = p.badge.label) !== null && _p$badge$label3 !== void 0 ? _p$badge$label3 : String(p.badge);
                      }
                    } catch (e) {}
                    return p;
                  });
                } catch (e) {
                  displayedProducts.value = list;
                }
                // Client-side sort as fallback
                sortDisplayedProducts();
              }

              // Update filters if returned
              if (data.filters) {
                filterList.value = Object.assign({}, filterList.value, data.filters);
              }

              // Accept pagination meta (we expect meta.current_page, meta.last_page, meta.links)
              if (data.meta) {
                // Some APIs nest 'meta' differently; adapt if necessary
                pagination.value = data.meta;
              } else if (data.pagination) {
                pagination.value = data.pagination;
              }
              _context3.n = 4;
              break;
            case 3:
              _context3.p = 3;
              _t2 = _context3.v;
              console.error('Ошибка при получении продуктов:', _t2);
            case 4:
              return _context3.a(2);
          }
        }, _callee3, null, [[1, 3]]);
      }));
      return _getProducts.apply(this, arguments);
    }
    function filterProducts() {
      return _filterProducts.apply(this, arguments);
    } // wrapper чтобы сохранить совместимость с сабмитом кнопки цен
    function _filterProducts() {
      _filterProducts = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              return _context4.a(2, getProducts(1));
          }
        }, _callee4);
      }));
      return _filterProducts.apply(this, arguments);
    }
    function applyPriceFilter() {
      return filterProducts();
    }

    // quick-buy modal logic (Composition API helpers already imported above)
    var page = (0,_inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_4__.usePage)();
    var showQuickBuy = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var quickBuyLoading = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var quickBuySuccess = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)('');
    var showQuickBuySuccessModal = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var quickBuyErrors = (0,vue__WEBPACK_IMPORTED_MODULE_3__.reactive)({
      name: null,
      phone: null,
      email: null
    });
    var quickBuyForm = (0,vue__WEBPACK_IMPORTED_MODULE_3__.reactive)({
      name: '',
      phone: '',
      email: '',
      product_id: null,
      qty: 1
    });
    var editingAuth = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var isPhoneValid = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      try {
        return String(quickBuyForm.phone || '').replace(/\D/g, '').length >= 11;
      } catch (e) {
        return false;
      }
    });
    var isAuth = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      return !!(page && page.props && page.props.user);
    });
    function resetQuickBuyForm() {
      quickBuyForm.name = '';
      quickBuyForm.phone = '';
      quickBuyForm.email = '';
      quickBuyForm.product_id = null;
      quickBuyForm.qty = 1;
      quickBuyErrors.name = null;
      quickBuyErrors.phone = null;
      quickBuyErrors.email = null;
    }
    function openQuickBuy(product) {
      resetQuickBuyForm();
      if (product && product.id) quickBuyForm.product_id = product.id;
      // Подхватываем текущее выбранное количество для этого товара
      try {
        var _product$id3;
        var id = product && product.id ? product.id : props.product && props.product.id ? props.product.id : 'main';
        var q = getQty(id);
        if (!q || Number.isNaN(Number(q))) q = 1;
        q = Math.max(1, Math.min(MAX_QUICK_BUY_QTY, Number(q)));
        var avail = getAvailableStock((_product$id3 = product === null || product === void 0 ? void 0 : product.id) !== null && _product$id3 !== void 0 ? _product$id3 : id);
        if (avail !== Infinity && Number.isFinite(Number(avail)) && q > avail) q = Math.max(1, Math.trunc(Number(avail)));
        quickBuyForm.qty = q;
      } catch (e) {}
      // prefill from Inertia page props user
      try {
        var user = page.props.user;
        if (user) {
          var _ref81, _user$name, _ref82, _ref83, _user$phone, _user$email;
          quickBuyForm.name = (_ref81 = (_user$name = user.name) !== null && _user$name !== void 0 ? _user$name : user.full_name) !== null && _ref81 !== void 0 ? _ref81 : '';
          quickBuyForm.phone = (_ref82 = (_ref83 = (_user$phone = user.phone) !== null && _user$phone !== void 0 ? _user$phone : user.phone_number) !== null && _ref83 !== void 0 ? _ref83 : user.tel) !== null && _ref82 !== void 0 ? _ref82 : '';
          quickBuyForm.email = (_user$email = user.email) !== null && _user$email !== void 0 ? _user$email : '';
        }
      } catch (e) {}
      editingAuth.value = false;
      showQuickBuy.value = true;
    }
    function closeQuickBuy() {
      showQuickBuy.value = false;
    }
    function closeQuickBuySuccess() {
      showQuickBuySuccessModal.value = false;
    }
    function formatPhoneInput(e) {
      // simple ru-phone mask: delegate to helper
      var val = e.target.value || '';
      var digits = String(val).replace(/\D/g, '');
      quickBuyForm.phone = formatPhoneFromDigits(digits);
      quickBuyErrors.phone = null;
    }
    function formatPhoneFromDigits(digits) {
      var v = String(digits || '').replace(/[^0-9]/g, '');
      if (v.startsWith('8')) v = '7' + v.slice(1);
      if (v.length > MAX_PHONE_DIGITS) v = v.slice(0, MAX_PHONE_DIGITS);
      var out = '';
      if (v.length > 0) out = '+' + v[0];
      if (v.length >= 2) out += ' (' + v.slice(1, Math.min(4, v.length));
      if (v.length >= 4) out += ') ' + v.slice(4, Math.min(7, v.length));
      if (v.length >= 7) out += '-' + v.slice(7, Math.min(9, v.length));
      if (v.length >= 9) out += '-' + v.slice(9, Math.min(11, v.length));
      // ensure overall display limit
      return out.slice(0, 18);
    }
    function sanitizeName(value) {
      if (!value) return '';
      // allow latin, cyrillic (including ёЁ), space and hyphen
      return String(value).replace(/[^a-zA-Z\u0400-\u04FFёЁ\s-]/g, '').slice(0, MAX_NAME);
    }
    function onNameInput(e) {
      var val = e.target.value || '';
      var cleaned = sanitizeName(val);
      quickBuyForm.name = cleaned;
      quickBuyErrors.name = null;
    }
    function onPasteName(e) {
      e.preventDefault();
      var text = (e.clipboardData || window.clipboardData).getData('text') || '';
      var cleaned = sanitizeName(text);
      var el = e.target;
      var start = el.selectionStart != null ? el.selectionStart : (quickBuyForm.name || '').length;
      var end = el.selectionEnd != null ? el.selectionEnd : start;
      var cur = quickBuyForm.name || '';
      var next = (cur.slice(0, start) + cleaned + cur.slice(end)).slice(0, MAX_NAME);
      quickBuyForm.name = next;
      quickBuyErrors.name = null;
      (0,vue__WEBPACK_IMPORTED_MODULE_3__.nextTick)(function () {
        try {
          el.setSelectionRange(start + cleaned.length, start + cleaned.length);
        } catch (e) {}
      });
    }
    function onEmailInput(e) {
      var v = e.target.value || '';
      if (v.length > MAX_EMAIL) v = v.slice(0, MAX_EMAIL);
      quickBuyForm.email = v;
      quickBuyErrors.email = null;
    }
    function onPasteEmail(e) {
      e.preventDefault();
      var text = (e.clipboardData || window.clipboardData).getData('text') || '';
      var cleaned = String(text).slice(0, MAX_EMAIL);
      var el = e.target;
      var start = el.selectionStart != null ? el.selectionStart : (quickBuyForm.email || '').length;
      var end = el.selectionEnd != null ? el.selectionEnd : start;
      var cur = quickBuyForm.email || '';
      var next = (cur.slice(0, start) + cleaned + cur.slice(end)).slice(0, MAX_EMAIL);
      quickBuyForm.email = next;
      quickBuyErrors.email = null;
      (0,vue__WEBPACK_IMPORTED_MODULE_3__.nextTick)(function () {
        try {
          el.setSelectionRange(start + cleaned.length, start + cleaned.length);
        } catch (e) {}
      });
    }
    function onPastePhone(e) {
      e.preventDefault();
      var text = (e.clipboardData || window.clipboardData).getData('text') || '';
      var pasteDigits = String(text).replace(/\D/g, '');
      var curDigits = String(quickBuyForm.phone || '').replace(/\D/g, '');
      var combined = (curDigits + pasteDigits).slice(0, MAX_PHONE_DIGITS);
      quickBuyForm.phone = formatPhoneFromDigits(combined);
      quickBuyErrors.phone = null;
    }
    function submitQuickBuy() {
      return _submitQuickBuy.apply(this, arguments);
    }
    function _submitQuickBuy() {
      _submitQuickBuy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var _ref84, _quickBuyForm$product, _props$product2, _ref85, _getProductPriceValue5, _props$product3, _ref86, _props$product$title, _props$product4, _props$product5, qty, avail, price, payload, res, _data$errors$name$, _data$errors, _data$errors$phone$, _data$errors2, _data$errors$email$, _data$errors3, data, _t3;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              quickBuyErrors.name = quickBuyErrors.phone = quickBuyErrors.email = null;
              quickBuyLoading.value = true;
              quickBuySuccess.value = '';
              // basic client-side validation
              if (quickBuyForm.phone) {
                _context5.n = 1;
                break;
              }
              quickBuyErrors.phone = 'Введите телефон';
              quickBuyLoading.value = false;
              return _context5.a(2);
            case 1:
              if (isPhoneValid.value) {
                _context5.n = 2;
                break;
              }
              quickBuyErrors.phone = 'Неверный формат телефона';
              quickBuyLoading.value = false;
              return _context5.a(2);
            case 2:
              if (quickBuyForm.name) {
                _context5.n = 3;
                break;
              }
              quickBuyErrors.name = 'Введите имя';
              quickBuyLoading.value = false;
              return _context5.a(2);
            case 3:
              _context5.p = 3;
              qty = Number(quickBuyForm.qty) || 1; // Clamp qty to sensible limits and available stock
              qty = Math.max(1, Math.min(MAX_QUICK_BUY_QTY, qty));
              avail = getAvailableStock((_ref84 = (_quickBuyForm$product = quickBuyForm.product_id) !== null && _quickBuyForm$product !== void 0 ? _quickBuyForm$product : (_props$product2 = props.product) === null || _props$product2 === void 0 ? void 0 : _props$product2.id) !== null && _ref84 !== void 0 ? _ref84 : null);
              if (avail !== Infinity && Number.isFinite(Number(avail)) && qty > avail) {
                qty = Math.max(1, Math.trunc(Number(avail)));
              }
              quickBuyForm.qty = qty;
              price = Number((_ref85 = (_getProductPriceValue5 = getProductPriceValue(props.product)) !== null && _getProductPriceValue5 !== void 0 ? _getProductPriceValue5 : (_props$product3 = props.product) === null || _props$product3 === void 0 ? void 0 : _props$product3.price) !== null && _ref85 !== void 0 ? _ref85 : 0) || 0;
              payload = {
                name: quickBuyForm.name,
                phone: quickBuyForm.phone,
                email: quickBuyForm.email,
                // legacy fields kept for compatibility
                product_id: quickBuyForm.product_id,
                qty: qty,
                // Items array required by server validation
                items: [{
                  id: quickBuyForm.product_id,
                  qty: qty,
                  price: price,
                  title: (_ref86 = (_props$product$title = (_props$product4 = props.product) === null || _props$product4 === void 0 ? void 0 : _props$product4.title) !== null && _props$product$title !== void 0 ? _props$product$title : (_props$product5 = props.product) === null || _props$product5 === void 0 ? void 0 : _props$product5.name) !== null && _ref86 !== void 0 ? _ref86 : null
                }],
                totals: {
                  total: qty * price
                }
              };
              _context5.n = 4;
              return axios.post('/quick-order', payload);
            case 4:
              res = _context5.v;
              // assume success — show informative modal
              quickBuyLoading.value = false;
              try {
                closeQuickBuy();
              } catch (e) {}
              showQuickBuySuccessModal.value = true;
              resetQuickBuyForm();
              _context5.n = 6;
              break;
            case 5:
              _context5.p = 5;
              _t3 = _context5.v;
              quickBuyLoading.value = false;
              if (_t3.response && _t3.response.status === 422) {
                data = _t3.response.data || {};
                quickBuyErrors.name = (_data$errors$name$ = (_data$errors = data.errors) === null || _data$errors === void 0 || (_data$errors = _data$errors.name) === null || _data$errors === void 0 ? void 0 : _data$errors[0]) !== null && _data$errors$name$ !== void 0 ? _data$errors$name$ : null;
                quickBuyErrors.phone = (_data$errors$phone$ = (_data$errors2 = data.errors) === null || _data$errors2 === void 0 || (_data$errors2 = _data$errors2.phone) === null || _data$errors2 === void 0 ? void 0 : _data$errors2[0]) !== null && _data$errors$phone$ !== void 0 ? _data$errors$phone$ : null;
                quickBuyErrors.email = (_data$errors$email$ = (_data$errors3 = data.errors) === null || _data$errors3 === void 0 || (_data$errors3 = _data$errors3.email) === null || _data$errors3 === void 0 ? void 0 : _data$errors3[0]) !== null && _data$errors$email$ !== void 0 ? _data$errors$email$ : null;
              } else {
                quickBuySuccess.value = 'Ошибка отправки. Попробуйте позже.';
                setTimeout(function () {
                  quickBuySuccess.value = '';
                }, 3000);
              }
            case 6:
              return _context5.a(2);
          }
        }, _callee5, null, [[3, 5]]);
      }));
      return _submitQuickBuy.apply(this, arguments);
    }
    var __returned__ = {
      readDebugFlag: readDebugFlag,
      __debug_ui: __debug_ui,
      addBodyClass: addBodyClass,
      removeBodyClass: removeBodyClass,
      filterList: filterList,
      getFilterList: getFilterList,
      props: props,
      formatPrice: formatPrice,
      categoryTitle: categoryTitle,
      tagsText: tagsText,
      stockCount: stockCount,
      stockText: stockText,
      resolveImg: resolveImg,
      getProductTitle: getProductTitle,
      getProductCategoryTitle: getProductCategoryTitle,
      getProductPriceValue: getProductPriceValue,
      getProductDiscount: getProductDiscount,
      getBadge: getBadge,
      getBadgeClass: getBadgeClass,
      productGallery: productGallery,
      currentSlide: currentSlide,
      touchStartX: touchStartX,
      touchCurrentX: touchCurrentX,
      touchHasMoved: touchHasMoved,
      thumbListRef: thumbListRef,
      mobileGallery: mobileGallery,
      isSingleImage: isSingleImage,
      showMainControls: showMainControls,
      galleryTrackStyle: galleryTrackStyle,
      scrollActiveThumbnailIntoView: scrollActiveThumbnailIntoView,
      goToSlide: goToSlide,
      prevSlide: prevSlide,
      nextSlide: nextSlide,
      selectThumbnail: selectThumbnail,
      onMainTouchStart: onMainTouchStart,
      onMainTouchMove: onMainTouchMove,
      onMainTouchEnd: onMainTouchEnd,
      discountPercent: discountPercent,
      displayedProducts: displayedProducts,
      similarProducts: similarProducts,
      similarProductsWithBadges: similarProductsWithBadges,
      sliderViewportRef: sliderViewportRef,
      sliderTrackRef: sliderTrackRef,
      sliderPointerActive: sliderPointerActive,
      sliderPointerId: sliderPointerId,
      sliderPointerStartX: sliderPointerStartX,
      sliderPointerCurrentX: sliderPointerCurrentX,
      sliderDragMoved: sliderDragMoved,
      sliderAutoplayTimer: sliderAutoplayTimer,
      windowWidth: windowWidth,
      isSliderTransitioning: isSliderTransitioning,
      visibleRelatedCount: visibleRelatedCount,
      relatedProductsBase: relatedProductsBase,
      relatedBaseCopies: relatedBaseCopies,
      relatedCarouselBase: relatedCarouselBase,
      relatedProductsSlides: relatedProductsSlides,
      firstRelatedIndex: firstRelatedIndex,
      sliderIndex: sliderIndex,
      trackStep: trackStep,
      relatedTrackStyle: relatedTrackStyle,
      updateSliderCardWidth: updateSliderCardWidth,
      updateSliderViewport: updateSliderViewport,
      resetRelatedSliderPosition: resetRelatedSliderPosition,
      startRelatedAutoplay: startRelatedAutoplay,
      stopRelatedAutoplay: stopRelatedAutoplay,
      nextRelatedSlide: nextRelatedSlide,
      prevRelatedSlide: prevRelatedSlide,
      onRelatedTrackTransitionEnd: onRelatedTrackTransitionEnd,
      onSliderPointerDown: onSliderPointerDown,
      onSliderPointerMove: onSliderPointerMove,
      onSliderPointerUp: onSliderPointerUp,
      selectedCategories: selectedCategories,
      selectedTags: selectedTags,
      currentPriceRange: currentPriceRange,
      sortOption: sortOption,
      get priceSlider() {
        return priceSlider;
      },
      set priceSlider(v) {
        priceSlider = v;
      },
      get sliderInstance() {
        return sliderInstance;
      },
      set sliderInstance(v) {
        sliderInstance = v;
      },
      initPriceSlider: initPriceSlider,
      sortDisplayedProducts: sortDisplayedProducts,
      nextImage: nextImage,
      selectImage: selectImage,
      increaseQty: increaseQty,
      decreaseQty: decreaseQty,
      addToCartQuickView: addToCartQuickView,
      cart: cart,
      loadCartFromStorage: loadCartFromStorage,
      saveCartToStorage: saveCartToStorage,
      wishlist: wishlist,
      loadWishlistFromStorage: loadWishlistFromStorage,
      saveWishlistToStorage: saveWishlistToStorage,
      isInWishlist: isInWishlist,
      toggleWishlist: toggleWishlist,
      extractProductId: extractProductId,
      sanitizeWishlist: sanitizeWishlist,
      findProductById: findProductById,
      cartStore: cartStore,
      addToCart: addToCart,
      qtyMap: qtyMap,
      ensureQtyFor: ensureQtyFor,
      incQtyFor: incQtyFor,
      decQtyFor: decQtyFor,
      getQty: getQty,
      setQty: setQty,
      getAvailableStock: getAvailableStock,
      addToCartFromMain: addToCartFromMain,
      pagination: pagination,
      visibleLinks: visibleLinks,
      getProducts: getProducts,
      filterProducts: filterProducts,
      applyPriceFilter: applyPriceFilter,
      page: page,
      showQuickBuy: showQuickBuy,
      quickBuyLoading: quickBuyLoading,
      quickBuySuccess: quickBuySuccess,
      showQuickBuySuccessModal: showQuickBuySuccessModal,
      quickBuyErrors: quickBuyErrors,
      quickBuyForm: quickBuyForm,
      editingAuth: editingAuth,
      isPhoneValid: isPhoneValid,
      isAuth: isAuth,
      resetQuickBuyForm: resetQuickBuyForm,
      openQuickBuy: openQuickBuy,
      closeQuickBuy: closeQuickBuy,
      closeQuickBuySuccess: closeQuickBuySuccess,
      formatPhoneInput: formatPhoneInput,
      MAX_NAME: MAX_NAME,
      MAX_EMAIL: MAX_EMAIL,
      MAX_PHONE_DIGITS: MAX_PHONE_DIGITS,
      MAX_QUICK_BUY_QTY: MAX_QUICK_BUY_QTY,
      formatPhoneFromDigits: formatPhoneFromDigits,
      sanitizeName: sanitizeName,
      onNameInput: onNameInput,
      onPasteName: onPasteName,
      onEmailInput: onEmailInput,
      onPasteEmail: onPasteEmail,
      onPastePhone: onPastePhone,
      submitQuickBuy: submitQuickBuy,
      PublicLayout: _Layouts_PublicLayout_vue__WEBPACK_IMPORTED_MODULE_0__["default"],
      onMounted: vue__WEBPACK_IMPORTED_MODULE_3__.onMounted,
      ref: vue__WEBPACK_IMPORTED_MODULE_3__.ref,
      watch: vue__WEBPACK_IMPORTED_MODULE_3__.watch,
      reactive: vue__WEBPACK_IMPORTED_MODULE_3__.reactive,
      computed: vue__WEBPACK_IMPORTED_MODULE_3__.computed,
      onUnmounted: vue__WEBPACK_IMPORTED_MODULE_3__.onUnmounted,
      nextTick: vue__WEBPACK_IMPORTED_MODULE_3__.nextTick,
      get usePage() {
        return _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_4__.usePage;
      },
      get useCartStore() {
        return _stores_cart__WEBPACK_IMPORTED_MODULE_5__.useCartStore;
      },
      get noUiSlider() {
        return nouislider__WEBPACK_IMPORTED_MODULE_6__["default"];
      }
    };
    Object.defineProperty(__returned__, '__isScriptSetup', {
      enumerable: false,
      value: true
    });
    return __returned__;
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Show.vue?vue&type=template&id=4653564c"
/*!**************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Show.vue?vue&type=template&id=4653564c ***!
  \**************************************************************************************************************************************************************************************************************************************************************************/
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
  "class": "shop-details-breadcrumb wow fadeInUp animated overflow-hidden"
};
var _hoisted_2 = {
  "class": "container"
};
var _hoisted_3 = {
  "class": "row"
};
var _hoisted_4 = {
  "class": "col-xl-12"
};
var _hoisted_5 = {
  "class": "shop-details-inner"
};
var _hoisted_6 = {
  "class": "shop-details-menu"
};
var _hoisted_7 = {
  "class": "active product-title"
};
var _hoisted_8 = {
  "class": "shop-details-top two"
};
var _hoisted_9 = {
  "class": "container"
};
var _hoisted_10 = {
  "class": "row mt--30"
};
var _hoisted_11 = {
  "class": "col-xl-6 col-lg-6 mt-30 wow fadeInUp animated"
};
var _hoisted_12 = {
  "class": "single-product-box one"
};
var _hoisted_13 = {
  "class": "page-product-show-gallery"
};
var _hoisted_14 = {
  "class": "single-item"
};
var _hoisted_15 = ["src"];
var _hoisted_16 = {
  "class": "ptag"
};
var _hoisted_17 = {
  key: 0,
  "class": "mobile-gallery-controls"
};
var _hoisted_18 = ["disabled"];
var _hoisted_19 = ["disabled"];
var _hoisted_20 = {
  "class": "mobile-gallery-thumbs",
  ref: "thumbListRef"
};
var _hoisted_21 = ["onClick"];
var _hoisted_22 = ["src", "alt"];
var _hoisted_23 = {
  "class": "col-xl-6 col-lg-6 mt-30 wow fadeInUp animated"
};
var _hoisted_24 = {
  "class": "shop-details-top-right"
};
var _hoisted_25 = {
  "class": "shop-details-top-right-content-box"
};
var _hoisted_26 = {
  "class": "shop-details-top-title"
};
var _hoisted_27 = {
  "class": "product-title"
};
var _hoisted_28 = {
  "class": "shop-details-top-price-box"
};
var _hoisted_29 = {
  key: 0
};
var _hoisted_30 = {
  "class": "product-quantity"
};
var _hoisted_31 = {
  "class": "product-quantity-box d-flex align-items-center flex-wrap"
};
var _hoisted_32 = {
  "class": "qty mr-2"
};
var _hoisted_33 = {
  "class": "qtySelector text-center"
};
var _hoisted_34 = ["value", "max"];
var _hoisted_35 = {
  "class": "shop-details-top-order-now"
};
var _hoisted_36 = {
  key: 0
};
var _hoisted_37 = {
  key: 1
};
var _hoisted_38 = {
  "class": "shop-details-top-cart-box-btn"
};
var _hoisted_39 = {
  "class": "shop-details-top-buy-now-btn"
};
var _hoisted_40 = {
  "class": "product-drescription"
};
var _hoisted_41 = {
  "class": "description-block mt-30"
};
var _hoisted_42 = {
  "class": "product-description",
  style: {
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    overflowWrap: 'break-word'
  }
};
var _hoisted_43 = {
  "class": "content-block mt-3"
};
var _hoisted_44 = ["innerHTML"];
var _hoisted_45 = {
  key: 1,
  "class": "mb-0 product-description",
  style: {
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    overflowWrap: 'break-word'
  }
};
var _hoisted_46 = {
  "class": "shop-details-top-category-tags"
};
var _hoisted_47 = {
  "class": "show-inline-1"
};
var _hoisted_48 = {
  "class": "show-inline-2"
};
var _hoisted_49 = {
  key: 0
};
var _hoisted_50 = {
  key: 1
};
var _hoisted_51 = {
  "class": "recent-products pt-60 pb-120 wow fadeInUp overflow-hidden"
};
var _hoisted_52 = {
  key: 0,
  "class": "show-inline-3"
};
var _hoisted_53 = {
  "class": "show-inline-4"
};
var _hoisted_54 = {
  "class": "show-inline-6"
};
var _hoisted_55 = {
  "class": "container"
};
var _hoisted_56 = {
  "class": "row wow fadeInUp animated"
};
var _hoisted_57 = {
  "class": "page-product-show-category-slider"
};
var _hoisted_58 = ["data-id", "data-stock"];
var _hoisted_59 = {
  "class": "products-three-single no-hover-swap"
};
var _hoisted_60 = ["data-id", "data-stock"];
var _hoisted_61 = ["href"];
var _hoisted_62 = ["src"];
var _hoisted_63 = {
  "class": "products-grid-one__badge-box"
};
var _hoisted_64 = ["onClick", "data-id", "data-stock"];
var _hoisted_65 = {
  "class": "products-grid__usefull-links"
};
var _hoisted_66 = ["onClick", "aria-pressed"];
var _hoisted_67 = {
  "class": "products-three-single-content text-center"
};
var _hoisted_68 = ["href"];
var _hoisted_69 = {
  "class": "related-products-controls"
};
var _hoisted_70 = {
  key: 1,
  "class": "products-three-single"
};
var _hoisted_71 = {
  "class": "products-three-single-img"
};
var _hoisted_72 = {
  "class": "qb-modal",
  role: "dialog",
  "aria-modal": "true"
};
var _hoisted_73 = {
  key: 0,
  "class": "qb-success"
};
var _hoisted_74 = {
  "class": "base-ui-input-row__1jwn base-ui-input-row_grey__jlm5"
};
var _hoisted_75 = {
  key: 0,
  "class": "qb-error"
};
var _hoisted_76 = {
  "class": "base-ui-input-row__1jwn base-ui-input-row_grey__jlm5"
};
var _hoisted_77 = {
  key: 0,
  "class": "qb-error"
};
var _hoisted_78 = {
  "class": "base-ui-input-row__1jwn base-ui-input-row_grey__jlm5"
};
var _hoisted_79 = {
  key: 0,
  "class": "qb-error"
};
var _hoisted_80 = {
  key: 1,
  "class": "base-ui-input-row__1jwn base-ui-input-row_grey__jlm5"
};
var _hoisted_81 = {
  "class": "qb-actions"
};
var _hoisted_82 = ["disabled"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)($setup["PublicLayout"], null, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      var _ref, _$setup$props$product, _$setup$props$product2, _$setup$props$product3, _ref2, _$setup$props$product4, _$setup$props$product5, _$setup$props$product6, _$setup$props$product7, _$setup$props$product8, _$setup$props$product9, _$setup$props$product10, _$setup$props$product11, _$setup$props$product14, _$setup$props$product15, _$setup$props$product18, _$setup$props$product19, _$setup$props$product20, _$setup$page$props$us, _$setup$page$props$us2, _$setup$page$props$us3, _$setup$page$props$us4, _$setup$page$props$us5, _$setup$page$props$us6;
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("main", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("Start Shop Details Breadcrumb"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_6, [_cache[14] || (_cache[14] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
        href: "/products"
      }, "Продукты")], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_7, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)((_ref = (_$setup$props$product = (_$setup$props$product2 = $setup.props.product) === null || _$setup$props$product2 === void 0 ? void 0 : _$setup$props$product2.title) !== null && _$setup$props$product !== void 0 ? _$setup$props$product : (_$setup$props$product3 = $setup.props.product) === null || _$setup$props$product3 === void 0 ? void 0 : _$setup$props$product3.name) !== null && _ref !== void 0 ? _ref : 'Product'), 1 /* TEXT */)])])])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("End Shop Details Breadcrumb"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("Start Shop Details Top"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_8, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_10, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_11, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_12, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_13, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "mobile-gallery-viewport",
        onTouchstartPassive: $setup.onMainTouchStart,
        onTouchmovePassive: $setup.onMainTouchMove,
        onTouchendPassive: $setup.onMainTouchEnd,
        onTouchcancelPassive: $setup.onMainTouchEnd
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "mobile-gallery-track",
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)($setup.galleryTrackStyle)
      }, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.mobileGallery, function (img, idx) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
          key: "main-mobile-".concat(idx),
          "class": "mobile-gallery-slide"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_14, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: img,
          alt: "",
          loading: "lazy"
        }, null, 8 /* PROPS */, _hoisted_15), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_16, [$setup.getBadge($setup.props.product) ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", {
          key: 0,
          "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)($setup.getBadgeClass($setup.getBadge($setup.props.product)))
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.getBadge($setup.props.product).label), 3 /* TEXT, CLASS */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "#0",
          "class": "love",
          onClick: _cache[0] || (_cache[0] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.toggleWishlist($setup.props.product);
          }, ["prevent", "stop"]))
        }, _toConsumableArray(_cache[15] || (_cache[15] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
          "class": "flaticon-like"
        }, null, -1 /* CACHED */)])))])]);
      }), 128 /* KEYED_FRAGMENT */))], 4 /* STYLE */)], 32 /* NEED_HYDRATION */), $setup.showMainControls ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_17, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        type: "button",
        "class": "mobile-slider-arrow mobile-slider-prev",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.prevSlide, ["prevent"]),
        disabled: $setup.currentSlide === 0,
        "aria-label": "Previous slide"
      }, _toConsumableArray(_cache[16] || (_cache[16] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-left-arrow-1"
      }, null, -1 /* CACHED */)])), 8 /* PROPS */, _hoisted_18), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        type: "button",
        "class": "mobile-slider-arrow mobile-slider-next",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.nextSlide, ["prevent"]),
        disabled: $setup.currentSlide === $setup.mobileGallery.length - 1,
        "aria-label": "Next slide"
      }, _toConsumableArray(_cache[17] || (_cache[17] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-next-1"
      }, null, -1 /* CACHED */)])), 8 /* PROPS */, _hoisted_19)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_20, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.mobileGallery, function (img, idx) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", {
          key: "thumb-".concat(idx),
          type: "button",
          "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["thumbnail-button", {
            active: idx === $setup.currentSlide
          }]),
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.selectThumbnail(idx);
          }, ["prevent"])
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: img,
          alt: "thumbnail-".concat(idx),
          loading: "lazy"
        }, null, 8 /* PROPS */, _hoisted_22)], 10 /* CLASS, PROPS */, _hoisted_21);
      }), 128 /* KEYED_FRAGMENT */))], 512 /* NEED_PATCH */)])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_23, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_24, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_25, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_26, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", _hoisted_27, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)((_ref2 = (_$setup$props$product4 = (_$setup$props$product5 = $setup.props.product) === null || _$setup$props$product5 === void 0 ? void 0 : _$setup$props$product5.title) !== null && _$setup$props$product4 !== void 0 ? _$setup$props$product4 : (_$setup$props$product6 = $setup.props.product) === null || _$setup$props$product6 === void 0 ? void 0 : _$setup$props$product6.name) !== null && _ref2 !== void 0 ? _ref2 : 'Product'), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_28, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)((0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formatPrice((_$setup$props$product7 = $setup.props.product) === null || _$setup$props$product7 === void 0 ? void 0 : _$setup$props$product7.price)) + " ", 1 /* TEXT */), (_$setup$props$product8 = $setup.props.product) !== null && _$setup$props$product8 !== void 0 && _$setup$props$product8.old_price ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("del", _hoisted_29, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formatPrice((_$setup$props$product9 = $setup.props.product) === null || _$setup$props$product9 === void 0 ? void 0 : _$setup$props$product9.old_price)), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_30, [_cache[21] || (_cache[21] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", null, "Количество", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_31, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_32, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_33, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
        "class": "decreaseQty",
        onClick: _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          var _$setup$props$product0, _$setup$props$product1;
          return $setup.decQtyFor((_$setup$props$product0 = (_$setup$props$product1 = $setup.props.product) === null || _$setup$props$product1 === void 0 ? void 0 : _$setup$props$product1.id) !== null && _$setup$props$product0 !== void 0 ? _$setup$props$product0 : 'main');
        }, ["prevent"]))
      }, _toConsumableArray(_cache[18] || (_cache[18] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-minus"
      }, null, -1 /* CACHED */)]))), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "number",
        "class": "qtyValue",
        value: $setup.getQty((_$setup$props$product10 = (_$setup$props$product11 = $setup.props.product) === null || _$setup$props$product11 === void 0 ? void 0 : _$setup$props$product11.id) !== null && _$setup$props$product10 !== void 0 ? _$setup$props$product10 : 'main'),
        onInput: _cache[2] || (_cache[2] = function (e) {
          var _$setup$props$product12, _$setup$props$product13;
          return $setup.setQty((_$setup$props$product12 = (_$setup$props$product13 = $setup.props.product) === null || _$setup$props$product13 === void 0 ? void 0 : _$setup$props$product13.id) !== null && _$setup$props$product12 !== void 0 ? _$setup$props$product12 : 'main', e.target.value);
        }),
        min: 1,
        max: $setup.getAvailableStock((_$setup$props$product14 = (_$setup$props$product15 = $setup.props.product) === null || _$setup$props$product15 === void 0 ? void 0 : _$setup$props$product15.id) !== null && _$setup$props$product14 !== void 0 ? _$setup$props$product14 : 'main')
      }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_34), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
        "class": "increaseQty",
        onClick: _cache[3] || (_cache[3] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          var _$setup$props$product16, _$setup$props$product17;
          return $setup.incQtyFor((_$setup$props$product16 = (_$setup$props$product17 = $setup.props.product) === null || _$setup$props$product17 === void 0 ? void 0 : _$setup$props$product17.id) !== null && _$setup$props$product16 !== void 0 ? _$setup$props$product16 : 'main');
        }, ["prevent"]))
      }, _toConsumableArray(_cache[19] || (_cache[19] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-plus"
      }, null, -1 /* CACHED */)])))])]), _cache[20] || (_cache[20] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "product-quantity-check"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-select"
      }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "В наличии")], -1 /* CACHED */))])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_35, [_cache[22] || (_cache[22] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-point"
      }, null, -1 /* CACHED */)), $setup.stockCount > 0 ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("p", _hoisted_36, "Закажите сейчас, осталось всего " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.stockCount) + "!", 1 /* TEXT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("p", _hoisted_37, "Нет в наличии"))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_38, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "btn--primary style2",
        onClick: _cache[4] || (_cache[4] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.addToCartFromMain($setup.props.product);
        }, ["prevent", "stop"]))
      }, "Добавить в корзину")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_39, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "btn--primary",
        onClick: _cache[5] || (_cache[5] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.openQuickBuy($setup.props.product);
        }, ["prevent", "stop"]))
      }, "Купить в 1 клик")]), _cache[27] || (_cache[27] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", {
        "class": "shop-details-separator my-3"
      }, null, -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Product description inserted inside right column (vertical: description then content) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_40, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_41, [_cache[23] || (_cache[23] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", null, "Описание", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_42, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(((_$setup$props$product18 = $setup.props.product) === null || _$setup$props$product18 === void 0 ? void 0 : _$setup$props$product18.description) || 'Описание отсутствует.'), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_43, [_cache[24] || (_cache[24] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", null, "Характеристики товара", -1 /* CACHED */)), (_$setup$props$product19 = $setup.props.product) !== null && _$setup$props$product19 !== void 0 && _$setup$props$product19.content ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 0,
        "class": "product-content",
        innerHTML: $setup.props.product.content,
        style: {
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          overflowWrap: 'break-word'
        }
      }, null, 8 /* PROPS */, _hoisted_44)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("p", _hoisted_45, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(((_$setup$props$product20 = $setup.props.product) === null || _$setup$props$product20 === void 0 ? void 0 : _$setup$props$product20.description) || 'Описание отсутствует.'), 1 /* TEXT */))])]), _cache[28] || (_cache[28] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", {
        "class": "shop-details-separator my-3"
      }, null, -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_46, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_47, [_cache[25] || (_cache[25] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Категория: ", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.categoryTitle || '—'), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_48, [_cache[26] || (_cache[26] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Тег: ", -1 /* CACHED */)), $setup.tagsText ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_49, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.tagsText), 1 /* TEXT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_50, "—"))])]), _cache[29] || (_cache[29] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", {
        "class": "shop-details-top-feature"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "icon"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-portfolio"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "text"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Гарантия возврата денег")])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "icon"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-truck"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "text"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Бесплатная доставка и возврат")])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "icon"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-security"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "text"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Онлайн техподдержка")])])], -1 /* CACHED */))])])])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("End Shop Details Top"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Categories tab Start "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_51, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Temporary debug UI (visible when ?debug=1) "), $setup.__debug_ui ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_52, [_cache[34] || (_cache[34] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("strong", null, "Debug:", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [_cache[30] || (_cache[30] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Similar products count: ", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("strong", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.similarProducts.length), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_53, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.similarProducts, function (p) {
        var _ref3, _p$image_url;
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
          key: "debug-".concat(p.id),
          "class": "show-inline-5"
        }, [_cache[31] || (_cache[31] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" ID: ", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("strong", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(p.id), 1 /* TEXT */), _cache[32] || (_cache[32] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" — Title: ", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.getProductTitle(p)), 1 /* TEXT */), _cache[33] || (_cache[33] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" — Image src: ", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("code", _hoisted_54, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.resolveImg((_ref3 = (_p$image_url = p.image_url) !== null && _p$image_url !== void 0 ? _p$image_url : p.image) !== null && _ref3 !== void 0 ? _ref3 : p.preview_image)), 1 /* TEXT */)]);
      }), 128 /* KEYED_FRAGMENT */))])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_55, [_cache[41] || (_cache[41] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "row"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "col-12 wow fadeInUp animated"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-head text-center"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h2", null, "Похожие продукты ")])])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_56, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_57, [$setup.relatedProductsSlides && $setup.relatedProductsSlides.length ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 0,
        "class": "related-products-slider",
        onMouseenter: $setup.stopRelatedAutoplay,
        onMouseleave: $setup.startRelatedAutoplay
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "related-products-viewport",
        ref: "sliderViewportRef",
        onPointerdown: $setup.onSliderPointerDown,
        onPointermove: $setup.onSliderPointerMove,
        onPointerup: $setup.onSliderPointerUp,
        onPointercancel: $setup.onSliderPointerUp
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "related-products-track",
        ref: "sliderTrackRef",
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)($setup.relatedTrackStyle),
        onTransitionend: $setup.onRelatedTrackTransitionEnd
      }, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.relatedProductsSlides, function (p, idx) {
        var _ref4, _ref5, _ref6, _ref7, _ref8, _ref9, _ref0, _ref1, _p$stock, _ref10, _ref11, _ref12, _ref13, _ref14, _ref15, _ref16, _ref17, _p$stock2, _ref18, _p$image_url2, _ref19, _ref20, _ref21, _ref22, _ref23, _ref24, _ref25, _ref26, _p$stock3;
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
          "class": "related-product-card",
          key: "related-".concat(idx, "-").concat(p.id),
          "data-id": p.id,
          "data-stock": (_ref4 = (_ref5 = (_ref6 = (_ref7 = (_ref8 = (_ref9 = (_ref0 = (_ref1 = (_p$stock = p.stock) !== null && _p$stock !== void 0 ? _p$stock : p.count) !== null && _ref1 !== void 0 ? _ref1 : p.quantity) !== null && _ref0 !== void 0 ? _ref0 : p.available) !== null && _ref9 !== void 0 ? _ref9 : p.in_stock) !== null && _ref8 !== void 0 ? _ref8 : p.inventory) !== null && _ref7 !== void 0 ? _ref7 : p.stock_level) !== null && _ref6 !== void 0 ? _ref6 : p.quantity_available) !== null && _ref5 !== void 0 ? _ref5 : p.available_qty) !== null && _ref4 !== void 0 ? _ref4 : null
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_59, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
          "class": "products-three-single-img",
          "data-id": p.id,
          "data-stock": (_ref10 = (_ref11 = (_ref12 = (_ref13 = (_ref14 = (_ref15 = (_ref16 = (_ref17 = (_p$stock2 = p.stock) !== null && _p$stock2 !== void 0 ? _p$stock2 : p.count) !== null && _ref17 !== void 0 ? _ref17 : p.quantity) !== null && _ref16 !== void 0 ? _ref16 : p.available) !== null && _ref15 !== void 0 ? _ref15 : p.in_stock) !== null && _ref14 !== void 0 ? _ref14 : p.inventory) !== null && _ref13 !== void 0 ? _ref13 : p.stock_level) !== null && _ref12 !== void 0 ? _ref12 : p.quantity_available) !== null && _ref11 !== void 0 ? _ref11 : p.available_qty) !== null && _ref10 !== void 0 ? _ref10 : null
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "/products/".concat(p.id),
          "class": "d-block",
          onPointerdown: _cache[6] || (_cache[6] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {}, ["stop"]))
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: $setup.resolveImg((_ref18 = (_p$image_url2 = p.image_url) !== null && _p$image_url2 !== void 0 ? _p$image_url2 : p.image) !== null && _ref18 !== void 0 ? _ref18 : p.preview_image),
          "class": "first-img show-inline-7",
          alt: "",
          loading: "lazy"
        }, null, 8 /* PROPS */, _hoisted_62)], 40 /* PROPS, NEED_HYDRATION */, _hoisted_61), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_63, [$setup.getBadge(p) ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", {
          key: 0,
          "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)($setup.getBadgeClass($setup.getBadge(p)))
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.getBadge(p).label), 3 /* TEXT, CLASS */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
          "class": "addcart btn--primary style2",
          onPointerdown: _cache[7] || (_cache[7] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {}, ["stop"])),
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.addToCartFromMain(p);
          }, ["prevent", "stop"]),
          "data-id": p.id,
          "data-stock": (_ref19 = (_ref20 = (_ref21 = (_ref22 = (_ref23 = (_ref24 = (_ref25 = (_ref26 = (_p$stock3 = p.stock) !== null && _p$stock3 !== void 0 ? _p$stock3 : p.count) !== null && _ref26 !== void 0 ? _ref26 : p.quantity) !== null && _ref25 !== void 0 ? _ref25 : p.available) !== null && _ref24 !== void 0 ? _ref24 : p.in_stock) !== null && _ref23 !== void 0 ? _ref23 : p.inventory) !== null && _ref22 !== void 0 ? _ref22 : p.stock_level) !== null && _ref21 !== void 0 ? _ref21 : p.quantity_available) !== null && _ref20 !== void 0 ? _ref20 : p.available_qty) !== null && _ref19 !== void 0 ? _ref19 : null
        }, "Добавить в корзину", 40 /* PROPS, NEED_HYDRATION */, _hoisted_64), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_65, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "#",
          onPointerdown: _cache[8] || (_cache[8] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function () {}, ["stop"])),
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.toggleWishlist(p);
          }, ["prevent", "stop"]),
          "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)({
            active: $setup.isInWishlist(p)
          }),
          "aria-pressed": $setup.isInWishlist(p)
        }, _toConsumableArray(_cache[35] || (_cache[35] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
          "class": "flaticon-heart"
        }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, " ИЗБРАННОЕ", -1 /* CACHED */)])), 42 /* CLASS, PROPS, NEED_HYDRATION */, _hoisted_66)])])])], 8 /* PROPS */, _hoisted_60), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_67, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.getProductCategoryTitle(p)), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "/products/".concat(p.id),
          "class": "product-title"
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.getProductTitle(p)), 9 /* TEXT, PROPS */, _hoisted_68)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formatPrice($setup.getProductPriceValue(p))), 1 /* TEXT */)])])], 8 /* PROPS */, _hoisted_58);
      }), 128 /* KEYED_FRAGMENT */))], 36 /* STYLE, NEED_HYDRATION */)], 544 /* NEED_HYDRATION, NEED_PATCH */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_69, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        type: "button",
        "class": "category-slider-arrow category-slider-prev",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.prevRelatedSlide, ["prevent"]),
        "aria-label": "Previous similar product"
      }, _toConsumableArray(_cache[36] || (_cache[36] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-left-arrow-1"
      }, null, -1 /* CACHED */)]))), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        type: "button",
        "class": "category-slider-arrow category-slider-next",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.nextRelatedSlide, ["prevent"]),
        "aria-label": "Next similar product"
      }, _toConsumableArray(_cache[37] || (_cache[37] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-next-1"
      }, null, -1 /* CACHED */)])))])], 32 /* NEED_HYDRATION */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_70, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_71, [_cache[38] || (_cache[38] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
        href: "/",
        "class": "d-block"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
        src: "/assets/images/home-three/products-1.jpg",
        "class": "first-img",
        alt: ""
      })], -1 /* CACHED */)), _cache[39] || (_cache[39] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "products-grid-one__badge-box"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
        "class": "bg_black badge discount"
      }, "-30%")], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
        href: "#",
        "class": "addcart btn--primary style2",
        onClick: _cache[9] || (_cache[9] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.addToCart({
            id: 'fallback-' + Date.now(),
            title: 'Product',
            price: 100,
            image: '/assets/images/home-three/products-1.jpg'
          });
        }, ["prevent"]))
      }, " Добавить в корзину ")]), _cache[40] || (_cache[40] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "products-three-single-content text-center"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, "Ошибка!"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
        href: "/"
      }, "Временно не доступно")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "100.00")], -1 /* CACHED */))]))])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Categories tab End ")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Quick-buy modal (teleported to body) "), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Teleport, {
        to: "body"
      }, [$setup.showQuickBuy ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 0,
        "class": "qb-backdrop",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.closeQuickBuy, ["self"])
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_72, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "qb-close",
        type: "button",
        "aria-label": "Закрыть",
        onClick: $setup.closeQuickBuy
      }, "×"), _cache[46] || (_cache[46] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", null, "Купить в 1 клик", -1 /* CACHED */)), $setup.quickBuySuccess ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_73, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)((0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.quickBuySuccess) + " ", 1 /* TEXT */), $setup.quickBuySuccess ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", {
        key: 0,
        "class": "qb-ok",
        onClick: $setup.closeQuickBuy
      }, "Ок")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("form", {
        onSubmit: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.submitQuickBuy, ["prevent"]),
        novalidate: ""
      }, [!$setup.isAuth || $setup.editingAuth ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        key: 0
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_74, [_cache[42] || (_cache[42] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "base-ui-input-row__label__T7rC"
      }, "Имя", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "base-ui-input-row__input__-AGe",
        placeholder: "Имя",
        type: "text",
        "onUpdate:modelValue": _cache[10] || (_cache[10] = function ($event) {
          return $setup.quickBuyForm.name = $event;
        }),
        maxlength: "50",
        onInput: $setup.onNameInput,
        onPaste: $setup.onPasteName
      }, null, 544 /* NEED_HYDRATION, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.quickBuyForm.name]]), $setup.quickBuyErrors.name ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_75, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.quickBuyErrors.name), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_76, [_cache[43] || (_cache[43] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "base-ui-input-row__label__T7rC"
      }, "Телефон", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "base-ui-input-row__input__-AGe",
        placeholder: "Телефон",
        type: "tel",
        "onUpdate:modelValue": _cache[11] || (_cache[11] = function ($event) {
          return $setup.quickBuyForm.phone = $event;
        }),
        onInput: $setup.formatPhoneInput,
        onPaste: $setup.onPastePhone,
        maxlength: "18"
      }, null, 544 /* NEED_HYDRATION, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.quickBuyForm.phone]]), $setup.quickBuyErrors.phone ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_77, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.quickBuyErrors.phone), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_78, [_cache[44] || (_cache[44] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "base-ui-input-row__label__T7rC"
      }, "Почта", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "base-ui-input-row__input__-AGe",
        placeholder: "Почта",
        type: "email",
        "onUpdate:modelValue": _cache[12] || (_cache[12] = function ($event) {
          return $setup.quickBuyForm.email = $event;
        }),
        maxlength: "100",
        onInput: $setup.onEmailInput,
        onPaste: $setup.onPasteEmail
      }, null, 544 /* NEED_HYDRATION, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.quickBuyForm.email]]), $setup.quickBuyErrors.email ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_79, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.quickBuyErrors.email), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])], 64 /* STABLE_FRAGMENT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_80, [_cache[45] || (_cache[45] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Заказ будет оформлен на:", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("strong", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.quickBuyForm.name || ((_$setup$page$props$us = (_$setup$page$props$us2 = $setup.page.props.user) === null || _$setup$page$props$us2 === void 0 ? void 0 : _$setup$page$props$us2.name) !== null && _$setup$page$props$us !== void 0 ? _$setup$page$props$us : '—')), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.quickBuyForm.phone || ((_$setup$page$props$us3 = (_$setup$page$props$us4 = $setup.page.props.user) === null || _$setup$page$props$us4 === void 0 ? void 0 : _$setup$page$props$us4.phone) !== null && _$setup$page$props$us3 !== void 0 ? _$setup$page$props$us3 : '—')), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.quickBuyForm.email || ((_$setup$page$props$us5 = (_$setup$page$props$us6 = $setup.page.props.user) === null || _$setup$page$props$us6 === void 0 ? void 0 : _$setup$page$props$us6.email) !== null && _$setup$page$props$us5 !== void 0 ? _$setup$page$props$us5 : '—')), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        type: "button",
        "class": "btn--link",
        onClick: _cache[13] || (_cache[13] = function ($event) {
          return $setup.editingAuth = true;
        })
      }, "Изменить")])), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_81, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        type: "submit",
        "class": "btn--primary",
        disabled: $setup.quickBuyLoading || !$setup.isPhoneValid || !$setup.quickBuyForm.name
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.quickBuyLoading ? 'Отправка...' : 'Подтвердить заказ'), 9 /* TEXT, PROPS */, _hoisted_82)])], 32 /* NEED_HYDRATION */)])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Quick-buy success modal "), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Teleport, {
        to: "body"
      }, [$setup.showQuickBuySuccessModal ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 0,
        "class": "qb-backdrop",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.closeQuickBuySuccess, ["self"])
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "qb-modal",
        role: "dialog",
        "aria-modal": "true"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "forgot-modal__close",
        type: "button",
        "aria-label": "Закрыть",
        onClick: $setup.closeQuickBuySuccess
      }, "×"), _cache[49] || (_cache[49] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", null, "Заказ оформлен", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "qb-body"
      }, [_cache[47] || (_cache[47] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Спасибо за ваш заказ. Мы свяжемся с вами в ближайшее время для подтверждения.", -1 /* CACHED */)), _cache[48] || (_cache[48] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
        "class": "qb-secondary",
        style: {
          "font-size": "0.85em",
          "color": "#6b7280",
          "margin-top": "8px"
        }
      }, "Подробности отправлены на вашу электронную почту.", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "qb-actions",
        style: {
          "margin-top": "12px",
          "text-align": "right"
        }
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "btn--primary",
        onClick: $setup.closeQuickBuySuccess
      }, "Ок")])])])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]))];
    }),
    _: 1 /* STABLE */
  });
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

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/nouislider/dist/nouislider.css"
/*!*************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/nouislider/dist/nouislider.css ***!
  \*************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0__);
// Imports

var ___CSS_LOADER_EXPORT___ = _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0___default()(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* Functional styling;\n * These styles are required for noUiSlider to function.\n * You don't need to change these rules to apply your design.\n */\n.noUi-target,\n.noUi-target * {\n  -webkit-touch-callout: none;\n  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);\n  -webkit-user-select: none;\n  touch-action: none;\n  -moz-user-select: none;\n  user-select: none;\n  box-sizing: border-box;\n}\n.noUi-target {\n  position: relative;\n}\n.noUi-base,\n.noUi-connects {\n  width: 100%;\n  height: 100%;\n  position: relative;\n  z-index: 1;\n}\n/* Wrapper for all connect elements.\n */\n.noUi-connects {\n  overflow: hidden;\n  z-index: 0;\n}\n.noUi-connect,\n.noUi-origin {\n  will-change: transform;\n  position: absolute;\n  z-index: 1;\n  top: 0;\n  right: 0;\n  height: 100%;\n  width: 100%;\n  -ms-transform-origin: 0 0;\n  -webkit-transform-origin: 0 0;\n  -webkit-transform-style: preserve-3d;\n  transform-origin: 0 0;\n  transform-style: flat;\n}\n/* Offset direction\n */\n.noUi-txt-dir-rtl.noUi-horizontal .noUi-origin {\n  left: 0;\n  right: auto;\n}\n/* Give origins 0 height/width so they don't interfere with clicking the\n * connect elements.\n */\n.noUi-vertical .noUi-origin {\n  top: -100%;\n  width: 0;\n}\n.noUi-horizontal .noUi-origin {\n  height: 0;\n}\n.noUi-handle {\n  backface-visibility: hidden;\n  position: absolute;\n}\n.noUi-touch-area {\n  height: 100%;\n  width: 100%;\n}\n.noUi-state-tap .noUi-connect,\n.noUi-state-tap .noUi-origin {\n  transition: transform 0.3s;\n}\n.noUi-state-drag * {\n  cursor: inherit !important;\n}\n/* Slider size and handle placement;\n */\n.noUi-horizontal {\n  height: 18px;\n}\n.noUi-horizontal .noUi-handle {\n  width: 34px;\n  height: 28px;\n  right: -17px;\n  top: -6px;\n}\n.noUi-vertical {\n  width: 18px;\n}\n.noUi-vertical .noUi-handle {\n  width: 28px;\n  height: 34px;\n  right: -6px;\n  bottom: -17px;\n}\n.noUi-txt-dir-rtl.noUi-horizontal .noUi-handle {\n  left: -17px;\n  right: auto;\n}\n/* Styling;\n * Giving the connect element a border radius causes issues with using transform: scale\n */\n.noUi-target {\n  background: #FAFAFA;\n  border-radius: 4px;\n  border: 1px solid #D3D3D3;\n  box-shadow: inset 0 1px 1px #F0F0F0, 0 3px 6px -5px #BBB;\n}\n.noUi-connects {\n  border-radius: 3px;\n}\n.noUi-connect {\n  background: #3FB8AF;\n}\n/* Handles and cursors;\n */\n.noUi-draggable {\n  cursor: ew-resize;\n}\n.noUi-vertical .noUi-draggable {\n  cursor: ns-resize;\n}\n.noUi-handle {\n  border: 1px solid #D9D9D9;\n  border-radius: 3px;\n  background: #FFF;\n  cursor: default;\n  box-shadow: inset 0 0 1px #FFF, inset 0 1px 7px #EBEBEB, 0 3px 6px -3px #BBB;\n}\n.noUi-active {\n  box-shadow: inset 0 0 1px #FFF, inset 0 1px 7px #DDD, 0 3px 6px -3px #BBB;\n}\n/* Handle stripes;\n */\n.noUi-handle:before,\n.noUi-handle:after {\n  content: \"\";\n  display: block;\n  position: absolute;\n  height: 14px;\n  width: 1px;\n  background: #E8E7E6;\n  left: 14px;\n  top: 6px;\n}\n.noUi-handle:after {\n  left: 17px;\n}\n.noUi-vertical .noUi-handle:before,\n.noUi-vertical .noUi-handle:after {\n  width: 14px;\n  height: 1px;\n  left: 6px;\n  top: 14px;\n}\n.noUi-vertical .noUi-handle:after {\n  top: 17px;\n}\n/* Disabled state;\n */\n[disabled] .noUi-connect {\n  background: #B8B8B8;\n}\n[disabled].noUi-target,\n[disabled].noUi-handle,\n[disabled] .noUi-handle {\n  cursor: not-allowed;\n}\n/* Base;\n *\n */\n.noUi-pips,\n.noUi-pips * {\n  box-sizing: border-box;\n}\n.noUi-pips {\n  position: absolute;\n  color: #999;\n}\n/* Values;\n *\n */\n.noUi-value {\n  position: absolute;\n  white-space: nowrap;\n  text-align: center;\n}\n.noUi-value-sub {\n  color: #ccc;\n  font-size: 10px;\n}\n/* Markings;\n *\n */\n.noUi-marker {\n  position: absolute;\n  background: #CCC;\n}\n.noUi-marker-sub {\n  background: #AAA;\n}\n.noUi-marker-large {\n  background: #AAA;\n}\n/* Horizontal layout;\n *\n */\n.noUi-pips-horizontal {\n  padding: 10px 0;\n  height: 80px;\n  top: 100%;\n  left: 0;\n  width: 100%;\n}\n.noUi-value-horizontal {\n  transform: translate(-50%, 50%);\n}\n.noUi-rtl .noUi-value-horizontal {\n  transform: translate(50%, 50%);\n}\n.noUi-marker-horizontal.noUi-marker {\n  margin-left: -1px;\n  width: 2px;\n  height: 5px;\n}\n.noUi-marker-horizontal.noUi-marker-sub {\n  height: 10px;\n}\n.noUi-marker-horizontal.noUi-marker-large {\n  height: 15px;\n}\n/* Vertical layout;\n *\n */\n.noUi-pips-vertical {\n  padding: 0 10px;\n  height: 100%;\n  top: 0;\n  left: 100%;\n}\n.noUi-value-vertical {\n  transform: translate(0, -50%);\n  padding-left: 25px;\n}\n.noUi-rtl .noUi-value-vertical {\n  transform: translate(0, 50%);\n}\n.noUi-marker-vertical.noUi-marker {\n  width: 5px;\n  height: 2px;\n  margin-top: -1px;\n}\n.noUi-marker-vertical.noUi-marker-sub {\n  width: 10px;\n}\n.noUi-marker-vertical.noUi-marker-large {\n  width: 15px;\n}\n.noUi-tooltip {\n  display: block;\n  position: absolute;\n  border: 1px solid #D9D9D9;\n  border-radius: 3px;\n  background: #fff;\n  color: #000;\n  padding: 5px;\n  text-align: center;\n  white-space: nowrap;\n}\n.noUi-horizontal .noUi-tooltip {\n  transform: translate(-50%, 0);\n  left: 50%;\n  bottom: 120%;\n}\n.noUi-vertical .noUi-tooltip {\n  transform: translate(0, -50%);\n  top: 50%;\n  right: 120%;\n}\n.noUi-horizontal .noUi-origin > .noUi-tooltip {\n  transform: translate(50%, 0);\n  left: auto;\n  bottom: 10px;\n}\n.noUi-vertical .noUi-origin > .noUi-tooltip {\n  transform: translate(0, -18px);\n  top: auto;\n  right: 28px;\n}\n", ""]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./public/assets/css/custom.css"
/*!**********************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./public/assets/css/custom.css ***!
  \**********************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0__);
// Imports

var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0___default()(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".header-search--ml {\r\n  margin-left: 16px;\r\n}\r\n\r\n/* Убрать правый отступ у блока переключения просмотра (grid/list) */\r\n.product-view-style {\r\n  margin-right: 0 !important;\r\n}\r\n\r\n/* Theme variables: переиспользуемые цвета, облегчает рефакторинг */\r\n:root {\r\n  --thm-base: #f7c6b0;\r\n  --thm-accent: #f69c63;\r\n  --thm-success: #2ecc71;\r\n  --thm-danger: #e74c3c;\r\n  --thm-orange: #f08a5d;\r\n  --thm-highlight: #ff9f78;\r\n  --thm-hover: #f5b598;\r\n  --thm-black: #111;\r\n  --thm-white: #fff;\r\n  --thm-gray: #666;\r\n  --thm-grad-start: #ffb347;\r\n  --thm-grad-end: #ff8c42;\r\n  /* Spacing system for admin UI: единый ритм отступов */\r\n  --sp-xxs: 4px;\r\n  --sp-xs: 8px;\r\n  --sp-sm: 12px;\r\n  --sp-md: 16px;\r\n  --sp-lg: 24px;\r\n  --sp-xl: 32px;\r\n  --ui-radius: 8px;\r\n}\r\n\r\n.broadcast-show__img {\r\n  max-width: 300px;\r\n}\r\n\r\n/* Inline-style conversions */\r\n.login-inline-1 { background-image: url(\"/assets/images/inner-pages/login-bag.png\"); }\r\n.login-inline-2 { display: block; }\r\n.login-inline-3 { cursor: pointer; }\r\n.login-inline-4 { display: block; }\r\n.login-inline-5 { cursor: pointer; }\r\n.login-inline-6 { display: block; }\r\n.login-inline-7 { margin-top: 12px; }\r\n.login-inline-8 { margin-top: 12px; }\r\n.login-inline-9 { display: block; }\r\n.login-inline-10 { margin-top: 12px; }\r\n.login-inline-11 { margin-top: 8px; }\r\n.login-inline-12 { display: block; margin-top: 8px; }\r\n.login-inline-13 { margin-top: 12px; }\r\n\r\n/* Inline-style conversions */\r\n.register-inline-1 { background-image: url(\"/assets/images/inner-pages/login-bag.png\"); }\r\n.register-inline-2 { display: block; }\r\n.register-inline-3 { display: block; }\r\n.register-inline-4 { display: block; }\r\n.register-inline-5 { display: block; }\r\n.register-inline-6 { display: block; }\r\n.register-inline-7 { cursor: pointer; }\r\n.register-inline-8 { display: block; }\r\n.register-inline-9 { cursor: pointer; }\r\n\r\n\r\n/* Sidebar layout: keep outer container block so AdminLTE can\r\n   control positioning (margin/transform). Use inner .sidebar\r\n   as the vertical flex column so footer sticks to bottom. */\r\n.main-sidebar {\r\n  display: block;\r\n}\r\n\r\n.main-sidebar .sidebar {\r\n  display: flex;\r\n  flex-direction: column;\r\n  height: calc(100vh - 57px);\r\n  overflow: auto;\r\n}\r\n\r\n.sidebar-footer {\r\n  margin-top: auto;\r\n  padding: 12px 0;\r\n}\r\n\r\n.sidebar-footer .nav-item .nav-link.btn {\r\n  background: transparent;\r\n  border: none;\r\n  padding: 8px 12px;\r\n  color: #f87171; /* red-400 */\r\n}\r\n\r\n/* Уменьшить логотип /assets/images/logo/logo.png в 2 раза */\r\nimg[src=\"/assets/images/logo/logo.png\"] {\r\n  width: 70% !important;\r\n  height: auto !important;\r\n  display: inline-block;\r\n}\r\n\r\n/* Убрать нижний отступ у изображения успешного уведомления */\r\nimg[src=\"/assets/images/shop/add.png\"] {\r\n  margin-bottom: 0 !important;\r\n}\r\n\r\n/* Убрать нижний отступ у изображения ошибки */\r\nimg[src=\"/assets/images/error/ban.png\"] {\r\n  margin-bottom: 0 !important;\r\n}\r\n\r\n/* Центрировать логотип внутри контейнера .logo */\r\n.logo {\r\n  display: flex !important;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n.logo img[src=\"/assets/images/logo/logo.png\"] {\r\n  display: block !important;\r\n  margin: 0 auto !important;\r\n}\r\n\r\n/* Basic styles for scrollToTop button to ensure visibility */\r\n.scrollToTop {\r\n  position: fixed;\r\n  right: 20px;\r\n  bottom: 40px;\r\n  display: inline-block;\r\n  z-index: 99999;\r\n  width: 44px;\r\n  height: 44px;\r\n  background: var(--thm-base);\r\n  color: #fff;\r\n  border-radius: 50%;\r\n  text-align: center;\r\n  align-items: center;\r\n  justify-content: center;\r\n  line-height: 44px;\r\n  box-shadow: 0 6px 18px rgb(0 0 0 / 12%);\r\n  cursor: pointer;\r\n}\r\n.scrollToTop i { font-size: 18px; display: inline-block; vertical-align: middle; }\r\n.scrollToTop:hover { background: var(--thm-hover); }\r\n\r\n/* On mobile, when .scrollToTop is active, raise it 80px above its default position */\r\n@media (max-width: 992px) {\r\n  .scrollToTop.active {\r\n    bottom: 80px !important;\r\n    transform: translateY(0%) !important;\r\n  }\r\n}\r\n\r\n/* Also ensure override for larger mobile breakpoint used in style.css */\r\n\r\n/* Увеличить размер кнопок пагинации на мобильных устройствах */\r\n@media (max-width: 767px) {\r\n  .pagination li a {\r\n    width: 40px !important;\r\n    height: 40px !important;\r\n    font-size: 14px !important;\r\n  }\r\n}\r\n@media (max-width: 1199px) {\r\n  .scrollToTop.active {\r\n    bottom: 80px !important;\r\n    transform: translateY(0%) !important;\r\n  }\r\n}\r\n\r\n/* Header search styles: placed to the right of Products and fills available space */\r\n  /* Убираем ширину 100% назначенную в другом css для .logo внутри мобильного меню */\r\n\r\n/* Мобильные: корректный display и gap только для иконок .footer-brand */\r\n@media (max-width: 991px) {\r\n  .footer-brand.d-block.d-lg-none {\r\n    display: inline-flex !important;\r\n    gap: 10px !important;\r\n    align-items: center !important;\r\n  }\r\n}\r\n\r\n/* Мобильный верхний отступ для footer-brand */\r\n@media (max-width: 991px) {\r\n  .footer-brand.d-block.d-lg-none {\r\n    margin-top: 30px !important;\r\n  }\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  .footer-default__main-footer.position-relative {\r\n    padding-bottom: 30px !important;\r\n  }\r\n}\r\n\r\n/* Мобильная правка: убрать верхний отступ у колонки \"Навигация\" (только для этого набора классов) */\r\n@media (max-width: 991px) {\r\n  .footer-default__main-footer .col-xl-2.col-lg-6.col-md-6.col-sm-12.mt-30.wow.fadeInUp.animated {\r\n    margin-top: 0 !important;\r\n  }\r\n}\r\n  .header-style-3 .mobile-menu .menu-info .logo {\r\n    width: auto !important;\r\n    max-width: none !important;\r\n    display: inline-flex !important;\r\n    justify-content: center !important;\r\n    align-items: center !important;\r\n  }\r\n.mega-menu-default nav { margin-right: 20px; display: flex; align-items: center; gap: 20px; flex: 1 1 auto; }\r\n.page-dropdown-menu { flex: 0 0 auto; }\r\n.header-search { flex: 1 1 auto; min-width: 0; }\r\n.header-search__box { display: flex; width: 100%; border: 1px solid #000; border-radius: 0; overflow: hidden; }\r\n.header-search__input { flex: 1; border: none; padding: 10px 12px; font-size: 14px; height: 44px; }\r\n\r\n/* Override registration form select container width */\r\n.login-page .short-by {\r\n  width: 100% !important;\r\n  max-width: 100% !important;\r\n}\r\n.login-page .short-by .select-box,\r\n.login-page .short-by .nice-select,\r\n.login-page .short-by .nice-select .list {\r\n  width: 100% !important;\r\n}\r\n.login-page .short-by .nice-select {\r\n  box-sizing: border-box;\r\n}\r\n.login-page .short-by .nice-select .list {\r\n  z-index: 99999 !important;\r\n}\r\n\r\n.header-search__input:focus { outline: none; }\r\n\r\n.header-search__btn {\r\n  background: #000;\r\n  color: #fff;\r\n  border: none;\r\n  padding: 0;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  width: 44px;\r\n  height: 44px;\r\n  min-width: 44px;\r\n  box-sizing: border-box;\r\n  flex: 0 0 44px;\r\n  aspect-ratio: 1 / 1;\r\n}\r\n.header-search__btn i { font-size: 16px; }\r\n\r\n/* Make universal notification primary button green on hover */\r\n.universal-notification__btn.btn--primary:hover,\r\n.universal-notification__btn.btn--primary:hover::before {\r\n  background: var(--thm-success) !important;\r\n  border-color: var(--thm-success) !important;\r\n}\r\n\r\n/* Ensure thumbnail links show image fully without white border */\r\n.thumb {\r\n  padding: 0 !important;\r\n  margin: 0 !important;\r\n  background: transparent !important;\r\n  border: none !important;\r\n  overflow: hidden !important;\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n\r\n  /* enforce square thumbnails with fixed size and consistent scaling */\r\n  width: 100px !important;\r\n  height: 100px !important;\r\n  flex: 0 0 100px !important;\r\n  aspect-ratio: 1 / 1 !important;\r\n  margin-right: 12px !important;\r\n  border-radius: 12px !important;\r\n}\r\n\r\n/* Сделать слайдер noUi растянутым по ширине с отступами 20px слева/справа */\r\n.slider.noUi-target.noUi-ltr.noUi-horizontal.noUi-txt-dir-ltr {\r\n  box-sizing: border-box;\r\n  width: calc(100% - 40px);\r\n  margin: 0 20px;\r\n}\r\n\r\n/* Для совместимости с более общей связкой классов */\r\n.slider.noUi-target {\r\n  box-sizing: border-box;\r\n  width: calc(100% - 40px);\r\n  margin: 0 20px;\r\n}\r\n\r\n/* Отступы для тегов в списке популярных тегов */\r\n.popular-tag li {\r\n  margin: 0 10px 10px 10px !important;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  .sidebar-holder {\r\n    padding-bottom: 50px !important;\r\n  }\r\n}\r\n\r\n.thumb img {\r\n  display: block !important;\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n  border: 0 !important;\r\n  background: transparent !important;\r\n  border-radius: inherit !important;\r\n  -o-object-position: center center !important;\r\n     object-position: center center !important;\r\n}\r\n\r\n/* Admin layout normalization: ensure pages inside .content-wrapper follow same grid\r\n   - each page should place a .p-4 immediately inside .content-wrapper\r\n   - .content-header and .content must stretch full width inside .p-4\r\n   - neutralize container/row margins that center content */\r\n.content-wrapper > .p-4 {\r\n  padding-left: var(--sp-md);\r\n  padding-right: var(--sp-md);\r\n}\r\n\r\n.content-wrapper > .p-4 > section.content-header {\r\n  margin: 0 0 12px 0;\r\n  padding: 0;\r\n}\r\n\r\n.content-wrapper > .p-4 > section.content {\r\n  width: 100% !important;\r\n  max-width: none !important;\r\n  margin-left: 0 !important;\r\n  margin-right: 0 !important;\r\n  padding-left: 0 !important;\r\n  padding-right: 0 !important;\r\n  /* Visual parity with previous .card wrapper: border, bg, radius, shadow */\r\n  background: #fff !important;\r\n  border: 1px solid #e6e6e6 !important;\r\n  border-radius: var(--ui-radius) !important;\r\n  box-shadow: 0 1px 3px rgb(0 0 0 / 4%) !important;\r\n  padding: 12px 16px !important; /* internal spacing replacing .card-body */\r\n  margin-bottom: 16px !important;\r\n}\r\n\r\n/* Fit gallery images inside mobile and product slider items */\r\n.mobile-gallery-slide,\r\n.single-item {\r\n  overflow: hidden !important;\r\n}\r\n\r\n.mobile-gallery-slide img,\r\n.single-item img {\r\n  display: block !important;\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n  -o-object-position: center center !important;\r\n     object-position: center center !important;\r\n  max-width: none !important;\r\n}\r\n\r\n\r\n/* If pages still use .container-fluid inside admin area, make it non-centering */\r\n.content-wrapper > .p-4 .container,\r\n.content-wrapper > .p-4 .container-fluid {\r\n  max-width: none !important;\r\n  padding-left: 0 !important;\r\n  padding-right: 0 !important;\r\n}\r\n\r\n.content-wrapper > .p-4 .row {\r\n  margin-left: 0 !important;\r\n  margin-right: 0 !important;\r\n}\r\n\r\n/* Ensure cards, tables and forms align to same grid */\r\n.content-wrapper > .p-4 .card {\r\n  margin-bottom: 16px;\r\n}\r\n.content-wrapper > .p-4 .card .card-body {\r\n  padding: 16px !important;\r\n}\r\n\r\n/* Mapping: новые внутренние классы для unified layout */\r\n.content .content-top,\r\n.content-top {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: var(--sp-sm);\r\n  padding: calc(var(--sp-sm)) calc(var(--sp-md));\r\n}\r\n.content .content-body,\r\n.content-body {\r\n  padding: calc(var(--sp-md));\r\n}\r\n\r\n/* Ensure .content used on elements (not only section.content) stretches full width */\r\n.content {\r\n  width: 100% !important;\r\n  max-width: none !important;\r\n  margin-left: 0 !important;\r\n  margin-right: 0 !important;\r\n}\r\n\r\n/* Enforce no padding for admin page headers and 12px bottom margin */\r\n.content-wrapper .content-header {\r\n  padding: 0 !important;\r\n  margin-bottom: 12px !important;\r\n}\r\n\r\n/* Для заголовков в админ-панели: убрать стандартные отступы у Bootstrap-строки/колонок\r\n   - убрать margin-bottom у `.row.mb-2` (обычно 8px)\r\n   - убрать padding слева/справа у `.col-sm-6` внутри header'а */\r\n.content-wrapper > .p-4 .content-header .row.mb-2 {\r\n  margin-bottom: 0 !important;\r\n}\r\n.content-wrapper > .p-4 .content-header .col-sm-6 {\r\n  padding-left: 0 !important;\r\n  padding-right: 0 !important;\r\n}\r\n\r\n/* Small helper: keep action buttons aligned to the right inside header */\r\n.content-wrapper > .p-4 .card-header .section-actions { margin-left: auto; }\r\n\r\n.products-three-single {\r\n  width: 100% !important;\r\n}\r\n\r\n@media (min-width: 992px) {\r\n  .products-three-single {\r\n    width: 100% !important;\r\n  }\r\n}\r\n\r\n/* Cart toast styles */\r\n.cart-toast { position: fixed; top: 18px; right: 18px; z-index: 2147483647; pointer-events: none; width: 360px; max-width: calc(100% - 40px); transition: transform 0.28s ease, opacity 0.28s ease; transform: translateY(-12px) translateX(12px); opacity: 0; }\r\n.cart-toast.active { transform: translateY(0) translateX(0); opacity: 1; pointer-events: auto; }\r\n.cart-toast__inner {\r\n  display: grid;\r\n  grid-template-columns: auto 1fr;\r\n  grid-template-rows: auto auto;\r\n  grid-template-areas:\r\n    \"left body\"\r\n    \"btn btn\";\r\n  gap: 12px;\r\n  align-items: start;\r\n  background: #fff;\r\n  border-radius: 10px;\r\n  padding: 14px;\r\n  box-shadow: 0 10px 30px rgb(0 0 0 / 12%);\r\n  border-left: 6px solid #f08a5d;\r\n  position: relative;\r\n  padding-bottom: 14px;\r\n}\r\n  .cart-toast__inner { /* legacy duplicate kept for specificity */\r\n  display: grid;\r\n  grid-template-columns: auto 1fr;\r\n  grid-template-rows: auto auto;\r\n  grid-template-areas:\r\n    \"left body\"\r\n    \"btn btn\";\r\n  gap: 12px;\r\n  align-items: start;\r\n  background: #fff;\r\n  border-radius: 10px;\r\n  padding: 14px;\r\n  box-shadow: 0 10px 30px rgb(0 0 0 / 12%);\r\n  border-left: 6px solid #f08a5d;\r\n  position: relative;\r\n  padding-bottom: 14px;\r\n}\r\n  .cart-toast__left { grid-area: left; }\r\n  .cart-toast__left img { width: 72px; height: 72px; -o-object-fit: cover; object-fit: cover; border-radius: 8px; display: block; margin: 0; }\r\n.cart-toast__body { grid-area: body; display: flex; flex-direction: column; gap: 6px; }\r\n.cart-toast__title { margin: 0; font-size: 15px; font-weight: 600; color: #222; }\r\n.cart-toast__subtitle { margin: 0; font-size: 13px; color: #666; }\r\n.cart-toast__meta { margin: 0; font-size: 13px; color: #333; font-weight: 600; }\r\n.cart-toast__btn {\r\n  display: inline-block;\r\n  background: #f08a5d;\r\n  color: #fff;\r\n  text-decoration: none;\r\n  padding: 8px 12px;\r\n  border-radius: 6px;\r\n  font-weight: 600;\r\n  font-size: 13px;\r\n  /* Full-width bottom action like universal-notification */\r\n  width: 100%;\r\n  text-align: center;\r\n  box-sizing: border-box;\r\n  grid-area: btn;\r\n}\r\n.cart-toast__close { position: absolute; top: 8px; right: 8px; background: transparent; border: none; font-size: 18px; line-height: 1; color: #999; cursor: pointer; }\r\n.cart-toast__close:hover { color: #333; }\r\n\r\n\r\n/* --------------------------------------------------\r\n   Admin UI normalization: единая система отступов,\r\n   выравнивание кнопок, форм и таблиц для админки\r\n   Все изменения — только в этом файле (custom.css)\r\n   -------------------------------------------------- */\r\n.content-header {\r\n  padding: var(--sp-md) var(--sp-md);\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: var(--sp-sm);\r\n}\r\n.page-title,\r\n.content-header h1,\r\n.content-header h3 {\r\n  margin: 0;\r\n  font-size: 1.25rem;\r\n  font-weight: 600;\r\n}\r\n\r\n/* Unified admin H1: единый стиль заголовков в админ-панели */\r\n.admin-title {\r\n  margin: 0;\r\n  font-size: 1.25rem; /* соответствует .content-header h1 */\r\n  font-weight: 600;\r\n  color: #111827; /* neutral dark */\r\n  line-height: 1.2;\r\n}\r\n\r\n/* Keep admin header label and product title on a single line */\r\n\r\n/* Mobile: уменьшить высоту логотипа в мобильном меню до 17px */\r\n@media (max-width: 992px) {\r\n  .mobile-menu .logo img,\r\n  .mobile-menu .logo picture img {\r\n    height: 50px !important;\r\n    width: auto !important;\r\n    max-height: 50px !important;\r\n    display: inline-block !important;\r\n  }\r\n}\r\n\r\n/* Mobile: stack logo and search vertically in header-style-3 */\r\n@media (max-width: 992px) {\r\n  .header-style-3 .mobile-menu .menu-info {\r\n    display: flex !important;\r\n    flex-direction: column !important;\r\n    align-items: flex-start !important;\r\n    gap: 8px;\r\n    padding: 8px 12px;\r\n  }\r\n\r\n  .header-style-3 .mobile-menu .menu-info .logo {\r\n    width: 100%;\r\n    display: flex !important;\r\n    justify-content: center !important;\r\n  }\r\n\r\n  .header-style-3 .mobile-menu .menu-info .header-search {\r\n    width: 100% !important;\r\n    margin: 0 !important;\r\n  }\r\n}\r\n\r\n  .header-style-3 .mobile-menu .menu-info .header-search__box {\r\n    width: 100% !important;\r\n    display: flex !important;\r\n  }\r\n\r\n  .header-style-3 .mobile-menu .menu-info .header-search__input {\r\n    flex: 1 1 auto !important;\r\n    width: auto !important;\r\n    padding: 10px 12px !important;\r\n    height: 44px !important;\r\n    box-sizing: border-box !important;\r\n  }\r\n\r\n  .header-style-3 .mobile-menu .menu-info .header-search__btn {\r\n    flex: 0 0 44px !important;\r\n    width: 44px !important;\r\n    height: 44px !important;\r\n  }\r\n\r\n.content-header .admin-title {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  white-space: nowrap;\r\n}\r\n.content-header .admin-title .product-title {\r\n  display: inline-block !important;\r\n  max-width: none !important;\r\n  -webkit-line-clamp: unset !important;\r\n  line-clamp: unset !important;\r\n  -webkit-box-orient: unset !important;\r\n  overflow: visible !important;\r\n  white-space: nowrap !important;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .content-header {\r\n    align-items: flex-start;\r\n  }\r\n\r\n  .content-header .admin-title,\r\n  .content-header h1,\r\n  .content-header h3,\r\n  .page-title {\r\n    display: block !important;\r\n    white-space: normal !important;\r\n    overflow-wrap: anywhere !important;\r\n    word-break: break-word !important;\r\n    max-width: 100% !important;\r\n  }\r\n\r\n  .content-header .admin-title {\r\n    flex-direction: column !important;\r\n    align-items: flex-start !important;\r\n    gap: 4px !important;\r\n  }\r\n\r\n  .content-header .admin-title .product-title {\r\n    white-space: normal !important;\r\n    overflow-wrap: anywhere !important;\r\n    word-break: break-word !important;\r\n    max-width: 100% !important;\r\n  }\r\n\r\n  .content-header .row {\r\n    flex-wrap: wrap !important;\r\n    flex-direction: column !important;\r\n  }\r\n\r\n  .content-header .row > [class*=\"col-\"] {\r\n    width: 100% !important;\r\n    max-width: 100% !important;\r\n  }\r\n}\r\n\r\n/* Админка: не давать тексту внутри .order-row выходить за границы\r\n   и показывать многоточие при превышении числа символов.\r\n   Применяется только на страницах с .content.product-show (страница товара в админке). */\r\n.content.product-show .order-row .order-value {\r\n  display: inline-block;\r\n  max-width: min(100%, 100ch); /* ~ограничение по символам (настройте 80 по желанию) */\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap; /* однострочное усечение с многоточием */\r\n  vertical-align: top;\r\n  word-break: break-word;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n/* Если хотите усечение по N строк — используйте класс .order-value--multiline\r\n   и замените в шаблоне при необходимости. Оставлено как опция. */\r\n.content.product-show .order-row .order-value--multiline {\r\n  display: -webkit-box;\r\n  line-clamp: 3; /* стандартное свойство для совместимости */\r\n  -webkit-line-clamp: 3; /* число видимых строк */\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  max-width: 100%;\r\n}\r\n\r\n/* Order card exact styles (pixel-reference) */\r\n.order-card {\r\n  background: #ffffff;\r\n  border-radius: 12px;\r\n  padding: 28px;\r\n  box-shadow: 0 4px 16px rgba(0,0,0,0.06);\r\n}\r\n\r\n\r\n.order-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }\r\n.order-left { display:flex; align-items:center; gap:12px; }\r\n.order-left, .order-left i { flex: 0 0 auto; }\r\n.order-left { width: 500px; }\r\n.order-icon.square { width:48px; height:48px; display:flex; align-items:center; justify-content:center; border-radius:8px; background:#eef6ff; color:#2563eb; }\r\n.order-title { margin:0; font-size:18px; font-weight:700; }\r\n.order-sub { color:#6b7280; margin-top:4px; }\r\n\r\n/* Ensure badges inside admin order/product cards are visible (dark bg, white text) */\r\n.order-card .badge {\r\n  background: #111827 !important;\r\n  color: #ffffff !important;\r\n  display: inline-block;\r\n  padding: 4px 8px;\r\n  border-radius: 6px;\r\n  font-size: 13px;\r\n  text-transform: none;\r\n}\r\n\r\n.order-row { display:flex; align-items:center; padding:16px 0; border-bottom:1px solid #eeeeee; }\r\n.order-row .order-left { display:flex; align-items:center; gap:10px; }\r\n.order-label { color:#6b7280; font-size:14px; white-space:nowrap; }\r\n.order-value { color:#111827; font-weight:500; flex:1; text-align:left; }\r\n.order-total { color:#000000; font-weight:600; font-size:18px; }\r\n\r\n.order-products { background:#fff7ed; border:1px solid #fcd9b6; padding:12px 16px; border-radius:10px; }\r\n.order-product-item { margin-bottom:8px; }\r\n.order-product-item:last-child { margin-bottom:0; }\r\n.order-product-list { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 12px; }\r\n.order-product-item { display: block; }\r\n.order-product-img { max-width:220px; border-radius:8px; display:block; }\r\n.product-link { color:#0b66cc; text-decoration:underline; }\r\n\r\n/* Buttons inside order card */\r\n.order-card .btn-back { background: transparent; border:1px solid #e6e6e6; padding:8px 12px; border-radius:8px; color:#111827; }\r\n.order-card .btn-delete { background: transparent; border:1px solid var(--thm-danger); padding:8px 12px; border-radius:8px; color:var(--thm-danger); }\r\n\r\n/* Ensure action buttons in order header stay at top-right\r\n   and `btn-back` is left of `btn-delete` regardless of DOM spacing utilities */\r\n.order-header .actions {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 8px; /* replaces ms-2 spacing for consistent layout */\r\n}\r\n.order-header .actions .btn-back { order: 1; }\r\n.order-header .actions .btn-delete { order: 2; }\r\n\r\n/* Ensure both action buttons have identical shape and size.\r\n   We set a shared fixed height and minimum width and apply\r\n   the same box-model/typography so they render exactly alike.\r\n   `!important` is used per request to override utility classes. */\r\n.order-header .actions .btn {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  box-sizing: border-box !important;\r\n  padding: 8px 12px !important;\r\n  height: 40px !important;\r\n  min-width: 140px !important;\r\n  font-size: 13px !important;\r\n  line-height: 1 !important;\r\n  white-space: nowrap !important;\r\n}\r\n.order-header .actions .btn-back {\r\n  width: auto !important; /* width stays auto but min-width equalizes size */\r\n}\r\n.order-header .actions .btn-delete { width: auto !important; }\r\n\r\n\r\n/* Ensure legacy utility classes do not break admin headers */\r\n.content-header .m-0 { margin: 0 !important; }\r\n.content-header h1[style] { /* remove inline styles precedence */\r\n  all: initial; /* reset inline styles */\r\n  font-size: 1.25rem;\r\n  font-weight: 600;\r\n  color: #111827;\r\n  line-height: 1.2;\r\n}\r\n.actions-block,\r\n.card-actions {\r\n  display: flex;\r\n  gap: var(--sp-sm);\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  flex-wrap: wrap;\r\n  margin-bottom: var(--sp-md);\r\n}\r\n.card {\r\n  margin-bottom: var(--sp-md);\r\n  border-radius: var(--ui-radius);\r\n}\r\n.card-header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: var(--sp-sm);\r\n  padding: calc(var(--sp-sm)) calc(var(--sp-md));\r\n}\r\n.card-body {\r\n  padding: calc(var(--sp-md));\r\n}\r\n.form-group,\r\n.form-row,\r\n.form-grid {\r\n  margin-bottom: var(--sp-md);\r\n}\r\n.form-control,\r\n.base-ui-input-row__input__-AGe,\r\ninput[type=\"text\"],\r\ninput[type=\"email\"],\r\ntextarea,\r\nselect {\r\n  padding: 10px 12px;\r\n  border-radius: 6px;\r\n  min-height: 40px;\r\n  box-sizing: border-box;\r\n}\r\n.btn,\r\n.btn--primary,\r\n.btn--primary.style2,\r\n.btn-home {\r\n  padding: 8px 14px;\r\n  min-height: 38px;\r\n  border-radius: 8px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n}\r\n.card-header .btn + .btn,\r\n.actions-block .btn + .btn {\r\n  margin-left: 0;\r\n}\r\n.actions-left { justify-content: flex-start; }\r\n.actions-right { justify-content: flex-end; }\r\n.table, table.table {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n  margin-bottom: var(--sp-md);\r\n}\r\n.table th, .table td {\r\n  padding: 10px 12px;\r\n  vertical-align: middle;\r\n}\r\n.table thead th { font-weight: 600; }\r\n\r\n/* Make the entire thead row gray in all tables (including action/header above Delete button) */\r\ntable thead tr,\r\n.table thead tr {\r\n  background-color: #f3f4f6; /* light gray */\r\n}\r\ntable thead tr th,\r\n.table thead tr th,\r\ntable thead tr td,\r\n.table thead tr td {\r\n  color: #374151; /* dark gray text */\r\n  border-bottom: 1px solid #e6e9ef;\r\n}\r\n/* ensure buttons or controls inside thead keep readable contrast */\r\ntable thead tr th .btn,\r\ntable thead tr th .btn-group,\r\n.table thead tr th .btn,\r\n.table thead tr th .btn-group {\r\n  color: #374151;\r\n}\r\n.align-center { display: flex; align-items: center; gap: var(--sp-xs); }\r\n.form-label, label { margin-bottom: 6px; display: block; font-weight: 600; font-size: 13px; color: #374151; }\r\n\r\n/* Admin form styling for product create/edit */\r\n.content .form-group { margin-bottom: 16px; }\r\n.form-control { background:#fff; border:1px solid #e6e6e6; padding:10px 12px; border-radius:8px; box-shadow:none; }\r\n.form-control:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.06); }\r\n\r\n/* File inputs: keep existing look but make labels consistent */\r\n.custom-file { display:flex; gap:8px; align-items:center; }\r\n.custom-file .custom-file-label { background:#f7f7f8; border:1px dashed #e2e8f0; padding:8px 10px; border-radius:6px; }\r\n\r\n/* Uploaded photos gallery */\r\n.uploaded-photos__list { display:flex; gap:12px; flex-wrap:wrap; align-items:flex-start; }\r\n.uploaded-photo { width:120px; border-radius:8px; overflow:hidden; background:#fff; border:1px solid #eee; text-align:center; }\r\n.uploaded-photo img { width:100%; height:90px; -o-object-fit:cover; object-fit:cover; display:block; }\r\n.uploaded-photo__meta { padding:6px 8px; font-size:12px; color:#6b7280; border-top:1px solid #f3f4f6; }\r\n\r\n/* Responsive tweaks */\r\n@media (max-width: 576px) {\r\n  .uploaded-photo { width: 48%; }\r\n}\r\n\r\n/* File input status indicators inside .input-group-text */\r\n.input-group-text { display: inline-flex; align-items: center; justify-content: center; }\r\n.status-dot { width: 18px; height: 18px; border-radius: 50%; display: inline-block; }\r\n.status-none { background: #ef4444; /* red */ box-shadow: 0 1px 0 rgba(0,0,0,0.06) inset; }\r\n.status-selected { background: #10b981; /* green */ box-shadow: 0 1px 0 rgba(0,0,0,0.06) inset; }\r\n.status-spinner { width: 18px; height: 18px; border-radius: 50%; border: 3px solid #f59e0b; border-top-color: transparent; box-sizing: border-box; animation: status-spin 0.9s linear infinite; }\r\n@keyframes status-spin { to { transform: rotate(360deg); } }\r\n\r\n/* SVG status icons sizing */\r\n.status-icon svg { width: 18px; height: 18px; display: block; }\r\n.status-icon.status-none svg { display: block; }\r\n.status-icon.status-selected svg { display: block; }\r\n.status-icon.status-uploading svg.spin { width: 18px; height: 18px; }\r\n.status-icon .spin { animation: status-spin 0.9s linear infinite; transform-origin: 50% 50%; }\r\n\r\n.cart-toast__close {\r\n  position: absolute;\r\n  top: 8px;\r\n  right: 8px;\r\n  width: 20px;\r\n  height: 20px;\r\n  padding: 0;\r\n  margin: 0;\r\n  background: none;\r\n  border: none;\r\n}\r\n\r\n/* Universal notification (success / error) */\r\n.universal-notification { position: fixed; top: 18px; right: 18px; left: auto; z-index: 2147483647; pointer-events: none; width: 360px; max-width: calc(100% - 40px); display: flex; flex-direction: column; gap: 12px; }\r\n\r\n/* start hidden state, will become visible when .active is present on the wrap (matches cart-toast behavior) */\r\n.universal-notification__wrap { pointer-events: auto; transition: transform 0.28s ease, opacity 0.28s ease; transform: translateY(-12px) translateX(12px); opacity: 0; }\r\n.universal-notification__wrap.active { transform: translateY(0) translateX(0); opacity: 1; pointer-events: auto; }\r\n.universal-notification__inner { display: flex; flex-direction: column; gap: 12px; align-items: stretch; background: #fff; border-radius: 10px; padding: 14px; box-shadow: 0 10px 30px rgb(0 0 0 / 12%); border-left: 6px solid var(--thm-success); position: relative; padding-bottom: 14px; }\r\n\r\n.universal-notification__top { display: flex; gap: 12px; align-items: flex-start; }\r\n.universal-notification--error .universal-notification__inner { border-left-color: var(--thm-danger); background: #fff6f6; }\r\n.universal-notification__left img { width: 72px; height: 72px; -o-object-fit: cover; object-fit: cover; border-radius: 8px; display: block; margin-bottom: 20px; }\r\n.universal-notification__body { flex: 1; display: flex; flex-direction: column; gap: 6px; }\r\n.universal-notification__title { margin: 0; font-size: 15px; font-weight: 600; color: #222; }\r\n.universal-notification__message { margin: 0; font-size: 13px; color: #666; }\r\n.universal-notification__btn { display: inline-block; background: var(--thm-success); color: #fff; text-decoration: none; padding: 8px 12px; border-radius: 6px; font-weight: 600; font-size: 13px; width: 100%; text-align: center; box-sizing: border-box; }\r\n.universal-notification--error .universal-notification__title { color: #c0392b; }\r\n.universal-notification--error .universal-notification__message { color: #8e2a2a; }\r\n.universal-notification--error .universal-notification__btn { background: #fff; color: var(--thm-danger); border: 1px solid var(--thm-danger); }\r\n\r\n/* Universal-notification primary button: start white, animate fill to #2ecc71 via ::before */\r\n.universal-notification .universal-notification__btn.btn--primary,\r\n.universal-notification__btn.btn--primary {\r\n  background: #fff !important;\r\n  color: var(--thm-success) !important;\r\n  border: 1px solid var(--thm-success) !important;\r\n  position: relative !important;\r\n  overflow: hidden !important;\r\n  z-index: 1 !important;\r\n  transition: color 0.18s ease, border-color 0.18s ease;\r\n}\r\n\r\n.universal-notification .universal-notification__btn.btn--primary::before,\r\n.universal-notification__btn.btn--primary::before {\r\n  content: \"\";\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  right: 0;\r\n  bottom: 0;\r\n  background: var(--thm-success) !important;\r\n  z-index: -1 !important;\r\n  transform: scale(0, 1);\r\n  transform-origin: right center;\r\n  transition: transform 0.4s ease;\r\n}\r\n\r\n.universal-notification .universal-notification__btn.btn--primary:hover,\r\n.universal-notification__btn.btn--primary:hover {\r\n  color: #fff !important;\r\n  border-color: var(--thm-success) !important;\r\n}\r\n\r\n.universal-notification .universal-notification__btn.btn--primary:hover::before,\r\n.universal-notification__btn.btn--primary:hover::before {\r\n  transform: scale(1, 1) !important;\r\n}\r\n\r\n/* Error variant: same styles but using red (#e74c3c) */\r\n.universal-notification--error .universal-notification__btn.btn--primary,\r\n.universal-notification--error .universal-notification__btn.btn--primary:focus {\r\n  background: #fff !important;\r\n  color: var(--thm-danger) !important;\r\n  border: 1px solid var(--thm-danger) !important;\r\n}\r\n\r\n.universal-notification--error .universal-notification__btn.btn--primary::before {\r\n  background: var(--thm-danger) !important;\r\n}\r\n\r\n.universal-notification--error .universal-notification__btn.btn--primary:hover,\r\n.universal-notification--error .universal-notification__btn.btn--primary:focus:hover {\r\n  color: #fff !important;\r\n  border-color: var(--thm-danger) !important;\r\n}\r\n\r\n.universal-notification--error .universal-notification__btn.btn--primary:hover::before {\r\n  transform: scale(1, 1) !important;\r\n}\r\n\r\n.universal-notification .universal-notification__btn.btn--primary:hover::after,\r\n.universal-notification__btn.btn--primary:hover::after {\r\n  /* subtle outline on hover */\r\n  box-shadow: none !important;\r\n}\r\n\r\n/* Ensure no side shadow/outlines appear for notification button */\r\n.universal-notification .universal-notification__btn.btn--primary,\r\n.universal-notification__btn.btn--primary,\r\n.universal-notification .universal-notification__btn.btn--primary::before,\r\n.universal-notification__btn.btn--primary::before,\r\n.universal-notification .universal-notification__btn.btn--primary:hover::before,\r\n.universal-notification__btn.btn--primary:hover::before {\r\n  box-shadow: none !important;\r\n}\r\n\r\n/* Позиционирование кнопки закрытия в правом верхнем углу уведомления */\r\n.universal-notification__close {\r\n  position: absolute;\r\n  top: 8px;\r\n  right: 8px;\r\n  width: 20px;\r\n  height: 20px;\r\n  padding: 0;\r\n  margin: 0;\r\n  background: none;\r\n  border: none;\r\n  font-size: 18px;\r\n  line-height: 1;\r\n  color: #999;\r\n  cursor: pointer;\r\n}\r\n.universal-notification__close:hover { color: #333; }\r\n\r\n/* Primary button: uses theme accent */\r\n.btn--primary {\r\n  background: var(--thm-accent);\r\n  color: var(--thm-white);\r\n  border: none;\r\n  padding: 8px 16px;\r\n  border-radius: 6px;\r\n  cursor: pointer;\r\n  transition: background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  text-decoration: none;\r\n}\r\n\r\n.btn--primary:hover,\r\n.btn--primary:focus {\r\n  background: var(--thm-white);\r\n  color: var(--thm-accent);\r\n  box-shadow: 0 6px 18px rgb(0 0 0 / 8%);\r\n  outline: none;\r\n}\r\n\r\n/* Error toast modifications */\r\n\r\n/* Styles moved from resources/js/Pages/Main/Show.vue (quick-buy modal and related) */\r\n.show-inline-1{display:block;}\r\n.show-inline-2{display:block;}\r\n.show-inline-3{background:#fff8e6;border:1px solid #f5d6b8;padding:12px;margin-bottom:14px;border-radius:6px;font-size:13px;color:#333;}\r\n.show-inline-4{margin-top:8px;}\r\n.show-inline-5{margin-bottom:6px;}\r\n.show-inline-6{color:#b85c00}\r\n.show-inline-7{opacity:1;visibility:visible;}\r\n.first-img.show-inline-7 {\r\n  display: block !important;\r\n  width: 100% !important;\r\n  aspect-ratio: 3 / 4 !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n}\r\n.qb-backdrop{position:fixed;inset:0;background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;z-index:9999}\r\n.qb-modal{background:#fff;padding:20px;border-radius:8px;max-width:420px;width:100%;box-shadow:0 6px 24px rgba(0,0,0,0.2);position:relative}\r\n.qb-modal h3{margin-top:4px;margin-bottom:12px}\r\n.qb-close{position:absolute;right:10px;top:8px;border:0;background:transparent;font-size:20px;line-height:1;cursor:pointer}\r\n/* Strong override to ensure close button is black and properly positioned */\r\n.qb-modal .qb-close,\r\n.qb-backdrop .qb-modal .qb-close {\r\n  color: #000 !important;\r\n  background: transparent !important;\r\n  border: none !important;\r\n  width: 28px !important;\r\n  height: 28px !important;\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  font-size: 18px !important;\r\n  font-weight: 700 !important;\r\n  position: absolute !important;\r\n  top: 8px !important;\r\n  right: 8px !important;\r\n  z-index: 10001 !important;\r\n}\r\n.qb-row{margin-bottom:12px}\r\n.qb-row label{display:block;font-weight:600;margin-bottom:6px}\r\n.qb-row input{width:100%;padding:8px;border:1px solid #ddd;border-radius:4px}\r\n.qb-error{color:#b00020;font-size:13px;margin-top:6px}\r\n.qb-actions{text-align:right;margin-top:8px}\r\n.qb-success{background:#e6ffed;border:1px solid #b7f0c7;padding:10px;border-radius:6px;margin-bottom:10px;color:#064e21}\r\n.qb-ok{margin-left:8px;background:#0b6b2b;color:#fff;border:0;padding:6px 10px;border-radius:4px;cursor:pointer}\r\n.btn--link{background:transparent;border:0;color:#0b66cc;cursor:pointer;padding:0;margin-top:8px}\r\n.base-ui-input-row__input__-AGe{margin-bottom:0 !important}\r\n\r\n/* Custom div-based dropdown styles (Пол) */\r\n.custom-dropdown { position: relative; width: 100%; }\r\n.custom-dropdown__control { display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; transition: box-shadow 0.22s ease, transform 0.18s ease; }\r\n.custom-dropdown__control:focus { outline: none; box-shadow: 0 6px 18px rgba(0,0,0,0.08); }\r\n.custom-dropdown__value { flex: 1 1 auto; color: #222; }\r\n.custom-dropdown__arrow { transition: transform 0.22s ease; display: inline-block; margin-left: 8px; transform-origin: 50% 50%; }\r\n.custom-dropdown__arrow.open { transform: rotate(180deg); }\r\n\r\n.custom-dropdown__menu { position: absolute; left: 0; right: 0; margin-top: 8px; background: #fff; border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.12); overflow: hidden; z-index: 1200; }\r\n.custom-dropdown__option { padding: 10px 12px; cursor: pointer; transition: background 0.14s ease; font-size: 14px; color: #222; }\r\n.custom-dropdown__option:hover { background: #f5f5f5; }\r\n.custom-dropdown__option.selected { font-weight: 600; background: #fbf7ef; }\r\n.custom-dropdown__option.highlighted { background: #f0f0f0; }\r\n\r\n/* Fade + slideY animation for menu */\r\n.custom-dropdown-fade-enter-active, .custom-dropdown-fade-leave-active { transition: opacity 0.22s ease, transform 0.22s ease; }\r\n.custom-dropdown-fade-enter-from, .custom-dropdown-fade-leave-to { opacity: 0; transform: translateY(-6px); }\r\n.custom-dropdown-fade-enter-to, .custom-dropdown-fade-leave-from { opacity: 1; transform: translateY(0); }\r\n\r\n/* Ensure custom control visually matches existing inputs by reusing input class where possible */\r\n.custom-dropdown__control.base-ui-input-row__input__-AGe {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 0 !important;\r\n}\r\n\r\n/* Inline-style conversions moved from Profile/Index.vue */\r\n.index-inline-1{color: #666; margin-bottom: 24px;}\r\n.index-inline-2{width: auto;}\r\n.index-inline-3{width: auto;}\r\n.index-inline-4{width: auto;}\r\n.index-inline-5{width: auto;}\r\n.index-inline-6{width: auto;}\r\n.index-inline-7{width: auto;}\r\n.index-inline-8{grid-column: 1 / -1;}\r\n.index-inline-9{width: auto;}\r\n.index-inline-10{margin-top:18px;}\r\n.index-inline-11{color: #666; margin-bottom: 24px;}\r\n.index-inline-12{text-align: center; padding: 20px;}\r\n.index-inline-13{color: red; padding: 20px;}\r\n.index-inline-14{padding: 20px; color: #999;}\r\n.index-inline-15{color: #666; margin-bottom: 24px;}\r\n.index-inline-16{margin:22px 0; border-color:#eee;}\r\n.index-inline-17{margin:0 0 12px 0; font-size:16px;}\r\n.index-inline-18{grid-column: 1 / -1;}\r\n.index-inline-19{display:block}\r\n.index-inline-20{grid-column: 1 / -1;}\r\n.index-inline-21{display:block}\r\n.index-inline-22{grid-column: 1 / -1;}\r\n.index-inline-23{display:block}\r\n.index-inline-24{margin-top:18px;}\r\n.index-inline-25{display:flex; justify-content:flex-start; gap:12px; align-items:center;}\r\n.index-inline-26{margin-top:8px;}\r\n.index-inline-27{margin:22px 0; border-color:#eee;}\r\n.index-inline-28{margin:0 0 12px 0; font-size:16px;}\r\n.index-inline-29{color: #666; margin-bottom: 12px;}\r\n.index-inline-30{grid-column: 1 / -1;}\r\n.index-inline-31{display:block}\r\n.index-inline-32{grid-column: 1 / -1;}\r\n.index-inline-33{display:block}\r\n.index-inline-34{margin-top:18px;}\r\n.index-inline-35{display:flex; justify-content:flex-start; gap:12px; align-items:center;}\r\n.index-inline-36{margin-top:8px;}\r\n.index-inline-37{color:#777; font-size:13px; margin-top:8px;}\r\n\r\n/* Inline-style conversions moved from resources/js/Pages/Cart/Index.vue */\r\n.index-inline-1{display:block;}\r\n.index-inline-2{margin-bottom:12px;}\r\n.index-inline-3{margin-bottom:12px;}\r\n.index-inline-4{margin-bottom:12px;}\r\n.index-inline-5{margin-bottom:12px;}\r\n.base-ui-input-row__1jwn.base-ui-input-row_grey__jlm5.index-inline-5 {\r\n  margin-bottom: 0 !important;\r\n}\r\n.index-inline-6{color:#c0392b; margin-top:6px}\r\n.index-inline-7{color:#c0392b; margin-top:8px}\r\n.index-inline-8{margin:12px 0 0 0;}\r\n.index-inline-9{margin:10px 0; color:#c0392b}\r\n.index-inline-10{margin-bottom:12px}\r\n.index-inline-11{margin-top:12px; text-align:left;}\r\n\r\n/* Ensure comment textarea inside .index-inline-4 stretches to full width */\r\n.index-inline-4 .coupon-input.index-inline-5{width:100%; display:block; box-sizing:border-box;}\r\n\r\n/* Прижать боковое меню страницы аккаунта максимально вправо внутри .d-flex */\r\n.d-flex.align-items-start > .nav.my-account-page__menu,\r\n.d-flex.align-items-start > .my-account-page__menu {\r\n  margin-left: auto !important;\r\n  align-self: flex-start !important;\r\n}\r\n\r\n.cart-toast--error .cart-toast__inner { border-left-color: var(--thm-danger); background: #fff6f6; }\r\n.cart-toast--error .cart-toast__title { color: #c0392b; }\r\n.cart-toast--error .cart-toast__subtitle { color: #8e2a2a; }\r\n.cart-toast--error .cart-toast__btn {\r\n  background: #fff;\r\n  color: var(--thm-danger);\r\n  border: 1px solid var(--thm-danger);\r\n}\r\n\r\n/* Ensure page content is not hidden under the header */\r\n.page-body {\r\n  transition: padding-top 0.12s ease;\r\n}\r\n\r\n/* Fix: make paragraph with .mt-3 used for password hint have 16px bottom margin */\r\np.mt-3 { margin-bottom: 16px !important; }\r\n\r\n/* Broadcast show: larger preview images (requested: 64px -> 4x = 256px) */\r\n.broadcast-show .order-product-img {\r\n  width: 256px !important;\r\n  height: 256px !important;\r\n  max-width: none !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n  border-radius: 8px !important;\r\n}\r\n\r\n/* Product show: larger preview images to match broadcasts (256×256) */\r\n.product-show .order-product-img {\r\n  width: 192px !important;\r\n  height: 192px !important;\r\n  max-width: none !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n  border-radius: 8px !important;\r\n}\r\n\r\n/* Disabled state styling for newsletter subscribe button */\r\n.subscrib-btn.disabled,\r\n.subscrib-btn[disabled] {\r\n  opacity: 0.6 !important;\r\n  pointer-events: none !important;\r\n  cursor: not-allowed !important;\r\n}\r\n\r\n/* Make newsletter checkbox smaller and better aligned inside .newsLetter-one */\r\n.newsLetter-one input[type=\"checkbox\"] {\r\n  width: 16px !important;\r\n  height: 16px !important;\r\n  margin: 0 6px 0 0 !important;\r\n  vertical-align: middle !important;\r\n  transform: scale(0.95);\r\n}\r\n\r\n/* Remove top margin for small delete buttons inside admin content (admin main page) */\r\n.content .btn-sm.delete { margin-top: 0 !important; }\r\n\r\n.newsLetter-one label[for=\"newsletterAgree\"] {\r\n  vertical-align: middle;\r\n  line-height: 1.2;\r\n  margin-bottom: 0 !important;\r\n}\r\n\r\n/* Layout: place email input and subscribe button side-by-side */\r\n.newsLetter-one__subscribe-box {\r\n  display: flex;\r\n  gap: 8px;\r\n  align-items: center;\r\n}\r\n\r\n.newsLetter-one__subscribe-box input[type=\"email\"] {\r\n  flex: 1 1 auto;\r\n  min-width: 0; /* allow input to shrink properly inside flex */\r\n  border-radius: 0 !important; /* убрать скругления у поля email */\r\n}\r\n\r\n.newsLetter-one__subscribe-box .subscrib-btn {\r\n  flex: 0 0 auto;\r\n  width: auto; /* override generic button {width:100%} so subscribe button doesn't stretch */\r\n}\r\n\r\n@media (max-width: 575px) {\r\n  .newsLetter-one__subscribe-box {\r\n    flex-direction: column;\r\n    align-items: stretch;\r\n  }\r\n\r\n  .newsLetter-one__subscribe-box .subscrib-btn {\r\n    width: 100%;\r\n  }\r\n}\r\n\r\n/* Increase top margin for the newsletter form-group to 16px (override bootstrap mt-2) */\r\n.newsLetter-one .form-group.d-flex.mt-2 {\r\n  margin-top: 16px !important;\r\n}\r\n\r\n/* Override older absolute-layout styles for the style-two variant so\r\n   input and button sit side-by-side without overlap. */\r\n.newsLetter-one.style-two .newsLetter-one__subscribe-box {\r\n  display: flex !important;\r\n  gap: 8px;\r\n  align-items: center;\r\n}\r\n\r\n.newsLetter-one.style-two .newsLetter-one__subscribe-box input[type=\"email\"] {\r\n  position: relative !important;\r\n  flex: 1 1 auto !important;\r\n  width: auto !important;\r\n  padding-right: 12px !important;\r\n  min-width: 0; /* allow flex shrinking */\r\n  border-radius: 0 !important; /* убрать скругления у поля email */\r\n}\r\n\r\n.newsLetter-one.style-two .newsLetter-one__subscribe-box .subscrib-btn {\r\n  position: static !important;\r\n  margin-left: 0 !important;\r\n  flex: 0 0 auto;\r\n  width: auto; /* ensure style-two button keeps natural width */\r\n}\r\n\r\n/* Ensure newsletter envelope icon is always 60x60 */\r\n.newsLetter-one .thumb .envelope-60 {\r\n  width: 60px !important;\r\n  height: 60px !important;\r\n  max-width: 60px !important;\r\n  max-height: 60px !important;\r\n  -o-object-fit: contain !important;\r\n     object-fit: contain !important;\r\n  display: inline-block !important;\r\n}\r\n\r\n.auth-wrapper {\r\n  min-height: 100vh;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background: #0f172a;\r\n  font-family: Inter, system-ui, sans-serif;\r\n}\r\n\r\n.auth-card {\r\n  width: 100%;\r\n  max-width: 380px;\r\n  background: #fff;\r\n  border-radius: 16px;\r\n  padding: 32px;\r\n  box-shadow: 0 20px 40px rgb(0 0 0 / 25%);\r\n}\r\n\r\n.title {\r\n  margin: 0;\r\n  font-size: 24px;\r\n  font-weight: 600;\r\n  text-align: center;\r\n}\r\n\r\n.subtitle {\r\n  margin: 6px 0 24px;\r\n  font-size: 14px;\r\n  color: #6b7280;\r\n  text-align: center;\r\n}\r\n\r\n.field {\r\n  margin-bottom: 18px;\r\n}\r\n\r\nlabel {\r\n  display: block;\r\n  font-size: 13px;\r\n  margin-bottom: 6px;\r\n  color: #374151;\r\n}\r\n\r\ninput {\r\n  width: 100%;\r\n  padding: 10px 12px;\r\n  border-radius: 10px;\r\n  border: 1px solid #e5e7eb;\r\n  font-size: 14px;\r\n  transition: border 0.2s, box-shadow 0.2s;\r\n}\r\n\r\n\r\n.error {\r\n  display: block;\r\n  margin-top: 6px;\r\n  font-size: 12px;\r\n  color: #dc2626;\r\n}\r\n\r\nbutton {\r\n  width: 100%;\r\n  margin-top: 10px;\r\n  padding: 12px;\r\n  border-radius: 12px;\r\n  border: none;\r\n  background: #2563eb;\r\n  color: #fff;\r\n  font-size: 15px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: background 0.2s, transform 0.1s;\r\n}\r\n\r\n/* ==========================\r\n   Admin panel visual overhaul\r\n   Scoped to admin layout elements (content-wrapper, main-sidebar)\r\n   ========================== */\r\n\r\n/* Page background and central container rhythm */\r\n.content-wrapper, .content {\r\n  background: #f6f8fb;\r\n}\r\n.content .container, .content {\r\n  max-width: 1160px;\r\n  margin: 0 auto;\r\n  padding: 28px 20px;\r\n}\r\n\r\n/* Sidebar visual refresh */\r\n.main-sidebar {\r\n  background: linear-gradient(180deg, #0b1720 0%, #0f2430 100%);\r\n  color: #ffffff;\r\n  display: block;\r\n}\r\n.main-sidebar .brand-link {\r\n  padding: 18px 20px;\r\n}\r\n.main-sidebar .nav-sidebar .nav-link {\r\n  color: rgba(255,255,255,0.92);\r\n  padding: 10px 16px;\r\n  margin: 6px 8px;\r\n  border-radius: 8px;\r\n}\r\n.main-sidebar .nav-sidebar .nav-link:hover {\r\n  background: rgba(255,255,255,0.04);\r\n  color: #fff;\r\n}\r\n.main-sidebar .nav-sidebar .nav-link.active {\r\n  background: rgba(255,255,255,0.06);\r\n  box-shadow: inset 3px 0 0 rgba(255,255,255,0.06);\r\n}\r\n\r\n/* Card visual: white panels, soft shadow, rounded */\r\n.card {\r\n  background: #ffffff;\r\n  border: none;\r\n  border-radius: 12px;\r\n  box-shadow: 0 8px 28px rgba(16,24,40,0.06);\r\n  overflow: hidden;\r\n}\r\n.card + .card { margin-top: 18px; }\r\n.card-header {\r\n  padding: 18px 20px;\r\n  border-bottom: 1px solid #f1f5f9;\r\n  background: transparent;\r\n}\r\n.card-body {\r\n  padding: 18px 20px;\r\n}\r\n\r\n/* Section header layout: icon + title + hint on left, action on right */\r\n.card-header .section-left {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n}\r\n.section-icon {\r\n  width: 44px;\r\n  height: 44px;\r\n  border-radius: 10px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  font-size: 18px;\r\n  color: #fff;\r\n}\r\n.section-icon.blue { background: #e8f0ff; color: #2563eb; }\r\n.section-icon.green { background: #e9fbf0; color: #059669; }\r\n.section-icon.yellow { background: #fff7ed; color: #d97706; }\r\n.card-header .section-title { font-size: 18px; font-weight: 700; margin: 0; color: #0f1724; }\r\n.card-header .section-sub { font-size: 13px; color: #6b7280; margin-top: 4px; }\r\n\r\n.card-header .section-actions { display: flex; gap: 10px; align-items: center; }\r\n.btn--add {\r\n  background: #2563eb;\r\n  color: #fff;\r\n  border: none;\r\n  padding: 8px 14px;\r\n  border-radius: 8px;\r\n  font-weight: 600;\r\n  font-size: 14px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n.btn--add:hover { background: #1e4fb3; }\r\n\r\n/* Global: ensure primary \"add\" buttons stick to the right in admin UI.\r\n   Works when parent is flex (preferred) and degrades gracefully. */\r\n.btn--add {\r\n  margin-left: auto;\r\n}\r\n\r\n/* Fallback: if parent is not flex, allow explicit utility to force right float */\r\n.btn--add.pull-right {\r\n  float: right;\r\n}\r\n\r\n/* ===== Admin buttons: мягкое затемнение при наведении ===== */\r\n/* Применяется только в админской области: карточки, контент и модалки */\r\n.content button,\r\n.content .btn,\r\n.content a.btn,\r\n.card button,\r\n.card .btn,\r\n.admin-modal button,\r\n.admin-modal .btn,\r\n.admin-modal__btn,\r\n.main-sidebar .nav-link {\r\n  transition: filter 0.12s ease, transform 0.06s ease, background-color 0.12s ease;\r\n}\r\n\r\n.content button:hover,\r\n.content .btn:hover,\r\n.content a.btn:hover,\r\n.card button:hover,\r\n.card .btn:hover,\r\n.admin-modal button:hover,\r\n.admin-modal .btn:hover,\r\n.admin-modal__btn:hover,\r\n.main-sidebar .nav-link:hover {\r\n  filter: brightness(0.92);\r\n}\r\n\r\n/* Акцент на клавиатурном фокусе для доступности */\r\n.content button:focus,\r\n.content .btn:focus,\r\n.admin-modal__btn:focus {\r\n  outline: 2px solid rgba(37,99,235,0.18);\r\n  outline-offset: 2px;\r\n}\r\n\r\n/* Table adjustments for airy rows and right-aligned action column */\r\n.table th, .table td { padding: 14px 16px; }\r\n.table thead th { background: transparent; color: #6b7280; font-weight: 700; border-bottom: 1px solid #eef2f7; }\r\n\r\n/* Force thead cells to use the unified gray row (override earlier transparent rules) */\r\n.content .table thead tr,\r\n.content table thead tr,\r\n.table thead tr {\r\n  background-color: #f3f4f6 !important;\r\n}\r\n.content .table thead th,\r\n.content table thead th,\r\n.table thead th {\r\n  background-color: #f3f4f6 !important;\r\n  color: #374151 !important;\r\n  border-bottom: 1px solid #e6e9ef !important;\r\n}\r\n.content .table thead th .btn,\r\n.content .table thead th .btn-group,\r\n.table thead th .btn,\r\n.table thead th .btn-group {\r\n  color: #374151 !important;\r\n}\r\n.table tbody tr { transition: background 0.12s ease; }\r\n.table tbody tr:hover { background: #fbfdff; }\r\n.table tbody tr + tr { border-top: 1px solid #f1f5f9; }\r\n.table .actions-td { white-space: nowrap; width: 1%; text-align: right; }\r\n\r\n/* Small action buttons inside tables */\r\n.btn-sm {\r\n  padding: 6px 10px;\r\n  font-size: 13px;\r\n  border-radius: 8px;\r\n  border: 1px solid transparent;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n.btn-sm.edit {\r\n  background: #ffffff;\r\n  color: #374151;\r\n  border-color: #e6e9ef;\r\n}\r\n.btn-sm.edit:hover { background: #f5f7fb; }\r\n.btn-sm.delete {\r\n  background: #fff;\r\n  color: #dc2626;\r\n  border-color: #fdecea;\r\n}\r\n.btn-sm.delete:hover { background: #fff6f6; }\r\n\r\n/* Keep action buttons grouped and aligned */\r\n.table .actions-group { display: inline-flex; gap: 8px; align-items: center; }\r\n\r\n/* Global rhythm: ensure consistent vertical spacing between blocks */\r\n.content .card { margin-bottom: 20px; }\r\n.content .card + .content { margin-top: 20px; }\r\n\r\n/* Mobile responsive table: horizontal scroll */\r\n@media (max-width: 768px) {\r\n  .table {\r\n    display: block;\r\n    overflow-x: auto;\r\n    -webkit-overflow-scrolling: touch;\r\n    white-space: nowrap;\r\n  }\r\n  \r\n  .table table,\r\n  .table thead,\r\n  .table tbody,\r\n  .table th,\r\n  .table td,\r\n  .table tr {\r\n    display: revert;\r\n  }\r\n  \r\n  .table th, .table td {\r\n    padding: 12px 14px;\r\n    font-size: 13px;\r\n    white-space: nowrap;\r\n  }\r\n\r\n  /* Order card mobile responsiveness */\r\n  .order-card {\r\n    padding: 16px;\r\n  }\r\n\r\n  .order-header {\r\n    flex-direction: column;\r\n    align-items: flex-start;\r\n    gap: 12px;\r\n    margin-bottom: 16px;\r\n  }\r\n\r\n  .order-left {\r\n    width: auto !important;\r\n    flex: 0 0 auto;\r\n  }\r\n\r\n  .order-header .actions {\r\n    width: 100%;\r\n    justify-content: flex-start;\r\n    gap: 8px;\r\n    flex-wrap: wrap;\r\n  }\r\n\r\n  .order-header .actions .btn {\r\n    flex: 1;\r\n    min-width: 120px;\r\n  }\r\n\r\n  .order-row {\r\n    flex-direction: column;\r\n    align-items: flex-start;\r\n    padding: 12px 0;\r\n  }\r\n\r\n  .order-row .order-left {\r\n    width: auto !important;\r\n    margin-bottom: 8px;\r\n    white-space: normal !important;\r\n  }\r\n\r\n  .order-value {\r\n    width: 100%;\r\n    text-align: left;\r\n    font-size: 14px;\r\n    white-space: normal !important;\r\n    overflow-wrap: anywhere !important;\r\n    word-break: break-word !important;\r\n    max-width: 100% !important;\r\n  }\r\n\r\n  .order-row .order-label,\r\n  .order-row .order-left {\r\n    max-width: 100% !important;\r\n  }\r\n\r\n  .order-products {\r\n    font-size: 13px;\r\n    padding: 12px;\r\n  }\r\n\r\n  .order-product-item {\r\n    word-break: break-word;\r\n    margin-bottom: 6px;\r\n  }\r\n\r\n  .order-title {\r\n    font-size: 16px;\r\n  }\r\n\r\n  .order-sub {\r\n    font-size: 12px;\r\n  }\r\n\r\n  .content-top {\r\n    flex-wrap: wrap;\r\n    align-items: stretch;\r\n  }\r\n\r\n  .content-top .section-left {\r\n    min-width: 0;\r\n    flex: 1 1 100%;\r\n  }\r\n\r\n  .content-top .section-actions {\r\n    width: 100%;\r\n    display: flex;\r\n    justify-content: flex-end;\r\n    margin-top: 10px;\r\n  }\r\n\r\n  .btn--add {\r\n    width: 100%;\r\n    max-width: 280px;\r\n    justify-content: center;\r\n    white-space: nowrap;\r\n  }\r\n}\r\n\r\n/* Responsiveness tweaks */\r\n@media (max-width: 991px) {\r\n  .main-sidebar { width: 72px; min-width: 72px; }\r\n  .section-icon { width: 36px; height: 36px; border-radius: 8px; }\r\n  .card-header .section-title { font-size: 16px; }\r\n  .content .container { padding-left: 14px; padding-right: 14px; }\r\n}\r\n\r\n/* Minor polish for heading hierarchy to match reference */\r\n.content-header h1 { font-size: 28px; font-weight: 800; color: #0b1220; }\r\n.content-header p { margin: 0; color: #6b7280; font-size: 14px; }\r\n\r\n/* ==========================\r\n   Admin modal design system\r\n   Applies to all admin modals under /admin/*\r\n   ========================== */\r\n.admin-modal-backdrop {\r\n  position: fixed;\r\n  inset: 0;\r\n  background: rgba(15, 23, 42, 0.45);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  z-index: 2000;\r\n  padding: 28px;\r\n}\r\n.admin-modal {\r\n  width: 780px;\r\n  max-width: calc(100% - 56px);\r\n  background: #fff;\r\n  border-radius: 12px;\r\n  box-shadow: 0 20px 40px rgba(2,6,23,0.12);\r\n  overflow: hidden;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n.admin-modal__header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  padding: 20px 20px;\r\n  border-bottom: 1px solid #f1f5f9;\r\n}\r\n.admin-modal__header .section-left { display:flex; gap:12px; align-items:center; }\r\n.admin-modal__title { margin: 0; font-size: 20px; font-weight: 800; color: #0b1220; }\r\n.admin-modal__sub { margin: 0; font-size: 13px; color: #6b7280; }\r\n.admin-modal__close {\r\n  background: transparent;\r\n  border: 1px solid #eef2f7;\r\n  width: 40px;\r\n  height: 40px;\r\n  border-radius: 10px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  font-size: 18px;\r\n  color: #374151;\r\n}\r\n.admin-modal__body {\r\n  padding: 20px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 14px;\r\n}\r\n.admin-modal__body .form-group { margin: 0; display:flex; flex-direction:column; gap:8px; }\r\n.admin-modal__body label { font-weight: 600; color: #374151; font-size:13px; text-align: left; }\r\n.admin-modal__body input[type=\"text\"],\r\n.admin-modal__body input[type=\"email\"],\r\n.admin-modal__body input[type=\"number\"],\r\n.admin-modal__body textarea,\r\n.admin-modal__body .form-control {\r\n  height: 44px;\r\n  padding: 10px 12px;\r\n  border-radius: 8px;\r\n  border: 1px solid #e6e9ef;\r\n  background: #fff;\r\n  box-sizing: border-box;\r\n}\r\n.admin-modal__body textarea { min-height: 110px; height: auto; padding: 12px; }\r\n.admin-modal__file {\r\n  display: flex; gap: 12px; align-items: center;\r\n}\r\n.admin-modal__file input[type=\"file\"] {\r\n  display: inline-block;\r\n}\r\n\r\n/* Ensure file upload label (e.g., \"Изображение\") is left-aligned and starts at top */\r\n.admin-modal__file label {\r\n  text-align: left;\r\n  align-self: flex-start;\r\n  min-width: 0;\r\n}\r\n.admin-modal__footer {\r\n  padding: 16px 20px;\r\n  border-top: 1px solid #f1f5f9;\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n}\r\n.admin-modal__btn {\r\n  min-width: 120px;\r\n  height: 44px;\r\n  border-radius: 10px;\r\n  font-weight: 700;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n}\r\n.admin-modal__btn.secondary {\r\n  background: #f8fafc;\r\n  border: 1px solid #eef2f7;\r\n  color: #374151;\r\n}\r\n.admin-modal__btn.primary {\r\n  background: #2563eb;\r\n  color: #fff;\r\n  border: none;\r\n}\r\n\r\n/* compact spacing for stacked modals on small screens */\r\n@media (max-width: 600px) {\r\n  .admin-modal { width: 100%; height: auto; max-height: calc(100% - 40px); overflow: auto; border-radius: 10px; }\r\n  .admin-modal__body { padding: 16px; }\r\n  .admin-modal__header { padding: 14px 16px; }\r\n  .admin-modal__footer { padding: 12px 16px; }\r\n}\r\n\r\n\r\nbutton:active:not(:disabled) {\r\n  transform: scale(0.98);\r\n}\r\n\r\nbutton:disabled {\r\n  opacity: 0.6;\r\n  cursor: not-allowed;\r\n}\r\n\r\n/* Forgot password (static) */\r\n.forgot {\r\n  margin-top: 18px;\r\n  text-align: center;\r\n}\r\n\r\n.forgot-link {\r\n  background: none;\r\n  border: none;\r\n  padding: 0;\r\n  font-size: 13px;\r\n  color: #9ca3af;\r\n  cursor: default;\r\n}\r\n.text-right { text-align: right; }\r\n.admin-two-col .card { display: flex; flex-direction: column; }\r\n.admin-two-col .card .card-body { flex: 1 1 auto; overflow: auto; }\r\n.p-4 { padding: 1rem; }\r\n.mt-4 { margin-top: 1rem; }\r\n.mb-3 { margin-bottom: 0.75rem; }\r\n.border { border: 1px solid #e5e7eb; }\r\n.rounded { border-radius: 0.5rem; }\r\n.thumb-preview { max-width: 180px; max-height: 120px; display: block; margin-top: 8px; }\r\n\r\n/* simple modal backdrop styling */\r\n.modal-backdrop { position: fixed; inset: 0; background: rgb(0 0 0 / 40%); display: flex; align-items: center; justify-content: center; z-index: 1050; }\r\n.modal-backdrop .card { box-shadow: 0 8px 24px rgb(0 0 0 / 20%); }\r\n\r\n/* Error block styling (same as register) */\r\n.error-message-block__7-j- {\r\n  border: 1px solid var(--thm-danger);\r\n  background: #fff1f0;\r\n  color: var(--thm-danger);\r\n  padding: 10px 12px;\r\n  margin: 10px 0 12px;\r\n  border-radius: 4px;\r\n}\r\n.error-message-block__7-j- ul { margin: 0; padding-left: 18px; }\r\n.error-message-block__7-j- li { color: var(--thm-danger); }\r\n\r\n/* Forgot password modal styles */\r\n.forgot-modal__overlay {\r\n  position: fixed;\r\n  inset: 0;\r\n  background: rgb(0 0 0 / 45%); /* лёгкое затемнение без blur */\r\n  display: flex;\r\n  align-items: center; /* центрирование по вертикали относительно экрана */\r\n  justify-content: center; /* центрирование по горизонтали относительно экрана */\r\n  z-index: 99999; /* ensure overlay covers entire app including layout */\r\n}\r\n\r\n.forgot-modal__dialog {\r\n  background: #fff;\r\n  border-radius: 8px;\r\n  padding: 20px;\r\n  width: 100%;\r\n  max-width: 460px;\r\n  box-shadow: 0 12px 30px rgb(0 0 0 / 25%);\r\n  position: relative;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  .forgot-modal__dialog {\r\n    width: 90% !important;\r\n    max-width: none !important;\r\n  }\r\n}\r\n\r\n.forgot-modal__close {\r\n  position: absolute;\r\n  top: 8px;\r\n  right: 8px;\r\n}\r\n\r\n/* ==========================\r\n   Fix AdminLTE sidebar collapse/open behavior\r\n   - Respect AdminLTE body classes: sidebar-collapse, sidebar-open, sidebar-mini\r\n   - Provide transitions and mobile transform handling\r\n   ========================== */\r\n:root { --adminlte-sidebar-width: 260px; --adminlte-sidebar-mini-width: 80px; }\r\n\r\n/* Smooth transition for sidebar movement */\r\n.main-sidebar { transition: margin-left 0.25s ease, transform 0.25s ease, width 0.25s ease; }\r\n\r\n/* Desktop collapsed state: move sidebar out of view */\r\nbody.sidebar-collapse .main-sidebar {\r\n  margin-left: calc(-1 * var(--adminlte-sidebar-width)) !important;\r\n}\r\n\r\n/* When sidebar is open on small screens (overlay), ensure it's visible */\r\nbody.sidebar-open .main-sidebar {\r\n  margin-left: 0 !important;\r\n  transform: translateX(0) !important;\r\n  z-index: 1060 !important;\r\n}\r\n\r\n/* Desktop: override sidebar-mini.sidebar-collapse margin-left */\r\n@media (min-width: 992px) {\r\n  .sidebar-mini.sidebar-collapse .content-wrapper,\r\n  .sidebar-mini.sidebar-collapse .main-footer,\r\n  .sidebar-mini.sidebar-collapse .main-header {\r\n    margin-left: 0px !important;\r\n  }\r\n}\r\n\r\n/* Mobile default: hide sidebar off-canvas when not open */\r\n@media (max-width: 991px) {\r\n  /* Mini mode: narrow the sidebar */\r\n  body.sidebar-mini:not(.sidebar-collapse) .main-sidebar {\r\n    width: var(--adminlte-sidebar-mini-width) !important;\r\n    min-width: var(--adminlte-sidebar-mini-width) !important;\r\n  }\r\n  .main-sidebar { transform: translateX(-100%); }\r\n  body.sidebar-open .main-sidebar { transform: translateX(0); }\r\n  /* ensure collapsed class doesn't keep sidebar visible on mobile */\r\n  body.sidebar-collapse .main-sidebar { transform: translateX(-100%); margin-left: 0 !important; }\r\n}\r\n\r\n/* Ensure content wrapper accounts for collapsed sidebar where AdminLTE relies on body classes */\r\n.content-wrapper { transition: margin-left 0.25s ease; }\r\nbody:not(.sidebar-collapse):not(.sidebar-mini) .content-wrapper { margin-left: var(--adminlte-sidebar-width); }\r\nbody.sidebar-mini .content-wrapper { margin-left: var(--adminlte-sidebar-mini-width); }\r\nbody.sidebar-collapse .content-wrapper { margin-left: 0; }\r\n\r\n@media (max-width: 991px) {\r\n  .main-sidebar {\r\n    width: var(--adminlte-sidebar-width) !important;\r\n    min-width: var(--adminlte-sidebar-width) !important;\r\n  }\r\n\r\n  body.sidebar-open .main-sidebar,\r\n  body.sidebar-mini.sidebar-open .main-sidebar {\r\n    width: var(--adminlte-sidebar-width) !important;\r\n    min-width: var(--adminlte-sidebar-width) !important;\r\n    transform: translateX(0) !important;\r\n  }\r\n\r\n  body.sidebar-open .content-wrapper,\r\n  body.sidebar-open .wrapper {\r\n    margin-left: 0 !important;\r\n  }\r\n}\r\n\r\n/* Force header above sidebar when both are fixed */\r\n.main-header {\r\n  z-index: 1055 !important;\r\n}\r\n\r\n.main-sidebar {\r\n  z-index: 1038 !important;\r\n}\r\n\r\n#sidebar-overlay {\r\n  z-index: 1037 !important;\r\n}\r\n\r\n.forgot-modal__close:hover {\r\n  background-color: rgba(0,0,0,0.06);\r\n}\r\n.qb-modal .forgot-modal__close {\r\n  color: #000 !important;\r\n  background: transparent !important;\r\n  border: none !important;\r\n  width: 28px !important;\r\n  height: 28px !important;\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  font-size: 18px !important;\r\n  font-weight: 700 !important;\r\n}\r\n\r\n/* Ensure qb-modal container is a positioned element so absolute close button can sit in top-right */\r\n.qb-modal {\r\n  position: relative;\r\n}\r\n\r\n/* Override: убрать нижний паддинг у карточки товара (вариант one) */\r\n.single-product-box.one {\r\n  padding-bottom: 0 !important;\r\n}\r\n\r\n/* Override: убрать нижний margin у big-product slider-for (slick) */\r\n.big-product.single-product-one.slider-for.slick-initialized.slick-slider {\r\n  margin-bottom: 0 !important;\r\n}\r\n\r\n/* NOTE: removed global override of .slick-track transform because it\r\n   prevented Slick from moving slides (translate3d). Slick requires\r\n   transform on .slick-track to animate slides; do not disable it globally. */\r\n\r\n/* Place the close button in the top-right corner of the modal */\r\n.qb-modal .forgot-modal__close {\r\n  position: absolute !important;\r\n  top: 8px !important;\r\n  right: 8px !important;\r\n  transform: none !important;\r\n  padding: 0 !important;\r\n}\r\n\r\n/* Strong override for close button inside quick-buy modal to ensure black color and top-right placement */\r\n.qb-backdrop .qb-modal .forgot-modal__close {\r\n  color: #000 !important;\r\n  background: transparent !important;\r\n  border: none !important;\r\n  width: 28px !important;\r\n  height: 28px !important;\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  font-size: 18px !important;\r\n  font-weight: 700 !important;\r\n  position: absolute !important;\r\n  top: 8px !important;\r\n  right: 8px !important;\r\n  z-index: 10001 !important;\r\n}\r\n.forgot-modal__title { font-weight: 700; margin: 4px 0 12px; }\r\n.forgot-modal__body { margin-top: 6px; }\r\n\r\n/* Input invalid highlight */\r\ninput.is-invalid,\r\nselect.is-invalid,\r\ntextarea.is-invalid {\r\n  border-color: var(--thm-danger) !important;\r\n  box-shadow: 0 0 0 0.2rem rgb(255 77 79 / 25%) !important;\r\n}\r\n.invalid-feedback { color: var(--thm-danger) !important; }\r\n\r\n/* Disabled submit button styling: gray, not clickable */\r\nbutton[disabled] {\r\n  background: #c0c0c0 !important;\r\n  color: #6b6b6b !important;\r\n  cursor: not-allowed !important;\r\n  pointer-events: none !important;\r\n  opacity: 0.85 !important;\r\n  box-shadow: none !important;\r\n  border-color: #b7b7b7 !important;\r\n}\r\n\r\n/* Keep hover state from changing appearance when disabled */\r\nbutton[disabled]:hover {\r\n  background: #c0c0c0 !important;\r\n}\r\n\r\n/* (Duplicate block removed) */\r\n\r\n/* Modal styles */\r\n.verify-modal-overlay {\r\n  position: fixed;\r\n  inset: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background: rgb(0 0 0 / 45%);\r\n  z-index: 2000;\r\n}\r\n\r\n.verify-modal {\r\n  background: #fff;\r\n  padding: 24px;\r\n  border-radius: 12px;\r\n  width: 92%;\r\n  max-width: 520px;\r\n  box-shadow: 0 10px 30px rgb(0 0 0 / 20%);\r\n  text-align: center;\r\n  position: relative;\r\n}\r\n\r\n.verify-close {\r\n  position: absolute;\r\n  right: 12px;\r\n  top: 8px;\r\n  border: none;\r\n  background: transparent;\r\n  font-size: 24px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n}\r\n.verify-modal h2 { margin-top: 0; margin-bottom: 8px; }\r\n.verify-modal p { color: #4b5563; }\r\n.verify-modal .muted { color: #6b7280; font-size: 0.95rem; margin-top: 8px; }\r\n.verify-modal .muted.second-line { margin-top: 4px; }\r\n.verify-modal .main-verif { font-weight: 500; margin: 8px 0; }\r\n.divider { height: 1px; background: #e5e7eb; width: 100%; margin: 12px 0; }\r\n.modal-actions { margin-top: 16px; display: flex; justify-content: center; }\r\n.modal-actions .btn--primary { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; line-height: 1; padding: 10px 18px; border-radius: 10px; vertical-align: middle; }\r\n\r\n.btn {\r\n  display: inline-block;\r\n  padding: 10px 16px;\r\n  border-radius: 12px;\r\n  background: #2563eb;\r\n  color: white;\r\n  border: none;\r\n  cursor: pointer;\r\n  transition: 0.3s;\r\n}\r\n\r\n.notfound-page {\r\n  padding: 80px 20px;\r\n  min-height: 60vh;\r\n}\r\n\r\n.notfound-inner {\r\n  max-width: 680px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.notfound-image img {\r\n  max-width: 320px;\r\n  width: 100%;\r\n  height: auto;\r\n  display: block;\r\n  margin: 0 auto;\r\n}\r\n\r\n.notfound-title {\r\n  font-size: 28px;\r\n  font-weight: 700;\r\n  margin-top: 18px;\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.notfound-text {\r\n  font-size: 16px;\r\n  color: #666;\r\n  margin-bottom: 22px;\r\n}\r\n\r\n/* кнопка .btn-home присутствует ниже в файле (объединено) */\r\n\r\n/* Ensure New Arrivals product images match the Products.vue sizing (1000x1200 ratio)\r\n   and use object-fit:cover so all cards are uniform. */\r\n/* (Duplicate .catagory-slider-three block removed) */\r\n\r\n/* Overrides to prevent hover swap and keep only smooth zoom */\r\n.no-hover-swap:hover .first-img { transform: scale(1.06); opacity: 1 !important; visibility: visible !important; }\r\n.no-hover-swap .hover-img { display: none !important; }\r\n.no-hover-swap a.d-block::before,\r\n.no-hover-swap a.d-block::after { display: none !important; content: \"\" !important; background: transparent !important; }\r\n\r\n/* Minimal styles used on cart page — removed unused quickview/slider/product styles */\r\n.thumb-box img { width: 96px; height: 64px; -o-object-fit: cover; object-fit: cover; display: block; border-radius: 4px; }\r\n.thumb-box .title h5 { margin: 0; font-size: 15px; }\r\n.qtySelector { display: flex; align-items: center; gap: 8px; border: 1px solid #ddd; padding: 6px 8px; }\r\n.qtySelector .qtyValue { width: 56px; text-align: center; border: 0; outline: none; margin: 0 auto; display: block; padding: 0; font-weight: 700; }\r\n\r\n/* Убираем стрелки (spinner) у числового инпута и центруем значение */\r\ninput.qtyValue,\r\n.qtySelector .qtyValue {\r\n  -webkit-appearance: textfield; /* Safari/Chrome */\r\n  appearance: textfield;\r\n  -moz-appearance: textfield; /* Firefox */\r\n  text-align: center;\r\n  padding-left: 0 !important;\r\n  padding-right: 0 !important;\r\n  font-weight: 700;\r\n}\r\n\r\n/* Chrome, Safari, Edge, Opera */\r\ninput.qtyValue::-webkit-outer-spin-button,\r\ninput.qtyValue::-webkit-inner-spin-button,\r\n.qtySelector .qtyValue::-webkit-outer-spin-button,\r\n.qtySelector .qtyValue::-webkit-inner-spin-button {\r\n  appearance: none;\r\n  -webkit-appearance: none;\r\n  margin: 0;\r\n}\r\n\r\n/* Firefox */\r\ninput[type=number].qtyValue {\r\n  -webkit-appearance: textfield;\r\n          appearance: textfield;\r\n  -moz-appearance: textfield;\r\n}\r\n.cart-check-out-list li .left p,\r\n.cart-check-out-list li .right p { margin: 0; }\r\n.remove { cursor: pointer; color: #777; }\r\n.remove:hover { color: #c0392b; }\r\n\r\n/* Увеличить левый/правый margin для конкретного ряда внутри контейнера (5x больше) */\r\n.container > .row.wow.fadeInUp.animated {\r\n  margin-left: -200px !important;\r\n  margin-right: -200px !important;\r\n  box-sizing: border-box;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  .container > .row.wow.fadeInUp.animated {\r\n    margin-left: 0 !important;\r\n    margin-right: 0 !important;\r\n  }\r\n}\r\n\r\n/* Extracted styles from inline attributes */\r\n.breadcrumb-bg {\r\n  background-image: url(\"/assets/images/inner-pages/breadcum-bg.png\");\r\n  background-size: cover;\r\n  background-position: center center;\r\n}\r\n\r\n.order-box {\r\n  background: #fff;\r\n  border: 1px solid #eee;\r\n  padding: 18px;\r\n  margin-bottom: 18px;\r\n}\r\n\r\n.order-box {\r\n  margin: 0 0 12px;\r\n  font-size: 20px;\r\n}\r\n.order-title { margin-top: 0; margin-bottom: 12px; }\r\n\r\n.order-thumbs-list {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 0;\r\n  margin: 0;\r\n  list-style: none;\r\n}\r\n.order-thumb-item { list-style: none; }\r\n.order-thumb-img { width: 48px; height: 48px; -o-object-fit: cover; object-fit: cover; border-radius: 6px; border: 1px solid #eee; display: block; }\r\n\r\n.order-count-bubble {\r\n  margin-left: 6px;\r\n  color: #777;\r\n  border: 1px solid #eee;\r\n  border-radius: 50%;\r\n  width: 40px;\r\n  height: 40px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background: #fff;\r\n}\r\n\r\n.checkout-box {\r\n  background: #fff;\r\n  border: 1px solid #eee;\r\n  padding: 20px;\r\n}\r\n.checkout-title { margin-top: 0; margin-bottom: 12px; }\r\n.cart-check-out-list { padding: 0; margin: 0 0 12px; list-style: none; }\r\n.cart-row { display: flex; justify-content: space-between; padding: 12px 0; }\r\n.cart-row.subtotal-row { padding: 8px 0 0; margin-bottom: 0; border-bottom: none; }\r\n.cart-row.total-row { padding: 12px 0; border-bottom: none; }\r\n.cart-row .left p,\r\n.cart-row .right p { margin: 0; }\r\n.subtotal-label { color: #777; }\r\n.total-label { font-weight: 600; }\r\n.total-value { color: #ff9f78; font-weight: 700; }\r\n\r\n.apply-coupon { display: flex; gap: 8px; }\r\n\r\n.checkout-box .apply-coupon {\r\n  border-top: 1px solid #f1f1f1;\r\n  padding-top: 20px;\r\n}\r\n.coupon-input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 2px; }\r\n.btn-apply { padding: 10px 12px; background: #111; color: #fff; border: 0; width: auto; display: inline-block; }\r\n\r\n.cart-actions { display: flex; gap: 12px; margin-top: 20px; }\r\n.btn-continue,\r\n.btn-update { flex: 1; padding: 12px; border: 1px solid #222; background: #fff; }\r\n\r\n/* Make primary checkout button fill remaining horizontal space */\r\n.cart-actions .btn--primary {\r\n  flex: 1 1 auto;\r\n  width: 100%;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n/* Disabled primary button (grey, not interactive) */\r\n.cart-actions .btn--primary[disabled],\r\n.btn--primary.style2[disabled] {\r\n  background: #d1d1d1 !important;\r\n  color: #7a7a7a !important;\r\n  border-color: #d1d1d1 !important;\r\n  cursor: not-allowed !important;\r\n  opacity: 0.9 !important;\r\n  pointer-events: none !important;\r\n}\r\n\r\n/* --------------------------------------------------------------- */\r\n\r\n/* 🔥 FIX: Убираем длинную линию у cart-row (любую, откуда бы ни пришла) */\r\n\r\n/* --------------------------------------------------------------- */\r\n.cart-row,\r\n.cart-check-out-list li.cart-row,\r\n.cart-row.total-row,\r\n.cart-row.subtotal-row {\r\n  border: none !important;\r\n}\r\n\r\n.cart-row::before,\r\n.cart-row::after {\r\n  display: none !important;\r\n  border: none !important;\r\n  content: none !important;\r\n}\r\n\r\n/* --------------------------------------------------------------- */\r\n\r\n/* Выровнять заголовки в боксе и уменьшить форму checkout-form      */\r\n\r\n/* --------------------------------------------------------------- */\r\n.order-box .order-title,\r\n.checkout-box .checkout-title {\r\n  font-size: 28px;\r\n  font-weight: 700;\r\n  margin-top: 0;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.checkout-form label { display: block; margin-bottom: 6px; font-size: 14px; font-weight: 600; color: #333; }\r\n\r\n.checkout-form .coupon-input,\r\n.checkout-form textarea {\r\n  padding: 10px;\r\n  font-size: 14px;\r\n  border-radius: 2px;\r\n  height: 46px;\r\n  box-sizing: border-box;\r\n  border: 1px solid #ddd;\r\n}\r\n.checkout-form textarea { height: 90px; padding-top: 10px; }\r\n.checkout-form .cart-actions { margin-top: 12px; }\r\n.checkout-form .cart-actions .btn-apply { padding: 10px 12px; }\r\n\r\n/* Override global button width (button { width:100% }) for coupon apply button */\r\n.apply-coupon .btn-apply { flex: 0 0 auto; width: auto; }\r\n\r\n.phone-help { display: block; margin-top: 6px; font-size: 14px; color: #666; }\r\n\r\n/* Ставим чекбокс и подпись на одну строку внутри checkout-form */\r\n.checkk .form-check { display: flex; align-items: center; gap: 8px; }\r\n.checkk .form-check input[type=\"checkbox\"] { width: 16px; height: 16px; margin: 0; }\r\n.checkout-form .checkk .form-check label { display: inline-block; margin: 0 0 0 6px; font-size: 14px; font-weight: 400; color: #333; }\r\n\r\n/* Styles for renamed agree-box (keeps same layout) */\r\n.agree-box .form-check { display: flex; align-items: center; gap: 8px; }\r\n.agree-box .form-check input[type=\"checkbox\"] { width: 16px; height: 16px; margin: 0; }\r\n.agree-box .form-check label { display: inline-block; margin: 0 0 0 5px; font-size: 14px; font-weight: 700; color: #333; }\r\n\r\n/* Modal styles (global) — used by teleported success modal */\r\n.forgot-modal__overlay {\r\n  position: fixed;\r\n  inset: 0;\r\n  background: rgb(0 0 0 / 45%);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  z-index: 99999;\r\n}\r\n\r\n.forgot-modal__dialog {\r\n  background: #fff;\r\n  border-radius: 8px;\r\n  padding: 20px;\r\n  width: 100%;\r\n  max-width: 460px;\r\n  box-shadow: 0 12px 30px rgb(0 0 0 / 25%);\r\n  position: relative;\r\n}\r\n\r\n.forgot-modal__close {\r\n  position: absolute;\r\n  top: 8px;\r\n  right: 8px;\r\n  width: 28px;\r\n  height: 28px;\r\n  padding: 0;\r\n  margin: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background: transparent;\r\n  border: none;\r\n  border-radius: 4px;\r\n  font-size: 18px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n  z-index: 10;\r\n}\r\n.forgot-modal__title { font-weight: 700; margin: 4px 0 12px; }\r\n.forgot-modal__body { margin-top: 6px; }\r\n\r\n/* layout */\r\n.notfound-page {\r\n  padding: 80px 20px;\r\n  min-height: 60vh;\r\n}\r\n\r\n.notfound-inner {\r\n  max-width: 680px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.notfound-image img {\r\n  max-width: 320px;\r\n  width: 100%;\r\n  height: auto;\r\n  display: block;\r\n  margin: 0 auto;\r\n}\r\n\r\n.notfound-title {\r\n  font-size: 28px;\r\n  font-weight: 700;\r\n  margin-top: 18px;\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.notfound-text {\r\n  font-size: 16px;\r\n  color: #666;\r\n  margin-bottom: 22px;\r\n}\r\n\r\n/* 🔥 кнопка как на фото */\r\n.btn-home {\r\n  padding: 14px 34px;\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  color: #fff;\r\n  border: none;\r\n  border-radius: 999px;\r\n  cursor: pointer;\r\n  background:\r\n    linear-gradient(\r\n      135deg,\r\n      #ffb347 0%,\r\n      #ff8c42 100%\r\n    );\r\n  box-shadow:\r\n    0 8px 18px rgb(255 140 66 / 35%),\r\n    inset 0 1px 0 rgb(255 255 255 / 35%);\r\n  transition: all 0.25s ease;\r\n}\r\n\r\n.btn-home:hover {\r\n  transform: translateY(-2px);\r\n  box-shadow:\r\n    0 12px 24px rgb(255 140 66 / 45%),\r\n    inset 0 1px 0 rgb(255 255 255 / 40%);\r\n}\r\n\r\n.btn-home:active {\r\n  transform: translateY(0);\r\n  box-shadow:\r\n    0 6px 12px rgb(255 140 66 / 35%),\r\n    inset 0 2px 6px rgb(0 0 0 / 15%);\r\n}\r\n\r\n/* mobile */\r\n@media (max-width: 576px) {\r\n  .notfound-image img {\r\n    max-width: 220px;\r\n  }\r\n\r\n  .notfound-title {\r\n    font-size: 22px;\r\n  }\r\n\r\n  .btn-home {\r\n    padding: 12px 26px;\r\n    font-size: 15px;\r\n  }\r\n}\r\n\r\n/* Сделано глобально в этом файле по запросу */\r\n.contact-page-info {\r\n  position: relative;\r\n  display: block;\r\n  background: #fff;\r\n}\r\n\r\n/* Mobile: уменьшить высоту поисковой строки внутри .header-search.m-0.p-0.w-100.mt-2 на ~20% */\r\n@media (max-width: 992px) {\r\n  .header-search.m-0.p-0.w-100.mt-2 .header-search__box {\r\n    height: 35px !important; /* уменьшенная высота (примерно 44px * 0.8) */\r\n    align-items: center !important;\r\n  }\r\n\r\n  .header-search.m-0.p-0.w-100.mt-2 .header-search__input {\r\n    height: 35px !important;\r\n    padding-top: 6px !important;\r\n    padding-bottom: 6px !important;\r\n    line-height: 22px !important;\r\n  }\r\n\r\n  .header-search.m-0.p-0.w-100.mt-2 .header-search__btn {\r\n    height: 35px !important;\r\n    width: 35px !important;\r\n    min-width: 35px !important;\r\n    line-height: 35px !important;\r\n  }\r\n}\r\n\r\n/* Mobile: уменьшить padding слева/справа для .container внутри .mobile-menu__menu-top в 2 раза */\r\n@media (max-width: 992px) {\r\n  .mobile-menu__menu-top > .container,\r\n  .mobile-menu__menu-top .container {\r\n    padding-left: calc(var(--sp-md) / 2) !important; /* var(--sp-md)=16px → 8px */\r\n    padding-right: calc(var(--sp-md) / 2) !important;\r\n  }\r\n}\r\n\r\n.contact-page-info__single {\r\n  border: 1px solid #ebebeb;\r\n  padding: 60px 50px 56px;\r\n  display: flexbox;\r\n  display: flex;\r\n  box-sizing: border-box;\r\n  height: 100%;\r\n}\r\n\r\n/* Styles moved from inline to keep template clean */\r\n.faq-contact-card-inner {\r\n  background: #fff;\r\n  border: 1px solid #eee;\r\n  padding: 28px;\r\n}\r\n\r\n.faq-contact-title {\r\n  font-weight: 600;\r\n  margin-bottom: 18px;\r\n}\r\n\r\n.faq-question-textarea {\r\n  width: 100%;\r\n  max-height: 220px; /* ограничение по высоте, чтобы внутри был скролл */\r\n  height: auto; /* allow content grow until max-height */\r\n  border-radius: 6px;\r\n  border: 1px solid #f0f0f0;\r\n  padding: 18px 12px 12px; /* увеличенный верхний отступ */\r\n  background: #f7f7f7;\r\n  margin-bottom: 8px;\r\n  resize: none;\r\n  overflow-y: auto; /* включаем вертикальную прокрутку (колесико мыши) */\r\n  overflow-x: hidden;\r\n  -webkit-overflow-scrolling: touch;\r\n  white-space: pre-wrap;\r\n  word-wrap: break-word;\r\n}\r\n\r\n.faq-phone-input {\r\n  width: 100%;\r\n  height: 44px;\r\n  border-radius: 6px;\r\n  border: 1px solid #f0f0f0;\r\n  padding: 8px 12px;\r\n  background: #f7f7f7;\r\n  margin-bottom: 18px;\r\n}\r\n\r\n.agree-box { margin: 0 0 18px; }\r\n.agree-box .form-check { display: flex; align-items: center; gap: 8px; }\r\n.agree-box .form-check input[type=\"checkbox\"] { width: 16px; height: 16px; margin: 0; }\r\n.agree-box .form-check label { display: inline-block; margin: 0 0 0 5px; font-size: 14px; color: #333; }\r\n\r\n.disabled-btn { opacity: 0.6; cursor: not-allowed; pointer-events: none; }\r\n\r\n.contact-page-info__single .thumb {\r\n  margin-right: 30px;\r\n  min-width: 42px;\r\n}\r\n\r\n.contact-page-info__single .contact-box h4 {\r\n  padding-bottom: 16px;\r\n}\r\n\r\n.contact-page-info__single .contact-box ul li p a {\r\n  color: var(--thm-gray);\r\n  font-weight: 300;\r\n}\r\n\r\n.contact-page-info__single .contact-box ul li p a:hover {\r\n  color: var(--thm-base);\r\n}\r\n\r\n/* Локальные вспомогательные правила */\r\n\r\n/* Плавная анимация для аккордеона */\r\n.accordion-collapse {\r\n  overflow: hidden;\r\n}\r\n\r\n/* Обеспечиваем правильное масштабирование иконок внутри .thumb */\r\n.contact-page-info__single .thumb img {\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  -o-object-fit: contain;\r\n     object-fit: contain;\r\n  object-fit: contain !important;\r\n  display: block !important;\r\n}\r\n\r\n/* Доп. контейнер для точной ширины/высоты иконок */\r\n.contact-page-info__single .thumb {\r\n  margin-right: 30px !important;\r\n  width: 42px !important;\r\n  height: 33px !important;\r\n  flex: 0 0 42px !important;\r\n  aspect-ratio: 42 / 33 !important;\r\n  padding: 0 !important;\r\n  border-radius: 0 !important;\r\n  overflow: visible !important;\r\n}\r\n\r\n/* Ensure columns inside .contact-page-info have equal heights: make column wrapper a flex container\r\n   so child .contact-page-info__single stretches to the tallest one. */\r\n.contact-page-info .row {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: stretch;\r\n}\r\n\r\n/* Keep column widths as set by Bootstrap; make columns flex-containers in column direction\r\n   so their child .contact-page-info__single can stretch vertically without changing width. */\r\n.contact-page-info .row > [class*=\"col-\"] {\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.contact-page-info .row > [class*=\"col-\"] > .contact-page-info__single {\r\n  flex: 1 1 auto;\r\n  display: flex;\r\n  flex-direction: row;\r\n  align-items: flex-start;\r\n}\r\n\r\n/* Sidebar product thumbnail fixed size */\r\n.sidebar-box .sidebar-blog-post .img-box img {\r\n  width: 100px !important;\r\n  height: 90px !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n  display: block !important;\r\n}\r\n\r\n/* Локальное правило: растянуть кнопку \"ПОЛУЧИТЬ ЗАКАЗ\" на всю ширину контейнера в этом компоненте */\r\n.contact-card .contact-card-inner .btn--primary.style2.save-btn,\r\n.btn--primary.style2.save-btn {\r\n  display: block;\r\n  width: 100%;\r\n  margin: 0;\r\n  box-sizing: border-box;\r\n  text-align: center;\r\n}\r\n\r\n/* Жёсткие overrides для баннера на этой странице — повышаем приоритет, чтобы\r\n   перебить глобальные правила (например, .absolute-content { height:100% }).\r\n   Оставляем содержимое баннера на своих местах, меняем только высоту контейнеров.\r\n*/\r\n\r\n/* Принудительно ограничиваем высоту контейнера баннера */\r\n.banner-style-3 .contant-box,\r\n.banner-style-3 .absolute-content {\r\n  height: 520px !important;\r\n  min-height: 520px !important;\r\n  max-height: 520px !important;\r\n}\r\n\r\n/* Принудительно задаём высоту фонового изображения (поддержка случаев\r\n   когда элемент имеет/не имеет класс \"hundread-vh\") */\r\n.banner-style-3 .bg-img,\r\n.banner-style-3 .bg-img.hundread-vh {\r\n  height: 520px !important;\r\n  min-height: 520px !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n}\r\n\r\n/* Убедимся, что абсолютный слой не растягивает страницу и не выходит за пределы */\r\n.banner-style-3 {\r\n  overflow: hidden !important;\r\n}\r\n\r\n/* Mobile sidebar overlay and animations for Products page */\r\n@media (max-width: 767px) {\r\n  .shop-grid-sidebar {\r\n    position: fixed;\r\n    top: 0;\r\n    left: 0;\r\n    width: 85%;\r\n    max-width: 340px;\r\n    height: 100vh;\r\n    background: #ffffff;\r\n    z-index: 10060 !important;\r\n    transform: translateX(-110%);\r\n    transition: transform 0.35s cubic-bezier(.22,.9,.2,1);\r\n    box-shadow: 0 8px 24px rgba(0,0,0,0.12);\r\n    overflow-y: auto;\r\n    -webkit-overflow-scrolling: touch;\r\n  }\r\n\r\n  .shop-grid-sidebar.active {\r\n    transform: translateX(0);\r\n  }\r\n\r\n  .sidebar-overlay {\r\n    display: block;\r\n    position: fixed;\r\n    inset: 0;\r\n    background: rgba(0,0,0,0.45);\r\n    z-index: 10050 !important;\r\n    opacity: 0;\r\n    transition: opacity 0.35s cubic-bezier(.22,.9,.2,1);\r\n    pointer-events: none;\r\n  }\r\n\r\n  .sidebar-overlay.active {\r\n    opacity: 1;\r\n    pointer-events: auto;\r\n  }\r\n\r\n  /* Prevent background scrolling when sidebar is open */\r\n  body.no-scroll {\r\n    overflow: hidden !important;\r\n    touch-action: none !important;\r\n    position: relative !important;\r\n  }\r\n\r\n  /* Make sure overlay and sidebar hide/show smoothly */\r\n  .shop-grid-sidebar,\r\n  .sidebar-overlay {\r\n    will-change: transform, opacity;\r\n  }\r\n\r\n  /* Ensure content behind overlay isn't focusable/clickable (visual fallback) */\r\n  .sidebar-overlay { cursor: default; }\r\n}\r\n\r\n/* Контент внутри баннера: вертикальное центрирование без изменения структуры */\r\n.banner-style-3 .content-holder {\r\n  display: flex !important;\r\n  align-items: center !important;\r\n}\r\n\r\n/* Тёмный полупрозрачный оверлей поверх фонового изображения (чтобы\r\n   текст не сливался с картинкой). Псевдоэлемент размещён внутри\r\n   .contant-box и находится между изображением и контентом. */\r\n.banner-style-3 .contant-box {\r\n  position: relative; /* уже задано, но явно указываем для надёжности */\r\n}\r\n\r\n.banner-style-3 .contant-box::before {\r\n  content: \"\";\r\n  position: absolute;\r\n  inset: 0; /* top:0; right:0; bottom:0; left:0 */\r\n  background: rgb(0 0 0 / 45%); /* полупрозрачный тёмный слой */\r\n  z-index: 1;\r\n  pointer-events: none;\r\n}\r\n\r\n/* Фоновое изображение должно быть позади оверлея */\r\n.banner-style-3 .bg-img {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  z-index: 0;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n}\r\n\r\n/* Контент (заголовки/кнопки/текст) — выше оверлея */\r\n.banner-style-3 .content-holder {\r\n  position: absolute;\r\n  z-index: 2;\r\n  width: 100%;\r\n  height: 100%;\r\n  display: flex !important;\r\n  align-items: center !important;\r\n}\r\n\r\n/* Текст в баннере — белый для читаемости */\r\n.banner-style-3 .content-common,\r\n.banner-style-3 .content-common h1,\r\n.banner-style-3 .content-common h6,\r\n.banner-style-3 .content-common p,\r\n.banner-style-3 .content-common a,\r\n.banner-style-3 .content-common span {\r\n  color: #fff !important;\r\n}\r\n\r\n/* Слегка затемняем кнопку, если фон всё ещё яркий */\r\n.banner-style-3 .content-common .btn--primary {\r\n  background-color: rgb(255 255 255 / 8%); /* тонкий контурный вид */\r\n  border-color: rgb(255 255 255 / 12%);\r\n  color: #fff !important;\r\n}\r\n\r\n/* Мобильные размеры */\r\n@media (max-width: 991px) {\r\n  .banner-style-3 .contant-box,\r\n  .banner-style-3 .absolute-content,\r\n  .banner-style-3 .bg-img {\r\n    height: 360px !important;\r\n    min-height: 360px !important;\r\n    max-height: 360px !important;\r\n  }\r\n}\r\n\r\n@media (max-width: 575px) {\r\n  .banner-style-3 .contant-box,\r\n  .banner-style-3 .absolute-content,\r\n  .banner-style-3 .bg-img {\r\n    height: 260px !important;\r\n    min-height: 260px !important;\r\n    max-height: 260px !important;\r\n  }\r\n}\r\n\r\n/* Ensure New Arrivals product images match the Products.vue sizing (1000x1200 ratio)\r\n   and use object-fit:cover so all cards are uniform. */\r\n.catagory-slider-three .products-three-single {\r\n  display: flex;\r\n  flex-direction: column;\r\n  box-sizing: border-box;\r\n  width: 100% !important;\r\n}\r\n\r\n.catagory-slider-three .products-three-single .products-three-single-img {\r\n  position: relative;\r\n  width: 100%;\r\n  aspect-ratio: 5 / 6; /* enforces 1000x1200 proportions */\r\n  overflow: hidden;\r\n}\r\n\r\n.catagory-slider-three .products-three-single .products-three-single-img img,\r\n.catagory-slider-three .products-three-single .products-three-single-img .first-img,\r\n.catagory-slider-three .products-three-single .products-three-single-img .hover-img {\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n  display: block !important;\r\n}\r\n\r\n.catagory-slider-three .products-three-single .products-three-single-content {\r\n  padding: 12px 8px 16px;\r\n  margin-top: auto; /* push content to bottom so cards align */\r\n}\r\n\r\n/* Disabled state styling for newsletter subscribe button */\r\n.subscrib-btn.disabled,\r\n.subscrib-btn[disabled] {\r\n  opacity: 0.6 !important;\r\n  pointer-events: none !important;\r\n  cursor: not-allowed !important;\r\n}\r\n\r\n/* Make newsletter checkbox smaller and better aligned inside .newsLetter-one */\r\n.newsLetter-one input[type=\"checkbox\"] {\r\n  width: 16px !important;\r\n  height: 16px !important;\r\n  margin: 0 6px 0 0 !important;\r\n  vertical-align: middle !important;\r\n  transform: scale(0.95);\r\n}\r\n\r\n.newsLetter-one label[for=\"newsletterAgree\"] {\r\n  vertical-align: middle;\r\n  line-height: 1.2;\r\n  margin-bottom: 0 !important;\r\n}\r\n\r\n/* Layout: place email input and subscribe button side-by-side */\r\n.newsLetter-one__subscribe-box {\r\n  display: flex;\r\n  gap: 8px;\r\n  align-items: center;\r\n}\r\n\r\n.newsLetter-one__subscribe-box input[type=\"email\"] {\r\n  flex: 1 1 auto;\r\n  min-width: 0; /* allow input to shrink properly inside flex */\r\n}\r\n\r\n.newsLetter-one__subscribe-box .subscrib-btn {\r\n  flex: 0 0 auto;\r\n}\r\n\r\n@media (max-width: 575px) {\r\n  .newsLetter-one__subscribe-box {\r\n    flex-direction: column;\r\n    align-items: stretch;\r\n  }\r\n\r\n  .newsLetter-one__subscribe-box .subscrib-btn {\r\n    width: 100%;\r\n  }\r\n}\r\n\r\n/* Increase top margin for the newsletter form-group to 16px (override bootstrap mt-2) */\r\n.newsLetter-one .form-group.d-flex.mt-2 {\r\n  margin-top: 16px !important;\r\n}\r\n\r\n/* Override older absolute-layout styles for the style-two variant so\r\n   input and button sit side-by-side without overlap. */\r\n.newsLetter-one.style-two .newsLetter-one__subscribe-box {\r\n  display: flex !important;\r\n  gap: 8px;\r\n  align-items: center;\r\n}\r\n\r\n.newsLetter-one.style-two .newsLetter-one__subscribe-box input[type=\"email\"] {\r\n  position: relative !important;\r\n  flex: 1 1 auto !important;\r\n  width: auto !important;\r\n  padding-right: 12px !important;\r\n  min-width: 0; /* allow flex shrinking */\r\n}\r\n\r\n.newsLetter-one.style-two .newsLetter-one__subscribe-box .subscrib-btn {\r\n  position: static !important;\r\n  margin-left: 0 !important;\r\n  flex: 0 0 auto;\r\n}\r\n\r\n/* Ensure newsletter envelope icon is always 60x60 */\r\n.newsLetter-one .thumb .envelope-60 {\r\n  width: 60px !important;\r\n  height: 60px !important;\r\n  max-width: 60px !important;\r\n  max-height: 60px !important;\r\n  -o-object-fit: contain !important;\r\n     object-fit: contain !important;\r\n  display: inline-block !important;\r\n}\r\n\r\n/* Testimonials avatar: fill the container and avoid empty spaces */\r\n.review-one__aurthor .thumb {\r\n  width: 100px !important;\r\n  height: 100px !important;\r\n  overflow: hidden !important;\r\n  border-radius: 50% !important;\r\n  display: inline-block !important;\r\n  flex: 0 0 auto !important;\r\n}\r\n\r\n.review-one__aurthor .thumb img {\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n  display: block !important;\r\n}\r\n\r\n/* Dark overlay for category tiles (catagory4) to improve text contrast */\r\n.catagory4 .catagory-single {\r\n  position: relative;\r\n  color: #fff;\r\n  overflow: hidden;\r\n  min-height: 235px; /* гарантируем высоту по умолчанию, чтобы контейнер не схлопывалcя */\r\n}\r\n\r\n.catagory4 .catagory-single .bg-img {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  z-index: 0;\r\n  -o-object-fit: cover;\r\n     object-fit: cover;\r\n}\r\n\r\n.catagory4 .catagory-single.one.home3cat {\r\n  min-height: 500px; /* большая плитка слева */\r\n}\r\n\r\n.catagory4 .catagory-single::before {\r\n  content: \"\";\r\n  position: absolute;\r\n  inset: 0;\r\n  background: rgb(0 0 0 / 45%);\r\n  z-index: 1;\r\n  pointer-events: none;\r\n}\r\n\r\n.catagory4 .catagory-single .content {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  z-index: 2;\r\n  color: #fff !important;\r\n  padding: 40px; /* preserve existing spacing */\r\n}\r\n\r\n.catagory4 .catagory-single .content h5,\r\n.catagory4 .catagory-single .content h3,\r\n.catagory4 .catagory-single .content .link {\r\n  color: #fff !important;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  .catagory4 .catagory-single::before { background: rgb(0 0 0 / 55%); }\r\n}\r\n\r\n/* Disable hover swap on this page for cards marked with .no-hover-swap */\r\n.no-hover-swap:hover .first-img { transform: scale(1.06); opacity: 1 !important; visibility: visible !important; }\r\n.no-hover-swap .hover-img { display: none !important; }\r\n.no-hover-swap a.d-block::before,\r\n.no-hover-swap a.d-block::after { display: none !important; content: \"\" !important; background: transparent !important; }\r\n\r\n/* Ensure controls are clickable inside no-hover-swap cards on desktop slider */\r\n.products-three-single.no-hover-swap .addcart,\r\n.products-three-single.no-hover-swap .products-grid__usefull-links,\r\n.products-three-single.no-hover-swap .products-grid__usefull-links a {\r\n  pointer-events: auto !important;\r\n  z-index: 10002 !important;\r\n}\r\n\r\n.card-img-top {\r\n  max-height: 220px;\r\n  -o-object-fit: cover;\r\n     object-fit: cover;\r\n}\r\n\r\n/* Hover zoom for product images (fixed aspect ratio 5:6 -> 1000x1200) */\r\n.products-three-single-img {\r\n  position: relative;\r\n  overflow: hidden;\r\n  width: 100%;\r\n  border-radius: 0 !important;\r\n  padding-top: 120%; /* height = 120% of width -> 5:6 */\r\n}\r\n\r\n/* Mobile: apply same hover/animation behavior for .catagory4.pt-60.pb-60 as on desktop */\r\n@media (max-width: 991px) {\r\n  .catagory4.pt-60.pb-60 .catagory-single {\r\n    overflow: hidden; /* ensure zoom doesn't show outside */\r\n    -webkit-tap-highlight-color: transparent;\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single .first-img,\r\n  .catagory4.pt-60.pb-60 .catagory-single .bg-img {\r\n    transition: transform 0.35s ease, filter 0.35s ease;\r\n    transform-origin: center center;\r\n    will-change: transform;\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single:hover .first-img,\r\n  .catagory4.pt-60.pb-60 .catagory-single:active .first-img,\r\n  .catagory4.pt-60.pb-60 .catagory-single.touch-active .first-img {\r\n    transform: scale(1.06);\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single .content .link {\r\n    position: relative;\r\n    display: inline-block;\r\n    color: #fff !important;\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single .content .link::before {\r\n    position: absolute;\r\n    top: 100%;\r\n    left: 0;\r\n    height: 2px;\r\n    width: 0%;\r\n    content: \"\";\r\n    background: #fa323c;\r\n    z-index: 2;\r\n    transition: width 0.3s linear;\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single:hover .content .link::before,\r\n  .catagory4.pt-60.pb-60 .catagory-single:active .content .link::before,\r\n  .catagory4.pt-60.pb-60 .catagory-single.touch-active .content .link::before,\r\n  .catagory4.pt-60.pb-60 .catagory-single .content .link:focus::before {\r\n    width: 100%;\r\n  }\r\n\r\n  /* keep headings and link text visible on mobile */\r\n  .catagory4.pt-60.pb-60 .catagory-single .content h5,\r\n  .catagory4.pt-60.pb-60 .catagory-single .content h3,\r\n  .catagory4.pt-60.pb-60 .catagory-single .content .link {\r\n    color: #fff !important;\r\n  }\r\n}\r\n\r\n.products-three-single-img img.first-img,\r\n.products-three-single-img .first-img {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: cover;\r\n     object-fit: cover;\r\n  display: block;\r\n  transition: transform 0.35s ease, filter 0.35s ease;\r\n  transform-origin: center center;\r\n}\r\n\r\n.products-three-single-img:hover img.first-img,\r\n.products-three-single-img:hover .first-img {\r\n  transform: scale(1.06);\r\n}\r\n\r\n/* Force image to remain visible: override any global hover overlays */\r\n.products-three-single-img a.d-block,\r\n.product-grid-two__img a.d-block {\r\n  background: transparent !important;\r\n}\r\n\r\n.products-three-single-img img.first-img,\r\n.product-grid-two__img img.first-img {\r\n  z-index: 1 !important;\r\n  opacity: 1 !important;\r\n  filter: none !important;\r\n}\r\n\r\n.products-three-single-img::before,\r\n.products-three-single-img::after,\r\n.product-grid-two__img::before,\r\n.product-grid-two__img::after {\r\n  background: transparent !important;\r\n  display: none !important;\r\n  content: \"\" !important;\r\n}\r\n\r\n/* Stronger overrides to ensure no overlay hides the image */\r\n.products-three-single-img a.d-block::before,\r\n.products-three-single-img a.d-block::after,\r\n.product-grid-two__img a.d-block::before,\r\n.product-grid-two__img a.d-block::after {\r\n  display: none !important;\r\n  background: transparent !important;\r\n  content: \"\" !important;\r\n}\r\n\r\n.products-three-single-img .addcart,\r\n.products-grid__usefull-links,\r\n.product-grid-two__overlay-box {\r\n  z-index: 10001 !important;\r\n}\r\n\r\n/* Выравниваем кнопки внутри оверлея карточки товара: ставим флекс и центрируем по вертикали */\r\n.product-grid-two__overlay-box {\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  gap: 8px; /* расстояние между кнопками */\r\n}\r\n\r\n/* Убираем дополнительный верхний отступ на кнопках внутри оверлея и центрируем их */\r\n.product-grid-two__overlay-box .btn--primary.style2,\r\n.product-grid-two__overlay-box .addcart {\r\n  margin-top: 0 !important;\r\n  align-self: center !important;\r\n}\r\n\r\n/* Специфичная правка: центрируем кнопку \"Добавить в корзину\" в блоке похожих товаров */\r\n.recent-products .products-three-single-img .addcart {\r\n  left: 50% !important;\r\n  right: auto !important;\r\n  transform: translateX(-50%) !important;\r\n  width: auto !important;\r\n  padding-left: 25px !important;\r\n  padding-right: 25px !important;\r\n}\r\n\r\n@media (min-width: 992px) {\r\n  /* На больших экранах запрещаем перенос текста внутри кнопки */\r\n  .recent-products .products-three-single-img .addcart {\r\n    white-space: nowrap !important;\r\n    overflow: visible !important;\r\n    max-width: none !important;\r\n  }\r\n}\r\n\r\n/* Vue quickview removed */\r\n\r\n/* Стили для слайдера цен */\r\n\r\n/* Scoped-стили для элементов noUiSlider внутри компонента.\r\n   В глобальном CSS заменено на обычный селектор: */\r\n.noUi-connect {\r\n  background: var(--thm-base) !important;\r\n}\r\n\r\n.noUi-handle {\r\n  background: var(--thm-base);\r\n  border: 2px solid #fff;\r\n  box-shadow: 0 2px 4px rgb(0 0 0 / 10%);\r\n}\r\n\r\n.noUi-target {\r\n  border-radius: 4px;\r\n  border: 1px solid #e6e6e6;\r\n}\r\n\r\n/* Скрывать элементы с набором классов на мобильных устройствах */\r\n@media (max-width: 767px) {\r\n  .col-xl-3.col-lg-6.col-md-6.col-sm-12.mt-30.wow.fadeInU-p.animated {\r\n    display: none !important;\r\n    visibility: hidden !important;\r\n    height: 0 !important;\r\n    margin: 0 !important;\r\n    padding: 0 !important;\r\n  }\r\n}\r\n\r\n/* Стили для блока соц-ссылок в футере */\r\n.footer-brand {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin: 0 12px;\r\n}\r\n.footer-brand .brand-icon {\r\n  width: 38px;\r\n  height: 38px;\r\n  border-radius: 50%;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  overflow: hidden;\r\n  background: #ffffff;\r\n  box-shadow: 0 1px 3px rgba(0,0,0,0.12);\r\n}\r\n.footer-brand .brand-icon img {\r\n  width: 20px;\r\n  height: 20px;\r\n  display: block;\r\n}\r\n\r\n/* Hover / focus animation for footer-brand icons */\r\n.footer-brand .brand-icon {\r\n  transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease;\r\n}\r\n.footer-brand .brand-icon:focus {\r\n  outline: 2px solid rgba(0,0,0,0.08);\r\n  outline-offset: 2px;\r\n}\r\n.footer-brand .brand-icon:hover,\r\n.footer-brand .brand-icon:focus {\r\n  transform: translateY(-4px) scale(1.08);\r\n  box-shadow: 0 8px 20px rgba(0,0,0,0.18);\r\n  background-color: #f7f7f7;\r\n}\r\n.footer-brand .brand-icon img {\r\n  transition: transform 220ms cubic-bezier(.2,.9,.3,1);\r\n}\r\n.footer-brand .brand-icon:hover img,\r\n.footer-brand .brand-icon:focus img {\r\n  transform: rotate(-10deg) scale(1.02);\r\n}\r\n\r\n/* Мобильная версия: убрать боковые маргины у footer-brand */\r\n@media (max-width: 991px) {\r\n  .footer-brand.d-block.d-lg-none {\r\n    margin-left: 0 !important;\r\n    margin-right: 0 !important;\r\n    justify-content: flex-start; /* при необходимости поставить в центр: center */\r\n  }\r\n}\r\n\r\n.output-price {\r\n  margin-top: 15px;\r\n  font-size: 14px;\r\n}\r\n\r\n.filterbtn {\r\n  width: 100%;\r\n  margin-top: 15px;\r\n  padding: 8px;\r\n  background: var(--thm-base);\r\n  border: none;\r\n  color: white;\r\n  border-radius: 4px;\r\n  cursor: pointer;\r\n  transition: background 0.3s ease;\r\n}\r\n\r\n.filterbtn:hover {\r\n  background: #f5b598;\r\n}\r\n\r\n/* Красная подсветка для невалидных полей ввода цены */\r\n.is-invalid {\r\n  border-color: #dc3545 !important;\r\n  box-shadow: 0 0 0 0.15rem rgb(220 53 69 / 12%) !important;\r\n\r\n  /* Убираем иконку в конце инпута (bootstrap добавляет background-image через CSS) */\r\n  background-image: none !important;\r\n  background-repeat: no-repeat !important;\r\n  background-position: right center !important;\r\n  padding-right: 0.75rem !important;\r\n}\r\n\r\n/* Active tag styles: делаем кликнутую метку тёмной, не затрагивая заголовок h4 */\r\n.popular-tag li a.active {\r\n  background: #222; /* тёмный фон */\r\n  color: #fff !important; /* светлый текст */\r\n  padding: 6px 10px;\r\n  border-radius: 4px;\r\n  transition: background 0.15s ease, color 0.15s ease;\r\n}\r\n\r\n.popular-tag li a {\r\n  transition: background 0.15s ease, color 0.15s ease;\r\n}\r\n\r\n/* Увеличиваем внутреннюю ширину страницы только для этого компонента,\r\n   чтобы шесть блоков категорий могли влезть без изменения их размеров. */\r\n.container {\r\n  max-width: 1400px; /* увеличенная внутренняя ширина */\r\n}\r\n\r\n/* Выстраиваем список категорий в один ряд и не позволяем элементам сжиматься */\r\n.product-categories-one__inner ul {\r\n  display: flex;\r\n  gap: 20px;\r\n  flex-wrap: nowrap;\r\n  align-items: stretch;\r\n  justify-content: space-between;\r\n}\r\n\r\n.product-categories-one__inner ul li {\r\n  flex: 0 0 auto; /* фиксируем ширину по содержимому, не сжимаем */\r\n}\r\n\r\n/* Немного расширим внутренние отступы секции, чтобы страница казалась \"больше изнутри\" */\r\n.product-categories-one {\r\n  padding-left: 24px;\r\n  padding-right: 24px;\r\n}\r\n\r\n/* Гарантируем корректное отображение изображений внутри карточек категорий */\r\n.product-categories-one__inner .img-box .inner img {\r\n  display: block;\r\n  max-width: 100%;\r\n  height: auto;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .product-grid-two.list {\r\n    flex-direction: column;\r\n    gap: 14px;\r\n  }\r\n\r\n  .product-grid-two.list .product-grid-two__img {\r\n    width: 100%;\r\n    flex: none;\r\n\r\n    /* keep aspect ratio on small screens instead of fixed height */\r\n    height: auto;\r\n    aspect-ratio: 5 / 6;\r\n    overflow: hidden;\r\n  }\r\n}\r\n\r\n/* Ensure list-layout product images always follow 1000x1200 (5:6) aspect ratio\r\n   and fill the container without distortion. Placed at the end to override\r\n   earlier template/global rules. */\r\n.product-grid-two.list .product-grid-two__img {\r\n  /* width is controlled by layout (40%/60% or 80% on mobile) */\r\n  aspect-ratio: 5 / 6; /* 1000 / 1200 */\r\n  height: auto;\r\n  overflow: hidden;\r\n  display: block;\r\n}\r\n\r\n.product-grid-two.list .product-grid-two__img img,\r\n.product-grid-two.list .product-grid-two__img .first-img {\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  -o-object-fit: cover !important;\r\n     object-fit: cover !important;\r\n  display: block !important;\r\n}\r\n\r\n/* Ограничение для текста описания в списочном представлении: обрезаем и ставим многосстрочный ellipsis */\r\n.product-grid-two.list .product-grid-two-content .text {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2; /* показывать максимум 2 строки, при необходимости изменить */\r\n  line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  white-space: normal; /* разрешаем переносы строк */\r\n  word-break: break-word; /* перенос длинных слов */\r\n  overflow-wrap: anywhere;\r\n  max-width: 100%;\r\n}\r\n\r\n/* Disable hover image swap for cards marked with .no-hover-swap: keep only smooth zoom */\r\n.no-hover-swap:hover .first-img {\r\n  opacity: 1 !important;\r\n  visibility: visible !important;\r\n  transform: scale(1.06) !important;\r\n}\r\n\r\n.no-hover-swap .hover-img {\r\n  display: none !important;\r\n}\r\n\r\n.card-img-top {\r\n  max-height: 220px;\r\n  -o-object-fit: cover;\r\n     object-fit: cover;\r\n}\r\n\r\n/* Vue quickview styles removed */\r\n\r\n/* Force-hide legacy static popups so they don't show inline on the page */\r\n.product-grid__quick-view-popup { display: none !important; }\r\n\r\n/* Vue quickview styles */\r\n.vue-quickview.popup-large { max-width: 980px; width: 92%; margin: 40px auto; position: relative; border-radius: 8px; padding: 22px; box-shadow: 0 10px 30px rgb(0 0 0 / 25%); }\r\n.vue-quickview-inner.popup-row { display: flex; gap: 28px; align-items: flex-start; }\r\n.popup-left { width: 46%; display: flex; flex-direction: column; gap: 12px; }\r\n.thumbs { width: 84px; }\r\n.thumbs ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }\r\n.thumbs li { width: 72px; height: 72px; border: 1px solid #eee; padding: 6px; box-sizing: border-box; background: #fff; }\r\n.thumbs li.active { border-color: var(--thm-base); box-shadow: 0 0 0 3px rgb(247 198 176 / 8%); }\r\n.thumbs img { width: 100%; height: 100%; -o-object-fit: cover; object-fit: cover; display: block; }\r\n.main-image { flex: 1; display: flex; align-items: center; justify-content: center; }\r\n.main-image img { width: 100%; height: 420px; -o-object-fit: contain; object-fit: contain; background: #f6f6f6; border-radius: 4px; }\r\n.gallery-nav { margin-top: 18px; display: flex; gap: 16px; justify-content: flex-start; }\r\n\r\n.nav-btn {\r\n  width: 48px;\r\n  height: 48px;\r\n  border: 1px solid #e6e6e6;\r\n  background: #fff;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  font-size: 18px;\r\n  cursor: pointer;\r\n  transition: all 0.3s ease;\r\n}\r\n\r\n.nav-btn:hover {\r\n  background: var(--thm-base);\r\n  border-color: var(--thm-base);\r\n  color: white;\r\n}\r\n\r\n.popup-product-thumb.active {\r\n  border-color: var(--thm-base);\r\n  box-shadow: 0 0 0 2px rgb(247 198 176 / 50%);\r\n}\r\n\r\n.popup-product-single-image {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  min-height: 400px;\r\n}\r\n\r\n.popup-product-single-image img {\r\n  max-width: 100%;\r\n  max-height: 400px;\r\n  -o-object-fit: contain;\r\n     object-fit: contain;\r\n}\r\n.popup-right { width: 54%; padding: 6px 8px; }\r\n.popup-title { font-size: 26px; margin: 0 0 6px; font-weight: 700; }\r\n.ratting { display: flex; align-items: center; gap: 8px; margin: 6px 0; }\r\n.ratting i { color: #f4a261; margin-right: 3px; }\r\n.price h2 { color: #ff9f78; font-size: 30px; margin: 6px 0; font-weight: 700; }\r\n.price h2 del { color: #777; margin-left: 10px; font-size: 14px; font-weight: 400; }\r\n.color-varient { margin: 10px 0; }\r\n.color-varient .color-name { display: inline-block; width: 18px; height: 18px; border-radius: 50%; margin-right: 8px; border: 1px solid #eee; }\r\n\r\n.popup-right-content .ratting {\r\n  font-size: 18px;\r\n  font-weight: 700;\r\n}\r\n\r\n.popup-right-content .ratting span {\r\n  font-weight: 500;\r\n  padding-left: 10px;\r\n}\r\n\r\n.popup-right-content p.text {\r\n  font-size: 18px;\r\n  padding-top: 10px;\r\n}\r\n\r\n.popup-right-content .price {\r\n  display: flexbox;\r\n  display: flex;\r\n  align-items: center;\r\n  padding: 30px 0;\r\n}\r\n\r\n.popup-right-content .price h2 {\r\n  color: var(--thm-base);\r\n  display: flexbox;\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n.popup-right-content .price del {\r\n  padding-left: 10px;\r\n  font-size: 16px;\r\n  color: var(--thm-black);\r\n}\r\n\r\n.popup-right-content .price h6 {\r\n  font-weight: 600;\r\n  padding-left: 15px;\r\n}\r\n\r\n.popup-right-content .add-product {\r\n  padding: 14px 0 30px;\r\n}\r\n\r\n.popup-right-content .add-product h6 {\r\n  text-transform: uppercase;\r\n  font-weight: 600;\r\n  padding-bottom: 22px;\r\n}\r\n\r\n.popup-right-content .button-group {\r\n  display: flexbox;\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n.popup-right-content .button-group .btn--primary,\r\n.popup-right-content .button-group .qtySelector {\r\n  width: 200px;\r\n  height: 52px;\r\n}\r\n\r\n.popup-right-content .button-group .qtySelector {\r\n  margin-right: 30px;\r\n}\r\n\r\n.qtySelector {\r\n  display: flexbox;\r\n  display: flex;\r\n  align-items: center;\r\n  border: 1px solid var(--thm-black);\r\n  padding: 5px 20px;\r\n}\r\n\r\n.qtySelector input {\r\n  border: 0 solid rgb(255 255 255 / 0%);\r\n  box-shadow: none;\r\n  box-shadow: none;\r\n  padding: 0 0 0 40px;\r\n  font-size: 18px;\r\n  color: var(--thm-black);\r\n}\r\n\r\n.qtySelector input::input-placeholder {\r\n  color: var(--thm-black);\r\n  font-size: 18px;\r\n}\r\n\r\n.qtySelector input::-moz-placeholder {\r\n  color: var(--thm-black);\r\n  font-size: 18px;\r\n}\r\n\r\n.qtySelector input::placeholder {\r\n  color: var(--thm-black);\r\n  font-size: 18px;\r\n}\r\n\r\n.qtySelector input:input-placeholder {\r\n  color: var(--thm-black);\r\n  font-size: 18px;\r\n}\r\n\r\n.qtySelector input::input-placeholder {\r\n  color: var(--thm-black);\r\n  font-size: 18px;\r\n}\r\n\r\n.qtySelector input::-moz-placeholder {\r\n  color: var(--thm-black);\r\n  font-size: 18px;\r\n}\r\n\r\n.qtySelector input::placeholder {\r\n  color: var(--thm-black);\r\n  font-size: 18px;\r\n}\r\n\r\n.qtySelector span {\r\n  height: 30px;\r\n  width: 30px;\r\n  min-width: 30px;\r\n  display: flexbox;\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  color: var(--thm-black);\r\n  background: var(--thm-white);\r\n  line-height: 0px;\r\n  font-size: 18px;\r\n  font-weight: 500;\r\n}\r\n\r\n.qtySelector span:hover {\r\n  background: var(--thm-base);\r\n  color: var(--thm-white);\r\n}\r\n.payment-method { margin-top: 18px; display: flex; gap: 12px; align-items: center; justify-content: flex-start; }\r\n.payment-method img { height: 28px; }\r\n.vue-quickview-overlay { position: fixed; left: 0; top: 0; right: 0; bottom: 0; background: rgb(0 0 0 / 55%); display: flex; align-items: center; justify-content: center; z-index: 99999; }\r\n\r\n.noUi-connect {\r\n  background: var(--thm-base) !important;\r\n}\r\n\r\n.noUi-handle {\r\n  background: var(--thm-base);\r\n  border: 2px solid #fff;\r\n  box-shadow: 0 2px 4px rgb(0 0 0 / 10%);\r\n}\r\n\r\n.noUi-target {\r\n  border-radius: 4px;\r\n  border: 1px solid #e6e6e6;\r\n}\r\n\r\n.output-price {\r\n  margin-top: 15px;\r\n  font-size: 14px;\r\n}\r\n\r\n.filterbtn {\r\n  width: 100%;\r\n  margin-top: 15px;\r\n  padding: 8px;\r\n  background: var(--thm-base);\r\n  border: none;\r\n  color: white;\r\n  border-radius: 4px;\r\n  cursor: pointer;\r\n  transition: background 0.3s ease;\r\n}\r\n\r\n.filterbtn:hover {\r\n  background: #f5b598;\r\n}\r\n\r\n/* Active tag styles: делаем кликнутую метку тёмной, не затрагивая заголовок h4 */\r\n.popular-tag li a.active {\r\n  background: #222; /* тёмный фон */\r\n  color: #fff !important; /* светлый текст */\r\n  padding: 6px 10px;\r\n  border-radius: 4px;\r\n  transition: background 0.15s ease, color 0.15s ease;\r\n}\r\n\r\n.popular-tag li a {\r\n  transition: background 0.15s ease, color 0.15s ease;\r\n}\r\n\r\n/* Ensure slick-inserted arrow icons use the flaticon font from global style.css */\r\n.arrow-back.slick-arrow i[class^=\"flaticon-\"],\r\n.arrow-back.slick-arrow i[class*=\" flaticon-\"],\r\n.arrow-next.slick-arrow i[class^=\"flaticon-\"],\r\n.arrow-next.slick-arrow i[class*=\" flaticon-\"] {\r\n  font-family: flaticon !important;\r\n  font-style: normal;\r\n  font-weight: normal !important;\r\n  font-variant: normal;\r\n  text-transform: none;\r\n  line-height: 1;\r\n  -webkit-font-smoothing: antialiased;\r\n  -moz-osx-font-smoothing: grayscale;\r\n  display: inline-block;\r\n}\r\n\r\n/* Ensure flaticon pseudo-icons are centered inside their container */\r\ni[class^=\"flaticon-\"],\r\ni[class*=\" flaticon-\"] {\r\n  position: relative !important;\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n}\r\ni[class^=\"flaticon-\"]:before,\r\ni[class*=\" flaticon-\"]:before {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  line-height: 1 !important;\r\n  text-align: center !important;\r\n}\r\n\r\n/* Make icon visible and sized inside the arrow buttons */\r\n.arrow-back.slick-arrow i,\r\n.arrow-next.slick-arrow i { font-size: 18px; color: inherit; }\r\n\r\n/* Унифицируем все изображения на странице товара: 3:4 (width:height = 3:4), max-width:100% */\r\n.single-product-box .single-item,\r\n.navholder .single-item,\r\n.product-slicknav .single-item {\r\n  aspect-ratio: 4 / 3;\r\n  width: 100%;\r\n  max-width: 100%;\r\n  overflow: hidden;\r\n  display: block;\r\n}\r\n\r\n.single-product-box .single-item img,\r\n.navholder .single-item img,\r\n.product-slicknav .single-item img {\r\n  width: 100%;\r\n  height: 100%;\r\n  max-width: 100%;\r\n  -o-object-fit: cover;\r\n     object-fit: cover; /* crop and fill */\r\n  -o-object-position: center center;\r\n     object-position: center center;\r\n  display: block;\r\n}\r\n\r\n/* Ensure thumbnails in nav also keep the same aspect ratio */\r\n.product-slicknav .single-item { box-sizing: border-box; }\r\n\r\n/* Fallback for older browsers: set explicit height for very narrow screens if needed */\r\n@supports not (aspect-ratio: 4/3) {\r\n  .single-product-box .single-item,\r\n  .navholder .single-item,\r\n  .product-slicknav .single-item { height: calc((100vw) * 4 / 3); }\r\n}\r\n\r\n/* Ensure similar products use zoom-only when marked */\r\n.no-hover-swap:hover .first-img { transform: scale(1.06) !important; opacity: 1 !important; visibility: visible !important; }\r\n.no-hover-swap .hover-img { display: none !important; }\r\n.no-hover-swap a.d-block::before,\r\n.no-hover-swap a.d-block::after { display: none !important; content: \"\" !important; background: transparent !important; }\r\n\r\n/* Fix: гарантируем корректное отображение стрелок slick (и совместимость с классами arrow-back/arrow-next) */\r\n.arrow-back.slick-arrow,\r\n.slick-prev {\r\n  background: #fff;\r\n  border: 1px solid #e6e6e6;\r\n  width: 40px;\r\n  height: 40px;\r\n  border-radius: 50%;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  box-shadow: 0 2px 6px rgb(0 0 0 / 6%);\r\n  color: #333;\r\n}\r\n\r\n.arrow-next.slick-arrow,\r\n.slick-next {\r\n  background: #fff;\r\n  border: 1px solid #e6e6e6;\r\n  width: 40px;\r\n  height: 40px;\r\n  border-radius: 50%;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  box-shadow: 0 2px 6px rgb(0 0 0 / 6%);\r\n  color: #333;\r\n}\r\n\r\n.arrow-back.slick-arrow:hover,\r\n.arrow-next.slick-arrow:hover,\r\n.slick-prev:hover,\r\n.slick-next:hover {\r\n  background: var(--thm-base);\r\n  border-color: var(--thm-base);\r\n  color: #fff;\r\n}\r\n\r\n.slick-disabled,\r\n.arrow-back.slick-disabled,\r\n.arrow-next.slick-disabled {\r\n  opacity: 0.45 !important;\r\n  pointer-events: none !important;\r\n}\r\n\r\n/* Ограничиваем ширину и поведение .catagory-slider чтобы не растягивался */\r\n.catagory-slider {\r\n  max-width: 1200px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.catagory-slider .products-grid-one {\r\n  box-sizing: border-box;\r\n  padding: 6px;\r\n}\r\n\r\n.catagory-slider img {\r\n  width: 100%;\r\n  height: auto;\r\n  display: block;\r\n}\r\n\r\n/* Mobile: показываем стрелки Slick под слайдером, как в .reviewOneSlider */\r\n@media (max-width: 768px) {\r\n  .slick-slider {\r\n    position: relative !important;\r\n    padding-bottom: 50px !important; /* отступ под стрелки, как в reviewOneSlider */\r\n    overflow: visible !important;\r\n  }\r\n\r\n  /* Разрешаем .slick-list не обрезать элементы вне области (стрелки под слайдером) */\r\n  .slick-slider .slick-list {\r\n    overflow: visible !important;\r\n  }\r\n\r\n  .slick-slider .arrow-back.slick-arrow,\r\n  .slick-slider .arrow-next.slick-arrow {\r\n    display: inline-flex !important;\r\n    position: absolute !important;\r\n    bottom: 0 !important; /* располагаем по линии нижнего паддинга */\r\n    width: 40px !important;\r\n    height: 40px !important;\r\n    border-radius: 50% !important;\r\n    background: #fff !important;\r\n    border: 1px solid #e6e6e6 !important;\r\n    align-items: center;\r\n    justify-content: center;\r\n    box-shadow: 0 2px 6px rgb(0 0 0 / 6%) !important;\r\n    color: #333 !important;\r\n    transform: translateX(-50%) !important;\r\n    z-index: 1100 !important; /* выше фиксированного хедера (1050) */\r\n  }\r\n\r\n  .slick-slider .arrow-next.slick-arrow { left: calc(50% + 15px) !important; top: unset !important; }\r\n  .slick-slider .arrow-back.slick-arrow { left: calc(50% - 55px) !important; top: unset !important; }\r\n\r\n  .slick-slider .arrow-back.slick-arrow i,\r\n  .slick-slider .arrow-next.slick-arrow i { font-size: 18px; color: inherit; }\r\n}\r\n\r\n/* Force-show arrows on mobile even when slick marks them as hidden (slick-hidden) */\r\n@media (max-width: 768px) {\r\n  .slick-arrow.slick-hidden {\r\n    display: inline-flex !important;\r\n    opacity: 1 !important;\r\n    pointer-events: auto !important;\r\n    visibility: visible !important;\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  /* Унификация: расположение и внешний вид стрелок снизу по центру для всех слайдеров (только мобильные) */\r\n  .slick-prev, .slick-next, .arrow-back.slick-arrow, .arrow-next.slick-arrow, .owl-prev, .owl-next {\r\n    position: absolute !important;\r\n    bottom: 0 !important;\r\n    top: unset !important;\r\n    width: 40px !important;\r\n    height: 40px !important;\r\n    border-radius: 50% !important;\r\n    background: #fff !important;\r\n    border: 1px solid #e6e6e6 !important;\r\n    display: inline-flex !important;\r\n    align-items: center !important;\r\n    justify-content: center !important;\r\n    box-shadow: 0 2px 6px rgba(0,0,0,0.06) !important;\r\n    color: #333 !important;\r\n    transform: translateX(-50%) !important;\r\n    z-index: 1200 !important;\r\n    font-size: 0 !important; /* hide textual fallback */\r\n    line-height: 0 !important;\r\n    overflow: visible !important;\r\n  }\r\n\r\n  /* Left/Right placement — центр снизу */\r\n  .slick-prev, .arrow-back.slick-arrow, .owl-prev { left: calc(50% - 55px) !important; }\r\n  .slick-next, .arrow-next.slick-arrow, .owl-next { left: calc(50% + 15px) !important; }\r\n\r\n  /* Скрываем оригинальные <i> если они пустые, и используем псевдоэлемент для стрелки */\r\n  /* Показываем flaticon-иконки внутри кнопок на мобильных и скрываем CSS-псевдоэлементы */\r\n  .slick-prev i, .slick-next i, .arrow-back.slick-arrow i, .arrow-next.slick-arrow i, .owl-prev i, .owl-next i {\r\n    display: inline-block !important;\r\n    font-family: flaticon !important;\r\n    font-style: normal;\r\n    font-weight: normal !important;\r\n    font-variant: normal;\r\n    text-transform: none;\r\n    line-height: 1;\r\n    -webkit-font-smoothing: antialiased;\r\n    -moz-osx-font-smoothing: grayscale;\r\n    font-size: 18px !important;\r\n    color: inherit !important;\r\n  }\r\n\r\n  /* Force correct color/font in container.auto-container where inherited color may hide icon */\r\n  .container.auto-container .slick-prev i,\r\n  .container.auto-container .slick-next i,\r\n  .container.auto-container .arrow-back.slick-arrow i,\r\n  .container.auto-container .arrow-next.slick-arrow i {\r\n    display: inline-block !important;\r\n    font-family: flaticon !important;\r\n    font-size: 18px !important;\r\n    color: #333 !important; /* ensure visible */\r\n    -webkit-font-smoothing: antialiased;\r\n    -moz-osx-font-smoothing: grayscale;\r\n  }\r\n\r\n  /* Ensure mobile menus are above slider arrows without changing button positions */\r\n  .menu-nav, .mobile-menu {\r\n    position: relative;\r\n    z-index: 99999 !important;\r\n  }\r\n\r\n  /* Keep slick arrows visually below menus on mobile (positions unchanged) */\r\n  .slick-prev, .slick-next, .arrow-back.slick-arrow, .arrow-next.slick-arrow {\r\n    z-index: 5 !important;\r\n  }\r\n\r\n  .slick-prev::before, .arrow-back.slick-arrow::before, .owl-prev::before,\r\n  .slick-next::before, .arrow-next.slick-arrow::before, .owl-next::before {\r\n    display: none !important;\r\n    content: none !important;\r\n  }\r\n\r\n  /* Hover state */\r\n  .slick-prev:hover, .slick-next:hover, .arrow-back.slick-arrow:hover, .arrow-next.slick-arrow:hover, .owl-prev:hover, .owl-next:hover {\r\n    background: var(--thm-base) !important;\r\n    border-color: var(--thm-base) !important;\r\n    color: #fff !important;\r\n  }\r\n\r\n}\r\n\r\n/* Убедимся, что slick инициализирует слайды корректно внутри flex-контейнера */\r\n.catagory-slider .slick-list {\r\n  overflow: hidden;\r\n}\r\n\r\n.catagory-slider .slick-slide {\r\n  display: block;\r\n}\r\n\r\n/* Отступы перед кнопками: Add to Cart (btn--primary style2) и Buy It Now */\r\n.btn--primary.style2 {\r\n  margin-top: 16px;\r\n}\r\n\r\n/* На странице избранного убираем отступ сверху у кнопок \"Добавить в корзину\" */\r\n.wishlist .btn--primary.style2 {\r\n  margin-top: 0 !important;\r\n}\r\n\r\n.shop-details-top-buy-now-btn {\r\n  margin-top: 16px;\r\n}\r\n\r\n/* Одинаковые отступы и выравнивание влево для блоков описания и характеристик */\r\n.product-drescription {\r\n  box-sizing: border-box;\r\n  width: 100%;\r\n}\r\n\r\n.product-drescription .description-block,\r\n.product-drescription .content-block {\r\n  box-sizing: border-box;\r\n\r\n  /* точные отступы: сверху 23px, слева 20px; остальные отступы — 0 */\r\n  padding-top: 12px;\r\n  padding-left: 10px;\r\n  padding-right: 0;\r\n  padding-bottom: 0;\r\n  margin: 0 !important; /* убираем все внешние отступы */\r\n  text-align: left; /* выравнивание текста влево */\r\n}\r\n\r\n/* Если внутри используются общие заголовки с центровкой, переопределим их для этих блоков */\r\n.product-drescription .section-title,\r\n.product-drescription h3,\r\n.product-drescription h4 {\r\n  text-align: left !important;\r\n  margin-top: 0;\r\n}\r\n\r\n/* Точные правила для параграфов и контента (включая v-html .product-content) */\r\n.product-drescription .description-block p,\r\n.product-drescription .content-block p,\r\n.product-drescription .content-block .product-content {\r\n  padding-top: 12px;\r\n  padding-left: 10px;\r\n  padding-right: 0;\r\n  padding-bottom: 0;\r\n  margin: 0 !important;\r\n  text-align: left;\r\n}\r\n.order-card { background: #fff; border: 1px solid #eee; padding: 16px; border-radius: 6px; }\r\n.order-header h3 { margin: 0 0 8px; }\r\n.order-meta p { margin: 4px 0; }\r\n.order-items ul { margin: 8px 0 0 18px; }\r\n.card-header .btn { margin-right: 8px; }\r\n.privacy-policy .content h3 { margin-bottom: 1rem; }\r\n.privacy-policy .content h4 { margin-top: 1.25rem; margin-bottom: 0.5rem; }\r\n.privacy-policy .content p { margin-bottom: 0.75rem; }\r\n\r\n.profile-tab {\r\n  display: block;\r\n}\r\n\r\n.tabs-content__single.profile-tab {\r\n  margin-top: 0;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  .my-account-page {\r\n    overflow-x: hidden !important;\r\n  }\r\n\r\n  .my-account-page .row {\r\n    flex-direction: column !important;\r\n  }\r\n\r\n  .my-account-page .col-xl-3.col-lg-4 {\r\n    order: -1 !important;\r\n    width: 100% !important;\r\n    max-width: 100% !important;\r\n    box-sizing: border-box !important;\r\n    padding-bottom: 20px !important;\r\n  }\r\n\r\n  .my-account-page .col-lg-7 {\r\n    order: 0 !important;\r\n    width: 100% !important;\r\n    max-width: 100% !important;\r\n    box-sizing: border-box !important;\r\n  }\r\n\r\n  .my-account-page .col-xl-3.col-lg-4,\r\n  .my-account-page .col-lg-7 {\r\n    padding-left: 15px !important;\r\n    padding-right: 15px !important;\r\n  }\r\n\r\n  .my-account-page .d-flex.align-items-start > .nav.my-account-page__menu {\r\n    margin-left: 0 !important;\r\n    margin-right: 0 !important;\r\n    max-width: 100% !important;\r\n    padding: 26px !important;\r\n    box-sizing: border-box !important;\r\n  }\r\n\r\n  .my-account-page .my-account-page__menu {\r\n    max-width: 100% !important;\r\n  }\r\n\r\n  .tabs-content__single,\r\n  .tabs-content__single.profile-tab {\r\n    margin-left: 0 !important;\r\n  }\r\n}\r\n\r\n.profile-card {\r\n  background: #fff;\r\n  border: 1px solid #ececec;\r\n  padding: 26px 26px 22px;\r\n  border-radius: 4px;\r\n}\r\n\r\n.profile-card__title {\r\n  font-size: 20px;\r\n  font-weight: 600;\r\n  margin: 0 0 12px;\r\n}\r\n\r\n/* Заголовки внутренних блоков (Смена пароля / Смена электронной почты) */\r\n.profile-card h5 {\r\n  font-weight: 600;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.profile-card__title span {\r\n  font-weight: 700;\r\n  margin-right: 8px;\r\n}\r\n\r\n.profile-card__subtitle {\r\n  font-size: 14px;\r\n  color: #6b6b6b;\r\n  margin: 0 0 18px;\r\n  line-height: 1.5;\r\n}\r\n\r\n.profile-card__form {\r\n  padding-top: 6px;\r\n}\r\n\r\n.profile-empty-note {\r\n  color: #8a8a8a;\r\n  font-size: 13px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.profile-success-note {\r\n  color: #0b7a3e;\r\n  font-size: 13px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.form-grid {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 14px;\r\n}\r\n\r\n.user-settings__input__T2Rw {\r\n  margin: 0;\r\n}\r\n\r\n.user-settings__buttons_container__RRQl {\r\n  display: block;\r\n}\r\n\r\n/* Smooth underline for active slick dot in banner-slide3 */\r\n.banner-slide3 {\r\n  position: relative; /* ensure we can absolutely position dots */\r\n}\r\n\r\n/* Place dots container at the very bottom of the banner */\r\n.banner-slide3 .slick-dots {\r\n  position: absolute;\r\n  left: 0;\r\n  right: 0;\r\n  bottom: 0; /* pinned to banner bottom */\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 0;\r\n  margin: 0;\r\n  z-index: 10;\r\n}\r\n\r\n.banner-slide3 .slick-dots li {\r\n  margin: 0 6px; /* keep spacing between dots */\r\n}\r\n\r\n.banner-slide3 .slick-dots button {\r\n  position: relative;\r\n  padding-bottom: 0; /* no extra bottom gap */\r\n  border-bottom: 0; /* ensure default border-bottom does not interfere */\r\n  background: transparent;\r\n}\r\n\r\n/* underline is drawn slightly below the dots and will be pinned to banner bottom\r\n   because .slick-dots is positioned at bottom:0 */\r\n.banner-slide3 .slick-dots button::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  left: 5px; /* inset from left so left side is shorter */\r\n  right: 0; /* keep right edge flush */\r\n  bottom: -9px; /* push underline further down (3px more) */\r\n  width: 0;\r\n  height: 1px;\r\n  background: #000;\r\n  opacity: 0;\r\n  transition: width 300ms ease, opacity 300ms ease;\r\n}\r\n\r\n.banner-slide3 .slick-dots li.slick-active button::after {\r\n  width: calc(100% - 2px); /* right edge stays, left is inset by 2px */\r\n  opacity: 1;\r\n}\r\n\r\n/* Ensure no abrupt border-bottom remains on active button */\r\n.banner-slide3 .slick-dots li.slick-active button {\r\n  border-bottom: 0 !important;\r\n}\r\n\r\n.user-settings__include_container__RcrB {\r\n  display: block;\r\n}\r\n\r\n.base-ui-input-row__1jwn {\r\n  position: relative;\r\n  font-family: 'Inter', sans-serif;\r\n  box-sizing: border-box;\r\n  word-break: break-word;\r\n}\r\n\r\n.base-ui-input-row__label__T7rC {\r\n  display: block;\r\n  font-size: 13px;\r\n  color: #9b9b9b;\r\n  margin-bottom: 6px;\r\n}\r\n\r\n.base-ui-input-row__input-container__8-6K {\r\n  display: block;\r\n}\r\n\r\n.base-ui-input-row__input__-AGe {\r\n  width: 100%;\r\n  min-height: 48px; /* allow input to grow and avoid clipping descenders */\r\n  background: #f3f3f3;\r\n  border-radius: 8px;\r\n  /* keep layout stable: reserve border space and animate border-color */\r\n  border: 2px solid transparent;\r\n  padding: 12px 15px; /* slightly reduced vertical padding to ensure room for text */\r\n  color: #707070;\r\n  box-sizing: border-box;\r\n  line-height: 1.2; /* prevent letters from being cut off */\r\n  outline: none;\r\n  transition: border-color 0.22s ease;\r\n}\r\n\r\n.base-ui-input-row__input__-AGe::-moz-placeholder {\r\n  color: #9d9d9d;\r\n}\r\n\r\n.base-ui-input-row__input__-AGe::placeholder {\r\n  color: #9d9d9d;\r\n}\r\n\r\n.phone-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.phone-row .base-ui-input-row__input__-AGe {\r\n  flex: 1;\r\n}\r\n\r\n/* Перенесено из resources/js/Pages/Main/Show.vue: обеспечить, что 'Категория' и 'Тег' идут в столбик */\r\n.shop-details-top-category-tags .show-inline-1,\r\n.shop-details-top-category-tags .show-inline-2 {\r\n  display: block !important;\r\n  width: 100% !important;\r\n  clear: both !important;\r\n}\r\n.shop-details-top-category-tags .show-inline-2 {\r\n  margin-top: 6px !important;\r\n}\r\n\r\n.base-ui-input-row__input-container__8-6K {\r\n  position: relative;\r\n}\r\n\r\n/* Переопределение шрифтов для AdminLTE и Bootstrap на Inter */\r\nbody,\r\n.adminlte-body,\r\n.main-sidebar,\r\n.content-wrapper,\r\n.main-header,\r\n.main-footer,\r\n.card,\r\n.btn,\r\n.form-control,\r\n.table,\r\n.nav-link,\r\n.dropdown-item,\r\n.badge,\r\n.alert,\r\n.modal-content,\r\n.popover,\r\n.tooltip {\r\n  font-family: 'Inter', sans-serif !important;\r\n}\r\n\r\n\r\n\r\n/* Новый стиль: зелёная обводка для валидных input в профиле */\r\n.base-ui-input-row__input__-valid {\r\n  border: 2px solid var(--thm-success) !important;\r\n  /* remove shadows — only visible border */\r\n  box-shadow: none !important;\r\n  transition: border-color 0.12s ease;\r\n}\r\n\r\n.password-toggle {\r\n  position: absolute;\r\n  right: 12px;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n  background: transparent;\r\n  border: none;\r\n  padding: 0 6px 0 0; /* небольшое пространство слева от иконки */\r\n  margin: 0;\r\n  font-size: 16px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n  color: #6b6b6b;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end; /* прижать содержимое (иконку) к правому краю */\r\n  width: auto; /* не захватывать лишнее пространство */\r\n}\r\n\r\n.password-toggle:focus {\r\n  outline: none;\r\n}\r\n\r\n/* Если иконка внутри кнопки центрировалась по ширине, теперь прижата вправо */\r\n.profile-card .password-toggle .flaticon-eye {\r\n  margin: 0;\r\n  display: inline-block;\r\n}\r\n\r\n/* Styled framed message (green) for success messages that reuse the error-message block classes */\r\n.error-message-block__7-j-.form-entry-or-registry__error__94ie {\r\n  color: #0b7a3e;\r\n  background: #eaf7ef;\r\n  border: 1px solid #cdebd3;\r\n  padding: 10px 12px;\r\n  border-radius: 6px;\r\n  font-size: 13px;\r\n}\r\n\r\n.error-message-block__7-j-.form-entry-or-registry__error__94ie ul {\r\n  margin: 0;\r\n  padding-left: 18px;\r\n}\r\n\r\n.error-message-block__7-j-.form-entry-or-registry__error__94ie li {\r\n  list-style: disc;\r\n}\r\n\r\n.profile-actions {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  gap: 18px;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  .profile-actions {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 12px;\r\n  }\r\n\r\n  .profile-actions__save {\r\n    width: 100%;\r\n  }\r\n\r\n  .profile-actions__delete {\r\n    text-align: center;\r\n  }\r\n}\r\n\r\n.profile-actions__save {\r\n  flex: 1 1 auto;\r\n}\r\n\r\n.save-btn {\r\n  width: 100%;\r\n  padding: 12px 18px;\r\n}\r\n\r\n.profile-actions__delete {\r\n  flex: 0 0 auto;\r\n}\r\n\r\n.delete-profile {\r\n  color: #d0021b;\r\n  font-size: 13px;\r\n  text-decoration: none;\r\n}\r\n\r\n.delete-profile:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.save-btn[disabled] {\r\n  opacity: 0.6;\r\n  cursor: default;\r\n}\r\n\r\n/* Orders styling */\r\n.orders-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 24px;\r\n}\r\n\r\n.order-item {\r\n  border: 1px solid #e0e0e0;\r\n  border-radius: 8px;\r\n  padding: 20px;\r\n  background: #f9f9f9;\r\n}\r\n\r\n.order-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 16px;\r\n  padding-bottom: 12px;\r\n  border-bottom: 1px solid #e0e0e0;\r\n}\r\n\r\n.order-number {\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  margin: 0;\r\n  color: #333;\r\n}\r\n\r\n.order-date {\r\n  font-size: 13px;\r\n  color: #999;\r\n}\r\n\r\n.order-content {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.order-item-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n}\r\n\r\n.order-item-row.with-line {\r\n  border-bottom: 1px solid #e0e0e0;\r\n  padding-bottom: 16px;\r\n}\r\n\r\n/* Highlight expanded order: make header line thicker */\r\n.order-item.expanded-order {\r\n  border: 2px solid #000;\r\n  padding: 19px; /* compensate for thicker border to avoid layout jump */\r\n  border-radius: 8px;\r\n}\r\n\r\n.order-item.expanded-order .order-header .order-number {\r\n  font-weight: 700;\r\n}\r\n\r\n.order-item-image {\r\n  width: 80px;\r\n  height: 80px;\r\n  -o-object-fit: cover;\r\n     object-fit: cover;\r\n  border-radius: 6px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.order-item-image-placeholder {\r\n  width: 80px;\r\n  height: 80px;\r\n  background-color: #f0f0f0;\r\n  border-radius: 6px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n/* Mobile: убрать верхний margin у .shop-grid-page-top-info .left-box p (страница /products) */\r\n@media (max-width: 767px) {\r\n  .shop-grid-page-top-info .left-box p {\r\n    margin-top: 0 !important;\r\n  }\r\n}\r\n\r\n/* Mobile: задать padding-top для .pt-60 как 25px */\r\n@media (max-width: 767px) {\r\n  .pt-60 {\r\n    padding-top: 25px !important;\r\n  }\r\n}\r\n\r\n/* Mobile: задать padding-bottom для .pb-120 как 50px */\r\n@media (max-width: 767px) {\r\n  .pb-120 {\r\n    padding-bottom: 50px !important;\r\n  }\r\n}\r\n.order-item-info {\r\n  flex: 1;\r\n}\r\n\r\n.order-item-name {\r\n  font-size: 14px;\r\n  color: #333;\r\n  margin: 0;\r\n  font-weight: 500;\r\n  word-break: break-word;\r\n  line-height: 1.5;\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n}\r\n\r\n.order-item-price {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: flex-end;\r\n  gap: 8px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.price {\r\n  font-size: 18px;\r\n  font-weight: 600;\r\n  color: #ff6b35;\r\n}\r\n\r\n.btn-view {\r\n  padding: 8px 24px;\r\n  border: 1px solid #333;\r\n  background: white;\r\n  color: #333;\r\n  border-radius: 4px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n  transition: all 0.3s ease;\r\n}\r\n\r\n.btn-view:hover {\r\n  background: #333;\r\n  color: white;\r\n}\r\n\r\n/* Collapsible details */\r\n.order-details {\r\n  max-height: 0;\r\n  overflow: hidden;\r\n  transition: max-height 0.32s ease, opacity 0.28s ease;\r\n  opacity: 0;\r\n  padding-top: 0;\r\n}\r\n\r\n.order-details.expanded {\r\n  max-height: 2000px; /* large enough to show content */\r\n  opacity: 1;\r\n  padding-top: 12px;\r\n}\r\n\r\n.order-products-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.order-product {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 12px;\r\n  background: #fff;\r\n  border: 1px solid #eee;\r\n  border-radius: 6px;\r\n}\r\n\r\n.order-product-img {\r\n  width: 64px;\r\n  height: 64px;\r\n  -o-object-fit: cover;\r\n     object-fit: cover;\r\n  border-radius: 6px;\r\n  flex-shrink: 0;\r\n}\r\n.order-product-meta { flex: 1; }\r\n.order-product-name { font-weight: 600; color: #333; margin-bottom: 6px; }\r\n.order-product-qty { color: #777; font-size: 13px; }\r\n.order-product-sum { font-weight: 700; color: #ff6b35; }\r\n.order-comment { margin-top: 8px; color: #444; }\r\n.order-comment-text { margin-top: 6px; padding: 10px; background: #fff; border-radius: 6px; border: 1px solid #eee; }\r\n.order-total { display: flex; align-items: center; gap: 12px; margin-top: 12px; font-weight: 700; }\r\n\r\n/* Equalize heights of columns inside .core-features:\r\n   make the row a flex container and columns stretch to tallest.\r\n   Each column's immediate hild will expand to fill height. */\r\n.core-features .row {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: stretch;\r\n}\r\n.core-features .row > [class*=\"col-\"] {\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n.core-features .row > [class*=\"col-\"] > * {\r\n  flex: 1 1 auto;\r\n}\r\n\r\n/* Keep responsive stacking on small screens: allow columns to be full-width */\r\n@media (max-width: 767.98px) {\r\n  .core-features .row {\r\n    display: block;\r\n  }\r\n  .core-features .row > [class*=\"col-\"] {\r\n    display: block;\r\n  }\r\n}\r\n\r\n/* Remove bottom margin and set padding-bottom:60 for .core-features with utilities */\r\n.core-features.pt-120.mb-60.overflow-hidden {\r\n  margin-bottom: 0 !important;\r\n  padding-bottom: 60px !important;\r\n}\r\n.order-total-sum { color: #ff6b35; }\r\n\r\n/* Force stacking for Category / Tag on product page (very high specificity) */\r\nbody.page-product-show ul.shop-details-top-category-tags > li.show-inline-1,\r\nbody.page-product-show ul.shop-details-top-category-tags > li.show-inline-2 {\r\n  display: block !important;\r\n  width: 100% !important;\r\n  clear: both !important;\r\n}\r\nbody.page-product-show ul.shop-details-top-category-tags > li.show-inline-2 {\r\n  margin-top: 6px !important;\r\n}\r\n\r\n/* Mobile padding for specific column class */\r\n@media (max-width: 991px) {\r\n  .col-xl-8.col-lg-8.col-md-12.col-sm-12 {\r\n    padding-bottom: 20px !important;\r\n  }\r\n}\r\n\r\n/* Hide the index overlay specifically (don't use global index-inline-4) */\r\n#overlay.index-inline-4,\r\n.loder .index-inline-4 {\r\n  display: none !important;\r\n}\r\n\r\n/* Styles moved from resources/js/Pages/Main/Faq.vue (scoped) */\r\n.faq-inline-1{margin-top:6px}\r\n\r\n/* Styles moved from resources/js/Pages/Main/Index.vue (scoped) */\r\n\r\n.index-inline-3{opacity:1;visibility:visible;}\r\n.index-inline-4{/* keep default width where used; specific hiding moved below */ width: auto;}\r\n\r\n/* Styles moved from resources/js/Pages/Main/Products.vue (scoped) */\r\n.products-inline-1{margin-left:16px;}\r\n.products-inline-2{flex:1}\r\n.products-inline-3{flex:1}\r\n.products-inline-4{opacity:1;visibility:visible;}\r\n.products-inline-5{opacity:1;visibility:visible;}\r\n.products-inline-6{margin-top:6px;}\r\n.products-inline-7{margin-top:6px;}\r\n\r\n@media (max-width: 991px) {\r\n  .form-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .order-item-row {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n\r\n  .order-item-price {\r\n    align-items: center;\r\n  }\r\n}\r\n\r\n.wishlist-table-box .wishlist-table-outer {\r\n  width: 100%;\r\n  overflow-x: auto;\r\n}\r\n\r\n/* Изменить фон только для секции с классом \"catagory4 pt-60 pb-60\" на главной странице */\r\n.catagory4.pt-60.pb-60 .content-wrapper,\r\n.catagory4.pt-60.pb-60 .content {\r\n  background: #00000010 !important;\r\n}\r\n\r\n.wishlist-table-box .wishlist-table {\r\n  width: 100%;\r\n  min-width: 991px;\r\n}\r\n\r\n.wishlist-header {\r\n  border: 1px solid #eee;\r\n}\r\n\r\n.wishlist-table tbody {\r\n  position: relative;\r\n  border: 1px solid #eee;\r\n  border-top: 0;\r\n  border-bottom: 0;\r\n}\r\n\r\n.wishlist-table tbody tr {\r\n  border-bottom: 1px solid #eee;\r\n}\r\n\r\n.wishlist-table tbody .wishlist-thumb {\r\n  max-width: 100px;\r\n}\r\n\r\n.wishlist-table tbody tr .instock {\r\n  position: relative;\r\n  display: inline-block;\r\n  font-size: 12px;\r\n  background-color: var(--thm-base);\r\n  color: #fff;\r\n  text-transform: uppercase;\r\n  padding: 4px 13px;\r\n}\r\n\r\n.wishlist-table tbody .remove {\r\n  cursor: pointer;\r\n}\r\n\r\n.wishlist-table tbody tr td {\r\n  font-size: 16px;\r\n  font-weight: 500;\r\n  padding: 30px 5px;\r\n  color: #555;\r\n}\r\n\r\n.wishlist-header tr th {\r\n  color: var(--thm-gray);\r\n  font-size: 15px;\r\n  font-weight: 400;\r\n  padding: 17px 5px;\r\n  vertical-align: middle;\r\n}\r\n\r\n@media (min-width: 1200px) {\r\n  .wishlist-table tbody tr td {\r\n    padding: 30px 15px;\r\n  }\r\n\r\n  .wishlist-header tr th {\r\n    padding: 17px 15px;\r\n  }\r\n}\r\n\r\n@media (min-width: 1200px) {\r\n  .wishlist-table tbody tr td {\r\n    padding: 30px;\r\n  }\r\n\r\n  .wishlist-header tr th {\r\n    padding: 17px 30px;\r\n  }\r\n}\r\n\r\n/* Ensure wishlist thumbnail images are uniform */\r\n.wishlist-table tbody .wishlist-thumb img {\r\n  width: 96px;\r\n  height: 96px;\r\n  -o-object-fit: cover;\r\n     object-fit: cover;\r\n  display: block;\r\n  border-radius: 6px;\r\n}\r\n\r\n/* Truncate long product names to keep table row height stable */\r\n.product-name {\r\n  display: inline-block;\r\n  max-width: 250px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  vertical-align: middle;\r\n}\r\n\r\n.product-name a {\r\n  display: inline-block;\r\n  max-width: 100%;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n/* Thumbnail gallery for product show page */\r\n.navholder {\r\n  margin-top: 12px;\r\n}\r\n.product-slicknav .slick-slide {\r\n  padding: 0 5px;\r\n  box-sizing: border-box;\r\n}\r\n.product-slicknav .thumbnail-item {\r\n  width: 90px;\r\n  height: 90px;\r\n  border-radius: 8px;\r\n  overflow: hidden;\r\n  flex: 0 0 auto;\r\n  cursor: pointer;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;\r\n  background: #fff;\r\n}\r\n.product-slicknav .thumbnail-item img {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: cover;\r\n     object-fit: cover;\r\n  display: block;\r\n}\r\n\r\n/* Sticky top header for mobile: фиксируем хедер и добавляем отступ для контента.\r\n   - Правила применяются на экранах <= 992px (мобильные/планшет).\r\n   - Отступ содержимого задаётся через CSS-переменную `--mobile-header-height`.\r\n     По умолчанию 64px, можно менять в стилях или с помощью JS (ниже добавлен скрипт).\r\n*/\r\n/* Увеличенный запас по умолчанию, чтобы избежать перекрытия до выполнения JS */\r\n:root { --mobile-header-height: 40px; --header-height: var(--mobile-header-height); }\r\n\r\n@media (max-width: 992px) {\r\n  header,\r\n  .main-header,\r\n  .site-header,\r\n  .top-header,\r\n  .header,\r\n  .header-style-3 .mobile-menu {\r\n    position: fixed !important;\r\n    top: 0;\r\n    left: 0;\r\n    right: 0;\r\n    width: 100%;\r\n    z-index: 1050 !important;\r\n    transform: translateZ(0);\r\n    box-shadow: 0 6px 20px rgba(0,0,0,0.08);\r\n    backdrop-filter: blur(4px);\r\n    background: var(--thm-white) !important;\r\n    transition: transform 0.28s ease, opacity 0.28s ease, background-color 0.28s ease;\r\n    will-change: transform, opacity;\r\n  }\r\n\r\n  /* Отступ для контента на мобильных теперь делаем через .main-content (см. шаблон) */\r\n\r\n  /* Мелкие улучшения: адаптивная ширина и корректный поток внутри хедера */\r\n  header .container,\r\n  .main-header .container,\r\n  .site-header .container {\r\n    width: 100%;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    padding-left: 12px;\r\n    padding-right: 12px;\r\n  }\r\n\r\n  .page-body {\r\n    padding-top: calc(var(--header-height, 40px)) !important;\r\n  }\r\n\r\n  .header-style-3 .mobile-menu.mobile-menu--hidden {\r\n    transform: translateY(-100%) !important;\r\n    opacity: 0 !important;\r\n    pointer-events: none !important;\r\n  }\r\n}\r\n\r\n/* Mobile-only padding for main content wrapper (только <=768px) */\r\n@media (max-width: 768px) {\r\n  .main-content,\r\n  body.header-hidden .main-content,\r\n  body.sidebar-mini.layout-fixed.header-hidden .main-content {\r\n    padding-top: 0 !important;\r\n    padding-bottom: 0 !important;\r\n    transition: padding 0.28s ease;\r\n  }\r\n  /* Защищаем баннер: гарантируем, что он начнётся ниже хедера и не окажется под ним */\r\n  .banner-style-3.overflow-hidden {\r\n    position: relative !important;\r\n    z-index: 0 !important; /* header выше (1050) */\r\n    /* Если внутри баннера есть абсолютные элементы — они остаются внутри контейнера */\r\n    margin-top: 0 !important;\r\n  }\r\n  /* Если баннер идёт сразу после обёртки, добавим дополнительный защитный отступ, равный высоте хедера */\r\n  /* Применяем к любому баннеру внутри main-content (не только direct child) */\r\n  /* удалено, чтобы баннер не поднимался под хедер на мобильных */\r\n}\r\n\r\n@media (max-width: 992px) {\r\n  body.sidebar-mini.layout-fixed.header-hidden {\r\n    padding-bottom: 0 !important;\r\n  }\r\n}\r\n\r\n/* Если нужно -- добавить класс .no-sticky-header на body чтобы отключать поведение */\r\nbody.no-sticky-header header,\r\nbody.no-sticky-header .main-header,\r\nbody.no-sticky-header .site-header,\r\nbody.no-sticky-header .top-header,\r\nbody.no-sticky-header .header { position: static !important; box-shadow: none !important; }\r\n\r\n/* Mobile-only cart card override for /cart */\r\n@media (max-width: 991px) {\r\n  .cart-table-box .table-outer {\r\n    width: 100% !important;\r\n    margin: 0 !important;\r\n    overflow-x: visible !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table {\r\n    display: block !important;\r\n    width: 100% !important;\r\n    min-width: unset !important;\r\n    border-collapse: separate !important;\r\n    border-spacing: 0 !important;\r\n    margin: 0 !important;\r\n    background: transparent !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table thead {\r\n    display: none !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody {\r\n    display: block !important;\r\n    width: 100% !important;\r\n    border: none !important;\r\n    box-sizing: border-box !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr {\r\n    display: grid !important;\r\n    position: relative !important;\r\n    width: 100% !important;\r\n    grid-template-columns: 96px minmax(0, 1fr) !important;\r\n    grid-template-rows: auto auto auto auto !important;\r\n    gap: 8px 12px !important;\r\n    align-items: start !important;\r\n    background: #ffffff !important;\r\n    border: 1px solid #e5e5e5 !important;\r\n    margin: 0 0 16px !important;\r\n    padding: 16px !important;\r\n    box-sizing: border-box !important;\r\n    border-radius: 0 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr:last-child {\r\n    margin-bottom: 0 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td {\r\n    display: block !important;\r\n    width: 100% !important;\r\n    padding: 0 !important;\r\n    border: 0 !important;\r\n    box-sizing: border-box !important;\r\n    background: transparent !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:first-child {\r\n    grid-column: 1 !important;\r\n    grid-row: 1 / span 4 !important;\r\n    width: 96px !important;\r\n    min-width: 96px !important;\r\n    max-width: 96px !important;\r\n    align-self: start !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:nth-of-type(2) {\r\n    grid-column: 2 !important;\r\n    grid-row: 1 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:nth-of-type(3) {\r\n    grid-column: 2 !important;\r\n    grid-row: 2 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:nth-of-type(4) {\r\n    grid-column: 2 !important;\r\n    grid-row: 3 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:nth-of-type(5) {\r\n    grid-column: 2 !important;\r\n    grid-row: 4 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:last-child {\r\n    position: absolute !important;\r\n    top: 16px !important;\r\n    right: 16px !important;\r\n    width: auto !important;\r\n    min-width: 0 !important;\r\n    padding: 0 !important;\r\n    margin: 0 !important;\r\n    background: transparent !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td .thumb {\r\n    width: 96px !important;\r\n    height: 96px !important;\r\n    max-width: 96px !important;\r\n    min-width: 96px !important;\r\n    overflow: hidden !important;\r\n    background: #f9f9f9 !important;\r\n    display: block !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td .thumb img {\r\n    width: 100% !important;\r\n    height: 100% !important;\r\n    -o-object-fit: cover !important;\r\n       object-fit: cover !important;\r\n    display: block !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td .title {\r\n    padding: 0 42px 0 0 !important;\r\n    margin: 0 !important;\r\n    width: 100% !important;\r\n    text-align: left !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td .title h5 {\r\n    margin: 0 !important;\r\n    font-size: 16px !important;\r\n    line-height: 1.3 !important;\r\n    font-weight: 600 !important;\r\n    color: #111 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td .price,\r\n  .cart-table-box .cart-table tbody tr td .qty,\r\n  .cart-table-box .cart-table tbody tr td .sub-total {\r\n    margin: 0 !important;\r\n    width: 100% !important;\r\n    color: #555 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:nth-of-type(3) {\r\n    padding-top: 2px !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:nth-of-type(3) {\r\n    padding-top: 2px !important;\r\n    font-size: 15px !important;\r\n    font-weight: 400 !important;\r\n    color: #111 !important;\r\n    position: relative !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td:nth-of-type(3)::before {\r\n    content: \"Цена: \";\r\n    font-weight: 700 !important;\r\n    color: #111 !important;\r\n    display: inline-block !important;\r\n    margin-right: 4px !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td .qty {\r\n    padding-top: 8px !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td.sub-total {\r\n    padding-top: 8px !important;\r\n    font-size: 15px !important;\r\n    font-weight: 400 !important;\r\n    color: #111 !important;\r\n    position: relative !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td.sub-total::before {\r\n    content: \"Итоговая цена: \";\r\n    font-weight: 700 !important;\r\n    color: #111 !important;\r\n    display: inline-block !important;\r\n    margin-right: 4px !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td .remove {\r\n    position: absolute !important;\r\n    top: 16px !important;\r\n    right: 16px !important;\r\n    margin: 0 !important;\r\n    font-size: 18px !important;\r\n    color: #777 !important;\r\n    line-height: 1 !important;\r\n    z-index: 2 !important;\r\n  }\r\n\r\n  .cart-table-box .cart-table tbody tr td .remove:hover {\r\n    color: #333 !important;\r\n  }\r\n\r\n}\r\n\r\n\r\n/* Hidden state: when scrolling вниз — скрываем фиксированный хедер */\r\nbody.header-hidden header,\r\nbody.header-hidden .main-header,\r\nbody.header-hidden .site-header,\r\nbody.header-hidden .top-header,\r\nbody.header-hidden .header,\r\nbody.header-hidden .header-style-3 .mobile-menu {\r\n  transform: translateY(-100%) translateZ(0) !important;\r\n  opacity: 0 !important;\r\n  pointer-events: none !important;\r\n}\r\n\r\n/* При скрытом хедере убираем отступ сверху, чтобы контент поднялся вверх */\r\n/* При скрытом хедере padding у обёртки оставляем, чтобы не было дергания контента. */\r\n\r\n.product-slicknav .thumbnail-item:hover {\r\n  transform: scale(1.05);\r\n  opacity: 0.95;\r\n}\r\n.product-slicknav .slick-current .thumbnail-item,\r\n.product-slicknav .thumbnail-item.active {\r\n  border: 2px solid var(--thm-base, #000);\r\n  box-shadow: 0 6px 18px rgba(0,0,0,0.12);\r\n  transform: scale(1.03);\r\n}\r\n\r\n/* Mobile: allow horizontal scroll if Slick is not handling slides nicely */\r\n@media (max-width: 576px) {\r\n  .product-slicknav {\r\n    overflow-x: auto;\r\n    -webkit-overflow-scrolling: touch;\r\n  }\r\n  .product-slicknav::-webkit-scrollbar {\r\n    height: 0;\r\n    display: none;\r\n  }\r\n  .product-slicknav .slick-list {\r\n    overflow: hidden !important;\r\n  }\r\n}\r\n\r\n/* Adjust thumbnail size for tablets / mobile */\r\n@media (max-width: 768px) {\r\n  .product-slicknav .thumbnail-item {\r\n    width: 65px;\r\n    height: 65px;\r\n  }\r\n  .product-slicknav .slick-slide { padding: 0 6px; }\r\n}\r\n\r\n/* Fix overlapping: prevent slick from forcing small widths and use flex layout */\r\n.product-slicknav .slick-slide {\r\n  width: auto !important; /* override inline width from slick */\r\n  box-sizing: border-box;\r\n}\r\n.product-slicknav .slick-track {\r\n  display: flex !important;\r\n  gap: 10px;\r\n  align-items: center;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  /* Убрано: padding-top на .slick-track сломал мобильную верстку */\r\n}\r\n\r\n/* Ensure navholder fallback supports horizontal scrolling if Slick is not active */\r\n.navholder {\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  -webkit-overflow-scrolling: touch;\r\n  padding: 0 6px; /* reduced horizontal padding so slick-track fits */\r\n  margin-left: 0;\r\n  margin-right: 0;\r\n}\r\n.navholder .slick-slide {\r\n  width: auto !important;\r\n}\r\n\r\n/* Keep slides from shrinking inside flex container */\r\n.product-slicknav .slick-slide > div {\r\n  flex: 0 0 auto;\r\n}\r\n\r\n/* Ensure slick list doesn't clip last thumbnails */\r\n.navholder .slick-list {\r\n  overflow: hidden !important;\r\n}\r\n\r\n/* Remove any margin on thumbnail items (use gap on track instead) */\r\n.product-slicknav .thumbnail-item {\r\n  margin: 0 !important;\r\n  flex: 0 0 auto;\r\n}\r\n\r\n/* Give the track natural width so last items are visible and scrollable */\r\n.navholder .slick-track {\r\n  display: flex !important;\r\n  gap: 10px;\r\n  align-items: center;\r\n  width: -moz-max-content !important;\r\n  width: max-content !important;\r\n}\r\n\r\n/* Disable specific inline transforms applied by Slick in mobile and desktop views */\r\n.slick-track[style*=\"translate3d(-98px, 0px, 0px)\"] {\r\n  transform: none !important;\r\n}\r\n.slick-track[style*=\"translate3d(-468px, 0px, 0px)\"] {\r\n  transform: none !important;\r\n}\r\n\r\n/* Override theme rule that limits .navholder width inside .single-product-box.one */\r\n.single-product-box.one .navholder {\r\n  max-width: 100% !important;\r\n  margin: 0 !important;\r\n  padding-left: 6px !important;\r\n  padding-right: 6px !important;\r\n}\r\n\r\n/* Mobile-first wishlist layout: replace desktop wrappers with direct card flow */\r\n@media (max-width: 768px) {\r\n  /* Completely hide the desktop table/wrappers on mobile */\r\n  .wishlist .container,\r\n  .wishlist .row,\r\n  .wishlist .col-xs-12,\r\n  .wishlist .col-sm-12,\r\n  .wishlist .col-md-12,\r\n  .wishlist .col-lg-12,\r\n  .wishlist .col-xl-12,\r\n  .wishlist .wow,\r\n  .wishlist .fadeInUp,\r\n  .wishlist .animated,\r\n  .wishlist-table-box,\r\n  .wishlist-table-outer,\r\n  .wishlist-table {\r\n    display: none !important;\r\n  }\r\n\r\n  /* Mobile wrapper that directly contains cards */\r\n  .wishlist-mobile {\r\n    box-sizing: border-box;\r\n    padding: 12px;\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 16px;\r\n    width: 100%;\r\n    max-width: 100%;\r\n    margin: 0 auto;\r\n    overflow-x: hidden;\r\n  }\r\n\r\n  .wishlist-card {\r\n    background: var(--thm-white, #ffffff);\r\n    border-radius: 12px;\r\n    box-shadow: 0 8px 24px rgba(0,0,0,0.06);\r\n    overflow: hidden;\r\n    width: 100%;\r\n    display: block;\r\n  }\r\n\r\n  .wishlist-card .card-row {\r\n    display: flex;\r\n    gap: 12px;\r\n    align-items: flex-start;\r\n    padding: 12px;\r\n  }\r\n\r\n  .wishlist-card .thumb {\r\n    flex: 0 0 168px;\r\n    width: 168px;\r\n    height: 168px;\r\n    border-radius: 12px;\r\n    overflow: hidden;\r\n    background: #fff;\r\n    box-shadow: 0 6px 20px rgba(0,0,0,0.05) inset;\r\n  }\r\n\r\n  .wishlist-card .thumb img {\r\n    width: 100%;\r\n    height: 100%;\r\n    -o-object-fit: cover;\r\n       object-fit: cover;\r\n    display: block;\r\n  }\r\n\r\n  .wishlist-card .card-body {\r\n    flex: 1 1 auto;\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 8px;\r\n    min-width: 0; /* allow text truncation */\r\n  }\r\n\r\n  /* New container for add-to-cart + remove controls next to thumb/card-body */\r\n  .wishlist-card .card-add-to-cart {\r\n    flex: 0 0 auto;\r\n    display: none;\r\n    flex-direction: column;\r\n    gap: 8px;\r\n    align-items: flex-end;\r\n    justify-content: flex-start;\r\n    width: 84px;\r\n  }\r\n\r\n  .wishlist-card .card-add-to-cart .mobile-add {\r\n    width: 100%;\r\n    padding: 8px 6px;\r\n    font-size: 13px;\r\n    border-radius: 8px;\r\n  }\r\n\r\n  .wishlist-card .card-add-to-cart .mobile-remove {\r\n    width: 44px;\r\n    height: 44px;\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    border-radius: 8px;\r\n    border: 1px solid #eee;\r\n    background: var(--thm-white, #fff);\r\n    color: #333;\r\n  }\r\n\r\n  .wishlist-card .card-title {\r\n    margin: 0;\r\n    font-size: 16px;\r\n    line-height: 1.25;\r\n    font-weight: 600;\r\n    color: var(--thm-dark, #222);\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: normal;\r\n    display: -webkit-box;\r\n    -webkit-line-clamp: 2;\r\n    line-clamp: 2;\r\n    -webkit-box-orient: vertical;\r\n  }\r\n\r\n  .wishlist-card .price {\r\n    margin: 0;\r\n    color: var(--thm-base, #f39c66);\r\n    font-weight: 700;\r\n    font-size: 18px;\r\n  }\r\n\r\n  .wishlist-card .instock,\r\n  .wishlist-card .outstock {\r\n    font-size: 12px;\r\n    text-transform: uppercase;\r\n    padding: 4px 8px;\r\n    border-radius: 6px;\r\n    display: inline-block;\r\n    text-align: center;\r\n  }\r\n\r\n  .wishlist-card .instock { background: var(--thm-base, #f39c66); color: #fff; }\r\n  .wishlist-card .outstock { background: #f3f3f3; color: #666; }\r\n\r\n  .wishlist-card .card-actions {\r\n    display: flex;\r\n    gap: 10px;\r\n    margin-top: auto;\r\n    align-items: center;\r\n  }\r\n\r\n  .btn--primary.mobile-add {\r\n    flex: 1 1 auto;\r\n    padding: 10px 12px;\r\n    font-size: 14px;\r\n    border-radius: 6px;\r\n  }\r\n\r\n  .mobile-remove {\r\n    width: 44px;\r\n    height: 44px;\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    border-radius: 8px;\r\n    border: 1px solid #eee;\r\n    background: var(--thm-white, #fff);\r\n    color: #333;\r\n  }\r\n\r\n  .wishlist-mobile .empty {\r\n    padding: 18px 12px;\r\n    color: #666;\r\n    text-align: center;\r\n    background: transparent;\r\n  }\r\n\r\n  @media (max-width: 991px) {\r\n    .wishlist-card .card-row {\r\n      display: grid;\r\n      grid-template-columns: auto 1fr;\r\n      grid-template-rows: auto auto;\r\n      gap: 12px;\r\n      padding: 12px;\r\n    }\r\n\r\n    .wishlist-card .thumb {\r\n      grid-row: 1;\r\n      grid-column: 1;\r\n    }\r\n\r\n    .wishlist-card .card-body {\r\n      grid-row: 1;\r\n      grid-column: 2;\r\n    }\r\n\r\n    .wishlist-card .card-add-to-cart {\r\n      display: flex;\r\n      grid-row: 2;\r\n      grid-column: 1 / -1;\r\n      width: 100%;\r\n      align-items: stretch;\r\n      justify-content: flex-start;\r\n      flex-direction: row;\r\n    }\r\n\r\n    .wishlist-card .card-add-to-cart .mobile-add {\r\n      flex: 1;\r\n    }\r\n  }\r\n\r\n  @media (max-width: 768px) {\r\n    .wishlist-card .card-add-to-cart .mobile-add {\r\n      border-radius: 0;\r\n    }\r\n\r\n    .wishlist-card .card-add-to-cart .mobile-remove {\r\n      width: 58px;\r\n      height: 58px;\r\n      display: inline-flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      border-radius: 0px;\r\n      border: 1px solid #000000;\r\n      background: var(--thm-white, #fff);\r\n      color: #333;\r\n    }\r\n\r\n    .wishlist-card .card-add-to-cart .mobile-remove svg {\r\n      width: 24px;\r\n      height: 24px;\r\n    }\r\n\r\n    .wishlist-card .instock,\r\n    .wishlist-card .outstock {\r\n      border-radius: 0px;\r\n      white-space: nowrap;\r\n      overflow: hidden;\r\n      text-overflow: ellipsis;\r\n      max-width: 100%;\r\n    }\r\n\r\n    .wishlist-card .card-title a {\r\n      color: #000000;\r\n    }\r\n\r\n    .wishlist-card .price {\r\n      white-space: nowrap;\r\n      overflow: hidden;\r\n      text-overflow: ellipsis;\r\n    }\r\n  }\r\n\r\n  .wishlist-info-card {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 20px;\r\n    padding: 24px;\r\n    margin: 0;\r\n    background: #fff8f0;\r\n    border-radius: 12px;\r\n    border: 1px solid #ffe4c4;\r\n  }\r\n\r\n  .wishlist-info-icon {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 40px;\r\n    height: 40px;\r\n    border-radius: 50%;\r\n    background: #f39c66;\r\n    flex-shrink: 0;\r\n  }\r\n\r\n  .wishlist-info-icon svg {\r\n    width: 20px;\r\n    height: 20px;\r\n    color: #fff;\r\n  }\r\n\r\n  .wishlist-info-content {\r\n    flex: 1;\r\n  }\r\n\r\n  .wishlist-info-title {\r\n    margin: 0;\r\n    font-size: 18px;\r\n    font-weight: 600;\r\n    color: #222;\r\n  }\r\n\r\n  .wishlist-info-subtitle {\r\n    margin: 8px 0 0;\r\n    font-size: 14px;\r\n    color: #666;\r\n  }\r\n\r\n  /* Ensure no horizontal scroll caused by images/text */\r\n  .wishlist-mobile, .wishlist-card, .wishlist-card * { max-width: 100%; box-sizing: border-box; }\r\n}\r\n\r\n/* ===== FIX: header без правой мёртвой зоны ===== */\r\n\r\n.card-header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n}\r\n\r\n/* Убираем лишние ограничения контейнеров внутри header */\r\n.card-header > .container,\r\n.card-header > .container-fluid {\r\n  padding-right: 0 !important;\r\n  padding-left: 0 !important;\r\n  max-width: 100% !important;\r\n}\r\n\r\n/* Левый блок занимает всё доступное место */\r\n.card-header .section-left {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n}\r\n\r\n/* Правый блок прижимается к краю */\r\n.card-header .section-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-left: auto;\r\n  flex-shrink: 0;\r\n}\r\n\r\n/* Кнопка всегда компактная и не растягивается */\r\n.btn--add {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  white-space: nowrap;\r\n  margin-left: 0 !important;\r\n}\r\n\r\n/* Убираем паддинги у строки меню с логотипом/поиском */\r\n.menu-info.d-flex.justify-content-start.align-items-center {\r\n  padding: 0 !important;\r\n}\r\n\r\n/* Mobile product slider tweaks */\r\n@media (max-width: 768px) {\r\n  .products-three__inner { overflow: visible; }\r\n  .products-three__inner .products-three-single { width: 90% !important; display: block; margin-right: 12px; transition: transform .28s ease; }\r\n  .products-three__inner .slick-list { padding-left: 12px; }\r\n  .products-three__inner .slick-slide { display: block; }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  /* Сдвинуть карточки товаров вправо на 200px — применяем к обёрткам slick-list для продуктовых слайдеров (только мобильные) */\r\n  .products-three__inner .slick-list,\r\n  .product-slider-main .slick-list,\r\n  .catagory-slider .slick-list {\r\n    padding-left: 50px !important;\r\n  }\r\n\r\n  /* Центрируем стрелки ровно по середине внутри .categories-tab (сохраняем их текущую высоту/bottom) */\r\n  .categories-tab {\r\n    position: relative !important;\r\n  }\r\n\r\n  .categories-tab .slick-prev.slick-arrow,\r\n  .categories-tab .arrow-back.slick-arrow,\r\n  .categories-tab .owl-prev {\r\n    left: calc(50% - 55px) !important;\r\n    right: auto !important;\r\n    transform: none !important; /* отменяем глобальный translateX, чтобы позиция была точной */\r\n  }\r\n\r\n  .categories-tab .slick-next.slick-arrow,\r\n  .categories-tab .arrow-next.slick-arrow,\r\n  .categories-tab .owl-next {\r\n    left: calc(50% + 15px) !important;\r\n    right: auto !important;\r\n    transform: none !important;\r\n  }\r\n\r\n  @media (max-width: 768px) {\r\n    /* Убираем нижний паддинг у баннера на мобильных, чтобы не было лишнего отступа */\r\n    .banner-slide3.slick.slick-initialized.slick-slider.slick-dotted {\r\n      padding-bottom: 0 !important;\r\n    }\r\n  }\r\n}\r\n\r\n/* Hide footer bottom menu on small screens */\r\n@media (max-width: 767.98px) {\r\n  .footer-bottom-menu {\r\n    display: none !important;\r\n  }\r\n}\r\n\r\n/* Mobile positioning for global arrow buttons (match categories-tab rules) */\r\n@media (max-width: 768px) {\r\n  .arrow-back.slick-arrow,\r\n  .slick-prev,\r\n  .owl-prev {\r\n    left: calc(50% - 55px) !important;\r\n    right: auto !important;\r\n    transform: none !important;\r\n  }\r\n\r\n  .arrow-next.slick-arrow,\r\n  .slick-next,\r\n  .owl-next {\r\n    left: calc(50% + 15px) !important;\r\n    right: auto !important;\r\n    transform: none !important;\r\n  }\r\n}\r\n\r\n/* Override: disable translateX(-50%) on slick-slider arrows specifically (mobile) */\r\n@media (max-width: 768px) {\r\n  .slick-slider .arrow-back.slick-arrow,\r\n  .slick-slider .arrow-next.slick-arrow {\r\n    transform: none !important;\r\n  }\r\n}\r\n\r\n/* Stretch email input and submit/button to the edges inside subscribe box */\r\n.newsLetter-one__subscribe-box {\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  justify-content: space-between !important;\r\n  gap: 8px !important;\r\n}\r\n.newsLetter-one__subscribe-box input[type=\"email\"] {\r\n  flex: 1 1 auto !important;\r\n  min-width: 0 !important;\r\n}\r\n.newsLetter-one__subscribe-box .subscrib-btn,\r\n.newsLetter-one__subscribe-box input[type=\"submit\"] {\r\n  flex: 0 0 auto !important;\r\n  margin-left: 8px !important;\r\n}\r\n\r\n@media (max-width: 575px) {\r\n  .newsLetter-one__subscribe-box {\r\n    flex-direction: column !important;\r\n    align-items: stretch !important;\r\n  }\r\n  .newsLetter-one__subscribe-box .subscrib-btn,\r\n  .newsLetter-one__subscribe-box input[type=\"submit\"] {\r\n    width: 100% !important;\r\n    margin-left: 0 !important;\r\n  }\r\n}\r\n\r\n@media (max-width: 1199px) {\r\n.footer-brand.d-block.d-lg-none {\r\n    display: inline-flex !important;\r\n    gap: 10px !important;\r\n    align-items: center !important;\r\n  }\r\n.footer-brand.d-block.d-lg-none {\r\n    margin-top: 30px !important;\r\n  }\r\n.footer-default__main-footer.position-relative {\r\n    padding-bottom: 30px !important;\r\n  }\r\n.footer-default__main-footer .col-xl-2.col-lg-6.col-md-6.col-sm-12.mt-30.wow.fadeInUp.animated {\r\n    margin-top: 0 !important;\r\n  }\r\n.sidebar-holder {\r\n    padding-bottom: 50px !important;\r\n  }\r\n  .section-icon { width: 36px; height: 36px; border-radius: 8px; }\r\n  .card-header .section-title { font-size: 16px; }\r\n  .content .container { padding-left: 14px; padding-right: 14px; }\r\n  body.sidebar-open .main-sidebar { transform: translateX(0); }\r\n  /* ensure collapsed class doesn't keep sidebar visible on mobile */\r\n  body.sidebar-collapse .main-sidebar { transform: translateX(-100%); margin-left: 0 !important; }\r\n.banner-style-3 .contant-box,\r\n  .banner-style-3 .absolute-content,\r\n  .banner-style-3 .bg-img {\r\n    height: 360px !important;\r\n    min-height: 360px !important;\r\n    max-height: 360px !important;\r\n  }\r\n.catagory4 .catagory-single::before { background: rgb(0 0 0 / 55%); }\r\n.catagory4.pt-60.pb-60 .catagory-single {\r\n    overflow: hidden; /* ensure zoom doesn't show outside */\r\n    -webkit-tap-highlight-color: transparent;\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single .first-img,\r\n  .catagory4.pt-60.pb-60 .catagory-single .bg-img {\r\n    transition: transform 0.35s ease, filter 0.35s ease;\r\n    transform-origin: center center;\r\n    will-change: transform;\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single:hover .first-img,\r\n  .catagory4.pt-60.pb-60 .catagory-single:active .first-img,\r\n  .catagory4.pt-60.pb-60 .catagory-single.touch-active .first-img {\r\n    transform: scale(1.06);\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single .content .link {\r\n    position: relative;\r\n    display: inline-block;\r\n    color: #fff !important;\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single .content .link::before {\r\n    position: absolute;\r\n    top: 100%;\r\n    left: 0;\r\n    height: 2px;\r\n    width: 0%;\r\n    content: \"\";\r\n    background: #fa323c;\r\n    z-index: 2;\r\n    transition: width 0.3s linear;\r\n  }\r\n\r\n  .catagory4.pt-60.pb-60 .catagory-single:hover .content .link::before,\r\n  .catagory4.pt-60.pb-60 .catagory-single:active .content .link::before,\r\n  .catagory4.pt-60.pb-60 .catagory-single.touch-active .content .link::before,\r\n  .catagory4.pt-60.pb-60 .catagory-single .content .link:focus::before {\r\n    width: 100%;\r\n  }\r\n\r\n  /* keep headings and link text visible on mobile */\r\n  .catagory4.pt-60.pb-60 .catagory-single .content h5,\r\n  .catagory4.pt-60.pb-60 .catagory-single .content h3,\r\n  .catagory4.pt-60.pb-60 .catagory-single .content .link {\r\n    color: #fff !important;\r\n  }\r\n.footer-brand.d-block.d-lg-none {\r\n    margin-left: 0 !important;\r\n    margin-right: 0 !important;\r\n    justify-content: flex-start; /* при необходимости поставить в центр: center */\r\n  }\r\n.form-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .order-item-row {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n\r\n  .order-item-price {\r\n    align-items: center;\r\n  }\r\n}\r\nbody.page-product-show .page-product-show-gallery {\r\n    margin-bottom: 18px;\r\n    position: relative;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-viewport {\r\n    overflow: hidden;\r\n    border-radius: 0 !important;\r\n    background: #fafafa;\r\n    position: relative;\r\n    touch-action: pan-y;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-track {\r\n    display: flex;\r\n    width: 100%;\r\n    transition: transform 0.35s ease;\r\n    will-change: transform;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-slide {\r\n    flex: 0 0 100%;\r\n    width: 100%;\r\n    min-width: 100%;\r\n    padding: 0 !important;\r\n    box-sizing: border-box;\r\n    margin: 0 !important;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-slide .single-item {\r\n    min-height: 320px;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    position: relative;\r\n    overflow: hidden;\r\n    border-radius: 0 !important;\r\n    background: #fff;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-slide .single-item .ptag {\r\n    position: absolute;\r\n    top: 12px;\r\n    left: 12px;\r\n    z-index: 10;\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    pointer-events: none;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-slide .single-item .ptag span {\r\n    display: inline-block;\r\n    padding: 8px 12px;\r\n    border-radius: 14px;\r\n    background: rgba(0, 0, 0, 0.62);\r\n    color: #fff;\r\n    font-size: 12px;\r\n    line-height: 1;\r\n    white-space: nowrap;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-slide .single-item .love {\r\n    position: absolute;\r\n    top: 12px;\r\n    right: 12px;\r\n    z-index: 10;\r\n    width: 42px;\r\n    height: 42px;\r\n    border-radius: 50%;\r\n    display: grid;\r\n    place-items: center;\r\n    background: rgba(255, 255, 255, 0.92);\r\n    color: #333;\r\n    transition: transform 0.2s ease, background 0.2s ease;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-slide .single-item .love:hover {\r\n    transform: scale(1.05);\r\n    background: rgba(255, 255, 255, 1);\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-slide .single-item img {\r\n    width: 100%;\r\n    height: 100%;\r\n    -o-object-fit: contain;\r\n       object-fit: contain;\r\n    display: block;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-controls {\r\n    display: flex;\r\n    justify-content: center;\r\n    gap: 14px;\r\n    margin-top: 14px;\r\n  }\r\n\r\n  body.page-product-show .shop-details-breadcrumb {\r\n    margin-top: 0;\r\n  }\r\n\r\n  body.page-product-show .mobile-slider-arrow {\r\n    width: 44px;\r\n    height: 44px;\r\n    border-radius: 50%;\r\n    border: 1px solid rgba(34, 34, 34, 0.16);\r\n    background: #ffffff;\r\n    color: #2c2c2c;\r\n    display: grid;\r\n    place-items: center;\r\n    transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;\r\n  }\r\n\r\n  body.page-product-show .mobile-slider-arrow:hover:not(:disabled) {\r\n    transform: scale(1.03);\r\n    border-color: #00000040;\r\n    background: #0000000a;\r\n  }\r\n\r\n  body.page-product-show .mobile-slider-arrow:disabled {\r\n    opacity: 0.35;\r\n    cursor: not-allowed;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-pagination {\r\n    display: flex;\r\n    justify-content: center;\r\n    gap: 10px;\r\n    margin-top: 12px;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-pagination button {\r\n    width: 10px;\r\n    height: 10px;\r\n    border-radius: 50%;\r\n    border: none;\r\n    background: rgba(34, 34, 34, 0.18);\r\n    transition: transform 0.2s ease, background 0.2s ease;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-pagination button.active {\r\n    background: #fa323c;\r\n    width: 12px;\r\n    height: 12px;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-thumbs {\r\n    margin-top: 16px;\r\n    display: flex;\r\n    justify-content: center;\r\n    gap: 12px;\r\n    overflow-x: auto;\r\n    padding: 0 16px 6px;\r\n    -webkit-overflow-scrolling: touch;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-thumbs::-webkit-scrollbar {\r\n    height: 6px;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-thumbs::-webkit-scrollbar-track {\r\n    background: transparent;\r\n  }\r\n\r\n  body.page-product-show .mobile-gallery-thumbs::-webkit-scrollbar-thumb {\r\n    background: rgba(34, 34, 34, 0.22);\r\n    border-radius: 3px;\r\n  }\r\n\r\n  body.page-product-show .thumbnail-button {\r\n    flex: 0 0 auto;\r\n    width: 72px;\r\n    height: 72px;\r\n    border: 1px solid transparent;\r\n    margin-top: 5px;\r\n    background: #fff;\r\n    display: grid;\r\n    place-items: center;\r\n    overflow: hidden;\r\n    transition: border-color 0.25s ease, transform 0.25s ease;\r\n  }\r\n\r\n  body.page-product-show .thumbnail-button.active {\r\n    border-color: var(--thm-base);\r\n    transform: translateY(-1px);\r\n  }\r\n\r\n  body.page-product-show .thumbnail-button img {\r\n    width: 100%;\r\n    height: 100%;\r\n    min-width: 100%;\r\n    min-height: 100%;\r\n    -o-object-fit: cover;\r\n       object-fit: cover;\r\n    -o-object-position: center center;\r\n       object-position: center center;\r\n    display: block;\r\n    transition: transform 0.3s ease;\r\n  }\r\n\r\n  body.page-product-show .thumbnail-button.active img,\r\n  body.page-product-show .thumbnail-button:hover img {\r\n    transform: scale(1.08);\r\n  }\r\n\r\n  body.page-product-show .page-product-show-category-slider {\r\n    margin-top: 20px;\r\n    padding-bottom: 14px;\r\n  }\r\n\r\n  body.page-product-show .category-slider-viewport {\r\n    overflow: hidden;\r\n    width: 100%;\r\n    border-radius: 22px;\r\n    background: #fff;\r\n  }\r\n\r\n  body.page-product-show .category-slider-track {\r\n    display: flex;\r\n    gap: 12px;\r\n    transition: transform 0.35s ease;\r\n    transform: translateX(calc(-1 * var(--category-index) * (100% + 12px)));\r\n    will-change: transform;\r\n    width: 100%;\r\n  }\r\n\r\n  body.page-product-show .category-slide-item {\r\n    flex: 0 0 100%;\r\n    max-width: 100%;\r\n    min-width: 100%;\r\n    box-sizing: border-box;\r\n  }\r\n\r\n  body.page-product-show .products-three-single.no-hover-swap {\r\n    min-height: 340px;\r\n    display: flex;\r\n    flex-direction: column;\r\n    justify-content: space-between;\r\n  }\r\n\r\n  body.page-product-show .products-three-single-img {\r\n    border-radius: 20px;\r\n    overflow: hidden;\r\n    background: #fff;\r\n    padding-top: 0 !important;\r\n  }\r\n\r\n  body.page-product-show .products-three-single-img .first-img {\r\n    width: 100%;\r\n    height: 260px;\r\n    -o-object-fit: contain;\r\n       object-fit: contain;\r\n    display: block;\r\n    transition: transform 0.35s ease;\r\n    background: #f7f7f7;\r\n  }\r\n\r\n  body.page-product-show .products-three-single-content {\r\n    padding: 16px 0 0;\r\n  }\r\n\r\n  body.page-product-show .category-slider-controls {\r\n    margin-top: 16px;\r\n    display: flex;\r\n    justify-content: center;\r\n    gap: 14px;\r\n  }\r\n\r\n  body.page-product-show .category-slider-arrow {\r\n    width: 44px;\r\n    height: 44px;\r\n    border-radius: 50%;\r\n    border: 1px solid rgba(34, 34, 34, 0.16);\r\n    background: #fff;\r\n    display: grid;\r\n    place-items: center;\r\n    color: #2c2c2c;\r\n  }\r\n\r\n  body.page-product-show .category-slider-arrow:disabled {\r\n    opacity: 0.35;\r\n    cursor: not-allowed;\r\n  }\r\n\r\n  body.page-product-show .category-slider-dots {\r\n    margin-top: 12px;\r\n    display: flex;\r\n    justify-content: center;\r\n    gap: 8px;\r\n  }\r\n\r\n  body.page-product-show .category-slider-dots button {\r\n    width: 10px;\r\n    height: 10px;\r\n    border-radius: 50%;\r\n    background: rgba(34, 34, 34, 0.18);\r\n    border: none;\r\n  }\r\n\r\n  body.page-product-show .category-slider-dots button.active {\r\n    background: #fa323c;\r\n  }\r\n\r\n.related-products-slider {\r\n    position: relative !important;\r\n    width: 100% !important;\r\n    overflow: hidden !important;\r\n}\r\n.related-products-viewport {\r\n    width: 100% !important;\r\n    overflow: hidden !important;\r\n    position: relative !important;\r\n    touch-action: pan-y !important;\r\n}\r\n.related-products-track {\r\n    display: flex !important;\r\n    align-items: stretch !important;\r\n    gap: 20px !important;\r\n    will-change: transform !important;\r\n    transform: translate3d(0,0,0);\r\n    transition: transform .45s ease !important;\r\n    backface-visibility: hidden !important;\r\n    width: -moz-max-content !important;\r\n    width: max-content !important;\r\n}\r\n.related-product-card {\r\n    flex: 0 0 var(--related-card-width, calc((100% - 100px) / 5)) !important;\r\n    min-width: var(--related-card-width, calc((100% - 100px) / 5)) !important;\r\n    max-width: var(--related-card-width, calc((100% - 100px) / 5)) !important;\r\n    flex-shrink: 0 !important;\r\n}\r\n.related-products-controls {\r\n    position: absolute !important;\r\n    top: 50% !important;\r\n    left: 0 !important;\r\n    right: 0 !important;\r\n    display: flex !important;\r\n    justify-content: space-between !important;\r\n    transform: translateY(-50%) !important;\r\n    pointer-events: none !important;\r\n    z-index: 2 !important;\r\n}\r\n.related-products-controls button {\r\n    pointer-events: auto !important;\r\n    border-radius: 50% !important;\r\n    border: 1px solid rgba(0, 0, 0, 0.719) !important;\r\n    background: #ffffff !important;\r\n    color: #2c2c2c !important;\r\n    width: 44px !important;\r\n    height: 44px !important;\r\n    display: grid !important;\r\n    place-items: center !important;\r\n    transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease !important;\r\n}\r\n.related-products-controls button:hover {\r\n    transform: scale(1.02) !important;\r\n}\r\n.related-products-viewport:focus {\r\n    outline: none !important;\r\n}\r\n@media (max-width: 1199px) {\r\n    .related-product-card {\r\n        flex: 0 0 var(--related-card-width, calc((100% - 40px) / 3)) !important;\r\n        min-width: var(--related-card-width, calc((100% - 40px) / 3)) !important;\r\n        max-width: var(--related-card-width, calc((100% - 40px) / 3)) !important;\r\n    }\r\n}\r\n@media (max-width: 767px) {\r\n    .related-product-card {\r\n        flex: 0 0 var(--related-card-width, calc((100% - 20px) / 2)) !important;\r\n        min-width: var(--related-card-width, calc((100% - 20px) / 2)) !important;\r\n        max-width: var(--related-card-width, calc((100% - 20px) / 2)) !important;\r\n    }\r\n}\r\n  ", ""]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/nouislider/dist/nouislider.css"
/*!*****************************************************!*\
  !*** ./node_modules/nouislider/dist/nouislider.css ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _css_loader_dist_cjs_js_clonedRuleSet_9_use_1_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_nouislider_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!../../postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./nouislider.css */ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/nouislider/dist/nouislider.css");

            

var options = {};

options.insert = "head";
options.singleton = false;

var update = _style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_nouislider_css__WEBPACK_IMPORTED_MODULE_1__["default"], options);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_nouislider_css__WEBPACK_IMPORTED_MODULE_1__["default"].locals || {});

/***/ },

/***/ "./public/assets/css/custom.css"
/*!**************************************!*\
  !*** ./public/assets/css/custom.css ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_custom_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!../../../node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./custom.css */ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./public/assets/css/custom.css");

            

var options = {};

options.insert = "head";
options.singleton = false;

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_custom_css__WEBPACK_IMPORTED_MODULE_1__["default"], options);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_custom_css__WEBPACK_IMPORTED_MODULE_1__["default"].locals || {});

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

/***/ "./resources/js/Pages/Main/Show.vue"
/*!******************************************!*\
  !*** ./resources/js/Pages/Main/Show.vue ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Show_vue_vue_type_template_id_4653564c__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Show.vue?vue&type=template&id=4653564c */ "./resources/js/Pages/Main/Show.vue?vue&type=template&id=4653564c");
/* harmony import */ var _Show_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Show.vue?vue&type=script&setup=true&lang=js */ "./resources/js/Pages/Main/Show.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_Show_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_Show_vue_vue_type_template_id_4653564c__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/Pages/Main/Show.vue"]])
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

/***/ "./resources/js/Pages/Main/Show.vue?vue&type=script&setup=true&lang=js"
/*!*****************************************************************************!*\
  !*** ./resources/js/Pages/Main/Show.vue?vue&type=script&setup=true&lang=js ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Show_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Show_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Show.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Show.vue?vue&type=script&setup=true&lang=js");
 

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

/***/ "./resources/js/Pages/Main/Show.vue?vue&type=template&id=4653564c"
/*!************************************************************************!*\
  !*** ./resources/js/Pages/Main/Show.vue?vue&type=template&id=4653564c ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Show_vue_vue_type_template_id_4653564c__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Show_vue_vue_type_template_id_4653564c__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Show.vue?vue&type=template&id=4653564c */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Main/Show.vue?vue&type=template&id=4653564c");


/***/ },

/***/ "./node_modules/nouislider/dist/nouislider.mjs"
/*!*****************************************************!*\
  !*** ./node_modules/nouislider/dist/nouislider.mjs ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PipsMode: () => (/* binding */ PipsMode),
/* harmony export */   PipsType: () => (/* binding */ PipsType),
/* harmony export */   create: () => (/* binding */ initialize),
/* harmony export */   cssClasses: () => (/* binding */ cssClasses),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });

var PipsMode;
(function (PipsMode) {
    PipsMode["Range"] = "range";
    PipsMode["Steps"] = "steps";
    PipsMode["Positions"] = "positions";
    PipsMode["Count"] = "count";
    PipsMode["Values"] = "values";
})(PipsMode || (PipsMode = {}));
var PipsType;
(function (PipsType) {
    PipsType[PipsType["None"] = -1] = "None";
    PipsType[PipsType["NoValue"] = 0] = "NoValue";
    PipsType[PipsType["LargeValue"] = 1] = "LargeValue";
    PipsType[PipsType["SmallValue"] = 2] = "SmallValue";
})(PipsType || (PipsType = {}));
//region Helper Methods
function isValidFormatter(entry) {
    return isValidPartialFormatter(entry) && typeof entry.from === "function";
}
function isValidPartialFormatter(entry) {
    // partial formatters only need a to function and not a from function
    return typeof entry === "object" && typeof entry.to === "function";
}
function removeElement(el) {
    el.parentElement.removeChild(el);
}
function isSet(value) {
    return value !== null && value !== undefined;
}
// Bindable version
function preventDefault(e) {
    e.preventDefault();
}
// Removes duplicates from an array.
function unique(array) {
    return array.filter(function (a) {
        return !this[a] ? (this[a] = true) : false;
    }, {});
}
// Round a value to the closest 'to'.
function closest(value, to) {
    return Math.round(value / to) * to;
}
// Current position of an element relative to the document.
function offset(elem, orientation) {
    var rect = elem.getBoundingClientRect();
    var doc = elem.ownerDocument;
    var docElem = doc.documentElement;
    var pageOffset = getPageOffset(doc);
    // getBoundingClientRect contains left scroll in Chrome on Android.
    // I haven't found a feature detection that proves this. Worst case
    // scenario on mis-match: the 'tap' feature on horizontal sliders breaks.
    if (/webkit.*Chrome.*Mobile/i.test(navigator.userAgent)) {
        pageOffset.x = 0;
    }
    return orientation ? rect.top + pageOffset.y - docElem.clientTop : rect.left + pageOffset.x - docElem.clientLeft;
}
// Checks whether a value is numerical.
function isNumeric(a) {
    return typeof a === "number" && !isNaN(a) && isFinite(a);
}
// Sets a class and removes it after [duration] ms.
function addClassFor(element, className, duration) {
    if (duration > 0) {
        addClass(element, className);
        setTimeout(function () {
            removeClass(element, className);
        }, duration);
    }
}
// Limits a value to 0 - 100
function limit(a) {
    return Math.max(Math.min(a, 100), 0);
}
// Wraps a variable as an array, if it isn't one yet.
// Note that an input array is returned by reference!
function asArray(a) {
    return Array.isArray(a) ? a : [a];
}
// Counts decimals
function countDecimals(numStr) {
    numStr = String(numStr);
    var pieces = numStr.split(".");
    return pieces.length > 1 ? pieces[1].length : 0;
}
// http://youmightnotneedjquery.com/#add_class
function addClass(el, className) {
    if (el.classList && !/\s/.test(className)) {
        el.classList.add(className);
    }
    else {
        el.className += " " + className;
    }
}
// http://youmightnotneedjquery.com/#remove_class
function removeClass(el, className) {
    if (el.classList && !/\s/.test(className)) {
        el.classList.remove(className);
    }
    else {
        el.className = el.className.replace(new RegExp("(^|\\b)" + className.split(" ").join("|") + "(\\b|$)", "gi"), " ");
    }
}
// https://plainjs.com/javascript/attributes/adding-removing-and-testing-for-classes-9/
function hasClass(el, className) {
    return el.classList ? el.classList.contains(className) : new RegExp("\\b" + className + "\\b").test(el.className);
}
// https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollY#Notes
function getPageOffset(doc) {
    var supportPageOffset = window.pageXOffset !== undefined;
    var isCSS1Compat = (doc.compatMode || "") === "CSS1Compat";
    var x = supportPageOffset
        ? window.pageXOffset
        : isCSS1Compat
            ? doc.documentElement.scrollLeft
            : doc.body.scrollLeft;
    var y = supportPageOffset
        ? window.pageYOffset
        : isCSS1Compat
            ? doc.documentElement.scrollTop
            : doc.body.scrollTop;
    return {
        x: x,
        y: y,
    };
}
// we provide a function to compute constants instead
// of accessing window.* as soon as the module needs it
// so that we do not compute anything if not needed
function getActions() {
    // Determine the events to bind. IE11 implements pointerEvents without
    // a prefix, which breaks compatibility with the IE10 implementation.
    return window.navigator.pointerEnabled
        ? {
            start: "pointerdown",
            move: "pointermove",
            end: "pointerup",
        }
        : window.navigator.msPointerEnabled
            ? {
                start: "MSPointerDown",
                move: "MSPointerMove",
                end: "MSPointerUp",
            }
            : {
                start: "mousedown touchstart",
                move: "mousemove touchmove",
                end: "mouseup touchend",
            };
}
// https://github.com/WICG/EventListenerOptions/blob/gh-pages/explainer.md
// Issue #785
function getSupportsPassive() {
    var supportsPassive = false;
    /* eslint-disable */
    try {
        var opts = Object.defineProperty({}, "passive", {
            get: function () {
                supportsPassive = true;
            },
        });
        // @ts-ignore
        window.addEventListener("test", null, opts);
    }
    catch (e) { }
    /* eslint-enable */
    return supportsPassive;
}
function getSupportsTouchActionNone() {
    return window.CSS && CSS.supports && CSS.supports("touch-action", "none");
}
//endregion
//region Range Calculation
// Determine the size of a sub-range in relation to a full range.
function subRangeRatio(pa, pb) {
    return 100 / (pb - pa);
}
// (percentage) How many percent is this value of this range?
function fromPercentage(range, value, startRange) {
    return (value * 100) / (range[startRange + 1] - range[startRange]);
}
// (percentage) Where is this value on this range?
function toPercentage(range, value) {
    return fromPercentage(range, range[0] < 0 ? value + Math.abs(range[0]) : value - range[0], 0);
}
// (value) How much is this percentage on this range?
function isPercentage(range, value) {
    return (value * (range[1] - range[0])) / 100 + range[0];
}
function getJ(value, arr) {
    var j = 1;
    while (value >= arr[j]) {
        j += 1;
    }
    return j;
}
// (percentage) Input a value, find where, on a scale of 0-100, it applies.
function toStepping(xVal, xPct, value) {
    if (value >= xVal.slice(-1)[0]) {
        return 100;
    }
    var j = getJ(value, xVal);
    var va = xVal[j - 1];
    var vb = xVal[j];
    var pa = xPct[j - 1];
    var pb = xPct[j];
    return pa + toPercentage([va, vb], value) / subRangeRatio(pa, pb);
}
// (value) Input a percentage, find where it is on the specified range.
function fromStepping(xVal, xPct, value) {
    // There is no range group that fits 100
    if (value >= 100) {
        return xVal.slice(-1)[0];
    }
    var j = getJ(value, xPct);
    var va = xVal[j - 1];
    var vb = xVal[j];
    var pa = xPct[j - 1];
    var pb = xPct[j];
    return isPercentage([va, vb], (value - pa) * subRangeRatio(pa, pb));
}
// (percentage) Get the step that applies at a certain value.
function getStep(xPct, xSteps, snap, value) {
    if (value === 100) {
        return value;
    }
    var j = getJ(value, xPct);
    var a = xPct[j - 1];
    var b = xPct[j];
    // If 'snap' is set, steps are used as fixed points on the slider.
    if (snap) {
        // Find the closest position, a or b.
        if (value - a > (b - a) / 2) {
            return b;
        }
        return a;
    }
    if (!xSteps[j - 1]) {
        return value;
    }
    return xPct[j - 1] + closest(value - xPct[j - 1], xSteps[j - 1]);
}
//endregion
//region Spectrum
var Spectrum = /** @class */ (function () {
    function Spectrum(entry, snap, singleStep) {
        this.xPct = [];
        this.xVal = [];
        this.xSteps = [];
        this.xNumSteps = [];
        this.xHighestCompleteStep = [];
        this.xSteps = [singleStep || false];
        this.xNumSteps = [false];
        this.snap = snap;
        var index;
        var ordered = [];
        // Map the object keys to an array.
        Object.keys(entry).forEach(function (index) {
            ordered.push([asArray(entry[index]), index]);
        });
        // Sort all entries by value (numeric sort).
        ordered.sort(function (a, b) {
            return a[0][0] - b[0][0];
        });
        // Convert all entries to subranges.
        for (index = 0; index < ordered.length; index++) {
            this.handleEntryPoint(ordered[index][1], ordered[index][0]);
        }
        // Store the actual step values.
        // xSteps is sorted in the same order as xPct and xVal.
        this.xNumSteps = this.xSteps.slice(0);
        // Convert all numeric steps to the percentage of the subrange they represent.
        for (index = 0; index < this.xNumSteps.length; index++) {
            this.handleStepPoint(index, this.xNumSteps[index]);
        }
    }
    Spectrum.prototype.getDistance = function (value) {
        var distances = [];
        for (var index = 0; index < this.xNumSteps.length - 1; index++) {
            distances[index] = fromPercentage(this.xVal, value, index);
        }
        return distances;
    };
    // Calculate the percentual distance over the whole scale of ranges.
    // direction: 0 = backwards / 1 = forwards
    Spectrum.prototype.getAbsoluteDistance = function (value, distances, direction) {
        var xPct_index = 0;
        // Calculate range where to start calculation
        if (value < this.xPct[this.xPct.length - 1]) {
            while (value > this.xPct[xPct_index + 1]) {
                xPct_index++;
            }
        }
        else if (value === this.xPct[this.xPct.length - 1]) {
            xPct_index = this.xPct.length - 2;
        }
        // If looking backwards and the value is exactly at a range separator then look one range further
        if (!direction && value === this.xPct[xPct_index + 1]) {
            xPct_index++;
        }
        if (distances === null) {
            distances = [];
        }
        var start_factor;
        var rest_factor = 1;
        var rest_rel_distance = distances[xPct_index];
        var range_pct = 0;
        var rel_range_distance = 0;
        var abs_distance_counter = 0;
        var range_counter = 0;
        // Calculate what part of the start range the value is
        if (direction) {
            start_factor = (value - this.xPct[xPct_index]) / (this.xPct[xPct_index + 1] - this.xPct[xPct_index]);
        }
        else {
            start_factor = (this.xPct[xPct_index + 1] - value) / (this.xPct[xPct_index + 1] - this.xPct[xPct_index]);
        }
        // Do until the complete distance across ranges is calculated
        while (rest_rel_distance > 0) {
            // Calculate the percentage of total range
            range_pct = this.xPct[xPct_index + 1 + range_counter] - this.xPct[xPct_index + range_counter];
            // Detect if the margin, padding or limit is larger then the current range and calculate
            if (distances[xPct_index + range_counter] * rest_factor + 100 - start_factor * 100 > 100) {
                // If larger then take the percentual distance of the whole range
                rel_range_distance = range_pct * start_factor;
                // Rest factor of relative percentual distance still to be calculated
                rest_factor = (rest_rel_distance - 100 * start_factor) / distances[xPct_index + range_counter];
                // Set start factor to 1 as for next range it does not apply.
                start_factor = 1;
            }
            else {
                // If smaller or equal then take the percentual distance of the calculate percentual part of that range
                rel_range_distance = ((distances[xPct_index + range_counter] * range_pct) / 100) * rest_factor;
                // No rest left as the rest fits in current range
                rest_factor = 0;
            }
            if (direction) {
                abs_distance_counter = abs_distance_counter - rel_range_distance;
                // Limit range to first range when distance becomes outside of minimum range
                if (this.xPct.length + range_counter >= 1) {
                    range_counter--;
                }
            }
            else {
                abs_distance_counter = abs_distance_counter + rel_range_distance;
                // Limit range to last range when distance becomes outside of maximum range
                if (this.xPct.length - range_counter >= 1) {
                    range_counter++;
                }
            }
            // Rest of relative percentual distance still to be calculated
            rest_rel_distance = distances[xPct_index + range_counter] * rest_factor;
        }
        return value + abs_distance_counter;
    };
    Spectrum.prototype.toStepping = function (value) {
        value = toStepping(this.xVal, this.xPct, value);
        return value;
    };
    Spectrum.prototype.fromStepping = function (value) {
        return fromStepping(this.xVal, this.xPct, value);
    };
    Spectrum.prototype.getStep = function (value) {
        value = getStep(this.xPct, this.xSteps, this.snap, value);
        return value;
    };
    Spectrum.prototype.getDefaultStep = function (value, isDown, size) {
        var j = getJ(value, this.xPct);
        // When at the top or stepping down, look at the previous sub-range
        if (value === 100 || (isDown && value === this.xPct[j - 1])) {
            j = Math.max(j - 1, 1);
        }
        return (this.xVal[j] - this.xVal[j - 1]) / size;
    };
    Spectrum.prototype.getNearbySteps = function (value) {
        var j = getJ(value, this.xPct);
        return {
            stepBefore: {
                startValue: this.xVal[j - 2],
                step: this.xNumSteps[j - 2],
                highestStep: this.xHighestCompleteStep[j - 2],
            },
            thisStep: {
                startValue: this.xVal[j - 1],
                step: this.xNumSteps[j - 1],
                highestStep: this.xHighestCompleteStep[j - 1],
            },
            stepAfter: {
                startValue: this.xVal[j],
                step: this.xNumSteps[j],
                highestStep: this.xHighestCompleteStep[j],
            },
        };
    };
    Spectrum.prototype.countStepDecimals = function () {
        var stepDecimals = this.xNumSteps.map(countDecimals);
        return Math.max.apply(null, stepDecimals);
    };
    Spectrum.prototype.hasNoSize = function () {
        return this.xVal[0] === this.xVal[this.xVal.length - 1];
    };
    // Outside testing
    Spectrum.prototype.convert = function (value) {
        return this.getStep(this.toStepping(value));
    };
    Spectrum.prototype.handleEntryPoint = function (index, value) {
        var percentage;
        // Covert min/max syntax to 0 and 100.
        if (index === "min") {
            percentage = 0;
        }
        else if (index === "max") {
            percentage = 100;
        }
        else {
            percentage = parseFloat(index);
        }
        // Check for correct input.
        if (!isNumeric(percentage) || !isNumeric(value[0])) {
            throw new Error("noUiSlider: 'range' value isn't numeric.");
        }
        // Store values.
        this.xPct.push(percentage);
        this.xVal.push(value[0]);
        var value1 = Number(value[1]);
        // NaN will evaluate to false too, but to keep
        // logging clear, set step explicitly. Make sure
        // not to override the 'step' setting with false.
        if (!percentage) {
            if (!isNaN(value1)) {
                this.xSteps[0] = value1;
            }
        }
        else {
            this.xSteps.push(isNaN(value1) ? false : value1);
        }
        this.xHighestCompleteStep.push(0);
    };
    Spectrum.prototype.handleStepPoint = function (i, n) {
        // Ignore 'false' stepping.
        if (!n) {
            return;
        }
        // Step over zero-length ranges (#948);
        if (this.xVal[i] === this.xVal[i + 1]) {
            this.xSteps[i] = this.xHighestCompleteStep[i] = this.xVal[i];
            return;
        }
        // Factor to range ratio
        this.xSteps[i] =
            fromPercentage([this.xVal[i], this.xVal[i + 1]], n, 0) / subRangeRatio(this.xPct[i], this.xPct[i + 1]);
        var totalSteps = (this.xVal[i + 1] - this.xVal[i]) / this.xNumSteps[i];
        var highestStep = Math.ceil(Number(totalSteps.toFixed(3)) - 1);
        var step = this.xVal[i] + this.xNumSteps[i] * highestStep;
        this.xHighestCompleteStep[i] = step;
    };
    return Spectrum;
}());
//endregion
//region Options
/*	Every input option is tested and parsed. This will prevent
    endless validation in internal methods. These tests are
    structured with an item for every option available. An
    option can be marked as required by setting the 'r' flag.
    The testing function is provided with three arguments:
        - The provided value for the option;
        - A reference to the options object;
        - The name for the option;

    The testing function returns false when an error is detected,
    or true when everything is OK. It can also modify the option
    object, to make sure all values can be correctly looped elsewhere. */
//region Defaults
var defaultFormatter = {
    to: function (value) {
        return value === undefined ? "" : value.toFixed(2);
    },
    from: Number,
};
var cssClasses = {
    target: "target",
    base: "base",
    origin: "origin",
    handle: "handle",
    handleLower: "handle-lower",
    handleUpper: "handle-upper",
    touchArea: "touch-area",
    horizontal: "horizontal",
    vertical: "vertical",
    background: "background",
    connect: "connect",
    connects: "connects",
    ltr: "ltr",
    rtl: "rtl",
    textDirectionLtr: "txt-dir-ltr",
    textDirectionRtl: "txt-dir-rtl",
    draggable: "draggable",
    drag: "state-drag",
    tap: "state-tap",
    active: "active",
    tooltip: "tooltip",
    pips: "pips",
    pipsHorizontal: "pips-horizontal",
    pipsVertical: "pips-vertical",
    marker: "marker",
    markerHorizontal: "marker-horizontal",
    markerVertical: "marker-vertical",
    markerNormal: "marker-normal",
    markerLarge: "marker-large",
    markerSub: "marker-sub",
    value: "value",
    valueHorizontal: "value-horizontal",
    valueVertical: "value-vertical",
    valueNormal: "value-normal",
    valueLarge: "value-large",
    valueSub: "value-sub",
};
// Namespaces of internal event listeners
var INTERNAL_EVENT_NS = {
    tooltips: ".__tooltips",
    aria: ".__aria",
};
//endregion
function testStep(parsed, entry) {
    if (!isNumeric(entry)) {
        throw new Error("noUiSlider: 'step' is not numeric.");
    }
    // The step option can still be used to set stepping
    // for linear sliders. Overwritten if set in 'range'.
    parsed.singleStep = entry;
}
function testKeyboardPageMultiplier(parsed, entry) {
    if (!isNumeric(entry)) {
        throw new Error("noUiSlider: 'keyboardPageMultiplier' is not numeric.");
    }
    parsed.keyboardPageMultiplier = entry;
}
function testKeyboardMultiplier(parsed, entry) {
    if (!isNumeric(entry)) {
        throw new Error("noUiSlider: 'keyboardMultiplier' is not numeric.");
    }
    parsed.keyboardMultiplier = entry;
}
function testKeyboardDefaultStep(parsed, entry) {
    if (!isNumeric(entry)) {
        throw new Error("noUiSlider: 'keyboardDefaultStep' is not numeric.");
    }
    parsed.keyboardDefaultStep = entry;
}
function testRange(parsed, entry) {
    // Filter incorrect input.
    if (typeof entry !== "object" || Array.isArray(entry)) {
        throw new Error("noUiSlider: 'range' is not an object.");
    }
    // Catch missing start or end.
    if (entry.min === undefined || entry.max === undefined) {
        throw new Error("noUiSlider: Missing 'min' or 'max' in 'range'.");
    }
    parsed.spectrum = new Spectrum(entry, parsed.snap || false, parsed.singleStep);
}
function testStart(parsed, entry) {
    entry = asArray(entry);
    // Validate input. Values aren't tested, as the public .val method
    // will always provide a valid location.
    if (!Array.isArray(entry) || !entry.length) {
        throw new Error("noUiSlider: 'start' option is incorrect.");
    }
    // Store the number of handles.
    parsed.handles = entry.length;
    // When the slider is initialized, the .val method will
    // be called with the start options.
    parsed.start = entry;
}
function testSnap(parsed, entry) {
    if (typeof entry !== "boolean") {
        throw new Error("noUiSlider: 'snap' option must be a boolean.");
    }
    // Enforce 100% stepping within subranges.
    parsed.snap = entry;
}
function testAnimate(parsed, entry) {
    if (typeof entry !== "boolean") {
        throw new Error("noUiSlider: 'animate' option must be a boolean.");
    }
    // Enforce 100% stepping within subranges.
    parsed.animate = entry;
}
function testAnimationDuration(parsed, entry) {
    if (typeof entry !== "number") {
        throw new Error("noUiSlider: 'animationDuration' option must be a number.");
    }
    parsed.animationDuration = entry;
}
function testConnect(parsed, entry) {
    var connect = [false];
    var i;
    // Map legacy options
    if (entry === "lower") {
        entry = [true, false];
    }
    else if (entry === "upper") {
        entry = [false, true];
    }
    // Handle boolean options
    if (entry === true || entry === false) {
        for (i = 1; i < parsed.handles; i++) {
            connect.push(entry);
        }
        connect.push(false);
    }
    // Reject invalid input
    else if (!Array.isArray(entry) || !entry.length || entry.length !== parsed.handles + 1) {
        throw new Error("noUiSlider: 'connect' option doesn't match handle count.");
    }
    else {
        connect = entry;
    }
    parsed.connect = connect;
}
function testOrientation(parsed, entry) {
    // Set orientation to an a numerical value for easy
    // array selection.
    switch (entry) {
        case "horizontal":
            parsed.ort = 0;
            break;
        case "vertical":
            parsed.ort = 1;
            break;
        default:
            throw new Error("noUiSlider: 'orientation' option is invalid.");
    }
}
function testMargin(parsed, entry) {
    if (!isNumeric(entry)) {
        throw new Error("noUiSlider: 'margin' option must be numeric.");
    }
    // Issue #582
    if (entry === 0) {
        return;
    }
    parsed.margin = parsed.spectrum.getDistance(entry);
}
function testLimit(parsed, entry) {
    if (!isNumeric(entry)) {
        throw new Error("noUiSlider: 'limit' option must be numeric.");
    }
    parsed.limit = parsed.spectrum.getDistance(entry);
    if (!parsed.limit || parsed.handles < 2) {
        throw new Error("noUiSlider: 'limit' option is only supported on linear sliders with 2 or more handles.");
    }
}
function testPadding(parsed, entry) {
    var index;
    if (!isNumeric(entry) && !Array.isArray(entry)) {
        throw new Error("noUiSlider: 'padding' option must be numeric or array of exactly 2 numbers.");
    }
    if (Array.isArray(entry) && !(entry.length === 2 || isNumeric(entry[0]) || isNumeric(entry[1]))) {
        throw new Error("noUiSlider: 'padding' option must be numeric or array of exactly 2 numbers.");
    }
    if (entry === 0) {
        return;
    }
    if (!Array.isArray(entry)) {
        entry = [entry, entry];
    }
    // 'getDistance' returns false for invalid values.
    parsed.padding = [parsed.spectrum.getDistance(entry[0]), parsed.spectrum.getDistance(entry[1])];
    for (index = 0; index < parsed.spectrum.xNumSteps.length - 1; index++) {
        // last "range" can't contain step size as it is purely an endpoint.
        if (parsed.padding[0][index] < 0 || parsed.padding[1][index] < 0) {
            throw new Error("noUiSlider: 'padding' option must be a positive number(s).");
        }
    }
    var totalPadding = entry[0] + entry[1];
    var firstValue = parsed.spectrum.xVal[0];
    var lastValue = parsed.spectrum.xVal[parsed.spectrum.xVal.length - 1];
    if (totalPadding / (lastValue - firstValue) > 1) {
        throw new Error("noUiSlider: 'padding' option must not exceed 100% of the range.");
    }
}
function testDirection(parsed, entry) {
    // Set direction as a numerical value for easy parsing.
    // Invert connection for RTL sliders, so that the proper
    // handles get the connect/background classes.
    switch (entry) {
        case "ltr":
            parsed.dir = 0;
            break;
        case "rtl":
            parsed.dir = 1;
            break;
        default:
            throw new Error("noUiSlider: 'direction' option was not recognized.");
    }
}
function testBehaviour(parsed, entry) {
    // Make sure the input is a string.
    if (typeof entry !== "string") {
        throw new Error("noUiSlider: 'behaviour' must be a string containing options.");
    }
    // Check if the string contains any keywords.
    // None are required.
    var tap = entry.indexOf("tap") >= 0;
    var drag = entry.indexOf("drag") >= 0;
    var fixed = entry.indexOf("fixed") >= 0;
    var snap = entry.indexOf("snap") >= 0;
    var hover = entry.indexOf("hover") >= 0;
    var unconstrained = entry.indexOf("unconstrained") >= 0;
    var invertConnects = entry.indexOf("invert-connects") >= 0;
    var dragAll = entry.indexOf("drag-all") >= 0;
    var smoothSteps = entry.indexOf("smooth-steps") >= 0;
    if (fixed) {
        if (parsed.handles !== 2) {
            throw new Error("noUiSlider: 'fixed' behaviour must be used with 2 handles");
        }
        // Use margin to enforce fixed state
        testMargin(parsed, parsed.start[1] - parsed.start[0]);
    }
    if (invertConnects && parsed.handles !== 2) {
        throw new Error("noUiSlider: 'invert-connects' behaviour must be used with 2 handles");
    }
    if (unconstrained && (parsed.margin || parsed.limit)) {
        throw new Error("noUiSlider: 'unconstrained' behaviour cannot be used with margin or limit");
    }
    parsed.events = {
        tap: tap || snap,
        drag: drag,
        dragAll: dragAll,
        smoothSteps: smoothSteps,
        fixed: fixed,
        snap: snap,
        hover: hover,
        unconstrained: unconstrained,
        invertConnects: invertConnects,
    };
}
function testTooltips(parsed, entry) {
    if (entry === false) {
        return;
    }
    if (entry === true || isValidPartialFormatter(entry)) {
        parsed.tooltips = [];
        for (var i = 0; i < parsed.handles; i++) {
            parsed.tooltips.push(entry);
        }
    }
    else {
        entry = asArray(entry);
        if (entry.length !== parsed.handles) {
            throw new Error("noUiSlider: must pass a formatter for all handles.");
        }
        entry.forEach(function (formatter) {
            if (typeof formatter !== "boolean" && !isValidPartialFormatter(formatter)) {
                throw new Error("noUiSlider: 'tooltips' must be passed a formatter or 'false'.");
            }
        });
        parsed.tooltips = entry;
    }
}
function testHandleAttributes(parsed, entry) {
    if (entry.length !== parsed.handles) {
        throw new Error("noUiSlider: must pass a attributes for all handles.");
    }
    parsed.handleAttributes = entry;
}
function testAriaFormat(parsed, entry) {
    if (!isValidPartialFormatter(entry)) {
        throw new Error("noUiSlider: 'ariaFormat' requires 'to' method.");
    }
    parsed.ariaFormat = entry;
}
function testFormat(parsed, entry) {
    if (!isValidFormatter(entry)) {
        throw new Error("noUiSlider: 'format' requires 'to' and 'from' methods.");
    }
    parsed.format = entry;
}
function testKeyboardSupport(parsed, entry) {
    if (typeof entry !== "boolean") {
        throw new Error("noUiSlider: 'keyboardSupport' option must be a boolean.");
    }
    parsed.keyboardSupport = entry;
}
function testDocumentElement(parsed, entry) {
    // This is an advanced option. Passed values are used without validation.
    parsed.documentElement = entry;
}
function testCssPrefix(parsed, entry) {
    if (typeof entry !== "string" && entry !== false) {
        throw new Error("noUiSlider: 'cssPrefix' must be a string or `false`.");
    }
    parsed.cssPrefix = entry;
}
function testCssClasses(parsed, entry) {
    if (typeof entry !== "object") {
        throw new Error("noUiSlider: 'cssClasses' must be an object.");
    }
    if (typeof parsed.cssPrefix === "string") {
        parsed.cssClasses = {};
        Object.keys(entry).forEach(function (key) {
            parsed.cssClasses[key] = parsed.cssPrefix + entry[key];
        });
    }
    else {
        parsed.cssClasses = entry;
    }
}
// Test all developer settings and parse to assumption-safe values.
function testOptions(options) {
    // To prove a fix for #537, freeze options here.
    // If the object is modified, an error will be thrown.
    // Object.freeze(options);
    var parsed = {
        margin: null,
        limit: null,
        padding: null,
        animate: true,
        animationDuration: 300,
        ariaFormat: defaultFormatter,
        format: defaultFormatter,
    };
    // Tests are executed in the order they are presented here.
    var tests = {
        step: { r: false, t: testStep },
        keyboardPageMultiplier: { r: false, t: testKeyboardPageMultiplier },
        keyboardMultiplier: { r: false, t: testKeyboardMultiplier },
        keyboardDefaultStep: { r: false, t: testKeyboardDefaultStep },
        start: { r: true, t: testStart },
        connect: { r: true, t: testConnect },
        direction: { r: true, t: testDirection },
        snap: { r: false, t: testSnap },
        animate: { r: false, t: testAnimate },
        animationDuration: { r: false, t: testAnimationDuration },
        range: { r: true, t: testRange },
        orientation: { r: false, t: testOrientation },
        margin: { r: false, t: testMargin },
        limit: { r: false, t: testLimit },
        padding: { r: false, t: testPadding },
        behaviour: { r: true, t: testBehaviour },
        ariaFormat: { r: false, t: testAriaFormat },
        format: { r: false, t: testFormat },
        tooltips: { r: false, t: testTooltips },
        keyboardSupport: { r: true, t: testKeyboardSupport },
        documentElement: { r: false, t: testDocumentElement },
        cssPrefix: { r: true, t: testCssPrefix },
        cssClasses: { r: true, t: testCssClasses },
        handleAttributes: { r: false, t: testHandleAttributes },
    };
    var defaults = {
        connect: false,
        direction: "ltr",
        behaviour: "tap",
        orientation: "horizontal",
        keyboardSupport: true,
        cssPrefix: "noUi-",
        cssClasses: cssClasses,
        keyboardPageMultiplier: 5,
        keyboardMultiplier: 1,
        keyboardDefaultStep: 10,
    };
    // AriaFormat defaults to regular format, if any.
    if (options.format && !options.ariaFormat) {
        options.ariaFormat = options.format;
    }
    // Run all options through a testing mechanism to ensure correct
    // input. It should be noted that options might get modified to
    // be handled properly. E.g. wrapping integers in arrays.
    Object.keys(tests).forEach(function (name) {
        // If the option isn't set, but it is required, throw an error.
        if (!isSet(options[name]) && defaults[name] === undefined) {
            if (tests[name].r) {
                throw new Error("noUiSlider: '" + name + "' is required.");
            }
            return;
        }
        tests[name].t(parsed, !isSet(options[name]) ? defaults[name] : options[name]);
    });
    // Forward pips options
    parsed.pips = options.pips;
    // All recent browsers accept unprefixed transform.
    // We need -ms- for IE9 and -webkit- for older Android;
    // Assume use of -webkit- if unprefixed and -ms- are not supported.
    // https://caniuse.com/#feat=transforms2d
    var d = document.createElement("div");
    var msPrefix = d.style.msTransform !== undefined;
    var noPrefix = d.style.transform !== undefined;
    parsed.transformRule = noPrefix ? "transform" : msPrefix ? "msTransform" : "webkitTransform";
    // Pips don't move, so we can place them using left/top.
    var styles = [
        ["left", "top"],
        ["right", "bottom"],
    ];
    parsed.style = styles[parsed.dir][parsed.ort];
    return parsed;
}
//endregion
function scope(target, options, originalOptions) {
    var actions = getActions();
    var supportsTouchActionNone = getSupportsTouchActionNone();
    var supportsPassive = supportsTouchActionNone && getSupportsPassive();
    // All variables local to 'scope' are prefixed with 'scope_'
    // Slider DOM Nodes
    var scope_Target = target;
    var scope_Base;
    var scope_ConnectBase;
    var scope_Handles;
    var scope_Connects;
    var scope_Pips;
    var scope_Tooltips;
    // Slider state values
    var scope_Spectrum = options.spectrum;
    var scope_Values = [];
    var scope_Locations = [];
    var scope_HandleNumbers = [];
    var scope_ActiveHandlesCount = 0;
    var scope_Events = {};
    var scope_ConnectsInverted = false;
    // Document Nodes
    var scope_Document = target.ownerDocument;
    var scope_DocumentElement = options.documentElement || scope_Document.documentElement;
    var scope_Body = scope_Document.body;
    // For horizontal sliders in standard ltr documents,
    // make .noUi-origin overflow to the left so the document doesn't scroll.
    var scope_DirOffset = scope_Document.dir === "rtl" || options.ort === 1 ? 0 : 100;
    // Creates a node, adds it to target, returns the new node.
    function addNodeTo(addTarget, className) {
        var div = scope_Document.createElement("div");
        if (className) {
            addClass(div, className);
        }
        addTarget.appendChild(div);
        return div;
    }
    // Append a origin to the base
    function addOrigin(base, handleNumber) {
        var origin = addNodeTo(base, options.cssClasses.origin);
        var handle = addNodeTo(origin, options.cssClasses.handle);
        addNodeTo(handle, options.cssClasses.touchArea);
        handle.setAttribute("data-handle", String(handleNumber));
        if (options.keyboardSupport) {
            // https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex
            // 0 = focusable and reachable
            handle.setAttribute("tabindex", "0");
            handle.addEventListener("keydown", function (event) {
                return eventKeydown(event, handleNumber);
            });
        }
        if (options.handleAttributes !== undefined) {
            var attributes_1 = options.handleAttributes[handleNumber];
            Object.keys(attributes_1).forEach(function (attribute) {
                handle.setAttribute(attribute, attributes_1[attribute]);
            });
        }
        handle.setAttribute("role", "slider");
        handle.setAttribute("aria-orientation", options.ort ? "vertical" : "horizontal");
        if (handleNumber === 0) {
            addClass(handle, options.cssClasses.handleLower);
        }
        else if (handleNumber === options.handles - 1) {
            addClass(handle, options.cssClasses.handleUpper);
        }
        origin.handle = handle;
        return origin;
    }
    // Insert nodes for connect elements
    function addConnect(base, add) {
        if (!add) {
            return false;
        }
        return addNodeTo(base, options.cssClasses.connect);
    }
    // Add handles to the slider base.
    function addElements(connectOptions, base) {
        scope_ConnectBase = addNodeTo(base, options.cssClasses.connects);
        scope_Handles = [];
        scope_Connects = [];
        scope_Connects.push(addConnect(scope_ConnectBase, connectOptions[0]));
        // [::::O====O====O====]
        // connectOptions = [0, 1, 1, 1]
        for (var i = 0; i < options.handles; i++) {
            // Keep a list of all added handles.
            scope_Handles.push(addOrigin(base, i));
            scope_HandleNumbers[i] = i;
            scope_Connects.push(addConnect(scope_ConnectBase, connectOptions[i + 1]));
        }
    }
    // Initialize a single slider.
    function addSlider(addTarget) {
        // Apply classes and data to the target.
        addClass(addTarget, options.cssClasses.target);
        if (options.dir === 0) {
            addClass(addTarget, options.cssClasses.ltr);
        }
        else {
            addClass(addTarget, options.cssClasses.rtl);
        }
        if (options.ort === 0) {
            addClass(addTarget, options.cssClasses.horizontal);
        }
        else {
            addClass(addTarget, options.cssClasses.vertical);
        }
        var textDirection = getComputedStyle(addTarget).direction;
        if (textDirection === "rtl") {
            addClass(addTarget, options.cssClasses.textDirectionRtl);
        }
        else {
            addClass(addTarget, options.cssClasses.textDirectionLtr);
        }
        return addNodeTo(addTarget, options.cssClasses.base);
    }
    function addTooltip(handle, handleNumber) {
        if (!options.tooltips || !options.tooltips[handleNumber]) {
            return false;
        }
        return addNodeTo(handle.firstChild, options.cssClasses.tooltip);
    }
    function isSliderDisabled() {
        return scope_Target.hasAttribute("disabled");
    }
    // Disable the slider dragging if any handle is disabled
    function isHandleDisabled(handleNumber) {
        var handleOrigin = scope_Handles[handleNumber];
        return handleOrigin.hasAttribute("disabled");
    }
    function disable(handleNumber) {
        if (handleNumber !== null && handleNumber !== undefined) {
            scope_Handles[handleNumber].setAttribute("disabled", "");
            scope_Handles[handleNumber].handle.removeAttribute("tabindex");
        }
        else {
            scope_Target.setAttribute("disabled", "");
            scope_Handles.forEach(function (handle) {
                handle.handle.removeAttribute("tabindex");
            });
        }
    }
    function enable(handleNumber) {
        if (handleNumber !== null && handleNumber !== undefined) {
            scope_Handles[handleNumber].removeAttribute("disabled");
            scope_Handles[handleNumber].handle.setAttribute("tabindex", "0");
        }
        else {
            scope_Target.removeAttribute("disabled");
            scope_Handles.forEach(function (handle) {
                handle.removeAttribute("disabled");
                handle.handle.setAttribute("tabindex", "0");
            });
        }
    }
    function removeTooltips() {
        if (scope_Tooltips) {
            removeEvent("update" + INTERNAL_EVENT_NS.tooltips);
            scope_Tooltips.forEach(function (tooltip) {
                if (tooltip) {
                    removeElement(tooltip);
                }
            });
            scope_Tooltips = null;
        }
    }
    // The tooltips option is a shorthand for using the 'update' event.
    function tooltips() {
        removeTooltips();
        // Tooltips are added with options.tooltips in original order.
        scope_Tooltips = scope_Handles.map(addTooltip);
        bindEvent("update" + INTERNAL_EVENT_NS.tooltips, function (values, handleNumber, unencoded) {
            if (!scope_Tooltips || !options.tooltips) {
                return;
            }
            if (scope_Tooltips[handleNumber] === false) {
                return;
            }
            var formattedValue = values[handleNumber];
            if (options.tooltips[handleNumber] !== true) {
                formattedValue = options.tooltips[handleNumber].to(unencoded[handleNumber]);
            }
            scope_Tooltips[handleNumber].innerHTML = formattedValue;
        });
    }
    function aria() {
        removeEvent("update" + INTERNAL_EVENT_NS.aria);
        bindEvent("update" + INTERNAL_EVENT_NS.aria, function (values, handleNumber, unencoded, tap, positions) {
            // Update Aria Values for all handles, as a change in one changes min and max values for the next.
            scope_HandleNumbers.forEach(function (index) {
                var handle = scope_Handles[index];
                var min = checkHandlePosition(scope_Locations, index, 0, true, true, true);
                var max = checkHandlePosition(scope_Locations, index, 100, true, true, true);
                var now = positions[index];
                // Formatted value for display
                var text = String(options.ariaFormat.to(unencoded[index]));
                // Map to slider range values
                min = scope_Spectrum.fromStepping(min).toFixed(1);
                max = scope_Spectrum.fromStepping(max).toFixed(1);
                now = scope_Spectrum.fromStepping(now).toFixed(1);
                handle.children[0].setAttribute("aria-valuemin", min);
                handle.children[0].setAttribute("aria-valuemax", max);
                handle.children[0].setAttribute("aria-valuenow", now);
                handle.children[0].setAttribute("aria-valuetext", text);
            });
        });
    }
    function getGroup(pips) {
        // Use the range.
        if (pips.mode === PipsMode.Range || pips.mode === PipsMode.Steps) {
            return scope_Spectrum.xVal;
        }
        if (pips.mode === PipsMode.Count) {
            if (pips.values < 2) {
                throw new Error("noUiSlider: 'values' (>= 2) required for mode 'count'.");
            }
            // Divide 0 - 100 in 'count' parts.
            var interval = pips.values - 1;
            var spread = 100 / interval;
            var values = [];
            // List these parts and have them handled as 'positions'.
            while (interval--) {
                values[interval] = interval * spread;
            }
            values.push(100);
            return mapToRange(values, pips.stepped);
        }
        if (pips.mode === PipsMode.Positions) {
            // Map all percentages to on-range values.
            return mapToRange(pips.values, pips.stepped);
        }
        if (pips.mode === PipsMode.Values) {
            // If the value must be stepped, it needs to be converted to a percentage first.
            if (pips.stepped) {
                return pips.values.map(function (value) {
                    // Convert to percentage, apply step, return to value.
                    return scope_Spectrum.fromStepping(scope_Spectrum.getStep(scope_Spectrum.toStepping(value)));
                });
            }
            // Otherwise, we can simply use the values.
            return pips.values;
        }
        return []; // pips.mode = never
    }
    function mapToRange(values, stepped) {
        return values.map(function (value) {
            return scope_Spectrum.fromStepping(stepped ? scope_Spectrum.getStep(value) : value);
        });
    }
    function generateSpread(pips) {
        function safeIncrement(value, increment) {
            // Avoid floating point variance by dropping the smallest decimal places.
            return Number((value + increment).toFixed(7));
        }
        var group = getGroup(pips);
        var indexes = {};
        var firstInRange = scope_Spectrum.xVal[0];
        var lastInRange = scope_Spectrum.xVal[scope_Spectrum.xVal.length - 1];
        var ignoreFirst = false;
        var ignoreLast = false;
        var prevPct = 0;
        // Create a copy of the group, sort it and filter away all duplicates.
        group = unique(group.slice().sort(function (a, b) {
            return a - b;
        }));
        // Make sure the range starts with the first element.
        if (group[0] !== firstInRange) {
            group.unshift(firstInRange);
            ignoreFirst = true;
        }
        // Likewise for the last one.
        if (group[group.length - 1] !== lastInRange) {
            group.push(lastInRange);
            ignoreLast = true;
        }
        group.forEach(function (current, index) {
            // Get the current step and the lower + upper positions.
            var step;
            var i;
            var q;
            var low = current;
            var high = group[index + 1];
            var newPct;
            var pctDifference;
            var pctPos;
            var type;
            var steps;
            var realSteps;
            var stepSize;
            var isSteps = pips.mode === PipsMode.Steps;
            // When using 'steps' mode, use the provided steps.
            // Otherwise, we'll step on to the next subrange.
            if (isSteps) {
                step = scope_Spectrum.xNumSteps[index];
            }
            // Default to a 'full' step.
            if (!step) {
                step = high - low;
            }
            // If high is undefined we are at the last subrange. Make sure it iterates once (#1088)
            if (high === undefined) {
                high = low;
            }
            // Make sure step isn't 0, which would cause an infinite loop (#654)
            step = Math.max(step, 0.0000001);
            // Find all steps in the subrange.
            for (i = low; i <= high; i = safeIncrement(i, step)) {
                // Get the percentage value for the current step,
                // calculate the size for the subrange.
                newPct = scope_Spectrum.toStepping(i);
                pctDifference = newPct - prevPct;
                steps = pctDifference / (pips.density || 1);
                realSteps = Math.round(steps);
                // This ratio represents the amount of percentage-space a point indicates.
                // For a density 1 the points/percentage = 1. For density 2, that percentage needs to be re-divided.
                // Round the percentage offset to an even number, then divide by two
                // to spread the offset on both sides of the range.
                stepSize = pctDifference / realSteps;
                // Divide all points evenly, adding the correct number to this subrange.
                // Run up to <= so that 100% gets a point, event if ignoreLast is set.
                for (q = 1; q <= realSteps; q += 1) {
                    // The ratio between the rounded value and the actual size might be ~1% off.
                    // Correct the percentage offset by the number of points
                    // per subrange. density = 1 will result in 100 points on the
                    // full range, 2 for 50, 4 for 25, etc.
                    pctPos = prevPct + q * stepSize;
                    indexes[pctPos.toFixed(5)] = [scope_Spectrum.fromStepping(pctPos), 0];
                }
                // Determine the point type.
                type = group.indexOf(i) > -1 ? PipsType.LargeValue : isSteps ? PipsType.SmallValue : PipsType.NoValue;
                // Enforce the 'ignoreFirst' option by overwriting the type for 0.
                if (!index && ignoreFirst && i !== high) {
                    type = 0;
                }
                if (!(i === high && ignoreLast)) {
                    // Mark the 'type' of this point. 0 = plain, 1 = real value, 2 = step value.
                    indexes[newPct.toFixed(5)] = [i, type];
                }
                // Update the percentage count.
                prevPct = newPct;
            }
        });
        return indexes;
    }
    function addMarking(spread, filterFunc, formatter) {
        var _a, _b;
        var element = scope_Document.createElement("div");
        var valueSizeClasses = (_a = {},
            _a[PipsType.None] = "",
            _a[PipsType.NoValue] = options.cssClasses.valueNormal,
            _a[PipsType.LargeValue] = options.cssClasses.valueLarge,
            _a[PipsType.SmallValue] = options.cssClasses.valueSub,
            _a);
        var markerSizeClasses = (_b = {},
            _b[PipsType.None] = "",
            _b[PipsType.NoValue] = options.cssClasses.markerNormal,
            _b[PipsType.LargeValue] = options.cssClasses.markerLarge,
            _b[PipsType.SmallValue] = options.cssClasses.markerSub,
            _b);
        var valueOrientationClasses = [options.cssClasses.valueHorizontal, options.cssClasses.valueVertical];
        var markerOrientationClasses = [options.cssClasses.markerHorizontal, options.cssClasses.markerVertical];
        addClass(element, options.cssClasses.pips);
        addClass(element, options.ort === 0 ? options.cssClasses.pipsHorizontal : options.cssClasses.pipsVertical);
        function getClasses(type, source) {
            var a = source === options.cssClasses.value;
            var orientationClasses = a ? valueOrientationClasses : markerOrientationClasses;
            var sizeClasses = a ? valueSizeClasses : markerSizeClasses;
            return source + " " + orientationClasses[options.ort] + " " + sizeClasses[type];
        }
        function addSpread(offset, value, type) {
            // Apply the filter function, if it is set.
            type = filterFunc ? filterFunc(value, type) : type;
            if (type === PipsType.None) {
                return;
            }
            // Add a marker for every point
            var node = addNodeTo(element, false);
            node.className = getClasses(type, options.cssClasses.marker);
            node.style[options.style] = offset + "%";
            // Values are only appended for points marked '1' or '2'.
            if (type > PipsType.NoValue) {
                node = addNodeTo(element, false);
                node.className = getClasses(type, options.cssClasses.value);
                node.setAttribute("data-value", String(value));
                node.style[options.style] = offset + "%";
                node.innerHTML = String(formatter.to(value));
            }
        }
        // Append all points.
        Object.keys(spread).forEach(function (offset) {
            addSpread(offset, spread[offset][0], spread[offset][1]);
        });
        return element;
    }
    function removePips() {
        if (scope_Pips) {
            removeElement(scope_Pips);
            scope_Pips = null;
        }
    }
    function pips(pips) {
        // Fix #669
        removePips();
        var spread = generateSpread(pips);
        var filter = pips.filter;
        var format = pips.format || {
            to: function (value) {
                return String(Math.round(value));
            },
        };
        scope_Pips = scope_Target.appendChild(addMarking(spread, filter, format));
        return scope_Pips;
    }
    // Shorthand for base dimensions.
    function baseSize() {
        var rect = scope_Base.getBoundingClientRect();
        var alt = ("offset" + ["Width", "Height"][options.ort]);
        return options.ort === 0 ? rect.width || scope_Base[alt] : rect.height || scope_Base[alt];
    }
    // Handler for attaching events trough a proxy.
    function attachEvent(events, element, callback, data) {
        // This function can be used to 'filter' events to the slider.
        // element is a node, not a nodeList
        var method = function (event) {
            var e = fixEvent(event, data.pageOffset, data.target || element);
            // fixEvent returns false if this event has a different target
            // when handling (multi-) touch events;
            if (!e) {
                return false;
            }
            // doNotReject is passed by all end events to make sure released touches
            // are not rejected, leaving the slider "stuck" to the cursor;
            if (isSliderDisabled() && !data.doNotReject) {
                return false;
            }
            // Stop if an active 'tap' transition is taking place.
            if (hasClass(scope_Target, options.cssClasses.tap) && !data.doNotReject) {
                return false;
            }
            // Ignore right or middle clicks on start #454
            if (events === actions.start && e.buttons !== undefined && e.buttons > 1) {
                return false;
            }
            // Ignore right or middle clicks on start #454
            if (data.hover && e.buttons) {
                return false;
            }
            // 'supportsPassive' is only true if a browser also supports touch-action: none in CSS.
            // iOS safari does not, so it doesn't get to benefit from passive scrolling. iOS does support
            // touch-action: manipulation, but that allows panning, which breaks
            // sliders after zooming/on non-responsive pages.
            // See: https://bugs.webkit.org/show_bug.cgi?id=133112
            if (!supportsPassive) {
                e.preventDefault();
            }
            e.calcPoint = e.points[options.ort];
            // Call the event handler with the event [ and additional data ].
            callback(e, data);
            return;
        };
        var methods = [];
        // Bind a closure on the target for every event type.
        events.split(" ").forEach(function (eventName) {
            element.addEventListener(eventName, method, supportsPassive ? { passive: true } : false);
            methods.push([eventName, method]);
        });
        return methods;
    }
    // Provide a clean event with standardized offset values.
    function fixEvent(e, pageOffset, eventTarget) {
        // Filter the event to register the type, which can be
        // touch, mouse or pointer. Offset changes need to be
        // made on an event specific basis.
        var touch = e.type.indexOf("touch") === 0;
        var mouse = e.type.indexOf("mouse") === 0;
        var pointer = e.type.indexOf("pointer") === 0;
        var x = 0;
        var y = 0;
        // IE10 implemented pointer events with a prefix;
        if (e.type.indexOf("MSPointer") === 0) {
            pointer = true;
        }
        // Erroneous events seem to be passed in occasionally on iOS/iPadOS after user finishes interacting with
        // the slider. They appear to be of type MouseEvent, yet they don't have usual properties set. Ignore
        // events that have no touches or buttons associated with them. (#1057, #1079, #1095)
        if (e.type === "mousedown" && !e.buttons && !e.touches) {
            return false;
        }
        // The only thing one handle should be concerned about is the touches that originated on top of it.
        if (touch) {
            // Returns true if a touch originated on the target.
            var isTouchOnTarget = function (checkTouch) {
                var target = checkTouch.target;
                return (target === eventTarget ||
                    eventTarget.contains(target) ||
                    (e.composed && e.composedPath().shift() === eventTarget));
            };
            // In the case of touchstart events, we need to make sure there is still no more than one
            // touch on the target so we look amongst all touches.
            if (e.type === "touchstart") {
                var targetTouches = Array.prototype.filter.call(e.touches, isTouchOnTarget);
                // Do not support more than one touch per handle.
                if (targetTouches.length > 1) {
                    return false;
                }
                x = targetTouches[0].pageX;
                y = targetTouches[0].pageY;
            }
            else {
                // In the other cases, find on changedTouches is enough.
                var targetTouch = Array.prototype.find.call(e.changedTouches, isTouchOnTarget);
                // Cancel if the target touch has not moved.
                if (!targetTouch) {
                    return false;
                }
                x = targetTouch.pageX;
                y = targetTouch.pageY;
            }
        }
        pageOffset = pageOffset || getPageOffset(scope_Document);
        if (mouse || pointer) {
            x = e.clientX + pageOffset.x;
            y = e.clientY + pageOffset.y;
        }
        e.pageOffset = pageOffset;
        e.points = [x, y];
        e.cursor = mouse || pointer; // Fix #435
        return e;
    }
    // Translate a coordinate in the document to a percentage on the slider
    function calcPointToPercentage(calcPoint) {
        var location = calcPoint - offset(scope_Base, options.ort);
        var proposal = (location * 100) / baseSize();
        // Clamp proposal between 0% and 100%
        // Out-of-bound coordinates may occur when .noUi-base pseudo-elements
        // are used (e.g. contained handles feature)
        proposal = limit(proposal);
        return options.dir ? 100 - proposal : proposal;
    }
    // Find handle closest to a certain percentage on the slider
    function getClosestHandle(clickedPosition) {
        var smallestDifference = 100;
        var handleNumber = false;
        scope_Handles.forEach(function (handle, index) {
            // Disabled handles are ignored
            if (isHandleDisabled(index)) {
                return;
            }
            var handlePosition = scope_Locations[index];
            var differenceWithThisHandle = Math.abs(handlePosition - clickedPosition);
            // Initial state
            var clickAtEdge = differenceWithThisHandle === 100 && smallestDifference === 100;
            // Difference with this handle is smaller than the previously checked handle
            var isCloser = differenceWithThisHandle < smallestDifference;
            var isCloserAfter = differenceWithThisHandle <= smallestDifference && clickedPosition > handlePosition;
            if (isCloser || isCloserAfter || clickAtEdge) {
                handleNumber = index;
                smallestDifference = differenceWithThisHandle;
            }
        });
        return handleNumber;
    }
    // Fire 'end' when a mouse or pen leaves the document.
    function documentLeave(event, data) {
        if (event.type === "mouseout" &&
            event.target.nodeName === "HTML" &&
            event.relatedTarget === null) {
            eventEnd(event, data);
        }
    }
    // Handle movement on document for handle and range drag.
    function eventMove(event, data) {
        // Fix #498
        // Check value of .buttons in 'start' to work around a bug in IE10 mobile (data.buttonsProperty).
        // https://connect.microsoft.com/IE/feedback/details/927005/mobile-ie10-windows-phone-buttons-property-of-pointermove-event-always-zero
        // IE9 has .buttons and .which zero on mousemove.
        // Firefox breaks the spec MDN defines.
        if (navigator.appVersion.indexOf("MSIE 9") === -1 && event.buttons === 0 && data.buttonsProperty !== 0) {
            return eventEnd(event, data);
        }
        // Check if we are moving up or down
        var movement = (options.dir ? -1 : 1) * (event.calcPoint - data.startCalcPoint);
        // Convert the movement into a percentage of the slider width/height
        var proposal = (movement * 100) / data.baseSize;
        moveHandles(movement > 0, proposal, data.locations, data.handleNumbers, data.connect);
    }
    // Unbind move events on document, call callbacks.
    function eventEnd(event, data) {
        // The handle is no longer active, so remove the class.
        if (data.handle) {
            removeClass(data.handle, options.cssClasses.active);
            scope_ActiveHandlesCount -= 1;
        }
        // Unbind the move and end events, which are added on 'start'.
        data.listeners.forEach(function (c) {
            scope_DocumentElement.removeEventListener(c[0], c[1]);
        });
        if (scope_ActiveHandlesCount === 0) {
            // Remove dragging class.
            removeClass(scope_Target, options.cssClasses.drag);
            setZindex();
            // Remove cursor styles and text-selection events bound to the body.
            if (event.cursor) {
                scope_Body.style.cursor = "";
                scope_Body.removeEventListener("selectstart", preventDefault);
            }
        }
        if (options.events.smoothSteps) {
            data.handleNumbers.forEach(function (handleNumber) {
                setHandle(handleNumber, scope_Locations[handleNumber], true, true, false, false);
            });
            data.handleNumbers.forEach(function (handleNumber) {
                fireEvent("update", handleNumber);
            });
        }
        data.handleNumbers.forEach(function (handleNumber) {
            fireEvent("change", handleNumber);
            fireEvent("set", handleNumber);
            fireEvent("end", handleNumber);
        });
    }
    // Bind move events on document.
    function eventStart(event, data) {
        // Ignore event if any handle is disabled
        if (data.handleNumbers.some(isHandleDisabled)) {
            return;
        }
        var handle;
        if (data.handleNumbers.length === 1) {
            var handleOrigin = scope_Handles[data.handleNumbers[0]];
            handle = handleOrigin.children[0];
            scope_ActiveHandlesCount += 1;
            // Mark the handle as 'active' so it can be styled.
            addClass(handle, options.cssClasses.active);
        }
        // A drag should never propagate up to the 'tap' event.
        event.stopPropagation();
        // Record the event listeners.
        var listeners = [];
        // Attach the move and end events.
        var moveEvent = attachEvent(actions.move, scope_DocumentElement, eventMove, {
            // The event target has changed so we need to propagate the original one so that we keep
            // relying on it to extract target touches.
            target: event.target,
            handle: handle,
            connect: data.connect,
            listeners: listeners,
            startCalcPoint: event.calcPoint,
            baseSize: baseSize(),
            pageOffset: event.pageOffset,
            handleNumbers: data.handleNumbers,
            buttonsProperty: event.buttons,
            locations: scope_Locations.slice(),
        });
        var endEvent = attachEvent(actions.end, scope_DocumentElement, eventEnd, {
            target: event.target,
            handle: handle,
            listeners: listeners,
            doNotReject: true,
            handleNumbers: data.handleNumbers,
        });
        var outEvent = attachEvent("mouseout", scope_DocumentElement, documentLeave, {
            target: event.target,
            handle: handle,
            listeners: listeners,
            doNotReject: true,
            handleNumbers: data.handleNumbers,
        });
        // We want to make sure we pushed the listeners in the listener list rather than creating
        // a new one as it has already been passed to the event handlers.
        listeners.push.apply(listeners, moveEvent.concat(endEvent, outEvent));
        // Text selection isn't an issue on touch devices,
        // so adding cursor styles can be skipped.
        if (event.cursor) {
            // Prevent the 'I' cursor and extend the range-drag cursor.
            scope_Body.style.cursor = getComputedStyle(event.target).cursor;
            // Mark the target with a dragging state.
            if (scope_Handles.length > 1) {
                addClass(scope_Target, options.cssClasses.drag);
            }
            // Prevent text selection when dragging the handles.
            // In noUiSlider <= 9.2.0, this was handled by calling preventDefault on mouse/touch start/move,
            // which is scroll blocking. The selectstart event is supported by FireFox starting from version 52,
            // meaning the only holdout is iOS Safari. This doesn't matter: text selection isn't triggered there.
            // The 'cursor' flag is false.
            // See: http://caniuse.com/#search=selectstart
            scope_Body.addEventListener("selectstart", preventDefault, false);
        }
        data.handleNumbers.forEach(function (handleNumber) {
            fireEvent("start", handleNumber);
        });
    }
    // Move closest handle to tapped location.
    function eventTap(event) {
        // The tap event shouldn't propagate up
        event.stopPropagation();
        var proposal = calcPointToPercentage(event.calcPoint);
        var handleNumber = getClosestHandle(proposal);
        // Tackle the case that all handles are 'disabled'.
        if (handleNumber === false) {
            return;
        }
        // Flag the slider as it is now in a transitional state.
        // Transition takes a configurable amount of ms (default 300). Re-enable the slider after that.
        if (!options.events.snap) {
            addClassFor(scope_Target, options.cssClasses.tap, options.animationDuration);
        }
        setHandle(handleNumber, proposal, true, true);
        setZindex();
        fireEvent("slide", handleNumber, true);
        fireEvent("update", handleNumber, true);
        if (!options.events.snap) {
            fireEvent("change", handleNumber, true);
            fireEvent("set", handleNumber, true);
        }
        else {
            eventStart(event, { handleNumbers: [handleNumber] });
        }
    }
    // Fires a 'hover' event for a hovered mouse/pen position.
    function eventHover(event) {
        var proposal = calcPointToPercentage(event.calcPoint);
        var to = scope_Spectrum.getStep(proposal);
        var value = scope_Spectrum.fromStepping(to);
        Object.keys(scope_Events).forEach(function (targetEvent) {
            if ("hover" === targetEvent.split(".")[0]) {
                scope_Events[targetEvent].forEach(function (callback) {
                    callback.call(scope_Self, value);
                });
            }
        });
    }
    // Handles keydown on focused handles
    // Don't move the document when pressing arrow keys on focused handles
    function eventKeydown(event, handleNumber) {
        if (isSliderDisabled() || isHandleDisabled(handleNumber)) {
            return false;
        }
        var horizontalKeys = ["Left", "Right"];
        var verticalKeys = ["Down", "Up"];
        var largeStepKeys = ["PageDown", "PageUp"];
        var edgeKeys = ["Home", "End"];
        if (options.dir && !options.ort) {
            // On an right-to-left slider, the left and right keys act inverted
            horizontalKeys.reverse();
        }
        else if (options.ort && !options.dir) {
            // On a top-to-bottom slider, the up and down keys act inverted
            verticalKeys.reverse();
            largeStepKeys.reverse();
        }
        // Strip "Arrow" for IE compatibility. https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key
        var key = event.key.replace("Arrow", "");
        var isLargeDown = key === largeStepKeys[0];
        var isLargeUp = key === largeStepKeys[1];
        var isDown = key === verticalKeys[0] || key === horizontalKeys[0] || isLargeDown;
        var isUp = key === verticalKeys[1] || key === horizontalKeys[1] || isLargeUp;
        var isMin = key === edgeKeys[0];
        var isMax = key === edgeKeys[1];
        if (!isDown && !isUp && !isMin && !isMax) {
            return true;
        }
        event.preventDefault();
        var to;
        if (isUp || isDown) {
            var direction = isDown ? 0 : 1;
            var steps = getNextStepsForHandle(handleNumber);
            var step = steps[direction];
            // At the edge of a slider, do nothing
            if (step === null) {
                return false;
            }
            // No step set, use the default of 10% of the sub-range
            if (step === false) {
                step = scope_Spectrum.getDefaultStep(scope_Locations[handleNumber], isDown, options.keyboardDefaultStep);
            }
            if (isLargeUp || isLargeDown) {
                step *= options.keyboardPageMultiplier;
            }
            else {
                step *= options.keyboardMultiplier;
            }
            // Step over zero-length ranges (#948);
            step = Math.max(step, 0.0000001);
            // Decrement for down steps
            step = (isDown ? -1 : 1) * step;
            to = scope_Values[handleNumber] + step;
        }
        else if (isMax) {
            // End key
            to = options.spectrum.xVal[options.spectrum.xVal.length - 1];
        }
        else {
            // Home key
            to = options.spectrum.xVal[0];
        }
        setHandle(handleNumber, scope_Spectrum.toStepping(to), true, true);
        fireEvent("slide", handleNumber);
        fireEvent("update", handleNumber);
        fireEvent("change", handleNumber);
        fireEvent("set", handleNumber);
        return false;
    }
    // Attach events to several slider parts.
    function bindSliderEvents(behaviour) {
        // Attach the standard drag event to the handles.
        if (!behaviour.fixed) {
            scope_Handles.forEach(function (handle, index) {
                // These events are only bound to the visual handle
                // element, not the 'real' origin element.
                attachEvent(actions.start, handle.children[0], eventStart, {
                    handleNumbers: [index],
                });
            });
        }
        // Attach the tap event to the slider base.
        if (behaviour.tap) {
            attachEvent(actions.start, scope_Base, eventTap, {});
        }
        // Fire hover events
        if (behaviour.hover) {
            attachEvent(actions.move, scope_Base, eventHover, {
                hover: true,
            });
        }
        // Make the range draggable.
        if (behaviour.drag) {
            scope_Connects.forEach(function (connect, index) {
                if (connect === false || index === 0 || index === scope_Connects.length - 1) {
                    return;
                }
                var handleBefore = scope_Handles[index - 1];
                var handleAfter = scope_Handles[index];
                var eventHolders = [connect];
                var handlesToDrag = [handleBefore, handleAfter];
                var handleNumbersToDrag = [index - 1, index];
                addClass(connect, options.cssClasses.draggable);
                // When the range is fixed, the entire range can
                // be dragged by the handles. The handle in the first
                // origin will propagate the start event upward,
                // but it needs to be bound manually on the other.
                if (behaviour.fixed) {
                    eventHolders.push(handleBefore.children[0]);
                    eventHolders.push(handleAfter.children[0]);
                }
                if (behaviour.dragAll) {
                    handlesToDrag = scope_Handles;
                    handleNumbersToDrag = scope_HandleNumbers;
                }
                eventHolders.forEach(function (eventHolder) {
                    attachEvent(actions.start, eventHolder, eventStart, {
                        handles: handlesToDrag,
                        handleNumbers: handleNumbersToDrag,
                        connect: connect,
                    });
                });
            });
        }
    }
    // Attach an event to this slider, possibly including a namespace
    function bindEvent(namespacedEvent, callback) {
        scope_Events[namespacedEvent] = scope_Events[namespacedEvent] || [];
        scope_Events[namespacedEvent].push(callback);
        // If the event bound is 'update,' fire it immediately for all handles.
        if (namespacedEvent.split(".")[0] === "update") {
            scope_Handles.forEach(function (a, index) {
                fireEvent("update", index);
            });
        }
    }
    function isInternalNamespace(namespace) {
        return namespace === INTERNAL_EVENT_NS.aria || namespace === INTERNAL_EVENT_NS.tooltips;
    }
    // Undo attachment of event
    function removeEvent(namespacedEvent) {
        var event = namespacedEvent && namespacedEvent.split(".")[0];
        var namespace = event ? namespacedEvent.substring(event.length) : namespacedEvent;
        Object.keys(scope_Events).forEach(function (bind) {
            var tEvent = bind.split(".")[0];
            var tNamespace = bind.substring(tEvent.length);
            if ((!event || event === tEvent) && (!namespace || namespace === tNamespace)) {
                // only delete protected internal event if intentional
                if (!isInternalNamespace(tNamespace) || namespace === tNamespace) {
                    delete scope_Events[bind];
                }
            }
        });
    }
    // External event handling
    function fireEvent(eventName, handleNumber, tap) {
        Object.keys(scope_Events).forEach(function (targetEvent) {
            var eventType = targetEvent.split(".")[0];
            if (eventName === eventType) {
                scope_Events[targetEvent].forEach(function (callback) {
                    callback.call(
                    // Use the slider public API as the scope ('this')
                    scope_Self, 
                    // Return values as array, so arg_1[arg_2] is always valid.
                    scope_Values.map(options.format.to), 
                    // Handle index, 0 or 1
                    handleNumber, 
                    // Un-formatted slider values
                    scope_Values.slice(), 
                    // Event is fired by tap, true or false
                    tap || false, 
                    // Left offset of the handle, in relation to the slider
                    scope_Locations.slice(), 
                    // add the slider public API to an accessible parameter when this is unavailable
                    scope_Self);
                });
            }
        });
    }
    // Split out the handle positioning logic so the Move event can use it, too
    function checkHandlePosition(reference, handleNumber, to, lookBackward, lookForward, getValue, smoothSteps) {
        var distance;
        // For sliders with multiple handles, limit movement to the other handle.
        // Apply the margin option by adding it to the handle positions.
        if (scope_Handles.length > 1 && !options.events.unconstrained) {
            if (lookBackward && handleNumber > 0) {
                distance = scope_Spectrum.getAbsoluteDistance(reference[handleNumber - 1], options.margin, false);
                to = Math.max(to, distance);
            }
            if (lookForward && handleNumber < scope_Handles.length - 1) {
                distance = scope_Spectrum.getAbsoluteDistance(reference[handleNumber + 1], options.margin, true);
                to = Math.min(to, distance);
            }
        }
        // The limit option has the opposite effect, limiting handles to a
        // maximum distance from another. Limit must be > 0, as otherwise
        // handles would be unmovable.
        if (scope_Handles.length > 1 && options.limit) {
            if (lookBackward && handleNumber > 0) {
                distance = scope_Spectrum.getAbsoluteDistance(reference[handleNumber - 1], options.limit, false);
                to = Math.min(to, distance);
            }
            if (lookForward && handleNumber < scope_Handles.length - 1) {
                distance = scope_Spectrum.getAbsoluteDistance(reference[handleNumber + 1], options.limit, true);
                to = Math.max(to, distance);
            }
        }
        // The padding option keeps the handles a certain distance from the
        // edges of the slider. Padding must be > 0.
        if (options.padding) {
            if (handleNumber === 0) {
                distance = scope_Spectrum.getAbsoluteDistance(0, options.padding[0], false);
                to = Math.max(to, distance);
            }
            if (handleNumber === scope_Handles.length - 1) {
                distance = scope_Spectrum.getAbsoluteDistance(100, options.padding[1], true);
                to = Math.min(to, distance);
            }
        }
        if (!smoothSteps) {
            to = scope_Spectrum.getStep(to);
        }
        // Limit percentage to the 0 - 100 range
        to = limit(to);
        // Return false if handle can't move
        if (to === reference[handleNumber] && !getValue) {
            return false;
        }
        return to;
    }
    // Uses slider orientation to create CSS rules. a = base value;
    function inRuleOrder(v, a) {
        var o = options.ort;
        return (o ? a : v) + ", " + (o ? v : a);
    }
    // Moves handle(s) by a percentage
    // (bool, % to move, [% where handle started, ...], [index in scope_Handles, ...])
    function moveHandles(upward, proposal, locations, handleNumbers, connect) {
        var proposals = locations.slice();
        // Store first handle now, so we still have it in case handleNumbers is reversed
        var firstHandle = handleNumbers[0];
        var smoothSteps = options.events.smoothSteps;
        var b = [!upward, upward];
        var f = [upward, !upward];
        // Copy handleNumbers so we don't change the dataset
        handleNumbers = handleNumbers.slice();
        // Check to see which handle is 'leading'.
        // If that one can't move the second can't either.
        if (upward) {
            handleNumbers.reverse();
        }
        // Step 1: get the maximum percentage that any of the handles can move
        if (handleNumbers.length > 1) {
            handleNumbers.forEach(function (handleNumber, o) {
                var to = checkHandlePosition(proposals, handleNumber, proposals[handleNumber] + proposal, b[o], f[o], false, smoothSteps);
                // Stop if one of the handles can't move.
                if (to === false) {
                    proposal = 0;
                }
                else {
                    proposal = to - proposals[handleNumber];
                    proposals[handleNumber] = to;
                }
            });
        }
        // If using one handle, check backward AND forward
        else {
            b = f = [true];
        }
        var state = false;
        // Step 2: Try to set the handles with the found percentage
        handleNumbers.forEach(function (handleNumber, o) {
            state =
                setHandle(handleNumber, locations[handleNumber] + proposal, b[o], f[o], false, smoothSteps) || state;
        });
        // Step 3: If a handle moved, fire events
        if (state) {
            handleNumbers.forEach(function (handleNumber) {
                fireEvent("update", handleNumber);
                fireEvent("slide", handleNumber);
            });
            // If target is a connect, then fire drag event
            if (connect != undefined) {
                fireEvent("drag", firstHandle);
            }
        }
    }
    // Takes a base value and an offset. This offset is used for the connect bar size.
    // In the initial design for this feature, the origin element was 1% wide.
    // Unfortunately, a rounding bug in Chrome makes it impossible to implement this feature
    // in this manner: https://bugs.chromium.org/p/chromium/issues/detail?id=798223
    function transformDirection(a, b) {
        return options.dir ? 100 - a - b : a;
    }
    // Updates scope_Locations and scope_Values, updates visual state
    function updateHandlePosition(handleNumber, to) {
        // Update locations.
        scope_Locations[handleNumber] = to;
        // Convert the value to the slider stepping/range.
        scope_Values[handleNumber] = scope_Spectrum.fromStepping(to);
        var translation = transformDirection(to, 0) - scope_DirOffset;
        var translateRule = "translate(" + inRuleOrder(translation + "%", "0") + ")";
        scope_Handles[handleNumber].style[options.transformRule] = translateRule;
        // sanity check for at least 2 handles (e.g. during setup)
        if (options.events.invertConnects && scope_Locations.length > 1) {
            // check if handles passed each other, but don't match the ConnectsInverted state
            var handlesAreInOrder = scope_Locations.every(function (position, index, locations) {
                return index === 0 || position >= locations[index - 1];
            });
            if (scope_ConnectsInverted !== !handlesAreInOrder) {
                // invert connects when handles pass each other
                invertConnects();
                // invertConnects already updates all connect elements
                return;
            }
        }
        updateConnect(handleNumber);
        updateConnect(handleNumber + 1);
        if (scope_ConnectsInverted) {
            // When connects are inverted, we also have to update adjacent connects
            updateConnect(handleNumber - 1);
            updateConnect(handleNumber + 2);
        }
    }
    // Handles before the slider middle are stacked later = higher,
    // Handles after the middle later is lower
    // [[7] [8] .......... | .......... [5] [4]
    function setZindex() {
        scope_HandleNumbers.forEach(function (handleNumber) {
            var dir = scope_Locations[handleNumber] > 50 ? -1 : 1;
            var zIndex = 3 + (scope_Handles.length + dir * handleNumber);
            scope_Handles[handleNumber].style.zIndex = String(zIndex);
        });
    }
    // Test suggested values and apply margin, step.
    // if exactInput is true, don't run checkHandlePosition, then the handle can be placed in between steps (#436)
    function setHandle(handleNumber, to, lookBackward, lookForward, exactInput, smoothSteps) {
        if (!exactInput) {
            to = checkHandlePosition(scope_Locations, handleNumber, to, lookBackward, lookForward, false, smoothSteps);
        }
        if (to === false) {
            return false;
        }
        updateHandlePosition(handleNumber, to);
        return true;
    }
    // Updates style attribute for connect nodes
    function updateConnect(index) {
        // Skip connects set to false
        if (!scope_Connects[index]) {
            return;
        }
        // Create a copy of locations, so we can sort them for the local scope logic
        var locations = scope_Locations.slice();
        if (scope_ConnectsInverted) {
            locations.sort(function (a, b) {
                return a - b;
            });
        }
        var l = 0;
        var h = 100;
        if (index !== 0) {
            l = locations[index - 1];
        }
        if (index !== scope_Connects.length - 1) {
            h = locations[index];
        }
        // We use two rules:
        // 'translate' to change the left/top offset;
        // 'scale' to change the width of the element;
        // As the element has a width of 100%, a translation of 100% is equal to 100% of the parent (.noUi-base)
        var connectWidth = h - l;
        var translateRule = "translate(" + inRuleOrder(transformDirection(l, connectWidth) + "%", "0") + ")";
        var scaleRule = "scale(" + inRuleOrder(connectWidth / 100, "1") + ")";
        scope_Connects[index].style[options.transformRule] =
            translateRule + " " + scaleRule;
    }
    // Parses value passed to .set method. Returns current value if not parse-able.
    function resolveToValue(to, handleNumber) {
        // Setting with null indicates an 'ignore'.
        // Inputting 'false' is invalid.
        if (to === null || to === false || to === undefined) {
            return scope_Locations[handleNumber];
        }
        // If a formatted number was passed, attempt to decode it.
        if (typeof to === "number") {
            to = String(to);
        }
        to = options.format.from(to);
        if (to !== false) {
            to = scope_Spectrum.toStepping(to);
        }
        // If parsing the number failed, use the current value.
        if (to === false || isNaN(to)) {
            return scope_Locations[handleNumber];
        }
        return to;
    }
    // Set the slider value.
    function valueSet(input, fireSetEvent, exactInput) {
        var values = asArray(input);
        var isInit = scope_Locations[0] === undefined;
        // Event fires by default
        fireSetEvent = fireSetEvent === undefined ? true : fireSetEvent;
        // Animation is optional.
        // Make sure the initial values were set before using animated placement.
        if (options.animate && !isInit) {
            addClassFor(scope_Target, options.cssClasses.tap, options.animationDuration);
        }
        // First pass, without lookAhead but with lookBackward. Values are set from left to right.
        scope_HandleNumbers.forEach(function (handleNumber) {
            setHandle(handleNumber, resolveToValue(values[handleNumber], handleNumber), true, false, exactInput);
        });
        var i = scope_HandleNumbers.length === 1 ? 0 : 1;
        // Spread handles evenly across the slider if the range has no size (min=max)
        if (isInit && scope_Spectrum.hasNoSize()) {
            exactInput = true;
            scope_Locations[0] = 0;
            if (scope_HandleNumbers.length > 1) {
                var space_1 = 100 / (scope_HandleNumbers.length - 1);
                scope_HandleNumbers.forEach(function (handleNumber) {
                    scope_Locations[handleNumber] = handleNumber * space_1;
                });
            }
        }
        // Secondary passes. Now that all base values are set, apply constraints.
        // Iterate all handles to ensure constraints are applied for the entire slider (Issue #1009)
        for (; i < scope_HandleNumbers.length; ++i) {
            scope_HandleNumbers.forEach(function (handleNumber) {
                setHandle(handleNumber, scope_Locations[handleNumber], true, true, exactInput);
            });
        }
        setZindex();
        scope_HandleNumbers.forEach(function (handleNumber) {
            fireEvent("update", handleNumber);
            // Fire the event only for handles that received a new value, as per #579
            if (values[handleNumber] !== null && fireSetEvent) {
                fireEvent("set", handleNumber);
            }
        });
    }
    // Reset slider to initial values
    function valueReset(fireSetEvent) {
        valueSet(options.start, fireSetEvent);
    }
    // Set value for a single handle
    function valueSetHandle(handleNumber, value, fireSetEvent, exactInput) {
        // Ensure numeric input
        handleNumber = Number(handleNumber);
        if (!(handleNumber >= 0 && handleNumber < scope_HandleNumbers.length)) {
            throw new Error("noUiSlider: invalid handle number, got: " + handleNumber);
        }
        // Look both backward and forward, since we don't want this handle to "push" other handles (#960);
        // The exactInput argument can be used to ignore slider stepping (#436)
        setHandle(handleNumber, resolveToValue(value, handleNumber), true, true, exactInput);
        fireEvent("update", handleNumber);
        if (fireSetEvent) {
            fireEvent("set", handleNumber);
        }
    }
    // Get the slider value.
    function valueGet(unencoded) {
        if (unencoded === void 0) { unencoded = false; }
        if (unencoded) {
            // return a copy of the raw values
            return scope_Values.length === 1 ? scope_Values[0] : scope_Values.slice(0);
        }
        var values = scope_Values.map(options.format.to);
        // If only one handle is used, return a single value.
        if (values.length === 1) {
            return values[0];
        }
        return values;
    }
    // Removes classes from the root and empties it.
    function destroy() {
        // remove protected internal listeners
        removeEvent(INTERNAL_EVENT_NS.aria);
        removeEvent(INTERNAL_EVENT_NS.tooltips);
        Object.keys(options.cssClasses).forEach(function (key) {
            removeClass(scope_Target, options.cssClasses[key]);
        });
        while (scope_Target.firstChild) {
            scope_Target.removeChild(scope_Target.firstChild);
        }
        delete scope_Target.noUiSlider;
    }
    function getNextStepsForHandle(handleNumber) {
        var location = scope_Locations[handleNumber];
        var nearbySteps = scope_Spectrum.getNearbySteps(location);
        var value = scope_Values[handleNumber];
        var increment = nearbySteps.thisStep.step;
        var decrement = null;
        // If snapped, directly use defined step value
        if (options.snap) {
            return [
                value - nearbySteps.stepBefore.startValue || null,
                nearbySteps.stepAfter.startValue - value || null,
            ];
        }
        // If the next value in this step moves into the next step,
        // the increment is the start of the next step - the current value
        if (increment !== false) {
            if (value + increment > nearbySteps.stepAfter.startValue) {
                increment = nearbySteps.stepAfter.startValue - value;
            }
        }
        // If the value is beyond the starting point
        if (value > nearbySteps.thisStep.startValue) {
            decrement = nearbySteps.thisStep.step;
        }
        else if (nearbySteps.stepBefore.step === false) {
            decrement = false;
        }
        // If a handle is at the start of a step, it always steps back into the previous step first
        else {
            decrement = value - nearbySteps.stepBefore.highestStep;
        }
        // Now, if at the slider edges, there is no in/decrement
        if (location === 100) {
            increment = null;
        }
        else if (location === 0) {
            decrement = null;
        }
        // As per #391, the comparison for the decrement step can have some rounding issues.
        var stepDecimals = scope_Spectrum.countStepDecimals();
        // Round per #391
        if (increment !== null && increment !== false) {
            increment = Number(increment.toFixed(stepDecimals));
        }
        if (decrement !== null && decrement !== false) {
            decrement = Number(decrement.toFixed(stepDecimals));
        }
        return [decrement, increment];
    }
    // Get the current step size for the slider.
    function getNextSteps() {
        return scope_HandleNumbers.map(getNextStepsForHandle);
    }
    // Updatable: margin, limit, padding, step, range, animate, snap
    function updateOptions(optionsToUpdate, fireSetEvent) {
        // Spectrum is created using the range, snap, direction and step options.
        // 'snap' and 'step' can be updated.
        // If 'snap' and 'step' are not passed, they should remain unchanged.
        var v = valueGet();
        var updateAble = [
            "margin",
            "limit",
            "padding",
            "range",
            "animate",
            "snap",
            "step",
            "format",
            "pips",
            "tooltips",
            "connect",
        ];
        // Only change options that we're actually passed to update.
        updateAble.forEach(function (name) {
            // Check for undefined. null removes the value.
            if (optionsToUpdate[name] !== undefined) {
                originalOptions[name] = optionsToUpdate[name];
            }
        });
        var newOptions = testOptions(originalOptions);
        // Load new options into the slider state
        updateAble.forEach(function (name) {
            if (optionsToUpdate[name] !== undefined) {
                options[name] = newOptions[name];
            }
        });
        scope_Spectrum = newOptions.spectrum;
        // Limit, margin and padding depend on the spectrum but are stored outside of it. (#677)
        options.margin = newOptions.margin;
        options.limit = newOptions.limit;
        options.padding = newOptions.padding;
        // Update pips, removes existing.
        if (options.pips) {
            pips(options.pips);
        }
        else {
            removePips();
        }
        // Update tooltips, removes existing.
        if (options.tooltips) {
            tooltips();
        }
        else {
            removeTooltips();
        }
        // Invalidate the current positioning so valueSet forces an update.
        scope_Locations = [];
        valueSet(isSet(optionsToUpdate.start) ? optionsToUpdate.start : v, fireSetEvent);
        // Update connects only if it was set
        if (optionsToUpdate.connect) {
            updateConnectOption();
        }
    }
    function updateConnectOption() {
        // IE supported way of removing children including event handlers
        while (scope_ConnectBase.firstChild) {
            scope_ConnectBase.removeChild(scope_ConnectBase.firstChild);
        }
        // Adding new connects according to the new connect options
        for (var i = 0; i <= options.handles; i++) {
            scope_Connects[i] = addConnect(scope_ConnectBase, options.connect[i]);
            updateConnect(i);
        }
        // re-adding drag events for the new connect elements
        // to ignore the other events we have to negate the 'if (!behaviour.fixed)' check
        bindSliderEvents({ drag: options.events.drag, fixed: true });
    }
    // Invert options for connect handles
    function invertConnects() {
        scope_ConnectsInverted = !scope_ConnectsInverted;
        testConnect(options, 
        // inverse the connect boolean array
        options.connect.map(function (b) { return !b; }));
        updateConnectOption();
    }
    // Initialization steps
    function setupSlider() {
        // Create the base element, initialize HTML and set classes.
        // Add handles and connect elements.
        scope_Base = addSlider(scope_Target);
        addElements(options.connect, scope_Base);
        // Attach user events.
        bindSliderEvents(options.events);
        // Use the public value method to set the start values.
        valueSet(options.start);
        if (options.pips) {
            pips(options.pips);
        }
        if (options.tooltips) {
            tooltips();
        }
        aria();
    }
    setupSlider();
    var scope_Self = {
        destroy: destroy,
        steps: getNextSteps,
        on: bindEvent,
        off: removeEvent,
        get: valueGet,
        set: valueSet,
        setHandle: valueSetHandle,
        reset: valueReset,
        disable: disable,
        enable: enable,
        // Exposed for unit testing, don't use this in your application.
        __moveHandles: function (upward, proposal, handleNumbers) {
            moveHandles(upward, proposal, scope_Locations, handleNumbers);
        },
        options: originalOptions,
        updateOptions: updateOptions,
        target: scope_Target,
        removePips: removePips,
        removeTooltips: removeTooltips,
        getPositions: function () {
            return scope_Locations.slice();
        },
        getTooltips: function () {
            return scope_Tooltips;
        },
        getOrigins: function () {
            return scope_Handles;
        },
        pips: pips, // Issue #594
    };
    return scope_Self;
}
// Run the standard initializer
function initialize(target, originalOptions) {
    if (!target || !target.nodeName) {
        throw new Error("noUiSlider: create requires a single element, got: " + target);
    }
    // Throw an error if the slider was already initialized.
    if (target.noUiSlider) {
        throw new Error("noUiSlider: Slider was already initialized.");
    }
    // Test the options and create the slider environment;
    var options = testOptions(originalOptions);
    var api = scope(target, options, originalOptions);
    target.noUiSlider = api;
    return api;
}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    // Exposed for unit testing, don't use this in your application.
    __spectrum: Spectrum,
    // A reference to the default classes, allows global changes.
    // Use the cssClasses option for changes to one slider.
    cssClasses: cssClasses,
    create: initialize,
});


/***/ }

}]);