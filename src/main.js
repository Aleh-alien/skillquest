/**
 * main.js - SkillQuest Entry Point
 * Bootstraps Vuetify, Pinia, Router, and Sentry
 */

// import router from '@/router'
// import { initSentry } from '@/sentry/initSentry'
import * as Sentry from '@sentry/vue'
import { createApp } from 'vue'

// Plugins
import { registerPlugins } from '@/plugins'
import App from './App.vue'

// Styles
import 'unfonts.css'

// Create Vue app
const app = createApp(App)

// Initialize Sentry (before other plugins for better error tracking)
Sentry.init({
  app,
  dsn: 'https://8a74ed40c131d997113d24a867cc1fc8@o4510425740017664.ingest.de.sentry.io/4510426094305360',
  tracingOptions: {
    trackComponents: ['Header', 'Navigation', 'Footer'],
    hooks: ['create', 'mount'],
  },
  integrations: [
    // send console.log, console.warn, and console.error calls as logs to Sentry
    Sentry.consoleLoggingIntegration({ levels: ['log', 'warn', 'error'] }),
  ],

  tracesSampleRate: 0.1,
  // Enable logs to be sent to Sentry
  enableLogs: true,
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
})

// Register all plugins (Vuetify, Pinia, Router)
registerPlugins(app)

// Mount app
app.mount('#app')

console.log('🚀 SkillQuest initialized successfully!')
