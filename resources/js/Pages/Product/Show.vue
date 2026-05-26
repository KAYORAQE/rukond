<script setup>
import { Link, Head } from '@inertiajs/inertia-vue3';
import { Inertia } from '@inertiajs/inertia';
import MainLayout from '../../Layouts/MainLayout.vue'; 

// Убедитесь, что контроллер Product\ShowController загружает product.category и product.tags
const props = defineProps({
    product: {
        type: Object,
        required: true,
    },
});

// Небольшой inline SVG placeholder (data URI) для случаев отсутствия изображения
const placeholder = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="%23f3f3f3"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23888" font-family="Inter, sans-serif" font-size="20">No image</text></svg>';

// Собираем массив изображений для отображения: основное image_url, preview (если есть) и дополнительные product_images
import { computed } from 'vue';

function normalizeImgPath(url) {
    if (!url) return null;
    if (typeof url !== 'string') return null;
    const t = url.trim();
    if (!t) return null;

    // Absolute URLs or root-absolute paths left intact
    if (t.startsWith('http://') || t.startsWith('https://') || t.startsWith('//') || t.startsWith('/')) return t;

    // storage/ -> /storage/...
    if (t.startsWith('storage/')) return '/' + t.replace(/^\/+/, '');

    // common uploaded folders -> serve from /storage/
    if (t.startsWith('uploads/') || t.startsWith('products/') || t.startsWith('images/')) return '/storage/' + t.replace(/^\/+/, '');

    // plain filename -> assume /storage/images/<file>
    if (!t.includes('/')) return '/storage/images/' + t;

    // fallback: ensure leading slash
    return '/' + t.replace(/^\/+/, '');
}

const images = computed(() => {
    const out = [];

    const pushIf = (val) => {
        const n = normalizeImgPath(val);
        if (n) out.push(n);
    };

    // primary image
    pushIf(props.product.image_url);

    // preview image может быть в product.preview_image или product.preview_image_url
    pushIf(props.product.preview_image);
    pushIf(props.product.preview_image_url);

    // product_images — может быть массив строк или массив объектов с url/file property
    if (props.product.product_images && Array.isArray(props.product.product_images)) {
        props.product.product_images.forEach(img => {
            if (!img) return;
            if (typeof img === 'string') pushIf(img);
            else if (img.url) pushIf(img.url);
            else if (img.path) pushIf(img.path);
            else if (img.image_url) pushIf(img.image_url);
        });
    }

    // Удаляем дубликаты, сохраняя порядок
    const dedup = [];
    out.forEach(u => { if (u && !dedup.includes(u)) dedup.push(u); });
    if (dedup.length === 0) return [placeholder];
    return dedup;
});

// ✅ ВОЗВРАЩЕННЫЙ ОБРАБОТЧИК: Используем POST с имитацией метода DELETE
const deleteProduct = () => { 
    // Используем route(), но передаем данные для POST
    const deleteUrl = route('admin.product.delete', props.product.id);
    
    // ✅ Оставляем стандартное подтверждение через confirm()
    if (confirm('Вы уверены, что хотите удалить этот продукт?')) { 
        
        // Используем Inertia.post()
        Inertia.post(deleteUrl, {
            // Это поле заставляет Laravel обработать запрос как DELETE
            _method: 'delete', 
        }, {
            onSuccess: () => {
                Inertia.visit(route('admin.product.index'));
            },
        });
    }
};

</script>

<template>
    <Head :title="`Продукт: ${product.title}`" />
    <MainLayout>
        <div class="p-4">
            <div class="content-header">
                <div class="container-fluid">
                    <div class="row mb-2">
                        <div class="col-sm-6">
                            <h1 class="admin-title">Продукт #{{ product.id }}</h1>
                        </div>
                    </div>
                </div>
            </div>

            <div class="content product-show">
                <div class="order-card">
                    <!-- Header -->
                    <div class="order-header">
                        <div class="order-left">
                            <div class="order-icon square blue"><i class="fas fa-box-open"></i></div>
                            <div>
                                <h3 class="order-title">Продукт #{{ product.id }}</h3>
                                <div class="order-sub">Детали продукта и управление</div>
                            </div>
                        </div>

                        <div class="actions">
                            <Link :href="route('admin.product.index')" class="btn btn-back">← Назад к списку</Link>
                            <Link :href="route('admin.product.edit', product.id)" class="btn btn-back ms-2">Редактировать</Link>
                            <button class="btn btn-delete ms-2" @click.prevent="deleteProduct">Удалить продукт</button>
                        </div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-id-card"></i> <span class="order-label">ID</span></div>
                        <div class="order-value">{{ product.id }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-tag"></i> <span class="order-label">Название</span></div>
                        <div class="order-value">{{ product.title }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-coins"></i> <span class="order-label">Цена</span></div>
                        <div class="order-value">{{ product.price ?? '—' }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-boxes"></i> <span class="order-label">Количество</span></div>
                        <div class="order-value">{{ product.count ?? '—' }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-list"></i> <span class="order-label">Категория</span></div>
                        <div class="order-value">{{ product.category?.title ?? '—' }}</div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="fas fa-tags"></i> <span class="order-label">Теги</span></div>
                        <div class="order-value">
                            <div v-if="product.tags && product.tags.length">
                                <span v-for="tag in product.tags" :key="tag.id" class="badge" style="margin-right:8px;">{{ tag.title }}</span>
                            </div>
                            <div v-else>—</div>
                        </div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="far fa-image"></i> <span class="order-label">Изображения</span></div>
                        <div class="order-value">
                            <div>
                                <ul class="order-product-list">
                                    <li v-for="(src, idx) in images" :key="idx" class="order-product-item">
                                        <img :src="src || placeholder" :alt="product.title" class="order-product-img" />
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="order-row">
                        <div class="order-left"><i class="far fa-file-alt"></i> <span class="order-label">Описание</span></div>
                        <div class="order-value">{{ product.description || '—' }}</div>
                    </div>
                </div>
            </div>
        </div>
    </MainLayout>
</template>
