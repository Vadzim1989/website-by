import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL || '/'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../pages/Main.vue'),
    },
    {
      path: '/stacks',
      name: 'stacks',
      component: () => import('../pages/Stacks.vue'),
    },
    {
      path: '/cases',
      name: 'cases',
      component: () => import('../pages/Cases.vue'),
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../pages/Projects.vue'),
    },
    {
      path: '/contacts',
      name: 'contacts',
      component: () => import('../pages/Contacts.vue'),
    },
  ],
})

export default router
