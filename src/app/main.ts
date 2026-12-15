import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { setupPinia } from './providers'
import './styles/main.css'

const app = createApp(App)

// Pinia має бути підключена до router: guards використовують store
app.use(setupPinia())
app.use(router)

app.mount('#app')
