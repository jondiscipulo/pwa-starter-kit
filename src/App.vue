<script setup lang="ts">

import { RouterView } from "vue-router"
import Navigation from "@/modules/home/components/Navigation.vue"

</script>

<template>
    <div name="container" class="bg-mist-200 flex flex-col h-screen w-screen overflow-hidden">
        <RouterView />
    </div>
    <section name="navigation">
        <Navigation />
    </section>
</template>

<style scoped>
/* optional styling */
</style>
