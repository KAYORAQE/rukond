<script setup>
import { Link, Head } from '@inertiajs/inertia-vue3';
import { Inertia } from '@inertiajs/inertia';
import MainLayout from '../../Layouts/MainLayout.vue'; // ✅ Импортируем MainLayout

const props = defineProps({
    tag: {
        type: Object,
        required: true,
    },
});

// ✅ ИСПРАВЛЕННЫЙ ОБРАБОТЧИК: Используем POST с имитацией метода DELETE
const deleteTag = () => {
    // Используем route(), но передаем данные для POST
    const deleteUrl = route('admin.tag.delete', props.tag.id);

    if (confirm('Вы уверены, что хотите удалить этот тег?')) {
        
        // Используем Inertia.post()
        Inertia.post(deleteUrl, {
            // Это поле заставляет Laravel обработать запрос как DELETE
            _method: 'delete', 
        }, {
            onSuccess: () => {
                // Редирект на список тегов после успешного удаления
                Inertia.visit(route('admin.tag.index'));
            },
        });
    }
};

</script>

<template>
    <Head :title="`Тег: ${tag.title}`" />
    <MainLayout>
        <div class="p-4">
            <div class="content-header">
                <div class="container-fluid">
                    <div class="row mb-2">
                        <div class="col-sm-6">
                            <h1 class="admin-title">Тег #{{ tag.id }}</h1>
                        </div>
                    </div>
                </div>
            </div>

            <div class="content">
                <div class="order-card">
                    <!-- Header -->
                    <div class="order-header">
                        <div class="order-left">
                            <div class="order-icon square blue"><i class="fas fa-tags"></i></div>
                            <div>
                                <h3 class="order-title">Тег #{{ tag.id }}</h3>
                                <div class="order-sub">Детали тега и управление</div>
                            </div>
                        </div>

                        <div class="actions">
                            <Link :href="route('admin.tag.index')" class="btn btn-back">← Назад к списку</Link>
                            <Link :href="route('admin.tag.edit', tag.id)" class="btn btn-back ms-2">Редактировать</Link>
                            <button class="btn btn-delete ms-2" @click.prevent="deleteTag">Удалить тег</button>
                        </div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-id-card"></i> <span class="order-label">ID</span></div>
                        <div class="order-value">{{ tag.id }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-tag"></i> <span class="order-label">Название</span></div>
                        <div class="order-value">{{ tag.title }}</div>
                    </div>
                </div>
            </div>
        </div>
    </MainLayout>
</template>
