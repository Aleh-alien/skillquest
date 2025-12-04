<script setup>
import { ref, computed, reactive } from 'vue'
import { useChallengesStore, useUiStore } from '@/stores'
import { categories, levels } from '@/services/challengesService'

const challengesStore = useChallengesStore()
const uiStore = useUiStore()

// Local challenges for admin (stored in localStorage)
const myChallenges = ref([])
const dialogOpen = ref(false)
const editingId = ref(null)

const defaultChallenge = {
  title: '',
  description: '',
  category: 'it',
  level: 'beginner',
  duration: 7,
  image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
  steps: [{ id: 1, title: '', description: '' }],
}

const form = reactive({ ...defaultChallenge })
const formRef = ref(null)

const rules = {
  required: (v) => !!v || 'Обязательное поле',
  minLength: (min) => (v) => (v && v.length >= min) || `Минимум ${min} символов`,
  minSteps: (v) => v.length > 0 || 'Добавьте хотя бы один шаг',
}

const isEditing = computed(() => editingId.value !== null)
const dialogTitle = computed(() => isEditing.value ? 'Редактировать квест' : 'Создать квест')

const categoryOptions = computed(() => categories.filter(c => c.value !== 'all'))
const levelOptions = computed(() => levels.filter(l => l.value !== 'all'))

// Load from localStorage
function loadMyChallenges() {
  try {
    const saved = localStorage.getItem('skillquest_my_challenges')
    myChallenges.value = saved ? JSON.parse(saved) : []
  } catch (e) {
    myChallenges.value = []
  }
}

function saveMyChallenges() {
  localStorage.setItem('skillquest_my_challenges', JSON.stringify(myChallenges.value))
}

// CRUD operations
function openCreateDialog() {
  editingId.value = null
  Object.assign(form, { ...defaultChallenge, steps: [{ id: 1, title: '', description: '' }] })
  dialogOpen.value = true
}

function openEditDialog(challenge) {
  editingId.value = challenge.id
  Object.assign(form, {
    ...challenge,
    steps: challenge.steps.map(s => ({ ...s })),
  })
  dialogOpen.value = true
}

async function saveChallenge() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  // Validate steps
  const validSteps = form.steps.filter(s => s.title.trim())
  if (validSteps.length === 0) {
    uiStore.showError('Добавьте хотя бы один шаг с названием')
    return
  }

  const challengeData = {
    ...form,
    steps: validSteps.map((s, i) => ({ ...s, id: i + 1 })),
    participants: 0,
    rating: 0,
  }

  if (isEditing.value) {
    const index = myChallenges.value.findIndex(c => c.id === editingId.value)
    if (index !== -1) {
      myChallenges.value[index] = { ...challengeData, id: editingId.value }
      uiStore.showSuccess('Квест обновлён!')
    }
  } else {
    challengeData.id = Date.now()
    myChallenges.value.push(challengeData)
    uiStore.showSuccess('Квест создан!')
  }

  saveMyChallenges()
  dialogOpen.value = false
}

function deleteChallenge(challenge) {
  uiStore.showDialog({
    title: 'Удалить квест?',
    text: `Вы уверены, что хотите удалить "${challenge.title}"?`,
    confirmText: 'Удалить',
    onConfirm: () => {
      myChallenges.value = myChallenges.value.filter(c => c.id !== challenge.id)
      saveMyChallenges()
      uiStore.showSuccess('Квест удалён')
    },
  })
}

// Steps management
function addStep() {
  const maxId = Math.max(0, ...form.steps.map(s => s.id))
  form.steps.push({ id: maxId + 1, title: '', description: '' })
}

function removeStep(index) {
  if (form.steps.length > 1) {
    form.steps.splice(index, 1)
  }
}

function moveStep(index, direction) {
  const newIndex = index + direction
  if (newIndex >= 0 && newIndex < form.steps.length) {
    const temp = form.steps[index]
    form.steps[index] = form.steps[newIndex]
    form.steps[newIndex] = temp
  }
}

// Initialize
loadMyChallenges()
</script>

<template>
  <v-container class="py-8">
    <div class="d-flex align-center justify-space-between mb-6">
      <div>
        <h1 class="text-h3 font-weight-bold">Мои квесты</h1>
        <p class="text-body-1 text-medium-emphasis">Создавайте и управляйте своими челленджами</p>
      </div>
      <v-btn color="primary" size="large" prepend-icon="mdi-plus" @click="openCreateDialog">
        Создать квест
      </v-btn>
    </div>

    <!-- Challenges List -->
    <v-row v-if="myChallenges.length > 0">
      <v-col v-for="challenge in myChallenges" :key="challenge.id" cols="12" md="6" lg="4">
        <v-card rounded="lg" class="h-100">
          <v-img :src="challenge.image" height="140" cover />
          <v-card-title>{{ challenge.title }}</v-card-title>
          <v-card-subtitle>
            {{ challenge.steps.length }} шагов • {{ challenge.duration }} дней
          </v-card-subtitle>
          <v-card-text>
            <p class="text-body-2 line-clamp-2">{{ challenge.description }}</p>
          </v-card-text>
          <v-card-actions>
            <v-btn variant="text" color="primary" @click="openEditDialog(challenge)">
              <v-icon start>mdi-pencil</v-icon> Редактировать
            </v-btn>
            <v-spacer />
            <v-btn variant="text" color="error" icon="mdi-delete" @click="deleteChallenge(challenge)" />
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Empty State -->
    <v-card v-else variant="flat" class="text-center pa-12">
      <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-plus-circle-outline</v-icon>
      <h2 class="text-h4 mb-2">Создайте первый квест</h2>
      <p class="text-body-1 text-medium-emphasis mb-6">
        Поделитесь своими знаниями и помогите другим развиваться
      </p>
      <v-btn color="primary" size="large" prepend-icon="mdi-plus" @click="openCreateDialog">
        Создать квест
      </v-btn>
    </v-card>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="dialogOpen" max-width="700" persistent scrollable>
      <v-card rounded="lg">
        <v-card-title class="d-flex align-center pa-4">
          <v-icon color="primary" class="mr-2">mdi-trophy-variant</v-icon>
          {{ dialogTitle }}
          <v-spacer />
          <v-btn icon="mdi-close" variant="text" @click="dialogOpen = false" />
        </v-card-title>

        <v-divider />

        <v-card-text class="pa-4" style="max-height: 70vh; overflow-y: auto;">
          <v-form ref="formRef" @submit.prevent="saveChallenge">
            <!-- Basic Info -->
            <h3 class="text-subtitle-1 font-weight-bold mb-3">Основная информация</h3>
            
            <v-text-field
              v-model="form.title"
              label="Название квеста"
              :rules="[rules.required, rules.minLength(3)]"
              variant="outlined"
              class="mb-3"
            />

            <v-textarea
              v-model="form.description"
              label="Описание"
              :rules="[rules.required, rules.minLength(10)]"
              variant="outlined"
              rows="3"
              class="mb-3"
            />

            <v-row>
              <v-col cols="12" sm="4">
                <v-select
                  v-model="form.category"
                  :items="categoryOptions"
                  item-title="title"
                  item-value="value"
                  label="Категория"
                  variant="outlined"
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-select
                  v-model="form.level"
                  :items="levelOptions"
                  item-title="title"
                  item-value="value"
                  label="Уровень"
                  variant="outlined"
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-text-field
                  v-model.number="form.duration"
                  label="Длительность (дней)"
                  type="number"
                  min="1"
                  max="365"
                  variant="outlined"
                />
              </v-col>
            </v-row>

            <v-text-field
              v-model="form.image"
              label="URL изображения"
              variant="outlined"
              class="mb-4"
            />

            <v-divider class="my-4" />

            <!-- Steps -->
            <div class="d-flex align-center mb-3">
              <h3 class="text-subtitle-1 font-weight-bold">Шаги квеста</h3>
              <v-spacer />
              <v-btn variant="tonal" color="primary" size="small" prepend-icon="mdi-plus" @click="addStep">
                Добавить шаг
              </v-btn>
            </div>

            <v-card
              v-for="(step, index) in form.steps"
              :key="step.id"
              variant="outlined"
              class="mb-3 pa-3"
            >
              <div class="d-flex align-center mb-2">
                <v-avatar color="primary" size="28" class="mr-2">
                  <span class="text-caption">{{ index + 1 }}</span>
                </v-avatar>
                <span class="text-subtitle-2">Шаг {{ index + 1 }}</span>
                <v-spacer />
                <v-btn
                  icon="mdi-chevron-up"
                  size="x-small"
                  variant="text"
                  :disabled="index === 0"
                  @click="moveStep(index, -1)"
                />
                <v-btn
                  icon="mdi-chevron-down"
                  size="x-small"
                  variant="text"
                  :disabled="index === form.steps.length - 1"
                  @click="moveStep(index, 1)"
                />
                <v-btn
                  icon="mdi-delete"
                  size="x-small"
                  variant="text"
                  color="error"
                  :disabled="form.steps.length <= 1"
                  @click="removeStep(index)"
                />
              </div>
              <v-text-field
                v-model="step.title"
                label="Название шага"
                variant="outlined"
                density="compact"
                class="mb-2"
              />
              <v-text-field
                v-model="step.description"
                label="Описание (опционально)"
                variant="outlined"
                density="compact"
              />
            </v-card>
          </v-form>
        </v-card-text>

        <v-divider />

        <v-card-actions class="pa-4">
          <v-btn variant="text" @click="dialogOpen = false">Отмена</v-btn>
          <v-spacer />
          <v-btn color="primary" variant="flat" @click="saveChallenge">
            {{ isEditing ? 'Сохранить' : 'Создать' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
