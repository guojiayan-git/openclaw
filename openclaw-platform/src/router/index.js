import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store/index.js'

const routes = [
  // 登录注册路由
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register/index.vue'),
    meta: { title: '注册' }
  },
  // 主应用路由
  {
    path: '/',
    component: () => import('@/layout/MainLayout.vue'),
    redirect: '/task-center',
    children: [
      {
        path: 'task-center',
        name: 'TaskCenter',
        component: () => import('@/views/TaskCenter/index.vue'),
        meta: { title: '任务中心' }
      },
      {
        path: 'config-center',
        name: 'ConfigCenter',
        component: () => import('@/views/ConfigCenter/index.vue'),
        meta: { title: '配置中心' }
      },
      {
        path: 'role-position',
        name: 'RolePosition',
        component: () => import('@/views/RolePosition/index.vue'),
        meta: { title: '角色定位' }
      },
      {
        path: 'discipline',
        name: 'Discipline',
        component: () => import('@/views/Discipline/index.vue'),
        meta: { title: '纪律约束' }
      },
      {
        path: 'app-space',
        name: 'AppSpace',
        component: () => import('@/views/AppSpace/index.vue'),
        meta: { title: '应用空间' }
      },
      {
        path: 'assembly-space',
        name: 'AssemblySpace',
        component: () => import('@/views/AssemblySpace/index.vue'),
        meta: { title: '装配空间' }
      },
      // 个人信息路由
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/Profile/index.vue'),
        meta: { title: '个人信息' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - OpenClaw` : 'OpenClaw'
  
  // 登录注册页面不需要登录
  if (to.path === '/login' || to.path === '/register') {
    next()
    return
  }
  
  // 其他页面需要登录
  if (store.isLoggedIn.value) {
    next()
  } else {
    next('/login')
  }
})

export default router
