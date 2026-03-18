import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import HomeView from '../views/HomeView.vue'
import FeedView from '../views/FeedView.vue'

const routes = [
  {
    path: '/login',
    component: LoginView,
  },
  {
    path: '/home',
    component: HomeView,
  },
  {
    path: '/',
    name: 'feed',
    component: FeedView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
