/**
 * Sentry initialization and utilities
 */
import * as Sentry from '@sentry/vue'

export function initSentry (app, router) {
  const dsn = import.meta.env.VITE_SENTRY_DSN
  const env = import.meta.env.VITE_SENTRY_ENV || import.meta.env.MODE

  // Если DSN не задан — не падаем, просто предупреждаем в dev
  if (!dsn) {
    if (import.meta.env.DEV) {
      console.warn('[Sentry] VITE_SENTRY_DSN is not set, Sentry is disabled')
    }
    return
  }

  const integrations = [
    // Performance + трекинг роутера (если есть)
    Sentry.browserTracingIntegration(
      router
        ? { router }
        : undefined,
    ),

    // Отправляем console.log / warn / error в Sentry
    Sentry.consoleLoggingIntegration({ levels: ['log', 'warn', 'error'] }),
  ]

  // Replay имеет смысл включать только в проде (или аккуратно в dev)
  if (env === 'production') {
    integrations.push(
      Sentry.replayIntegration({
        // По желанию можно добавить настройки маскировки
        // maskAllText: true,
        // blockAllMedia: true,
      }),
    )
  }

  Sentry.init({
    app,
    dsn,
    integrations,

    // Performance Monitoring
    // В проде меньше, в dev можно оставить 1.0
    tracesSampleRate: env === 'production' ? 0.1 : 1.0,
    tracePropagationTargets: ['localhost', /^https:\/\/skillquest/],

    // Session Replay (если интеграция включена)
    replaysSessionSampleRate: env === 'production' ? 0.05 : 0.1,
    replaysOnErrorSampleRate: 1.0,

    // Логи в консоли Sentry SDK лучше включать только в dev
    enableLogs: import.meta.env.DEV,

    sendDefaultPii: true,
    environment: env,
  })
}

// Custom error reporting utilities
export function reportError (error, context = {}) {
  Sentry.captureException(error, { extra: context })
}

export function reportMessage (message, level = 'info', context = {}) {
  Sentry.captureMessage(message, { level, extra: context })
}

export function reportImpossibleState (state) {
  Sentry.captureMessage('Impossible application state reached', {
    level: 'warning',
    extra: { state },
  })
}

/**
 * Performance tracking helper
 * Пример использования:
 *   withSpan('Load dashboard', 'task', () => {
 *     // твой код
 *   })
 */
export function withSpan (name, op = 'task', fn) {
  return Sentry.startSpan({ name, op }, fn)
}
