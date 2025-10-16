// src/composables/useAuth.js
import { ref } from 'vue'

const isAuthenticated = ref(!!localStorage.getItem('auth'))

export function useAuth() {
    const login = (username, password) => {
        if (username === 'admin' && password === '123') {
            localStorage.setItem('auth', 'true')
            isAuthenticated.value = true
            return true
        }
        return false
    }

    const logout = () => {
        localStorage.removeItem('auth')
        isAuthenticated.value = false
    }

    return { isAuthenticated, login, logout }
}
