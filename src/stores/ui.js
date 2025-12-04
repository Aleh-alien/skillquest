/**
 * UI Store - глобальное состояние интерфейса
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { storageService } from '@/services/storageService'

export const useUiStore = defineStore('ui', () => {
  // State
  const theme = ref('light')
  const drawer = ref(true)
  const loading = ref(false)
  const loadingText = ref('')
  
  // Snackbar
  const snackbar = ref({
    show: false,
    text: '',
    color: 'success',
    timeout: 3000,
  })

  // Dialog
  const dialog = ref({
    show: false,
    title: '',
    text: '',
    confirmText: 'Подтвердить',
    cancelText: 'Отмена',
    onConfirm: null,
    onCancel: null,
  })

  // Getters
  const isDark = computed(() => theme.value === 'dark')

  // Actions
  function init() {
    const savedTheme = storageService.getTheme()
    if (savedTheme) {
      theme.value = savedTheme
    }
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    storageService.setTheme(theme.value)
  }

  function setTheme(newTheme) {
    theme.value = newTheme
    storageService.setTheme(theme.value)
  }

  function toggleDrawer() {
    drawer.value = !drawer.value
  }

  function setDrawer(value) {
    drawer.value = value
  }

  function setLoading(value, text = '') {
    loading.value = value
    loadingText.value = text
  }

  function showSnackbar({ text, color = 'success', timeout = 3000 }) {
    snackbar.value = {
      show: true,
      text,
      color,
      timeout,
    }
  }

  function hideSnackbar() {
    snackbar.value.show = false
  }

  function showSuccess(text) {
    showSnackbar({ text, color: 'success' })
  }

  function showError(text) {
    showSnackbar({ text, color: 'error', timeout: 5000 })
  }

  function showInfo(text) {
    showSnackbar({ text, color: 'info' })
  }

  function showWarning(text) {
    showSnackbar({ text, color: 'warning' })
  }

  function showDialog({ title, text, confirmText = 'Подтвердить', cancelText = 'Отмена', onConfirm, onCancel }) {
    dialog.value = {
      show: true,
      title,
      text,
      confirmText,
      cancelText,
      onConfirm,
      onCancel,
    }
  }

  function hideDialog() {
    dialog.value.show = false
  }

  function confirmDialog() {
    if (dialog.value.onConfirm) {
      dialog.value.onConfirm()
    }
    hideDialog()
  }

  function cancelDialog() {
    if (dialog.value.onCancel) {
      dialog.value.onCancel()
    }
    hideDialog()
  }

  return {
    // State
    theme,
    drawer,
    loading,
    loadingText,
    snackbar,
    dialog,
    // Getters
    isDark,
    // Actions
    init,
    toggleTheme,
    setTheme,
    toggleDrawer,
    setDrawer,
    setLoading,
    showSnackbar,
    hideSnackbar,
    showSuccess,
    showError,
    showInfo,
    showWarning,
    showDialog,
    hideDialog,
    confirmDialog,
    cancelDialog,
  }
})
