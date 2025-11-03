import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Modes from '@/views/ModeSelector.vue'
import ToddlersConfig from '@/views/ToddlersConfig.vue'
import ArithmeticConfig from '@/views/ArithmeticConfig.vue'
import InfiniteConfig from '@/views/InfiniteConfig.vue'
import ToddlerPlay from '@/views/play/ToddlerPlay.vue'
import ArithmeticPlay from '@/views/play/ArithmeticPlay.vue'
import InfiniteRace from '@/views/play/InfiniteRace.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/modes',
      name: 'mode',
      component: Modes,
    },
    {
      path: '/mode/toddlers',
      name: 'toddler config',
      component: ToddlersConfig,
    },
    {
      path: '/mode/arithmetic-mania',
      name: 'arithmetic mania',
      component: ArithmeticConfig,
    },
    {
      path: '/mode/infinite-race',
      name: 'infinite race',
      component: InfiniteConfig,
    },
    { path: "/play/toddlers", component: ToddlerPlay },
    { path: "/play/arithmetic-mania", component: ArithmeticPlay },
    { path: "/play/infinite-race", component: InfiniteRace },
  ],
})

export default router
