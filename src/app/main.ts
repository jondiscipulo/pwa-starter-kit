import { createApp } from "vue"
import { router } from "@/app/router"
import { pinia } from "@/app/store"
import App from "@/App.vue"
import "@/assets/tailwind.css"

const app = createApp(App)

app.use(router)
app.use(pinia)
app.mount("#app")
