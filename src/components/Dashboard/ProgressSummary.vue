<script setup>
import { computed } from 'vue'
import { useChallengesStore } from '@/stores'
import { categories } from '@/services/challengesService'

const challengesStore = useChallengesStore()

const stats = computed(() => challengesStore.categoryStats)
const overallProgress = computed(() => challengesStore.overallProgress)
const totalSteps = computed(() => challengesStore.totalCompletedSteps)
const activeChallenges = computed(() => challengesStore.activeChallenges.length)
const completedChallenges = computed(() => challengesStore.completedChallenges.length)

function getCategoryInfo(categoryValue) {
  return categories.find(c => c.value === categoryValue) || { title: categoryValue, icon: 'mdi-help' }
}

const categoryColors = { it: 'blue', health: 'red', languages: 'green', productivity: 'orange', finance: 'purple', creativity: 'pink' }
</script>

<template>
  <div>
    <v-row class="mb-4">
      <v-col cols="6" md="3">
        <v-card variant="tonal" color="primary" rounded="lg">
          <v-card-text class="text-center">
            <v-icon size="32" class="mb-2">mdi-percent</v-icon>
            <div class="text-h4 font-weight-bold">{{ overallProgress }}%</div>
            <div class="text-caption">Общий прогресс</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="6" md="3">
        <v-card variant="tonal" color="success" rounded="lg">
          <v-card-text class="text-center">
            <v-icon size="32" class="mb-2">mdi-check-circle</v-icon>
            <div class="text-h4 font-weight-bold">{{ totalSteps }}</div>
            <div class="text-caption">Шагов выполнено</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="6" md="3">
        <v-card variant="tonal" color="warning" rounded="lg">
          <v-card-text class="text-center">
            <v-icon size="32" class="mb-2">mdi-play-circle</v-icon>
            <div class="text-h4 font-weight-bold">{{ activeChallenges }}</div>
            <div class="text-caption">Активных квестов</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="6" md="3">
        <v-card variant="tonal" color="info" rounded="lg">
          <v-card-text class="text-center">
            <v-icon size="32" class="mb-2">mdi-trophy</v-icon>
            <div class="text-h4 font-weight-bold">{{ completedChallenges }}</div>
            <div class="text-caption">Завершено</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card variant="outlined" rounded="lg">
      <v-card-title><v-icon class="mr-2">mdi-chart-donut</v-icon>Карта навыков</v-card-title>
      <v-card-text>
        <template v-if="stats.length > 0">
          <div v-for="stat in stats" :key="stat.category" class="mb-4">
            <div class="d-flex align-center mb-1">
              <v-icon :icon="getCategoryInfo(stat.category).icon" size="small" class="mr-2" />
              <span class="text-body-2">{{ getCategoryInfo(stat.category).title }}</span>
              <v-spacer />
              <span class="text-body-2 font-weight-medium">{{ stat.completed }} / {{ stat.total }}</span>
            </div>
            <v-progress-linear :model-value="stat.percentage" :color="categoryColors[stat.category] || 'primary'" height="12" rounded>
              <template v-slot:default><span class="text-caption font-weight-medium">{{ stat.percentage }}%</span></template>
            </v-progress-linear>
          </div>
        </template>
        <v-alert v-else type="info" variant="tonal">
          Присоединитесь к челленджам, чтобы видеть статистику по категориям
        </v-alert>
      </v-card-text>
    </v-card>
  </div>
</template>
