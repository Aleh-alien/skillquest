/**
 * Challenges Store - управление челленджами и прогрессом
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { storageService } from '@/services/storageService'
import { challengesService, categories, levels } from '@/services/challengesService'
import { reportError, reportImpossibleState } from '@/sentry/initSentry'

export const useChallengesStore = defineStore('challenges', () => {
  // State
  const challenges = ref([])
  const userChallenges = ref([]) // Челленджи, к которым присоединился пользователь
  const progress = ref({}) // { challengeId: { completedSteps: [1, 2, 3], joinedAt: Date } }
  const streaks = ref({ current: 0, longest: 0, lastActivityDate: null })
  const loading = ref(false)
  const error = ref(null)

  // Filters
  const searchQuery = ref('')
  const selectedCategory = ref('all')
  const selectedLevel = ref('all')

  // Getters
  const filteredChallenges = computed(() => {
    let result = [...challenges.value]

    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      )
    }

    if (selectedCategory.value && selectedCategory.value !== 'all') {
      result = result.filter(c => c.category === selectedCategory.value)
    }

    if (selectedLevel.value && selectedLevel.value !== 'all') {
      result = result.filter(c => c.level === selectedLevel.value)
    }

    return result
  })

  const activeChallenges = computed(() => {
    return userChallenges.value.filter(id => {
      const p = progress.value[id]
      if (!p) return false
      const challenge = challenges.value.find(c => c.id === id)
      return challenge && p.completedSteps.length < challenge.steps.length
    })
  })

  const completedChallenges = computed(() => {
    return userChallenges.value.filter(id => {
      const p = progress.value[id]
      if (!p) return false
      const challenge = challenges.value.find(c => c.id === id)
      return challenge && p.completedSteps.length >= challenge.steps.length
    })
  })

  const totalCompletedSteps = computed(() => {
    return Object.values(progress.value).reduce((sum, p) => sum + (p.completedSteps?.length || 0), 0)
  })

  const overallProgress = computed(() => {
    if (userChallenges.value.length === 0) return 0
    
    let totalSteps = 0
    let completedSteps = 0

    userChallenges.value.forEach(id => {
      const challenge = challenges.value.find(c => c.id === id)
      if (challenge) {
        totalSteps += challenge.steps.length
        completedSteps += progress.value[id]?.completedSteps?.length || 0
      }
    })

    return totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0
  })

  const categoryStats = computed(() => {
    const stats = {}
    
    userChallenges.value.forEach(id => {
      const challenge = challenges.value.find(c => c.id === id)
      if (challenge) {
        if (!stats[challenge.category]) {
          stats[challenge.category] = { total: 0, completed: 0 }
        }
        stats[challenge.category].total += challenge.steps.length
        stats[challenge.category].completed += progress.value[id]?.completedSteps?.length || 0
      }
    })

    return Object.entries(stats).map(([category, data]) => ({
      category,
      ...data,
      percentage: data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0,
    }))
  })

  // Actions
  async function fetchChallenges() {
    loading.value = true
    error.value = null
    try {
      challenges.value = await challengesService.getAll()
    } catch (e) {
      error.value = e.message
      reportError(e, { action: 'fetchChallenges' })
    } finally {
      loading.value = false
    }
  }

  async function fetchPopular(limit = 4) {
    try {
      return await challengesService.getPopular(limit)
    } catch (e) {
      reportError(e, { action: 'fetchPopular' })
      return []
    }
  }

  function getChallengeById(id) {
    return challenges.value.find(c => c.id === Number(id))
  }

  function joinChallenge(challengeId) {
    if (!userChallenges.value.includes(challengeId)) {
      userChallenges.value.push(challengeId)
      progress.value[challengeId] = {
        completedSteps: [],
        joinedAt: new Date().toISOString(),
      }
      saveProgress()
    }
  }

  function leaveChallenge(challengeId) {
    const index = userChallenges.value.indexOf(challengeId)
    if (index > -1) {
      userChallenges.value.splice(index, 1)
      delete progress.value[challengeId]
      saveProgress()
    }
  }

  function toggleStep(challengeId, stepId) {
    if (!progress.value[challengeId]) {
      reportImpossibleState({ challengeId, stepId, message: 'Trying to toggle step without joining' })
      return
    }

    const completedSteps = progress.value[challengeId].completedSteps
    const index = completedSteps.indexOf(stepId)

    if (index > -1) {
      completedSteps.splice(index, 1)
    } else {
      completedSteps.push(stepId)
      updateStreak()
    }

    saveProgress()
  }

  function isStepCompleted(challengeId, stepId) {
    return progress.value[challengeId]?.completedSteps?.includes(stepId) || false
  }

  function getChallengeProgress(challengeId) {
    const challenge = getChallengeById(challengeId)
    if (!challenge) return 0
    
    const completed = progress.value[challengeId]?.completedSteps?.length || 0
    return Math.round((completed / challenge.steps.length) * 100)
  }

  function isJoined(challengeId) {
    return userChallenges.value.includes(challengeId)
  }

  function updateStreak() {
    const today = new Date().toDateString()
    const lastActivity = streaks.value.lastActivityDate

    if (lastActivity === today) {
      return // Уже обновлено сегодня
    }

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)

    if (lastActivity === yesterday.toDateString()) {
      // Продолжаем streak
      streaks.value.current += 1
    } else if (lastActivity !== today) {
      // Streak сброшен
      streaks.value.current = 1
    }

    if (streaks.value.current > streaks.value.longest) {
      streaks.value.longest = streaks.value.current
    }

    streaks.value.lastActivityDate = today
    storageService.setStreaks(streaks.value)
  }

  function setFilters({ query, category, level }) {
    if (query !== undefined) searchQuery.value = query
    if (category !== undefined) selectedCategory.value = category
    if (level !== undefined) selectedLevel.value = level
  }

  function clearFilters() {
    searchQuery.value = ''
    selectedCategory.value = 'all'
    selectedLevel.value = 'all'
  }

  function saveProgress() {
    storageService.setProgress({
      userChallenges: userChallenges.value,
      progress: progress.value,
    })
  }

  function loadProgress() {
    const saved = storageService.getProgress()
    if (saved) {
      userChallenges.value = saved.userChallenges || []
      progress.value = saved.progress || {}
    }
    
    const savedStreaks = storageService.getStreaks()
    if (savedStreaks) {
      streaks.value = savedStreaks
    }
  }

  function getCategories() {
    return categories
  }

  function getLevels() {
    return levels
  }

  return {
    // State
    challenges,
    userChallenges,
    progress,
    streaks,
    loading,
    error,
    searchQuery,
    selectedCategory,
    selectedLevel,
    // Getters
    filteredChallenges,
    activeChallenges,
    completedChallenges,
    totalCompletedSteps,
    overallProgress,
    categoryStats,
    // Actions
    fetchChallenges,
    fetchPopular,
    getChallengeById,
    joinChallenge,
    leaveChallenge,
    toggleStep,
    isStepCompleted,
    getChallengeProgress,
    isJoined,
    setFilters,
    clearFilters,
    loadProgress,
    getCategories,
    getLevels,
  }
})
