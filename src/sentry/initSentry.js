/**
 * Sentry initialization and utilities
 */
import * as Sentry from '@sentry/vue'

export function initSentry(app, router) {
  Sentry.init({
    app,
    dsn: 'https://71196217cb4f580befd609a7695c06f9@o4510425740017664.ingest.de.sentry.io/4510425741459536',
    integrations: [
      Sentry.browserTracingIntegration({ router }),
      Sentry.replayIntegration(),
      Sentry.consoleLoggingIntegration({ levels: ['log', 'warn', 'error'] }),
    ],
    // Performance Monitoring
    tracesSampleRate: 1.0,
    tracePropagationTargets: ['localhost', /^https:\/\/skillquest/],
    
    // Session Replay
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,

    // Enable logs
    enableLogs: true,
    sendDefaultPii: true,
    
    environment: import.meta.env.MODE,
  })
}

// Custom error reporting utilities
export function reportError(error, context = {}) {
  Sentry.captureException(error, { extra: context })
}

export function reportMessage(message, level = 'info', context = {}) {
  Sentry.captureMessage(message, { level, extra: context })
}

export function reportImpossibleState(state) {
  Sentry.captureMessage('Impossible application state reached', {
    level: 'warning',
    extra: { state },
  })
}

// Performance tracking
export function startTransaction(name, op = 'navigation') {
  return Sentry.startSpan({ name, op })
}
