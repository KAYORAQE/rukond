<script setup>
import MainLayout from '../../../Layouts/MainLayout.vue'
import { Link } from '@inertiajs/inertia-vue3'
import axios from 'axios'
import { ref } from 'vue'

const props = defineProps({ promos: Object })

const deleting = ref(false)

async function remove(id) {
    if (!confirm('Удалить промокод?')) return
    if (deleting.value) return
    deleting.value = true
    try {
        // Передаём именованный параметр, чтобы Ziggy корректно подставил {promo}
        const url = route('admin.promo.delete', { promo: id })
        console.debug('Deleting promo (method spoofing)', { id, url })
        // Некоторые серверы/конфигурации не разрешают DELETE напрямую,
        // поэтому используем POST + _method=delete (Laravel method spoofing)
        await axios.post(url, { _method: 'delete' })
        window.location.reload()
    } catch (e) {
        console.error('Promo delete failed', e)
        alert('Ошибка удаления')
    } finally {
        deleting.value = false
    }
}
</script>

<template>
        <MainLayout>
                <div class="p-4">
                    <section class="content-header">
                        <h1 class="admin-title">Промокоды</h1>
                    </section>

                    <section class="content">
                        <div class="content-top d-flex align-items-center justify-content-between">
                            <div class="section-left">
                                <div class="section-icon blue"><i class="fas fa-ticket-alt"></i></div>
                                <div>
                                    <h3 class="section-title">Промокоды</h3>
                                    <div class="section-sub">Управление скидочными кодами</div>
                                </div>
                            </div>
                            <div class="section-actions"><Link :href="route('admin.promo.create')" class="btn--add">+ Создать</Link></div>
                        </div>
                        <div class="content-body p-0">
                            <table class="table table-striped">
            <thead>
                <tr>
                    <th>Код</th>
                    <th>Скидка</th>
                    <th>Использований</th>
                    <th>Минимальная сумма</th>
                    <th>Одноразовый</th>
                    <th>Истекает</th>
                    <th>Активен</th>
                    <th></th>
                </tr>
            </thead>
                    <tbody>
                <tr v-for="p in promos.data" :key="p.id">
                    <td>{{ p.code }}</td>
                    <td>{{ p.discount_type === 'percent' ? p.discount_value + '%' : p.discount_value + ' ₽' }}</td>
                    <td>{{ p.uses_count }}{{ p.usage_limit ? '/' + p.usage_limit : '' }}</td>
                    <td>{{ p.min_order_amount ? p.min_order_amount + ' ₽' : '-' }}</td>
                    <td>{{ p.single_use_per_user ? 'Да' : 'Нет' }}</td>
                    <td>{{ p.expires_at ? new Date(p.expires_at).toLocaleString() : '-' }}</td>
                    <td>{{ p.active ? 'Да' : 'Нет' }}</td>
                    <td class="actions-td">
                        <div class="actions-group">
                            <Link :href="route('admin.promo.edit', p.id)" class="btn-sm edit">Изменить</Link>
                            <button @click.prevent="remove(p.id)" class="btn-sm delete">Удалить</button>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>

        <nav v-if="promos.meta && promos.meta.links">
            <!-- Minimal pagination: show prev/next links if provided by backend -->
            <ul class="pagination">
                <li class="page-item" v-if="promos.meta.prev_page_url"><a class="page-link" :href="promos.meta.prev_page_url">Назад</a></li>
                <li class="page-item" v-if="promos.meta.next_page_url"><a class="page-link" :href="promos.meta.next_page_url">Вперед</a></li>
            </ul>
        </nav>
                        </div>
                    </section>
            </div>
        </MainLayout>
    </template>
