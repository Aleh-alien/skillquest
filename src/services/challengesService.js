/**
 * Challenges Service - имитация API для работы с челленджами
 */
import { reportError } from '@/sentry/initSentry'

// Моковые данные челленджей
const defaultChallenges = [
  {
    id: 1,
    title: 'Vue 3 за 7 дней',
    description: 'Освойте основы Vue 3 и Composition API за неделю интенсивной практики. Каждый день — новая тема и практическое задание.',
    category: 'it',
    level: 'beginner',
    duration: 7,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
    participants: 1247,
    rating: 4.8,
    steps: [
      { id: 1, title: 'Установка и первое приложение', description: 'Установите Vue CLI и создайте свой первый проект' },
      { id: 2, title: 'Шаблоны и директивы', description: 'Изучите v-if, v-for, v-bind и v-on' },
      { id: 3, title: 'Composition API', description: 'Познакомьтесь с ref, reactive и computed' },
      { id: 4, title: 'Компоненты', description: 'Создайте переиспользуемые компоненты с props и emit' },
      { id: 5, title: 'Vue Router', description: 'Добавьте маршрутизацию в приложение' },
      { id: 6, title: 'Pinia', description: 'Управление состоянием с Pinia' },
      { id: 7, title: 'Финальный проект', description: 'Соберите всё вместе в мини-проекте' },
    ],
  },
  {
    id: 2,
    title: 'ЗОЖ-квест для программиста',
    description: 'Две недели формирования здоровых привычек специально для тех, кто много сидит за компьютером.',
    category: 'health',
    level: 'beginner',
    duration: 14,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400',
    participants: 892,
    rating: 4.6,
    steps: [
      { id: 1, title: 'Настройка рабочего места', description: 'Эргономика и правильная посадка' },
      { id: 2, title: 'Режим работы и отдыха', description: 'Техника Pomodoro и микро-перерывы' },
      { id: 3, title: 'Гимнастика для глаз', description: 'Упражнения для снятия напряжения' },
      { id: 4, title: 'Разминка за столом', description: '5-минутный комплекс упражнений' },
      { id: 5, title: 'Питьевой режим', description: 'Трекер воды и напоминания' },
      { id: 6, title: 'Здоровые перекусы', description: 'Альтернативы вредным снекам' },
      { id: 7, title: 'Вечерняя прогулка', description: '30 минут на свежем воздухе' },
      { id: 8, title: 'Цифровой детокс', description: 'Час без экранов перед сном' },
      { id: 9, title: 'Утренняя зарядка', description: '10-минутный комплекс' },
      { id: 10, title: 'Растяжка спины', description: 'Упражнения от боли в пояснице' },
      { id: 11, title: 'Правильный сон', description: 'Режим и качество сна' },
      { id: 12, title: 'Активные выходные', description: 'Планирование физической активности' },
      { id: 13, title: 'Медитация', description: '10 минут осознанности' },
      { id: 14, title: 'Закрепление привычек', description: 'План на следующий месяц' },
    ],
  },
  {
    id: 3,
    title: 'English Daily',
    description: 'Ежедневная практика английского: 30 дней погружения в язык через разнообразные активности.',
    category: 'languages',
    level: 'intermediate',
    duration: 30,
    image: 'https://images.unsplash.com/photo-1543109740-4bdb38fda756?w=400',
    participants: 2156,
    rating: 4.9,
    steps: [
      { id: 1, title: 'Vocabulary Boost', description: '20 новых слов по теме "Технологии"' },
      { id: 2, title: 'Listening Practice', description: 'Подкаст на английском 15 минут' },
      { id: 3, title: 'Grammar Focus', description: 'Present Perfect vs Past Simple' },
      { id: 4, title: 'Speaking Challenge', description: 'Запишите голосовое сообщение' },
      { id: 5, title: 'Reading Time', description: 'Статья на английском с анализом' },
      { id: 6, title: 'Writing Practice', description: 'Напишите короткое эссе' },
      { id: 7, title: 'Movie Night', description: 'Фильм на английском с субтитрами' },
    ],
  },
  {
    id: 4,
    title: 'Git Pro за 5 дней',
    description: 'От базовых команд до продвинутых техник работы с Git. Станьте уверенным пользователем системы контроля версий.',
    category: 'it',
    level: 'beginner',
    duration: 5,
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400',
    participants: 756,
    rating: 4.7,
    steps: [
      { id: 1, title: 'Основы Git', description: 'init, add, commit, status, log' },
      { id: 2, title: 'Ветвление', description: 'branch, checkout, merge' },
      { id: 3, title: 'Удалённые репозитории', description: 'remote, push, pull, fetch' },
      { id: 4, title: 'Разрешение конфликтов', description: 'Merge conflicts и rebase' },
      { id: 5, title: 'Продвинутые техники', description: 'stash, cherry-pick, reset' },
    ],
  },
  {
    id: 5,
    title: 'Утренняя рутина',
    description: '21 день для формирования идеального утра. Научитесь просыпаться с энергией и продуктивно начинать день.',
    category: 'productivity',
    level: 'beginner',
    duration: 21,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400',
    participants: 1834,
    rating: 4.5,
    steps: [
      { id: 1, title: 'Ранний подъём', description: 'Встаньте на 30 минут раньше обычного' },
      { id: 2, title: 'Стакан воды', description: 'Начните день с гидратации' },
      { id: 3, title: 'Утренняя зарядка', description: '10 минут движения' },
      { id: 4, title: 'Холодный душ', description: 'Контрастный душ для бодрости' },
      { id: 5, title: 'Здоровый завтрак', description: 'Питательный и сбалансированный' },
      { id: 6, title: 'Планирование дня', description: '3 главные задачи на день' },
      { id: 7, title: 'Без телефона', description: 'Первый час без соцсетей' },
    ],
  },
  {
    id: 6,
    title: 'TypeScript Mastery',
    description: 'Глубокое погружение в TypeScript для JavaScript-разработчиков. Типизация, дженерики, утилиты.',
    category: 'it',
    level: 'pro',
    duration: 10,
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400',
    participants: 534,
    rating: 4.8,
    steps: [
      { id: 1, title: 'Базовые типы', description: 'string, number, boolean, array, tuple' },
      { id: 2, title: 'Интерфейсы и типы', description: 'interface vs type, extends, implements' },
      { id: 3, title: 'Функции', description: 'Типизация параметров и возвращаемых значений' },
      { id: 4, title: 'Классы', description: 'Модификаторы доступа, абстрактные классы' },
      { id: 5, title: 'Generics', description: 'Обобщённые типы и ограничения' },
      { id: 6, title: 'Utility Types', description: 'Partial, Required, Pick, Omit' },
      { id: 7, title: 'Mapped Types', description: 'Создание типов на основе других типов' },
      { id: 8, title: 'Conditional Types', description: 'Условная логика в типах' },
      { id: 9, title: 'Декораторы', description: 'Метапрограммирование в TypeScript' },
      { id: 10, title: 'Практический проект', description: 'Типизация реального приложения' },
    ],
  },
]

// Категории
export const categories = [
  { value: 'all', title: 'Все категории', icon: 'mdi-apps' },
  { value: 'it', title: 'IT & Программирование', icon: 'mdi-code-braces' },
  { value: 'health', title: 'Здоровье', icon: 'mdi-heart-pulse' },
  { value: 'languages', title: 'Языки', icon: 'mdi-translate' },
  { value: 'productivity', title: 'Продуктивность', icon: 'mdi-rocket-launch' },
  { value: 'finance', title: 'Финансы', icon: 'mdi-cash-multiple' },
  { value: 'creativity', title: 'Творчество', icon: 'mdi-palette' },
]

// Уровни сложности
export const levels = [
  { value: 'all', title: 'Все уровни' },
  { value: 'beginner', title: 'Начинающий', color: 'success' },
  { value: 'intermediate', title: 'Средний', color: 'warning' },
  { value: 'pro', title: 'Продвинутый', color: 'error' },
]

// Имитация задержки сети
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const challengesService = {
  // Получить все челленджи
  async getAll() {
    try {
      await delay(300) // Имитация загрузки
      return [...defaultChallenges]
    } catch (error) {
      reportError(error, { method: 'challengesService.getAll' })
      throw error
    }
  },

  // Получить челлендж по ID
  async getById(id) {
    try {
      await delay(200)
      const challenge = defaultChallenges.find(c => c.id === Number(id))
      if (!challenge) {
        throw new Error(`Challenge with id ${id} not found`)
      }
      return { ...challenge }
    } catch (error) {
      reportError(error, { method: 'challengesService.getById', id })
      throw error
    }
  },

  // Поиск и фильтрация
  async search({ query = '', category = 'all', level = 'all' }) {
    try {
      await delay(200)
      let results = [...defaultChallenges]

      if (query) {
        const q = query.toLowerCase()
        results = results.filter(c => 
          c.title.toLowerCase().includes(q) || 
          c.description.toLowerCase().includes(q)
        )
      }

      if (category && category !== 'all') {
        results = results.filter(c => c.category === category)
      }

      if (level && level !== 'all') {
        results = results.filter(c => c.level === level)
      }

      return results
    } catch (error) {
      reportError(error, { method: 'challengesService.search', query, category, level })
      throw error
    }
  },

  // Получить популярные челленджи
  async getPopular(limit = 4) {
    try {
      await delay(200)
      return [...defaultChallenges]
        .sort((a, b) => b.participants - a.participants)
        .slice(0, limit)
    } catch (error) {
      reportError(error, { method: 'challengesService.getPopular' })
      throw error
    }
  },

  // Категории и уровни
  getCategories() {
    return categories
  },

  getLevels() {
    return levels
  },
}

export default challengesService
