'use client';

import { ArrowUpRight, Building2 } from 'lucide-react';
import { Reveal, SectionReveal } from './motion';
import { usePortfolioProjects } from '@/lib/query/hooks';
import { RetryButton } from './RetryButton';
import { FEATURED_HOSTS } from './FeaturedWork';
import { SectionHeader } from './SectionHeader';

const host = (u?: string) => {
  try {
    return u ? new URL(u).host.replace(/^www\./, '') : '';
  } catch {
    return '';
  }
};

/** The rest of the projects from the console, as a compact grid below the featured work. */
export function Projects() {
  const { data = [], isPending: loading, isError, refetch, isFetching } = usePortfolioProjects();
  const projects = data.filter((p) => !FEATURED_HOSTS.has(host(p.projectUrl)));

  if (!loading && !isError && projects.length === 0) return null;

  return (
    <SectionReveal id="projects" className="section-padding bg-gradient-to-b from-sage-light/20 to-white">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="More projects"
          title="Client and company work"
          subtitle="Production features and platforms I built inside product teams."
        />

        {loading ? (
          <p className="text-center text-sm text-slate-light">Loading projects...</p>
        ) : isError ? (
          <div className="flex justify-center">
            <RetryButton message="Couldn't load projects right now." onRetry={() => refetch()} retrying={isFetching} />
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <li key={p.id} className="min-w-0">
                <Reveal delay={Math.min(i, 5) * 0.05} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 pt-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy via-sage to-gold" />
                    <span aria-hidden="true" className="absolute right-5 top-5 text-3xl font-extrabold text-navy/5 transition-colors group-hover:text-gold/40">{String(i + 1).padStart(2, '0')}</span>
                    {p.associatedWith && (
                      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-sage-dark">
                        <Building2 size={13} aria-hidden="true" /> {p.associatedWith}
                      </p>
                    )}
                    <h3 className="mt-2 text-lg font-bold text-navy">{p.projectName}</h3>
                    <p className="mt-2 flex-1 break-words text-sm leading-relaxed text-slate-text">{p.tagline || p.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                      {p.skills.slice(0, 5).map((s) => (
                        <li key={s} className="rounded-pill bg-sage-light/30 px-2.5 py-0.5 text-[11px] font-semibold text-sage-dark">
                          {s}
                        </li>
                      ))}
                    </ul>
                    {p.projectUrl && (
                      <a
                        href={p.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
                      >
                        View project <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </SectionReveal>
  );
}
