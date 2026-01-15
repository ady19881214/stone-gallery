import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index' // 明确指向 index 文件
import './style.css'

console.log('App 启动中...')

const app = createApp(App)

try {
  app.use(router)
  console.log('Router 插件已注入')
} catch (e) {
  console.error('Router 注入失败:', e)
}

app.mount('#app')
console.log('Mount 已执行')