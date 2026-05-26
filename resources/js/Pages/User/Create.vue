<script setup>
// ✅ Актуальный импорт useForm и Head
import { useForm, Head } from '@inertiajs/inertia-vue3'
import { Inertia } from '@inertiajs/inertia';
import { onMounted } from 'vue';
// ✅ Импорт главного макета
import MainLayout from '../../Layouts/MainLayout.vue';

const form = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    surname: '',
    patronymic: '',
    age: '',
    address: '',
    gender: ''
})

function submit() {
    // ✅ Использование именованного маршрута 'admin.user.store'
    form.post(route('admin.user.store'))
}

// Перенаправляем всех, кто пытается открыть страницу создания пользователя
onMounted(() => {
    Inertia.visit(route('admin.user.index'));
});
</script>

<template>
    <!-- Устанавливаем заголовок страницы -->
    <Head title="Добавить пользователя" />
    
    <!-- ✅ Обертываем всё в MainLayout для отображения сайдбара -->
    <MainLayout>
        <div class="p-4">
            <div class="content-header">
            <div class="container-fluid">
                <div class="row mb-2">
                    <div class="col-sm-6">
                        <h1 class="admin-title">Добавить пользователя</h1>
                    </div>
                    <div class="col-sm-6">
                        <ol class="breadcrumb float-sm-right">
                            <li class="breadcrumb-item"><Link :href="route('main.index')">Главная</Link></li>
                            <li class="breadcrumb-item"><Link :href="route('admin.user.index')">Пользователи</Link></li>
                            <li class="breadcrumb-item active">Добавить</li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>

        <section class="content">
            <div class="container-fluid">
                <div class="row">
                    <div class="col-md-6">
                        <div class="content">
                            <div class="content-top d-flex align-items-center justify-content-between">
                                <div class="section-left">
                                    <div class="section-icon blue"><i class="fas fa-user-plus"></i></div>
                                    <div>
                                        <h3 class="section-title">Данные пользователя</h3>
                                        <div class="section-sub">Создание новой учетной записи</div>
                                    </div>
                                </div>
                                <div class="section-actions"></div>
                            </div>
                            
                            <!-- Форма -->
                            <form @submit.prevent="submit">
                                <div class="content-body">
                                    <div class="form-group">
                                        <input v-model="form.name" type="text" class="form-control" placeholder="Имя" />
                                        <!-- TODO: Добавить отображение ошибок валидации form.errors.name -->
                                    </div>
                                    <div class="form-group">
                                        <input v-model="form.surname" type="text" class="form-control" placeholder="Фамилия" />
                                    </div>
                                    <div class="form-group">
                                        <input v-model="form.patronymic" type="text" class="form-control" placeholder="Отчество" />
                                    </div>
                                    <div class="form-group">
                                        <input v-model="form.email" type="email" class="form-control" placeholder="Email" />
                                    </div>
                                    <div class="form-group">
                                        <input v-model="form.password" type="password" class="form-control" placeholder="Пароль" />
                                    </div>
                                    <div class="form-group">
                                        <input v-model="form.password_confirmation" type="password" class="form-control" placeholder="Повторите пароль" />
                                    </div>
                                    
                                    <div class="form-group">
                                        <input v-model="form.age" type="number" class="form-control" placeholder="Возраст" />
                                    </div>
                                    <div class="form-group">
                                        <input v-model="form.address" type="text" class="form-control" placeholder="Адрес" />
                                    </div>
                                    <div class="form-group">
                                        <select v-model="form.gender" class="custom-select form-control">
                                            <option disabled value="">Пол</option>
                                            <option value="1">Мужской</option>
                                            <option value="2">Женский</option>
                                        </select>
                                    </div>
                                </div>
                                <!-- Футер -->
                                <div class="content-footer">
                                    <button class="btn btn-primary" type="submit" :disabled="form.processing">
                                        Добавить
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </div>
    </MainLayout>
</template>
