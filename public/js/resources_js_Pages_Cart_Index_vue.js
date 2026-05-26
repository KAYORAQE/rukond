"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_Pages_Cart_Index_vue"],{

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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Cart/Index.vue?vue&type=script&setup=true&lang=js"
/*!**********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Cart/Index.vue?vue&type=script&setup=true&lang=js ***!
  \**********************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Layouts_PublicLayout_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Layouts/PublicLayout.vue */ "./resources/js/Layouts/PublicLayout.vue");
/* harmony import */ var _assets_css_style_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../assets/css/style.css */ "./public/assets/css/style.css");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! axios */ "./node_modules/axios/lib/axios.js");
/* harmony import */ var _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @inertiajs/inertia-vue3 */ "./node_modules/@inertiajs/inertia-vue3/dist/index.js");
/* harmony import */ var _stores_cart__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../stores/cart */ "./resources/js/stores/cart.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _breadcrumbs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../breadcrumbs */ "./resources/js/breadcrumbs.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }









/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'Index',
  setup: function setup(__props, _ref) {
    var __expose = _ref.expose;
    __expose();
    var page = (0,_inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_4__.usePage)();
    var breadcrumbImage = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      try {
        var _page$props;
        var server = (_page$props = page.props) === null || _page$props === void 0 || (_page$props = _page$props.value) === null || _page$props === void 0 ? void 0 : _page$props.breadcrumbs;
        if (server && server['Cart/Empty']) return server['Cart/Empty'];
      } catch (e) {}
      return (0,_breadcrumbs__WEBPACK_IMPORTED_MODULE_7__.getBreadcrumbImage)('Cart/Empty');
    });

    // Minimal, normalized cart logic — only what template requires
    var cart = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)([]);
    var cartProducts = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)([]);
    var cartStore = null;
    try {
      cartStore = (0,_stores_cart__WEBPACK_IMPORTED_MODULE_5__.useCartStore)();
      if (typeof cartStore.load === 'function') cartStore.load();
    } catch (e) {
      cartStore = null;
    }

    // Make Inertia available to template
    var inertia = {
      visit: function visit(url) {
        return _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_6__.Inertia.visit(url);
      }
    };

    // User data from Inertia page props (works with shared `auth.user` or `user`)
    var user = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      var _ref2, _page$props$value$aut, _page$props$value, _page$props$value2;
      return (_ref2 = (_page$props$value$aut = (_page$props$value = page.props.value) === null || _page$props$value === void 0 || (_page$props$value = _page$props$value.auth) === null || _page$props$value === void 0 ? void 0 : _page$props$value.user) !== null && _page$props$value$aut !== void 0 ? _page$props$value$aut : (_page$props$value2 = page.props.value) === null || _page$props$value2 === void 0 ? void 0 : _page$props$value2.user) !== null && _ref2 !== void 0 ? _ref2 : null;
    });

    // Checkout contact fields bound to user data (empty if not present)
    var name = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)('');
    var phone = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)('');
    var email = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)('');
    // Agreement checkbox state — required to enable apply button
    var agree = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    var loading = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    var errors = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)({});
    var couponCode = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)('');
    var appliedPromo = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(null);
    var couponLoading = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    var couponError = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)('');
    var comment = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)('');
    var successMessage = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)('');
    var showSuccessModal = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.watch)(function () {
      return user.value;
    }, function (u) {
      var _u$name, _ref3, _ref4, _u$phone, _u$email;
      name.value = (_u$name = u === null || u === void 0 ? void 0 : u.name) !== null && _u$name !== void 0 ? _u$name : '';
      phone.value = (_ref3 = (_ref4 = (_u$phone = u === null || u === void 0 ? void 0 : u.phone) !== null && _u$phone !== void 0 ? _u$phone : u === null || u === void 0 ? void 0 : u.phone_number) !== null && _ref4 !== void 0 ? _ref4 : u === null || u === void 0 ? void 0 : u.mobile) !== null && _ref3 !== void 0 ? _ref3 : '';
      email.value = (_u$email = u === null || u === void 0 ? void 0 : u.email) !== null && _u$email !== void 0 ? _u$email : '';
    }, {
      immediate: true
    });

    // Phone input masking for Russian format: +7 (XXX) XXX-XX-XX
    var onPhoneInput = function onPhoneInput(e) {
      var raw = e && e.target && e.target.value ? e.target.value : phone.value || '';
      // Extract digits
      var digits = raw.replace(/\D/g, '');
      if (digits.length === 0) {
        phone.value = '';
        if (e && e.target) e.target.value = '';
        return;
      }
      // Normalize leading digit: allow 8 -> 7, ensure leading 7
      if (digits[0] === '8') digits = '7' + digits.slice(1);
      if (digits[0] !== '7') digits = '7' + digits;
      // Keep up to country(1)+10 digits = 11 total
      digits = digits.slice(0, 11);
      var rest = digits.slice(1); // after leading 7

      var out = '+7';
      if (rest.length > 0) {
        out += ' (' + rest.slice(0, Math.min(3, rest.length));
        if (rest.length >= 3) out += ')';
      }
      if (rest.length > 3) out += ' ' + rest.slice(3, Math.min(6, rest.length));
      if (rest.length > 6) out += '-' + rest.slice(6, Math.min(8, rest.length));
      if (rest.length > 8) out += '-' + rest.slice(8, Math.min(10, rest.length));
      phone.value = out;
      if (e && e.target) e.target.value = out;
    };
    function loadCartFromStorage() {
      try {
        var raw = localStorage.getItem('cart');
        cart.value = raw ? JSON.parse(raw) : [];
      } catch (e) {
        cart.value = [];
      }
    }
    function saveCartToStorage() {
      try {
        localStorage.setItem('cart', JSON.stringify(cart.value || []));
      } catch (e) {/* ignore */}
    }
    function formatMoney(val) {
      if (val === null || val === undefined || val === '') return '';
      var n = Number(val);
      if (!Number.isFinite(n)) return String(val);
      return n.toFixed(2) + ' ₽';
    }
    function resolveImg(url) {
      if (!url) return '/assets/images/placeholder.png';
      if (typeof url !== 'string') return '/assets/images/placeholder.png';
      var t = url.trim();
      if (t.startsWith('http') || t.startsWith('/')) return t;
      if (t.startsWith('storage/')) return "/".concat(t.replace(/^\/+/, ''));
      if (!t.includes('/')) return "/storage/images/".concat(t);
      return "/assets/images/shop/".concat(t.replace(/^\/+/, ''));
    }
    function getCartProducts() {
      return _getCartProducts.apply(this, arguments);
    }
    function _getCartProducts() {
      _getCartProducts = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var _t, _t2;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              _context.p = 0;
              if (!(cartStore && cartStore.products)) {
                _context.n = 3;
                break;
              }
              _context.p = 1;
              cartProducts.value = (cartStore.products || []).map(function (item) {
                return {
                  id: item.id,
                  qty: item.qty,
                  title: item.title,
                  price: item.price,
                  image: item.image,
                  subtotal: (Number(item.price) || 0) * (Number(item.qty) || 0)
                };
              });
              // keep local mirror for legacy fallback
              cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart.value || []).slice() : [];
              return _context.a(2);
            case 2:
              _context.p = 2;
              _t = _context.v;
            case 3:
              loadCartFromStorage();
              cartProducts.value = (cart.value || []).map(function (item) {
                var _ref5, _ref6, _item$id, _ref7, _item$title, _ref8, _item$price, _ref9, _ref0, _item$image;
                var id = String((_ref5 = (_ref6 = (_item$id = item.id) !== null && _item$id !== void 0 ? _item$id : item.product_id) !== null && _ref6 !== void 0 ? _ref6 : item.productId) !== null && _ref5 !== void 0 ? _ref5 : item);
                var qty = Number(item.qty || item.quantity || 1) || 1;
                var title = (_ref7 = (_item$title = item.title) !== null && _item$title !== void 0 ? _item$title : item.name) !== null && _ref7 !== void 0 ? _ref7 : '';
                var price = Number((_ref8 = (_item$price = item.price) !== null && _item$price !== void 0 ? _item$price : item.unit_price) !== null && _ref8 !== void 0 ? _ref8 : 0) || 0;
                var image = (_ref9 = (_ref0 = (_item$image = item.image) !== null && _item$image !== void 0 ? _item$image : item.image_url) !== null && _ref0 !== void 0 ? _ref0 : item.preview_image) !== null && _ref9 !== void 0 ? _ref9 : '';
                return {
                  id: id,
                  qty: qty,
                  title: title,
                  price: price,
                  image: image,
                  subtotal: price * qty
                };
              });
              _context.n = 5;
              break;
            case 4:
              _context.p = 4;
              _t2 = _context.v;
              cartProducts.value = [];
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 2], [0, 4]]);
      }));
      return _getCartProducts.apply(this, arguments);
    }
    function recalcCartProducts() {
      cartProducts.value.forEach(function (p) {
        p.subtotal = (Number(p.price) || 0) * (Number(p.qty) || 0);
      });
    }
    function onQtyChange(p) {
      if (!p) return;
      if (!Number.isFinite(Number(p.qty)) || Number(p.qty) < 1) p.qty = 1;
      var desired = Number(p.qty);
      // If Pinia store available, use setQty which enforces stock
      try {
        if (cartStore && typeof cartStore.setQty === 'function') {
          var ok = cartStore.setQty(p.id, desired);
          if (!ok) {
            // revert to previous quantity from store or local copy
            try {
              var prev = cartStore && cartStore.products ? cartStore.products.find(function (x) {
                return String(x.id) === String(p.id);
              }) || null : null;
              if (prev) p.qty = Number(prev.qty) || 1;
            } catch (e) {}
            return;
          }
          // sync local mirror
          try {
            cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart.value || []).slice() : cart.value;
          } catch (e) {}
          getCartProducts();
          return;
        }
      } catch (e) {/* ignore */}
      var idx = cart.value.findIndex(function (c) {
        return String(c.id) === String(p.id);
      });
      if (idx !== -1) {
        cart.value[idx].qty = Number(p.qty);
      } else {
        cart.value.push({
          id: p.id,
          qty: Number(p.qty),
          title: p.title,
          price: p.price,
          image: p.image
        });
      }
      recalcCartProducts();
      saveCartToStorage();
    }
    function increase(p) {
      if (!p) return;
      try {
        if (cartStore && typeof cartStore.increase === 'function') {
          var ok = cartStore.increase(p.id);
          if (!ok) return;
          // sync mirror and UI
          try {
            cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart.value || []).slice() : cart.value;
          } catch (e) {}
          getCartProducts();
          return;
        }
      } catch (e) {/* ignore */}
      p.qty = Number(p.qty || 0) + 1;
      onQtyChange(p);
    }
    function decrease(p) {
      if (!p) return;
      try {
        if (cartStore && typeof cartStore.decrease === 'function') {
          cartStore.decrease(p.id);
          try {
            cart.value = Array.isArray(cartStore.cart && cartStore.cart.value ? cartStore.cart.value : []) ? (cartStore.cart.value || []).slice() : cart.value;
          } catch (e) {}
          getCartProducts();
          return;
        }
      } catch (e) {/* ignore */}
      p.qty = Math.max(1, Number(p.qty || 1) - 1);
      onQtyChange(p);
    }
    function removeItem(p) {
      cartProducts.value = cartProducts.value.filter(function (x) {
        return String(x.id) !== String(p.id);
      });
      cart.value = cart.value.filter(function (x) {
        return String(x.id) !== String(p.id);
      });
      saveCartToStorage();
      // Если корзина стала пустой, перенаправить
      if (cartProducts.value.length === 0) {
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_6__.Inertia.visit(route('cart.empty'));
      }
    }
    var cartTotals = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      var subtotal = cartProducts.value.reduce(function (s, p) {
        return s + (Number(p.price) || 0) * (Number(p.qty) || 0);
      }, 0);
      return {
        subtotal: subtotal,
        shipping: 0,
        total: subtotal
      };
    });

    // Totals shown in UI taking applied promo into account
    var displayedTotals = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      var subtotal = Number(cartTotals.value.subtotal) || 0;
      var discount = appliedPromo.value && Number(appliedPromo.value.discount) ? Number(appliedPromo.value.discount) : 0;
      var total = Math.max(0, subtotal - discount);
      return {
        subtotal: subtotal,
        discount: discount,
        total: total
      };
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.onMounted)(function () {
      getCartProducts();
      // Если корзина пуста, перенаправить на пустую страницу
      (0,vue__WEBPACK_IMPORTED_MODULE_2__.nextTick)(function () {
        if (cartProducts.value.length === 0) {
          _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_6__.Inertia.visit(route('cart.empty'));
        }
        try {
          var params = typeof window !== 'undefined' && window.location ? new URLSearchParams(window.location.search) : null;
          if (params && (params.get('checkout') === '1' || params.get('checkout') === 'true')) {
            goToCheckout();
            try {
              history.replaceState({}, '', window.location.pathname);
            } catch (e) {}
          }
        } catch (e) {/* ignore */}
      });
      // listen for external checkout triggers (e.g. from layout)
      try {
        document.addEventListener('checkout:trigger', handleCheckoutClick);
      } catch (e) {/* ignore */}
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.onBeforeUnmount)(function () {
      try {
        document.removeEventListener('checkout:trigger', handleCheckoutClick);
      } catch (e) {}
    });

    // Переключатель: при клике на оформить заказ показываем статическую форму
    var showCheckoutForm = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    function goToCheckout() {
      showCheckoutForm.value = true;
      (0,vue__WEBPACK_IMPORTED_MODULE_2__.nextTick)(function () {
        // Prevent browser auto-scrolling by blurring any active element.
        try {
          var active = document.activeElement;
          if (active && typeof active.blur === 'function') active.blur();
        } catch (e) {
          // ignore
        }
        // Intentionally do not call scrollIntoView — keep user's current position.
      });
    }
    function validateContact() {
      errors.value = {};
      if (!name.value || String(name.value).trim() === '') errors.value.name = 'Укажите имя';
      if (!phone.value || String(phone.value).replace(/\D/g, '').length < 11) errors.value.phone = 'Укажите корректный телефон';
      if (!email.value || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email.value))) errors.value.email = 'Укажите корректный email';
      return Object.keys(errors.value).length === 0;
    }
    function submitOrder() {
      return _submitOrder.apply(this, arguments);
    }
    function _submitOrder() {
      _submitOrder = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var payload, resp, _t3;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              if (validateContact()) {
                _context2.n = 1;
                break;
              }
              return _context2.a(2);
            case 1:
              if (agree.value) {
                _context2.n = 2;
                break;
              }
              errors.value.agree = 'Необходимо принять условия соглашения';
              return _context2.a(2);
            case 2:
              if (user.value) {
                _context2.n = 3;
                break;
              }
              alert('Войдите в аккаунт для оформления заказа');
              return _context2.a(2);
            case 3:
              loading.value = true;
              _context2.p = 4;
              payload = {
                name: name.value,
                phone: phone.value,
                email: email.value,
                comment: comment.value,
                items: cartProducts.value.map(function (p) {
                  return {
                    id: p.id,
                    title: p.title,
                    qty: Number(p.qty) || 1,
                    price: Number(p.price) || 0
                  };
                }),
                totals: {
                  subtotal: (displayedTotals.value ? Number(displayedTotals.value.subtotal) : Number(cartTotals.value.subtotal)) || 0,
                  discount: (displayedTotals.value ? Number(displayedTotals.value.discount) : 0) || 0,
                  total: (displayedTotals.value ? Number(displayedTotals.value.total) : Number(cartTotals.value.total)) || 0
                },
                promo: appliedPromo.value ? {
                  id: appliedPromo.value.id,
                  code: appliedPromo.value.code,
                  discount: appliedPromo.value.discount
                } : null
              };
              _context2.n = 5;
              return axios__WEBPACK_IMPORTED_MODULE_3__["default"].post('/orders', payload);
            case 5:
              resp = _context2.v;
              if (resp && (resp.status === 201 || resp.status === 200)) {
                // clear cart
                cart.value = [];
                cartProducts.value = [];
                saveCartToStorage();
                // show success modal
                successMessage.value = 'В ближайшее время мы свяжемся с вами. Детали заказа будут отправлены на вашу почту после подтверждения.';
                showSuccessModal.value = true;
                // Optionally close checkout form
                showCheckoutForm.value = false;
              } else {
                errors.value.form = 'Не удалось оформить заказ';
              }
              _context2.n = 7;
              break;
            case 6:
              _context2.p = 6;
              _t3 = _context2.v;
              if (_t3.response && _t3.response.data && _t3.response.data.errors) {
                errors.value = _t3.response.data.errors;
              } else if (_t3.response && _t3.response.data && _t3.response.data.message) {
                errors.value.form = _t3.response.data.message;
              } else {
                errors.value.form = 'Серверная ошибка';
              }
            case 7:
              _context2.p = 7;
              loading.value = false;
              return _context2.f(7);
            case 8:
              return _context2.a(2);
          }
        }, _callee2, null, [[4, 6, 7, 8]]);
      }));
      return _submitOrder.apply(this, arguments);
    }
    function handleCheckoutClick() {
      if (!user.value) {
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_6__.Inertia.visit(route('login'));
        return;
      }
      if (!showCheckoutForm.value) return goToCheckout();
      return submitOrder();
    }
    function applyCoupon() {
      return _applyCoupon.apply(this, arguments);
    }
    function _applyCoupon() {
      _applyCoupon = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var resp, _t4;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              couponError.value = '';
              appliedPromo.value = null;
              if (!(!couponCode.value || String(couponCode.value).trim() === '')) {
                _context3.n = 1;
                break;
              }
              couponError.value = 'Введите код';
              return _context3.a(2);
            case 1:
              couponLoading.value = true;
              _context3.p = 2;
              _context3.n = 3;
              return axios__WEBPACK_IMPORTED_MODULE_3__["default"].post(route('promo.apply'), {
                code: couponCode.value.trim(),
                amount: Number(cartTotals.value.subtotal) || 0
              });
            case 3:
              resp = _context3.v;
              if (resp && resp.data && resp.data.ok) {
                appliedPromo.value = _objectSpread(_objectSpread({}, resp.data.promo), {}, {
                  discount: resp.data.discount,
                  total: resp.data.total
                });
                couponError.value = '';
              } else {
                couponError.value = resp.data && resp.data.message ? resp.data.message : 'Неизвестная ошибка';
              }
              _context3.n = 5;
              break;
            case 4:
              _context3.p = 4;
              _t4 = _context3.v;
              if (_t4.response && _t4.response.data && _t4.response.data.message) {
                couponError.value = _t4.response.data.message;
              } else {
                couponError.value = 'Ошибка сервера';
              }
            case 5:
              _context3.p = 5;
              couponLoading.value = false;
              return _context3.f(5);
            case 6:
              return _context3.a(2);
          }
        }, _callee3, null, [[2, 4, 5, 6]]);
      }));
      return _applyCoupon.apply(this, arguments);
    }
    function goToOrders() {
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_6__.Inertia.visit('/profile?tab=orders');
    }
    var __returned__ = {
      page: page,
      breadcrumbImage: breadcrumbImage,
      cart: cart,
      cartProducts: cartProducts,
      get cartStore() {
        return cartStore;
      },
      set cartStore(v) {
        cartStore = v;
      },
      inertia: inertia,
      user: user,
      name: name,
      phone: phone,
      email: email,
      agree: agree,
      loading: loading,
      errors: errors,
      couponCode: couponCode,
      appliedPromo: appliedPromo,
      couponLoading: couponLoading,
      couponError: couponError,
      comment: comment,
      successMessage: successMessage,
      showSuccessModal: showSuccessModal,
      onPhoneInput: onPhoneInput,
      loadCartFromStorage: loadCartFromStorage,
      saveCartToStorage: saveCartToStorage,
      formatMoney: formatMoney,
      resolveImg: resolveImg,
      getCartProducts: getCartProducts,
      recalcCartProducts: recalcCartProducts,
      onQtyChange: onQtyChange,
      increase: increase,
      decrease: decrease,
      removeItem: removeItem,
      cartTotals: cartTotals,
      displayedTotals: displayedTotals,
      showCheckoutForm: showCheckoutForm,
      goToCheckout: goToCheckout,
      validateContact: validateContact,
      submitOrder: submitOrder,
      handleCheckoutClick: handleCheckoutClick,
      applyCoupon: applyCoupon,
      goToOrders: goToOrders,
      PublicLayout: _Layouts_PublicLayout_vue__WEBPACK_IMPORTED_MODULE_0__["default"],
      onMounted: vue__WEBPACK_IMPORTED_MODULE_2__.onMounted,
      onBeforeUnmount: vue__WEBPACK_IMPORTED_MODULE_2__.onBeforeUnmount,
      ref: vue__WEBPACK_IMPORTED_MODULE_2__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_2__.computed,
      nextTick: vue__WEBPACK_IMPORTED_MODULE_2__.nextTick,
      watch: vue__WEBPACK_IMPORTED_MODULE_2__.watch,
      get axios() {
        return axios__WEBPACK_IMPORTED_MODULE_3__["default"];
      },
      get Link() {
        return _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_4__.Link;
      },
      get useCartStore() {
        return _stores_cart__WEBPACK_IMPORTED_MODULE_5__.useCartStore;
      },
      get Inertia() {
        return _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_6__.Inertia;
      },
      get usePage() {
        return _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_4__.usePage;
      },
      get getBreadcrumbImage() {
        return _breadcrumbs__WEBPACK_IMPORTED_MODULE_7__.getBreadcrumbImage;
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Cart/Index.vue?vue&type=template&id=1c532428"
/*!***************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Cart/Index.vue?vue&type=template&id=1c532428 ***!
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
  "class": "container"
};
var _hoisted_3 = {
  "class": "row"
};
var _hoisted_4 = {
  "class": "col-xl-12"
};
var _hoisted_5 = {
  "class": "breadcrumb-content text-center wow fadeInUp animated"
};
var _hoisted_6 = {
  "class": "breadcrumb-menu"
};
var _hoisted_7 = {
  "class": "cart-area pt-120 pb-120"
};
var _hoisted_8 = {
  "class": "container"
};
var _hoisted_9 = {
  "class": "row wow fadeInUp animated"
};
var _hoisted_10 = {
  "class": "col-xl-8 col-lg-8 col-md-12 col-sm-12"
};
var _hoisted_11 = {
  key: 0,
  "class": "cart-table-box cart-table-desktop"
};
var _hoisted_12 = {
  "class": "table-outer"
};
var _hoisted_13 = {
  "class": "cart-table"
};
var _hoisted_14 = {
  "class": "thumb-box"
};
var _hoisted_15 = ["href", "onClick"];
var _hoisted_16 = ["src", "alt"];
var _hoisted_17 = ["href", "onClick"];
var _hoisted_18 = {
  "class": "product-title"
};
var _hoisted_19 = {
  "class": "qty"
};
var _hoisted_20 = {
  "class": "qtySelector text-center"
};
var _hoisted_21 = ["onClick"];
var _hoisted_22 = ["onUpdate:modelValue", "onChange"];
var _hoisted_23 = ["onClick"];
var _hoisted_24 = {
  "class": "sub-total"
};
var _hoisted_25 = ["onClick"];
var _hoisted_26 = {
  key: 1,
  "class": "cart-table-box"
};
var _hoisted_27 = {
  "class": "order-box"
};
var _hoisted_28 = {
  "class": "checkout-form index-inline-1"
};
var _hoisted_29 = {
  "class": "index-inline-2"
};
var _hoisted_30 = {
  "class": "index-inline-3"
};
var _hoisted_31 = {
  "class": "index-inline-4"
};
var _hoisted_32 = {
  "class": "index-inline-4"
};
var _hoisted_33 = {
  key: 0,
  "class": "index-inline-6"
};
var _hoisted_34 = {
  "class": "col-xl-4 col-lg-4"
};
var _hoisted_35 = {
  "class": "cart-sidebar cart-sidebar-desktop"
};
var _hoisted_36 = {
  "class": "order-box"
};
var _hoisted_37 = {
  "class": "order-thumbs"
};
var _hoisted_38 = {
  "class": "order-thumbs-list"
};
var _hoisted_39 = ["src"];
var _hoisted_40 = {
  key: 0,
  "class": "order-count-bubble"
};
var _hoisted_41 = {
  "class": "checkout-box"
};
var _hoisted_42 = {
  "class": "cart-check-out-list"
};
var _hoisted_43 = {
  "class": "cart-row subtotal-row"
};
var _hoisted_44 = {
  "class": "left"
};
var _hoisted_45 = {
  "class": "subtotal-label"
};
var _hoisted_46 = {
  "class": "right"
};
var _hoisted_47 = {
  "class": "subtotal-value"
};
var _hoisted_48 = {
  key: 0,
  "class": "cart-row"
};
var _hoisted_49 = {
  "class": "right"
};
var _hoisted_50 = {
  "class": "subtotal-value"
};
var _hoisted_51 = {
  "class": "cart-row total-row"
};
var _hoisted_52 = {
  "class": "right"
};
var _hoisted_53 = {
  "class": "total-value"
};
var _hoisted_54 = {
  key: 0,
  "class": "apply-coupon"
};
var _hoisted_55 = ["disabled"];
var _hoisted_56 = {
  key: 1,
  "class": "index-inline-7"
};
var _hoisted_57 = {
  key: 2,
  "class": "agree-box index-inline-8"
};
var _hoisted_58 = {
  "class": "form-check p-0 m-0"
};
var _hoisted_59 = {
  key: 3,
  "class": "index-inline-9"
};
var _hoisted_60 = {
  "class": "cart-actions"
};
var _hoisted_61 = ["disabled"];
var _hoisted_62 = {
  "class": "forgot-modal__dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "success-title"
};
var _hoisted_63 = {
  "class": "forgot-modal__body"
};
var _hoisted_64 = {
  "class": "index-inline-10"
};
var _hoisted_65 = {
  "class": "index-inline-11"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)($setup["PublicLayout"], null, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("main", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("Start Breadcrumb Style2"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", {
        "class": "breadcrumb-area breadcrumb-bg",
        "data-breadcrumb-key": "Cart/Empty",
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)({
          backgroundImage: "url('".concat($setup.breadcrumbImage, "')")
        })
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_5, [_cache[11] || (_cache[11] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h2", null, "Корзина", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
        href: "/"
      }, {
        "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
          return _toConsumableArray(_cache[8] || (_cache[8] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
            "class": "flaticon-home pe-2"
          }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Главная", -1 /* CACHED */)]));
        }),
        _: 1 /* STABLE */
      })]), _cache[9] || (_cache[9] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "flaticon-next-1"
      })], -1 /* CACHED */)), _cache[10] || (_cache[10] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", {
        "class": "active"
      }, "Корзина", -1 /* CACHED */))])])])])])])], 4 /* STYLE */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("End Breadcrumb Style2"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("Start cart area"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_8, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_10, [!$setup.showCheckoutForm ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_11, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_12, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("table", _hoisted_13, [_cache[15] || (_cache[15] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("thead", {
        "class": "cart-header"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tr", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "image"
      }, "Изображение"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": ""
      }, "Наименование"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "price"
      }, "Цена"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Количество"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Итоговая цена"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "hide-me"
      })])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tbody", null, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.cartProducts, function (p, idx) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("tr", {
          key: p.id
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_14, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "/products/".concat(p.id),
          "class": "thumb",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.inertia.visit("/products/".concat(p.id));
          }, ["prevent"])
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: $setup.resolveImg(p.image),
          alt: p.title || 'product'
        }, null, 8 /* PROPS */, _hoisted_16)], 8 /* PROPS */, _hoisted_15)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "/products/".concat(p.id),
          "class": "title",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.inertia.visit("/products/".concat(p.id));
          }, ["prevent"])
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", _hoisted_18, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(p.title || 'Product'), 1 /* TEXT */)], 8 /* PROPS */, _hoisted_17)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formatMoney(p.price)), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", _hoisted_19, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_20, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
          "class": "decreaseQty",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.decrease(p);
          }, ["prevent"])
        }, _toConsumableArray(_cache[12] || (_cache[12] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
          "class": "flaticon-minus"
        }, null, -1 /* CACHED */)])), 8 /* PROPS */, _hoisted_21), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
          type: "number",
          "class": "qtyValue",
          "onUpdate:modelValue": function onUpdateModelValue($event) {
            return p.qty = $event;
          },
          onChange: function onChange($event) {
            return $setup.onQtyChange(p);
          }
        }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_22), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, p.qty, void 0, {
          number: true
        }]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
          "class": "increaseQty",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.increase(p);
          }, ["prevent"])
        }, _toConsumableArray(_cache[13] || (_cache[13] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
          "class": "flaticon-plus"
        }, null, -1 /* CACHED */)])), 8 /* PROPS */, _hoisted_23)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", _hoisted_24, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formatMoney((Number(p.price) || 0) * (Number(p.qty) || 0))), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
          "class": "remove",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.removeItem(p);
          }, ["prevent"])
        }, _toConsumableArray(_cache[14] || (_cache[14] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
          "class": "flaticon-cross"
        }, null, -1 /* CACHED */)])), 8 /* PROPS */, _hoisted_25)])]);
      }), 128 /* KEYED_FRAGMENT */))])])])])) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_26, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_27, [_cache[20] || (_cache[20] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "order-title"
      }, "Контактные данные", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_28, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_29, [_cache[16] || (_cache[16] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Имя", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "text",
        autocomplete: "name",
        "class": "coupon-input",
        placeholder: "Ваше имя",
        "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
          return $setup.name = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.name]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_30, [_cache[17] || (_cache[17] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Телефон", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "text",
        autocomplete: "tel",
        "class": "coupon-input",
        placeholder: "+7 (___) ___-__-__",
        "onUpdate:modelValue": _cache[1] || (_cache[1] = function ($event) {
          return $setup.phone = $event;
        }),
        onInput: $setup.onPhoneInput
      }, null, 544 /* NEED_HYDRATION, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.phone]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_31, [_cache[18] || (_cache[18] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Email", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "email",
        autocomplete: "email",
        "class": "coupon-input",
        placeholder: "Ваш email",
        "onUpdate:modelValue": _cache[2] || (_cache[2] = function ($event) {
          return $setup.email = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.email]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_32, [_cache[19] || (_cache[19] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Комментарий", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("textarea", {
        "class": "coupon-input index-inline-5",
        placeholder: "Пожелания к заказу",
        "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
          return $setup.comment = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.comment]]), $setup.errors.comment ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_33, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.errors.comment), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])])]))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_34, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("aside", _hoisted_35, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_36, [_cache[21] || (_cache[21] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "order-title"
      }, "Ваш заказ", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_37, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_38, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.cartProducts.slice(0, 4), function (p, i) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("li", {
          key: p.id,
          "class": "order-thumb-item"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: $setup.resolveImg(p.image),
          alt: "",
          "class": "order-thumb-img"
        }, null, 8 /* PROPS */, _hoisted_39)]);
      }), 128 /* KEYED_FRAGMENT */)), $setup.cartProducts.length > 4 ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("li", _hoisted_40, "+" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.cartProducts.length - 4), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_41, [_cache[25] || (_cache[25] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "checkout-title"
      }, "Сумма", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_42, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_43, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_44, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_45, "Товары (" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.cartProducts.length) + ")", 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_46, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_47, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formatMoney($setup.displayedTotals.subtotal)), 1 /* TEXT */)])]), $setup.displayedTotals.discount > 0 ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("li", _hoisted_48, [_cache[22] || (_cache[22] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
        "class": "subtotal-label"
      }, "Скидка")], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_49, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_50, "-" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formatMoney($setup.displayedTotals.discount)), 1 /* TEXT */)])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_51, [_cache[23] || (_cache[23] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
        "class": "total-label"
      }, "Итого:")], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_52, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_53, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formatMoney($setup.displayedTotals.total)), 1 /* TEXT */)])])]), !$setup.showCheckoutForm ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_54, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "onUpdate:modelValue": _cache[4] || (_cache[4] = function ($event) {
          return $setup.couponCode = $event;
        }),
        type: "text",
        name: "coupon-code",
        placeholder: "Промокод",
        "class": "coupon-input"
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.couponCode]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "btn-apply",
        type: "button",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.applyCoupon, ["prevent"]),
        disabled: $setup.couponLoading
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.couponLoading ? 'Проверка...' : 'Применить'), 9 /* TEXT, PROPS */, _hoisted_55)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.couponError ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_56, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.couponError), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.showCheckoutForm ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_57, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_58, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "checkbox",
        id: "agree-sidebar",
        "onUpdate:modelValue": _cache[5] || (_cache[5] = function ($event) {
          return $setup.agree = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelCheckbox, $setup.agree]]), _cache[24] || (_cache[24] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "p-0",
        "for": "agree-sidebar"
      }, " Я принимаю условия соглашения.", -1 /* CACHED */))])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" success message shown in modal "), $setup.errors.form ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_59, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.errors.form), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_60, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "btn--primary",
        type: "button",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.handleCheckoutClick, ["prevent"]),
        disabled: $setup.showCheckoutForm && !$setup.agree || $setup.loading
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.showCheckoutForm ? $setup.loading ? 'Отправка...' : 'Оформить заказ' : 'Оформить заказ'), 9 /* TEXT, PROPS */, _hoisted_61)])])])])])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Success modal (teleported to body) "), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Teleport, {
        to: "body"
      }, [$setup.showSuccessModal ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 0,
        "class": "forgot-modal__overlay",
        onClick: _cache[7] || (_cache[7] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.showSuccessModal = false;
        }, ["self"]))
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_62, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "forgot-modal__close",
        onClick: _cache[6] || (_cache[6] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.showSuccessModal = false;
        }, ["prevent"])),
        "aria-label": "Закрыть"
      }, "×"), _cache[26] || (_cache[26] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        id: "success-title",
        "class": "forgot-modal__title"
      }, "Заказ успешно оформлен", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_63, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_64, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.successMessage), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_65, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "btn--primary style2",
        onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.goToOrders, ["prevent"])
      }, "Мои заказы")])])])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]))];
    }),
    _: 1 /* STABLE */
  });
}

/***/ },

/***/ "./resources/js/breadcrumbs.js"
/*!*************************************!*\
  !*** ./resources/js/breadcrumbs.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   getAll: () => (/* binding */ getAll),
/* harmony export */   getBreadcrumbImage: () => (/* binding */ getBreadcrumbImage),
/* harmony export */   listPages: () => (/* binding */ listPages),
/* harmony export */   setBreadcrumbImage: () => (/* binding */ setBreadcrumbImage)
/* harmony export */ });
// Centralized breadcrumb images store (client-side, persisted in localStorage)
var DEFAULT = '/assets/images/inner-pages/breadcum-bg.png';
var DEFAULTS = {
  About: DEFAULT,
  'Auth/Login': DEFAULT,
  'Auth/Register': DEFAULT,
  'Main/Products': '/assets/images/inner-pages/breadcum-bg.png',
  'Policy/PersonalDataPolicy': DEFAULT,
  'Policy/PrivacyPolicy': DEFAULT,
  'Profile/Index': DEFAULT,
  'Wishlist/Index': DEFAULT,
  'Cart/Empty': DEFAULT,
  'Main/Faq': DEFAULT
};
function storageKey() {
  return 'site:breadcrumb:images';
}
function readStore() {
  try {
    var raw = localStorage.getItem(storageKey());
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}
function writeStore(obj) {
  try {
    localStorage.setItem(storageKey(), JSON.stringify(obj || {}));
  } catch (e) {}
}
function listPages() {
  return Object.keys(DEFAULTS).map(function (k) {
    return {
      key: k,
      label: k
    };
  });
}
function getBreadcrumbImage(key) {
  try {
    // Prefer server-provided breadcrumbs if available via Inertia props
    try {
      if (typeof window !== 'undefined' && window.page && window.page.props && window.page.props.breadcrumbs) {
        var server = window.page.props.breadcrumbs;
        if (server && server[key]) return server[key];
      }
    } catch (e) {}
    var s = readStore();
    if (s && s[key]) return s[key];
  } catch (e) {}
  return DEFAULTS[key] || DEFAULT;
}
function setBreadcrumbImage(key, url) {
  if (!key) return;
  try {
    var s = readStore();
    s[key] = url;
    writeStore(s);
    return true;
  } catch (e) {
    return false;
  }
}
function getAll() {
  // Merge server-provided breadcrumbs (if present) with defaults and local store
  var server = typeof window !== 'undefined' && window.page && window.page.props && window.page.props.breadcrumbs ? window.page.props.breadcrumbs : {};
  var s = readStore();
  var out = {};
  Object.keys(DEFAULTS).forEach(function (k) {
    out[k] = server && server[k] || s && s[k] || DEFAULTS[k];
  });
  return out;
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  listPages: listPages,
  getBreadcrumbImage: getBreadcrumbImage,
  setBreadcrumbImage: setBreadcrumbImage,
  getAll: getAll
});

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

/***/ "./resources/js/Pages/Cart/Index.vue"
/*!*******************************************!*\
  !*** ./resources/js/Pages/Cart/Index.vue ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Index_vue_vue_type_template_id_1c532428__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=1c532428 */ "./resources/js/Pages/Cart/Index.vue?vue&type=template&id=1c532428");
/* harmony import */ var _Index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&setup=true&lang=js */ "./resources/js/Pages/Cart/Index.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_Index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_Index_vue_vue_type_template_id_1c532428__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/Pages/Cart/Index.vue"]])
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

/***/ "./resources/js/Pages/Cart/Index.vue?vue&type=script&setup=true&lang=js"
/*!******************************************************************************!*\
  !*** ./resources/js/Pages/Cart/Index.vue?vue&type=script&setup=true&lang=js ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Index.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Cart/Index.vue?vue&type=script&setup=true&lang=js");
 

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

/***/ "./resources/js/Pages/Cart/Index.vue?vue&type=template&id=1c532428"
/*!*************************************************************************!*\
  !*** ./resources/js/Pages/Cart/Index.vue?vue&type=template&id=1c532428 ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Index_vue_vue_type_template_id_1c532428__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Index_vue_vue_type_template_id_1c532428__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Index.vue?vue&type=template&id=1c532428 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Cart/Index.vue?vue&type=template&id=1c532428");


/***/ }

}]);