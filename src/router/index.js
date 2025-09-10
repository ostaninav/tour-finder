// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useTourStore } from '@/stores/useTourStore'

// Страницы
const Login = () => import('../pages/Login.vue')
const TourSearch = () => import('../pages/TourSearch.vue')
const MyTours = () => import('../pages/MyTours.vue')
const AddTour = () => import('../pages/AddTour.vue')

// Создаём маршруты
const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login, meta: { requiresAuth: false, title: 'Вход' } },

  {
    path: '/tours',
    meta: { requiresAuth: true },
    children: [
      { path: 'search', component: TourSearch, meta: { title: 'Поиск туров' } },
      { path: 'my', component: MyTours, meta: { title: 'Купленные туры' } }
    ]
  },

  {
    path: '/admin',
    meta: { requiresAuth: true },
    children: [
      { path: 'add-tour', component: AddTour, meta: { title: 'Добавить тур', requiresAdmin: true } }
    ]
  }
]

// Создаём роутер
const router = createRouter({
  history: createWebHistory(),
  routes
})

// Глобальная навигационная защита
router.beforeEach((to) => {
  const store = useTourStore()

  // Если маршрут не требует авторизации — пропускаем
  if (to.meta.requiresAuth === false) return

  // Если пользователь не авторизован — на /login
  if (!store.isLoggedIn) return '/login'

  // Если маршрут требует админа, а у пользователя роль не admin — на /tours/search
  if (to.meta.requiresAdmin && !store.isAdmin) return '/tours/search'
})

export default router