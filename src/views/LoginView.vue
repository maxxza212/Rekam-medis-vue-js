<template>
    <v-container class="fill-height d-flex justify-center align-center">
        <v-card class="pa-6" width="400">
            <v-card-title class="text-center">Login</v-card-title>
            <v-card-text>
                <v-form>
                    <v-text-field v-model="username" label="Username" prepend-inner-icon="mdi-account" outlined dense
                        type="text" />
                    <v-text-field v-model="password" label="Password" prepend-inner-icon="mdi-lock" outlined dense
                        type="password" />
                </v-form>
            </v-card-text>

            <v-card-actions class="justify-center">
                <v-btn color="primary" @click="login">Login</v-btn>
            </v-card-actions>
        </v-card>
    </v-container>
</template>

<script>
export default {
    data() {
        return {
            username: '',
            password: ''
        }
    },
    methods: {
        login() {
            if (this.username === 'admin' && this.password === '123') {
                localStorage.setItem('auth', 'true')
                this.$router.push('/dashboard')
            } else {
                alert('Username atau password salah!')
            }
        }
    }
}
</script>
