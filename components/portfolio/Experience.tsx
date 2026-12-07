'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { SectionReveal } from './motion';
import { useTimeline } from '@/lib/query/hooks';
import type { TimelineEntry } from '@/lib/portfolio-data';
import { RetryButton } from './RetryButton';

/** "Jun 2025 to Aug 2026" -> "2025 – 2026"; "Jan 2021 to Present" -> "2021 – Present". */
function yearLabel(duration: string): string {
  const years = duration.match(/\d{4}/g) ?? [];
  const start = years[0];
  if (!start) return duration;
  const end = /present/i.test(duration) ? 'Present' : years[years.length - 1];
  return !end || end === start ? start : `${start} – ${end}`;
}

const ease = [0.22, 1, 0.36, 1] as const;

function TimelineCard({ entry }: { entry: TimelineEntry }) {
  const isWork = entry.type === 'work';
  const Icon = isWork ? Briefcase : GraduationCap;
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl bg-white p-5 text-left border-t-4 border-[#F5D488] shadow-[0_12px_32px_-12px_rgba(41,71,122,0.28)] sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FBF0D2] text-[#29477A]">
          <Icon size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#29477A]">{entry.title}</h3>
          <p className="mt-0.5 text-sm font-semibold text-[#4A6493]">{entry.organization}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-light">
        {entry.location && (
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} aria-hidden="true" /> {entry.location}
          </span>
        )}
        <span>{entry.duration}</span>
      </div>
      {entry.bullets.length > 0 && (
        <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-text marker:text-[#E2B84E]">
          {entry.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </motion.article>
  );
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const { data: timelineData = [], isPending: loading, isError, refetch, isFetching } = useTimeline();

  return (
    <SectionReveal id="experience" className="section-padding relative overflow-hidden bg-[#EAEFF7]">
      {/* soft background circle, as in the reference */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-[10%] h-96 w-96 rounded-full bg-white/25" />

      <div className="relative mx-auto max-w-5xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold uppercase tracking-wide text-[#29477A] sm:text-4xl">My Story</h2>
          <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-14 rounded-full bg-[#F5D488]" />
          <p className="mt-4 text-base leading-relaxed text-[#3A4A66]">
            From my first React components to production fintech and my own products, the roles that shaped how I build.
          </p>
        </motion.header>

        {loading ? (
          <p className="text-center text-sm text-slate-light">Loading timeline...</p>
        ) : isError ? (
          <div className="flex justify-center">
            <RetryButton message="Couldn't load the timeline right now." onRetry={() => refetch()} retrying={isFetching} />
          </div>
        ) : timelineData.length === 0 ? (
          <p className="text-center text-sm text-slate-light">No timeline entries yet.</p>
        ) : (
          <ol ref={ref} className="relative pb-10">
            {/* dashed track: left edge on phones, centre from md */}
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-[1.4rem] top-2 border-l-2 border-dashed border-[#8C9DBE] md:left-1/2 md:-translate-x-1/2"
            />
            {/* solid progress line that fills as you scroll */}
            <motion.span
              aria-hidden="true"
              style={{ scaleY: lineScale }}
              className="absolute bottom-6 left-[1.4rem] top-2 w-0.5 origin-top -translate-x-[0.5px] bg-[#29477A] md:left-1/2 md:-translate-x-1/2"
            />
            {/* arrow at the end of the track */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[1.4rem] h-0 w-0 -translate-x-1/2 border-x-[7px] border-t-[10px] border-x-transparent border-t-[#29477A] md:left-1/2"
            />

            {timelineData.map((entry, i) => {
              const cardLeft = i % 2 === 0; // desktop: alternate sides
              const years = yearLabel(entry.duration);
              return (
                // The whole row is observed (small elements are unreliable to observe).
                // once: false -> the row fades in on entering the viewport and fades
                // out again on leaving it, scrolling either way.
                <motion.li
                  key={`${entry.title}-${i}`}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.2 }}
                  className="relative grid grid-cols-[2.8rem_1fr] gap-x-4 pb-12 last:pb-4 md:grid-cols-[1fr_4rem_1fr] md:items-center md:gap-x-6"
                >
                  {/* node on the track */}
                  <motion.span
                    aria-hidden="true"
                    variants={{ hidden: { scale: 0.5, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
                    transition={{ duration: 0.4, ease }}
                    className="relative z-10 col-start-1 row-start-1 flex h-11 w-11 items-center justify-center self-start rounded-full border-2 border-[#F5D488] bg-white shadow-[0_0_0_6px_rgba(245,212,136,0.35)] md:col-start-2 md:h-14 md:w-14 md:self-center md:justify-self-center"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#29477A]" />
                  </motion.span>

                  {/* years: big text on the opposite side (desktop), label above the card (phones) */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, x: cardLeft ? 30 : -30 }, show: { opacity: 1, x: 0 } }}
                    transition={{ duration: 0.6, ease, delay: 0.1 }}
                    className={`col-start-2 row-start-1 flex items-center self-center md:row-start-1 ${
                      cardLeft
                        ? 'md:col-start-3 md:justify-start md:border-l-2 md:border-dotted md:border-[#E2B84E] md:py-10 md:pl-8'
                        : 'md:col-start-1 md:justify-end md:border-r-2 md:border-dotted md:border-[#E2B84E] md:py-10 md:pr-8'
                    }`}
                  >
                    <p className="text-lg font-semibold uppercase tracking-[0.08em] text-[#29477A] sm:text-xl md:text-3xl">
                      {years}
                    </p>
                  </motion.div>

                  {/* card */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, x: cardLeft ? -40 : 40, y: 10 }, show: { opacity: 1, x: 0, y: 0 } }}
                    transition={{ duration: 0.6, ease }}
                    className={`col-start-2 row-start-2 mt-3 min-w-0 md:row-start-1 md:mt-0 ${cardLeft ? 'md:col-start-1' : 'md:col-start-3'}`}
                  >
                    <TimelineCard entry={entry} />
                  </motion.div>
                </motion.li>
              );
            })}
          </ol>
        )}
      </div>
    </SectionReveal>
  );
}
