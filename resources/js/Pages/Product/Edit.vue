<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { useForm, Head } from '@inertiajs/inertia-vue3';
import { ref, computed, watch, reactive, onBeforeUnmount } from 'vue';

const props = defineProps({
    product: Object,
    categories: Array,
    tags: Array,
});

// SVG placeholder
const placeholder = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="%23f3f3f3"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23888" font-family="Inter, sans-serif" font-size="20">No image</text></svg>';

const initialTags = props.product.tags?.map(tag => tag.id) ?? [];

const form = useForm({
    title: props.product.title,
    description: props.product.description,
    content: props.product.content,
    price: props.product.price,
    old_price: props.product.old_price ?? '',
    count: props.product.count,
    preview_image: null,
    product_images: Array(3).fill(null),
    existing_images: props.product.product_images ?? [],
    deleted_images: [],
    existing_preview: props.product.image_url || props.product.preview_image_url || null,
    category_id: props.product.category_id,
    tags: initialTags,
});

const previewDeleted = ref(false);

// Удаление главного изображения
const removePreviewImage = () => {
    form.existing_preview = null;
    previewDeleted.value = true;
};

// Удаление дополнительного изображения
const LIMITS = {
    title: 120,
    description: 500,
    content: 2000,
    price: 12,
    old_price: 12,
    count: 8,
};

const FIELD_LABELS = {
    title: 'Название',
    description: 'Описание',
    content: 'Контент',
    price: 'Цена',
    old_price: 'Старая цена',
    count: 'Количество',
};

const MAX_FILE_SIZE = 5120 * 1024; // 5MB

// Preview URLs and file status tracking (match Create.vue behavior)
const previewImageUrl = ref(null);
const productImageUrls = ref([]);
const fileStatus = reactive({ preview: 'none', images: { 0: 'none', 1: 'none', 2: 'none' } });

// Trigger file input when clicking the group container
function handleGroupClick(e, selector) {
    try {
        // If clicked element is an input, button, svg, or inside one of them — don't re-trigger
        const el = e.target;
        if (!el) return;
        if (el.closest && (el.closest('input') || el.closest('button') || el.closest('svg') || el.closest('label'))) return;
        const input = document.querySelector(selector);
        if (input) input.click();
    } catch (err) {
        // ignore
    }
}

function onPreviewChange(e) {
    const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    form.preview_image = file;
    fileStatus.preview = file ? 'selected' : 'none';
}

function onProductImageChange(e, idx) {
    const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    // assign into fixed slots
    form.product_images[idx] = file;
    fileStatus.images[idx] = file ? 'selected' : 'none';
}

function isImageFile(file) {
    if (!file) return false;
    if (file.type) return file.type.startsWith('image/');
    return /\.(jpe?g|png|gif|webp)$/i.test(file.name);
}

// Preview URL handling and syncing statuses
watch(() => form.preview_image, (file) => {
    if (previewImageUrl.value) {
        try { URL.revokeObjectURL(previewImageUrl.value); } catch(e){}
        previewImageUrl.value = null;
    }
    if (file instanceof File) previewImageUrl.value = URL.createObjectURL(file);
    fileStatus.preview = file instanceof File ? (fileStatus.preview === 'uploading' ? 'uploading' : 'selected') : 'none';
});

watch(() => form.product_images, (arr) => {
    productImageUrls.value.forEach(u => { try { URL.revokeObjectURL(u); } catch(e){} });
    productImageUrls.value = [];
    if (Array.isArray(arr)) {
        arr.forEach((f, i) => {
            if (f instanceof File) {
                productImageUrls.value.push(URL.createObjectURL(f));
                fileStatus.images[i] = fileStatus.images[i] === 'uploading' ? 'uploading' : 'selected';
            } else {
                fileStatus.images[i] = 'none';
            }
        });
    }
}, { deep: true });

onBeforeUnmount(() => {
    if (previewImageUrl.value) try { URL.revokeObjectURL(previewImageUrl.value); } catch(e){}
    productImageUrls.value.forEach(u => { try { URL.revokeObjectURL(u); } catch(e){} });
});

const clientErrors = ref({});
const titleLength = computed(() => (form.title ? String(form.title).length : 0));
const descriptionLength = computed(() => (form.description ? String(form.description).length : 0));
const contentLength = computed(() => (form.content ? String(form.content).length : 0));
const priceLength = computed(() => (form.price ? String(form.price).length : 0));
const oldPriceLength = computed(() => (form.old_price ? String(form.old_price).length : 0));
const countLength = computed(() => (form.count ? String(form.count).length : 0));
const showErrors = ref(false);
const clientErrorCount = computed(() => Object.keys(clientErrors.value).length);
const serverErrorCount = computed(() => Object.keys(form.errors).length);

watch([clientErrorCount, serverErrorCount], ([c, s], [pc, ps]) => {
    if ((c > 0 && c !== pc) || (s > 0 && s !== ps)) {
        showErrors.value = true;
    }
    if (c === 0 && s === 0) showErrors.value = false;
});

function translateError(field, msg) {
    if (!msg || typeof msg !== 'string') return msg;
    if (/is required|field is required/i.test(msg)) return `${FIELD_LABELS[field] || field} обязательно для заполнения`;
    if (/may not be greater than|must not be greater than|may not be greater/i.test(msg)) {
        const limit = LIMITS[field] || '';
        return `${FIELD_LABELS[field] || field} слишком длинное (максимум ${limit} символов)`;
    }
    const betweenMatch = msg.match(/must be between\s*([0-9.,]+)\s*and\s*([0-9.,]+)/i);
    if (betweenMatch) {
        return `${FIELD_LABELS[field] || field} должно быть между ${betweenMatch[1]} и ${betweenMatch[2]}`;
    }
    if (/must be a number|must be numeric|must be numeric/i.test(msg)) {
        return `${FIELD_LABELS[field] || field} должно быть числом`;
    }
    if (/must be an integer|must be integer|must be a whole number/i.test(msg)) {
        return `${FIELD_LABELS[field] || field} должно быть целым числом`;
    }
    const minMatch = msg.match(/must be at least\s*([0-9.,]+)/i);
    if (minMatch) return `${FIELD_LABELS[field] || field} должно быть не меньше ${minMatch[1]}`;
    return msg.replace(/_/g, ' ');
}

const removeExistingImage = (index) => {
    const imageToDelete = form.existing_images[index];
    if (imageToDelete.id) {
        form.deleted_images.push(imageToDelete.id);
    }
    form.existing_images.splice(index, 1);
};

// Добавление нового изображения
const handleFileInput = (event) => {
    const file = event.target.files[0];
    if (file) {
        form.product_images.push(file);
    }
};

// Сабмит формы
const submit = () => {
    const productId = props.product?.id;
    if (!productId) return console.error("ID продукта отсутствует");

    // Clear previous client errors
    clientErrors.value = {};

    // Enforce client-side limits before submitting
    if (titleLength.value > LIMITS.title) clientErrors.value.title = [`${FIELD_LABELS.title} слишком длинное (максимум ${LIMITS.title} символов)`];
    if (descriptionLength.value > LIMITS.description) clientErrors.value.description = [`${FIELD_LABELS.description} слишком длинное (максимум ${LIMITS.description} символов)`];
    if (contentLength.value > LIMITS.content) clientErrors.value.content = [`${FIELD_LABELS.content} слишком длинное (максимум ${LIMITS.content} символов)`];
    if (priceLength.value > LIMITS.price) clientErrors.value.price = [`${FIELD_LABELS.price} слишком длинное (максимум ${LIMITS.price} символов)`];
    if (oldPriceLength.value > LIMITS.old_price) clientErrors.value.old_price = [`${FIELD_LABELS.old_price} слишком длинное (максимум ${LIMITS.old_price} символов)`];
    if (countLength.value > LIMITS.count) clientErrors.value.count = [`${FIELD_LABELS.count} слишком длинное (максимум ${LIMITS.count} символов)`];

    // If client errors exist, don't submit
    if (Object.keys(clientErrors.value).length > 0) {
        try { const el = document.querySelector('form'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch(e) {}
        showErrors.value = true;
        return;
    }

    // Фильтруем пустые файлы из массива product_images
    form.product_images = form.product_images.filter(file => file instanceof File);

    // Клиентская проверка типов и размера файлов
    const fileErrors = [];
    if (form.preview_image) {
        if (!isImageFile(form.preview_image)) fileErrors.push('Превью должно быть изображением');
        if (form.preview_image.size && form.preview_image.size > MAX_FILE_SIZE) fileErrors.push('Превью должно быть не больше 5MB');
    }
    form.product_images.forEach((f, i) => {
        if (!isImageFile(f)) fileErrors.push(`Доп. изображение ${i+1} должно быть изображением`);
        if (f.size && f.size > MAX_FILE_SIZE) fileErrors.push(`Доп. изображение ${i+1} должно быть не больше 5MB`);
    });
    if (fileErrors.length > 0) {
        clientErrors.value.product_images = fileErrors;
        showErrors.value = true;
        try { const el = document.querySelector('form'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch(e) {}
        return;
    }


    // mark uploading statuses
    if (form.preview_image instanceof File) fileStatus.preview = 'uploading';
    for (let i = 0; i < 3; i++) if (form.product_images[i] instanceof File) fileStatus.images[i] = 'uploading';

    const targetUrl = route('admin.product.update', productId);

    form.post(targetUrl, {
        _method: 'patch',
        forceFormData: true,
        onError: (errors) => {
            console.error("Ошибки валидации:", errors);
            showErrors.value = true;
            // revert uploading -> selected/none
            fileStatus.preview = form.preview_image instanceof File ? 'selected' : 'none';
            for (let i = 0; i < 3; i++) fileStatus.images[i] = form.product_images[i] instanceof File ? 'selected' : 'none';
        },
        onSuccess: () => {
            fileStatus.preview = form.preview_image instanceof File ? 'selected' : 'none';
            for (let i = 0; i < 3; i++) fileStatus.images[i] = form.product_images[i] instanceof File ? 'selected' : 'none';
        },
        preserveScroll: true,
        preserveState: true,
    });
};
</script>

<template>
    <Head :title="`Редактировать продукт: ${product.title}`" />
    <MainLayout>
        <div class="p-4">
            <section class="content-header">
                <h1 class="admin-title">Редактировать продукт: {{ product.title }}</h1>
            </section>

            <section class="content">
            <div class="container-fluid">
                <div class="row">
                    <form @submit.prevent="submit" enctype="multipart/form-data" class="col-12">
                        
                        <!-- Основные поля -->
                        <div class="form-group">
                            <label class="form-label">Название</label>
                            <input type="text" v-model="form.title" class="form-control" :maxlength="LIMITS.title">
                            <div class="edit-inline-1">
                                <small :style="{ color: titleLength > LIMITS.title ? '#c0392b' : '#666' }">{{ titleLength }} / {{ LIMITS.title }}</small>
                                <small v-if="titleLength > LIMITS.title" class="edit-inline-2">Название слишком длинное</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Описание</label>
                            <textarea v-model="form.description" class="form-control" cols="30" rows="4" :maxlength="LIMITS.description"></textarea>
                            <div class="edit-inline-3">
                                <small :style="{ color: descriptionLength > LIMITS.description ? '#c0392b' : '#666' }">{{ descriptionLength }} / {{ LIMITS.description }}</small>
                                <small v-if="descriptionLength > LIMITS.description" class="edit-inline-4">Описание слишком длинное</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Контент</label>
                            <textarea v-model="form.content" class="form-control" cols="30" rows="10" :maxlength="LIMITS.content"></textarea>
                            <div class="edit-inline-5">
                                <small :style="{ color: contentLength > LIMITS.content ? '#c0392b' : '#666' }">{{ contentLength }} / {{ LIMITS.content }}</small>
                                <small v-if="contentLength > LIMITS.content" class="edit-inline-6">Контент слишком длинный</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Цена</label>
                            <input type="text" v-model="form.price" class="form-control" :maxlength="LIMITS.price">
                            <div class="edit-inline-7">
                                <small :style="{ color: priceLength > LIMITS.price ? '#c0392b' : '#666' }">{{ priceLength }} / {{ LIMITS.price }}</small>
                                <small v-if="priceLength > LIMITS.price" class="edit-inline-8">Цена слишком длинная</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Старая цена (необязательно)</label>
                            <input type="text" v-model="form.old_price" class="form-control" :maxlength="LIMITS.old_price">
                            <div class="edit-inline-9">
                                <small :style="{ color: oldPriceLength > LIMITS.old_price ? '#c0392b' : '#666' }">{{ oldPriceLength }} / {{ LIMITS.old_price }}</small>
                                <small v-if="oldPriceLength > LIMITS.old_price" class="edit-inline-10">Старая цена слишком длинная</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Количество на складе</label>
                            <input type="text" v-model="form.count" class="form-control" :maxlength="LIMITS.count">
                            <div class="edit-inline-11">
                                <small :style="{ color: countLength > LIMITS.count ? '#c0392b' : '#666' }">{{ countLength }} / {{ LIMITS.count }}</small>
                                <small v-if="countLength > LIMITS.count" class="edit-inline-12">Количество слишком длинное</small>
                            </div>
                        </div>

                        <!-- Главное изображение -->
                        <div class="form-group">
                            <label class="form-label">Главное изображение</label>
                            <div class="input-group" @click="handleGroupClick($event, '#exampleInputFile')" style="cursor:pointer;">
                                <div class="custom-file">
                                    <input 
                                        type="file" 
                                        @change="onPreviewChange($event)"
                                        class="custom-file-input" 
                                        id="exampleInputFile"
                                        name="preview_image"
                                        accept="image/*"
                                    >
                                    <label class="custom-file-label" for="exampleInputFile">Выберите файл</label>
                                </div>
                                <div class="input-group-append">
                                    <span class="input-group-text p-2">
                                            <span v-if="fileStatus.preview === 'none'" class="status-icon status-none" title="Не выбрано">
                                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                                                    <circle cx="12" cy="12" r="10" fill="#ef4444"></circle>
                                                    <path d="M8 12h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
                                                </svg>
                                            </span>
                                            <span v-else-if="fileStatus.preview === 'uploading'" class="status-icon status-uploading" title="Загрузка">
                                                <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" class="spin" aria-hidden="true" focusable="false">
                                                    <circle cx="25" cy="25" r="20" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" fill="none" stroke-dasharray="31.4 62.8"/>
                                                </svg>
                                            </span>
                                            <span v-else class="status-icon status-selected" title="Выбрано">
                                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                                                    <circle cx="12" cy="12" r="10" fill="#10b981"></circle>
                                                    <path d="M7.5 12.5l2.5 2.5L16.5 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                                                </svg>
                                            </span>
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Дополнительные изображения -->
                        <div class="form-group">
                            <p class="text-sm text-gray-500 mb-2">Дополнительные изображения:</p>

                            <!-- Существующие изображения -->
                            <template v-for="(img, index) in form.existing_images" :key="'exist-'+index">
                                <div class="form-group">
                                    <div class="edit-inline-17">
                                        <img :src="img.url || img.path || img.image_url || placeholder" alt="product image" class="edit-inline-18">
                                        <button 
                                            type="button" 
                                            @click="removeExistingImage(index)" 
                                            class="btn btn-danger btn-sm edit-inline-19">
                                            Удалить
                                        </button>
                                    </div>
                                </div>
                            </template>

                            <!-- Пустые слоты для загрузки (каждый в отдельной form-group) -->
                            <template v-for="n in (3 - form.existing_images.length)" :key="'new'+n">
                                <div class="form-group">
                                    <div class="input-group mb-2" @click="handleGroupClick($event, '#newImage' + n)" style="cursor:pointer;">
                                            <div class="custom-file">
                                                <input
                                                    type="file"
                                                    @change="onProductImageChange($event, form.existing_images.length + (n-1))"
                                                    class="custom-file-input"
                                                    :id="'newImage' + n"
                                                    name="product_images[]"
                                                    accept="image/*"
                                                >
                                                <label class="custom-file-label" :for="'newImage' + n">Дополнительное изображение {{ form.existing_images.length + n }}</label>
                                            </div>
                                            <div class="input-group-append">
                                                <span class="input-group-text p-2">
                                                    <span v-if="fileStatus.images[form.existing_images.length + (n-1)] === 'none'" class="status-icon status-none" title="Не выбрано">
                                                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#ef4444"></circle><path d="M8 12h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
                                                    </span>
                                                    <span v-else-if="fileStatus.images[form.existing_images.length + (n-1)] === 'uploading'" class="status-icon status-uploading" title="Загрузка">
                                                        <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" class="spin"><circle cx="25" cy="25" r="20" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" fill="none" stroke-dasharray="31.4 62.8"/></svg>
                                                    </span>
                                                    <span v-else class="status-icon status-selected" title="Выбрано">
                                                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#10b981"></circle><path d="M7.5 12.5l2.5 2.5L16.5 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                </div>
                            </template>
                        </div>

                        <!-- Категории и теги -->
                        <div class="form-group">
                            <label class="form-label">Категория</label>
                            <select name="category_id" v-model="form.category_id" class="form-control select2 edit-inline-21">
                                <option :value="null" disabled>Выберите категорию</option>
                                <option v-for="category in categories" :key="category.id" :value="category.id">
                                    {{ category.title }}
                                </option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Теги</label>
                            <select name="tags[]" v-model="form.tags" multiple class="form-control tags edit-inline-22">
                                <option v-for="tag in tags" :key="tag.id" :value="tag.id">
                                    {{ tag.title }}
                                </option>
                            </select>
                        </div>

                        <div v-if="showErrors && (clientErrorCount > 0 || serverErrorCount > 0)" class="form-group">
                            <div class="alert alert-danger edit-inline-23">
                                <button type="button" class="close edit-inline-24" aria-label="Close" @click="showErrors = false">&times;</button>
                                <ul class="mb-0">
                                    <li v-for="(msgs, field) in clientErrors" :key="'client-'+field">
                                        <template v-if="Array.isArray(msgs)">
                                            <div v-for="(m, i) in msgs" :key="i">{{ m }}</div>
                                        </template>
                                        <template v-else>{{ msgs }}</template>
                                    </li>
                                    <li v-for="(msgs, field) in form.errors" :key="'server-'+field">
                                        <template v-if="Array.isArray(msgs)">
                                            <div v-for="(m, i) in msgs" :key="i">{{ translateError(field, m) }}</div>
                                        </template>
                                        <template v-else>{{ translateError(field, msgs) }}</template>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <!-- Кнопка -->
                        <div class="form-group">
                            <button type="submit" class="btn btn-primary" :disabled="form.processing || titleLength > LIMITS.title || descriptionLength > LIMITS.description || contentLength > LIMITS.content || priceLength > LIMITS.price || oldPriceLength > LIMITS.old_price || countLength > LIMITS.count || (showErrors && (clientErrorCount > 0 || serverErrorCount > 0))">Сохранить изменения</button>
                        </div>

                        <!-- Uploaded photos preview (existing + newly selected) -->
                        <div class="form-group uploaded-photos">
                            <label class="form-label">Загруженные фото</label>
                            <div class="uploaded-photos__list">
                                <!-- Existing preview image (if any and not deleted) -->
                                <template v-if="form.existing_preview && !previewDeleted">
                                    <div class="uploaded-photo">
                                        <img :src="form.existing_preview" alt="Существующее превью">
                                        <div class="uploaded-photo__meta">Превью (существующее)</div>
                                    </div>
                                </template>

                                <!-- Existing additional images -->
                                <template v-for="(img, i) in form.existing_images" :key="'exist-'+i">
                                    <div class="uploaded-photo">
                                        <img :src="img.url || img.path || img.image_url || placeholder" :alt="`Существующее ${i+1}`">
                                        <div class="uploaded-photo__meta">Существующее {{ i+1 }}</div>
                                    </div>
                                </template>

                                <!-- Newly selected preview (client-side) -->
                                <template v-if="previewImageUrl">
                                    <div class="uploaded-photo">
                                        <img :src="previewImageUrl" alt="Превью (новое)">
                                        <div class="uploaded-photo__meta">Превью (новое)</div>
                                    </div>
                                </template>

                                <!-- Newly selected additional images (client-side) -->
                                <template v-for="(url, idx) in productImageUrls" :key="'new-'+idx">
                                    <div class="uploaded-photo">
                                        <img :src="url" :alt="`Новая доп. ${idx+1}`">
                                        <div class="uploaded-photo__meta">Новая доп. {{ idx+1 }}</div>
                                    </div>
                                </template>

                                <div v-if="!form.existing_preview && form.existing_images.length === 0 && !previewImageUrl && productImageUrls.length === 0" class="text-muted">Нет загруженных изображений</div>
                            </div>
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
