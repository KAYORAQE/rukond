<script setup>
import PublicLayout from '../../Layouts/PublicLayout.vue'
import '/assets/css/style.css'
</script>

<template>
    <PublicLayout>
        <main class="notfound-page d-flex align-items-center justify-content-center">
            <div class="notfound-inner text-center">
                <div class="notfound-image mb-4">
                    <img src="/assets/images/error/error.png" alt="Not found" />
                </div>

                <h1 class="notfound-title">Упс! Такой страницы нет</h1>
                <p class="notfound-text">
                    Возможно, она была слишком вкусной и её съели
                </p>

                <div class="mt-4">
                    <button
                        class="btn-home"
                        @click.prevent="$inertia.visit('/')"
                    >
                        Вернуться на главную
                    </button>
                </div>
            </div>
        </main>
    </PublicLayout>
</template>

<style scoped>

</style>
