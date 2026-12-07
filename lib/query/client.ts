import { QueryClient } from '@tanstack/react-query';
import { HttpError } from '@/lib/api/shared';

/** Attempts after the first failure, for reads. */
export const MAX_QUERY_RETRIES = 3;

/**
 * Retry a failed read unless the server gave a definite answer.
 * - Network errors and 5xx: transient, retry.
 * - 408 (timeout) and 429 (rate limited): retry, the server asked us to come back.
 * - Any other 4xx: the request itself is wrong; retrying returns the same error.
 */
export function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_QUERY_RETRIES) return false;
  if (error instanceof HttpError) {
    const { status } = error;
    if (status === 408 || status === 429) return true;
    return status >= 500;
  }
  return true;
}

/** Exponential backoff (1s, 2s, 4s, capped at 10s) with jitter so many tabs don't retry in lockstep. */
export function retryDelay(attemptIndex: number): number {
  const base = Math.min(1000 * 2 ** attemptIndex, 10_000);
  return base + Math.round(Math.random() * 250);
}

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: shouldRetryQuery,
        retryDelay,
        // Portfolio content changes rarely: reuse it for 5 minutes, keep it for the session.
        staleTime: 5 * 60_000,
        gcTime: 60 * 60_000,
        refetchOnWindowFocus: false,
      },
      mutations: {
        // Form submissions are not idempotent: an automatic retry after the
        // server already saved the first attempt would send a duplicate.
        // Forms offer a "Try again" button instead.
        retry: false,
      },
    },
  });
}
