<template>
  <v-app>
    <!-- Halaman Login -->
    <template v-if="isLoginPage">
      <router-view />
    </template>

    <!-- Layout utama -->
    <template v-else>
      <AppNavbar @toggle-sidebar="drawer = !drawer" @logout="handleLogout" />
      <AppSidebar v-model:drawer="drawer" />

      <v-main>
        <v-container fluid>
          <router-view />
        </v-container>
      </v-main>
    </template>
  </v-app>
</template>

<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppNavbar from './components/AppNavbar.vue'
import AppSidebar from './components/AppSidebar.vue'

const drawer = ref(true)
const route = useRoute()
const router = useRouter()

// Cek apakah di halaman login
const isLoginPage = computed(() => route.path === '/login')

// Status login
const isAuthenticated = ref(!!localStorage.getItem('auth'))

// Fungsi logout
const handleLogout = () => {
  localStorage.removeItem('auth')
  isAuthenticated.value = false
  router.push('/login')
}

// Pantau perubahan route & status auth
watchEffect(() => {
  const loggedIn = !!localStorage.getItem('auth')
  isAuthenticated.value = loggedIn

  if (!loggedIn && route.path !== '/login') {
    router.push('/login')
  }

  if (loggedIn && route.path === '/login') {
    router.push('/dashboard')
  }
})
</script>

<style scoped>
.v-application {
  position: relative;
  z-index: 1;
}

.v-overlay {
  z-index: 1000 !important;
}
</style>
