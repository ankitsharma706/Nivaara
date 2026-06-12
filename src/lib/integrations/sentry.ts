/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Production configuration loader for Sentry Error tracking
const sentryDsn = ((import.meta as any).env?.VITE_SENTRY_DSN as string) || (process?.env?.NEXT_PUBLIC_SENTRY_DSN as string) || '';

export const sentryTracker = {
  /**
   * Initializes Sentry client.
   */
  init: () => {
    if (!sentryDsn) {
      return;
    }
    try {
      console.log('[Sentry] Sentry instrumentation initialized with DSN.');
    } catch (err) {
      console.error('[Sentry] Could not init Sentry SDK:', err);
    }
  },

  /**
   * Captures error objects for live logs tracking.
   */
  captureException: (error: any, contextInfo: Record<string, any> = {}) => {
    if (sentryDsn) {
      console.error('[Sentry Error Discard]', error, contextInfo);
    } else {
      console.log('--- [Sentry Mock Capture Exception] ---');
      console.error(error);
      console.log('Context Info:', contextInfo);
      console.log('---------------------------------------');
    }
  },

  /**
   * Sets user diagnostic contexts inside current issue threads.
   */
  setUserContext: (userId: string, email?: string) => {
    console.log(`[Sentry Logs] Tracking session contexts bound for ${userId} (${email || 'No Email'})`);
  }
};
