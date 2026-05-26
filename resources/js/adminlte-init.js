// Идемпотентная инициализация AdminLTE pushmenu/поведения для Inertia
function safeInitPushMenu() {
    if (typeof window === 'undefined') return
    if (window.__adminlte_pushmenu_inited) return
    if (typeof $ === 'undefined') return
    // Плагин AdminLTE регистрирует jQuery-плагин как $.fn.PushMenu
    if (typeof $.fn.PushMenu !== 'function') return

    try {
        // Вызов плагина для всех кнопок toggle — реализация AdminLTE сама
        // хранит состояние в data-поле, поэтому дополнительная защита
        // предотвращает повторную привязку.
        $(document).find('[data-widget="pushmenu"]').each(function () {
            const $btn = $(this)
            // Если плагин уже инициализирован на этой кнопке — пропускаем
            if ($btn.data('lte.pushmenu')) return
            // Инициализируем через jQuery-плагин (идемпотентно для новых элементов)
            try {
                $btn.PushMenu()
            } catch (e) {
                // На некоторых сборках имя плагина может быть другим — попробуем статический вызов
                try {
                    // eslint-disable-next-line no-undef
                    if (window.adminlte && window.adminlte.PushMenu && typeof window.adminlte.PushMenu._jQueryInterface === 'function') {
                        window.adminlte.PushMenu._jQueryInterface.call($btn)
                    }
                } catch (ee) {
                    console.warn('PushMenu init failed', ee)
                }
            }
        })
        window.__adminlte_pushmenu_inited = true
    } catch (err) {
        console.warn('safeInitPushMenu error', err)
    }
}

// Run on first load and after Inertia navigations
document.addEventListener('DOMContentLoaded', safeInitPushMenu)
document.addEventListener('inertia:finish', safeInitPushMenu)
// If Inertia already mounted before this file was parsed, try once now
safeInitPushMenu()

// Fallback listener: если AdminLTE по какой-то причине не переключил
// классы на <body>, через небольшую задержку мы сами это сделаем.
function attachFallbackToggle() {
    if (typeof document === 'undefined') return
    document.querySelectorAll('[data-widget="pushmenu"]').forEach((el) => {
        if (el.dataset.__push_fallback_attached) return
        el.dataset.__push_fallback_attached = '1'
        el.addEventListener('click', (e) => {
            // Остановим дефолтное поведение, AdminLTE ожидает preventDefault
            e.preventDefault()
            const before = {
                collapse: document.body.classList.contains('sidebar-collapse'),
                open: document.body.classList.contains('sidebar-open'),
            }
            // Через небольшой таймаут проверим, изменил ли AdminLTE классы
            setTimeout(() => {
                const after = {
                    collapse: document.body.classList.contains('sidebar-collapse'),
                    open: document.body.classList.contains('sidebar-open'),
                }
                const changed = (before.collapse !== after.collapse) || (before.open !== after.open)
                if (!changed) {
                    // Если не изменилось, переключаем сами (mobile vs desktop)
                    if (window.matchMedia('(max-width: 991px)').matches) {
                        document.body.classList.toggle('sidebar-open')
                    } else {
                        document.body.classList.toggle('sidebar-collapse')
                    }
                }
            }, 50)
        })
    })
}

function attachSidebarOutsideClose() {
    if (typeof document === 'undefined') return

    document.addEventListener('click', (event) => {
        if (!document.body.classList.contains('sidebar-open')) return
        const sidebar = document.querySelector('.main-sidebar')
        if (!sidebar) return
        const target = event.target
        if (sidebar.contains(target)) return

        const toggleButtons = document.querySelectorAll('[data-widget="pushmenu"]')
        for (const btn of toggleButtons) {
            if (btn.contains(target)) return
        }

        document.body.classList.remove('sidebar-open')
    })
}

document.addEventListener('DOMContentLoaded', attachSidebarOutsideClose)
document.addEventListener('inertia:finish', attachSidebarOutsideClose)
attachSidebarOutsideClose()

document.addEventListener('DOMContentLoaded', attachFallbackToggle)
document.addEventListener('inertia:finish', attachFallbackToggle)
attachFallbackToggle()

export { safeInitPushMenu }
