import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import 'virtual:svg-icons-register' // 引入 SVG 注册模块[reference:11]
const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
