<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import '/assets/css/style.css';
import { onMounted, ref } from 'vue';
import { Head, Link } from '@inertiajs/inertia-vue3';
import axios from 'axios';

const orders = ref([]);
const loading = ref(true);
const error = ref('');

async function deleteOrder(id) {
  if (!confirm('Удалить этот заказ?')) return;
  try {
    await axios.delete(`/admin/orders/${id}`);
    orders.value = orders.value.filter(o => String(o.id) !== String(id));
  } catch (e) {
    alert(e.response?.data?.message ?? 'Ошибка удаления');
  }
}

function formatMoney(val) {
  if (val === null || val === undefined || val === '') return '';
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
  return (n % 1 === 0 ? n : n.toFixed(2)) + ' ₽';
}

async function loadOrders() {
  loading.value = true;
  error.value = '';
  try {
    // Use admin-authenticated web route so session cookie is used
    const resp = await axios.get('/admin/orders/data');
    // Expecting an array of orders. If API returns object, try common fields
    const data = resp.data ?? [];
    orders.value = Array.isArray(data) ? data : (data.data ?? []);
  } catch (e) {
    error.value = e.response?.data?.message ?? e.message ?? 'Ошибка загрузки заказов';
    orders.value = [];
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadOrders();
});
</script>

<template>
  <Head title="Заказы" />
  <MainLayout>
    <div class="p-4">
      <section class="content-header">
        <h1 class="admin-title">Заказы</h1>
      </section>

      <section class="content">
        <div class="content-top d-flex align-items-center justify-content-between">
          <div class="section-left">
            <div class="section-icon blue"><i class="fas fa-shopping-cart"></i></div>
            <div>
              <h3 class="section-title">Список заказов</h3>
              <div class="section-sub">Все заказы магазина</div>
            </div>
          </div>
          <div class="section-actions"></div>
        </div>

        <div class="content-body table-responsive p-0">
          <div v-if="loading" class="p-3">Загрузка заказов...</div>
          <div v-if="error" class="p-3 alert alert-danger">{{ error }}</div>

          <template v-if="!loading && orders.length === 0">
            <div class="p-3">Заказов не найдено.</div>
          </template>

          <table v-if="!loading && orders.length" class="table table-hover text-nowrap">
            <thead>
              <tr>
                <th>ID</th>
                <th>Имя</th>
                <th>Телефон</th>
                <th>Email</th>
                <th>ID Пользователя</th>
                <th>Комментарий</th>
                <th>Сумма</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orders" :key="order.id">
                <td>{{ order.id }}</td>
                <td>
                  <Link :href="route('admin.orders.show', order.id)">{{ order.name ?? order.customer_name ?? order.user?.name ?? '—' }}</Link>
                </td>
                <td>{{ order.phone ?? order.phone_number ?? order.user?.phone ?? '—' }}</td>
                <td>{{ order.email ?? order.user?.email ?? '—' }}</td>
                <td>
                  <Link v-if="order.user" :href="route('admin.user.show', order.user.id)">{{ order.user.id }}</Link>
                  <span v-else>—</span>
                </td>
                <td class="index-inline-1">{{ order.comment ?? '—' }}</td>
                <td>{{ formatMoney(order.total ?? order.amount ?? order.sum ?? 0) }}</td>
                <td class="actions-td"><div class="actions-group"><button class="btn-sm delete" @click.prevent="deleteOrder(order.id)">Удалить</button></div></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<style scoped>

</style>

<style scoped>
/* Inline-style conversions */
.index-inline-1{max-width:240px; white-space:normal}
</style>
