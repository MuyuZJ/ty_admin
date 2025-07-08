import router from './router'
import store from './store'
import { Message } from 'element-ui'
// 进度条
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
// 从Cookie中获取Token
import { getToken } from '@/utils/auth'
// 获得页面名称
import getPageTitle from '@/utils/get-page-title'

// 配置进度条
NProgress.configure({ showSpinner: false })

// 配置白名单 无需权限即可访问的路由
const whiteList = ['/login', '/auth-redirect']

// 全局路由守卫
router.beforeEach(async(to, from, next) => {
  // 开启进度条
  NProgress.start()

  // 设置页面标题
  document.title = getPageTitle(to.meta.title)

  // 确认用户是否已经登录 已登录的用户在Cookie中存储有token
  const hasToken = getToken()

  if (hasToken) {
    if (to.path === '/login') {
      // 如果用户已登录则直接跳转到首页
      next({ path: '/' })
      NProgress.done() // hack: https://github.com/PanJiaChen/vue-element-admin/pull/2939
    } else {
      /*
        登录 获取用户权限信息 步骤:
        1. login请求 获得用户对应的token
        2. 根据token 查询用户信息 (包括角色、权限) 存储在vuex中
        3. 根据存储的用户信息动态生成路由等
       */

      // 确认用户是否拥有权限 信息存储在vuex中 根据用户权限动态生成路由
      const hasRoles = store.getters.roles && store.getters.roles.length > 0
      if (hasRoles) {
        next()
      } else {
        try {
          // 获得用户信息
          // note: roles must be a object array! such as: ['admin'] or ,['developer','editor']
          const { roles } = await store.dispatch('user/getInfo')

          // 基于用户权限动态生成路由
          const accessRoutes = await store.dispatch('permission/generateRoutes', roles)

          // 添加动态路由
          router.addRoutes(accessRoutes)

          // hack method to ensure that addRoutes is complete
          // set the replace: true, so the navigation will not leave a history record
          next({ ...to, replace: true })
          // next()
        } catch (error) {
          // remove token and go to login page to re-login
          await store.dispatch('user/resetToken')
          Message.error(error || 'Has Error')
          next(`/login?redirect=${to.path}`)
          NProgress.done()
        }
      }
    }
  } else {
    /* Token不存在 */
    if (whiteList.indexOf(to.path) !== -1) {
      // 如果访问目标在白名单中则直接访问
      next()
    } else {
      // 没有权限 访问其他页面 则直接跳转到登录页面
      next(`/login?redirect=${to.path}`)
      NProgress.done()
    }
  }
})

// 全局后置路由守卫
router.afterEach(() => {
  // 结束进度条
  NProgress.done()
})
