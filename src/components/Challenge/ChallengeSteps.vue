<script setup>
import { computed } from 'vue'
import { useChallengesStore, useUiStore } from '@/stores'

const props = defineProps({
  challengeId: { type: Number, required: true },
  steps: { type: Array, required: true },
  readonly: { type: Boolean, default: false },
})

const challengesStore = useChallengesStore()
const uiStore = useUiStore()

const isJoined = computed(() => challengesStore.isJoined(props.challengeId))

function isCompleted(stepId) {
  return challengesStore.isStepCompleted(props.challengeId, stepId)
}

function toggleStep(stepId) {
  if (props.readonly || !isJoined.value) return
  challengesStore.toggleStep(props.challengeId, stepId)
  if (isCompleted(stepId)) {
    uiStore.showSuccess('Шаг выполнен! 🎉')
  }
}

const completedCount = computed(() => props.steps.filter(s => isCompleted(s.id)).length)
const progress = computed(() => Math.round((completedCount.value / props.steps.length) * 100))
</script>

<template>
  <v-card variant="outlined" rounded="lg">
    <v-card-title class="d-flex align-center">
      <v-icon class="mr-2">mdi-format-list-checks</v-icon>
      Шаги квеста
      <v-spacer />
      <v-chip color="primary" size="small">{{ completedCount }} / {{ steps.length }}</v-chip>
    </v-card-title>

    <v-progress-linear :model-value="progress" color="primary" height="4" />

    <v-list lines="two">
      <v-list-item
        v-for="(step, index) in steps"
        :key="step.id"
        :class="{ 'bg-success-lighten-5': isCompleted(step.id) }"
        @click="toggleStep(step.id)"
        :disabled="!isJoined && !readonly"
      >
        <template v-slot:prepend>
          <v-avatar :color="isCompleted(step.id) ? 'success' : 'grey-lighten-2'" size="36">
            <v-icon v-if="isCompleted(step.id)" color="white">mdi-check</v-icon>
            <span v-else class="text-body-2">{{ index + 1 }}</span>
          </v-avatar>
        </template>

        <v-list-item-title :class="{ 'text-decoration-line-through text-medium-emphasis': isCompleted(step.id) }">
          {{ step.title }}
        </v-list-item-title>
        <v-list-item-subtitle>{{ step.description }}</v-list-item-subtitle>

        <template v-slot:append v-if="isJoined && !readonly">
          <v-checkbox-btn :model-value="isCompleted(step.id)" color="success" @click.stop="toggleStep(step.id)" />
        </template>
      </v-list-item>
    </v-list>

    <v-card-text v-if="!isJoined && !readonly" class="text-center">
      <v-alert type="info" variant="tonal" density="compact">
        Присоединитесь к челленджу, чтобы отмечать прогресс
      </v-alert>
    </v-card-text>

    <v-card-text v-if="progress === 100" class="text-center">
      <v-alert type="success" variant="tonal" prominent>
        <v-alert-title>🎉 Поздравляем!</v-alert-title>
        Вы успешно завершили этот квест!
      </v-alert>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.bg-success-lighten-5 { background-color: rgba(76, 175, 80, 0.08); }
</style>
