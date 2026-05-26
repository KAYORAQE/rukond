<script setup>
import MainLayout from '../../../Layouts/MainLayout.vue';
import { ref } from 'vue'
import axios from 'axios'
import { Link, Head } from '@inertiajs/inertia-vue3'

const code = ref('')
const discount_type = ref('percent')
const discount_value = ref(0)
const usage_limit = ref(null)
const min_order_amount = ref(null)
const single_use_per_user = ref(false)
const expires_at = ref('')
const active = ref(true)

const LIMITS = { code: 64 };
const codeLength = ref(0);

function onCodeChange(e) { codeLength.value = String(code.value || '').length }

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
        await axios.post(route('admin.promo.store'), payload)
        window.location.href = route('admin.promo.index')
    } catch (e) {
        alert('Ошибка создания')
    }
}
</script>

<template>
    <Head title="Создать промокод" />
    <MainLayout>
        <div class="p-4">
            <section class="content-header">
                <h1 class="admin-title">Создать промокод</h1>
            </section>

            <section class="content">
                <div class="container-fluid">
                    <div class="row">
                        <form @submit.prevent="submit" class="col-12">
                            <div class="form-group">
                                <label class="form-label">Код (оставьте пустым для автогенерации)</label>
                                <input v-model="code" @input="onCodeChange" class="form-control" :maxlength="LIMITS.code" placeholder="Код промокода">
                                <div class="create-inline-1">
                                    <small :style="{ color: codeLength > LIMITS.code ? '#c0392b' : '#666' }">{{ codeLength }} / {{ LIMITS.code }}</small>
                                </div>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Тип скидки</label>
                                <select v-model="discount_type" class="form-control">
                                    <option value="percent">Процент</option>
                                    <option value="fixed">Фиксированная (₽)</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Значение скидки</label>
                                <input type="number" v-model="discount_value" step="0.01" class="form-control" />
                            </div>

                            <div class="form-group">
                                <label class="form-label">Количество использований (опционально)</label>
                                <input type="number" v-model="usage_limit" class="form-control" />
                            </div>

                            <div class="form-group">
                                <label class="form-label">Минимальная сумма заказа (опционально)</label>
                                <input type="number" v-model="min_order_amount" step="0.01" class="form-control" />
                            </div>

                            <div class="form-group form-check">
                                <input class="form-check-input" type="checkbox" v-model="single_use_per_user" id="singleUse">
                                <label class="form-check-label" for="singleUse">Одноразовый для пользователя</label>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Истекает (опционально)</label>
                                <input type="datetime-local" v-model="expires_at" class="form-control" />
                            </div>

                            <div class="form-group form-check">
                                <input class="form-check-input" type="checkbox" v-model="active" id="activeCheck">
                                <label class="form-check-label" for="activeCheck">Активный</label>
                            </div>

                            <div class="form-group">
                                <button type="submit" class="btn btn-primary">Создать промокод</button>
                                <Link :href="route('admin.promo.index')" class="btn btn-back ms-2">← Назад</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    </MainLayout>
</template>


