<script setup>
import { computed } from 'vue'
import { useChallengesStore } from '@/stores'

const challengesStore = useChallengesStore()

const streaks = computed(() => challengesStore.streaks)
const currentStreak = computed(() => streaks.value.current)
const longestStreak = computed(() => streaks.value.longest)

const streakEmoji = computed(() => {
  if (currentStreak.value >= 30) return '🏆'
  if (currentStreak.value >= 14) return '🔥'
  if (currentStreak.value >= 7) return '⚡'
  if (currentStreak.value >= 3) return '✨'
  return '🌱'
})

const streakMessage = computed(() => {
  if (currentStreak.value >= 30) return 'Легенда! Месяц без пропусков!'
  if (currentStreak.value >= 14) return 'Две недели подряд! Так держать!'
  if (currentStreak.value >= 7) return 'Неделя выполнена! Отличный результат!'
  if (currentStreak.value >= 3) return 'Хороший старт! Продолжайте!'
  if (currentStreak.value >= 1) return 'Начало положено!'
  return 'Выполните задачу, чтобы начать streak!'
})

const weekDays = computed(() => {
  const days = []
  const today = new Date()
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const isActive = i < currentStreak.value
    const dayName = date.toLocaleDateString('ru-RU', { weekday: 'short' })
    days.push({ date: date.toDateString(), dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1), isActive, isToday: i === 0 })
  }
  return days
})
</script>

<template>
  <v-card variant="outlined" rounded="lg" class="overflow-hidden">
    <div class="streak-header pa-4 text-center">
      <div class="text-h2 mb-2">{{ streakEmoji }}</div>
      <div class="text-h3 font-weight-bold text-primary">{{ currentStreak }}</div>
      <div class="text-body-1">дней подряд</div>
      <div class="text-caption text-medium-emphasis mt-1">{{ streakMessage }}</div>
    </div>

    <v-divider />

    <v-card-text>
      <div class="d-flex justify-space-between mb-2">
        <div v-for="day in weekDays" :key="day.date" class="text-center">
          <div class="text-caption text-medium-emphasis mb-1">{{ day.dayName }}</div>
          <v-avatar :color="day.isActive ? 'success' : 'grey-lighten-3'" :size="day.isToday ? 40 : 32" :class="{ 'elevation-2': day.isToday }">
            <v-icon v-if="day.isActive" color="white" :size="day.isToday ? 24 : 18">mdi-check</v-icon>
          </v-avatar>
        </div>
      </div>
    </v-card-text>

    <v-divider />

    <v-card-text>
      <div class="d-flex justify-space-around">
        <div class="text-center">
          <div class="text-h5 font-weight-bold text-primary">{{ currentStreak }}</div>
          <div class="text-caption text-medium-emphasis">Текущий</div>
        </div>
        <v-divider vertical />
        <div class="text-center">
          <div class="text-h5 font-weight-bold text-warning">{{ longestStreak }}</div>
          <div class="text-caption text-medium-emphasis">Рекорд</div>
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.streak-header { background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.1) 0%, rgba(var(--v-theme-primary), 0.05) 100%); }
</style>
