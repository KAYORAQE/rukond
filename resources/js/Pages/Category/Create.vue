<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { useForm, Head, Link } from '@inertiajs/inertia-vue3';
import { computed } from 'vue';

const LIMITS = { title: 120 };

const form = useForm({
    title: '',
});

const titleLength = computed(() => (form.title ? String(form.title).length : 0));

const submit = () => {
    form.post(route('admin.category.store'));
};
</script>

<template>
    <Head title="Добавить категорию" />
    <MainLayout>
        <div class="p-4">
            <section class="content-header">
                <h1 class="admin-title">Добавить категорию</h1>
            </section>

            <section class="content">
            <div class="container-fluid">
                <div class="row">
                    <form @submit.prevent="submit" class="col-12">
                        <div class="form-group">
                            <label class="form-label">Название</label>
                            <input type="text" v-model="form.title" class="form-control" :maxlength="LIMITS.title" placeholder="Название категории">
                            <div class="create-inline-1">
                                <small :style="{ color: titleLength > LIMITS.title ? '#c0392b' : '#666' }">{{ titleLength }} / {{ LIMITS.title }}</small>
                                <small v-if="titleLength > LIMITS.title" class="create-inline-2">Название слишком длинное</small>
                            </div>
                        </div>

                        <div class="form-group">
                            <button type="submit" class="btn btn-primary" :disabled="form.processing">Создать</button>
                            <Link :href="route('admin.category.index')" class="btn btn-back ms-2">← Назад к списку</Link>
                        </div>
                    </form>
                </div>
            </div>
        </section>
        </div>
    </MainLayout>
</template>
<style scoped>
/* Inline-style conversions */
.create-inline-1{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.create-inline-2{color:#c0392b; margin-left:8px;}
</style>
