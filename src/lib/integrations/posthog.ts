/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import posthog from 'posthog-js';

const posthogKey = ((import.meta as any).env?.VITE_POSTHOG_KEY as string) || (process?.env?.NEXT_PUBLIC_POSTHOG_KEY as string) || '';
const posthogHost = ((import.meta as any).env?.VITE_POSTHOG_HOST as string) || (process?.env?.NEXT_PUBLIC_POSTHOG_HOST as string) || 'https://us.i.posthog.com';

let isPosthogInitialized = false;

export const analytics = {
  /**
   * Lazily configures PostHog Web parameters dynamically.
   */
  init: () => {
    if (!posthogKey) {
      return;
    }
    if (!isPosthogInitialized) {
      try {
        posthog.init(posthogKey, {
          api_host: posthogHost,
          person_profiles: 'identified_only',
          capture_pageview: true,
          loaded: (ph) => {
            console.log('[PostHog] Analytics pipeline linked successfully.');
          }
        });
        isPosthogInitialized = true;
      } catch (err) {
        console.error('[PostHog] Connection error:', err);
      }
    }
  },

  /**
   * Identifies user cohorts for secure clinically-isolated analytics.
   */
  identify: (userId: string, properties: Record<string, any> = {}) => {
    if (posthogKey && isPosthogInitialized) {
      posthog.identify(userId, properties);
    } else {
      console.log(`[PostHog Mock] User Identified: ${userId}`, properties);
    }
  },

  /**
   * Tracks customer features, kheer orders, and somatic stretch engagement.
   */
  trackEvent: (eventName: string, properties: Record<string, any> = {}) => {
    if (posthogKey && isPosthogInitialized) {
      posthog.capture(eventName, properties);
    } else {
      console.log(`[PostHog Mock Event] Event Captured: "${eventName}"`, properties);
    }
  },

  reset: () => {
    if (posthogKey && isPosthogInitialized) {
      posthog.reset();
    }
  }
};
