/**
 * Pinia Store Setup
 */
import { createPinia } from 'pinia'

export default createPinia()

// Export all stores for easy importing
export { useAuthStore } from './auth'
export { useChallengesStore } from './challenges'
export { useUiStore } from './ui'
