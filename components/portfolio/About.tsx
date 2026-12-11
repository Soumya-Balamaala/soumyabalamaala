'use client';

import Image from 'next/image';
import { Globe2, Plane, FileCheck, Zap, CheckCircle2 } from 'lucide-react';
import { Reveal, SectionReveal, StaggerContainer, StaggerItem } from './motion';
import { aboutInfo } from '@/lib/portfolio-data';
import { SectionHeader } from './SectionHeader';

const icons = [Globe2, Plane, FileCheck, Zap];

const intro =
  "I'm a product-focused software engineer with about five years of experience in React.js, Next.js, TypeScript and Node.js. I like owning a feature end to end, from the first wireframe to the production dashboard, and I'm now looking for a Product Engineer role in the UAE.";

const highlights = [
  'Kept critical fintech modules (VKYC, DKYC, OCAC) at 100% uptime at M2P Fintech, resolving 100+ high-priority incidents and delivering 20+ change requests on time.',
  'Launched DMV Console on my own in 4 months: a multi-tenant SaaS platform with RBAC, Razorpay billing and public REST APIs.',
  'Built Rowth Farms, an SSG/ISR storefront, plus Dost AI at Solaiera.ai and SPAs and admin platforms at Kapil Technologies, VMax and Talentkind.',
  'Care about accessibility (WCAG), performance and clean, reusable component systems, and use AI tools to ship faster.',
];

export function About() {
  return (
    <SectionReveal id="about" className="section-padding bg-white">
      {/* Text on the left; portrait, name, title and quick facts on the right */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <SectionHeader eyebrow="About me" title="An engineer who thinks like a product owner" align="left" />

          <Reveal delay={0.1}>
            <p className="text-center text-base leading-relaxed text-slate-text sm:text-lg lg:text-left">{intro}</p>
            <ul className="mt-6 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-left text-[15px] leading-relaxed text-slate-text">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-sage" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Portrait with name and title, and the quick facts recruiters look for */}
        <Reveal delay={0.1} className="mx-auto w-full max-w-md lg:max-w-none">
          <figure className="relative mx-auto max-w-sm">
            <span aria-hidden="true" className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] border-2 border-gold" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#EEF1F7] shadow-card">
              <Image
                src="/Soumya.png"
                alt="Soumya Balamaala"
                fill
                sizes="(min-width: 1024px) 384px, 90vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="relative -mt-10 mx-6 rounded-2xl bg-white px-5 py-4 text-center shadow-card">
              <p className="text-lg font-extrabold text-navy">Soumya Balamaala</p>
              <p className="text-sm text-slate-text">Senior Frontend Engineer | Product Engineer</p>
            </figcaption>
          </figure>

          <StaggerContainer className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3" staggerDelay={0.08}>
            {aboutInfo.map((info, i) => {
              const Icon = icons[i] ?? Globe2;
              return (
                <StaggerItem key={info.label} className="min-w-0">
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-slate-100 bg-sage-light/30 p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sage-dark shadow-sm">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-light">{info.label}</p>
                      <p className="break-words text-sm font-bold leading-snug text-navy">{info.value}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Reveal>
      </div>
    </SectionReveal>
  );
}
