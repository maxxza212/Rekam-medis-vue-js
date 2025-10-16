<template>
    <v-container fluid>
        <h2 class="mb-4">Rekam Medis</h2>

        <!-- Tombol tambah -->
        <v-btn color="primary" class="mb-4" @click="openDialog">Tambah Rekam Medis</v-btn>

        <!-- Input pencarian -->
        <v-text-field v-model="search" label="Cari rekam medis..." prepend-inner-icon="mdi-magnify" clearable
            class="mb-4" />

        <!-- Tabel data -->
        <v-data-table :headers="headers" :items="filteredRecords" :items-per-page="5">
            <template #item.aksi="{ item }">
                <v-btn icon color="red" @click="deleteRecord(item.id)">
                    <v-icon>mdi-delete</v-icon>
                </v-btn>
            </template>
        </v-data-table>

        <!-- Dialog tambah rekam medis -->
        <v-dialog v-model="dialog" max-width="600px">
            <v-card>
                <v-card-title>Tambah Rekam Medis</v-card-title>
                <v-card-text>
                    <v-text-field v-model="form.pasien" label="Nama Pasien" />
                    <v-text-field v-model="form.dokter" label="Nama Dokter" />
                    <v-text-field v-model="form.diagnosa" label="Diagnosa" />
                    <v-text-field v-model="form.obat" label="Obat" />
                    <v-text-field v-model="form.tanggal" type="date" label="Tanggal" />
                </v-card-text>
                <v-card-actions>
                    <v-btn text @click="dialog = false">Batal</v-btn>
                    <v-btn color="primary" @click="saveRecord">Simpan</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-container>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const records = ref(JSON.parse(localStorage.getItem('records') || '[]'))
const dialog = ref(false)
const search = ref('')
const form = ref({ pasien: '', dokter: '', diagnosa: '', obat: '', tanggal: '' })

const headers = [
    { title: 'Pasien', key: 'pasien' },
    { title: 'Dokter', key: 'dokter' },
    { title: 'Diagnosa', key: 'diagnosa' },
    { title: 'Obat', key: 'obat' },
    { title: 'Tanggal', key: 'tanggal' },
    { title: 'Aksi', key: 'aksi', sortable: false },
]

// Simpan otomatis ke localStorage setiap ada perubahan
watch(records, () => {
    localStorage.setItem('records', JSON.stringify(records.value))
}, { deep: true })

// Filter data berdasarkan pencarian
const filteredRecords = computed(() => {
    const keyword = search.value.toLowerCase()
    return records.value.filter(
        r =>
            r.pasien.toLowerCase().includes(keyword) ||
            r.dokter.toLowerCase().includes(keyword) ||
            r.diagnosa.toLowerCase().includes(keyword) ||
            r.obat.toLowerCase().includes(keyword)
    )
})

function openDialog() {
    form.value = { pasien: '', dokter: '', diagnosa: '', obat: '', tanggal: '' }
    dialog.value = true
}

function saveRecord() {
    records.value.push({ ...form.value, id: Date.now() })
    dialog.value = false
}

function deleteRecord(id) {
    records.value = records.value.filter(r => r.id !== id)
}
</script>
