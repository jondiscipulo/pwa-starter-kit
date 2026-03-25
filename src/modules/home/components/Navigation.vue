// src/modules/home/views/Home.vue
<script setup lang="ts">
import { router } from '@/app/router';


</script>

<template>
    <!-- <RouterLink to="/"
            class="border-3 border-gray-400 shadow-md shadow-gray-300 rounded-xl bg-white flex-1 items-center justify-between text-center"">
            <h1 class="text-3xl text-center">Home</h1>
        </RouterLink>
        <RouterLink to="/about"
            class="flex-1 items-center border-3 border-gray-400 shadow-md shadow-gray-300 m-8 p-8 rounded-xl bg-white">
            <h1 class="text-3xl text-center">About</h1>
        </RouterLink>
        <RouterLink to="/credits"
            class="flex-1 items-center border-3 border-gray-400 shadow-md shadow-gray-300 m-8 p-8 rounded-xl bg-white">
            <h1 class="text-3xl text-center">Credits</h1>
        </RouterLink> -->
    <section name="navigation" class="fixed bottom-0 left-0 right-0 pb-4 flex flex-row gap-2 mx-2 md:mx-auto md:w-lg">
        <RouterLink to="/"
            class="hover:bg-sky-200 border-3 border-gray-400 shadow-md shadow-gray-300 rounded-xl bg-white flex-1 items-center justify-between">
            <h1 class="flex flex-row flex-1 justify-center items-center text-3xl h-24">Home</h1>
        </RouterLink>
        <RouterLink to="/about"
            class="hover:bg-sky-200 border-3 border-gray-400 shadow-md shadow-gray-300 rounded-xl bg-white flex-1 items-center justify-between">
            <h1 class="flex flex-row flex-1 justify-center items-center text-3xl h-24">About</h1>
        </RouterLink>
        <RouterLink to="/credits"
            class="hover:bg-sky-200 border-3 border-gray-400 shadow-md shadow-gray-300 rounded-xl bg-white flex-1 items-center justify-between">
            <h1 class="flex flex-row flex-1 justify-center items-center text-3xl h-24">Credits</h1>
        </RouterLink>
    </section>
</template>

<style scoped></style>
