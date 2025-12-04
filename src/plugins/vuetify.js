/**
 * plugins/vuetify.js
 * SkillQuest Vuetify Configuration
 */

import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

import { createVuetify } from 'vuetify'

// Custom theme for SkillQuest
const skillQuestLight = {
  dark: false,
  colors: {
    background: '#FAFAFA',
    surface: '#FFFFFF',
    'surface-variant': '#F5F5F5',
    primary: '#6366F1',      // Indigo
    'primary-darken-1': '#4F46E5',
    secondary: '#EC4899',    // Pink
    'secondary-darken-1': '#DB2777',
    accent: '#8B5CF6',       // Purple
    error: '#EF4444',
    info: '#3B82F6',
    success: '#10B981',
    warning: '#F59E0B',
  },
}

const skillQuestDark = {
  dark: true,
  colors: {
    background: '#0F0F23',
    surface: '#1A1A2E',
    'surface-variant': '#252542',
    primary: '#818CF8',      // Lighter Indigo for dark mode
    'primary-darken-1': '#6366F1',
    secondary: '#F472B6',    // Lighter Pink
    'secondary-darken-1': '#EC4899',
    accent: '#A78BFA',       // Lighter Purple
    error: '#F87171',
    info: '#60A5FA',
    success: '#34D399',
    warning: '#FBBF24',
  },
}

export default createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: skillQuestLight,
      dark: skillQuestDark,
    },
  },
  defaults: {
    VBtn: {
      rounded: 'lg',
    },
    VCard: {
      rounded: 'lg',
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
    },
    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
    },
  },
})
