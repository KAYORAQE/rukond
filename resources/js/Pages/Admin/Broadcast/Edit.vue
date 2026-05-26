<script setup>
import { onMounted } from 'vue';
import { Inertia } from '@inertiajs/inertia';

// При попытке открыть страницу редактирования перенаправляем на список
onMounted(() => {
  Inertia.visit(route('admin.broadcast.index'));
});
</script>

<template>
  <!-- Redirect performed on mount; пустой шаблон для безопасности -->
  <div></div>
</template>
