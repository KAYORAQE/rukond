<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { Head, Link } from '@inertiajs/inertia-vue3';

// Получаем 'categories' как prop
const props = defineProps({
    categories: Array,
});
</script>

<template>
    <Head title="Категории" />
    <MainLayout>
        <div class="p-4">
          <section class="content-header">
            <h1 class="admin-title">Категории</h1>
          </section>

          <section class="content">
            <div class="content-top d-flex align-items-center justify-content-between">
                <div class="section-left">
                    <div class="section-icon blue"><i class="fas fa-th-large"></i></div>
                    <div>
                        <h3 class="section-title">Категории</h3>
                        <div class="section-sub">Управление категориями товаров</div>
                    </div>
                </div>
                <div class="section-actions">
                    <Link :href="route('admin.category.create')" class="btn--add">+ Добавить категорию</Link>
                </div>
            </div>

            <div class="content-body table-responsive p-0">
                <table class="table table-hover text-nowrap">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Наименование</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="category in categories" :key="category.id">
                            <td>{{ category.id }}</td>
                            <td>
                                <Link :href="route('admin.category.show', category.id)">{{ category.title }}</Link>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
          </section>
        </div>
    </MainLayout>
</template>