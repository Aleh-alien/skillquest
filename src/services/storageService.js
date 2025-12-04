/**
 * Storage Service - работа с localStorage
 */

const STORAGE_KEYS = {
  USER: 'skillquest_user',
  CHALLENGES: 'skillquest_challenges',
  USER_PROGRESS: 'skillquest_progress',
  STREAKS: 'skillquest_streaks',
  THEME: 'skillquest_theme',
}

export const storageService = {
  // Generic methods
  get(key) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error(`Error reading from localStorage: ${key}`, error)
      return null
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Error writing to localStorage: ${key}`, error)
      return false
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Error removing from localStorage: ${key}`, error)
      return false
    }
  },

  // User methods
  getUser() {
    return this.get(STORAGE_KEYS.USER)
  },

  setUser(user) {
    return this.set(STORAGE_KEYS.USER, user)
  },

  removeUser() {
    return this.remove(STORAGE_KEYS.USER)
  },

  // Challenges methods
  getChallenges() {
    return this.get(STORAGE_KEYS.CHALLENGES) || []
  },

  setChallenges(challenges) {
    return this.set(STORAGE_KEYS.CHALLENGES, challenges)
  },

  // Progress methods
  getProgress() {
    return this.get(STORAGE_KEYS.USER_PROGRESS) || {}
  },

  setProgress(progress) {
    return this.set(STORAGE_KEYS.USER_PROGRESS, progress)
  },

  // Streaks methods
  getStreaks() {
    return this.get(STORAGE_KEYS.STREAKS) || {
      current: 0,
      longest: 0,
      lastActivityDate: null,
    }
  },

  setStreaks(streaks) {
    return this.set(STORAGE_KEYS.STREAKS, streaks)
  },

  // Theme
  getTheme() {
    return this.get(STORAGE_KEYS.THEME) || 'light'
  },

  setTheme(theme) {
    return this.set(STORAGE_KEYS.THEME, theme)
  },

  // Clear all app data
  clearAll() {
    Object.values(STORAGE_KEYS).forEach(key => this.remove(key))
  },
}

export default storageService
