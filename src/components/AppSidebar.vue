<template>
    <v-navigation-drawer v-model="drawer" app permanent>
        <v-list>
            <v-list-item v-for="item in menu" :key="item.title" :to="item.to" link>
                <v-list-item-icon><v-icon>{{ item.icon }}</v-icon></v-list-item-icon>
                <v-list-item-title>{{ item.title }}</v-list-item-title>
            </v-list-item>
        </v-list>
    </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
const drawer = ref(true)

const menu = [
    { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/dashboard' },
    { title: 'Pasien', icon: 'mdi-account-heart', to: '/patients' },
    { title: 'Dokter', icon: 'mdi-stethoscope', to: '/doctors' },
    { title: 'Rekam Medis', icon: 'mdi-file-document', to: '/records' },
    { title: 'Settings', icon: 'mdi-cog', to: '/settings' },
]
</script>
