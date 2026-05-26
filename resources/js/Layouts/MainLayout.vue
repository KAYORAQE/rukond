<script setup>
import { Link } from '@inertiajs/inertia-vue3'
import axios from 'axios'
import { ref } from 'vue'

// Текущий год для футера
const currentYear = new Date().getFullYear();

function broadcastHref() {
    try {
        return (typeof route === 'function') ? route('admin.broadcast.index') : '/admin/broadcasts';
    } catch (e) {
        return '/admin/broadcasts';
    }
}

const loggingOut = ref(false)

async function logout() {
    if (loggingOut.value) return
    loggingOut.value = true
    try {
        await axios.post(route('logout'))
    } catch (e) {
        // ignore errors — still redirect to admin login
    } finally {
        window.location.href = route('admin.login') || '/admin'
    }
}

// Select2 и скрипты AdminLTE должны быть подключены глобально или в этом компоненте,
// но их инициализацию нужно будет переделать, т.к. jQuery не используется напрямую в Inertia/Vue.

</script>

<template>
    <div class="wrapper">
        

        <nav class="main-header navbar navbar-expand navbar-white navbar-light">
            <ul class="navbar-nav">
                <li class="nav-item">
                    <a class="nav-link" data-widget="pushmenu" href="#" role="button"><i class="fas fa-bars"></i></a>
                </li>
            </ul>
        </nav>
        <aside class="main-sidebar sidebar-dark-primary elevation-4">
            <Link :href="route('main.index')" class="brand-link">
                <span class="brand-text font-weight-light">Русская Кондитери</span>
            </Link>

            <div class="sidebar">
                <nav class="mt-2">
                    <ul class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
                        <li class="nav-item">
                            <Link :href="route('admin.main.index')" class="nav-link">
                                <i class="nav-icon fas fa-home"></i>
                                <p>Главная</p>
                            </Link>
                        </li>
                        <li class="nav-item">
                            <Link href="/admin/orders" class="nav-link">
                                <i class="nav-icon fas fa-shopping-bag"></i>
                                <p>Заказы</p>
                            </Link>
                        </li>
                        <li class="nav-item">
                            <Link :href="route('admin.product.index')" class="nav-link">

                                <i class="nav-icon fas fa-store"></i>
                                <p>Продукты</p>

                            </Link> </li>
                        <li class="nav-item">
                            <Link :href="route('admin.category.index')" class="nav-link">
                                <i class="nav-icon fas fa-tasks"></i>
                                <p>Категории</p>
                            </Link>
                        </li>
                        <li class="nav-item">
                             <Link :href="route('admin.tag.index')" class="nav-link"> <i class="nav-icon fas fa-tags"></i>
                                  <p>Теги</p>
                            </Link>
                        </li>
                        <li class="nav-item">
                            <Link :href="route('admin.user.index')" class="nav-link">
                                <i class="nav-icon fas fa-users"></i>
                                <p>Пользователи</p>
                            </Link>
                        </li>
                        <li class="nav-item">
                            <Link :href="broadcastHref()" class="nav-link">
                                <i class="nav-icon fas fa-bullhorn"></i>
                                <p>Рассылка</p>
                            </Link>
                        </li>
                        <li class="nav-item">
                            <Link :href="route('admin.promo.index')" class="nav-link">
                                <i class="nav-icon fas fa-ticket-alt"></i>
                                <p>Промокоды</p>
                            </Link>
                        </li>
                    </ul>
                </nav>
                <ul class="nav nav-pills nav-sidebar flex-column mt-auto" role="menu">
                    <li class="nav-item">
                        <a href="#" class="nav-link text-danger" @click.prevent="logout">
                            <i class="nav-icon fas fa-sign-out-alt"></i>
                            <p>Выйти</p>
                        </a>
                    </li>
                </ul>
            </div>
            </aside>

        <div class="content-wrapper">
            <slot /> 
        </div>
        <footer class="main-footer">
            <strong>Copyright &copy; {{ currentYear }} <Link :href="route('main.index')">Русская Кондитери</Link>.</strong>
            Все права защищены.
        </footer>

        <aside class="control-sidebar control-sidebar-dark">
            </aside>
        </div>
    </template>

    <style scoped>
    
    </style>