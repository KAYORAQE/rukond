<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { Head, Link } from '@inertiajs/inertia-vue3';

const props = defineProps({
    products: Array,
});
</script>

<template>
    <Head title="Продукты" />
    <MainLayout>
        <div class="p-4">
          <section class="content-header">
            <h1 class="admin-title">Продукты</h1>
          </section>

          <section class="content">
            <div class="content-top d-flex align-items-center justify-content-between">
                <div class="section-left">
                    <div class="section-icon blue"><i class="fas fa-box-open"></i></div>
                    <div>
                        <h3 class="section-title">Продукты</h3>
                        <div class="section-sub">Список товаров в магазине</div>
                    </div>
                </div>
                <div class="section-actions">
                    <Link href="/admin/products/create" class="btn--add">+ Добавить продукт</Link>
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
                        <tr v-for="product in products" :key="product.id">
                            <td>{{ product.id }}</td>
                            <td>
                                <Link :href="route('admin.product.show', product.id)" class="product-title">{{ product.title }}</Link>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
          </section>
        </div>
    </MainLayout>
</template>
