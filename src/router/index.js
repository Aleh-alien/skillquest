/**
 * Vue Router Configuration
 */
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'SkillQuest - Развивай навыки' },
  },
  {
    path: '/challenges',
    name: 'Challenges',
    component: () => import('@/views/ChallengesListView.vue'),
    meta: { title: 'Каталог челленджей' },
  },
  {
    path: '/challenges/:id',
    name: 'ChallengeDetail',
    component: () => import('@/views/ChallengeDetailView.vue'),
    props: true,
    meta: { title: 'Челлендж' },
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { title: 'Мой прогресс', requiresAuth: false },
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('@/views/AdminChallengesView.vue'),
    meta: { title: 'Управление квестами' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Страница не найдена' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
})

// Update page title
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'SkillQuest'
  next()
})

export default router
