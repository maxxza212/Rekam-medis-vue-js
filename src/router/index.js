import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import PatientsView from '../views/PatientsView.vue'
import DoctorsView from '../views/DoctorsView.vue'
import MedicalRecordsView from '../views/MedicalRecordsView.vue'
import SettingsView from '../views/SettingsView.vue'

const routes = [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView },
    {
        path: '/dashboard',
        component: DashboardView,
        meta: { requiresAuth: true }
    },
    { path: '/patients', component: PatientsView, meta: { requiresAuth: true } },
    { path: '/doctors', component: DoctorsView, meta: { requiresAuth: true } },
    { path: '/records', component: MedicalRecordsView, meta: { requiresAuth: true } },
    { path: '/settings', component: SettingsView, meta: { requiresAuth: true } }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const isAuthenticated = localStorage.getItem('auth')
    if (to.meta.requiresAuth && !isAuthenticated) next('/login')
    else next()
})

export default router
