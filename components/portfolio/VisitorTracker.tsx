'use client';

import { useEffect } from 'react';
import { trackVisitor } from '@/lib/api/visitors';
import { trackingOff } from '@/lib/tracking';

export function VisitorTracker({ page }: { page: string }) {
  useEffect(() => {
    if (trackingOff()) return;
    trackVisitor(page, window.location.href);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
