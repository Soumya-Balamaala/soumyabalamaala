'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

// A4 with 10mm margins, as in the print styles.
const CONTENT_W_MM = 190;
const CONTENT_H_MM = 277;
const PX_PER_MM = 96 / 25.4;
const PAGE_H = CONTENT_H_MM * PX_PER_MM;
const A4_W_MM = 210;
// Below this scale (phones) the pages would be too small to read: show one flowing card instead.
const MIN_FIT = 0.6;
// Places page 2 may start: the header, each section, and each entry, bullet or paragraph inside one.
// Whole entries and sections first; single bullets or paragraphs only if that would leave page 1 a quarter empty.
const BREAKS = '.resume-card > *, .resume-card .print-keep';
const FINE_BREAKS = '.resume-card li, .resume-card .resume-html p';

interface Layout {
  zoom: number;
  widthMm: number;
  /** Where page 2 starts, in unzoomed px; equal to `total` when everything fits on page 1. */
  cut: number;
  /** Where page 1 stops showing: before the divider line when page 2 starts a new section. */
  end1: number;
  /** Where page 2 starts showing: just past the divider line when it starts a new section. */
  start2: number;
  total: number;
}

/** Lays the card out at the width that zoom `z` gives, and returns where page 2 starts and whether it all fits on two pages. */
function measure(box: HTMLElement, z: number, maxPages = 2) {
  box.style.width = `${CONTENT_W_MM / z}mm`;
  const card = box.querySelector<HTMLElement>('.resume-card');
  if (!card) return null;
  const total = card.offsetHeight;
  if (total * z <= PAGE_H || maxPages === 1) return { cut: total, end1: total, start2: total, total, fits: total * z <= PAGE_H };
  const top = card.getBoundingClientRect().top;
  const lastFit = (sel: string) => {
    let best = 0;
    for (const n of card.querySelectorAll<HTMLElement>(sel)) {
      const t = n.getBoundingClientRect().top - top;
      if (t > 0 && t * z <= PAGE_H && t > best) best = t;
    }
    return best;
  };
  let cut = lastFit(BREAKS);
  if (cut * z < PAGE_H * 0.75) cut = Math.max(cut, lastFit(FINE_BREAKS));
  if (!cut) cut = PAGE_H / z;
  // If page 2 starts a section, stop page 1 above the previous section's bottom divider (and its padding).
  let end1 = cut;
  let start2 = cut;
  for (const c of Array.from(card.children) as HTMLElement[]) {
    const t = c.getBoundingClientRect().top - top;
    const prev = c.previousElementSibling as HTMLElement | null;
    if (prev && t <= cut && cut - t < 24) {
      const cs = getComputedStyle(prev);
      end1 = t - parseFloat(cs.borderBottomWidth) - parseFloat(cs.paddingBottom);
      // Into the section's empty top padding, so rounding cannot let the divider above show.
      start2 = t + Math.min(4, parseFloat(getComputedStyle(c).paddingTop) / 2);
      break;
    }
  }
  return { cut, end1, start2, total, fits: (total - cut) * z <= PAGE_H };
}

function computeLayout(box: HTMLElement, maxPages: number): Layout | null {
  let best = measure(box, 1, maxPages);
  if (!best) return null;
  let zoom = 1;
  if (!best.fits) {
    // Largest zoom that still fits on maxPages pages.
    let lo = 0.4;
    let hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (measure(box, mid, maxPages)?.fits) lo = mid;
      else hi = mid;
    }
    zoom = lo;
    best = measure(box, zoom, maxPages)!;
  }
  return { zoom, widthMm: CONTENT_W_MM / zoom, cut: best.cut, end1: best.end1, start2: best.start2, total: best.total };
}

/**
 * Shows the resume as A4 pages (at most two), shrinking the text only as much as needed to fit.
 * Page 2 starts at the first whole entry that doesn't fit on page 1. The pages are scaled down to the
 * column width so they never run under the cover letter, and the same two pages are what gets printed.
 * Phones show the resume as one scrolling card on screen.
 */
/** maxPages: 2 for the resume, 1 for the cover letter. */
export function ResumePages({ children, maxPages = 2 }: { children: ReactNode; maxPages?: 1 | 2 }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [fit, setFit] = useState(1);

  const run = useCallback(() => {
    const box = boxRef.current;
    if (box) setLayout(computeLayout(box, maxPages));
  }, [maxPages]);

  useLayoutEffect(run, [run]);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const later = () => {
      clearTimeout(t);
      t = setTimeout(run, 150);
    };
    document.fonts?.ready.then(run).catch(() => {});
    // The photo can change the header height once it loads.
    boxRef.current?.querySelectorAll('img').forEach((img) => img.complete || img.addEventListener('load', later, { once: true }));
    // Scale the A4 pages to the space the column has (browser zoom, narrow windows, cover letter alongside).
    const wrap = wrapRef.current;
    const ro = wrap ? new ResizeObserver(() => setFit(Math.min(1, wrap.clientWidth / (A4_W_MM * PX_PER_MM)))) : null;
    if (wrap) ro?.observe(wrap);
    return () => {
      clearTimeout(t);
      ro?.disconnect();
    };
  }, [run]);

  const paged = layout !== null && fit >= MIN_FIT;
  const twoPages = layout ? layout.total - layout.cut > 1 : false;
  const page = (offset: number, height: number, hidden: boolean, key: string) => (
    <div
      key={key}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className="resume-page mx-auto h-[297mm] w-[210mm] overflow-hidden bg-white p-[10mm] shadow-lg print:h-[277mm] print:w-[190mm] print:p-0 print:shadow-none"
    >
      <div className="overflow-hidden" style={{ height: `${height * layout!.zoom}px` }}>
        <div className="resume-paged" style={{ zoom: layout!.zoom, width: `${layout!.widthMm}mm`, marginTop: -offset }}>
          {children}
        </div>
      </div>
    </div>
  );

  return (
    <div ref={wrapRef} className="w-full">
      {/* One flowing card: phones on screen, and print if the pages could not be measured. */}
      <div className={`resume-flow ${paged ? 'hidden' : ''} ${layout ? 'print:hidden' : ''}`}>{children}</div>

      {layout && (
        <div
          className={`resume-pages flex-col gap-6 print:flex print:gap-0 ${paged ? 'flex' : 'hidden'}`}
          style={{ ['--fit' as string]: fit }}
        >
          {page(0, layout.end1, false, 'p1')}
          {twoPages && page(layout.start2, layout.total - layout.start2, true, 'p2')}
        </div>
      )}

      {/* Off-screen copy used only for measuring. */}
      <div aria-hidden inert className="pointer-events-none invisible fixed left-[-10000px] top-0 print:hidden">
        <div ref={boxRef} className="resume-paged">
          {children}
        </div>
      </div>
    </div>
  );
}
