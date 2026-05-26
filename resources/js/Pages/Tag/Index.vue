<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { Head, Link } from '@inertiajs/inertia-vue3';

const props = defineProps({
    tags: Array,
});
</script>

<template>
    <Head title="Теги" />
    <MainLayout>
        <div class="p-4">
          <section class="content-header">
            <h1 class="admin-title">Теги</h1>
          </section>

          <section class="content">
            <div class="content-top d-flex align-items-center justify-content-between">
                <div class="section-left">
                    <div class="section-icon green"><i class="fas fa-tags"></i></div>
                    <div>
                        <h3 class="section-title">Теги</h3>
                        <div class="section-sub">Управление тегами продуктов</div>
                    </div>
                </div>
                <div class="section-actions">
                    <Link :href="route('admin.tag.create')" class="btn--add">+ Добавить тег</Link>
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
                        <tr v-for="tag in tags" :key="tag.id">
                            <td>{{ tag.id }}</td>
                            <td>
                                <Link :href="route('admin.tag.show', tag.id)">{{ tag.title }}</Link>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
          </section>
        </div>
    </MainLayout>
</template>