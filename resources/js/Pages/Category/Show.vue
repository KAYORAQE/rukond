<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { Head, Link } from '@inertiajs/inertia-vue3'; 
import { Inertia } from '@inertiajs/inertia';

// Получаем 'category' как prop
const props = defineProps({
    category: Object,
});

// ✅ ОБХОДНОЙ ПУТЬ (Plan C): Отправка POST-запроса с имитацией метода DELETE
const deleteCategory = () => {
    // Вручную генерируем корректный URL для маршрута с параметром.
    const deleteUrl = `/admin/categories/${props.category.id}`; 
    
    if (confirm(`Вы уверены, что хотите удалить категорию "${props.category.title}"?`)) {
        
        // Используем Inertia.post()
        Inertia.post(deleteUrl, {
            // Laravel интерпретирует этот POST-запрос как DELETE
            _method: 'delete', 
        }, {
            // Опции для Inertia
            onSuccess: () => {
                console.log('Категория успешно удалена (через POST)');
            },
        });
    }
};
</script>

<template>
    <Head :title="`Категория: ${category.title}`" />
    <MainLayout>
        <div class="p-4">
            <div class="content-header">
                <div class="container-fluid">
                    <div class="row mb-2">
                        <div class="col-sm-6">
                            <h1 class="admin-title">Категория #{{ category.id }}</h1>
                        </div>
                    </div>
                </div>
            </div>

            <div class="content">
                <div class="order-card">
                    <!-- Header -->
                    <div class="order-header">
                        <div class="order-left">
                            <div class="order-icon square blue"><i class="fas fa-th-large"></i></div>
                            <div>
                                <h3 class="order-title">Категория #{{ category.id }}</h3>
                                <div class="order-sub">Детали категории и управление</div>
                            </div>
                        </div>

                        <div class="actions">
                            <Link :href="route('admin.category.index')" class="btn btn-back">← Назад к списку</Link>
                            <Link :href="route('admin.category.edit', category.id)" class="btn btn-back ms-2">Редактировать</Link>
                            <button class="btn btn-delete ms-2" @click.prevent="deleteCategory">Удалить категорию</button>
                        </div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-id-card"></i> <span class="order-label">ID</span></div>
                        <div class="order-value">{{ category.id }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-tag"></i> <span class="order-label">Название</span></div>
                        <div class="order-value">{{ category.title }}</div>
                    </div>
                </div>
            </div>
        </div>
    </MainLayout>
</template>