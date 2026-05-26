<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { Head } from '@inertiajs/inertia-vue3';
import { onMounted, ref, computed } from 'vue';
import { usePage } from '@inertiajs/inertia-vue3';
import { Inertia } from '@inertiajs/inertia';
import { listPages, getBreadcrumbImage, setBreadcrumbImage } from '../../breadcrumbs';

const page = usePage();
const initialProps = (page && page.props && page.props.value) ? page.props.value : {};

const banners = ref(initialProps.banners || []);
const homeCategories = ref(initialProps.homeCategories || []);
const testimonials = ref(initialProps.testimonials || []);

// Protected categories: first N categories must always exist and cannot be deleted or newly added.
const PROTECTED_COUNT = 3;
const protectedCategoryIds = computed(() => new Set((homeCategories.value || []).slice(0, PROTECTED_COUNT).map(c => c.id)));

function isProtectedCategory(id) { return protectedCategoryIds.value.has(id); }

// Breadcrumb pages and modal state
        const breadcrumbPages = ref(listPages());
        const breadcrumbLabelsRu = {
          'About': 'О нас',
          'Auth/Login': 'Вход',
          'Auth/Register': 'Регистрация',
          'Main/Products': 'Продукты',
          'Main/Faq': 'Часто задаваемые вопросы',
          'Policy/PersonalDataPolicy': 'Политика обработки персональных данных',
          'Policy/PrivacyPolicy': 'Политика конфиденциальности',
          'Profile/Index': 'Настройки профиля',
          'Wishlist/Index': 'Избранное',
            'Cart/Empty': 'Корзина',
        };
        // apply russian labels
        breadcrumbPages.value = breadcrumbPages.value.map(p => ({ key: p.key, label: breadcrumbLabelsRu[p.key] || p.label || p.key }));
const showBreadcrumbModal = ref(false);
const selectedBreadcrumb = ref(null);
const breadcrumbPreview = ref('');
const breadcrumbFile = ref(null);

const newBanner = ref({ title: '', subtitle: '', description: '', image: '', link: '', button_text: '' });
const newCategory = ref({ title: '', subtitle: '', description: '', image: '', link: '' });
const newTestimonial = ref({ author: '', city: '', text: '', avatar: '' });

const showBannerModal = ref(false);
const showCategoryModal = ref(false);
const showTestimonialModal = ref(false);

function openBannerModal(b = {}) { editBanner(b); showBannerModal.value = true; }
function openCategoryModal(c = {}) { editCategory(c); showCategoryModal.value = true; }
function openTestimonialModal(t = {}) { editTestimonial(t); showTestimonialModal.value = true; }

function apiUrl(path) {
  return `/admin/main${path}`;
}

function getCsrfToken() {
  const m = document.querySelector('meta[name="csrf-token"]');
  return m ? m.getAttribute('content') : null;
}

async function fetchJson(path, options = {}) {
  options = Object.assign({}, options);
  // Ensure cookies (session / XSRF cookie) are always sent — use include
  // to be resilient across setups (works for same-origin and if host differs).
  options.credentials = options.credentials || 'include';
  options.headers = options.headers || {};
  // Ask server to return JSON errors where possible
  options.headers['Accept'] = options.headers['Accept'] || 'application/json';
  // If body is not FormData, default to JSON
  if (!(options.body instanceof FormData) && !options.headers['Content-Type']) {
    options.headers['Content-Type'] = 'application/json';
  }
  // Request marker for Laravel to treat as AJAX
  options.headers['X-Requested-With'] = options.headers['X-Requested-With'] || 'XMLHttpRequest';
  const csrf = getCsrfToken();
  if (csrf) options.headers['X-CSRF-TOKEN'] = options.headers['X-CSRF-TOKEN'] || csrf;

  const res = await fetch(apiUrl(path), options);
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch (e) { data = text; }
  return { res, data };
}

async function uploadFile(file) {
  const fd = new FormData();
  fd.append('file', file);
  const { res, data } = await fetchJson('/api/upload', { method: 'POST', body: fd });
  if (!res.ok) {
    console.error('Upload failed', data);
    throw new Error('Upload failed');
  }
  return data.url;
}

async function fetchAll() {
  try {
    const { res, data } = await fetchJson('/api', { method: 'GET' });
    if (!res.ok) {
      console.error('Fetch all failed', data);
      return;
    }
    banners.value = data.banners || [];
    homeCategories.value = data.homeCategories || [];
    testimonials.value = data.testimonials || [];
  } catch (e) {
    console.error('Error fetching admin data', e);
  }
}

onMounted(() => fetchAll());

async function saveBanner() {
  if (newBanner.value && newBanner.value.id) {
    // routes expect POST for update (see routes/web.php)
    var result = await fetchJson(`/api/banners/${newBanner.value.id}`, { method: 'POST', body: JSON.stringify(newBanner.value) });
  } else {
    var result = await fetchJson('/api/banners', { method: 'POST', body: JSON.stringify(newBanner.value) });
  }
  const res = result.res; const data = result.data;
  if (!res.ok) {
    console.error('Save banner failed', data);
    throw new Error('Save banner failed');
  }
  await fetchAll();
  newBanner.value = { title: '', subtitle: '', description: '', image: '', link: '', button_text: '' };
}

async function onSaveBanner() {
  try {
    await saveBanner();
  } catch (e) {
    console.error('Ошибка при сохранении баннера', e);
    alert('Ошибка при сохранении баннера');
  } finally {
    showBannerModal.value = false;
  }
}

async function deleteBanner(id) {
  try {
    const { res, data } = await fetchJson(`/api/banners/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      console.error('Delete banner failed', data);
      alert('Ошибка при удалении баннера');
      return;
    }
    await fetchAll();
  } catch (e) {
    console.error('Error deleting banner', e);
    alert('Ошибка при удалении баннера');
  }
}

async function saveCategory() {
  if (newCategory.value && newCategory.value.id) {
    // routes expect POST for update
    var result = await fetchJson(`/api/categories/${newCategory.value.id}`, { method: 'POST', body: JSON.stringify(newCategory.value) });
  } else {
    var result = await fetchJson('/api/categories', { method: 'POST', body: JSON.stringify(newCategory.value) });
  }
  const res = result.res; const data = result.data;
  if (!res.ok) {
    console.error('Save category failed', data);
    throw new Error('Save category failed');
  }
  await fetchAll();
  newCategory.value = { title: '', subtitle: '', description: '', image: '', link: '' };
}

async function onSaveCategory() {
  try {
    await saveCategory();
  } catch (e) {
    console.error('Ошибка при сохранении категории', e);
    alert('Ошибка при сохранении категории');
  } finally {
    showCategoryModal.value = false;
  }
}

async function deleteCategory(id) {
  if (isProtectedCategory(id)) {
    alert('Эту категорию нельзя удалить — она системная.');
    return;
  }
  try {
    const { res, data } = await fetchJson(`/api/categories/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      console.error('Delete category failed', data);
      alert('Ошибка при удалении категории');
      return;
    }
    await fetchAll();
  } catch (e) {
    console.error('Error deleting category', e);
    alert('Ошибка при удалении категории');
  }
}

async function saveTestimonial() {
  if (newTestimonial.value && newTestimonial.value.id) {
    // routes expect POST for update
    var result = await fetchJson(`/api/testimonials/${newTestimonial.value.id}`, { method: 'POST', body: JSON.stringify(newTestimonial.value) });
  } else {
    var result = await fetchJson('/api/testimonials', { method: 'POST', body: JSON.stringify(newTestimonial.value) });
  }
  const res = result.res; const data = result.data;
  if (!res.ok) {
    console.error('Save testimonial failed', data);
    throw new Error('Save testimonial failed');
  }
  await fetchAll();
  newTestimonial.value = { author: '', city: '', text: '', avatar: '' };
}

async function onSaveTestimonial() {
  try {
    await saveTestimonial();
  } catch (e) {
    console.error('Ошибка при сохранении отзыва', e);
    alert('Ошибка при сохранении отзыва');
  } finally {
    showTestimonialModal.value = false;
  }
}

async function deleteTestimonial(id) {
  try {
    const { res, data } = await fetchJson(`/api/testimonials/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      console.error('Delete testimonial failed', data);
      alert('Ошибка при удалении отзыва');
      return;
    }
    await fetchAll();
  } catch (e) {
    console.error('Error deleting testimonial', e);
    alert('Ошибка при удалении отзыва');
  }
}

function editBanner(b) { newBanner.value = Object.assign({ title: '', subtitle: '', description: '', image: '', link: '', button_text: '' }, b || {}); }
function editCategory(c) { newCategory.value = Object.assign({ title: '', subtitle: '', description: '', image: '', link: '' }, c || {}); }
function editTestimonial(t) { newTestimonial.value = Object.assign({ author: '', city: '', text: '', avatar: '' }, t || {}); }

async function onBannerFile(e) {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const url = await uploadFile(f);
    newBanner.value.image = url;
  } catch (e) {
    console.error('Ошибка загрузки изображения для баннера', e);
    alert('Ошибка загрузки изображения');
  }
}

async function onCategoryFile(e) {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const url = await uploadFile(f);
    newCategory.value.image = url;
  } catch (e) {
    console.error('Ошибка загрузки изображения для категории', e);
    alert('Ошибка загрузки изображения');
  }
}

async function onTestimonialFile(e) {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const url = await uploadFile(f);
    newTestimonial.value.avatar = url;
  } catch (e) {
    console.error('Ошибка загрузки аватара для отзыва', e);
    alert('Ошибка загрузки изображения');
  }
}

function openBreadcrumbModal(p) {
  selectedBreadcrumb.value = p || null;
  breadcrumbFile.value = null;
  breadcrumbPreview.value = selectedBreadcrumb.value ? getBreadcrumbImage(selectedBreadcrumb.value.key) : '';
  showBreadcrumbModal.value = true;
}

async function onBreadcrumbFile(e) {
  const f = e.target.files[0];
  if (!f) return;
  breadcrumbFile.value = f;
  // show local preview
  try {
    const reader = new FileReader();
    reader.onload = (ev) => { breadcrumbPreview.value = ev.target.result; };
    reader.readAsDataURL(f);
  } catch (e) { console.error('Preview failed', e); }
}

async function onSaveBreadcrumb() {
  if (!selectedBreadcrumb.value) return;
  try {
    let url = breadcrumbPreview.value;
    if (breadcrumbFile.value) {
      // upload and get URL
      url = await uploadFile(breadcrumbFile.value);
    }
    // persist globally via admin API so change is visible to all users
    const payload = { key: selectedBreadcrumb.value.key, url };
    const { res, data } = await fetchJson('/api/breadcrumbs', { method: 'POST', body: JSON.stringify(payload) });
    if (!res.ok) {
      console.error('Saving breadcrumb to server failed', data);
      alert('Ошибка при сохранении изображения на сервере');
    } else {
      try {
        // Also update client local store immediately so pages show new image without reload
        try { setBreadcrumbImage(payload.key, url); } catch(e) { console.warn('setBreadcrumbImage failed', e); }
      } catch(e) {}
      try {
        // Refresh Inertia shared props so all pages receive updated breadcrumbs
        Inertia.reload({ only: ['breadcrumbs'] });
      } catch (e) { console.warn('Inertia.reload failed', e); }
    }
    // close modal
    showBreadcrumbModal.value = false;
    selectedBreadcrumb.value = null;
    breadcrumbFile.value = null;
  } catch (e) {
    console.error('Ошибка при сохранении изображения breadcrumb', e);
    alert('Ошибка при сохранении изображения');
  }
}
</script>

<template>
  <MainLayout>
    <Head title="Управление контентом главной" />
    <div class="p-4">
      <div class="content-header">
        <h1 class="admin-title">Главная</h1>
      </div>

      <!-- Banner block (converted from card) -->
      <section class="content">
        <div class="content-top d-flex align-items-center justify-content-between">
          <div class="section-left">
            <div class="section-icon yellow"><i class="fas fa-image"></i></div>
            <div>
              <h3 class="section-title">Баннер</h3>
              <div class="section-sub">Управление баннерами на главной странице</div>
            </div>
          </div>
          <div class="section-actions"><button class="btn--add" @click="openBannerModal()">+ Добавить баннер</button></div>
        </div>

        <table class="table table-bordered mb-0">
          <thead>
            <tr>
              <th class="main-inline-1">ID</th>
              <th>Наименование</th>
              <th class="main-inline-2 actions-td"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in banners" :key="b.id">
              <td>{{ b.id }}</td>
              <td><a href="#" @click.prevent="openBannerModal(b)">{{ b.title }}</a></td>
              <td class="main-inline-2 actions-td"><div class="actions-group"><button class="btn-sm delete" @click="deleteBanner(b.id)">Удалить</button></div></td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Categories block (converted from card) -->
      <section class="content">
        <div class="content-top d-flex align-items-center justify-content-between">
          <div class="section-left">
            <div class="section-icon blue"><i class="fas fa-th-large"></i></div>
            <div>
              <h3 class="section-title">Категории</h3>
              <div class="section-sub">Управление категориями товаров</div>
            </div>
          </div>
          <div class="section-actions">
            <!-- Редактирование категорий происходит через кнопку в каждой строке -->
          </div>
        </div>

        <table class="table table-bordered mb-0">
          <thead>
            <tr>
              <th class="main-inline-3">ID</th>
              <th>Наименование</th>
              <th class="main-inline-4 actions-td"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in homeCategories" :key="c.id">
              <td>{{ c.id }}</td>
              <td><a href="#" @click.prevent="openCategoryModal(c)">{{ c.title }}</a></td>
              <td class="main-inline-4 actions-td">
                <div class="actions-group">
                  <button class="btn-sm" @click.prevent="openCategoryModal(c)">Изменить</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Testimonials block (converted from card) -->
      <section class="content">
        <div class="content-top d-flex align-items-center justify-content-between">
          <div class="section-left">
            <div class="section-icon green"><i class="fas fa-star"></i></div>
            <div>
              <h3 class="section-title">Отзывы</h3>
              <div class="section-sub">Управление отзывами клиентов</div>
            </div>
          </div>
          <div class="section-actions"><button class="btn--add" @click="openTestimonialModal()">+ Добавить отзыв</button></div>
        </div>

        <table class="table table-bordered mb-0">
          <thead>
            <tr>
              <th class="main-inline-5">ID</th>
              <th>Наименование</th>
              <th class="main-inline-6 actions-td"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in testimonials" :key="t.id">
              <td>{{ t.id }}</td>
              <td><a href="#" @click.prevent="openTestimonialModal(t)">{{ t.author }}</a></td>
              <td class="main-inline-6 actions-td"><div class="actions-group"><button class="btn-sm delete" @click="deleteTestimonial(t.id)">Удалить</button></div></td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Breadcrumbs block (converted from card) -->
      <section class="content">
        <div class="content-top d-flex align-items-center justify-content-between">
          <div class="section-left">
            <div class="section-icon blue"><i class="fas fa-images"></i></div>
            <div>
              <h3 class="section-title">Изображения баннеров страниц</h3>
              <div class="section-sub">Размер 988×400</div>
            </div>
          </div>
          <div class="section-actions"></div>
        </div>

        <table class="table table-bordered mb-0">
          <thead>
            <tr>
              <th class="main-inline-7">Key</th>
              <th>Страница</th>
              <th class="main-inline-8">Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in breadcrumbPages" :key="p.key">
              <td>{{ p.key }}</td>
              <td>{{ p.label }}</td>
              <td><button class="btn btn-sm btn-secondary" @click.prevent="openBreadcrumbModal(p)">Изменить</button></td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Modals (simple) -->
      <div v-if="showBannerModal" class="admin-modal-backdrop" @click.self="showBannerModal = false">
        <div class="admin-modal" role="dialog" aria-modal="true">
          <div class="admin-modal__header">
            <div class="section-left">
              <div class="section-icon yellow"><i class="fas fa-image"></i></div>
              <div>
                <h3 class="admin-modal__title">Баннер</h3>
                <div class="admin-modal__sub">Создание нового баннера</div>
              </div>
            </div>
            <button class="admin-modal__close" @click="showBannerModal = false">×</button>
          </div>
          <div class="admin-modal__body">
            <div class="form-group"><label>Заголовок</label><input class="form-control" v-model="newBanner.title" /></div>
            <div class="form-group"><label>Подзаголовок</label><input class="form-control" v-model="newBanner.subtitle" /></div>
            <div class="form-group"><label>Описание</label><textarea class="form-control" v-model="newBanner.description"></textarea></div>
            <div class="form-group"><label>Текст кнопки</label><input class="form-control" v-model="newBanner.button_text" placeholder="Купить" /></div>
            <div class="form-group"><label>Ссылка кнопки (href)</label><input class="form-control" v-model="newBanner.link" placeholder="/home" /></div>
            <div class="form-group admin-modal__file"><label>Изображение</label><input type="file" @change="onBannerFile" /></div>
          </div>
          <div class="admin-modal__footer">
            <button class="admin-modal__btn secondary" @click="showBannerModal=false">Отмена</button>
            <button class="admin-modal__btn primary" @click="onSaveBanner">Сохранить</button>
          </div>
        </div>
      </div>

      <div v-if="showCategoryModal" class="admin-modal-backdrop" @click.self="showCategoryModal = false">
        <div class="admin-modal" role="dialog" aria-modal="true">
          <div class="admin-modal__header">
            <div class="section-left">
              <div class="section-icon blue"><i class="fas fa-th-large"></i></div>
              <div>
                <h3 class="admin-modal__title">Категория</h3>
                <div class="admin-modal__sub">Создание новой категории</div>
              </div>
            </div>
            <button class="admin-modal__close" @click="showCategoryModal = false">×</button>
          </div>
          <div class="admin-modal__body">
            <div class="form-group"><label>Заголовок</label><input class="form-control" v-model="newCategory.title" /></div>
            <div class="form-group"><label>Подзаголовок</label><input class="form-control" v-model="newCategory.subtitle" /></div>
            <div class="form-group"><label>Описание</label><textarea class="form-control" v-model="newCategory.description"></textarea></div>
            <div class="form-group"><label>Ссылка (href)</label><input class="form-control" v-model="newCategory.link" placeholder="/home" /></div>
            <div class="form-group admin-modal__file"><label>Изображение</label><input type="file" @change="onCategoryFile" /></div>
          </div>
          <div class="admin-modal__footer">
            <button class="admin-modal__btn secondary" @click="showCategoryModal=false">Отмена</button>
            <button class="admin-modal__btn primary" @click="onSaveCategory">Сохранить</button>
          </div>
        </div>
      </div>

      <div v-if="showTestimonialModal" class="admin-modal-backdrop" @click.self="showTestimonialModal = false">
        <div class="admin-modal" role="dialog" aria-modal="true">
          <div class="admin-modal__header">
            <div class="section-left">
              <div class="section-icon green"><i class="fas fa-star"></i></div>
              <div>
                <h3 class="admin-modal__title">Отзыв</h3>
                <div class="admin-modal__sub">Добавление отзывa клиента</div>
              </div>
            </div>
            <button class="admin-modal__close" @click="showTestimonialModal = false">×</button>
          </div>
          <div class="admin-modal__body">
            <div class="form-group"><label>Автор</label><input class="form-control" v-model="newTestimonial.author" /></div>
            <div class="form-group"><label>Город</label><input class="form-control" v-model="newTestimonial.city" /></div>
            <div class="form-group"><label>Текст</label><textarea class="form-control" v-model="newTestimonial.text"></textarea></div>
            <div class="form-group admin-modal__file"><label>Аватар</label><input type="file" @change="onTestimonialFile" /></div>
          </div>
          <div class="admin-modal__footer">
            <button class="admin-modal__btn secondary" @click="showTestimonialModal=false">Отмена</button>
            <button class="admin-modal__btn primary" @click="onSaveTestimonial">Сохранить</button>
          </div>
        </div>
      </div>

        <div v-if="showBreadcrumbModal" class="admin-modal-backdrop" @click.self="showBreadcrumbModal = false">
          <div class="admin-modal" role="dialog" aria-modal="true">
            <div class="admin-modal__header">
              <div class="section-left">
                <div class="section-icon blue"><i class="fas fa-images"></i></div>
                <div>
                  <h3 class="admin-modal__title">Изображение страницы</h3>
                  <div class="admin-modal__sub">Размер 988×400</div>
                </div>
              </div>
              <button class="admin-modal__close" @click="showBreadcrumbModal = false">×</button>
            </div>
            <div class="admin-modal__body">
              <div class="form-group"><label>Страница</label>
                <div v-if="selectedBreadcrumb">{{ selectedBreadcrumb.label || selectedBreadcrumb.key }}</div>
                <div v-else>Выберите страницу в таблице</div>
              </div>
              <div class="form-group admin-modal__file"><label>Изображение</label><input type="file" @change="onBreadcrumbFile" /></div>
              <div v-if="breadcrumbPreview" class="main-inline-13"><img :src="breadcrumbPreview" class="thumb-preview" alt="preview"/></div>
            </div>
            <div class="admin-modal__footer">
              <button class="admin-modal__btn secondary" @click="showBreadcrumbModal=false">Отмена</button>
              <button class="admin-modal__btn primary" @click="onSaveBreadcrumb">Сохранить</button>
            </div>
          </div>
        </div>

    </div>
  </MainLayout>
  </template>

<style scoped>

</style>


<style scoped>
/* Inline-style conversions */
.main-inline-1{width:80px}
.main-inline-2{width:120px}
.main-inline-3{width:80px}
.main-inline-4{width:120px}
.main-inline-5{width:80px}
.main-inline-6{width:120px}
.main-inline-7{width:80px}
.main-inline-8{width:140px}
.main-inline-9{max-width:720px;}
.main-inline-10{max-width:720px;}
.main-inline-11{max-width:720px;}
.main-inline-12{max-width:720px;}
.main-inline-13{margin-top:8px;}
.main-inline-14{margin-top:12px;}
</style>
