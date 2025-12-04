<script setup>
  import { computed, onMounted } from 'vue'
  import ChallengeCard from '@/components/Challenge/ChallengeCard.vue'
  import ProgressSummary from '@/components/Dashboard/ProgressSummary.vue'
  import StreakCard from '@/components/Dashboard/StreakCard.vue'
  import { useChallengesStore } from '@/stores'

  const challengesStore = useChallengesStore()

  const activeChallenges = computed(() => {
    return challengesStore.activeChallenges.map(id => challengesStore.getChallengeById(id)).filter(Boolean)
  })

  const completedChallenges = computed(() => {
    return challengesStore.completedChallenges.map(id => challengesStore.getChallengeById(id)).filter(Boolean)
  })

  const hasAnyChallenges = computed(() => challengesStore.userChallenges.length > 0)

  onMounted(async () => {
    await challengesStore.fetchChallenges()
    challengesStore.loadProgress()
  })
</script>

<template>
  <v-container class="py-8">
    <h1 class="text-h3 font-weight-bold mb-6">Мой прогресс</h1>

    <template v-if="hasAnyChallenges">
      <v-row>
        <!-- Main Stats -->
        <v-col cols="12" lg="8">
          <ProgressSummary />
        </v-col>

        <!-- Streak -->
        <v-col cols="12" lg="4">
          <StreakCard />
        </v-col>
      </v-row>

      <!-- Active Challenges -->
      <section v-if="activeChallenges.length > 0" class="mt-8">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon class="mr-2">mdi-play-circle</v-icon>
          Активные квесты ({{ activeChallenges.length }})
        </h2>
        <v-row>
          <v-col
            v-for="challenge in activeChallenges"
            :key="challenge.id"
            cols="12"
            lg="4"
            sm="6"
          >
            <ChallengeCard :challenge="challenge" />
          </v-col>
        </v-row>
      </section>

      <!-- Completed Challenges -->
      <section v-if="completedChallenges.length > 0" class="mt-8">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon class="mr-2" color="success">mdi-check-circle</v-icon>
          Завершённые квесты ({{ completedChallenges.length }})
        </h2>
        <v-row>
          <v-col
            v-for="challenge in completedChallenges"
            :key="challenge.id"
            cols="12"
            lg="4"
            sm="6"
          >
            <ChallengeCard :challenge="challenge" :show-progress="false" />
          </v-col>
        </v-row>
      </section>
    </template>

    <!-- Empty State -->
    <v-card v-else class="text-center pa-12" variant="flat">
      <v-icon class="mb-4" color="grey-lighten-1" size="80">mdi-rocket-launch-outline</v-icon>
      <h2 class="text-h4 mb-2">Начните свой путь!</h2>
      <p class="text-body-1 text-medium-emphasis mb-6">
        Вы ещё не присоединились ни к одному челленджу. Выберите квест и начните развивать навыки!
      </p>
      <v-btn color="primary" prepend-icon="mdi-magnify" size="large" to="/challenges">
        Найти челлендж
      </v-btn>
    </v-card>
  </v-container>
</template>
