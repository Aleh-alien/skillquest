<script setup>
  import { computed } from 'vue'
  import { useRouter } from 'vue-router'
  import { useAuthStore, useUiStore } from '@/stores'

  const router = useRouter()
  const authStore = useAuthStore()
  const uiStore = useUiStore()

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const userName = computed(() => authStore.userName)
  const userAvatar = computed(() => authStore.userAvatar)
  const isDark = computed(() => uiStore.isDark)

  const navItems = [
    { title: 'Главная', icon: 'mdi-home', to: '/' },
    { title: 'Челленджи', icon: 'mdi-trophy', to: '/challenges' },
    { title: 'Мой прогресс', icon: 'mdi-chart-line', to: '/dashboard' },
    { title: 'Админка', icon: 'mdi-cog', to: '/admin' },
  ]

  function toggleTheme () {
    uiStore.toggleTheme()
  }

  function toggleDrawer () {
    uiStore.toggleDrawer()
  }

  function handleLogout () {
    authStore.logout()
    uiStore.showSuccess('Вы вышли из аккаунта')
    router.push('/')
  }
</script>

<template>
  <v-app-bar color="surface" elevation="1">
    <v-app-bar-nav-icon class="d-lg-none" @click="toggleDrawer" />

    <v-toolbar-title class="d-flex align-center">
      <v-icon class="mr-2" color="primary">mdi-lightning-bolt</v-icon>
      <span class="font-weight-bold text-primary">SkillQuest</span>
    </v-toolbar-title>

    <template #append>
      <div class="d-none d-lg-flex align-center ga-1">
        <v-btn
          v-for="item in navItems"
          :key="item.to"
          class="text-none"
          :prepend-icon="item.icon"
          :to="item.to"
          variant="text"
        >
          {{ item.title }}
        </v-btn>
      </div>

      <v-divider class="mx-3 d-none d-lg-block" vertical />

      <v-btn
        :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        variant="text"
        @click="toggleTheme"
      />

      <template v-if="isAuthenticated">
        <v-menu>
          <template #activator="{ props }">
            <v-btn v-bind="props" class="ml-2" variant="text">
              <v-avatar class="mr-2" size="32">
                <v-img v-if="userAvatar" :src="userAvatar" />
                <v-icon v-else>mdi-account</v-icon>
              </v-avatar>
              <span class="d-none d-sm-inline">{{ userName }}</span>
              <v-icon end>mdi-chevron-down</v-icon>
            </v-btn>
          </template>
          <v-list density="compact">
            <v-list-item prepend-icon="mdi-view-dashboard" to="/dashboard">
              <v-list-item-title>Мой прогресс</v-list-item-title>
            </v-list-item>
            <v-divider />
            <v-list-item prepend-icon="mdi-logout" @click="handleLogout">
              <v-list-item-title>Выйти</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </template>
      <template v-else>
        <v-btn
          class="ml-2"
          color="primary"
          prepend-icon="mdi-login"
          variant="tonal"
          @click="$emit('open-auth')"
        >
          Войти
        </v-btn>
      </template>
    </template>
  </v-app-bar>
</template>
