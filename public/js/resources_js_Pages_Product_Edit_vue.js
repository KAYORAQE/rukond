"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_Pages_Product_Edit_vue"],{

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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=script&setup=true&lang=js"
/*!************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=script&setup=true&lang=js ***!
  \************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Layouts_MainLayout_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Layouts/MainLayout.vue */ "./resources/js/Layouts/MainLayout.vue");
/* harmony import */ var _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @inertiajs/inertia-vue3 */ "./node_modules/@inertiajs/inertia-vue3/dist/index.js");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }



var placeholder = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="%23f3f3f3"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23888" font-family="Inter, sans-serif" font-size="20">No image</text></svg>';
var MAX_FILE_SIZE = 5120 * 1024; // 5MB

// Preview URLs and file status tracking (match Create.vue behavior)

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'Edit',
  props: {
    product: Object,
    categories: Array,
    tags: Array
  },
  setup: function setup(__props, _ref) {
    var _props$product$tags$m, _props$product$tags, _props$product$old_pr, _props$product$produc;
    var __expose = _ref.expose;
    __expose();
    var props = __props;

    // SVG placeholder
    var initialTags = (_props$product$tags$m = (_props$product$tags = props.product.tags) === null || _props$product$tags === void 0 ? void 0 : _props$product$tags.map(function (tag) {
      return tag.id;
    })) !== null && _props$product$tags$m !== void 0 ? _props$product$tags$m : [];
    var form = (0,_inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_1__.useForm)({
      title: props.product.title,
      description: props.product.description,
      content: props.product.content,
      price: props.product.price,
      old_price: (_props$product$old_pr = props.product.old_price) !== null && _props$product$old_pr !== void 0 ? _props$product$old_pr : '',
      count: props.product.count,
      preview_image: null,
      product_images: Array(3).fill(null),
      existing_images: (_props$product$produc = props.product.product_images) !== null && _props$product$produc !== void 0 ? _props$product$produc : [],
      deleted_images: [],
      existing_preview: props.product.image_url || props.product.preview_image_url || null,
      category_id: props.product.category_id,
      tags: initialTags
    });
    var previewDeleted = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);

    // Удаление главного изображения
    var removePreviewImage = function removePreviewImage() {
      form.existing_preview = null;
      previewDeleted.value = true;
    };

    // Удаление дополнительного изображения
    var LIMITS = {
      title: 120,
      description: 500,
      content: 2000,
      price: 12,
      old_price: 12,
      count: 8
    };
    var FIELD_LABELS = {
      title: 'Название',
      description: 'Описание',
      content: 'Контент',
      price: 'Цена',
      old_price: 'Старая цена',
      count: 'Количество'
    };
    var previewImageUrl = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(null);
    var productImageUrls = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)([]);
    var fileStatus = (0,vue__WEBPACK_IMPORTED_MODULE_2__.reactive)({
      preview: 'none',
      images: {
        0: 'none',
        1: 'none',
        2: 'none'
      }
    });

    // Trigger file input when clicking the group container
    function handleGroupClick(e, selector) {
      try {
        // If clicked element is an input, button, svg, or inside one of them — don't re-trigger
        var el = e.target;
        if (!el) return;
        if (el.closest && (el.closest('input') || el.closest('button') || el.closest('svg') || el.closest('label'))) return;
        var input = document.querySelector(selector);
        if (input) input.click();
      } catch (err) {
        // ignore
      }
    }
    function onPreviewChange(e) {
      var file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
      form.preview_image = file;
      fileStatus.preview = file ? 'selected' : 'none';
    }
    function onProductImageChange(e, idx) {
      var file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
      // assign into fixed slots
      form.product_images[idx] = file;
      fileStatus.images[idx] = file ? 'selected' : 'none';
    }
    function isImageFile(file) {
      if (!file) return false;
      if (file.type) return file.type.startsWith('image/');
      return /\.(jpe?g|png|gif|webp)$/i.test(file.name);
    }

    // Preview URL handling and syncing statuses
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.watch)(function () {
      return form.preview_image;
    }, function (file) {
      if (previewImageUrl.value) {
        try {
          URL.revokeObjectURL(previewImageUrl.value);
        } catch (e) {}
        previewImageUrl.value = null;
      }
      if (file instanceof File) previewImageUrl.value = URL.createObjectURL(file);
      fileStatus.preview = file instanceof File ? fileStatus.preview === 'uploading' ? 'uploading' : 'selected' : 'none';
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.watch)(function () {
      return form.product_images;
    }, function (arr) {
      productImageUrls.value.forEach(function (u) {
        try {
          URL.revokeObjectURL(u);
        } catch (e) {}
      });
      productImageUrls.value = [];
      if (Array.isArray(arr)) {
        arr.forEach(function (f, i) {
          if (f instanceof File) {
            productImageUrls.value.push(URL.createObjectURL(f));
            fileStatus.images[i] = fileStatus.images[i] === 'uploading' ? 'uploading' : 'selected';
          } else {
            fileStatus.images[i] = 'none';
          }
        });
      }
    }, {
      deep: true
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.onBeforeUnmount)(function () {
      if (previewImageUrl.value) try {
        URL.revokeObjectURL(previewImageUrl.value);
      } catch (e) {}
      productImageUrls.value.forEach(function (u) {
        try {
          URL.revokeObjectURL(u);
        } catch (e) {}
      });
    });
    var clientErrors = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)({});
    var titleLength = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return form.title ? String(form.title).length : 0;
    });
    var descriptionLength = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return form.description ? String(form.description).length : 0;
    });
    var contentLength = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return form.content ? String(form.content).length : 0;
    });
    var priceLength = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return form.price ? String(form.price).length : 0;
    });
    var oldPriceLength = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return form.old_price ? String(form.old_price).length : 0;
    });
    var countLength = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return form.count ? String(form.count).length : 0;
    });
    var showErrors = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(false);
    var clientErrorCount = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return Object.keys(clientErrors.value).length;
    });
    var serverErrorCount = (0,vue__WEBPACK_IMPORTED_MODULE_2__.computed)(function () {
      return Object.keys(form.errors).length;
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.watch)([clientErrorCount, serverErrorCount], function (_ref2, _ref3) {
      var _ref4 = _slicedToArray(_ref2, 2),
        c = _ref4[0],
        s = _ref4[1];
      var _ref5 = _slicedToArray(_ref3, 2),
        pc = _ref5[0],
        ps = _ref5[1];
      if (c > 0 && c !== pc || s > 0 && s !== ps) {
        showErrors.value = true;
      }
      if (c === 0 && s === 0) showErrors.value = false;
    });
    function translateError(field, msg) {
      if (!msg || typeof msg !== 'string') return msg;
      if (/is required|field is required/i.test(msg)) return "".concat(FIELD_LABELS[field] || field, " \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0434\u043B\u044F \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F");
      if (/may not be greater than|must not be greater than|may not be greater/i.test(msg)) {
        var limit = LIMITS[field] || '';
        return "".concat(FIELD_LABELS[field] || field, " \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u043E\u0435 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C ").concat(limit, " \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)");
      }
      var betweenMatch = msg.match(/must be between\s*([0-9.,]+)\s*and\s*([0-9.,]+)/i);
      if (betweenMatch) {
        return "".concat(FIELD_LABELS[field] || field, " \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043C\u0435\u0436\u0434\u0443 ").concat(betweenMatch[1], " \u0438 ").concat(betweenMatch[2]);
      }
      if (/must be a number|must be numeric|must be numeric/i.test(msg)) {
        return "".concat(FIELD_LABELS[field] || field, " \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u0447\u0438\u0441\u043B\u043E\u043C");
      }
      if (/must be an integer|must be integer|must be a whole number/i.test(msg)) {
        return "".concat(FIELD_LABELS[field] || field, " \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u0446\u0435\u043B\u044B\u043C \u0447\u0438\u0441\u043B\u043E\u043C");
      }
      var minMatch = msg.match(/must be at least\s*([0-9.,]+)/i);
      if (minMatch) return "".concat(FIELD_LABELS[field] || field, " \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 ").concat(minMatch[1]);
      return msg.replace(/_/g, ' ');
    }
    var removeExistingImage = function removeExistingImage(index) {
      var imageToDelete = form.existing_images[index];
      if (imageToDelete.id) {
        form.deleted_images.push(imageToDelete.id);
      }
      form.existing_images.splice(index, 1);
    };

    // Добавление нового изображения
    var handleFileInput = function handleFileInput(event) {
      var file = event.target.files[0];
      if (file) {
        form.product_images.push(file);
      }
    };

    // Сабмит формы
    var submit = function submit() {
      var _props$product;
      var productId = (_props$product = props.product) === null || _props$product === void 0 ? void 0 : _props$product.id;
      if (!productId) return console.error("ID продукта отсутствует");

      // Clear previous client errors
      clientErrors.value = {};

      // Enforce client-side limits before submitting
      if (titleLength.value > LIMITS.title) clientErrors.value.title = ["".concat(FIELD_LABELS.title, " \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u043E\u0435 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C ").concat(LIMITS.title, " \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)")];
      if (descriptionLength.value > LIMITS.description) clientErrors.value.description = ["".concat(FIELD_LABELS.description, " \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u043E\u0435 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C ").concat(LIMITS.description, " \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)")];
      if (contentLength.value > LIMITS.content) clientErrors.value.content = ["".concat(FIELD_LABELS.content, " \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u043E\u0435 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C ").concat(LIMITS.content, " \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)")];
      if (priceLength.value > LIMITS.price) clientErrors.value.price = ["".concat(FIELD_LABELS.price, " \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u043E\u0435 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C ").concat(LIMITS.price, " \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)")];
      if (oldPriceLength.value > LIMITS.old_price) clientErrors.value.old_price = ["".concat(FIELD_LABELS.old_price, " \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u043E\u0435 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C ").concat(LIMITS.old_price, " \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)")];
      if (countLength.value > LIMITS.count) clientErrors.value.count = ["".concat(FIELD_LABELS.count, " \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u043E\u0435 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C ").concat(LIMITS.count, " \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)")];

      // If client errors exist, don't submit
      if (Object.keys(clientErrors.value).length > 0) {
        try {
          var el = document.querySelector('form');
          if (el) el.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        } catch (e) {}
        showErrors.value = true;
        return;
      }

      // Фильтруем пустые файлы из массива product_images
      form.product_images = form.product_images.filter(function (file) {
        return file instanceof File;
      });

      // Клиентская проверка типов и размера файлов
      var fileErrors = [];
      if (form.preview_image) {
        if (!isImageFile(form.preview_image)) fileErrors.push('Превью должно быть изображением');
        if (form.preview_image.size && form.preview_image.size > MAX_FILE_SIZE) fileErrors.push('Превью должно быть не больше 5MB');
      }
      form.product_images.forEach(function (f, i) {
        if (!isImageFile(f)) fileErrors.push("\u0414\u043E\u043F. \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 ".concat(i + 1, " \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435\u043C"));
        if (f.size && f.size > MAX_FILE_SIZE) fileErrors.push("\u0414\u043E\u043F. \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 ".concat(i + 1, " \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 5MB"));
      });
      if (fileErrors.length > 0) {
        clientErrors.value.product_images = fileErrors;
        showErrors.value = true;
        try {
          var _el = document.querySelector('form');
          if (_el) _el.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        } catch (e) {}
        return;
      }

      // mark uploading statuses
      if (form.preview_image instanceof File) fileStatus.preview = 'uploading';
      for (var i = 0; i < 3; i++) if (form.product_images[i] instanceof File) fileStatus.images[i] = 'uploading';
      var targetUrl = route('admin.product.update', productId);
      form.post(targetUrl, {
        _method: 'patch',
        forceFormData: true,
        onError: function onError(errors) {
          console.error("Ошибки валидации:", errors);
          showErrors.value = true;
          // revert uploading -> selected/none
          fileStatus.preview = form.preview_image instanceof File ? 'selected' : 'none';
          for (var _i = 0; _i < 3; _i++) fileStatus.images[_i] = form.product_images[_i] instanceof File ? 'selected' : 'none';
        },
        onSuccess: function onSuccess() {
          fileStatus.preview = form.preview_image instanceof File ? 'selected' : 'none';
          for (var _i2 = 0; _i2 < 3; _i2++) fileStatus.images[_i2] = form.product_images[_i2] instanceof File ? 'selected' : 'none';
        },
        preserveScroll: true,
        preserveState: true
      });
    };
    var __returned__ = {
      props: props,
      placeholder: placeholder,
      initialTags: initialTags,
      form: form,
      previewDeleted: previewDeleted,
      removePreviewImage: removePreviewImage,
      LIMITS: LIMITS,
      FIELD_LABELS: FIELD_LABELS,
      MAX_FILE_SIZE: MAX_FILE_SIZE,
      previewImageUrl: previewImageUrl,
      productImageUrls: productImageUrls,
      fileStatus: fileStatus,
      handleGroupClick: handleGroupClick,
      onPreviewChange: onPreviewChange,
      onProductImageChange: onProductImageChange,
      isImageFile: isImageFile,
      clientErrors: clientErrors,
      titleLength: titleLength,
      descriptionLength: descriptionLength,
      contentLength: contentLength,
      priceLength: priceLength,
      oldPriceLength: oldPriceLength,
      countLength: countLength,
      showErrors: showErrors,
      clientErrorCount: clientErrorCount,
      serverErrorCount: serverErrorCount,
      translateError: translateError,
      removeExistingImage: removeExistingImage,
      handleFileInput: handleFileInput,
      submit: submit,
      MainLayout: _Layouts_MainLayout_vue__WEBPACK_IMPORTED_MODULE_0__["default"],
      get useForm() {
        return _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_1__.useForm;
      },
      get Head() {
        return _inertiajs_inertia_vue3__WEBPACK_IMPORTED_MODULE_1__.Head;
      },
      ref: vue__WEBPACK_IMPORTED_MODULE_2__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_2__.computed,
      watch: vue__WEBPACK_IMPORTED_MODULE_2__.watch,
      reactive: vue__WEBPACK_IMPORTED_MODULE_2__.reactive,
      onBeforeUnmount: vue__WEBPACK_IMPORTED_MODULE_2__.onBeforeUnmount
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=template&id=3bcdc473&scoped=true"
/*!*****************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=template&id=3bcdc473&scoped=true ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************/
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
  "class": "p-4"
};
var _hoisted_2 = {
  "class": "content-header"
};
var _hoisted_3 = {
  "class": "admin-title"
};
var _hoisted_4 = {
  "class": "content"
};
var _hoisted_5 = {
  "class": "container-fluid"
};
var _hoisted_6 = {
  "class": "row"
};
var _hoisted_7 = {
  "class": "form-group"
};
var _hoisted_8 = ["maxlength"];
var _hoisted_9 = {
  "class": "edit-inline-1"
};
var _hoisted_10 = {
  key: 0,
  "class": "edit-inline-2"
};
var _hoisted_11 = {
  "class": "form-group"
};
var _hoisted_12 = ["maxlength"];
var _hoisted_13 = {
  "class": "edit-inline-3"
};
var _hoisted_14 = {
  key: 0,
  "class": "edit-inline-4"
};
var _hoisted_15 = {
  "class": "form-group"
};
var _hoisted_16 = ["maxlength"];
var _hoisted_17 = {
  "class": "edit-inline-5"
};
var _hoisted_18 = {
  key: 0,
  "class": "edit-inline-6"
};
var _hoisted_19 = {
  "class": "form-group"
};
var _hoisted_20 = ["maxlength"];
var _hoisted_21 = {
  "class": "edit-inline-7"
};
var _hoisted_22 = {
  key: 0,
  "class": "edit-inline-8"
};
var _hoisted_23 = {
  "class": "form-group"
};
var _hoisted_24 = ["maxlength"];
var _hoisted_25 = {
  "class": "edit-inline-9"
};
var _hoisted_26 = {
  key: 0,
  "class": "edit-inline-10"
};
var _hoisted_27 = {
  "class": "form-group"
};
var _hoisted_28 = ["maxlength"];
var _hoisted_29 = {
  "class": "edit-inline-11"
};
var _hoisted_30 = {
  key: 0,
  "class": "edit-inline-12"
};
var _hoisted_31 = {
  "class": "form-group"
};
var _hoisted_32 = {
  "class": "custom-file"
};
var _hoisted_33 = {
  "class": "input-group-append"
};
var _hoisted_34 = {
  "class": "input-group-text p-2"
};
var _hoisted_35 = {
  key: 0,
  "class": "status-icon status-none",
  title: "Не выбрано"
};
var _hoisted_36 = {
  key: 1,
  "class": "status-icon status-uploading",
  title: "Загрузка"
};
var _hoisted_37 = {
  key: 2,
  "class": "status-icon status-selected",
  title: "Выбрано"
};
var _hoisted_38 = {
  "class": "form-group"
};
var _hoisted_39 = {
  "class": "edit-inline-17"
};
var _hoisted_40 = ["src"];
var _hoisted_41 = ["onClick"];
var _hoisted_42 = ["onClick"];
var _hoisted_43 = {
  "class": "custom-file"
};
var _hoisted_44 = ["onChange", "id"];
var _hoisted_45 = ["for"];
var _hoisted_46 = {
  "class": "input-group-append"
};
var _hoisted_47 = {
  "class": "input-group-text p-2"
};
var _hoisted_48 = {
  key: 0,
  "class": "status-icon status-none",
  title: "Не выбрано"
};
var _hoisted_49 = {
  key: 1,
  "class": "status-icon status-uploading",
  title: "Загрузка"
};
var _hoisted_50 = {
  key: 2,
  "class": "status-icon status-selected",
  title: "Выбрано"
};
var _hoisted_51 = {
  "class": "form-group"
};
var _hoisted_52 = ["value"];
var _hoisted_53 = {
  "class": "form-group"
};
var _hoisted_54 = ["value"];
var _hoisted_55 = {
  key: 0,
  "class": "form-group"
};
var _hoisted_56 = {
  "class": "alert alert-danger edit-inline-23"
};
var _hoisted_57 = {
  "class": "mb-0"
};
var _hoisted_58 = {
  "class": "form-group"
};
var _hoisted_59 = ["disabled"];
var _hoisted_60 = {
  "class": "form-group uploaded-photos"
};
var _hoisted_61 = {
  "class": "uploaded-photos__list"
};
var _hoisted_62 = {
  key: 0,
  "class": "uploaded-photo"
};
var _hoisted_63 = ["src"];
var _hoisted_64 = ["src", "alt"];
var _hoisted_65 = {
  "class": "uploaded-photo__meta"
};
var _hoisted_66 = {
  key: 1,
  "class": "uploaded-photo"
};
var _hoisted_67 = ["src"];
var _hoisted_68 = ["src", "alt"];
var _hoisted_69 = {
  "class": "uploaded-photo__meta"
};
var _hoisted_70 = {
  key: 2,
  "class": "text-muted"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["Head"], {
    title: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u0440\u043E\u0434\u0443\u043A\u0442: ".concat($props.product.title)
  }, null, 8 /* PROPS */, ["title"]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["MainLayout"], null, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h1", _hoisted_3, "Редактировать продукт: " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($props.product.title), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("section", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("form", {
        onSubmit: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withModifiers)($setup.submit, ["prevent"]),
        enctype: "multipart/form-data",
        "class": "col-12"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Основные поля "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_7, [_cache[11] || (_cache[11] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Название", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "text",
        "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
          return $setup.form.title = $event;
        }),
        "class": "form-control",
        maxlength: $setup.LIMITS.title
      }, null, 8 /* PROPS */, _hoisted_8), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.form.title]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("small", {
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)({
          color: $setup.titleLength > $setup.LIMITS.title ? '#c0392b' : '#666'
        })
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.titleLength) + " / " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.LIMITS.title), 5 /* TEXT, STYLE */), $setup.titleLength > $setup.LIMITS.title ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("small", _hoisted_10, "Название слишком длинное")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_11, [_cache[12] || (_cache[12] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Описание", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("textarea", {
        "onUpdate:modelValue": _cache[1] || (_cache[1] = function ($event) {
          return $setup.form.description = $event;
        }),
        "class": "form-control",
        cols: "30",
        rows: "4",
        maxlength: $setup.LIMITS.description
      }, null, 8 /* PROPS */, _hoisted_12), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.form.description]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_13, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("small", {
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)({
          color: $setup.descriptionLength > $setup.LIMITS.description ? '#c0392b' : '#666'
        })
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.descriptionLength) + " / " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.LIMITS.description), 5 /* TEXT, STYLE */), $setup.descriptionLength > $setup.LIMITS.description ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("small", _hoisted_14, "Описание слишком длинное")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_15, [_cache[13] || (_cache[13] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Контент", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("textarea", {
        "onUpdate:modelValue": _cache[2] || (_cache[2] = function ($event) {
          return $setup.form.content = $event;
        }),
        "class": "form-control",
        cols: "30",
        rows: "10",
        maxlength: $setup.LIMITS.content
      }, null, 8 /* PROPS */, _hoisted_16), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.form.content]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_17, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("small", {
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)({
          color: $setup.contentLength > $setup.LIMITS.content ? '#c0392b' : '#666'
        })
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.contentLength) + " / " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.LIMITS.content), 5 /* TEXT, STYLE */), $setup.contentLength > $setup.LIMITS.content ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("small", _hoisted_18, "Контент слишком длинный")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_19, [_cache[14] || (_cache[14] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Цена", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "text",
        "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
          return $setup.form.price = $event;
        }),
        "class": "form-control",
        maxlength: $setup.LIMITS.price
      }, null, 8 /* PROPS */, _hoisted_20), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.form.price]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_21, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("small", {
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)({
          color: $setup.priceLength > $setup.LIMITS.price ? '#c0392b' : '#666'
        })
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.priceLength) + " / " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.LIMITS.price), 5 /* TEXT, STYLE */), $setup.priceLength > $setup.LIMITS.price ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("small", _hoisted_22, "Цена слишком длинная")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_23, [_cache[15] || (_cache[15] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Старая цена (необязательно)", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "text",
        "onUpdate:modelValue": _cache[4] || (_cache[4] = function ($event) {
          return $setup.form.old_price = $event;
        }),
        "class": "form-control",
        maxlength: $setup.LIMITS.old_price
      }, null, 8 /* PROPS */, _hoisted_24), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.form.old_price]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_25, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("small", {
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)({
          color: $setup.oldPriceLength > $setup.LIMITS.old_price ? '#c0392b' : '#666'
        })
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.oldPriceLength) + " / " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.LIMITS.old_price), 5 /* TEXT, STYLE */), $setup.oldPriceLength > $setup.LIMITS.old_price ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("small", _hoisted_26, "Старая цена слишком длинная")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_27, [_cache[16] || (_cache[16] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Количество на складе", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "text",
        "onUpdate:modelValue": _cache[5] || (_cache[5] = function ($event) {
          return $setup.form.count = $event;
        }),
        "class": "form-control",
        maxlength: $setup.LIMITS.count
      }, null, 8 /* PROPS */, _hoisted_28), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.form.count]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_29, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("small", {
        style: (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeStyle)({
          color: $setup.countLength > $setup.LIMITS.count ? '#c0392b' : '#666'
        })
      }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.countLength) + " / " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.LIMITS.count), 5 /* TEXT, STYLE */), $setup.countLength > $setup.LIMITS.count ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("small", _hoisted_30, "Количество слишком длинное")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Главное изображение "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_31, [_cache[21] || (_cache[21] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Главное изображение", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "input-group",
        onClick: _cache[7] || (_cache[7] = function ($event) {
          return $setup.handleGroupClick($event, '#exampleInputFile');
        }),
        style: {
          "cursor": "pointer"
        }
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_32, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
        type: "file",
        onChange: _cache[6] || (_cache[6] = function ($event) {
          return $setup.onPreviewChange($event);
        }),
        "class": "custom-file-input",
        id: "exampleInputFile",
        name: "preview_image",
        accept: "image/*"
      }, null, 32 /* NEED_HYDRATION */), _cache[17] || (_cache[17] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "custom-file-label",
        "for": "exampleInputFile"
      }, "Выберите файл", -1 /* CACHED */))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_33, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_34, [$setup.fileStatus.preview === 'none' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_35, _toConsumableArray(_cache[18] || (_cache[18] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
        viewBox: "0 0 24 24",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        focusable: "false"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("circle", {
        cx: "12",
        cy: "12",
        r: "10",
        fill: "#ef4444"
      }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
        d: "M8 12h8",
        stroke: "#fff",
        "stroke-width": "2",
        "stroke-linecap": "round"
      })], -1 /* CACHED */)])))) : $setup.fileStatus.preview === 'uploading' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_36, _toConsumableArray(_cache[19] || (_cache[19] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
        viewBox: "0 0 50 50",
        xmlns: "http://www.w3.org/2000/svg",
        "class": "spin",
        "aria-hidden": "true",
        focusable: "false"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("circle", {
        cx: "25",
        cy: "25",
        r: "20",
        stroke: "#f59e0b",
        "stroke-width": "5",
        "stroke-linecap": "round",
        fill: "none",
        "stroke-dasharray": "31.4 62.8"
      })], -1 /* CACHED */)])))) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_37, _toConsumableArray(_cache[20] || (_cache[20] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
        viewBox: "0 0 24 24",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        focusable: "false"
      }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("circle", {
        cx: "12",
        cy: "12",
        r: "10",
        fill: "#10b981"
      }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
        d: "M7.5 12.5l2.5 2.5L16.5 9",
        stroke: "#fff",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none"
      })], -1 /* CACHED */)]))))])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Дополнительные изображения "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_38, [_cache[25] || (_cache[25] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
        "class": "text-sm text-gray-500 mb-2"
      }, "Дополнительные изображения:", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Существующие изображения "), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.form.existing_images, function (img, index) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
          key: 'exist-' + index,
          "class": "form-group"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_39, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: img.url || img.path || img.image_url || $setup.placeholder,
          alt: "product image",
          "class": "edit-inline-18"
        }, null, 8 /* PROPS */, _hoisted_40), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
          type: "button",
          onClick: function onClick($event) {
            return $setup.removeExistingImage(index);
          },
          "class": "btn btn-danger btn-sm edit-inline-19"
        }, " Удалить ", 8 /* PROPS */, _hoisted_41)])]);
      }), 128 /* KEYED_FRAGMENT */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Пустые слоты для загрузки (каждый в отдельной form-group) "), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)(3 - $setup.form.existing_images.length, function (n) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
          key: 'new' + n,
          "class": "form-group"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
          "class": "input-group mb-2",
          onClick: function onClick($event) {
            return $setup.handleGroupClick($event, '#newImage' + n);
          },
          style: {
            "cursor": "pointer"
          }
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_43, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
          type: "file",
          onChange: function onChange($event) {
            return $setup.onProductImageChange($event, $setup.form.existing_images.length + (n - 1));
          },
          "class": "custom-file-input",
          id: 'newImage' + n,
          name: "product_images[]",
          accept: "image/*"
        }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_44), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
          "class": "custom-file-label",
          "for": 'newImage' + n
        }, "Дополнительное изображение " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.form.existing_images.length + n), 9 /* TEXT, PROPS */, _hoisted_45)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_46, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_47, [$setup.fileStatus.images[$setup.form.existing_images.length + (n - 1)] === 'none' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_48, _toConsumableArray(_cache[22] || (_cache[22] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
          viewBox: "0 0 24 24",
          xmlns: "http://www.w3.org/2000/svg"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("circle", {
          cx: "12",
          cy: "12",
          r: "10",
          fill: "#ef4444"
        }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
          d: "M8 12h8",
          stroke: "#fff",
          "stroke-width": "2",
          "stroke-linecap": "round"
        })], -1 /* CACHED */)])))) : $setup.fileStatus.images[$setup.form.existing_images.length + (n - 1)] === 'uploading' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_49, _toConsumableArray(_cache[23] || (_cache[23] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
          viewBox: "0 0 50 50",
          xmlns: "http://www.w3.org/2000/svg",
          "class": "spin"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("circle", {
          cx: "25",
          cy: "25",
          r: "20",
          stroke: "#f59e0b",
          "stroke-width": "5",
          "stroke-linecap": "round",
          fill: "none",
          "stroke-dasharray": "31.4 62.8"
        })], -1 /* CACHED */)])))) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_50, _toConsumableArray(_cache[24] || (_cache[24] = [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("svg", {
          viewBox: "0 0 24 24",
          xmlns: "http://www.w3.org/2000/svg"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("circle", {
          cx: "12",
          cy: "12",
          r: "10",
          fill: "#10b981"
        }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("path", {
          d: "M7.5 12.5l2.5 2.5L16.5 9",
          stroke: "#fff",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          fill: "none"
        })], -1 /* CACHED */)]))))])])], 8 /* PROPS */, _hoisted_42)]);
      }), 128 /* KEYED_FRAGMENT */))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Категории и теги "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_51, [_cache[27] || (_cache[27] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Категория", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("select", {
        name: "category_id",
        "onUpdate:modelValue": _cache[8] || (_cache[8] = function ($event) {
          return $setup.form.category_id = $event;
        }),
        "class": "form-control select2 edit-inline-21"
      }, [_cache[26] || (_cache[26] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
        value: null,
        disabled: ""
      }, "Выберите категорию", -1 /* CACHED */)), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($props.categories, function (category) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("option", {
          key: category.id,
          value: category.id
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(category.title), 9 /* TEXT, PROPS */, _hoisted_52);
      }), 128 /* KEYED_FRAGMENT */))], 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelSelect, $setup.form.category_id]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_53, [_cache[28] || (_cache[28] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Теги", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("select", {
        name: "tags[]",
        "onUpdate:modelValue": _cache[9] || (_cache[9] = function ($event) {
          return $setup.form.tags = $event;
        }),
        multiple: "",
        "class": "form-control tags edit-inline-22"
      }, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($props.tags, function (tag) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("option", {
          key: tag.id,
          value: tag.id
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(tag.title), 9 /* TEXT, PROPS */, _hoisted_54);
      }), 128 /* KEYED_FRAGMENT */))], 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelSelect, $setup.form.tags]])]), $setup.showErrors && ($setup.clientErrorCount > 0 || $setup.serverErrorCount > 0) ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_55, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_56, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        type: "button",
        "class": "close edit-inline-24",
        "aria-label": "Close",
        onClick: _cache[10] || (_cache[10] = function ($event) {
          return $setup.showErrors = false;
        })
      }, "×"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_57, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.clientErrors, function (msgs, field) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("li", {
          key: 'client-' + field
        }, [Array.isArray(msgs) ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
          key: 0
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)(msgs, function (m, i) {
          return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
            key: i
          }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(m), 1 /* TEXT */);
        }), 128 /* KEYED_FRAGMENT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
          key: 1
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)((0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(msgs), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */))]);
      }), 128 /* KEYED_FRAGMENT */)), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.form.errors, function (msgs, field) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("li", {
          key: 'server-' + field
        }, [Array.isArray(msgs) ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
          key: 0
        }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)(msgs, function (m, i) {
          return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
            key: i
          }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.translateError(field, m)), 1 /* TEXT */);
        }), 128 /* KEYED_FRAGMENT */)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
          key: 1
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)((0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.translateError(field, msgs)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */))]);
      }), 128 /* KEYED_FRAGMENT */))])])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Кнопка "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_58, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
        type: "submit",
        "class": "btn btn-primary",
        disabled: $setup.form.processing || $setup.titleLength > $setup.LIMITS.title || $setup.descriptionLength > $setup.LIMITS.description || $setup.contentLength > $setup.LIMITS.content || $setup.priceLength > $setup.LIMITS.price || $setup.oldPriceLength > $setup.LIMITS.old_price || $setup.countLength > $setup.LIMITS.count || $setup.showErrors && ($setup.clientErrorCount > 0 || $setup.serverErrorCount > 0)
      }, "Сохранить изменения", 8 /* PROPS */, _hoisted_59)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Uploaded photos preview (existing + newly selected) "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_60, [_cache[31] || (_cache[31] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
        "class": "form-label"
      }, "Загруженные фото", -1 /* CACHED */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_61, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Existing preview image (if any and not deleted) "), $setup.form.existing_preview && !$setup.previewDeleted ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_62, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
        src: $setup.form.existing_preview,
        alt: "Существующее превью"
      }, null, 8 /* PROPS */, _hoisted_63), _cache[29] || (_cache[29] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "uploaded-photo__meta"
      }, "Превью (существующее)", -1 /* CACHED */))])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Existing additional images "), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.form.existing_images, function (img, i) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
          key: 'exist-' + i,
          "class": "uploaded-photo"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: img.url || img.path || img.image_url || $setup.placeholder,
          alt: "\u0421\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0435 ".concat(i + 1)
        }, null, 8 /* PROPS */, _hoisted_64), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_65, "Существующее " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(i + 1), 1 /* TEXT */)]);
      }), 128 /* KEYED_FRAGMENT */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Newly selected preview (client-side) "), $setup.previewImageUrl ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_66, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
        src: $setup.previewImageUrl,
        alt: "Превью (новое)"
      }, null, 8 /* PROPS */, _hoisted_67), _cache[30] || (_cache[30] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
        "class": "uploaded-photo__meta"
      }, "Превью (новое)", -1 /* CACHED */))])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(" Newly selected additional images (client-side) "), ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.productImageUrls, function (url, idx) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
          key: 'new-' + idx,
          "class": "uploaded-photo"
        }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
          src: url,
          alt: "\u041D\u043E\u0432\u0430\u044F \u0434\u043E\u043F. ".concat(idx + 1)
        }, null, 8 /* PROPS */, _hoisted_68), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_69, "Новая доп. " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(idx + 1), 1 /* TEXT */)]);
      }), 128 /* KEYED_FRAGMENT */)), !$setup.form.existing_preview && $setup.form.existing_images.length === 0 && !$setup.previewImageUrl && $setup.productImageUrls.length === 0 ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_70, "Нет загруженных изображений")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])], 32 /* NEED_HYDRATION */)])])])])];
    }),
    _: 1 /* STABLE */
  })], 64 /* STABLE_FRAGMENT */);
}

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css"
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.id, "\r\n/* Inline-style conversions */\n.edit-inline-1[data-v-3bcdc473]{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}\n.edit-inline-2[data-v-3bcdc473]{color:#c0392b; margin-left:8px;}\n.edit-inline-3[data-v-3bcdc473]{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}\n.edit-inline-4[data-v-3bcdc473]{color:#c0392b; margin-left:8px;}\n.edit-inline-5[data-v-3bcdc473]{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}\n.edit-inline-6[data-v-3bcdc473]{color:#c0392b; margin-left:8px;}\n.edit-inline-7[data-v-3bcdc473]{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}\n.edit-inline-8[data-v-3bcdc473]{color:#c0392b; margin-left:8px;}\n.edit-inline-9[data-v-3bcdc473]{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}\n.edit-inline-10[data-v-3bcdc473]{color:#c0392b; margin-left:8px;}\n.edit-inline-11[data-v-3bcdc473]{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}\n.edit-inline-12[data-v-3bcdc473]{color:#c0392b; margin-left:8px;}\n.edit-inline-13[data-v-3bcdc473]{position:relative; display:inline-block;}\n.edit-inline-14[data-v-3bcdc473]{max-width:200px; border-radius:8px;}\n.edit-inline-15[data-v-3bcdc473]{position:absolute; top:5px; right:5px;}\n.edit-inline-16[data-v-3bcdc473]{display:flex; gap:16px; flex-wrap:wrap;}\n.edit-inline-17[data-v-3bcdc473]{position:relative; display:inline-block;}\n.edit-inline-18[data-v-3bcdc473]{width:200px; border-radius:8px;}\n.edit-inline-19[data-v-3bcdc473]{position:absolute; top:5px; right:5px;}\n.edit-inline-20[data-v-3bcdc473]{width:200px;}\n.edit-inline-21[data-v-3bcdc473]{width: 100%;}\n.edit-inline-22[data-v-3bcdc473]{width: 100%;}\n.edit-inline-23[data-v-3bcdc473]{position:relative;}\n.edit-inline-24[data-v-3bcdc473]{position:absolute; right:10px; top:10px; background:transparent; border:0; font-size:20px; line-height:1;}\r\n", ""]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css"
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Edit_vue_vue_type_style_index_0_id_3bcdc473_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!../../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../../node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css */ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css");

            

var options = {};

options.insert = "head";
options.singleton = false;

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Edit_vue_vue_type_style_index_0_id_3bcdc473_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__["default"], options);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Edit_vue_vue_type_style_index_0_id_3bcdc473_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_1__["default"].locals || {});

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

/***/ "./resources/js/Pages/Product/Edit.vue"
/*!*********************************************!*\
  !*** ./resources/js/Pages/Product/Edit.vue ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Edit_vue_vue_type_template_id_3bcdc473_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Edit.vue?vue&type=template&id=3bcdc473&scoped=true */ "./resources/js/Pages/Product/Edit.vue?vue&type=template&id=3bcdc473&scoped=true");
/* harmony import */ var _Edit_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Edit.vue?vue&type=script&setup=true&lang=js */ "./resources/js/Pages/Product/Edit.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var _Edit_vue_vue_type_style_index_0_id_3bcdc473_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css */ "./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css");
/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;


const __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_Edit_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_Edit_vue_vue_type_template_id_3bcdc473_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render],['__scopeId',"data-v-3bcdc473"],['__file',"resources/js/Pages/Product/Edit.vue"]])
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

/***/ "./resources/js/Pages/Product/Edit.vue?vue&type=script&setup=true&lang=js"
/*!********************************************************************************!*\
  !*** ./resources/js/Pages/Product/Edit.vue?vue&type=script&setup=true&lang=js ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Edit_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Edit_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Edit.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=script&setup=true&lang=js");
 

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

/***/ "./resources/js/Pages/Product/Edit.vue?vue&type=template&id=3bcdc473&scoped=true"
/*!***************************************************************************************!*\
  !*** ./resources/js/Pages/Product/Edit.vue?vue&type=template&id=3bcdc473&scoped=true ***!
  \***************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Edit_vue_vue_type_template_id_3bcdc473_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Edit_vue_vue_type_template_id_3bcdc473_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Edit.vue?vue&type=template&id=3bcdc473&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=template&id=3bcdc473&scoped=true");


/***/ },

/***/ "./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css"
/*!*****************************************************************************************************!*\
  !*** ./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css ***!
  \*****************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_dist_cjs_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_9_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_clonedRuleSet_9_use_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_Edit_vue_vue_type_style_index_0_id_3bcdc473_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/style-loader/dist/cjs.js!../../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!../../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../../node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css */ "./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-9.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-9.use[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/Pages/Product/Edit.vue?vue&type=style&index=0&id=3bcdc473&scoped=true&lang=css");


/***/ }

}]);