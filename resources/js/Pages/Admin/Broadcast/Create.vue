<script setup>
import MainLayout from '../../../Layouts/MainLayout.vue';
import { useForm, Head, Link } from '@inertiajs/inertia-vue3';
import { ref, computed, watch, onBeforeUnmount } from 'vue';

const LIMITS = { title: 120, text: 2000 };

const form = useForm({
  title: '',
  text: '',
  image: null,
});

const titleLength = computed(() => (form.title ? String(form.title).length : 0));
const textLength = computed(() => (form.text ? String(form.text).length : 0));

function onImageChange(e) {
  const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
  form.image = file;
}

const submit = () => {
    form.post(route('admin.broadcast.store'), { forceFormData: true, preserveScroll: true });
};

// preview handling (optional)
const previewImageUrl = ref(null);
watch(() => form.image, (file) => {
  if (previewImageUrl.value) try { URL.revokeObjectURL(previewImageUrl.value); } catch(e){}
  previewImageUrl.value = file instanceof File ? URL.createObjectURL(file) : null;
});
onBeforeUnmount(() => { if (previewImageUrl.value) try { URL.revokeObjectURL(previewImageUrl.value); } catch(e){} });
</script>

<template>
  <Head title="Добавить рассылку" />
  <MainLayout>
    <div class="p-4">
      <section class="content-header">
        <h1 class="admin-title">Добавить рассылку</h1>
      </section>

      <section class="content">
      <div class="container-fluid">
        <div class="row">
          <form @submit.prevent="submit" enctype="multipart/form-data" class="col-12">
            <div class="form-group">
              <label class="form-label">Заголовок</label>
              <input v-model="form.title" type="text" class="form-control" :maxlength="LIMITS.title" placeholder="Заголовок рассылки">
              <div class="create-inline-1">
                <small :style="{ color: titleLength > LIMITS.title ? '#c0392b' : '#666' }">{{ titleLength }} / {{ LIMITS.title }}</small>
                <small v-if="titleLength > LIMITS.title" class="create-inline-2">Название слишком длинное</small>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Текст</label>
              <textarea v-model="form.text" class="form-control" rows="8" :maxlength="LIMITS.text" placeholder="Текст рассылки"></textarea>
              <div class="create-inline-3">
                <small :style="{ color: textLength > LIMITS.text ? '#c0392b' : '#666' }">{{ textLength }} / {{ LIMITS.text }}</small>
                <small v-if="textLength > LIMITS.text" class="create-inline-4">Текст слишком длинный</small>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Изображение (необязательно)</label>
              <div class="input-group" style="cursor:pointer;">
                <div class="custom-file">
                  <input type="file" @change="onImageChange($event)" class="custom-file-input" id="broadcastImage" name="image" accept="image/*">
                  <label class="custom-file-label" for="broadcastImage">Выберите файл</label>
                </div>
                <div class="input-group-append">
                  <span class="input-group-text p-2">
                    <span v-if="!previewImageUrl" class="status-icon status-none" title="Не выбрано">
                      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#ef4444"></circle><path d="M8 12h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
                    </span>
                    <span v-else class="status-icon status-selected" title="Выбрано">
                      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#10b981"></circle><path d="M7.5 12.5l2.5 2.5L16.5 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div class="form-group uploaded-photos">
              <label class="form-label">Загруженное изображение</label>
              <div class="uploaded-photos__list">
                <template v-if="previewImageUrl">
                  <div class="uploaded-photo">
                    <img :src="previewImageUrl" alt="Превью">
                    <div class="uploaded-photo__meta">Превью</div>
                  </div>
                </template>
                <div v-if="!previewImageUrl" class="text-muted">Нет загруженного изображения</div>
              </div>
            </div>

            <div class="form-group">
              <button type="submit" class="btn btn-primary" :disabled="form.processing">Создать рассылку</button>
              <Link :href="route('admin.broadcast.index')" class="btn btn-back ms-2">← Назад</Link>
            </div>
          </form>
        </div>
      </div>
      </section>
    </div>
  </MainLayout>
</template>
