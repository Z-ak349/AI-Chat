import { createRouter, createWebHistory } from 'vue-router'

import  routes  from './routers'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
// 注册全局前置守卫
// router.beforeEach((to, from, next) => {
//   // 1. 检查目标路由是否需要登录权限
//   const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
//   // 2. 获取登录状态（此处逻辑需根据你的实际认证机制替换）
//   const isLoggedIn = localStorage.getItem('token')
  
//   if (requiresAuth && !isLoggedIn) {
//     // 用户未登录且页面需要权限，则跳转到登录页
//     next('/login')
//   } else {
//     // 满足条件，允许继续导航
//     next()
//   }
// })
export default router
