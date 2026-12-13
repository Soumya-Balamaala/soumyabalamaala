'use client';

import { useEffect } from 'react';
import { trackingOff } from '@/lib/tracking';

/** On every page: saves ?notrack=1 / ?notrack=0 (or #…notrack=1) for this browser, also when only the # changes. */
export function TrackingFlag() {
  useEffect(() => {
    trackingOff();
    const onHash = () => trackingOff();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return null;
}
