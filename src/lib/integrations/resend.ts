/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY || '';
const defaultFrom = process.env.EMAIL_FROM || 'care@nivarra.com';

let resendInstance: Resend | null = null;

/**
 * Lazy initialization of Resend client to prevent server failures when keys are absent.
 */
export function getResendClient(): Resend | null {
  if (!resendApiKey) {
    return null;
  }
  if (!resendInstance) {
    try {
      resendInstance = new Resend(resendApiKey);
    } catch (e) {
      console.error('[Resend Integration] Failed to instantiate SDK client:', e);
    }
  }
  return resendInstance;
}

export const emailSender = {
  /**
   * Dispatch a transactional email. Includes structured fallbacks for local test sandbox logs.
   */
  send: async (params: {
    to: string;
    subject: string;
    html: string;
    from?: string;
  }): Promise<{ success: boolean; id?: string; error?: string }> => {
    const resend = getResendClient();
    const sender = params.from || defaultFrom;

    if (!resend) {
      console.log('================================================================');
      console.log(`[Resend Sandbox Log] Transactional Email Triggered (No Key Active)`);
      console.log(`To:      ${params.to}`);
      console.log(`From:    ${sender}`);
      console.log(`Subject: ${params.subject}`);
      console.log(`Body Snippet: ${params.html.replace(/<[^>]*>/g, '').substring(0, 150)}...`);
      console.log('================================================================');
      return { success: true, id: 'resend_sandbox_id_99182' };
    }

    try {
      const response = await resend.emails.send({
        from: sender,
        to: [params.to],
        subject: params.subject,
        html: params.html
      });

      if (response.error) {
        console.error('[Resend] Call yielded errors:', response.error);
        return { success: false, error: response.error?.message };
      }

      return { success: true, id: response.data?.id };
    } catch (err: any) {
      console.error('[Resend] Transaction dispatch hit fatal error:', err);
      return { success: false, error: err?.message || 'Unknown SMTP SDK Failure' };
    }
  }
};
