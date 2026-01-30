/**
 * 引入Vue核心功能createApp方法，用于创建Vue应用实例
 */
import { createApp } from 'vue'
/**
 * 引入项目的全局样式文件
 */
import './style.css'
/**
 * 引入根组件App.vue，这是整个应用的入口组件
 */
import App from './App.vue'
/**
 * 引入Element Plus UI组件库
 */
import ElementPlus from 'element-plus'
/**
 * 引入Element Plus的样式文件，确保其组件样式正确显示
 */
import 'element-plus/dist/index.css'

/**
 * 创建Vue应用实例
 * 将根组件App传入createApp方法
 */
const app = createApp(App)
/**
 * 注册Element Plus插件，使其在全局可用
 */
app.use(ElementPlus)
/**
 * 挂载Vue应用到DOM中的#app节点上
 * 这是应用的启动点，Vue会接管这个节点及其子节点
 */
app.mount('#app')


