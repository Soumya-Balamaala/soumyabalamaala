'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { Reveal, SectionReveal } from './motion';
import { useTestimonials } from '@/lib/query/hooks';
import { TestimonialCard } from './TestimonialCard';

const MAX = 3;

/** Up to three recommendations as scannable cards (photo, name, title), with a link to the rest. */
export function Recommendations() {
  const { data: testimonials = [], isSuccess, isError } = useTestimonials();
  const loaded = isSuccess || isError;

  // The section mounts after loading, so a /#recommendations arrival may have scrolled before it existed.
  useEffect(() => {
    if (loaded && testimonials.length > 0 && window.location.hash === '#recommendations') {
      document.getElementById('recommendations')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [loaded, testimonials.length]);

  if (!loaded || testimonials.length === 0) return null;
  const shown = testimonials.slice(0, MAX);

  return (
    <SectionReveal id="recommendations" className="section-padding bg-gradient-to-b from-white to-sage-light/20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Recommendations"
          title="What people say about working with me"
          subtitle="From managers, teammates and clients across fintech, SaaS and agency projects."
        />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((t, i) => (
            <li key={t.id} className="min-w-0">
              <Reveal delay={i * 0.05} className="h-full">
                <TestimonialCard testimonial={t} clamp />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <Link
            href="/peer-recommendations"
            className="inline-flex items-center gap-2 rounded-pill border-2 border-navy px-6 py-2.5 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            {testimonials.length > MAX ? `Read all ${testimonials.length} recommendations` : 'Read all recommendations'}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </SectionReveal>
  );
}
