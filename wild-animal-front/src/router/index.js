import Vue from 'vue'
import VueRouter from 'vue-router'
import login from '@/views/login/login'
import register from '@/views/register/register'
import forget from '@/views/forget/forget'
import index from '@/views/index/index'
import animal from '@/views/animal/animal'
import animalInfo from '@/views/animal/animalInfo'
import breeder from '@/views/breeder/breeder'
import breederInfo from '@/views/breeder/breederInfo'
import route from '@/views/route/route'
import routeInfo from '@/views/route/routeInfo'
import perform from '@/views/perform/perform'
import performInfo from '@/views/perform/performInfo'
import reservation from '@/views/reservation/reservation'
import reservationInfo from '@/views/reservation/reservationInfo'
import suggest from '@/views/suggest/suggest'
import blog from '@/views/blog/blog'
import blogInfo from '@/views/blog/blogInfo'
import about from '@/views/about/about'
import center from '@/views/center/center'
import error404 from '@/views/error/error404'

Vue.use(VueRouter)


const routes = [
  {
    path: '/',
    name: 'index',
    component: index
  },
  {
    path: '/animal',
    name: 'animal',
    component: animal
  },
  {
    path: '/animalInfo',
    name: 'animalInfo',
    component: animalInfo
  },
  {
    path: '/breeder',
    name: 'breeder',
    component: breeder
  },
  {
    path: '/breederInfo',
    name: 'breederInfo',
    component: breederInfo
  },
  {
    path: '/route',
    name: 'route',
    component: route
  },
  {
    path: '/routeInfo',
    name: 'routeInfo',
    component: routeInfo
  },
  {
    path: '/perform',
    name: 'perform',
    component: perform
  },
  {
    path: '/performInfo',
    name: 'performInfo',
    component: performInfo
  },
  {
    path: '/reservation',
    name: 'reservation',
    component: reservation
  },
  {
    path: '/reservationInfo',
    name: 'reservationInfo',
    component: reservationInfo
  },
  {
    path: '/suggest',
    name: 'suggest',
    component: suggest
  },
  {
    path: '/blog',
    name: 'blog',
    component: blog
  },
  {
    path: '/blogInfo',
    name: 'blogInfo',
    component: blogInfo
  },
  {
    path: '/about',
    name: 'about',
    component: about
  },
  {
    path: '/center',
    name: 'center',
    component: center
  },
  {
    path: '/login',
    name: 'login',
    component: login
  },
  {
    path: '/register',
    name: 'register',
    component: register
  },
  {
    path: '/forget',
    name: 'forget',
    component: forget
  },
  {
    path: '/404',
    name: '404',
    component: error404,
  },
  { 
    path: '/:pathMatch(.*)',
    redirect: '/404'
  },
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
  routes
})

export default router
