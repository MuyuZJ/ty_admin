// 引入Vue组件
import Vue from 'vue'

// 引入JsCookie 后端返回的token以cookie形式储存在浏览器中 （之前在localstorage中）
import Cookies from 'js-cookie'

// 重置样式
import 'normalize.css/normalize.css' // a modern alternative to CSS resets

// 引入element-ui
import Element from 'element-ui'
import './styles/element-variables.scss'

// 全局样式
import '@/styles/index.scss'

// 引入APP组件
import App from './App'
// 引入状态管理组件
import store from './store'
// 引入路由组件
import router from './router'

// 引入自封装库
import './icons' // 图标
import './permission' // 权限控制
import './utils/error-log' // 错误记录

// 全局过滤器
import * as filters from './filters'

/**
 * 如果你不想使用 mock-server 而是想使用 MockJs 来模拟 API 你可以执行: mockXHR()
 * 当前在生产环境中将使用 MockJs, 上线前请务必移除它！! !
 *
 * npm run dev --> development 开发环境
 * npm run build --> production 生产环境
 */
if (process.env.NODE_ENV === 'production') {
  const { mockXHR } = require('../mock')
  mockXHR()
}

Vue.use(Element, {
  size: Cookies.get('size') || 'medium' // 设置element-ui全局大小
})

// 注册全局过滤器
Object.keys(filters).forEach(key => {
  Vue.filter(key, filters[key])
})

// 关闭生产环境下的提示
Vue.config.productionTip = false

// 构建实例
new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})
