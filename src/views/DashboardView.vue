<template>
    <v-container fluid>
        <h2 class="mb-6">Dashboard</h2>

        <v-row>
            <v-col cols="12" sm="4" v-for="card in cards" :key="card.title">
                <v-card class="pa-4" elevation="2">
                    <v-icon size="36" color="blue-lighten-1">{{ card.icon }}</v-icon>
                    <h3 class="mt-2">{{ card.title }}</h3>
                    <h1 class="text-h4">{{ card.value }}</h1>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const cards = ref([
    { title: 'Total Pasien', icon: 'mdi-account-heart', value: 0 },
    { title: 'Total Dokter', icon: 'mdi-stethoscope', value: 0 },
    { title: 'Rekam Medis', icon: 'mdi-file-document', value: 0 },
])

onMounted(() => {
    cards.value[0].value = JSON.parse(localStorage.getItem('patients') || '[]').length
    cards.value[1].value = JSON.parse(localStorage.getItem('doctors') || '[]').length
    cards.value[2].value = JSON.parse(localStorage.getItem('records') || '[]').length
})
</script>
