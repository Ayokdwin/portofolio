import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ProjectView from '@/views/ProjectView.vue'
import ExperienceView from '@/views/ExperienceView.vue'
import SkillView from '@/views/SkillView.vue'

const BASE_TITLE = 'Ayok Dwi Nugroho'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: `${BASE_TITLE} — Fullstack Developer` }
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
    meta: { title: `About — ${BASE_TITLE}` }
  },
  {
    path: '/project',
    name: 'project',
    component: ProjectView,
    meta: { title: `Projects — ${BASE_TITLE}` }
  },
  {
    path: '/experience',
    name: 'experience',
    component: ExperienceView,
    meta: { title: `Experience — ${BASE_TITLE}` }
  },
  {
    path: '/skill',
    name: 'skill',
    component: SkillView,
    meta: { title: `Skills — ${BASE_TITLE}` }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes
})

router.afterEach((to) => {
  document.title = to.meta?.title || `${BASE_TITLE} — Portfolio`
})

export default router
