<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { Head, Link } from '@inertiajs/inertia-vue3';
import { computed } from 'vue';

const props = defineProps({
    users: Array
});

// ✅ 2. Вычисляемое свойство для обработки данных пользователей
const processedUsers = computed(() => {
    return props.users.map(user => {
        // Добавляем user.genderTitle для корректного отображения пола
        const genderTitle = user.gender == 1 ? 'Мужской' : (user.gender == 2 ? 'Женский' : 'Не указан');

        return {
            ...user,
            genderTitle: genderTitle
        };
    });
});
</script>

<template>
    <Head title="Пользователи" />
    <MainLayout>
        <div class="p-4">
          <section class="content-header">
            <h1 class="admin-title">Пользователи</h1>
          </section>

          <section class="content">
            <div class="content-top d-flex align-items-center justify-content-between">
                <div class="section-left">
                    <div class="section-icon blue"><i class="fas fa-user"></i></div>
                    <div>
                        <h3 class="section-title">Пользователи</h3>
                        <div class="section-sub">Управление учетными записями клиентов</div>
                    </div>
                </div>
                <div class="section-actions">
                    <!-- Добавление пользователей отключено: кнопка скрыта -->
                </div>
            </div>

            <div class="content-body table-responsive p-0">
                <table class="table table-hover text-nowrap">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Имя</th>
                            <th>Фамилия</th>
                            <th>Отчество</th>
                            <th>Email</th>
                            <th>Возраст</th>
                            <th>Пол</th>
                            <th>Адрес</th>
                            <th class="actions-td">Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="user in processedUsers" :key="user.id">
                            <td>{{ user.id }}</td>
                            <td>
                                <Link :href="route('admin.user.show', user.id)">{{ user.name }}</Link>
                            </td>
                            <td>{{ user.surname }}</td>
                            <td>{{ user.patronymic }}</td>
                            <td>{{ user.email }}</td>
                            <td>{{ user.age }}</td>
                            <td>{{ user.genderTitle }}</td>
                            <td>{{ user.address }}</td>
                            <td class="actions-td">
                                <div class="actions-group">
                                    <Link :href="route('admin.user.show', user.id)" class="btn-sm edit">Просмотр</Link>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
          </section>
        </div>
    </MainLayout>
</template>
