'use client';

import type { LucideIcon } from 'lucide-react';
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Gauge,
  Layers,
  LayoutTemplate,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import { Reveal, SectionReveal, StaggerContainer, StaggerItem } from './motion';
import { SectionHeader } from './SectionHeader';
import { useSkills } from '@/lib/query/hooks';
import { RetryButton } from './RetryButton';

/** The tools recruiters look for first; shown as a highlighted row when they appear in the console's list. */
const CORE = ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Tailwind CSS', 'Redux', 'TanStack Query', 'PostgreSQL'];

/** An icon per category, picked from words in its name. */
const ICONS: Array<[RegExp, LucideIcon]> = [
  [/ai|assist/i, Bot],
  [/mobile|native/i, Smartphone],
  [/cloud|deploy|devops|hosting/i, Cloud],
  [/data|orm|sql/i, Database],
  [/test|perform|optimi/i, Gauge],
  [/backend|api|server/i, Server],
  [/state|fetch/i, Workflow],
  [/ui\/ux|design|figma/i, Palette],
  [/framework|styling|ui/i, LayoutTemplate],
  [/frontend/i, Layers],
  [/professional|competenc|soft/i, Users],
  [/language|program/i, Code2],
];
const iconFor = (name: string) => ICONS.find(([re]) => re.test(name))?.[1] ?? Sparkles;

export function Skills() {
  const { data: groups = [], isPending: loading, isError, refetch, isFetching } = useSkills();
  const all = new Set(groups.flatMap((g) => g.skills.map((s) => s.toLowerCase())));
  const core = CORE.filter((s) => all.has(s.toLowerCase()));

  return (
    <SectionReveal id="skills" className="section-padding bg-gradient-to-b from-white to-sage-light/20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Skills"
          title="The stack I ship with"
          subtitle="Frontend first, with the backend, data and delivery skills to take a product all the way to production."
        />

        {loading ? (
          <p className="text-center text-sm text-slate-light">Loading skills...</p>
        ) : isError ? (
          <div className="flex justify-center">
            <RetryButton message="Couldn't load skills right now." onRetry={() => refetch()} retrying={isFetching} />
          </div>
        ) : groups.length === 0 ? (
          <p className="text-center text-sm text-slate-light">No skills listed yet.</p>
        ) : (
          <>
            {core.length > 0 && (
              <Reveal>
                <div className="mb-8 rounded-3xl bg-navy p-6 text-center shadow-card sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-gold">Core stack</p>
                  <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
                    {core.map((s) => (
                      <li key={s} className="rounded-pill bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" staggerDelay={0.04}>
              {groups.map((g) => {
                const Icon = iconFor(g.skillsCategory);
                return (
                  <StaggerItem key={g.id} className="min-w-0">
                    <article className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/25 text-navy">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <h3 className="min-w-0 flex-1 font-bold leading-snug text-navy">{g.skillsCategory}</h3>
                        <span className="text-xs font-semibold text-slate-light">{g.skills.length}</span>
                      </div>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {g.skills.map((s) => (
                          <li key={s} className="rounded-pill bg-sage-light/30 px-2.5 py-1 text-xs font-semibold text-sage-dark">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </>
        )}
      </div>
    </SectionReveal>
  );
}
