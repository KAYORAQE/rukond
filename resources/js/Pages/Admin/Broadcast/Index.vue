<script setup>
import MainLayout from '../../../Layouts/MainLayout.vue';
import { Head, Link } from '@inertiajs/inertia-vue3';
import { Inertia } from '@inertiajs/inertia';

const props = defineProps({
  broadcasts: Array,
    subscribers: {
        type: Array,
        default: () => []
    }
});

function formatDate(dt) {
  if (!dt) return '';
  try {
    const d = new Date(dt);
    return d.toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return dt;
  }
}

function deleteSubscriber(id) {
  if (!confirm('Удалить подписчика?')) return;
  Inertia.delete(route('admin.broadcast.subscriber.delete', id));
}

function deleteBroadcast(id) {
  if (!confirm('Удалить рассылку?')) return;
  Inertia.delete(route('admin.broadcast.delete', id));
}
</script>

<template>
  <Head title="Рассылки" />
  <MainLayout>
    <div class="p-4">
      <section class="content-header">
        <h1 class="admin-title">Рассылки</h1>
      </section>

      <section class="content">
        <div class="row admin-two-col">
          <!-- Subscribers column -->
          <div class="col-md-6 mb-3">
            <div class="content">
              <div class="content-top d-flex align-items-center justify-content-between">
                <div class="section-left">
                  <div class="section-icon blue"><i class="fas fa-users"></i></div>
                  <div>
                    <h3 class="section-title">Список подписчиков</h3>
                    <div class="section-sub">Подписчики на рассылки</div>
                  </div>
                </div>
                <div class="section-actions">
                  <Link :href="route('admin.broadcast.create')" class="btn--add">+ Создать рассылку</Link>
                </div>
              </div>
              <div class="content-body table-responsive p-0">
                <table class="table table-hover text-nowrap">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Email</th>
                      <th>Подписан</th>
                      <th class="actions-td"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="s in subscribers || []" :key="s.id">
                      <td class="align-middle">{{ s.id }}</td>
                      <td class="align-middle">{{ s.email }}</td>
                      <td class="align-middle">{{ formatDate(s.created_at) }}</td>
                      <td class="align-middle actions-td">
                        <div class="actions-group"><button class="btn-sm delete" @click="deleteSubscriber(s.id)">Удалить</button></div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Broadcasts column -->
          <div class="col-md-6 mb-3">
            <div class="content">
              <div class="content-top d-flex align-items-center justify-content-between">
                <div class="section-left">
                  <div class="section-icon yellow"><i class="fas fa-bullhorn"></i></div>
                  <div>
                    <h3 class="section-title">Рассылки</h3>
                    <div class="section-sub">Управление письмами и рассылками</div>
                  </div>
                </div>
                <div class="section-actions"></div>
              </div>
              <div class="content-body table-responsive p-0">
                <table class="table table-hover text-nowrap">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Заголовок</th>
                      <th class="actions-td"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="b in broadcasts" :key="b.id">
                      <td class="align-middle">{{ b.id }}</td>
                      <td class="align-middle"><Link :href="route('admin.broadcast.show', b.id)">{{ b.title }}</Link></td>
                      <td class="align-middle actions-td">
                        <div class="actions-group"><button class="btn-sm delete" @click="deleteBroadcast(b.id)">Удалить</button></div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<style scoped>

</style>
