"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_Pages_Admin_Main_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/MainLayout.vue?vue&type=script&setup=true&lang=js"
/*!************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/MainLayout.vue?vue&type=script&setup=true&lang=js ***!
  \************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @inertiajs/inertia-vue3 */ "./node_modules/@inertiajs/inertia-vue3/dist/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! axios */ "./node_modules/axios/lib/axios.js");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }




// Текущий год для футера

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'MainLayout',
  setup: function setup(__props, _ref) {
    var __expose = _ref.expose;
    __expose();
    var currentYear = new Date().getFullYear();
    function broadcastHref() {
      try {
        return typeof route === 'function' ? route('admin.broadcast.index') : '/admin/broadcasts';
      } catch (e) {
        return '/admin/broadcasts';
      }
    }
    var loggingOut = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    function logout() {
      return _logout.apply(this, arguments);
    } // Select2 и скрипты AdminLTE должны быть подключены глобально или в этом компоненте,
    // но их инициализацию нужно будет переделать, т.к. jQuery не используется напрямую в Inertia/Vue.
    function _logout() {
      _logout = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              if (!loggingOut.value) {
                _context.n = 1;
                break;
              }
              return _context.a(2);
            case 1:
              loggingOut.value = true;
              _context.p = 2;
              _context.n = 3;
              return axios__WEBPACK_IMPORTED_MODULE_1__["default"].post(route('logout'));
            case 3:
              _context.n = 5;
              break;
            case 4:
              _context.p = 4;
              _t = _context.v;
            case 5:
              _context.p = 5;
              window.location.href = route('admin.login') || '/admin';
              return _context.f(5);
            case 6:
              return _context.a(2);
          }
        }, _callee, null, [[2, 4, 5, 6]]);
      }));
      return _logout.apply(this, arguments);
    }
    var __returned__ = {
      currentYear: currentYear,
      broadcastHref: broadcastHref,
      loggingOut: loggingOut,
      logout: logout,
      get Link() {
        return _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_0__.Link;
      },
      get axios() {
        return axios__WEBPACK_IMPORTED_MODULE_1__["default"];
      },
      ref: vue__WEBPACK_IMPORTED_MODULE_2__.ref
    };
    Object.defineProperty(__returned__, '__isScriptSetup', {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=script&setup=true&lang=js"
/*!**********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=script&setup=true&lang=js ***!
  \**********************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Layouts_MainLayout_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Layouts/MainLayout.vue */ "./resources/js/Layouts/MainLayout.vue");
/* harmony import */ var _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @inertiajs/inertia-vue3 */ "./node_modules/@inertiajs/inertia-vue3/dist/index.js");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _breadcrumbs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../breadcrumbs */ "./resources/js/breadcrumbs.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }






var PROTECTED_COUNT = 3;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'Main',
  setup: function setup(__props, _ref) {
    var __expose = _ref.expose;
    __expose();
    var page = (0,_inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_1__.usePage)();
    var initialProps = page && page.props && page.props.value ? page.props.value : {};
    var banners = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(initialProps.banners || []);
    var homeCategories = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(initialProps.homeCategories || []);
    var testimonials = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(initialProps.testimonials || []);

    // Protected categories: first N categories must always exist and cannot be deleted or newly added.
    var protectedCategoryIds = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return new Set((homeCategories.value || []).slice(0, PROTECTED_COUNT).map(function (c) {
        return c.id;
      }));
    });
    function isProtectedCategory(id) {
      return protectedCategoryIds.value.has(id);
    }

    // Breadcrumb pages and modal state
    var breadcrumbPages = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)((0,_breadcrumbs__WEBPACK_IMPORTED_MODULE_4__.listPages)());
    var breadcrumbLabelsRu = {
      'About': 'О нас',
      'Auth/Login': 'Вход',
      'Auth/Register': 'Регистрация',
      'Main/Products': 'Продукты',
      'Main/Faq': 'Часто задаваемые вопросы',
      'Policy/PersonalDataPolicy': 'Политика обработки персональных данных',
      'Policy/PrivacyPolicy': 'Политика конфиденциальности',
      'Profile/Index': 'Настройки профиля',
      'Wishlist/Index': 'Избранное',
      'Cart/Empty': 'Корзина'
    };
    // apply russian labels
    breadcrumbPages.value = breadcrumbPages.value.map(function (p) {
      return {
        key: p.key,
        label: breadcrumbLabelsRu[p.key] || p.label || p.key
      };
    });
    var showBreadcrumbModal = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    var selectedBreadcrumb = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(null);
    var breadcrumbPreview = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)('');
    var breadcrumbFile = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(null);
    var newBanner = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)({
      title: '',
      subtitle: '',
      description: '',
      image: '',
      link: '',
      button_text: ''
    });
    var newCategory = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)({
      title: '',
      subtitle: '',
      description: '',
      image: '',
      link: ''
    });
    var newTestimonial = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)({
      author: '',
      city: '',
      text: '',
      avatar: ''
    });
    var showBannerModal = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    var showCategoryModal = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    var showTestimonialModal = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    function openBannerModal() {
      var b = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      editBanner(b);
      showBannerModal.value = true;
    }
    function openCategoryModal() {
      var c = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      editCategory(c);
      showCategoryModal.value = true;
    }
    function openTestimonialModal() {
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      editTestimonial(t);
      showTestimonialModal.value = true;
    }
    function apiUrl(path) {
      return "/admin/main".concat(path);
    }
    function getCsrfToken() {
      var m = document.querySelector('meta[name="csrf-token"]');
      return m ? m.getAttribute('content') : null;
    }
    function fetchJson(_x) {
      return _fetchJson.apply(this, arguments);
    }
    function _fetchJson() {
      _fetchJson = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(path) {
        var options,
          csrf,
          res,
          text,
          data,
          _args = arguments;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              options = _args.length > 1 && _args[1] !== undefined ? _args[1] : {};
              options = Object.assign({}, options);
              // Ensure cookies (session / XSRF cookie) are always sent — use include
              // to be resilient across setups (works for same-origin and if host differs).
              options.credentials = options.credentials || 'include';
              options.headers = options.headers || {};
              // Ask server to return JSON errors where possible
              options.headers['Accept'] = options.headers['Accept'] || 'application/json';
              // If body is not FormData, default to JSON
              if (!(options.body instanceof FormData) && !options.headers['Content-Type']) {
                options.headers['Content-Type'] = 'application/json';
              }
              // Request marker for Laravel to treat as AJAX
              options.headers['X-Requested-With'] = options.headers['X-Requested-With'] || 'XMLHttpRequest';
              csrf = getCsrfToken();
              if (csrf) options.headers['X-CSRF-TOKEN'] = options.headers['X-CSRF-TOKEN'] || csrf;
              _context.n = 1;
              return fetch(apiUrl(path), options);
            case 1:
              res = _context.v;
              _context.n = 2;
              return res.text();
            case 2:
              text = _context.v;
              try {
                data = text ? JSON.parse(text) : {};
              } catch (e) {
                data = text;
              }
              return _context.a(2, {
                res: res,
                data: data
              });
          }
        }, _callee);
      }));
      return _fetchJson.apply(this, arguments);
    }
    function uploadFile(_x2) {
      return _uploadFile.apply(this, arguments);
    }
    function _uploadFile() {
      _uploadFile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(file) {
        var fd, _yield$fetchJson, res, data;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              fd = new FormData();
              fd.append('file', file);
              _context2.n = 1;
              return fetchJson('/api/upload', {
                method: 'POST',
                body: fd
              });
            case 1:
              _yield$fetchJson = _context2.v;
              res = _yield$fetchJson.res;
              data = _yield$fetchJson.data;
              if (res.ok) {
                _context2.n = 2;
                break;
              }
              console.error('Upload failed', data);
              throw new Error('Upload failed');
            case 2:
              return _context2.a(2, data.url);
          }
        }, _callee2);
      }));
      return _uploadFile.apply(this, arguments);
    }
    function fetchAll() {
      return _fetchAll.apply(this, arguments);
    }
    function _fetchAll() {
      _fetchAll = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var _yield$fetchJson2, res, data, _t;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              _context3.p = 0;
              _context3.n = 1;
              return fetchJson('/api', {
                method: 'GET'
              });
            case 1:
              _yield$fetchJson2 = _context3.v;
              res = _yield$fetchJson2.res;
              data = _yield$fetchJson2.data;
              if (res.ok) {
                _context3.n = 2;
                break;
              }
              console.error('Fetch all failed', data);
              return _context3.a(2);
            case 2:
              banners.value = data.banners || [];
              homeCategories.value = data.homeCategories || [];
              testimonials.value = data.testimonials || [];
              _context3.n = 4;
              break;
            case 3:
              _context3.p = 3;
              _t = _context3.v;
              console.error('Error fetching admin data', _t);
            case 4:
              return _context3.a(2);
          }
        }, _callee3, null, [[0, 3]]);
      }));
      return _fetchAll.apply(this, arguments);
    }
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.onMounted)(function () {
      return fetchAll();
    });
    function saveBanner() {
      return _saveBanner.apply(this, arguments);
    }
    function _saveBanner() {
      _saveBanner = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        var result, res, data;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              if (!(newBanner.value && newBanner.value.id)) {
                _context4.n = 2;
                break;
              }
              _context4.n = 1;
              return fetchJson("/api/banners/".concat(newBanner.value.id), {
                method: 'POST',
                body: JSON.stringify(newBanner.value)
              });
            case 1:
              result = _context4.v;
              _context4.n = 4;
              break;
            case 2:
              _context4.n = 3;
              return fetchJson('/api/banners', {
                method: 'POST',
                body: JSON.stringify(newBanner.value)
              });
            case 3:
              result = _context4.v;
            case 4:
              res = result.res;
              data = result.data;
              if (res.ok) {
                _context4.n = 5;
                break;
              }
              console.error('Save banner failed', data);
              throw new Error('Save banner failed');
            case 5:
              _context4.n = 6;
              return fetchAll();
            case 6:
              newBanner.value = {
                title: '',
                subtitle: '',
                description: '',
                image: '',
                link: '',
                button_text: ''
              };
            case 7:
              return _context4.a(2);
          }
        }, _callee4);
      }));
      return _saveBanner.apply(this, arguments);
    }
    function onSaveBanner() {
      return _onSaveBanner.apply(this, arguments);
    }
    function _onSaveBanner() {
      _onSaveBanner = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var _t2;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              _context5.p = 0;
              _context5.n = 1;
              return saveBanner();
            case 1:
              _context5.n = 3;
              break;
            case 2:
              _context5.p = 2;
              _t2 = _context5.v;
              console.error('Ошибка при сохранении баннера', _t2);
              alert('Ошибка при сохранении баннера');
            case 3:
              _context5.p = 3;
              showBannerModal.value = false;
              return _context5.f(3);
            case 4:
              return _context5.a(2);
          }
        }, _callee5, null, [[0, 2, 3, 4]]);
      }));
      return _onSaveBanner.apply(this, arguments);
    }
    function deleteBanner(_x3) {
      return _deleteBanner.apply(this, arguments);
    }
    function _deleteBanner() {
      _deleteBanner = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(id) {
        var _yield$fetchJson3, res, data, _t3;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              _context6.p = 0;
              _context6.n = 1;
              return fetchJson("/api/banners/".concat(id), {
                method: 'DELETE'
              });
            case 1:
              _yield$fetchJson3 = _context6.v;
              res = _yield$fetchJson3.res;
              data = _yield$fetchJson3.data;
              if (res.ok) {
                _context6.n = 2;
                break;
              }
              console.error('Delete banner failed', data);
              alert('Ошибка при удалении баннера');
              return _context6.a(2);
            case 2:
              _context6.n = 3;
              return fetchAll();
            case 3:
              _context6.n = 5;
              break;
            case 4:
              _context6.p = 4;
              _t3 = _context6.v;
              console.error('Error deleting banner', _t3);
              alert('Ошибка при удалении баннера');
            case 5:
              return _context6.a(2);
          }
        }, _callee6, null, [[0, 4]]);
      }));
      return _deleteBanner.apply(this, arguments);
    }
    function saveCategory() {
      return _saveCategory.apply(this, arguments);
    }
    function _saveCategory() {
      _saveCategory = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
        var result, res, data;
        return _regenerator().w(function (_context7) {
          while (1) switch (_context7.n) {
            case 0:
              if (!(newCategory.value && newCategory.value.id)) {
                _context7.n = 2;
                break;
              }
              _context7.n = 1;
              return fetchJson("/api/categories/".concat(newCategory.value.id), {
                method: 'POST',
                body: JSON.stringify(newCategory.value)
              });
            case 1:
              result = _context7.v;
              _context7.n = 4;
              break;
            case 2:
              _context7.n = 3;
              return fetchJson('/api/categories', {
                method: 'POST',
                body: JSON.stringify(newCategory.value)
              });
            case 3:
              result = _context7.v;
            case 4:
              res = result.res;
              data = result.data;
              if (res.ok) {
                _context7.n = 5;
                break;
              }
              console.error('Save category failed', data);
              throw new Error('Save category failed');
            case 5:
              _context7.n = 6;
              return fetchAll();
            case 6:
              newCategory.value = {
                title: '',
                subtitle: '',
                description: '',
                image: '',
                link: ''
              };
            case 7:
              return _context7.a(2);
          }
        }, _callee7);
      }));
      return _saveCategory.apply(this, arguments);
    }
    function onSaveCategory() {
      return _onSaveCategory.apply(this, arguments);
    }
    function _onSaveCategory() {
      _onSaveCategory = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
        var _t4;
        return _regenerator().w(function (_context8) {
          while (1) switch (_context8.p = _context8.n) {
            case 0:
              _context8.p = 0;
              _context8.n = 1;
              return saveCategory();
            case 1:
              _context8.n = 3;
              break;
            case 2:
              _context8.p = 2;
              _t4 = _context8.v;
              console.error('Ошибка при сохранении категории', _t4);
              alert('Ошибка при сохранении категории');
            case 3:
              _context8.p = 3;
              showCategoryModal.value = false;
              return _context8.f(3);
            case 4:
              return _context8.a(2);
          }
        }, _callee8, null, [[0, 2, 3, 4]]);
      }));
      return _onSaveCategory.apply(this, arguments);
    }
    function deleteCategory(_x4) {
      return _deleteCategory.apply(this, arguments);
    }
    function _deleteCategory() {
      _deleteCategory = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(id) {
        var _yield$fetchJson4, res, data, _t5;
        return _regenerator().w(function (_context9) {
          while (1) switch (_context9.p = _context9.n) {
            case 0:
              if (!isProtectedCategory(id)) {
                _context9.n = 1;
                break;
              }
              alert('Эту категорию нельзя удалить — она системная.');
              return _context9.a(2);
            case 1:
              _context9.p = 1;
              _context9.n = 2;
              return fetchJson("/api/categories/".concat(id), {
                method: 'DELETE'
              });
            case 2:
              _yield$fetchJson4 = _context9.v;
              res = _yield$fetchJson4.res;
              data = _yield$fetchJson4.data;
              if (res.ok) {
                _context9.n = 3;
                break;
              }
              console.error('Delete category failed', data);
              alert('Ошибка при удалении категории');
              return _context9.a(2);
            case 3:
              _context9.n = 4;
              return fetchAll();
            case 4:
              _context9.n = 6;
              break;
            case 5:
              _context9.p = 5;
              _t5 = _context9.v;
              console.error('Error deleting category', _t5);
              alert('Ошибка при удалении категории');
            case 6:
              return _context9.a(2);
          }
        }, _callee9, null, [[1, 5]]);
      }));
      return _deleteCategory.apply(this, arguments);
    }
    function saveTestimonial() {
      return _saveTestimonial.apply(this, arguments);
    }
    function _saveTestimonial() {
      _saveTestimonial = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
        var result, res, data;
        return _regenerator().w(function (_context0) {
          while (1) switch (_context0.n) {
            case 0:
              if (!(newTestimonial.value && newTestimonial.value.id)) {
                _context0.n = 2;
                break;
              }
              _context0.n = 1;
              return fetchJson("/api/testimonials/".concat(newTestimonial.value.id), {
                method: 'POST',
                body: JSON.stringify(newTestimonial.value)
              });
            case 1:
              result = _context0.v;
              _context0.n = 4;
              break;
            case 2:
              _context0.n = 3;
              return fetchJson('/api/testimonials', {
                method: 'POST',
                body: JSON.stringify(newTestimonial.value)
              });
            case 3:
              result = _context0.v;
            case 4:
              res = result.res;
              data = result.data;
              if (res.ok) {
                _context0.n = 5;
                break;
              }
              console.error('Save testimonial failed', data);
              throw new Error('Save testimonial failed');
            case 5:
              _context0.n = 6;
              return fetchAll();
            case 6:
              newTestimonial.value = {
                author: '',
                city: '',
                text: '',
                avatar: ''
              };
            case 7:
              return _context0.a(2);
          }
        }, _callee0);
      }));
      return _saveTestimonial.apply(this, arguments);
    }
    function onSaveTestimonial() {
      return _onSaveTestimonial.apply(this, arguments);
    }
    function _onSaveTestimonial() {
      _onSaveTestimonial = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
        var _t6;
        return _regenerator().w(function (_context1) {
          while (1) switch (_context1.p = _context1.n) {
            case 0:
              _context1.p = 0;
              _context1.n = 1;
              return saveTestimonial();
            case 1:
              _context1.n = 3;
              break;
            case 2:
              _context1.p = 2;
              _t6 = _context1.v;
              console.error('Ошибка при сохранении отзыва', _t6);
              alert('Ошибка при сохранении отзыва');
            case 3:
              _context1.p = 3;
              showTestimonialModal.value = false;
              return _context1.f(3);
            case 4:
              return _context1.a(2);
          }
        }, _callee1, null, [[0, 2, 3, 4]]);
      }));
      return _onSaveTestimonial.apply(this, arguments);
    }
    function deleteTestimonial(_x5) {
      return _deleteTestimonial.apply(this, arguments);
    }
    function _deleteTestimonial() {
      _deleteTestimonial = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(id) {
        var _yield$fetchJson5, res, data, _t7;
        return _regenerator().w(function (_context10) {
          while (1) switch (_context10.p = _context10.n) {
            case 0:
              _context10.p = 0;
              _context10.n = 1;
              return fetchJson("/api/testimonials/".concat(id), {
                method: 'DELETE'
              });
            case 1:
              _yield$fetchJson5 = _context10.v;
              res = _yield$fetchJson5.res;
              data = _yield$fetchJson5.data;
              if (res.ok) {
                _context10.n = 2;
                break;
              }
              console.error('Delete testimonial failed', data);
              alert('Ошибка при удалении отзыва');
              return _context10.a(2);
            case 2:
              _context10.n = 3;
              return fetchAll();
            case 3:
              _context10.n = 5;
              break;
            case 4:
              _context10.p = 4;
              _t7 = _context10.v;
              console.error('Error deleting testimonial', _t7);
              alert('Ошибка при удалении отзыва');
            case 5:
              return _context10.a(2);
          }
        }, _callee10, null, [[0, 4]]);
      }));
      return _deleteTestimonial.apply(this, arguments);
    }
    function editBanner(b) {
      newBanner.value = Object.assign({
        title: '',
        subtitle: '',
        description: '',
        image: '',
        link: '',
        button_text: ''
      }, b || {});
    }
    function editCategory(c) {
      newCategory.value = Object.assign({
        title: '',
        subtitle: '',
        description: '',
        image: '',
        link: ''
      }, c || {});
    }
    function editTestimonial(t) {
      newTestimonial.value = Object.assign({
        author: '',
        city: '',
        text: '',
        avatar: ''
      }, t || {});
    }
    function onBannerFile(_x6) {
      return _onBannerFile.apply(this, arguments);
    }
    function _onBannerFile() {
      _onBannerFile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(e) {
        var f, url, _t8;
        return _regenerator().w(function (_context11) {
          while (1) switch (_context11.p = _context11.n) {
            case 0:
              f = e.target.files[0];
              if (f) {
                _context11.n = 1;
                break;
              }
              return _context11.a(2);
            case 1:
              _context11.p = 1;
              _context11.n = 2;
              return uploadFile(f);
            case 2:
              url = _context11.v;
              newBanner.value.image = url;
              _context11.n = 4;
              break;
            case 3:
              _context11.p = 3;
              _t8 = _context11.v;
              console.error('Ошибка загрузки изображения для баннера', _t8);
              alert('Ошибка загрузки изображения');
            case 4:
              return _context11.a(2);
          }
        }, _callee11, null, [[1, 3]]);
      }));
      return _onBannerFile.apply(this, arguments);
    }
    function onCategoryFile(_x7) {
      return _onCategoryFile.apply(this, arguments);
    }
    function _onCategoryFile() {
      _onCategoryFile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(e) {
        var f, url, _t9;
        return _regenerator().w(function (_context12) {
          while (1) switch (_context12.p = _context12.n) {
            case 0:
              f = e.target.files[0];
              if (f) {
                _context12.n = 1;
                break;
              }
              return _context12.a(2);
            case 1:
              _context12.p = 1;
              _context12.n = 2;
              return uploadFile(f);
            case 2:
              url = _context12.v;
              newCategory.value.image = url;
              _context12.n = 4;
              break;
            case 3:
              _context12.p = 3;
              _t9 = _context12.v;
              console.error('Ошибка загрузки изображения для категории', _t9);
              alert('Ошибка загрузки изображения');
            case 4:
              return _context12.a(2);
          }
        }, _callee12, null, [[1, 3]]);
      }));
      return _onCategoryFile.apply(this, arguments);
    }
    function onTestimonialFile(_x8) {
      return _onTestimonialFile.apply(this, arguments);
    }
    function _onTestimonialFile() {
      _onTestimonialFile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(e) {
        var f, url, _t0;
        return _regenerator().w(function (_context13) {
          while (1) switch (_context13.p = _context13.n) {
            case 0:
              f = e.target.files[0];
              if (f) {
                _context13.n = 1;
                break;
              }
              return _context13.a(2);
            case 1:
              _context13.p = 1;
              _context13.n = 2;
              return uploadFile(f);
            case 2:
              url = _context13.v;
              newTestimonial.value.avatar = url;
              _context13.n = 4;
              break;
            case 3:
              _context13.p = 3;
              _t0 = _context13.v;
              console.error('Ошибка загрузки аватара для отзыва', _t0);
              alert('Ошибка загрузки изображения');
            case 4:
              return _context13.a(2);
          }
        }, _callee13, null, [[1, 3]]);
      }));
      return _onTestimonialFile.apply(this, arguments);
    }
    function openBreadcrumbModal(p) {
      selectedBreadcrumb.value = p || null;
      breadcrumbFile.value = null;
      breadcrumbPreview.value = selectedBreadcrumb.value ? (0,_breadcrumbs__WEBPACK_IMPORTED_MODULE_4__.getBreadcrumbImage)(selectedBreadcrumb.value.key) : '';
      showBreadcrumbModal.value = true;
    }
    function onBreadcrumbFile(_x9) {
      return _onBreadcrumbFile.apply(this, arguments);
    }
    function _onBreadcrumbFile() {
      _onBreadcrumbFile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(e) {
        var f, reader;
        return _regenerator().w(function (_context14) {
          while (1) switch (_context14.n) {
            case 0:
              f = e.target.files[0];
              if (f) {
                _context14.n = 1;
                break;
              }
              return _context14.a(2);
            case 1:
              breadcrumbFile.value = f;
              // show local preview
              try {
                reader = new FileReader();
                reader.onload = function (ev) {
                  breadcrumbPreview.value = ev.target.result;
                };
                reader.readAsDataURL(f);
              } catch (e) {
                console.error('Preview failed', e);
              }
            case 2:
              return _context14.a(2);
          }
        }, _callee14);
      }));
      return _onBreadcrumbFile.apply(this, arguments);
    }
    function onSaveBreadcrumb() {
      return _onSaveBreadcrumb.apply(this, arguments);
    }
    function _onSaveBreadcrumb() {
      _onSaveBreadcrumb = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
        var url, payload, _yield$fetchJson6, res, data, _t1;
        return _regenerator().w(function (_context15) {
          while (1) switch (_context15.p = _context15.n) {
            case 0:
              if (selectedBreadcrumb.value) {
                _context15.n = 1;
                break;
              }
              return _context15.a(2);
            case 1:
              _context15.p = 1;
              url = breadcrumbPreview.value;
              if (!breadcrumbFile.value) {
                _context15.n = 3;
                break;
              }
              _context15.n = 2;
              return uploadFile(breadcrumbFile.value);
            case 2:
              url = _context15.v;
            case 3:
              // persist globally via admin API so change is visible to all users
              payload = {
                key: selectedBreadcrumb.value.key,
                url: url
              };
              _context15.n = 4;
              return fetchJson('/api/breadcrumbs', {
                method: 'POST',
                body: JSON.stringify(payload)
              });
            case 4:
              _yield$fetchJson6 = _context15.v;
              res = _yield$fetchJson6.res;
              data = _yield$fetchJson6.data;
              if (!res.ok) {
                console.error('Saving breadcrumb to server failed', data);
                alert('Ошибка при сохранении изображения на сервере');
              } else {
                try {
                  // Also update client local store immediately so pages show new image without reload
                  try {
                    (0,_breadcrumbs__WEBPACK_IMPORTED_MODULE_4__.setBreadcrumbImage)(payload.key, url);
                  } catch (e) {
                    console.warn('setBreadcrumbImage failed', e);
                  }
                } catch (e) {}
                try {
                  // Refresh Inertia shared props so all pages receive updated breadcrumbs
                  _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__.Inertia.reload({
                    only: ['breadcrumbs']
                  });
                } catch (e) {
                  console.warn('Inertia.reload failed', e);
                }
              }
              // close modal
              showBreadcrumbModal.value = false;
              selectedBreadcrumb.value = null;
              breadcrumbFile.value = null;
              _context15.n = 6;
              break;
            case 5:
              _context15.p = 5;
              _t1 = _context15.v;
              console.error('Ошибка при сохранении изображения breadcrumb', _t1);
              alert('Ошибка при сохранении изображения');
            case 6:
              return _context15.a(2);
          }
        }, _callee15, null, [[1, 5]]);
      }));
      return _onSaveBreadcrumb.apply(this, arguments);
    }
    var __returned__ = {
      page: page,
      initialProps: initialProps,
      banners: banners,
      homeCategories: homeCategories,
      testimonials: testimonials,
      PROTECTED_COUNT: PROTECTED_COUNT,
      protectedCategoryIds: protectedCategoryIds,
      isProtectedCategory: isProtectedCategory,
      breadcrumbPages: breadcrumbPages,
      breadcrumbLabelsRu: breadcrumbLabelsRu,
      showBreadcrumbModal: showBreadcrumbModal,
      selectedBreadcrumb: selectedBreadcrumb,
      breadcrumbPreview: breadcrumbPreview,
      breadcrumbFile: breadcrumbFile,
      newBanner: newBanner,
      newCategory: newCategory,
      newTestimonial: newTestimonial,
      showBannerModal: showBannerModal,
      showCategoryModal: showCategoryModal,
      showTestimonialModal: showTestimonialModal,
      openBannerModal: openBannerModal,
      openCategoryModal: openCategoryModal,
      openTestimonialModal: openTestimonialModal,
      apiUrl: apiUrl,
      getCsrfToken: getCsrfToken,
      fetchJson: fetchJson,
      uploadFile: uploadFile,
      fetchAll: fetchAll,
      saveBanner: saveBanner,
      onSaveBanner: onSaveBanner,
      deleteBanner: deleteBanner,
      saveCategory: saveCategory,
      onSaveCategory: onSaveCategory,
      deleteCategory: deleteCategory,
      saveTestimonial: saveTestimonial,
      onSaveTestimonial: onSaveTestimonial,
      deleteTestimonial: deleteTestimonial,
      editBanner: editBanner,
      editCategory: editCategory,
      editTestimonial: editTestimonial,
      onBannerFile: onBannerFile,
      onCategoryFile: onCategoryFile,
      onTestimonialFile: onTestimonialFile,
      openBreadcrumbModal: openBreadcrumbModal,
      onBreadcrumbFile: onBreadcrumbFile,
      onSaveBreadcrumb: onSaveBreadcrumb,
      MainLayout: _Layouts_MainLayout_vue__WEBPACK_IMPORTED_MODULE_0__["default"],
      get Head() {
        return _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_1__.Head;
      },
      onMounted: vue__WEBPACK_IMPORTED_MODULE_2__.onMounted,
      ref: vue__WEBPACK_IMPORTED_MODULE_2__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_2__.computed,
      get usePage() {
        return _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_1__.usePage;
      },
      get Inertia() {
        return _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__.Inertia;
      },
      get listPages() {
        return _breadcrumbs__WEBPACK_IMPORTED_MODULE_4__.listPages;
      },
      get getBreadcrumbImage() {
        return _breadcrumbs__WEBPACK_IMPORTED_MODULE_4__.getBreadcrumbImage;
      },
      get setBreadcrumbImage() {
        return _breadcrumbs__WEBPACK_IMPORTED_MODULE_4__.setBreadcrumbImage;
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/MainLayout.vue?vue&type=template&id=ec9a7772"
/*!*****************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/MainLayout.vue?vue&type=template&id=ec9a7772 ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************/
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
  "class": "wrapper"
};
var _hoisted_2 = {
  "class": "main-sidebar sidebar-dark-primary elevation-4"
};
var _hoisted_3 = {
  "class": "sidebar"
};
var _hoisted_4 = {
  "class": "mt-2"
};
var _hoisted_5 = {
  "class": "nav nav-pills nav-sidebar flex-column",
  "data-widget": "treeview",
  role: "menu",
  "data-accordion": "false"
};
var _hoisted_6 = {
  "class": "nav-item"
};
var _hoisted_7 = {
  "class": "nav-item"
};
var _hoisted_8 = {
  "class": "nav-item"
};
var _hoisted_9 = {
  "class": "nav-item"
};
var _hoisted_10 = {
  "class": "nav-item"
};
var _hoisted_11 = {
  "class": "nav-item"
};
var _hoisted_12 = {
  "class": "nav-item"
};
var _hoisted_13 = {
  "class": "nav-item"
};
var _hoisted_14 = {
  "class": "nav nav-pills nav-sidebar flex-column mt-auto",
  role: "menu"
};
var _hoisted_15 = {
  "class": "nav-item"
};
var _hoisted_16 = {
  "class": "content-wrapper"
};
var _hoisted_17 = {
  "class": "main-footer"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_1, [_cache[13] || (_cache[13] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("nav", {
    "class": "main-header navbar navbar-expand navbar-white navbar-light"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", {
    "class": "navbar-nav"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", {
    "class": "nav-item"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    "class": "nav-link",
    "data-widget": "pushmenu",
    href: "#",
    role: "button"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "fas fa-bars"
  })])])])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("aside", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: _ctx.route('main.index'),
    "class": "brand-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[0] || (_cache[0] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
        "class": "brand-text font-weight-light"
      }, "Русская Кондитери", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("nav", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: _ctx.route('admin.main.index'),
    "class": "nav-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[1] || (_cache[1] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "nav-icon fas fa-home"
      }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Главная", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: "/admin/orders",
    "class": "nav-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[2] || (_cache[2] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "nav-icon fas fa-shopping-bag"
      }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Заказы", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_8, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: _ctx.route('admin.product.index'),
    "class": "nav-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[3] || (_cache[3] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "nav-icon fas fa-store"
      }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Продукты", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: _ctx.route('admin.category.index'),
    "class": "nav-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[4] || (_cache[4] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "nav-icon fas fa-tasks"
      }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Категории", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_10, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: _ctx.route('admin.tag.index'),
    "class": "nav-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[5] || (_cache[5] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "nav-icon fas fa-tags"
      }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Теги", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_11, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: _ctx.route('admin.user.index'),
    "class": "nav-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[6] || (_cache[6] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "nav-icon fas fa-users"
      }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Пользователи", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_12, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: $setup.broadcastHref(),
    "class": "nav-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[7] || (_cache[7] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "nav-icon fas fa-bullhorn"
      }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Рассылка", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_13, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: _ctx.route('admin.promo.index'),
    "class": "nav-link"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[8] || (_cache[8] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "nav-icon fas fa-ticket-alt"
      }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Промокоды", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_14, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_15, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "#",
    "class": "nav-link text-danger",
    onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.logout, ["prevent"])
  }, _toConsumableArray(_cache[9] || (_cache[9] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
    "class": "nav-icon fas fa-sign-out-alt"
  }, null, -1 /* CACHED */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Выйти", -1 /* CACHED */)])))])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_16, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.renderSlot)(_ctx.$slots, "default")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("footer", _hoisted_17, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("strong", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Copyright © " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.currentYear) + " ", 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Link"], {
    href: _ctx.route('main.index')
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return _toConsumableArray(_cache[10] || (_cache[10] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Русская Кондитери", -1 /* CACHED */)]));
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href"]), _cache[11] || (_cache[11] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(".", -1 /* CACHED */))]), _cache[12] || (_cache[12] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Все права защищены. ", -1 /* CACHED */))]), _cache[14] || (_cache[14] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("aside", {
    "class": "control-sidebar control-sidebar-dark"
  }, null, -1 /* CACHED */))]);
}

/***/ },

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=template&id=fff6dafc&scoped=true"
/*!***************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=template&id=fff6dafc&scoped=true ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  "class": "p-4"
};
var _hoisted_2 = {
  "class": "content"
};
var _hoisted_3 = {
  "class": "content-top d-flex align-items-center justify-content-between"
};
var _hoisted_4 = {
  "class": "section-actions"
};
var _hoisted_5 = {
  "class": "table table-bordered mb-0"
};
var _hoisted_6 = ["onClick"];
var _hoisted_7 = {
  "class": "main-inline-2 actions-td"
};
var _hoisted_8 = {
  "class": "actions-group"
};
var _hoisted_9 = ["onClick"];
var _hoisted_10 = {
  "class": "content"
};
var _hoisted_11 = {
  "class": "table table-bordered mb-0"
};
var _hoisted_12 = ["onClick"];
var _hoisted_13 = {
  "class": "main-inline-4 actions-td"
};
var _hoisted_14 = {
  "class": "actions-group"
};
var _hoisted_15 = ["onClick"];
var _hoisted_16 = {
  "class": "content"
};
var _hoisted_17 = {
  "class": "content-top d-flex align-items-center justify-content-between"
};
var _hoisted_18 = {
  "class": "section-actions"
};
var _hoisted_19 = {
  "class": "table table-bordered mb-0"
};
var _hoisted_20 = ["onClick"];
var _hoisted_21 = {
  "class": "main-inline-6 actions-td"
};
var _hoisted_22 = {
  "class": "actions-group"
};
var _hoisted_23 = ["onClick"];
var _hoisted_24 = {
  "class": "content"
};
var _hoisted_25 = {
  "class": "table table-bordered mb-0"
};
var _hoisted_26 = ["onClick"];
var _hoisted_27 = {
  "class": "admin-modal",
  role: "dialog",
  "aria-modal": "true"
};
var _hoisted_28 = {
  "class": "admin-modal__header"
};
var _hoisted_29 = {
  "class": "admin-modal__body"
};
var _hoisted_30 = {
  "class": "form-group"
};
var _hoisted_31 = {
  "class": "form-group"
};
var _hoisted_32 = {
  "class": "form-group"
};
var _hoisted_33 = {
  "class": "form-group"
};
var _hoisted_34 = {
  "class": "form-group"
};
var _hoisted_35 = {
  "class": "form-group admin-modal__file"
};
var _hoisted_36 = {
  "class": "admin-modal__footer"
};
var _hoisted_37 = {
  "class": "admin-modal",
  role: "dialog",
  "aria-modal": "true"
};
var _hoisted_38 = {
  "class": "admin-modal__header"
};
var _hoisted_39 = {
  "class": "admin-modal__body"
};
var _hoisted_40 = {
  "class": "form-group"
};
var _hoisted_41 = {
  "class": "form-group"
};
var _hoisted_42 = {
  "class": "form-group"
};
var _hoisted_43 = {
  "class": "form-group"
};
var _hoisted_44 = {
  "class": "form-group admin-modal__file"
};
var _hoisted_45 = {
  "class": "admin-modal__footer"
};
var _hoisted_46 = {
  "class": "admin-modal",
  role: "dialog",
  "aria-modal": "true"
};
var _hoisted_47 = {
  "class": "admin-modal__header"
};
var _hoisted_48 = {
  "class": "admin-modal__body"
};
var _hoisted_49 = {
  "class": "form-group"
};
var _hoisted_50 = {
  "class": "form-group"
};
var _hoisted_51 = {
  "class": "form-group"
};
var _hoisted_52 = {
  "class": "form-group admin-modal__file"
};
var _hoisted_53 = {
  "class": "admin-modal__footer"
};
var _hoisted_54 = {
  "class": "admin-modal",
  role: "dialog",
  "aria-modal": "true"
};
var _hoisted_55 = {
  "class": "admin-modal__header"
};
var _hoisted_56 = {
  "class": "admin-modal__body"
};
var _hoisted_57 = {
  "class": "form-group"
};
var _hoisted_58 = {
  key: 0
};
var _hoisted_59 = {
  key: 1
};
var _hoisted_60 = {
  "class": "form-group admin-modal__file"
};
var _hoisted_61 = {
  key: 0,
  "class": "main-inline-13"
};
var _hoisted_62 = ["src"];
var _hoisted_63 = {
  "class": "admin-modal__footer"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)($setup["MainLayout"], null, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Head"], {
        title: "Управление контентом главной"
      }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_1, [_cache[55] || (_cache[55] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "content-header"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h1", {
        "class": "admin-title"
      }, "Главная")], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Banner block (converted from card) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [_cache[26] || (_cache[26] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-icon yellow"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "fas fa-image"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "section-title"
      }, "Баннер"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-sub"
      }, "Управление баннерами на главной странице")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "btn--add",
        onClick: _cache[0] || (_cache[0] = function ($event) {
          return $setup.openBannerModal();
        })
      }, "+ Добавить баннер")])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("table", _hoisted_5, [_cache[27] || (_cache[27] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("thead", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tr", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "main-inline-1"
      }, "ID"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Наименование"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "main-inline-2 actions-td"
      })])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tbody", null, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.banners, function (b) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("tr", {
          key: b.id
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(b.id), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "#",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.openBannerModal(b);
          }, ["prevent"])
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(b.title), 9 /* TEXT, PROPS */, _hoisted_6)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_8, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
          "class": "btn-sm delete",
          onClick: function onClick($event) {
            return $setup.deleteBanner(b.id);
          }
        }, "Удалить", 8 /* PROPS */, _hoisted_9)])])]);
      }), 128 /* KEYED_FRAGMENT */))])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Categories block (converted from card) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_10, [_cache[29] || (_cache[29] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "content-top d-flex align-items-center justify-content-between"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-icon blue"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "fas fa-th-large"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "section-title"
      }, "Категории"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-sub"
      }, "Управление категориями товаров")])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-actions"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Редактирование категорий происходит через кнопку в каждой строке ")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("table", _hoisted_11, [_cache[28] || (_cache[28] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("thead", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tr", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "main-inline-3"
      }, "ID"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Наименование"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "main-inline-4 actions-td"
      })])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tbody", null, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.homeCategories, function (c) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("tr", {
          key: c.id
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(c.id), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "#",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.openCategoryModal(c);
          }, ["prevent"])
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(c.title), 9 /* TEXT, PROPS */, _hoisted_12)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", _hoisted_13, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_14, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
          "class": "btn-sm",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.openCategoryModal(c);
          }, ["prevent"])
        }, "Изменить", 8 /* PROPS */, _hoisted_15)])])]);
      }), 128 /* KEYED_FRAGMENT */))])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Testimonials block (converted from card) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_16, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_17, [_cache[30] || (_cache[30] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-icon green"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "fas fa-star"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "section-title"
      }, "Отзывы"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-sub"
      }, "Управление отзывами клиентов")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_18, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "btn--add",
        onClick: _cache[1] || (_cache[1] = function ($event) {
          return $setup.openTestimonialModal();
        })
      }, "+ Добавить отзыв")])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("table", _hoisted_19, [_cache[31] || (_cache[31] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("thead", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tr", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "main-inline-5"
      }, "ID"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Наименование"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "main-inline-6 actions-td"
      })])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tbody", null, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.testimonials, function (t) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("tr", {
          key: t.id
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(t.id), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
          href: "#",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.openTestimonialModal(t);
          }, ["prevent"])
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(t.author), 9 /* TEXT, PROPS */, _hoisted_20)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", _hoisted_21, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_22, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
          "class": "btn-sm delete",
          onClick: function onClick($event) {
            return $setup.deleteTestimonial(t.id);
          }
        }, "Удалить", 8 /* PROPS */, _hoisted_23)])])]);
      }), 128 /* KEYED_FRAGMENT */))])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Breadcrumbs block (converted from card) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_24, [_cache[33] || (_cache[33] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "content-top d-flex align-items-center justify-content-between"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-icon blue"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "fas fa-images"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "section-title"
      }, "Изображения баннеров страниц"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-sub"
      }, "Размер 988×400")])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-actions"
      })], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("table", _hoisted_25, [_cache[32] || (_cache[32] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("thead", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tr", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "main-inline-7"
      }, "Key"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Страница"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", {
        "class": "main-inline-8"
      }, "Действия")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tbody", null, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.breadcrumbPages, function (p) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("tr", {
          key: p.key
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(p.key), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(p.label), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
          "class": "btn btn-sm btn-secondary",
          onClick: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
            return $setup.openBreadcrumbModal(p);
          }, ["prevent"])
        }, "Изменить", 8 /* PROPS */, _hoisted_26)])]);
      }), 128 /* KEYED_FRAGMENT */))])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Modals (simple) "), $setup.showBannerModal ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 0,
        "class": "admin-modal-backdrop",
        onClick: _cache[9] || (_cache[9] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.showBannerModal = false;
        }, ["self"]))
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_27, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_28, [_cache[34] || (_cache[34] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-icon yellow"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "fas fa-image"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "admin-modal__title"
      }, "Баннер"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "admin-modal__sub"
      }, "Создание нового баннера")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__close",
        onClick: _cache[2] || (_cache[2] = function ($event) {
          return $setup.showBannerModal = false;
        })
      }, "×")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_29, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_30, [_cache[35] || (_cache[35] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Заголовок", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
          return $setup.newBanner.title = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newBanner.title]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_31, [_cache[36] || (_cache[36] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Подзаголовок", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[4] || (_cache[4] = function ($event) {
          return $setup.newBanner.subtitle = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newBanner.subtitle]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_32, [_cache[37] || (_cache[37] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Описание", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("textarea", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[5] || (_cache[5] = function ($event) {
          return $setup.newBanner.description = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newBanner.description]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_33, [_cache[38] || (_cache[38] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Текст кнопки", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[6] || (_cache[6] = function ($event) {
          return $setup.newBanner.button_text = $event;
        }),
        placeholder: "Купить"
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newBanner.button_text]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_34, [_cache[39] || (_cache[39] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Ссылка кнопки (href)", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[7] || (_cache[7] = function ($event) {
          return $setup.newBanner.link = $event;
        }),
        placeholder: "/home"
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newBanner.link]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_35, [_cache[40] || (_cache[40] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Изображение", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "file",
        onChange: $setup.onBannerFile
      }, null, 32 /* NEED_HYDRATION */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_36, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__btn secondary",
        onClick: _cache[8] || (_cache[8] = function ($event) {
          return $setup.showBannerModal = false;
        })
      }, "Отмена"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__btn primary",
        onClick: $setup.onSaveBanner
      }, "Сохранить")])])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.showCategoryModal ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 1,
        "class": "admin-modal-backdrop",
        onClick: _cache[16] || (_cache[16] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.showCategoryModal = false;
        }, ["self"]))
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_37, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_38, [_cache[41] || (_cache[41] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-icon blue"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "fas fa-th-large"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "admin-modal__title"
      }, "Категория"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "admin-modal__sub"
      }, "Создание новой категории")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__close",
        onClick: _cache[10] || (_cache[10] = function ($event) {
          return $setup.showCategoryModal = false;
        })
      }, "×")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_39, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_40, [_cache[42] || (_cache[42] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Заголовок", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[11] || (_cache[11] = function ($event) {
          return $setup.newCategory.title = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newCategory.title]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_41, [_cache[43] || (_cache[43] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Подзаголовок", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[12] || (_cache[12] = function ($event) {
          return $setup.newCategory.subtitle = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newCategory.subtitle]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_42, [_cache[44] || (_cache[44] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Описание", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("textarea", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[13] || (_cache[13] = function ($event) {
          return $setup.newCategory.description = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newCategory.description]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_43, [_cache[45] || (_cache[45] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Ссылка (href)", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[14] || (_cache[14] = function ($event) {
          return $setup.newCategory.link = $event;
        }),
        placeholder: "/home"
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newCategory.link]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_44, [_cache[46] || (_cache[46] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Изображение", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "file",
        onChange: $setup.onCategoryFile
      }, null, 32 /* NEED_HYDRATION */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_45, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__btn secondary",
        onClick: _cache[15] || (_cache[15] = function ($event) {
          return $setup.showCategoryModal = false;
        })
      }, "Отмена"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__btn primary",
        onClick: $setup.onSaveCategory
      }, "Сохранить")])])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.showTestimonialModal ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 2,
        "class": "admin-modal-backdrop",
        onClick: _cache[22] || (_cache[22] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.showTestimonialModal = false;
        }, ["self"]))
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_46, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_47, [_cache[47] || (_cache[47] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-icon green"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "fas fa-star"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "admin-modal__title"
      }, "Отзыв"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "admin-modal__sub"
      }, "Добавление отзывa клиента")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__close",
        onClick: _cache[17] || (_cache[17] = function ($event) {
          return $setup.showTestimonialModal = false;
        })
      }, "×")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_48, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_49, [_cache[48] || (_cache[48] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Автор", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[18] || (_cache[18] = function ($event) {
          return $setup.newTestimonial.author = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newTestimonial.author]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_50, [_cache[49] || (_cache[49] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Город", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[19] || (_cache[19] = function ($event) {
          return $setup.newTestimonial.city = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newTestimonial.city]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_51, [_cache[50] || (_cache[50] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Текст", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("textarea", {
        "class": "form-control",
        "onUpdate:modelValue": _cache[20] || (_cache[20] = function ($event) {
          return $setup.newTestimonial.text = $event;
        })
      }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.newTestimonial.text]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_52, [_cache[51] || (_cache[51] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Аватар", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "file",
        onChange: $setup.onTestimonialFile
      }, null, 32 /* NEED_HYDRATION */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_53, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__btn secondary",
        onClick: _cache[21] || (_cache[21] = function ($event) {
          return $setup.showTestimonialModal = false;
        })
      }, "Отмена"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__btn primary",
        onClick: $setup.onSaveTestimonial
      }, "Сохранить")])])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.showBreadcrumbModal ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
        key: 3,
        "class": "admin-modal-backdrop",
        onClick: _cache[25] || (_cache[25] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)(function ($event) {
          return $setup.showBreadcrumbModal = false;
        }, ["self"]))
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_54, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_55, [_cache[52] || (_cache[52] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-left"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "section-icon blue"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
        "class": "fas fa-images"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
        "class": "admin-modal__title"
      }, "Изображение страницы"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "admin-modal__sub"
      }, "Размер 988×400")])], -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__close",
        onClick: _cache[23] || (_cache[23] = function ($event) {
          return $setup.showBreadcrumbModal = false;
        })
      }, "×")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_56, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_57, [_cache[53] || (_cache[53] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Страница", -1 /* CACHED */)), $setup.selectedBreadcrumb ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_58, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.selectedBreadcrumb.label || $setup.selectedBreadcrumb.key), 1 /* TEXT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_59, "Выберите страницу в таблице"))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_60, [_cache[54] || (_cache[54] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Изображение", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "file",
        onChange: $setup.onBreadcrumbFile
      }, null, 32 /* NEED_HYDRATION */)]), $setup.breadcrumbPreview ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_61, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
        src: $setup.breadcrumbPreview,
        "class": "thumb-preview",
        alt: "preview"
      }, null, 8 /* PROPS */, _hoisted_62)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_63, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__btn secondary",
        onClick: _cache[24] || (_cache[24] = function ($event) {
          return $setup.showBreadcrumbModal = false;
        })
      }, "Отмена"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        "class": "admin-modal__btn primary",
        onClick: $setup.onSaveBreadcrumb
      }, "Сохранить")])])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])];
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

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css"
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0__);
// Imports

var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_0___default()(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.id, "\r\n/* Inline-style conversions */\n.main-inline-1[data-v-fff6dafc]{width:80px}\n.main-inline-2[data-v-fff6dafc]{width:120px}\n.main-inline-3[data-v-fff6dafc]{width:80px}\n.main-inline-4[data-v-fff6dafc]{width:120px}\n.main-inline-5[data-v-fff6dafc]{width:80px}\n.main-inline-6[data-v-fff6dafc]{width:120px}\n.main-inline-7[data-v-fff6dafc]{width:80px}\n.main-inline-8[data-v-fff6dafc]{width:140px}\n.main-inline-9[data-v-fff6dafc]{max-width:720px;}\n.main-inline-10[data-v-fff6dafc]{max-width:720px;}\n.main-inline-11[data-v-fff6dafc]{max-width:720px;}\n.main-inline-12[data-v-fff6dafc]{max-width:720px;}\n.main-inline-13[data-v-fff6dafc]{margin-top:8px;}\n.main-inline-14[data-v-fff6dafc]{margin-top:12px;}\r\n", ""]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css"
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Main_vue_vue_type_style_index_0_id_fff6dafc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!../../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../../node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css */ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css");

            

var options = {};

options.insert = "head";
options.singleton = false;

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Main_vue_vue_type_style_index_0_id_fff6dafc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__["default"], options);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Main_vue_vue_type_style_index_0_id_fff6dafc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__["default"].locals || {});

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

/***/ "./resources/js/Layouts/MainLayout.vue"
/*!*********************************************!*\
  !*** ./resources/js/Layouts/MainLayout.vue ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _MainLayout_vue_vue_type_template_id_ec9a7772__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./MainLayout.vue?vue&type=template&id=ec9a7772 */ "./resources/js/Layouts/MainLayout.vue?vue&type=template&id=ec9a7772");
/* harmony import */ var _MainLayout_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./MainLayout.vue?vue&type=script&setup=true&lang=js */ "./resources/js/Layouts/MainLayout.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_MainLayout_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_MainLayout_vue_vue_type_template_id_ec9a7772__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/Layouts/MainLayout.vue"]])
/* hot reload */
if (false) // removed by dead control flow
{}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ },

/***/ "./resources/js/Pages/Admin/Main.vue"
/*!*******************************************!*\
  !*** ./resources/js/Pages/Admin/Main.vue ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Main_vue_vue_type_template_id_fff6dafc_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Main.vue?vue&type=template&id=fff6dafc&scoped=true */ "./resources/js/Pages/Admin/Main.vue?vue&type=template&id=fff6dafc&scoped=true");
/* harmony import */ var _Main_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Main.vue?vue&type=script&setup=true&lang=js */ "./resources/js/Pages/Admin/Main.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var _Main_vue_vue_type_style_index_0_id_fff6dafc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css */ "./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css");
/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;


const __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_Main_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_Main_vue_vue_type_template_id_fff6dafc_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render],['__scopeId',"data-v-fff6dafc"],['__file',"resources/js/Pages/Admin/Main.vue"]])
/* hot reload */
if (false) // removed by dead control flow
{}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ },

/***/ "./resources/js/Layouts/MainLayout.vue?vue&type=script&setup=true&lang=js"
/*!********************************************************************************!*\
  !*** ./resources/js/Layouts/MainLayout.vue?vue&type=script&setup=true&lang=js ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_MainLayout_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_MainLayout_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./MainLayout.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/MainLayout.vue?vue&type=script&setup=true&lang=js");
 

/***/ },

/***/ "./resources/js/Pages/Admin/Main.vue?vue&type=script&setup=true&lang=js"
/*!******************************************************************************!*\
  !*** ./resources/js/Pages/Admin/Main.vue?vue&type=script&setup=true&lang=js ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Main_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Main_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Main.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=script&setup=true&lang=js");
 

/***/ },

/***/ "./resources/js/Layouts/MainLayout.vue?vue&type=template&id=ec9a7772"
/*!***************************************************************************!*\
  !*** ./resources/js/Layouts/MainLayout.vue?vue&type=template&id=ec9a7772 ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_MainLayout_vue_vue_type_template_id_ec9a7772__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_MainLayout_vue_vue_type_template_id_ec9a7772__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./MainLayout.vue?vue&type=template&id=ec9a7772 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Layouts/MainLayout.vue?vue&type=template&id=ec9a7772");


/***/ },

/***/ "./resources/js/Pages/Admin/Main.vue?vue&type=template&id=fff6dafc&scoped=true"
/*!*************************************************************************************!*\
  !*** ./resources/js/Pages/Admin/Main.vue?vue&type=template&id=fff6dafc&scoped=true ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Main_vue_vue_type_template_id_fff6dafc_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Main_vue_vue_type_template_id_fff6dafc_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Main.vue?vue&type=template&id=fff6dafc&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=template&id=fff6dafc&scoped=true");


/***/ },

/***/ "./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css"
/*!***************************************************************************************************!*\
  !*** ./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css ***!
  \***************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_dist_cjs_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Main_vue_vue_type_style_index_0_id_fff6dafc_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/style-loader/dist/cjs.js!../../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!../../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../../node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css */ "./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Admin/Main.vue?vue&type=style&index=0&id=fff6dafc&scoped=true&lang=css");


/***/ }

}]);