import type { VitePWAOptions } from "vite-plugin-pwa";

const pwaConfig: Partial<VitePWAOptions> = {
    registerType: "autoUpdate",
    manifest: {
        name: process.env.VITE_APP_NAME || "PWA Starter",
        short_name: process.env.VITE_APP_SHORT_NAME || "PWAStart",
        start_url: "/",
        display: "standalone",
        theme_color: "#ffffff",
        background_color: "#ffffff",
        icons: [
            {
                src: "/icons/android-chrome-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icons/android-chrome-512x512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    },
};

export default pwaConfig;