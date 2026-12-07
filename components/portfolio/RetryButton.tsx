'use client';

import { RotateCw } from 'lucide-react';

/**
 * Shown after TanStack Query has already retried a failed load with backoff.
 * Styled to match the site's existing secondary buttons.
 */
export function RetryButton({ onRetry, retrying, message }: { onRetry: () => void; retrying: boolean; message: string }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 text-left">
      <p className="text-sm text-red-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        disabled={retrying}
        className="inline-flex items-center gap-2 rounded-pill border-2 border-navy px-4 py-1.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white disabled:opacity-60"
      >
        <RotateCw size={14} className={retrying ? 'animate-spin' : ''} />
        {retrying ? 'Retrying…' : 'Try again'}
      </button>
    </div>
  );
}
