// src/modules/home/views/Home.vue
<script setup lang="ts">

const name: string = import.meta.env.VITE_APP_NAME

</script>

<template>
    <div class="flex flex-col w-screen">
        <section
            class="border-3 border-gray-400 shadow-md shadow-gray-300 m-2 p-8 rounded-xl bg-white md:w-lg md:mx-auto">
            <h1 class="text-3xl text-center">Home</h1>
        </section>
        <section>
            <div class="text-md md:max-w-lg p-2 mx-auto w-screen">Welcome to {{ name }}</div>
        </section>
    </div>
</template>

<style scoped></style>
