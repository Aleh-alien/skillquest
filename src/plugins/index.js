/**
 * plugins/index.js
 * Registers Vuetify, Pinia, and Router
 */

import vuetify from './vuetify'
import pinia from '@/stores'
import router from '@/router'

export function registerPlugins(app) {
  app
    .use(pinia)    // Pinia first for store access
    .use(router)   // Router second
    .use(vuetify)  // Vuetify last
}
