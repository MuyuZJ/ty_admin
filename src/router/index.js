import Vue from 'vue'
import Router from 'vue-router'
/* Layout */
import Layout from '@/layout'

Vue.use(Router)

/* Router Modules */
// import componentsRouter from './modules/components'
// import chartsRouter from './modules/charts'
// import tableRouter from './modules/table'
// import nestedRouter from './modules/nested'

/**
 * 注意：子菜单仅在路由 children.length >= 1 时出现
 * 详情请参阅：https://panjiachen.github.io/vue-element-admin-site/guide/essentials/router-and-nav.html
 *
 * hidden: true                    如果设置为 true，则该项目不会显示在侧边栏（默认为 false）
 * alwaysShow: true                如果设置为 true，则始终显示根菜单 如果未设置 alwaysShow，则当该项拥有超过一个子路由时，它将变为嵌套模式，否则不显示根菜单
 * redirect: noRedirect            如果设置为 noRedirect，则不会在面包屑中重定向
 * name:'router-name'              名称用于 <keep-alive>（必须设置!!!）
 * meta : {
 *   roles: ['admin','editor']     控制页面角色（可以设置多个角色）
 *   title: 'title'                侧边栏和面包屑中显示的名称（建议设置）
 *   icon: 'svg-name'/'el-icon-x'  侧边栏中显示的图标
 *   noCache: true                 如果设置为 true，则页面不会被缓存（默认为 false）
 *   affix: true                   如果设置为 true，则标签将固定在 tags-view 中
 *   breadcrumb: false             如果设置为 false，则该项将在面包屑中隐藏（默认为 true）
 *   activeMenu: '/example/list'   如果设置为路径，则侧边栏将高亮显示你设置的路径
 * }
 */

// 静态路由 所有用户都可以访问
export const constantRoutes = [
  // 重定向页面
  {
    path: '/redirect',
    component: Layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect/index')
      }
    ]
  },
  // 登录页面
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true
  },
  // OAuth登录流程
  {
    path: '/auth-redirect',
    component: () => import('@/views/login/auth-redirect'),
    hidden: true
  },
  // 404页面 资源未找到
  {
    path: '/404',
    component: () => import('@/views/error-page/404'),
    hidden: true
  },
  // 401 未提供有效的身份验证凭据，无法访问请求的资源
  {
    path: '/401',
    component: () => import('@/views/error-page/401'),
    hidden: true
  },
  // 主页
  {
    path: '/',
    component: Layout,
    redirect: '/index',
    children: [
      {
        path: '/index',
        component: () => import('@/views/dashboard/index'),
        name: '首页',
        meta: { title: '首页', icon: 'dashboard', affix: true }
      }
    ]
  },

  // 个人简介
  {
    path: '/profile',
    component: Layout,
    name: '个人资料',
    hidden: true,
    children: [
      {
        path: 'index',
        component: () => import('@/views/profile/index'),
        name: '个人信息',
        meta: { title: '个人信息', noCache: true }
      }
    ]
  }

]

// 动态路由 具有权限的用户才可以访问
export const asyncRoutes = [
  // 权限管理
  {
    path: '/permission',
    component: Layout,
    redirect: '/permission/page',
    alwaysShow: true, // will always show the root menu
    name: 'Permission',
    meta: {
      title: 'Permission',
      icon: 'lock',
      roles: ['admin', 'editor'] // you can set roles in root nav
    },
    children: [
      {
        path: 'page',
        component: () => import('@/views/permission/page'),
        name: 'PagePermission',
        meta: {
          title: 'Page Permission',
          roles: ['admin'] // or you can only set roles in sub nav
        }
      },
      {
        path: 'directive',
        component: () => import('@/views/permission/directive'),
        name: 'DirectivePermission',
        meta: {
          title: 'Directive Permission'
          // if you do not set roles, means: this page does not require permission
        }
      },
      {
        path: 'role',
        component: () => import('@/views/permission/role'),
        name: 'RolePermission',
        meta: {
          title: 'Role Permission',
          roles: ['admin']
        }
      }
    ]
  },
  // 图标管理
  {
    path: '/icon',
    component: Layout,
    children: [
      {
        path: 'index',
        component: () => import('@/views/icons/index'),
        name: 'Icons',
        meta: { title: 'Icons', icon: 'icon', noCache: true }
      }
    ]
  },

  // 错误页面 保留
  {
    path: '/error',
    component: Layout,
    redirect: 'noRedirect',
    name: 'ErrorPages',
    hidden: true,
    meta: {
      title: 'Error Pages',
      icon: '404'
    },
    children: [
      {
        path: '401',
        component: () => import('@/views/error-page/401'),
        name: 'Page401',
        meta: { title: '401', noCache: true }
      },
      {
        path: '404',
        component: () => import('@/views/error-page/404'),
        name: 'Page404',
        meta: { title: '404', noCache: true }
      }
    ]
  },
  // 错误记录页面
  {
    path: '/error-log',
    component: Layout,
    children: [
      {
        path: 'log',
        component: () => import('@/views/error-log/index'),
        name: 'ErrorLog',
        hidden: true,
        meta: { title: 'Error Log', icon: 'bug' }
      }
    ]
  },
  // 设备管理
  {
    path: '/device',
    component: Layout,
    redirect: '/device/device-list',
    name: 'Device',
    meta: {
      title: '设备模块',
      icon: 'excel'
    },
    children: [
      {
        path: '/device/device-list',
        component: () => import('@/views/device/device-list.vue'),
        name: 'DeviceList',
        meta: { title: '设备列表' }
      }, {
        path: '/device/device-management',
        component: () => import('@/views/device/device-management.vue'),
        name: 'DeviceManagement',
        meta: { title: '设备管理' }
      }
    ]
  },
  // 人员管理
  {
    path: '/people',
    component: Layout,
    redirect: '/people/people-list',
    name: 'People',
    meta: {
      title: '人员模块',
      icon: 'peoples'
    },
    children: [
      {
        path: '/people/people-list',
        component: () => import('@/views/people/people-list.vue'),
        name: 'PeopleList',
        meta: { title: '人员列表' }
      }, {
        path: '/people/people-management',
        component: () => import('@/views/people/people-management.vue'),
        name: 'PeopleManagement',
        meta: { title: '人员管理' }
      }
    ]
  },

  // 404 page must be placed at the end !!!
  { path: '*', redirect: '/404', hidden: true }
]

const createRouter = () => new Router({
  // mode: 'history', // require service support
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes
})

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
