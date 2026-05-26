<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue';
import '/assets/css/style.css';
import { onMounted, ref } from 'vue';
import { usePage } from '@inertiajs/inertia-vue3';
import axios from 'axios';

const orders = ref([]);
const loading = ref(true);
const error = ref('');

function formatMoney(val) {
  if (val === null || val === undefined || val === '') return '';
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
  return (n % 1 === 0 ? n : n.toFixed(2)) + ' ₽';
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    // Assume MySQL datetime string like '2023-01-01 12:00:00'
    // Treat as UTC, then convert to local ru-RU
    const utcDate = new Date(dateStr + 'Z'); // Append Z to treat as UTC
    return utcDate.toLocaleString('ru-RU', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (e) {
    return dateStr;
  }
}

function repeatOrder(order) {
  if (!confirm('Добавить товары из этого заказа в корзину?')) return;
  // Add items to cart (assuming cart is in localStorage)
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  order.items.forEach(item => {
    const existing = cart.find(c => c.id == item.product_id);
    if (existing) {
      existing.qty = (existing.qty || 1) + (item.qty || 1);
    } else {
      cart.push({
        id: item.product_id,
        title: item.title,
        price: item.price,
        qty: item.qty || 1,
      });
    }
  });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Товары добавлены в корзину');
  // Optionally redirect to cart
  window.location.href = '/cart';
}

onMounted(() => {
  // Orders are passed via props
  const props = usePage().props.value;
  orders.value = props.orders || [];
  loading.value = false;
});
</script>

<template>
  <Head title="Мои заказы" />
  <PublicLayout>
    <div class="container mt-4">
      <h1>Мои заказы</h1>

      <div v-if="loading">Загрузка заказов...</div>
      <div v-if="error" class="alert alert-danger">{{ error }}</div>

      <div v-if="!loading && orders.length === 0" class="alert alert-info">
        У вас пока нет заказов.
      </div>

      <div v-for="order in orders" :key="order.id" class="card mb-3">
        <div class="card-header">
          <strong>Заказ #{{ order.id }}</strong> от {{ formatDate(order.created_at) }}
          <span class="float-right">{{ formatMoney(order.total) }}</span>
        </div>
        <div class="card-body">
          <p><strong>Имя:</strong> {{ order.name }}</p>
          <p><strong>Телефон:</strong> {{ order.phone }}</p>
          <p><strong>Email:</strong> {{ order.email }}</p>
          <p v-if="order.comment"><strong>Комментарий:</strong> {{ order.comment }}</p>

          <h5>Товары:</h5>
          <ul class="list-group mb-3">
            <li v-for="item in order.items" :key="item.id" class="list-group-item d-flex justify-content-between">
              <span class="product-title">{{ item.title }} (x{{ item.qty }})</span>
              <span>{{ formatMoney(item.subtotal) }}</span>
            </li>
          </ul>

          <button class="btn btn-primary" @click="repeatOrder(order)">Повторить заказ</button>
        </div>
      </div>
    </div>
  </PublicLayout>
</template>