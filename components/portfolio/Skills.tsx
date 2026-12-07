'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Reveal, SectionReveal, StaggerContainer, StaggerItem } from './motion';
import { useSkills } from '@/lib/query/hooks';
import { RetryButton } from './RetryButton';

/** "React.js" -> "Re", "Tailwind CSS" -> "TC", "React Native with CLI" -> "RN". */
function initials(name: string): string {
  const words = name.replace(/\.(js|ts)$/i, '').split(/[\s-]+/).filter(Boolean);
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
  const w = words[0] ?? name;
  return w.charAt(0).toUpperCase() + w.charAt(1).toLowerCase();
}

// Badges cycle through the site's existing brand colours.
const TILE_STYLES = ['bg-navy text-white', 'bg-sage-light text-sage-dark', 'bg-gold/30 text-navy', 'bg-sage text-white'];

/** One endless ribbon of skill pills; the list is doubled so the loop is seamless. */
function Ribbon({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul
        aria-hidden="true"
        className={`flex w-max shrink-0 gap-3 py-1.5 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {[...items, ...items].map((skill, i) => (
          <li
            key={`${skill}-${i}`}
            className="flex shrink-0 items-center gap-2 rounded-full border border-slate-100 bg-white py-1.5 pl-1.5 pr-4 shadow-card"
          >
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-extrabold ${TILE_STYLES[i % TILE_STYLES.length]}`}>
              {initials(skill)}
            </span>
            <span className="whitespace-nowrap text-sm font-semibold text-navy">{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  const { data: skillsData = [], isPending: loading, isError, refetch, isFetching } = useSkills();
  const allSkills = skillsData.flatMap((g) => g.skills);
  const half = Math.ceil(allSkills.length / 2);

  return (
    <SectionReveal id="skills" className="section-padding overflow-hidden bg-gradient-to-b from-white to-sage-light/20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex items-center justify-center gap-3 sm:mb-12">
            <span className="flex h-10 w-10 items-center justify-center rounded-card bg-sage text-white">
              <Sparkles size={20} />
            </span>
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Skills &amp; Tech Stack</h2>
          </div>
        </Reveal>

        {loading ? (
          <p className="text-center text-sm text-slate-light">Loading skills...</p>
        ) : isError ? (
          <div className="flex justify-center">
            <RetryButton message="Couldn't load skills right now." onRetry={() => refetch()} retrying={isFetching} />
          </div>
        ) : skillsData.length === 0 ? (
          <p className="text-center text-sm text-slate-light">No skills listed yet.</p>
        ) : (
          <>
            {/* Moving ribbons: the whole stack at a glance (decorative; the grid below is the accessible list) */}
            <Reveal className="-mx-6 mb-10 space-y-3 md:-mx-12 lg:mx-0">
              <Ribbon items={allSkills.slice(0, half)} />
              <Ribbon items={allSkills.slice(half)} reverse />
            </Reveal>

            {/* Bento grid: the first category is a highlighted navy tile */}
            <StaggerContainer className="grid grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" staggerDelay={0.05}>
              {skillsData.map((group, gi) => {
                const featured = gi === 0;
                const wide = !featured && group.skills.length >= 4;
                return (
                  <StaggerItem
                    key={group.id}
                    className={`min-w-0 ${featured ? 'sm:col-span-2' : wide && gi === skillsData.length - 1 ? 'sm:col-span-2 lg:col-span-4' : wide ? 'sm:col-span-2' : ''}`}
                  >
                    <motion.article
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.2 }}
                      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 shadow-card transition-shadow hover:shadow-card-hover ${
                        featured ? 'bg-navy text-white sm:p-8' : 'border border-slate-100 bg-white'
                      }`}
                    >
                      {featured && (
                        <>
                          <span aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border-[14px] border-[rgba(239,200,115,0.25)] motion-safe:animate-float-slow" />
                          <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5" />
                        </>
                      )}
                      <div className="relative flex items-center justify-between gap-3">
                        <span className={`text-sm font-extrabold ${featured ? 'text-gold' : 'text-sage-dark'}`}>
                          {String(gi + 1).padStart(2, '0')}
                        </span>
                        <span className={`h-px flex-1 ${featured ? 'bg-white/20' : 'bg-slate-100'}`} />
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            featured ? 'bg-gold text-navy' : 'bg-sage-light/50 text-sage-dark'
                          }`}
                        >
                          {group.skills.length}
                        </span>
                      </div>
                      <h3 className={`relative mt-4 font-bold leading-snug ${featured ? 'text-2xl text-white sm:text-3xl' : 'text-lg text-navy'}`}>
                        {group.skillsCategory}
                      </h3>

                      <ul className={`relative mt-auto flex flex-wrap gap-2 pt-5 ${featured ? 'sm:gap-3' : ''}`}>
                        {group.skills.map((skill, si) => (
                          <li
                            key={skill}
                            className={`flex max-w-full items-center gap-2 rounded-2xl py-1 pl-1 pr-3 ${
                              featured ? 'bg-white/10 sm:py-1.5' : 'bg-sage-light/20'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`flex shrink-0 items-center justify-center rounded-xl font-extrabold ${
                                featured ? 'h-9 w-9 bg-gold text-sm text-navy' : `h-7 w-7 text-[11px] ${TILE_STYLES[(gi + si) % TILE_STYLES.length]}`
                              }`}
                            >
                              {initials(skill)}
                            </span>
                            <span className={`min-w-0 text-sm font-semibold ${featured ? 'text-white' : 'text-navy'}`}>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.article>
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
