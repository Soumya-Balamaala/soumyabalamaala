// Owner opt-out: open any page with ?notrack=1 once and this browser stops counting visits, resume and
// cover letter views and downloads. ?notrack=0 turns counting back on. Stored in localStorage, per browser.
const KEY = 'portfolio-notrack';

export function trackingOff(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const flag = new URLSearchParams(window.location.search).get('notrack');
    if (flag === '1') localStorage.setItem(KEY, '1');
    if (flag === '0') localStorage.removeItem(KEY);
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}
