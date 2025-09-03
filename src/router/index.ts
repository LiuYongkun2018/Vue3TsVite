import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/reactivity',
    name: 'Reactivity',
    component: () => import('@/views/ReactivityDemo.vue')
  },
  {
    path: '/composition',
    name: 'Composition',
    component: () => import('@/views/CompositionDemo.vue')
  },
  {
    path: '/lifecycle',
    name: 'Lifecycle',
    component: () => import('@/views/LifecycleDemo.vue')
  },
  {
    path: '/components',
    name: 'Components',
    component: () => import('@/views/ComponentsDemo.vue')
  },
  {
    path: '/computed-watch',
    name: 'ComputedWatch',
    component: () => import('@/views/ComputedWatchDemo.vue')
  },
  {
    path: '/directives',
    name: 'Directives',
    component: () => import('@/views/DirectivesDemo.vue')
  },
  {
    path: '/pinia',
    name: 'Pinia',
    component: () => import('@/views/PiniaDemo.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
