'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ArrowRight, ArrowLeft, Linkedin } from 'lucide-react';
import { Reveal, SectionReveal } from './motion';
import { useTestimonials } from '@/lib/query/hooks';
import type { Testimonial } from '@/lib/api/testimonials';
import { labelize, resolveApiUrl } from '@/lib/utils';

const AUTO_MS = 8000;

function Avatar({ t, size }: { t: Testimonial; size: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy/10 font-bold text-navy ring-2 ring-white ${size}`}>
      {t.authorAvatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={resolveApiUrl(t.authorAvatarUrl)} alt={t.authorName} className="h-full w-full object-cover" />
      ) : (
        t.initials
      )}
    </span>
  );
}

export function Recommendations() {
  const { data: testimonials = [], isSuccess, isError } = useTestimonials();
  const loaded = isSuccess || isError;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // The section only mounts once testimonials finish loading, so the
  // browser's automatic hash-scroll (e.g. arriving via /#recommendations)
  // can fire before this exists in the DOM — retry it once we're mounted.
  useEffect(() => {
    if (loaded && testimonials.length > 0 && window.location.hash === '#recommendations') {
      document.getElementById('recommendations')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [loaded, testimonials.length]);

  const preview = testimonials.slice(0, 3);
  const count = preview.length;

  // Auto-advance; pauses on hover/focus and restarts whenever the selection changes.
  useEffect(() => {
    if (paused || count < 2) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % count), AUTO_MS);
    return () => clearTimeout(id);
  }, [active, paused, count]);

  if (!loaded || count === 0) return null;

  const current = preview[Math.min(active, count - 1)];
  const go = (dir: 1 | -1) => setActive((i) => (i + dir + count) % count);
  const arrowBtn =
    'flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy text-navy transition-colors hover:bg-navy hover:text-white';

  return (
    <SectionReveal id="recommendations" className="section-padding overflow-hidden bg-gradient-to-b from-white to-sage-light/20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
            <Quote size={48} className="fill-gold text-gold" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">Recommendations</h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            {/* Spotlight quote */}
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-7 shadow-card sm:p-10">
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 rotate-180 text-[rgba(239,200,115,0.22)] sm:h-52 sm:w-52"
                strokeWidth={1}
              />
              <AnimatePresence mode="wait">
                <motion.figure
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="relative flex h-full flex-col"
                  aria-live="polite"
                >
                  <blockquote className="break-words text-base leading-relaxed text-slate-text sm:text-lg sm:leading-relaxed">
                    &ldquo;{current.content}&rdquo;
                  </blockquote>
                  {current.subjectLabel && (
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-sage-dark">{current.subjectLabel}</p>
                  )}
                  <figcaption className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
                    <Avatar t={current} size="h-14 w-14 text-base" />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-navy">{current.authorName}</p>
                      {current.authorTitle && <p className="text-sm text-slate-light">{current.authorTitle}</p>}
                      {current.authorCompany && <p className="text-sm text-slate-light">{current.authorCompany}</p>}
                      {current.relationshipType && (
                        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-light/70">{labelize(current.relationshipType)}</p>
                      )}
                    </div>
                    {current.authorLinkedInUrl && (
                      <a
                        href={current.authorLinkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${current.authorName} on LinkedIn`}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/5 text-slate-light transition-colors hover:bg-navy hover:text-white"
                      >
                        <Linkedin size={16} />
                      </a>
                    )}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Author picker + controls */}
            <div className="flex flex-col gap-4">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1" role="tablist" aria-label="Choose a recommendation">
                {preview.map((t, i) => {
                  const selected = i === active;
                  return (
                    <li key={t.id} className="min-w-0">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActive(i)}
                        className={`relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border p-3 text-left transition-colors ${
                          selected ? 'border-navy bg-navy text-white shadow-card' : 'border-slate-100 bg-white hover:border-navy/30'
                        }`}
                      >
                        <Avatar t={t} size="h-11 w-11 text-sm" />
                        <span className="min-w-0">
                          <span className={`block truncate text-sm font-bold ${selected ? 'text-white' : 'text-navy'}`}>{t.authorName}</span>
                          {t.authorTitle && (
                            <span className={`block truncate text-xs ${selected ? 'text-white/70' : 'text-slate-light'}`}>{t.authorTitle}</span>
                          )}
                        </span>
                        {/* auto-advance timer */}
                        {selected && count > 1 && (
                          <motion.span
                            key={`${t.id}-${paused}`}
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gold"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: paused ? 0 : 1 }}
                            transition={{ duration: paused ? 0 : AUTO_MS / 1000, ease: 'linear' }}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex items-center justify-center gap-3 lg:justify-start">
                <button type="button" onClick={() => go(-1)} aria-label="Previous recommendation" className={arrowBtn}>
                  <ArrowLeft size={16} />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next recommendation" className={arrowBtn}>
                  <ArrowRight size={16} />
                </button>
                <Link
                  href="/peer-recommendations"
                  className="ml-1 inline-flex items-center gap-2 rounded-pill border-2 border-navy px-6 py-2.5 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  View More <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </SectionReveal>
  );
}
