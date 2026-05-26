<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { useForm, Head } from '@inertiajs/inertia-vue3';
import { ref, computed, watch, onBeforeUnmount, reactive } from 'vue';

const props = defineProps({
    categories: Array,
    tags: Array,
});

const form = useForm({
    title: '',
    description: '',
    content: '',
    price: '',
    old_price: '',
    count: '',
    preview_image: null,
    product_images: [],
    category_id: null,
    tags: [],
});

// Client-side helpers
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

const clientErrors = ref({});
const titleLength = computed(() => (form.title ? String(form.title).length : 0));
const descriptionLength = computed(() => (form.description ? String(form.description).length : 0));
const contentLength = computed(() => (form.content ? String(form.content).length : 0));
const priceLength = computed(() => (form.price ? String(form.price).length : 0));
const oldPriceLength = computed(() => (form.old_price ? String(form.old_price).length : 0));
const countLength = computed(() => (form.count ? String(form.count).length : 0));
const showErrors = ref(false);
const hoverClose = ref(false);
const hoverSubmit = ref(false);
const clientErrorCount = computed(() => Object.keys(clientErrors.value).length);
const serverErrorCount = computed(() => Object.keys(form.errors).length);

watch([clientErrorCount, serverErrorCount], ([c, s], [pc, ps]) => {
    if ((c > 0 && c !== pc) || (s > 0 && s !== ps)) {
        showErrors.value = true;
    }
    if (c === 0 && s === 0) showErrors.value = false;
});

// сбрасываем hover при закрытии алерта
watch(showErrors, (v) => { if (!v) hoverClose.value = false; });
watch(showErrors, (v) => { if (!v) hoverSubmit.value = false; });

function translateError(field, msg) {
    if (!msg || typeof msg !== 'string') return msg;
    // Required
    if (/is required|field is required/i.test(msg)) {
        return `${FIELD_LABELS[field] || field} обязательно для заполнения`;
    }
    // Max length messages
    if (/may not be greater than|must not be greater than|may not be greater/i.test(msg)) {
        const limit = LIMITS[field] || '';
        return `${FIELD_LABELS[field] || field} слишком длинное (максимум ${limit} символов)`;
    }
    // Between (range) e.g. "The price must be between 0 and 9999999999.99."
    const betweenMatch = msg.match(/must be between\s*([0-9.,]+)\s*and\s*([0-9.,]+)/i);
    if (betweenMatch) {
        return `${FIELD_LABELS[field] || field} должно быть между ${betweenMatch[1]} и ${betweenMatch[2]}`;
    }

    // Numeric / number
    if (/must be a number|must be numeric|must be numeric/i.test(msg)) {
        return `${FIELD_LABELS[field] || field} должно быть числом`;
    }

    // Integer
    if (/must be an integer|must be integer|must be a whole number/i.test(msg)) {
        return `${FIELD_LABELS[field] || field} должно быть целым числом`;
    }

    // Min / at least
    const minMatch = msg.match(/must be at least\s*([0-9.,]+)/i);
    if (minMatch) return `${FIELD_LABELS[field] || field} должно быть не меньше ${minMatch[1]}`;

    return msg.replace(/_/g, ' ');
}

// Auto-truncate description and content to limits
watch(() => form.description, (val) => {
    if (!val) return;
    if (String(val).length > LIMITS.description) {
        form.description = String(val).slice(0, LIMITS.description);
    }
});
watch(() => form.content, (val) => {
    if (!val) return;
    if (String(val).length > LIMITS.content) {
        form.content = String(val).slice(0, LIMITS.content);
    }
});

const MAX_FILE_SIZE = 5120 * 1024; // 5MB

function isImageFile(file) {
    if (!file) return false;
    if (file.type) return file.type.startsWith('image/');
    return /\.(jpe?g|png|gif|webp)$/i.test(file.name);
}

// Preview URLs for selected files
const previewImageUrl = ref(null);
const productImageUrls = ref([]);

// File input statuses: 'none' | 'selected' | 'uploading'
const fileStatus = reactive({ preview: 'none', images: { 0: 'none', 1: 'none', 2: 'none' } });

// Trigger file input when clicking the group container
function handleGroupClick(e, selector) {
    try {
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
    form.product_images[idx] = file;
    fileStatus.images[idx] = file ? 'selected' : 'none';
}

watch(() => form.preview_image, (file) => {
    if (previewImageUrl.value) {
        try { URL.revokeObjectURL(previewImageUrl.value); } catch(e){}
        previewImageUrl.value = null;
    }
    if (file instanceof File) previewImageUrl.value = URL.createObjectURL(file);
    // sync status when preview_image changes externally
    fileStatus.preview = file instanceof File ? (fileStatus.preview === 'uploading' ? 'uploading' : 'selected') : 'none';
});

watch(() => form.product_images, (arr) => {
    // revoke previous
    productImageUrls.value.forEach(u => { try { URL.revokeObjectURL(u); } catch(e){} });
    productImageUrls.value = [];
    if (Array.isArray(arr)) {
        arr.forEach((f, i) => { if (f instanceof File) {
            productImageUrls.value.push(URL.createObjectURL(f));
            fileStatus.images[i] = fileStatus.images[i] === 'uploading' ? 'uploading' : 'selected';
        } else {
            fileStatus.images[i] = 'none';
        } });
    }
}, { deep: true });

onBeforeUnmount(() => {
    if (previewImageUrl.value) try { URL.revokeObjectURL(previewImageUrl.value); } catch(e){}
    productImageUrls.value.forEach(u => { try { URL.revokeObjectURL(u); } catch(e){} });
});

const submit = () => {
    // Clear previous client errors
    clientErrors.value = {};

    // Enforce client-side limits
    if (titleLength.value > LIMITS.title) {
        clientErrors.value.title = [`${FIELD_LABELS.title} слишком длинное (максимум ${LIMITS.title} символов)`];
    }
    if (descriptionLength.value > LIMITS.description) {
        clientErrors.value.description = [`${FIELD_LABELS.description} слишком длинное (максимум ${LIMITS.description} символов)`];
    }
    if (contentLength.value > LIMITS.content) {
        clientErrors.value.content = [`${FIELD_LABELS.content} слишком длинное (максимум ${LIMITS.content} символов)`];
    }
    if (priceLength.value > LIMITS.price) {
        clientErrors.value.price = [`${FIELD_LABELS.price} слишком длинное (максимум ${LIMITS.price} символов)`];
    }
    if (oldPriceLength.value > LIMITS.old_price) {
        clientErrors.value.old_price = [`${FIELD_LABELS.old_price} слишком длинное (максимум ${LIMITS.old_price} символов)`];
    }
    if (countLength.value > LIMITS.count) {
        clientErrors.value.count = [`${FIELD_LABELS.count} слишком длинное (максимум ${LIMITS.count} символов)`];
    }

    // If there are client-side validation errors, don't submit
    if (Object.keys(clientErrors.value).length > 0) {
        try { const el = document.querySelector('form'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch(e) {}
        showErrors.value = true;
        return;
    }

    // Фильтруем пустые/нефайловые элементы из product_images
    form.product_images = form.product_images.filter(file => file instanceof File);

    // Клиентская проверка типов и размера файлов
    const fileErrors = [];
    if (form.preview_image) {
        if (!isImageFile(form.preview_image)) fileErrors.push('Превью должно быть изображением');
        if (form.preview_image.size && form.preview_image.size > MAX_FILE_SIZE) fileErrors.push('Превью должно быть не больше 2MB');
    }
    form.product_images.forEach((f, i) => {
        if (!isImageFile(f)) fileErrors.push(`Доп. изображение ${i+1} должно быть изображением`);
        if (f.size && f.size > MAX_FILE_SIZE) fileErrors.push(`Доп. изображение ${i+1} должно быть не больше 2MB`);
    });
    if (fileErrors.length > 0) {
        clientErrors.value.product_images = fileErrors;
        showErrors.value = true;
        try { const el = document.querySelector('form'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch(e) {}
        return;
    }

    // Before sending, mark selected files as uploading
    if (form.preview_image instanceof File) fileStatus.preview = 'uploading';
    for (let i = 0; i < 3; i++) {
        if (form.product_images[i] instanceof File) fileStatus.images[i] = 'uploading';
    }

    // Submit using Inertia; server-side validation errors will populate form.errors
    form.post(route('admin.product.store'), {
        preserveScroll: true,
        forceFormData: true,
        onError: (errors) => {
            try { const el = document.querySelector('form'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch(e) {}
            showErrors.value = true;
            // revert uploading -> selected if file still present
            fileStatus.preview = form.preview_image instanceof File ? 'selected' : 'none';
            for (let i = 0; i < 3; i++) fileStatus.images[i] = form.product_images[i] instanceof File ? 'selected' : 'none';
        },
        onSuccess: () => {
            // on success navigation likely happens; keep statuses selected
            fileStatus.preview = form.preview_image instanceof File ? 'selected' : 'none';
            for (let i = 0; i < 3; i++) fileStatus.images[i] = form.product_images[i] instanceof File ? 'selected' : 'none';
        }
    });
};
</script>

<template>
    <Head title="Добавить продукт" />
    <MainLayout>
        <div class="p-4">
            <section class="content-header">
                <h1 class="admin-title">Добавить продукт</h1>
            </section>

            <section class="content">
            <div class="container-fluid">
                <div class="row">
                    <form @submit.prevent="submit" enctype="multipart/form-data" class="col-12">
                        <div class="form-group">
                            <label class="form-label">Название</label>
                            <input type="text" name="title" v-model="form.title" class="form-control" :maxlength="LIMITS.title">
                            <div class="create-inline-1">
                                <small :style="{ color: titleLength > LIMITS.title ? '#c0392b' : '#666' }">{{ titleLength }} / {{ LIMITS.title }}</small>
                                <small v-if="titleLength > LIMITS.title" class="create-inline-2">Название слишком длинное</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Описание</label>
                            <textarea name="description" v-model="form.description" class="form-control" cols="30" rows="4" :maxlength="LIMITS.description"></textarea>
                            <div class="create-inline-3">
                                <small :style="{ color: descriptionLength > LIMITS.description ? '#c0392b' : '#666' }">{{ descriptionLength }} / {{ LIMITS.description }}</small>
                                <small v-if="descriptionLength > LIMITS.description" class="create-inline-4">Описание слишком длинное</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Контент</label>
                            <textarea name="content" v-model="form.content" class="form-control" cols="30" rows="10" :maxlength="LIMITS.content"></textarea>
                            <div class="create-inline-5">
                                <small :style="{ color: contentLength > LIMITS.content ? '#c0392b' : '#666' }">{{ contentLength }} / {{ LIMITS.content }}</small>
                                <small v-if="contentLength > LIMITS.content" class="create-inline-6">Контент слишком длинный</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Цена</label>
                            <input type="text" name="price" v-model="form.price" class="form-control" :maxlength="LIMITS.price">
                            <div class="create-inline-7">
                                <small :style="{ color: priceLength > LIMITS.price ? '#c0392b' : '#666' }">{{ priceLength }} / {{ LIMITS.price }}</small>
                                <small v-if="priceLength > LIMITS.price" class="create-inline-8">Цена слишком длинная</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Старая цена (необязательно)</label>
                            <input type="text" name="old_price" v-model="form.old_price" class="form-control" :maxlength="LIMITS.old_price">
                            <div class="create-inline-9">
                                <small :style="{ color: oldPriceLength > LIMITS.old_price ? '#c0392b' : '#666' }">{{ oldPriceLength }} / {{ LIMITS.old_price }}</small>
                                <small v-if="oldPriceLength > LIMITS.old_price" class="create-inline-10">Старая цена слишком длинная</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Количество на складе</label>
                            <input type="text" name="count" v-model="form.count" class="form-control" :maxlength="LIMITS.count">
                            <div class="create-inline-11">
                                <small :style="{ color: countLength > LIMITS.count ? '#c0392b' : '#666' }">{{ countLength }} / {{ LIMITS.count }}</small>
                                <small v-if="countLength > LIMITS.count" class="create-inline-12">Количество слишком длинное</small>
                            </div>
                        </div>

                        <div class="form-group">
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

                        <div class="form-group">
                            <div class="input-group">
                                <div class="input-group" @click="handleGroupClick($event, '#productImage1')" style="cursor:pointer;">
                                    <div class="custom-file">
                                        <input 
                                            type="file" 
                                            @change="onProductImageChange($event, 0)"
                                            class="custom-file-input" 
                                            id="productImage1"
                                            name="product_images[]"
                                            accept="image/*"
                                        >
                                        <label class="custom-file-label" for="productImage1">Дополнительное изображение 1</label>
                                    </div>
                                    <div class="input-group-append">
                                        <span class="input-group-text p-2">
                                            <span v-if="fileStatus.images[0] === 'none'" class="status-icon status-none" title="Не выбрано">
                                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#ef4444"></circle><path d="M8 12h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
                                            </span>
                                            <span v-else-if="fileStatus.images[0] === 'uploading'" class="status-icon status-uploading" title="Загрузка">
                                                <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" class="spin"><circle cx="25" cy="25" r="20" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" fill="none" stroke-dasharray="31.4 62.8"/></svg>
                                            </span>
                                            <span v-else class="status-icon status-selected" title="Выбрано">
                                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#10b981"></circle><path d="M7.5 12.5l2.5 2.5L16.5 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="form-group">
                                <div class="input-group" @click="handleGroupClick($event, '#productImage2')" style="cursor:pointer;">
                                    <div class="custom-file">
                                        <input 
                                            type="file" 
                                            @change="onProductImageChange($event, 1)"
                                            class="custom-file-input" 
                                            id="productImage2"
                                            name="product_images[]"
                                            accept="image/*"
                                        >
                                        <label class="custom-file-label" for="productImage2">Дополнительное изображение 2</label>
                                    </div>
                                    <div class="input-group-append">
                                        <span class="input-group-text p-2">
                                            <span v-if="fileStatus.images[1] === 'none'" class="status-icon status-none" title="Не выбрано">
                                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#ef4444"></circle><path d="M8 12h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
                                            </span>
                                            <span v-else-if="fileStatus.images[1] === 'uploading'" class="status-icon status-uploading" title="Загрузка">
                                                <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" class="spin"><circle cx="25" cy="25" r="20" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" fill="none" stroke-dasharray="31.4 62.8"/></svg>
                                            </span>
                                            <span v-else class="status-icon status-selected" title="Выбрано">
                                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#10b981"></circle><path d="M7.5 12.5l2.5 2.5L16.5 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
                                            </span>
                                        </span>
                                    </div>
                                </div>
                        </div>

                        <div class="form-group">
                                <div class="input-group" @click="handleGroupClick($event, '#productImage3')" style="cursor:pointer;">
                                    <div class="custom-file">
                                        <input 
                                            type="file" 
                                            @change="onProductImageChange($event, 2)"
                                            class="custom-file-input" 
                                            id="productImage3"
                                            name="product_images[]"
                                            accept="image/*"
                                        >
                                        <label class="custom-file-label" for="productImage3">Дополнительное изображение 3</label>
                                    </div>
                                    <div class="input-group-append">
                                        <span class="input-group-text p-2">
                                            <span v-if="fileStatus.images[2] === 'none'" class="status-icon status-none" title="Не выбрано">
                                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#ef4444"></circle><path d="M8 12h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
                                            </span>
                                            <span v-else-if="fileStatus.images[2] === 'uploading'" class="status-icon status-uploading" title="Загрузка">
                                                <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" class="spin"><circle cx="25" cy="25" r="20" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" fill="none" stroke-dasharray="31.4 62.8"/></svg>
                                            </span>
                                            <span v-else class="status-icon status-selected" title="Выбрано">
                                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#10b981"></circle><path d="M7.5 12.5l2.5 2.5L16.5 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
                                            </span>
                                        </span>
                                    </div>
                                </div>
                        </div>



                        <div class="form-group">
                            <label class="form-label">Категория</label>
                            <select name="category_id" v-model="form.category_id" class="form-control select2 create-inline-13">
                                <option :value="null" disabled>Выберите категорию</option>
                                <option v-for="category in categories" :key="category.id" :value="category.id">
                                    {{ category.title }}
                                </option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Теги</label>
                            <select name="tags[]" v-model="form.tags" multiple class="form-control tags create-inline-14" data-placeholder="Выберите тег">
                                <option v-for="tag in tags" :key="tag.id" :value="tag.id">
                                    {{ tag.title }}
                                </option>
                            </select>
                        </div>

                        <div v-if="showErrors && (clientErrorCount > 0 || serverErrorCount > 0)" class="form-group">
                            <div class="alert alert-danger create-inline-15">
                                <button
                                    type="button"
                                    :class="[hoverClose ? 'create-inline-16 btn btn-primary' : 'create-inline-16 close']"
                                    aria-label="Close"
                                    @click="showErrors = false"
                                    @mouseenter="hoverClose = true"
                                    @mouseleave="hoverClose = false"
                                >&times;</button>
                                <div v-if="showErrors && hoverClose" class="create-inline-tooltip">Сначала закройте ошибку</div>
                                <ul class="mb-0">
                                    <!-- client-side errors first -->
                                    <li v-for="(msgs, field) in clientErrors" :key="'client-'+field">
                                        <template v-if="Array.isArray(msgs)">
                                            <div v-for="(m, i) in msgs" :key="i">{{ m }}</div>
                                        </template>
                                        <template v-else>{{ msgs }}</template>
                                    </li>

                                    <!-- server errors (translated fallback) -->
                                    <li v-for="(msgs, field) in form.errors" :key="'server-'+field">
                                        <template v-if="Array.isArray(msgs)">
                                            <div v-for="(m, i) in msgs" :key="i">{{ translateError(field, m) }}</div>
                                        </template>
                                        <template v-else>{{ translateError(field, msgs) }}</template>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div class="form-group" @mouseenter="hoverSubmit = true" @mouseleave="hoverSubmit = false">
                            <button
                                type="submit"
                                class="btn btn-primary"
                                :class="{ 'btn btn-primary': true }"
                                :disabled="form.processing || titleLength > LIMITS.title || descriptionLength > LIMITS.description || contentLength > LIMITS.content || priceLength > LIMITS.price || oldPriceLength > LIMITS.old_price || countLength > LIMITS.count || (showErrors && (clientErrorCount > 0 || serverErrorCount > 0))"
                            >Добавить</button>
                            <div v-if="showErrors && hoverSubmit" class="create-inline-tooltip submit-tooltip">Сначала закройте ошибку</div>
                        </div>

                        <!-- Uploaded photos preview -->
                        <div class="form-group uploaded-photos">
                            <label class="form-label">Загруженные фото</label>
                            <div class="uploaded-photos__list">
                                <template v-if="previewImageUrl">
                                    <div class="uploaded-photo">
                                        <img :src="previewImageUrl" alt="Превью">
                                        <div class="uploaded-photo__meta">Превью</div>
                                    </div>
                                </template>
                                <template v-for="(url, idx) in productImageUrls" :key="idx">
                                    <div class="uploaded-photo">
                                        <img :src="url" :alt="`Доп. изображение ${idx+1}`">
                                        <div class="uploaded-photo__meta">Доп. {{ idx+1 }}</div>
                                    </div>
                                </template>
                                <div v-if="!previewImageUrl && productImageUrls.length === 0" class="text-muted">Нет загруженных изображений</div>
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
.create-inline-1{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.create-inline-2{color:#c0392b; margin-left:8px;}
.create-inline-3{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.create-inline-4{color:#c0392b; margin-left:8px;}
.create-inline-5{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.create-inline-6{color:#c0392b; margin-left:8px;}
.create-inline-7{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.create-inline-8{color:#c0392b; margin-left:8px;}
.create-inline-9{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.create-inline-10{color:#c0392b; margin-left:8px;}
.create-inline-11{margin-top:6px; font-size:13px; display:flex; justify-content:space-between; align-items:center;}
.create-inline-12{color:#c0392b; margin-left:8px;}
.create-inline-13{width: 100%;}
.create-inline-14{width: 100%;}
.create-inline-15{position:relative; padding-right:48px;}
.create-inline-16{position:absolute; right:8px; top:8px; background:transparent; border:0; font-size:20px; line-height:1; z-index:2; width:32px; height:32px; display:flex; align-items:center; justify-content:center; cursor:pointer; color:inherit;}
.create-inline-tooltip{position:absolute; right:8px; top:-36px; background:#dc3545; color:#fff; padding:6px 8px; border-radius:4px; font-size:12px; z-index:3; white-space:nowrap; box-shadow:0 2px 6px rgba(0,0,0,0.15);}
.create-inline-tooltip::after{content:''; position:absolute; right:12px; top:100%; width:0; height:0; border-left:6px solid transparent; border-right:6px solid transparent; border-top:6px solid #dc3545;}
.submit-tooltip{position:relative; display:inline-block; margin-left:8px; top:0; right:0; background:#dc3545; color:#fff; padding:6px 8px; border-radius:4px; font-size:12px; z-index:3; white-space:nowrap; box-shadow:0 2px 6px rgba(0,0,0,0.15);}
.submit-tooltip::after{content:''; position:absolute; left:12px; bottom:-6px; width:0; height:0; border-left:6px solid transparent; border-right:6px solid transparent; border-bottom:6px solid #dc3545;}
</style>
