<script setup>
  import { computed, ref } from 'vue'
  import { useAuthStore, useUiStore } from '@/stores'

  const props = defineProps({ modelValue: Boolean })
  const emit = defineEmits(['update:modelValue'])

  const authStore = useAuthStore()
  const uiStore = useUiStore()

  const dialog = computed({
    get: () => props.modelValue,
    set: value => emit('update:modelValue', value),
  })

  const isLogin = ref(true)
  const loading = computed(() => authStore.loading)
  const form = ref({ name: '', email: '', password: '' })

  const rules = {
    required: v => !!v || 'Обязательное поле',
    email: v => /.+@.+\..+/.test(v) || 'Введите корректный email',
    minLength: v => v.length >= 6 || 'Минимум 6 символов',
  }

  async function handleSubmit () {
    const action = isLogin.value ? 'login' : 'register'
    const result = await authStore[action](form.value)

    if (result.success) {
      uiStore.showSuccess(isLogin.value ? 'Добро пожаловать!' : 'Регистрация успешна!')
      dialog.value = false
      resetForm()
    } else {
      uiStore.showError(result.error || 'Ошибка')
    }
  }

  function resetForm () {
    form.value = { name: '', email: '', password: '' }
  }

  function toggleMode () {
    isLogin.value = !isLogin.value
    resetForm()
  }
</script>

<template>
  <v-dialog v-model="dialog" max-width="420" persistent>
    <v-card rounded="lg">
      <v-card-title class="d-flex align-center pa-4">
        <v-icon class="mr-2" color="primary">mdi-lightning-bolt</v-icon>
        <span>{{ isLogin ? 'Вход' : 'Регистрация' }}</span>
        <v-spacer />
        <v-btn icon="mdi-close" variant="text" @click="dialog = false" />
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4">
        <v-form @submit.prevent="handleSubmit">
          <v-text-field
            v-if="!isLogin"
            v-model="form.name"
            class="mb-3"
            density="comfortable"
            label="Имя"
            prepend-inner-icon="mdi-account"
            :rules="[rules.required]"
            variant="outlined"
          />
          <v-text-field
            v-model="form.email"
            class="mb-3"
            density="comfortable"
            label="Email"
            prepend-inner-icon="mdi-email"
            :rules="[rules.required, rules.email]"
            type="email"
            variant="outlined"
          />
          <v-text-field
            v-model="form.password"
            class="mb-4"
            density="comfortable"
            label="Пароль"
            prepend-inner-icon="mdi-lock"
            :rules="[rules.required, rules.minLength]"
            type="password"
            variant="outlined"
          />
          <v-btn
            block
            color="primary"
            :loading="loading"
            size="large"
            type="submit"
          >
            {{ isLogin ? 'Войти' : 'Зарегистрироваться' }}
          </v-btn>
        </v-form>

        <div class="text-center mt-4">
          <span class="text-medium-emphasis">{{ isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?' }}</span>
          <v-btn class="text-none" color="primary" variant="text" @click="toggleMode">
            {{ isLogin ? 'Зарегистрироваться' : 'Войти' }}
          </v-btn>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>
