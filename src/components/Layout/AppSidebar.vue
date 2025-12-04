<script setup>
import { computed } from 'vue'
import { useUiStore, useAuthStore, useChallengesStore } from '@/stores'

const uiStore = useUiStore()
const authStore = useAuthStore()
const challengesStore = useChallengesStore()

const drawer = computed({
  get: () => uiStore.drawer,
  set: (value) => uiStore.setDrawer(value),
})

const isAuthenticated = computed(() => authStore.isAuthenticated)
const activeChallenges = computed(() => challengesStore.activeChallenges.length)
const currentStreak = computed(() => challengesStore.streaks.current)

const navItems = [
  { title: 'Главная', icon: 'mdi-home', to: '/' },
  { title: 'Каталог челленджей', icon: 'mdi-trophy', to: '/challenges' },
  { title: 'Мой прогресс', icon: 'mdi-chart-line', to: '/dashboard' },
  { divider: true },
  { title: 'Управление квестами', icon: 'mdi-cog', to: '/admin' },
]

const categories = [
  { title: 'IT & Программирование', icon: 'mdi-code-braces', value: 'it' },
  { title: 'Здоровье', icon: 'mdi-heart-pulse', value: 'health' },
  { title: 'Языки', icon: 'mdi-translate', value: 'languages' },
  { title: 'Продуктивность', icon: 'mdi-rocket-launch', value: 'productivity' },
]
</script>

<template>
  <v-navigation-drawer v-model="drawer" temporary class="d-lg-none">
    <v-list>
      <v-list-item
        v-if="isAuthenticated"
        :prepend-avatar="authStore.userAvatar"
        :title="authStore.userName"
        :subtitle="`🔥 ${currentStreak} дней подряд`"
      />
      <v-list-item v-else title="Гость" subtitle="Войдите для сохранения прогресса">
        <template v-slot:prepend>
          <v-avatar color="grey-lighten-1"><v-icon>mdi-account</v-icon></v-avatar>
        </template>
      </v-list-item>
    </v-list>

    <v-divider />

    <v-list v-if="isAuthenticated" density="compact" class="py-0">
      <v-list-item>
        <div class="d-flex justify-space-around py-2">
          <div class="text-center">
            <div class="text-h6 text-primary">{{ activeChallenges }}</div>
            <div class="text-caption">Активных</div>
          </div>
          <div class="text-center">
            <div class="text-h6 text-success">{{ challengesStore.completedChallenges.length }}</div>
            <div class="text-caption">Завершено</div>
          </div>
          <div class="text-center">
            <div class="text-h6 text-warning">{{ currentStreak }}</div>
            <div class="text-caption">Streak</div>
          </div>
        </div>
      </v-list-item>
    </v-list>

    <v-divider />

    <v-list nav density="comfortable">
      <template v-for="(item, i) in navItems" :key="i">
        <v-divider v-if="item.divider" class="my-2" />
        <v-list-item v-else :to="item.to" :prepend-icon="item.icon" :title="item.title" rounded="lg" />
      </template>
    </v-list>

    <v-divider />

    <v-list nav density="comfortable">
      <v-list-subheader>Категории</v-list-subheader>
      <v-list-item
        v-for="cat in categories"
        :key="cat.value"
        :to="`/challenges?category=${cat.value}`"
        :prepend-icon="cat.icon"
        :title="cat.title"
        rounded="lg"
      />
    </v-list>
  </v-navigation-drawer>
</template>
