<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { useForm, Head, Link } from '@inertiajs/inertia-vue3';
import { ref, computed } from 'vue';

const props = defineProps({ category: Object });

const LIMITS = { title: 120 };

const form = useForm({ title: props.category.title });

const titleLength = computed(() => (form.title ? String(form.title).length : 0));

const submit = () => {
    form.patch(route('admin.category.update', props.category.id), { preserveScroll: true, preserveState: true });
};
</script>

<template>
    <Head :title="`Редактировать категорию: ${category.title}`" />
    <MainLayout>
        <div class="p-4">
            <section class="content-header">
                <h1 class="admin-title">Редактировать категорию: {{ category.title }}</h1>
            </section>

            <section class="content">
                <div class="container-fluid">
                    <div class="row">
                        <form @submit.prevent="submit" class="col-12">
                            <div class="form-group">
                                <label class="form-label">Название</label>
                                <input type="text" v-model="form.title" class="form-control" :maxlength="LIMITS.title">
                                <div class="edit-inline-1">
                                    <small :style="{ color: titleLength > LIMITS.title ? '#c0392b' : '#666' }">{{ titleLength }} / {{ LIMITS.title }}</small>
                                    <small v-if="titleLength > LIMITS.title" class="edit-inline-2">Название слишком длинное</small>
                                </div>
                            </div>

                            <div class="form-group">
                                <button type="submit" class="btn btn-primary" :disabled="form.processing">Сохранить</button>
                                <Link :href="route('admin.category.index')" class="btn btn-back ms-2">← Назад</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    </MainLayout>
</template>

<style scoped>
/* Inline-style conversions copied from Product Edit to keep identical visuals */
.edit-inline-1{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.edit-inline-2{color:#c0392b; margin-left:8px;}
.edit-inline-3{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.edit-inline-4{color:#c0392b; margin-left:8px;}
.edit-inline-5{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.edit-inline-6{color:#c0392b; margin-left:8px;}
.edit-inline-7{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.edit-inline-8{color:#c0392b; margin-left:8px;}
.edit-inline-9{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.edit-inline-10{color:#c0392b; margin-left:8px;}
.edit-inline-11{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.edit-inline-12{color:#c0392b; margin-left:8px;}
.edit-inline-13{position:relative; display:inline-block;}
.edit-inline-14{max-width:200px; border-radius:8px;}
.edit-inline-15{position:absolute; top:5px; right:5px;}
.edit-inline-16{display:flex; gap:16px; flex-wrap:wrap;}
.edit-inline-17{position:relative; display:inline-block;}
.edit-inline-18{width:200px; border-radius:8px;}
.edit-inline-19{position:absolute; top:5px; right:5px;}
.edit-inline-20{width:200px;}
.edit-inline-21{width: 100%;}
.edit-inline-22{width: 100%;}
.edit-inline-23{position:relative;}
.edit-inline-24{position:absolute; right:10px; top:10px; background:transparent; border:0; font-size:20px; line-height:1;}
</style>
