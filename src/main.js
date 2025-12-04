/**
 * main.js - SkillQuest Entry Point
 * Bootstraps Vuetify, Pinia, Router, and Sentry
 */

import { createApp } from 'vue'
// Plugins
import { registerPlugins } from '@/plugins'

import { initSentry } from '@/sentry/initSentry'
import App from './App.vue'

// Styles
import 'unfonts.css'

// Create Vue app
const app = createApp(App)

// Инициализируем Sentry ДО регистрации плагинов и mount
initSentry(app)

// Регистрируем все плагины (Vuetify, Pinia, Router и т.п.)
registerPlugins(app)

// Mount app
app.mount('#app')

console.log('🚀 SkillQuest initialized successfully!')
