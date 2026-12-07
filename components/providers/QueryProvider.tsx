'use client';

import { useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { makeQueryClient } from '@/lib/query/client';
import { APP_VERSION } from '@/config';

// sessionStorage keeps fetched data across reloads and back/forward navigation
// in the same tab and clears it when the tab closes (the same behaviour as the
// earlier Zustand stores). Unavailable on the server and in some private
// modes, where caching simply stays in memory.
function sessionStorageOrUndefined(): Storage | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.sessionStorage;
  } catch {
    return undefined;
  }
}

export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(makeQueryClient);
  const [persister] = useState(() =>
    createSyncStoragePersister({ storage: sessionStorageOrUndefined(), key: 'portfolio-query-cache' })
  );

  return (
    <PersistQueryClientProvider
      client={client}
      // A new release discards cached data shaped by older code.
      persistOptions={{ persister, maxAge: 60 * 60_000, buster: APP_VERSION }}
    >
      {/* Honour the OS "reduce motion" setting for every framer-motion animation. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PersistQueryClientProvider>
  );
}
