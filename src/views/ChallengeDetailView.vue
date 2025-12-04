<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useChallengesStore, useUiStore } from '@/stores'
import { levels, categories } from '@/services/challengesService'
import ChallengeSteps from '@/components/Challenge/ChallengeSteps.vue'

const route = useRoute()
const router = useRouter()
const challengesStore = useChallengesStore()
const uiStore = useUiStore()

const loading = ref(true)
const challenge = ref(null)

const isJoined = computed(() => challenge.value && challengesStore.isJoined(challenge.value.id))
const progress = computed(() => challenge.value ? challengesStore.getChallengeProgress(challenge.value.id) : 0)
const levelInfo = computed(() => levels.find(l => l.value === challenge.value?.level) || {})
const categoryInfo = computed(() => categories.find(c => c.value === challenge.value?.category) || {})

const durationText = computed(() => {
  if (!challenge.value) return ''
  const d = challenge.value.duration
  if (d === 1) return '1 день'
  if (d < 5) return `${d} дня`
  return `${d} дней`
})

onMounted(async () => {
  await challengesStore.fetchChallenges()
  challenge.value = challengesStore.getChallengeById(route.params.id)
  
  if (!challenge.value) {
    uiStore.showError('Челлендж не найден')
    router.push('/challenges')
  }
  
  loading.value = false
})

function handleJoin() {
  challengesStore.joinChallenge(challenge.value.id)
  uiStore.showSuccess('Вы присоединились к челленджу! 🎉')
}

function handleLeave() {
  uiStore.showDialog({
    title: 'Покинуть челлендж?',
    text: 'Весь ваш прогресс будет потерян. Вы уверены?',
    confirmText: 'Да, покинуть',
    onConfirm: () => {
      challengesStore.leaveChallenge(challenge.value.id)
      uiStore.showInfo('Вы покинули челлендж')
    },
  })
}
</script>

<template>
  <v-container class="py-8">
    <!-- Loading -->
    <template v-if="loading">
      <v-skeleton-loader type="image, article, actions" />
    </template>

    <template v-else-if="challenge">
      <!-- Back button -->
      <v-btn to="/challenges" variant="text" class="mb-4" prepend-icon="mdi-arrow-left">
        К каталогу
      </v-btn>

      <v-row>
        <!-- Main Content -->
        <v-col cols="12" lg="8">
          <!-- Header Card -->
          <v-card rounded="lg" class="mb-6">
            <v-img :src="challenge.image" height="300" cover gradient="to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.7)" class="align-end">
              <v-card-title class="text-h3 text-white">{{ challenge.title }}</v-card-title>
            </v-img>

            <v-card-text class="pt-4">
              <div class="d-flex flex-wrap ga-2 mb-4">
                <v-chip :color="levelInfo.color" label>{{ levelInfo.title }}</v-chip>
                <v-chip :prepend-icon="categoryInfo.icon" variant="outlined">{{ categoryInfo.title }}</v-chip>
                <v-chip prepend-icon="mdi-calendar" variant="outlined">{{ durationText }}</v-chip>
                <v-chip prepend-icon="mdi-account-group" variant="outlined">{{ challenge.participants }} участников</v-chip>
                <v-chip prepend-icon="mdi-star" color="warning" variant="outlined">{{ challenge.rating }}</v-chip>
              </div>

              <p class="text-body-1 mb-4">{{ challenge.description }}</p>

              <!-- Progress if joined -->
              <template v-if="isJoined">
                <v-divider class="my-4" />
                <div class="d-flex align-center">
                  <span class="text-body-2 mr-4">Ваш прогресс:</span>
                  <v-progress-linear :model-value="progress" color="primary" height="20" rounded class="flex-grow-1">
                    <template v-slot:default>
                      <span class="text-caption font-weight-bold">{{ progress }}%</span>
                    </template>
                  </v-progress-linear>
                </div>
              </template>
            </v-card-text>

            <v-card-actions class="pa-4 pt-0">
              <template v-if="isJoined">
                <v-btn color="success" size="large" prepend-icon="mdi-play" disabled>
                  Вы участвуете
                </v-btn>
                <v-btn variant="outlined" color="error" @click="handleLeave">
                  Покинуть
                </v-btn>
              </template>
              <template v-else>
                <v-btn color="primary" size="large" prepend-icon="mdi-plus" @click="handleJoin">
                  Присоединиться
                </v-btn>
              </template>
            </v-card-actions>
          </v-card>

          <!-- Steps -->
          <ChallengeSteps :challenge-id="challenge.id" :steps="challenge.steps" />
        </v-col>

        <!-- Sidebar -->
        <v-col cols="12" lg="4">
          <!-- Quick Stats -->
          <v-card variant="outlined" rounded="lg" class="mb-4">
            <v-card-title>Информация</v-card-title>
            <v-list density="compact">
              <v-list-item>
                <template v-slot:prepend><v-icon>mdi-format-list-numbered</v-icon></template>
                <v-list-item-title>{{ challenge.steps.length }} шагов</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend><v-icon>mdi-clock-outline</v-icon></template>
                <v-list-item-title>{{ durationText }}</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend><v-icon>mdi-signal</v-icon></template>
                <v-list-item-title>{{ levelInfo.title }}</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend><v-icon>{{ categoryInfo.icon }}</v-icon></template>
                <v-list-item-title>{{ categoryInfo.title }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card>

          <!-- Tips -->
          <v-card variant="tonal" color="info" rounded="lg">
            <v-card-title><v-icon class="mr-2">mdi-lightbulb</v-icon>Совет</v-card-title>
            <v-card-text>
              Выполняйте по одному шагу в день, чтобы не перегружаться и сохранять мотивацию. 
              Регулярность важнее интенсивности!
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </template>
  </v-container>
</template>
