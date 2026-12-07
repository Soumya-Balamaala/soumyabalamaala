'use client';

import { motion } from 'framer-motion';
import { BookOpen, ArrowUpRight, Target, Lightbulb, TrendingUp, Building2 } from 'lucide-react';
import { Reveal, SectionReveal, StaggerContainer, StaggerItem } from './motion';
import { useCaseStudies } from '@/lib/query/hooks';
import { resolveApiUrl } from '@/lib/utils';

const STEPS = [
  { key: 'challenge', label: 'Challenge', icon: Target },
  { key: 'solution', label: 'Solution', icon: Lightbulb },
  { key: 'results', label: 'Results', icon: TrendingUp },
] as const;

/** Published case studies from the console. Renders nothing until there is data. */
export function CaseStudies() {
  const { data: studies = [], isSuccess } = useCaseStudies();
  if (!isSuccess || studies.length === 0) return null;

  return (
    <SectionReveal id="case-studies" className="section-padding bg-gradient-to-b from-white to-sage-light/20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex items-center justify-center gap-3 sm:mb-12">
            <span className="flex h-10 w-10 items-center justify-center rounded-card bg-navy text-white">
              <BookOpen size={20} />
            </span>
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Case Studies</h2>
          </div>
        </Reveal>

        <StaggerContainer className="space-y-6 lg:space-y-8" staggerDelay={0.1}>
          {studies.map((cs, i) => {
            const steps = STEPS.filter((s) => cs[s.key]);
            const flip = i % 2 === 1;
            return (
              <StaggerItem key={cs.id}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`grid grid-cols-1 overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-card transition-shadow hover:shadow-card-hover ${
                    cs.coverImageUrl ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]' : ''
                  }`}
                >
                  {cs.coverImageUrl && (
                    <div className={`relative aspect-[16/10] bg-navy lg:aspect-auto ${flip ? 'lg:order-2' : ''}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={resolveApiUrl(cs.coverImageUrl)} alt={cs.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                    </div>
                  )}

                  <div className="min-w-0 p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-2">
                      {cs.clientName && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3 py-1 text-xs font-bold text-gold">
                          <Building2 size={12} /> {cs.clientName}
                        </span>
                      )}
                      {cs.industry && (
                        <span className="rounded-full bg-sage-light/50 px-3 py-1 text-xs font-bold text-sage-dark">{cs.industry}</span>
                      )}
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold leading-snug text-navy sm:text-2xl">{cs.title}</h3>
                    {cs.summary && <p className="mt-3 break-words text-sm leading-relaxed text-slate-text sm:text-base">{cs.summary}</p>}

                    {steps.length > 0 && (
                      <div className={`mt-6 grid grid-cols-1 gap-4 ${steps.length === 3 ? 'md:grid-cols-3' : steps.length === 2 ? 'md:grid-cols-2' : ''}`}>
                        {steps.map(({ key, label, icon: Icon }) => (
                          <div key={key} className="min-w-0 rounded-2xl bg-sage-light/20 p-4">
                            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-navy">
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold text-navy">
                                <Icon size={14} />
                              </span>
                              {label}
                            </p>
                            <p className="mt-2 whitespace-pre-line break-words text-sm leading-relaxed text-slate-text">{cs[key]}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {((cs.tags?.length ?? 0) > 0 || cs.caseStudyUrl) && (
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <ul className="flex flex-wrap gap-2">
                          {(cs.tags ?? []).map((t) => (
                            <li key={t} className="rounded-pill bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-text">
                              {t}
                            </li>
                          ))}
                        </ul>
                        {cs.caseStudyUrl && (
                          <a
                            href={cs.caseStudyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-pill bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                          >
                            Read case study <ArrowUpRight size={16} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </SectionReveal>
  );
}
