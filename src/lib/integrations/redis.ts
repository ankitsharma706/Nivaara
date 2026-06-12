/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Redis } from '@upstash/redis';

const redisUrl = process.env.UPSTASH_REDIS_REST_URL || '';
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || '';

let redisInstance: Redis | null = null;

/**
 * Lazy init REST Redis client for serverless compliance.
 */
export function getRedisClient(): Redis | null {
  if (!redisUrl || !redisToken) {
    return null;
  }
  if (!redisInstance) {
    try {
      redisInstance = new Redis({
        url: redisUrl,
        token: redisToken,
      });
    } catch (e) {
      console.error('[Redis Core] Connection token malformed:', e);
    }
  }
  return redisInstance;
}

export const cacheService = {
  /**
   * Safe set cache key-value with TTL (seconds).
   */
  set: async (key: string, value: any, ttlSecs: number = 3600): Promise<boolean> => {
    const client = getRedisClient();
    if (!client) return false;

    try {
      const dataStr = typeof value === 'string' ? value : JSON.stringify(value);
      await client.set(key, dataStr, { ex: ttlSecs });
      return true;
    } catch (e) {
      console.warn('[Redis Cache] Set failed:', e);
      return false;
    }
  },

  /**
   * Safe fetch cached value.
   */
  get: async <T>(key: string): Promise<T | null> => {
    const client = getRedisClient();
    if (!client) return null;

    try {
      const res = await client.get<string>(key);
      if (!res) return null;
      try {
        return JSON.parse(res) as T;
      } catch {
        return res as unknown as T;
      }
    } catch (e) {
      console.warn('[Redis Cache] Fetch failed:', e);
      return null;
    }
  },

  /**
   * Server-Side API Rate Limiting.
   * Protects endpoints (like Gemini Companion API) from malicious flooding.
   * Allows 'limit' requests per 'windowSeconds' per IP or unique identifier.
   */
  checkRateLimit: async (identifier: string, limit: number = 20, windowSeconds: number = 60): Promise<{
    allowed: boolean;
    remaining: number;
    resetTime: number;
  }> => {
    const client = getRedisClient();
    if (!client) {
      // Offline fallback: allow all
      return { allowed: true, remaining: 999, resetTime: Date.now() + windowSeconds * 1000 };
    }

    try {
      const key = `ratelimit:${identifier}`;
      const currentCount = await client.get<number>(key) || 0;

      if (currentCount >= limit) {
        return {
          allowed: false,
          remaining: 0,
          resetTime: Date.now() + (await client.ttl(key)) * 1000
        };
      }

      // Increment count
      const multi = client.pipeline();
      multi.incr(key);
      if (currentCount === 0) {
        multi.expire(key, windowSeconds);
      }
      await multi.exec();

      return {
        allowed: true,
        remaining: limit - (currentCount + 1),
        resetTime: Date.now() + windowSeconds * 1000
      };
    } catch (e) {
      console.error('[Redis Core] Rate check error:', e);
      // Fallback allowed under service disruption standard
      return { allowed: true, remaining: 1, resetTime: Date.now() };
    }
  }
};
