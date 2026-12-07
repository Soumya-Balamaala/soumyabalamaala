'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { usePageBanners } from '@/lib/query/hooks';
import { resolveApiUrl } from '@/lib/utils';

const AUTO_MS = 6000;

/** Banner carousel from the console's Page Banners. Renders nothing when the page has no slides. */
export function PageBanner({ page }: { page: string }) {
  const { data: slides = [] } = usePageBanners(page);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [i, slides.length, paused]);

  if (slides.length === 0) return null;
  const s = slides[i % slides.length];
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  const body = (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-navy sm:aspect-[21/8]">
      <AnimatePresence mode="wait">
        <motion.img
          key={i}
          src={resolveApiUrl(s.image.src)}
          alt={s.image.alt || s.title || ''}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      {(s.title || s.subtitle) && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(20,28,56,0.85)] to-transparent p-5 sm:p-8">
          {s.title && <p className="text-xl font-extrabold text-white sm:text-3xl">{s.title}</p>}
          {s.subtitle && <p className="mt-1 text-sm text-white/85 sm:text-base">{s.subtitle}</p>}
        </div>
      )}
    </div>
  );

  return (
    <section aria-roledescription="carousel" aria-label="Highlights" className="px-4 py-8 sm:px-6 lg:px-8"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto max-w-6xl">
        {s.linkUrl ? <a href={s.linkUrl} className="block">{body}</a> : body}
        {slides.length > 1 && (
          <>
            <button type="button" aria-label="Previous slide" onClick={() => go(-1)}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-card hover:bg-gold">
              <ChevronLeft size={20} />
            </button>
            <button type="button" aria-label="Next slide" onClick={() => go(1)}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-card hover:bg-gold">
              <ChevronRight size={20} />
            </button>
            <div className="mt-4 flex justify-center gap-2">
              {slides.map((_, n) => (
                <button key={n} type="button" aria-label={`Slide ${n + 1}`} aria-current={n === i}
                  onClick={() => setI(n)}
                  className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-gold' : 'w-2 bg-slate-300'}`} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
