<script setup>
import { useForm, Head } from '@inertiajs/inertia-vue3'
import { ref } from 'vue'

const status = ref(null)
const form = useForm()

async function resend() {
  form.post(route('verification.send'), {
    onSuccess: () => {
      status.value = 'Ссылка для подтверждения отправлена повторно.'
    },
  })
}
</script>

<template>
  <Head title="Проверьте почту" />

  <div class="flex justify-center items-center min-h-screen bg-gray-50">
    <div class="bg-white rounded-xl shadow-lg p-10 w-full max-w-md text-center">
      <div class="mb-6">
        <h1 class="text-2xl font-bold mb-2">Подтвердите ваш email</h1>
        <p class="text-gray-600">
          Спасибо за регистрацию! Пожалуйста, перейдите по ссылке в письме для подтверждения.
        </p>
      </div>

      <div class="mb-6">
        <p class="text-gray-500 mb-4">Если письмо не пришло, вы можете отправить ссылку повторно:</p>
        <button class="btn w-full py-3 text-white font-semibold hover:opacity-90 transition" @click.prevent="resend">
          Отправить ссылку повторно
        </button>
      </div>

      <div v-if="status" class="text-green-600 font-medium">
        {{ status }}
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
