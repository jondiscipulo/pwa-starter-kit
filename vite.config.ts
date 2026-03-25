// vite.config.ts
import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import tailwindcss from "@tailwindcss/vite"
import path from "path"

import { VitePWA } from "vite-plugin-pwa"
import pwaConfig from "./config/webmanifest"

export default defineConfig({
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    plugins: [
        vue(),
        tailwindcss(),
        VitePWA(pwaConfig, workboxConfig),
    ],
    build: {
        sourcemap: false,
        cssMinify: 'lightningcss',
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true
            }
        },
        rollupOptions: {
            output: {
                manualChunks: {
                    'VendorVue': ['vue'],
                    'VendorVueRouter': ['vue-router'],
                    'VendorPinia': ['pinia'],
                    'VendorIDB': ['idb']
                }
            }
        },

    },
    server: {
        host: true,
        allowedHosts: [
            'localhost'
        ],
    },
    preview: {
        host: true,
        allowedHosts: [
            'localhost'
        ]
    }
})
