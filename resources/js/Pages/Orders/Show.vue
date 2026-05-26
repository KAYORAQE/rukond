<script setup>
import MainLayout from '../../Layouts/MainLayout.vue';
import { Head, Link } from '@inertiajs/inertia-vue3';
import { Inertia } from '@inertiajs/inertia';
import axios from 'axios';

const props = defineProps({ order: Object });

function formatDate(val) {
  if (!val) return '—';
  try {
    // If value is numeric (timestamp)
    if (typeof val === 'number' || /^[0-9]+$/.test(String(val))) {
      const d = new Date(Number(val));
      return isNaN(d.getTime()) ? String(val) : d.toLocaleString('ru-RU');
    }

    let s = String(val).trim();

    // Common MySQL format: 'YYYY-MM-DD HH:MM:SS' -> treat as UTC
    const mysqlLike = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
    if (mysqlLike.test(s)) {
      s = s.replace(' ', 'T') + 'Z'; // force UTC
    }

    // If string contains 'T' but no timezone indicator, assume UTC
    const hasT = s.includes('T');
    const hasZone = /Z|[+-]\d{2}:?\d{2}$/.test(s);
    if (hasT && !hasZone) s = s + 'Z';

    const d = new Date(s);
    if (Number.isNaN(d.getTime())) return String(val);
    return d.toLocaleString('ru-RU');
  } catch (e) {
    return String(val);
  }
}

function formatMoney(val) {
  if (val === null || val === undefined || val === '') return '';
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
  return (n % 1 === 0 ? n : n.toFixed(2)) + ' ₽';
}

function deleteOrder() {
  if (!confirm('Вы уверены, что хотите удалить этот заказ?')) return;
  const id = props?.order?.id ?? props?.id ?? null;
  if (!id) return alert('Невозможно определить заказ');
  axios.delete(`/admin/orders/${id}`).then(() => {
    Inertia.visit(route('admin.orders.index'));
  }).catch(e => {
    alert(e.response?.data?.message ?? 'Ошибка удаления');
  });
}

</script>

<template>
  <Head title="Заказ" />
  <MainLayout>
      <div class="p-4">
        <div class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1 class="admin-title">Заказ #{{ order.id }}</h1>
          </div>
        </div>
      </div>
    </div>

    <div class="content">
      <div class="order-card">
        <!-- Header -->
        <div class="order-header">
          <div class="order-left">
            <div class="order-icon square blue"><i class="fas fa-shopping-cart"></i></div>
            <div>
              <h3 class="order-title">Заказ #{{ order.id }}</h3>
              <div class="order-sub">Детали заказа и управление</div>
            </div>
          </div>

          <div class="actions">
            <Link :href="route('admin.orders.index')" class="btn btn-back">← Назад к списку</Link>
            <button class="btn btn-delete ms-2" @click.prevent="deleteOrder">Удалить заказ</button>
          </div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="fas fa-id-card"></i> <span class="order-label">ID</span></div>
          <div class="order-value">{{ order.id }}</div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="far fa-calendar-alt"></i> <span class="order-label">Дата оформления</span></div>
          <div class="order-value">{{ formatDate(order.created_at ?? order.createdAt ?? order.created) }}</div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="fas fa-user"></i> <span class="order-label">Имя</span></div>
          <div class="order-value">{{ order.name ?? '—' }}</div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="fas fa-phone"></i> <span class="order-label">Телефон</span></div>
          <div class="order-value">{{ order.phone ?? '—' }}</div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="fas fa-envelope"></i> <span class="order-label">Email</span></div>
          <div class="order-value">{{ order.email ?? '—' }}</div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="fas fa-user-circle"></i> <span class="order-label">Пользователь</span></div>
          <div class="order-value">
            <Link v-if="order.user" :href="route('admin.user.show', order.user.id)">{{ order.user.id }}</Link>
            <span v-else>—</span>
          </div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="far fa-comment"></i> <span class="order-label">Комментарий</span></div>
          <div class="order-value">{{ order.comment ?? '—' }}</div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="fas fa-shopping-cart"></i> <span class="order-label">Товары</span></div>
          <div class="order-value">
            <div class="order-products">
              <div v-for="item in (order.items || [])" :key="item.id ?? item.product_id ?? item.title" class="order-product-item">
                <Link v-if="(item.product_id || item.id)" :href="`/admin/products/${item.product_id ?? item.id}`" class="product-link">{{ item.title ?? item.name ?? item.product_title ?? 'Товар' }}</Link>
                <span> — {{ item.qty ?? item.quantity ?? 1 }} × {{ formatMoney(item.price ?? item.unit_price ?? item.amount ?? 0) }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="order-row">
          <div class="order-left"><i class="fas fa-coins"></i> <span class="order-label">Сумма</span></div>
          <div class="order-value order-total">{{ formatMoney(order.total ?? order.amount ?? order.sum ?? 0) }}</div>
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
.show-inline-1{white-space:normal}
.show-inline-2{margin:0; padding-left:18px}
.show-inline-3{margin-bottom:6px}
</style>
