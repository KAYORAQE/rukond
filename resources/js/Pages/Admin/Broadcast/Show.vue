<script setup>
import { Link, Head } from '@inertiajs/inertia-vue3';
import { Inertia } from '@inertiajs/inertia';
import MainLayout from '../../../Layouts/MainLayout.vue';
import { computed } from 'vue';

const props = defineProps({
  broadcast: {
    type: Object,
    required: true,
  }
});

const broadcast = props.broadcast;

const placeholder = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="%23f3f3f3"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23888" font-family="Inter, sans-serif" font-size="20">No image</text></svg>';

function normalizeImgPath(url) {
  if (!url) return null;
  const t = ('' + url).trim();
  if (!t) return null;
  if (t.startsWith('http://') || t.startsWith('https://') || t.startsWith('//') || t.startsWith('/')) return t;
  if (t.startsWith('storage/')) return '/' + t.replace(/^\/+/, '');
  if (t.startsWith('uploads/') || t.startsWith('images/') || t.startsWith('broadcasts/')) return '/storage/' + t.replace(/^\/+/, '');
  if (!t.includes('/')) return '/storage/images/' + t;
  return '/' + t.replace(/^\/+/, '');
}

const images = computed(() => {
  const out = [];
  const pushIf = (v) => { const n = normalizeImgPath(v); if (n) out.push(n); };
  pushIf(broadcast.image);
  if (broadcast.images && Array.isArray(broadcast.images)) {
    broadcast.images.forEach(i => { if (!i) return; if (typeof i === 'string') pushIf(i); else if (i.url) pushIf(i.url); });
  }
  if (out.length === 0) return [placeholder];
  return Array.from(new Set(out));
});

function nl2br(text) {
  if (!text && text !== 0) return '—';
  return ('' + text).replace(/\n/g, '<br/>');
}

function deleteBroadcast() {
  if (!confirm('Вы уверены, что хотите удалить эту рассылку?')) return;
  Inertia.post(route('admin.broadcast.delete', broadcast.id), { _method: 'delete' }, {
    onSuccess() { Inertia.visit(route('admin.broadcast.index')); }
  });
}

const titleCount = computed(() => (broadcast.title || '').length);
const textCount = computed(() => (broadcast.text || '').length);

</script>

<template>
  <Head :title="`Рассылка: ${broadcast.title || ''}`" />
  <MainLayout>
    <div class="p-4">
      <div class="content-header">
        <div class="container-fluid">
          <div class="row mb-2">
            <div class="col-sm-6">
              <h1 class="admin-title">Рассылка #{{ broadcast.id }}</h1>
            </div>
          </div>
        </div>
      </div>

      <div class="content broadcast-show">
        <div class="order-card">
          <div class="order-header">
            <div class="order-left">
              <div class="order-icon square yellow"><i class="fas fa-bullhorn"></i></div>
              <div>
                <h3 class="order-title">Рассылка #{{ broadcast.id }}</h3>
                <div class="order-sub">Детали рассылки</div>
              </div>
            </div>

            <div class="actions">
              <Link :href="route('admin.broadcast.index')" class="btn btn-back">← Назад к списку</Link>
              <button class="btn btn-delete ms-2" @click.prevent="deleteBroadcast">Удалить</button>
            </div>
          </div>


          <div class="order-row">
            <div class="order-left"><i class="fas fa-heading"></i> <span class="order-label">Заголовок</span></div>
            <div class="order-value">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
                <div style="flex:1">{{ broadcast.title || '—' }}</div>
                <div style="color:#6b7280; font-size:13px; margin-left:12px; white-space:nowrap;">{{ titleCount }} / 120</div>
              </div>
            </div>
          </div>

          <div class="order-row">
            <div class="order-left"><i class="far fa-file-alt"></i> <span class="order-label">Текст</span></div>
            <div class="order-value" style="white-space: pre-wrap; word-break: break-word; overflow-wrap: break-word;">{{ broadcast.text }}</div>
          </div>
          <!-- ID and text length removed per admin request -->

          <div class="order-row">
            <div class="order-left"><i class="far fa-image"></i> <span class="order-label">Изображение</span></div>
            <div class="order-value">
              <ul class="order-product-list">
                <li v-for="(src, idx) in images" :key="idx" class="order-product-item">
                  <img :src="src || placeholder" :alt="broadcast.title" class="order-product-img" />
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  </MainLayout>
</template>
