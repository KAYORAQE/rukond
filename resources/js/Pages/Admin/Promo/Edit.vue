<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { Link } from '@inertiajs/inertia-vue3'

const props = defineProps({ promo: Object })

const code = ref(props.promo.code)
const discount_type = ref(props.promo.discount_type)
const discount_value = ref(props.promo.discount_value)
const usage_limit = ref(props.promo.usage_limit)
const min_order_amount = ref(props.promo.min_order_amount)
const single_use_per_user = ref(!!props.promo.single_use_per_user)
const expires_at = ref(props.promo.expires_at ? props.promo.expires_at.replace(' ', 'T') : '')
const active = ref(!!props.promo.active)

async function submit() {
    const payload = {
        code: code.value || null,
        discount_type: discount_type.value,
        discount_value: discount_value.value,
        usage_limit: usage_limit.value || null,
        min_order_amount: min_order_amount.value || null,
        single_use_per_user: single_use_per_user.value,
        expires_at: expires_at.value || null,
        active: active.value,
    }
    try {
        await axios.post(route('admin.promo.update', props.promo.id), payload)
        window.location.href = route('admin.promo.index')
    } catch (e) {
        alert('Ошибка обновления')
    }
}
</script>

<template>
    <div class="p-4">
        <h2>Редактировать промокод</h2>
        <div class="mb-3">
            <label class="form-label">Код</label>
            <input v-model="code" class="form-control" />
        </div>

        <div class="mb-3">
            <label class="form-label">Тип скидки</label>
            <select v-model="discount_type" class="form-control">
                <option value="percent">Процент</option>
                <option value="fixed">Фиксированная (₽)</option>
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">Значение скидки</label>
            <input type="number" v-model="discount_value" step="0.01" class="form-control" />
        </div>

        <div class="mb-3">
            <label class="form-label">Количество использований (опционально)</label>
            <input type="number" v-model="usage_limit" class="form-control" />
        </div>

        <div class="mb-3">
            <label class="form-label">Минимальная сумма заказа (опционально)</label>
            <input type="number" v-model="min_order_amount" step="0.01" class="form-control" />
        </div>

        <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" v-model="single_use_per_user" id="singleUse">
            <label class="form-check-label" for="singleUse">Одноразовый для пользователя</label>
        </div>

        <div class="mb-3">
            <label class="form-label">Истекает (опционально)</label>
            <input type="datetime-local" v-model="expires_at" class="form-control" />
        </div>

        <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" v-model="active" id="activeCheck">
            <label class="form-check-label" for="activeCheck">Активный</label>
        </div>

        <div>
            <button class="btn btn-primary" @click.prevent="submit">Сохранить</button>
            <Link :href="route('admin.promo.index')" class="btn btn-secondary ms-2">Отмена</Link>
        </div>
    </div>
</template>

<script>
import MainLayout from '../../../Layouts/MainLayout.vue'
export default { layout: MainLayout }
</script>
