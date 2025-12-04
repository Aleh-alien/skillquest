<script setup>
import { ref, onMounted } from 'vue'
import { useChallengesStore } from '@/stores'
import ChallengeCard from '@/components/Challenge/ChallengeCard.vue'

const challengesStore = useChallengesStore()
const popularChallenges = ref([])
const loading = ref(true)

const features = [
  { icon: 'mdi-trophy', title: 'Интерактивные квесты', description: 'Пошаговые челленджи по развитию навыков с отслеживанием прогресса' },
  { icon: 'mdi-fire', title: 'Streak система', description: 'Мотивация через серии выполненных дней — не прерывайте цепочку!' },
  { icon: 'mdi-chart-line', title: 'Аналитика прогресса', description: 'Наглядные дашборды и карта навыков для отслеживания роста' },
  { icon: 'mdi-account-group', title: 'Сообщество', description: 'Присоединяйтесь к тысячам людей, развивающих свои навыки' },
]

const categories = [
  { icon: 'mdi-code-braces', title: 'IT', color: 'blue', value: 'it' },
  { icon: 'mdi-heart-pulse', title: 'Здоровье', color: 'red', value: 'health' },
  { icon: 'mdi-translate', title: 'Языки', color: 'green', value: 'languages' },
  { icon: 'mdi-rocket-launch', title: 'Продуктивность', color: 'orange', value: 'productivity' },
]

onMounted(async () => {
  await challengesStore.fetchChallenges()
  popularChallenges.value = await challengesStore.fetchPopular(4)
  loading.value = false
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-section py-16">
      <v-container>
        <v-row align="center">
          <v-col cols="12" md="6">
            <h1 class="text-h2 text-md-h1 font-weight-bold mb-4">
              Развивай навыки <span class="text-primary">играючи</span>
            </h1>
            <p class="text-h6 text-medium-emphasis mb-6">
              Создавай и проходи короткие квесты по развитию навыков — от программирования до здоровых привычек. 
              Отслеживай прогресс и достигай целей каждый день.
            </p>
            <div class="d-flex ga-3 flex-wrap">
              <v-btn to="/challenges" color="primary" size="x-large" prepend-icon="mdi-rocket-launch">Начать</v-btn>
              <v-btn to="/dashboard" size="x-large" variant="outlined" prepend-icon="mdi-chart-line">Мой прогресс</v-btn>
            </div>
          </v-col>
          <v-col cols="12" md="6" class="d-none d-md-block">
            <v-img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600" rounded="xl" class="elevation-8" />
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Features -->
    <section class="py-12 bg-surface-variant">
      <v-container>
        <h2 class="text-h4 font-weight-bold text-center mb-8">Почему SkillQuest?</h2>
        <v-row>
          <v-col v-for="feature in features" :key="feature.title" cols="12" sm="6" md="3">
            <v-card variant="flat" class="text-center pa-4 h-100" rounded="lg">
              <v-avatar color="primary" size="64" class="mb-4"><v-icon size="32">{{ feature.icon }}</v-icon></v-avatar>
              <h3 class="text-h6 mb-2">{{ feature.title }}</h3>
              <p class="text-body-2 text-medium-emphasis">{{ feature.description }}</p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Categories -->
    <section class="py-12">
      <v-container>
        <h2 class="text-h4 font-weight-bold text-center mb-8">Выбери направление</h2>
        <v-row justify="center">
          <v-col v-for="cat in categories" :key="cat.value" cols="6" sm="3">
            <v-card :to="`/challenges?category=${cat.value}`" variant="tonal" :color="cat.color" class="text-center pa-6" rounded="lg" hover>
              <v-icon size="48" class="mb-2">{{ cat.icon }}</v-icon>
              <div class="text-h6">{{ cat.title }}</div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Popular Challenges -->
    <section class="py-12 bg-surface-variant">
      <v-container>
        <div class="d-flex align-center justify-space-between mb-6">
          <h2 class="text-h4 font-weight-bold">Популярные квесты</h2>
          <v-btn to="/challenges" variant="text" color="primary" append-icon="mdi-arrow-right">Все квесты</v-btn>
        </div>

        <v-row v-if="loading">
          <v-col v-for="i in 4" :key="i" cols="12" sm="6" lg="3"><v-skeleton-loader type="card" /></v-col>
        </v-row>

        <v-row v-else>
          <v-col v-for="challenge in popularChallenges" :key="challenge.id" cols="12" sm="6" lg="3">
            <ChallengeCard :challenge="challenge" />
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA -->
    <section class="py-16">
      <v-container>
        <v-card color="primary" rounded="xl" class="pa-8 pa-md-12 text-center">
          <h2 class="text-h3 font-weight-bold mb-4">Готовы начать путь к новым навыкам?</h2>
          <p class="text-h6 mb-6 opacity-90">Присоединяйтесь к тысячам людей, которые уже развиваются с SkillQuest</p>
          <v-btn to="/challenges" size="x-large" color="white" variant="flat" prepend-icon="mdi-lightning-bolt">Выбрать первый квест</v-btn>
        </v-card>
      </v-container>
    </section>
  </div>
</template>

<style scoped>
.hero-section { background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.05) 0%, transparent 100%); }
.bg-surface-variant { background-color: rgb(var(--v-theme-surface-variant)); }
</style>
