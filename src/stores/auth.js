/**
 * Auth Store - управление аутентификацией
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { storageService } from '@/services/storageService'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const loading = ref(false)

  // Getters
  const isAuthenticated = computed(() => !!user.value)
  const userName = computed(() => user.value?.name || 'Гость')
  const userAvatar = computed(() => user.value?.avatar || null)

  // Actions
  function init() {
    const savedUser = storageService.getUser()
    if (savedUser) {
      user.value = savedUser
    }
  }

  async function login(credentials) {
    loading.value = true
    try {
      // Имитация API запроса
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Фейковый пользователь
      const fakeUser = {
        id: 1,
        email: credentials.email,
        name: credentials.name || credentials.email.split('@')[0],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${credentials.email}`,
        createdAt: new Date().toISOString(),
      }

      user.value = fakeUser
      storageService.setUser(fakeUser)
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    } finally {
      loading.value = false
    }
  }

  async function register(data) {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const newUser = {
        id: Date.now(),
        email: data.email,
        name: data.name,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.email}`,
        createdAt: new Date().toISOString(),
      }

      user.value = newUser
      storageService.setUser(newUser)
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    } finally {
      loading.value = false
    }
  }

  function logout() {
    user.value = null
    storageService.removeUser()
  }

  function updateProfile(data) {
    if (user.value) {
      user.value = { ...user.value, ...data }
      storageService.setUser(user.value)
    }
  }

  return {
    // State
    user,
    loading,
    // Getters
    isAuthenticated,
    userName,
    userAvatar,
    // Actions
    init,
    login,
    register,
    logout,
    updateProfile,
  }
})
