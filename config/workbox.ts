import type { VitePWAOptions } from "vite-plugin-pwa";

const workboxConfig: Partial<VitePWAOptions> = {
    workbox: {
        runtimeCaching: [
            {
                urlPattern: ({ request }) => request.destination === 'script',
                handler: 'CacheFirst'
            },
            {
                urlPattern: ({ request }) => request.pathname.startsWith('/'),
                handler: 'NetworkFirst'
            },
            {
                urlPattern: ({ request }) => request.pathname.startsWith('/api/'),
                handler: 'NetworkOnly' // 👈 never cached, always online
            }
        ]
    }
};

export default pwaConfig;