<script setup>
  import { computed, onMounted, ref, watch } from 'vue'
  import { useTheme } from 'vuetify'
  import AuthDialog from '@/components/AuthDialog.vue'
  import AppHeader from '@/components/Layout/AppHeader.vue'
  import AppSidebar from '@/components/Layout/AppSidebar.vue'
  import { useAuthStore, useChallengesStore, useUiStore } from '@/stores'

  const theme = useTheme()
  const authStore = useAuthStore()
  const uiStore = useUiStore()
  const challengesStore = useChallengesStore()

  const authDialogOpen = ref(false)

  // Reactive snackbar and dialog from store
  const snackbar = computed(() => uiStore.snackbar)
  const dialog = computed(() => uiStore.dialog)

  // Initialize stores
  onMounted(() => {
    authStore.init()
    uiStore.init()
    challengesStore.loadProgress()
  })

  // Sync theme with Vuetify
  watch(
    () => uiStore.theme,
    newTheme => {
      theme.change(newTheme)
    },
    { immediate: true },
  )

  function openAuthDialog () {
    authDialogOpen.value = true
  }
</script>

<template>
  <v-app>
    <!-- Header -->
    <AppHeader @open-auth="openAuthDialog" />

    <!-- Sidebar (mobile) -->
    <AppSidebar />

    <!-- Main Content -->
    <v-main>
      <router-view v-slot="{ Component }">
        <transition mode="out-in" name="fade">
          <component :is="Component" />
        </transition>
      </router-view>
    </v-main>

    <!-- Footer -->
    <v-footer app class="bg-surface-variant">
      <v-container>
        <div class="d-flex flex-wrap align-center justify-space-between">
          <div class="d-flex align-center">
            <v-icon class="mr-2" color="primary">mdi-lightning-bolt</v-icon>
            <span class="font-weight-medium">SkillQuest</span>
            <span class="text-medium-emphasis ml-2">© {{ new Date().getFullYear() }}</span>
          </div>
          <div class="d-flex ga-2">
            <v-btn size="small" to="/challenges" variant="text">Челленджи</v-btn>
            <v-btn size="small" to="/dashboard" variant="text">Прогресс</v-btn>
            <v-btn size="small" to="/admin" variant="text">Создать</v-btn>
          </div>
        </div>
      </v-container>
    </v-footer>

    <!-- Auth Dialog -->
    <AuthDialog v-model="authDialogOpen" />

    <!-- Global Snackbar -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      location="bottom right"
      :timeout="snackbar.timeout"
    >
      {{ snackbar.text }}
      <template #actions>
        <v-btn variant="text" @click="uiStore.hideSnackbar">Закрыть</v-btn>
      </template>
    </v-snackbar>

    <!-- Global Confirm Dialog -->
    <v-dialog v-model="dialog.show" max-width="400">
      <v-card rounded="lg">
        <v-card-title>{{ dialog.title }}</v-card-title>
        <v-card-text>{{ dialog.text }}</v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="uiStore.cancelDialog">{{ dialog.cancelText }}</v-btn>
          <v-btn color="primary" variant="flat" @click="uiStore.confirmDialog">{{ dialog.confirmText }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Global Loading Overlay -->
    <v-overlay v-model="uiStore.loading" class="align-center justify-center" persistent>
      <v-progress-circular color="primary" indeterminate size="64" />
      <div v-if="uiStore.loadingText" class="mt-4 text-white">{{ uiStore.loadingText }}</div>
    </v-overlay>
  </v-app>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}
</style>
