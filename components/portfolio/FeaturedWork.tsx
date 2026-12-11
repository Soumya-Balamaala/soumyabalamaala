'use client';

import Image from 'next/image';
import { ArrowUpRight, FileText } from 'lucide-react';
import { Reveal, SectionReveal } from './motion';
import { useCaseStudies } from '@/lib/query/hooks';
import { SectionHeader } from './SectionHeader';

interface Work {
  key: string;
  title: string;
  kind: string;
  /** [Action] + [Measurable impact]. */
  headline: string;
  summary: string;
  stack: string[];
  url: string;
  image: string;
  imageAlt: string;
  /** Words that identify this project's case study (title, client or link). */
  aliases: string[];
}

/** Best work first. Hosts listed here are left out of "More projects" so nothing appears twice. */
export const FEATURED: Work[] = [
  {
    key: 'dmv-console',
    title: 'DMV Console',
    kind: 'Multi-tenant SaaS · personal product',
    headline: 'Launched a multi-tenant SaaS platform in 4 months that now runs several live businesses from one codebase.',
    summary:
      'One branded console for portfolios, resumes, recruitment and online stores. I designed the PostgreSQL schema, role-based access, Razorpay subscription billing, PDF generation and the public APIs that power each tenant’s website.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Sequelize', 'RBAC', 'Razorpay', 'TanStack Query'],
    url: 'https://console.devmarvibe.com',
    image: '/work/dmv-console.jpg',
    imageAlt: 'DMV Console home page',
    aliases: ['dmv', 'devmarvibe'],
  },
  {
    key: 'rowth-farms',
    title: 'Rowth Farms',
    kind: 'E-commerce storefront',
    headline: 'Moved a farm business from phone and WhatsApp orders to a self-serve online store with live stock and prices.',
    summary:
      'A mobile-first storefront with cart, wishlist, coupons, delivery slots and cash on delivery. Static generation with ISR keeps pages fast and search-friendly while prices and stock update without a redeploy.',
    stack: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS', 'SSG / ISR', 'Zustand', 'Zod'],
    url: 'https://rowthfarms.com',
    image: '/work/rowth-farms.jpg',
    imageAlt: 'Rowth Farms storefront home page',
    aliases: ['rowth'],
  },
  {
    key: 'portfolio',
    title: 'This portfolio',
    kind: 'Headless portfolio & referral hub',
    headline: 'Built a headless portfolio that updates the moment content changes in the console, with zero redeploys.',
    summary:
      'Experience, projects, resumes, cover letters and recommendations all come live from DMV Console. Resilient data fetching with retries and caching, A4 resume pages that fit two sheets, and an accessible, animated UI.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'TanStack Query', 'Framer Motion', 'Tailwind CSS'],
    url: 'https://soumyabalamaala.vercel.app',
    image: '/work/portfolio.jpg',
    imageAlt: 'Soumya Balamaala portfolio home page',
    aliases: ['portfolio', 'soumyabalamaala'],
  },
];

const host = (u: string) => {
  try {
    return new URL(u).host.replace(/^www\./, '');
  } catch {
    return '';
  }
};
export const FEATURED_HOSTS = new Set(FEATURED.map((w) => host(w.url)));

/** Featured projects in alternating rows: screenshot on one side, impact headline and links on the other. */
export function FeaturedWork() {
  const { data: caseStudies = [] } = useCaseStudies();
  const caseStudyFor = (w: Work) =>
    caseStudies.find((c) => {
      const text = [c.title, c.clientName, c.caseStudyUrl].filter(Boolean).join(' ').toLowerCase().replace(/\s+/g, '');
      return w.aliases.some((a) => text.includes(a));
    });

  return (
    <SectionReveal id="work" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Selected work" title="Products I’ve built and shipped" />

        <ol className="flex flex-col gap-16 lg:gap-24">
          {FEATURED.map((w, i) => {
            const cs = caseStudyFor(w);
            const flip = i % 2 === 1;
            return (
              <li key={w.key}>
                <Reveal>
                  <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
                    <a
                      href={w.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group block overflow-hidden rounded-2xl border border-slate-100 bg-[#EEF1F7] p-3 shadow-card transition-shadow hover:shadow-card-hover sm:p-4 ${flip ? 'lg:order-2' : ''}`}
                    >
                      <span className="block overflow-hidden rounded-xl">
                        <Image
                          src={w.image}
                          alt={w.imageAlt}
                          width={1440}
                          height={900}
                          sizes="(min-width: 1024px) 540px, 100vw"
                          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>

                    <div className={flip ? 'lg:order-1' : ''}>
                      <p className="text-sm font-semibold text-sage-dark">
                        <span className="mr-2 font-extrabold text-gold">{String(i + 1).padStart(2, '0')}</span>
                        {w.kind}
                      </p>
                      <h3 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">{w.title}</h3>
                      <p className="mt-4 border-l-4 border-gold pl-4 text-lg font-semibold leading-snug text-[#1B2F52]">{w.headline}</p>
                      <p className="mt-4 leading-relaxed text-slate-text">{w.summary}</p>
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                        {w.stack.map((s) => (
                          <li key={s} className="rounded-pill bg-sage-light/30 px-3 py-1 text-xs font-semibold text-sage-dark">
                            {s}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={w.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-pill bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                        >
                          Visit live site <ArrowUpRight size={16} aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                        {cs && (
                          <a
                            href="#case-studies"
                            className="inline-flex items-center gap-1.5 rounded-pill border-2 border-navy px-5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                          >
                            <FileText size={16} aria-hidden="true" /> Read the case study
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionReveal>
  );
}
