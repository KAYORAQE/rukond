<script setup>
import { Link, Head } from '@inertiajs/inertia-vue3';
import { Inertia } from '@inertiajs/inertia';
import MainLayout from '../../Layouts/MainLayout.vue'; 
import { computed } from 'vue';

const props = defineProps({
    user: Object,
});

// ✅ Вычисляемое свойство для корректного отображения пола (оставляем)
const genderTitle = computed(() => {
    return props.user.gender == 1 ? 'Мужской' : (props.user.gender == 2 ? 'Женский' : 'Не указан');
});

// ✅ НОВЫЙ/ВОЗВРАЩЕННЫЙ ОБРАБОТЧИК ДЛЯ УДАЛЕНИЯ: Используем POST с имитацией метода DELETE
const deleteUser = () => { 
    // Формируем URL для маршрута удаления, используя POST-метод для Inertia
    const deleteUrl = route('admin.user.delete', props.user.id);
    
    // Используем confirm() для подтверждения
    if (confirm(`Вы уверены, что хотите удалить пользователя "${props.user.name}"?`)) { 
        
        // 🚨 Используем Inertia.post()
        Inertia.post(deleteUrl, {
            // Это поле заставляет Laravel обработать запрос как DELETE
            _method: 'delete', 
        }, {
            onSuccess: () => {
                // Редирект на список пользователей после успешного удаления
                Inertia.visit(route('admin.user.index'));
            },
        });
    }
};

</script>

<template>
    <Head :title="`Пользователь: ${user.name}`" />
    <MainLayout>
        <div class="p-4">
            <div class="content-header">
                <div class="container-fluid">
                    <div class="row mb-2">
                        <div class="col-sm-6">
                            <h1 class="admin-title">Пользователь #{{ user.id }}</h1>
                        </div>
                    </div>
                </div>
            </div>

            <div class="content">
                <div class="order-card">
                    <!-- Header -->
                    <div class="order-header">
                        <div class="order-left">
                            <div class="order-icon square blue"><i class="fas fa-user"></i></div>
                            <div>
                                <h3 class="order-title">Пользователь #{{ user.id }}</h3>
                                <div class="order-sub">Детали пользователя и управление</div>
                            </div>
                        </div>

                        <div class="actions">
                            <Link :href="route('admin.user.index')" class="btn btn-back">← Назад к списку</Link>
                            <Link :href="route('admin.user.edit', user.id)" class="btn btn-back ms-2">Редактировать</Link>
                            <button class="btn btn-delete ms-2" @click.prevent="deleteUser">Удалить пользователя</button>
                        </div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-id-card"></i> <span class="order-label">ID</span></div>
                        <div class="order-value">{{ user.id }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-user"></i> <span class="order-label">Имя</span></div>
                        <div class="order-value">{{ user.name ?? '—' }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-user"></i> <span class="order-label">Фамилия</span></div>
                        <div class="order-value">{{ user.surname ?? '—' }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-user"></i> <span class="order-label">Отчество</span></div>
                        <div class="order-value">{{ user.patronymic ?? '—' }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-envelope"></i> <span class="order-label">Email</span></div>
                        <div class="order-value">{{ user.email ?? '—' }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-birthday-cake"></i> <span class="order-label">Возраст</span></div>
                        <div class="order-value">{{ user.age ?? '—' }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-venus-mars"></i> <span class="order-label">Пол</span></div>
                        <div class="order-value">{{ genderTitle }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-map-marker-alt"></i> <span class="order-label">Адрес</span></div>
                        <div class="order-value">{{ user.address ?? '—' }}</div>
                    </div>
                </div>
            </div>
        </div>
    </MainLayout>
</template>