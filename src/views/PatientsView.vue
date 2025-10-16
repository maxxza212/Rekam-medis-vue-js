<template>
    <v-container fluid>
        <h2 class="mb-4">Manajemen Pasien</h2>

        <v-text-field v-model="search" label="Cari pasien..." prepend-inner-icon="mdi-magnify" clearable class="mb-4" />

        <v-btn color="primary" class="mb-4" @click="openDialog">Tambah Pasien</v-btn>

        <v-data-table :headers="headers" :items="filteredPatients" :items-per-page="5" class="elevation-1">
            <template #item.aksi="{ item }">
                <v-btn icon @click="editPatient(item)"><v-icon>mdi-pencil</v-icon></v-btn>
                <v-btn icon color="red" @click="deletePatient(item.id)">
                    <v-icon>mdi-delete</v-icon>
                </v-btn>
            </template>
        </v-data-table>

        <!-- Dialog Form -->
        <v-dialog v-model="dialog" max-width="500px">
            <v-card>
                <v-card-title>{{ editedIndex === -1 ? 'Tambah Pasien' : 'Edit Pasien' }}</v-card-title>
                <v-card-text>
                    <v-text-field v-model="form.nama" label="Nama" />
                    <v-text-field v-model="form.umur" label="Umur" type="number" />
                    <v-text-field v-model="form.alamat" label="Alamat" />
                    <v-text-field v-model="form.riwayat" label="Riwayat Penyakit" />
                </v-card-text>
                <v-card-actions>
                    <v-btn text @click="closeDialog">Batal</v-btn>
                    <v-btn color="primary" @click="savePatient">Simpan</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-container>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const dialog = ref(false)
const search = ref('')
const editedIndex = ref(-1)
const form = ref({ id: null, nama: '', umur: '', alamat: '', riwayat: '' })
const patients = ref(JSON.parse(localStorage.getItem('patients') || '[]'))

const headers = [
    { title: 'Nama', key: 'nama' },
    { title: 'Umur', key: 'umur' },
    { title: 'Alamat', key: 'alamat' },
    { title: 'Riwayat Penyakit', key: 'riwayat' },
    { title: 'Aksi', key: 'aksi', sortable: false },
]

const filteredPatients = computed(() => {
    return patients.value.filter(p =>
        p.nama.toLowerCase().includes(search.value.toLowerCase())
    )
})

watch(patients, () => {
    localStorage.setItem('patients', JSON.stringify(patients.value))
}, { deep: true })

function openDialog() {
    form.value = { id: null, nama: '', umur: '', alamat: '', riwayat: '' }
    editedIndex.value = -1
    dialog.value = true
}

function closeDialog() {
    dialog.value = false
}

function savePatient() {
    if (editedIndex.value === -1) {
        form.value.id = Date.now()
        patients.value.push({ ...form.value })
    } else {
        patients.value[editedIndex.value] = { ...form.value }
    }
    dialog.value = false
}

function editPatient(item) {
    editedIndex.value = patients.value.findIndex(p => p.id === item.id)
    form.value = { ...item }
    dialog.value = true
}

function deletePatient(id) {
    patients.value = patients.value.filter(p => p.id !== id)
}
</script>
