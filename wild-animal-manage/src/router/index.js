import Vue from 'vue'
import VueRouter from 'vue-router'
import login from '@/views/system/login/login'
import main from '@/views/layout/index'
import index from '@/views/system/index/index'
import rotation from '@/views/system/rotation/rotation'
import type from '@/views/system/type/type'
import animal from '@/views/system/animal/animal'
import suggest from '@/views/system/suggest/suggest'
import park from '@/views/system/park/park'
import route from '@/views/system/route/route'
import perform from '@/views/system/perform/perform'
import ticket from '@/views/system/ticket/ticket'
import order from '@/views/system/order/order'
import people from '@/views/system/people/people'
import blogType from '@/views/system/blog/blogType'
import blog from '@/views/system/blog/blog'
import admin from '@/views/system/user/admin'
import user from '@/views/system/user/user'
import manage from '@/views/system/user/manage'
import breeder from '@/views/system/user/breeder'
import doctor from '@/views/system/user/doctor'
import finance from '@/views/system/user/finance'
import center from '@/views/system/center/center'
import error403 from '@/views/error/403'
import error404 from '@/views/error/404'

Vue.use(VueRouter)

const routes = [
  {
    path: '/login',
    name: '登陆',
    component: login,
  },
  {
    path: '/403',
    name: '403',
    component: error403,
  },
  {
    path: '/404',
    name: '404',
    component: error404,
  }
]

// 防止连续点击多次路由报错
let routerPush = VueRouter.prototype.push;
let routerReplace = VueRouter.prototype.replace;
// push
VueRouter.prototype.push = function push(location) {
  return routerPush.call(this, location).catch(err => err)
}
// replace
VueRouter.prototype.replace = function push(location) {
  return routerReplace.call(this, location).catch(err => err)
}

const router = new VueRouter({
  mode: 'history',
  routes,
})

export default router
