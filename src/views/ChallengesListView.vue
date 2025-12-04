<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useChallengesStore } from '@/stores'
import ChallengeCard from '@/components/Challenge/ChallengeCard.vue'

const route = useRoute()
const challengesStore = useChallengesStore()

const loading = computed(() => challengesStore.loading)
const challenges = computed(() => challengesStore.filteredChallenges)
const categories = computed(() => challengesStore.getCategories())
const levels = computed(() => challengesStore.getLevels())

const searchQuery = computed({
  get: () => challengesStore.searchQuery,
  set: (value) => challengesStore.setFilters({ query: value }),
})

const selectedCategory = computed({
  get: () => challengesStore.selectedCategory,
  set: (value) => challengesStore.setFilters({ category: value }),
})

const selectedLevel = computed({
  get: () => challengesStore.selectedLevel,
  set: (value) => challengesStore.setFilters({ level: value }),
})

onMounted(async () => {
  await challengesStore.fetchChallenges()
  
  // Apply URL filters
  if (route.query.category) {
    selectedCategory.value = route.query.category
  }
})

watch(() => route.query, (query) => {
  if (query.category) {
    selectedCategory.value = query.category
  }
})

function clearFilters() {
  challengesStore.clearFilters()
}
</script>

<template>
  <v-container class="py-8">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-h3 font-weight-bold mb-2">Каталог челленджей</h1>
      <p class="text-body-1 text-medium-emphasis">
        Выберите квест и начните развивать навыки уже сегодня
      </p>
    </div>

    <!-- Filters -->
    <v-card variant="outlined" class="mb-6" rounded="lg">
      <v-card-text>
        <v-row align="center">
          <v-col cols="12" md="4">
            <v-text-field
              v-model="searchQuery"
              prepend-inner-icon="mdi-magnify"
              label="Поиск квестов"
              variant="outlined"
              density="comfortable"
              hide-details
              clearable
            />
          </v-col>
          <v-col cols="6" md="3">
            <v-select
              v-model="selectedCategory"
              :items="categories"
              item-title="title"
              item-value="value"
              label="Категория"
              variant="outlined"
              density="comfortable"
              hide-details
            />
          </v-col>
          <v-col cols="6" md="3">
            <v-select
              v-model="selectedLevel"
              :items="levels"
              item-title="title"
              item-value="value"
              label="Уровень"
              variant="outlined"
              density="comfortable"
              hide-details
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn
              variant="text"
              color="primary"
              block
              @click="clearFilters"
              prepend-icon="mdi-filter-off"
            >
              Сбросить
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Results count -->
    <div class="d-flex align-center justify-space-between mb-4">
      <span class="text-body-2 text-medium-emphasis">
        Найдено: {{ challenges.length }} квестов
      </span>
    </div>

    <!-- Loading -->
    <v-row v-if="loading">
      <v-col v-for="i in 6" :key="i" cols="12" sm="6" lg="4">
        <v-skeleton-loader type="card" />
      </v-col>
    </v-row>

    <!-- Challenges Grid -->
    <v-row v-else-if="challenges.length > 0">
      <v-col
        v-for="challenge in challenges"
        :key="challenge.id"
        cols="12"
        sm="6"
        lg="4"
      >
        <ChallengeCard :challenge="challenge" />
      </v-col>
    </v-row>

    <!-- Empty State -->
    <v-card v-else variant="flat" class="text-center pa-12">
      <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-magnify-close</v-icon>
      <h3 class="text-h5 mb-2">Ничего не найдено</h3>
      <p class="text-body-1 text-medium-emphasis mb-4">
        Попробуйте изменить параметры поиска
      </p>
      <v-btn color="primary" @click="clearFilters">Сбросить фильтры</v-btn>
    </v-card>
  </v-container>
</template>
