import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    // 默认打开浏览器
    open: true,
// 服务器配置项
    host: '127.0.0.1',  // 监听所有可用的网络接口
    port: 3000       // 服务器监听端口号
  }
})
