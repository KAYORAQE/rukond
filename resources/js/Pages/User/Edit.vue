<script setup>
// ✅ Импорт главного макета и актуальных функций
import MainLayout from '../../Layouts/MainLayout.vue';
import { useForm, Head, Link } from '@inertiajs/inertia-vue3'

const props = defineProps({
    user: Object, // Принимаем данные пользователя
});

// ✅ Инициализируем форму данными пользователя (props.user)
const form = useForm({
    // Обязательные поля
    name: props.user.name,
    email: props.user.email,
    surname: props.user.surname || '', // Используем || '' для избежания null
    patronymic: props.user.patronymic || '',
    age: props.user.age,
    address: props.user.address || '',
    gender: props.user.gender, // ✅ Теперь gender будет инициализирован (1 или 2)
    
    // Поля для пароля
    password: '',
    password_confirmation: '',
});

function submit() {
    // ❗ ИСПРАВЛЕНО: Используем метод PATCH, так как роут Laravel его поддерживает (Supported methods: GET, HEAD, PATCH, DELETE.)
    form.patch(route('admin.user.update', props.user.id));
}
</script>

<template>
    <Head :title="`Редактировать пользователя: ${props.user.name}`" />
    <MainLayout>
        <div class="p-4">
            <section class="content-header">
                <h1 class="admin-title">Редактировать пользователя: {{ props.user.name }}</h1>
            </section>

            <section class="content">
                <div class="container-fluid">
                    <div class="row">
                        <form @submit.prevent="submit" class="col-12">

                            <div class="form-group">
                                <label class="form-label">Имя</label>
                                <input v-model="form.name" type="text" class="form-control" :maxlength="120">
                            </div>

                            <div class="form-group">
                                <label class="form-label">Фамилия</label>
                                <input v-model="form.surname" type="text" class="form-control">
                            </div>

                            <div class="form-group">
                                <label class="form-label">Отчество</label>
                                <input v-model="form.patronymic" type="text" class="form-control">
                            </div>

                            <div class="form-group">
                                <label class="form-label">Email</label>
                                <input v-model="form.email" type="email" class="form-control">
                            </div>

                            <p class="mt-3">Для смены пароля введите новые значения (оставьте пустыми, если не меняете):</p>
                            <div class="form-group">
                                <label class="form-label">Новый пароль</label>
                                <input v-model="form.password" type="password" class="form-control">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Повторите новый пароль</label>
                                <input v-model="form.password_confirmation" type="password" class="form-control">
                            </div>

                            <hr>

                            <div class="form-group">
                                <label class="form-label">Возраст</label>
                                <input v-model="form.age" type="number" class="form-control">
                            </div>

                            <div class="form-group">
                                <label class="form-label">Адрес</label>
                                <input v-model="form.address" type="text" class="form-control">
                            </div>

                            <div class="form-group">
                                <label class="form-label">Пол</label>
                                <select v-model="form.gender" class="form-control">
                                    <option disabled value="">Выберите пол</option>
                                    <option value="1">Мужской</option>
                                    <option value="2">Женский</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <button type="submit" class="btn btn-primary" :disabled="form.processing">Сохранить</button>
                                <Link :href="route('admin.user.index')" class="btn btn-back ms-2">← Назад</Link>
                            </div>

                        </form>
                    </div>
                </div>
            </section>
        </div>
    </MainLayout>
</template>

<!-- removed unused scoped helpers -->
