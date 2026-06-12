/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Production configuration loader for Clerk Authentication
const clerkKey = ((import.meta as any).env?.VITE_CLERK_PUBLISHABLE_KEY as string) || (process?.env?.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY as string) || '';

export const clerkAdapter = {
  /**
   * Evaluates if Clerk authentication is fully loaded & configured.
   */
  isEnabled: (): boolean => {
    return !!clerkKey;
  },

  getPublishableKey: (): string => {
    return clerkKey;
  },

  /**
   * Mock profiles for local development sandbox environments.
   * Enables seamless UI interactions and zero dependency blockages when keys are not configured.
   */
  getMockUser: () => {
    return {
      id: 'u_pioneer',
      primaryEmailAddress: { emailAddress: 'demo@nivarra.com' },
      fullName: 'Tanuja Akash',
      firstName: 'Tanuja',
      lastName: 'Akash',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
      publicMetadata: {
        role: 'patient',
        stage: 'Active Menopause'
      }
    };
  }
};
