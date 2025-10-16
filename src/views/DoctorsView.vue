<template>
    <v-container fluid>
        <v-card>
            <v-card-title class="d-flex justify-space-between align-center">
                <h2 class="text-h6 mb-0">Manajemen Dokter</h2>

                <!-- 🔍 Pencarian -->
                <v-text-field v-model="search" label="Cari dokter..." prepend-inner-icon="mdi-magnify"
                    variant="outlined" density="compact" hide-details style="max-width: 250px" />
            </v-card-title>

            <v-divider />

            <v-card-text>
                <v-btn color="primary" class="mb-4" @click="openDialog">
                    <v-icon left>mdi-plus</v-icon> Tambah Dokter
                </v-btn>

                <v-data-table :headers="headers" :items="filteredDoctors" :items-per-page="5" class="elevation-1">
                    <template #item.aksi="{ item }">
                        <v-btn icon size="small" color="blue" @click="editDoctor(item)">
                            <v-icon>mdi-pencil</v-icon>
                        </v-btn>
                        <v-btn icon size="small" color="red" @click="deleteDoctor(item.id)">
                            <v-icon>mdi-delete</v-icon>
                        </v-btn>
                    </template>
                </v-data-table>
            </v-card-text>
        </v-card>

        <!-- 🧩 Dialog Form Dokter -->
        <v-dialog v-model="dialog" max-width="500px">
            <v-card>
                <v-card-title>{{ editedIndex === -1 ? 'Tambah Dokter' : 'Edit Dokter' }}</v-card-title>
                <v-card-text>
                    <v-text-field v-model="form.nama" label="Nama" />
                    <v-text-field v-model="form.spesialis" label="Spesialisasi" />
                    <v-text-field v-model="form.kontak" label="Kontak" />
                </v-card-text>
                <v-card-actions>
                    <v-spacer />
                    <v-btn text @click="dialog = false">Batal</v-btn>
                    <v-btn color="primary" @click="saveDoctor">Simpan</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-container>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

// Data utama
const doctors = ref(JSON.parse(localStorage.getItem('doctors') || '[]'))
const dialog = ref(false)
const editedIndex = ref(-1)
const search = ref('')
const form = ref({ id: null, nama: '', spesialis: '', kontak: '' })

// Kolom tabel
const headers = [
    { title: 'Nama', key: 'nama' },
    { title: 'Spesialisasi', key: 'spesialis' },
    { title: 'Kontak', key: 'kontak' },
    { title: 'Aksi', key: 'aksi', sortable: false },
]

// Simpan otomatis ke localStorage jika ada perubahan
watch(
    doctors,
    () => localStorage.setItem('doctors', JSON.stringify(doctors.value)),
    { deep: true }
)

// 🔍 Filter dokter berdasarkan nama atau spesialis
const filteredDoctors = computed(() => {
    if (!search.value) return doctors.value
    return doctors.value.filter(
        (d) =>
            d.nama.toLowerCase().includes(search.value.toLowerCase()) ||
            d.spesialis.toLowerCase().includes(search.value.toLowerCase())
    )
})

// 📋 CRUD
function openDialog() {
    form.value = { id: null, nama: '', spesialis: '', kontak: '' }
    editedIndex.value = -1
    dialog.value = true
}

function saveDoctor() {
    if (!form.value.nama || !form.value.spesialis || !form.value.kontak) {
        alert('Semua kolom harus diisi!')
        return
    }

    if (editedIndex.value === -1) {
        form.value.id = Date.now()
        doctors.value.push({ ...form.value })
    } else {
        doctors.value[editedIndex.value] = { ...form.value }
    }
    dialog.value = false
}

function editDoctor(item) {
    editedIndex.value = doctors.value.findIndex((d) => d.id === item.id)
    form.value = { ...item }
    dialog.value = true
}

function deleteDoctor(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data dokter ini?')) {
        doctors.value = doctors.value.filter((d) => d.id !== id)
    }
}
</script>

<style scoped>
.v-data-table {
    background-color: white;
    border-radius: 12px;
}

.v-card-title {
    background-color: #f5f9ff;
    font-weight: 600;
}

.v-btn {
    text-transform: none;
}
</style>
