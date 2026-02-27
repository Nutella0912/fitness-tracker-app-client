import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('fit_token') || '')
  const userEmail = ref(localStorage.getItem('fit_user') || '')

  const isLoggedIn = computed(() => !!token.value)

  async function register(email, password) {
   
    const { data } = await api.post('/users/register', { email, password })
    return data
  }

  async function login(email, password) {
   
    const { data } = await api.post('/users/login', { email, password })
    const t = data.access  
    token.value = t
    userEmail.value = email
    localStorage.setItem('fit_token', t)
    localStorage.setItem('fit_user', email)
    return data
  }

  function logout() {
    token.value = ''
    userEmail.value = ''
    localStorage.removeItem('fit_token')
    localStorage.removeItem('fit_user')
  }

  return { token, userEmail, isLoggedIn, register, login, logout }
})
