'use client';

import { motion } from 'framer-motion';
import { Trophy, Award } from 'lucide-react';
import { Reveal, SectionReveal, StaggerContainer, StaggerItem } from './motion';
import { useAchievements } from '@/lib/query/hooks';

/** Achievements from the console's journey entries. Renders nothing until there is data. */
export function Achievements() {
  const { data: achievements = [], isSuccess } = useAchievements();
  if (!isSuccess || achievements.length === 0) return null;

  return (
    <SectionReveal id="achievements" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex items-center justify-center gap-3 sm:mb-12">
            <span className="flex h-10 w-10 items-center justify-center rounded-card bg-gold text-navy">
              <Trophy size={20} />
            </span>
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Achievements</h2>
          </div>
        </Reveal>

        <StaggerContainer
          className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 ${achievements.length >= 3 ? 'lg:grid-cols-3' : ''}`}
          staggerDelay={0.08}
        >
          {achievements.map((a) => (
            <StaggerItem key={a.id} className="min-w-0">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover sm:p-7"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gold" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full border-[10px] border-[rgba(239,200,115,0.2)] transition-transform duration-500 group-hover:scale-125"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
                    <Award size={22} />
                  </span>
                  {a.date && (
                    <span className="rounded-full bg-sage-light/50 px-3 py-1 text-xs font-bold text-sage-dark">{a.date}</span>
                  )}
                </div>
                <h3 className="relative mt-5 text-lg font-bold leading-snug text-navy">{a.title}</h3>
                {a.bullets.length > 0 && (
                  <ul className="relative mt-3 space-y-2">
                    {a.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2.5 break-words text-sm leading-relaxed text-slate-text">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span className="min-w-0">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionReveal>
  );
}
