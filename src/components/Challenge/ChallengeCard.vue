<script setup>
import { computed } from 'vue'
import { useChallengesStore } from '@/stores'
import { levels, categories } from '@/services/challengesService'

const props = defineProps({
  challenge: { type: Object, required: true },
  showProgress: { type: Boolean, default: true },
})

const challengesStore = useChallengesStore()

const isJoined = computed(() => challengesStore.isJoined(props.challenge.id))
const progress = computed(() => challengesStore.getChallengeProgress(props.challenge.id))
const levelInfo = computed(() => levels.find(l => l.value === props.challenge.level) || {})
const categoryInfo = computed(() => categories.find(c => c.value === props.challenge.category) || {})

const durationText = computed(() => {
  const d = props.challenge.duration
  if (d === 1) return '1 день'
  if (d < 5) return `${d} дня`
  return `${d} дней`
})
</script>

<template>
  <v-card :to="`/challenges/${challenge.id}`" class="challenge-card h-100 d-flex flex-column" hover rounded="lg">
    <v-img :src="challenge.image" height="160" cover class="align-end" gradient="to bottom, rgba(0,0,0,0), rgba(0,0,0,0.7)">
      <v-card-title class="text-white pb-2">{{ challenge.title }}</v-card-title>
    </v-img>

    <v-card-text class="flex-grow-1">
      <div class="d-flex align-center ga-2 mb-3">
        <v-chip :color="levelInfo.color" size="small" label>{{ levelInfo.title }}</v-chip>
        <v-chip size="small" :prepend-icon="categoryInfo.icon" variant="outlined">{{ categoryInfo.title }}</v-chip>
      </div>

      <p class="text-body-2 text-medium-emphasis mb-3 line-clamp-2">{{ challenge.description }}</p>

      <div class="d-flex align-center text-caption text-medium-emphasis ga-4">
        <span><v-icon size="small" class="mr-1">mdi-calendar</v-icon>{{ durationText }}</span>
        <span><v-icon size="small" class="mr-1">mdi-format-list-checks</v-icon>{{ challenge.steps.length }} шагов</span>
        <span><v-icon size="small" class="mr-1">mdi-account-group</v-icon>{{ challenge.participants }}</span>
      </div>

      <template v-if="showProgress && isJoined">
        <v-divider class="my-3" />
        <div class="d-flex align-center">
          <v-progress-linear :model-value="progress" color="primary" height="8" rounded class="flex-grow-1 mr-3" />
          <span class="text-body-2 font-weight-medium">{{ progress }}%</span>
        </div>
      </template>
    </v-card-text>

    <v-card-actions v-if="isJoined" class="pt-0">
      <v-chip color="success" size="small" prepend-icon="mdi-check">Вы участвуете</v-chip>
      <v-spacer />
      <v-icon>mdi-chevron-right</v-icon>
    </v-card-actions>
  </v-card>
</template>

<style scoped>
.challenge-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
.challenge-card:hover { transform: translateY(-4px); }
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>
