<template>
    <v-app-bar color="blue-lighten-1" dark>
        <v-app-bar-nav-icon @click="$emit('toggle-sidebar')" />
        <v-toolbar-title>Rekam Medis</v-toolbar-title>
        <v-spacer></v-spacer>

        <!-- Tombol Logout putih agar kontras pada app-bar -->
        <v-btn color="white" class="ml-2 black--text" @click="handleLogout">
            <v-icon left class="black--text">mdi-logout</v-icon>
            Logout
        </v-btn>
    </v-app-bar>
</template>

<script setup>
import { useAuth } from '../composables/useAuth'
import { useRouter } from 'vue-router'

const router = useRouter()
const { logout } = useAuth()

const handleLogout = () => {
    logout()
    router.push('/login')
}
</script>
