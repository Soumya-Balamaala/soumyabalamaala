'use client';

import type { LucideIcon } from 'lucide-react';
import { Accessibility, Award, BarChart3, Clock, Code2, Gauge, Layers, Rocket, ShieldCheck, ShoppingCart, Star, Trophy, Users, Zap } from 'lucide-react';
import type { Achievement } from '@/lib/api/achievements';
import { SectionReveal, StaggerContainer, StaggerItem } from './motion';
import { SectionHeader } from './SectionHeader';
import { useAchievements } from '@/lib/query/hooks';

interface Highlight {
  metric: string;
  title: string;
  parts: Achievement['descriptionParts'];
  relatedTo: string | null;
  icon: LucideIcon;
}

/** Icons chosen in the console. */
const ICON_BY_KEY: Record<string, LucideIcon> = {
  trophy: Trophy, shield: ShieldCheck, users: Users, rocket: Rocket, cart: ShoppingCart,
  chart: BarChart3, clock: Clock, star: Star, code: Code2, award: Award,
};

const ICONS: Array<[RegExp, LucideIcon]> = [
  [/uptime|incident|reliab|stabil/i, ShieldCheck],
  [/launch|saas|platform/i, Rocket],
  [/ssg|isr|performance|seo|speed|fast/i, Gauge],
  [/module|marketplace|component/i, Layers],
  [/deliver|on time/i, Zap],
  [/change request/i, Zap],
  [/accessib|wcag/i, Accessibility],
];

/** First figure in the text: "100%", "20+", "4 months", "3x"… */
const METRIC = /\b\d+(?:\.\d+)?(?:%|\+|x\b|\s?(?:months?|weeks?|years?|yrs?)\b)?/i;

function toHighlight(a: Achievement): Highlight {
  const text = a.description;
  const guessed = METRIC.exec(text)?.[0].replace(/\s?months?$/i, ' mo').replace(/\s?(years?|yrs?)$/i, ' yrs') ?? '';
  return {
    metric: a.metric || guessed,
    title: a.title,
    parts: a.descriptionParts?.length ? a.descriptionParts : [{ text, highlight: false }],
    relatedTo: a.relatedTo,
    icon: ICON_BY_KEY[a.icon] ?? ICONS.find(([re]) => re.test(text))?.[1] ?? Award,
  };
}

function Text({ parts, strong }: { parts: Highlight['parts']; strong: string }) {
  return <>{parts.map((p, i) => (p.highlight ? <strong key={i} className={strong}>{p.text}</strong> : <span key={i}>{p.text}</span>))}</>;
}

/** Impact highlights from the resume's Achievements section: one featured card and the rest beside it. */
export function Achievements() {
  const { data } = useAchievements();
  const items = (data ?? []).map(toHighlight);
  const [first, ...rest] = items;
  if (!first) return null;

  return (
    <SectionReveal id="achievements" className="section-padding bg-[#EEF1F7]">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Achievements"
          title="Impact I’ve delivered"
          subtitle="Measurable results from fintech production systems to products I launched on my own."
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" staggerDelay={0.07}>
          {/* Featured: the first achievement, larger and in navy */}
          <StaggerItem className={`min-w-0 sm:col-span-2 lg:col-span-1 ${rest.length > 2 ? 'lg:row-span-2' : ''}`}>
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-card-hover sm:p-9">
              <span aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border-[14px] border-[rgba(239,200,115,0.25)]" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-white/5" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-navy">
                <first.icon size={22} aria-hidden="true" />
              </span>
              <div className="relative mt-10">
                {first.metric && <p className="whitespace-nowrap text-5xl font-extrabold leading-none text-gold sm:text-6xl xl:text-7xl">{first.metric}</p>}
                {first.title && <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-gold/90">{first.title}</p>}
                <p className={`${first.metric || first.title ? 'mt-3' : ''} text-lg leading-relaxed text-white/90`}><Text parts={first.parts} strong="font-semibold text-gold" /></p>
                {first.relatedTo && <p className="mt-5 text-xs font-medium uppercase tracking-wider text-white/60">{first.relatedTo}</p>}
              </div>
            </article>
          </StaggerItem>

          {rest.map((h, i) => (
            <StaggerItem key={i} className="min-w-0">
              <article className="group flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <div className="flex items-start justify-between gap-3">
                  {h.metric ? (
                    <p className="whitespace-nowrap text-3xl font-extrabold leading-none text-navy xl:text-4xl">{h.metric}</p>
                  ) : (
                    <span aria-hidden="true" className="mt-3 h-1 w-10 rounded-full bg-gold" />
                  )}
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/25 text-navy transition-colors group-hover:bg-gold">
                    <h.icon size={20} aria-hidden="true" />
                  </span>
                </div>
                {h.title && <p className="mt-4 font-semibold text-navy">{h.title}</p>}
                <p className={`${h.title ? 'mt-2' : 'mt-4'} flex-1 text-sm leading-relaxed text-slate-text`}><Text parts={h.parts} strong="font-semibold text-navy" /></p>
                {h.relatedTo && <p className="mt-4 text-xs font-medium uppercase tracking-wider text-sage">{h.relatedTo}</p>}
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionReveal>
  );
}
