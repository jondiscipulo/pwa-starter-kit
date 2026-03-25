// src/app/router/index.ts
import { createRouter, createWebHashHistory } from "vue-router"

const routes = [
    {
        path: "/",
        name: "home",
        component: () => import("@/modules/home/views/Home.vue")
    },
    {
        path: "/about",
        name: "about",
        component: () => import("@/modules/home/views/About.vue")
    },
    {
        path: "/credits",
        name: "credits",
        component: () => import("@/modules/home/views/Credits.vue")
    }


]

export const router = createRouter({
    history: createWebHashHistory(),
    routes,
})
