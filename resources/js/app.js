// resources/js/app.js

import './bootstrap';
import '../css/app.css';
import '../../public/assets/css/style.css';
import '../../public/assets/css/plugin/slick.css';
import { createApp, h } from 'vue';
import { createPinia } from 'pinia';
import { createInertiaApp, Link } from '@inertiajs/inertia-vue3';
// 1. Импортируйте Ziggy, если вы его используете
import { ZiggyVue } from '../../vendor/tightenco/ziggy/dist/vue.m';
import { initTheme } from './theme-init';
import axios from 'axios';
import { WOW } from 'wowjs';
// Глобально прокинуть axios
window.axios = axios;
// Ensure axios sends/accepts cookies for same-origin requests (remember-me cookie)
axios.defaults.withCredentials = true;
// Setup CSRF token for all requests
const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
if (csrfToken) {
    axios.defaults.headers.common['X-CSRF-TOKEN'] = csrfToken;
}


const appName = window.document.getElementsByTagName('title')[0]?.innerText || 'SHOP';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    
    resolve: (name) =>
        import(`./Pages/${name}.vue`).then((module) => module.default),

    setup({ el, App, props, plugin }) {
        const app = createApp({ render: () => h(App, props) });
        const pinia = createPinia();
        app.use(plugin)
            .use(pinia)
            // Guard against missing initialPage / ziggy props
            .use(ZiggyVue, (props.initialPage && props.initialPage.props && props.initialPage.props.ziggy) ? props.initialPage.props.ziggy : {})
            .component('Link', Link);
        // Можно добавить axios как глобальный плагин, если нужно:
        app.config.globalProperties.$axios = axios;
        app.mount(el);
        // Run theme/plugin initializers after first mount (theme-init also
        // attaches inertia:finish / DOMContentLoaded handlers, so this is a
        // safe first-run call)
        try {
            initTheme();
        } catch (e) {
            console.warn('Theme init failed on first mount', e);
        }
        // Идемпотентно инициализируем AdminLTE pushmenu (safe для Inertia)
        try {
            // динамически импортируем, чтобы получить code-splitting и загрузить
            // модуль после монтирования; предполагается, что jQuery/AdminLTE
            // уже подключены в blade-шаблоне
            import(/* webpackChunkName: "adminlte-init" */ './adminlte-init')
                .then((mod) => {
                    if (mod && typeof mod.safeInitPushMenu === 'function') {
                        mod.safeInitPushMenu();
                    }
                })
                .catch((e) => {
                    console.warn('adminlte-init load failed', e);
                });
        } catch (e) {
            console.warn('adminlte-init import failed', e);
        }
    },
});

// Start breadcrumbs poller to propagate admin changes across browsers
import './breadcrumbsPoller';