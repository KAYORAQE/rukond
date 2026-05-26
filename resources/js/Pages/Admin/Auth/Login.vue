<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useForm, Head } from '@inertiajs/inertia-vue3'

// Form state
const form = useForm({ email: '', password: '' })
const processing = ref(false)
const errors = ref({})

async function submit() {
  processing.value = true
  errors.value = {}
  try {
    // send via axios to avoid relying on Inertia router initialization
    await axios.post(route('admin.login.attempt'), {
      email: form.email,
      password: form.password,
    })
    // on success redirect to admin dashboard
    window.location.href = route('admin.main.index')
  } catch (e) {
    if (e.response && e.response.status === 422) {
      // validation errors
      const serverErrors = e.response.data.errors || {}
      errors.value = mapServerErrors(serverErrors)
    } else if (e.response && e.response.data && e.response.data.message) {
      errors.value = { email: [mapServerFieldError('email', e.response.data.message)] }
    } else {
      console.error(e)
    }
  } finally {
    processing.value = false
  }
}

function mapServerFieldError(key, message) {
  const lower = String(message).toLowerCase()
  if (key === 'email') {
    if (lower.includes('unique') || lower.includes('already') || lower.includes('taken')) return 'Этот email уже используется'
    if (lower.includes('invalid') || lower.includes('email')) return 'Некорректный формат электронной почты'
    if (lower.includes('required')) return 'Введите email'
    if (lower.includes('доступ')) return 'У вас нет доступа в админ-панель'
    return 'Проверьте ваш email'
  }
  if (key === 'password') {
    if (lower.includes('min')) return 'Пароль должен быть не менее 8 символов'
    if (lower.includes('incorrect') || lower.includes('credentials') || lower.includes('невер') || lower.includes('не правильный')) return 'Неверный email или пароль'
    return 'Неверный пароль'
  }
  return message
}

function mapServerErrors(errors) {
  const result = {}
  Object.keys(errors || {}).forEach(key => {
    const value = errors[key]
    const arr = Array.isArray(value) ? value : [value]
    result[key] = arr.map(m => mapServerFieldError(key, m)).join(', ')
  })
  return result
}
</script>

<template>
  <Head title="Вход в админку" />

  <div class="auth-wrapper">
    <div class="auth-card">
      <h1 class="admin-title">Админ-панель</h1>
      <p class="subtitle">Вход в систему</p>

      <form @submit.prevent="submit">
        <div class="field">
          <label>Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="admin@example.com"
            autofocus
          />
          <span v-if="errors.email" class="error">
            {{ errors.email }}
          </span>
        </div>

        <div class="field">
          <label>Пароль</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            autocomplete="current-password"
            name="password"
          />
          <span v-if="errors.password" class="error">
            {{ errors.password }}
          </span>
        </div>

        <button :disabled="processing">
          {{ processing ? 'Вход...' : 'Войти' }}
        </button>
      </form>
    </div>
  </div>
</template>


<style scoped>

</style>
