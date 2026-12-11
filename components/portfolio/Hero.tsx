'use client';

import { motion } from 'framer-motion';
import { ArrowRight, FileText, MapPin } from 'lucide-react';
import Image from 'next/image';
import { ResumeDialog } from './ResumeDialog';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' as const, delay },
});


const proof = [
  { value: '5 yrs', label: 'shipping React products' },
  { value: '100+', label: 'production incidents resolved' },
  { value: '4 mo', label: 'to launch a multi-tenant SaaS' },
];

/**
 * Hero, following the portfolio-homepage anatomy: a bold value statement (H1), a short paragraph that
 * backs it up, primary actions, and the best design shot as the visual.
 */
export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#EEF1F7] pb-14 pt-24 lg:pb-16 lg:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#F5D488]/30 blur-3xl" />
        <span className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[#29477A]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.div {...fadeUp(0)} className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <Image src="/Soumya.png" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover object-top" preload />
            <span className="text-left text-sm leading-tight">
              <span className="block font-bold text-[#1B2F52]">Soumya Balamaala</span>
              <span className="block text-xs text-slate-text">Senior Frontend Engineer | Product Engineer</span>
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#1B2F52] sm:text-5xl lg:text-[2.75rem] xl:text-5xl"
          >
            I build fast, accessible{' '}
            <span className="bg-[linear-gradient(transparent_62%,#F5D488_62%,#F5D488_92%,transparent_92%)] px-1">React &amp; Next.js</span>{' '}
            products people enjoy using.
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mx-auto mt-4 max-w-xl text-base leading-relaxed sm:text-lg text-[#3A4A66] lg:mx-0">
            React.js, Next.js &amp; TypeScript specialist with about five years across fintech, SaaS and e-commerce. I
            take products from idea to production, from KYC modules running at 100% uptime to a multi-tenant SaaS
            platform I launched on my own.
          </motion.p>

          <motion.p {...fadeUp(0.2)} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#29477A]">
            <MapPin size={15} aria-hidden="true" /> Hyderabad, India · open to relocating to the UAE
          </motion.p>

          <motion.div {...fadeUp(0.26)} className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-pill bg-[#29477A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#213A66]"
            >
              See my work <ArrowRight size={16} aria-hidden="true" />
            </a>
            <ResumeDialog
              trigger={
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-pill border-2 border-[#29477A] bg-white px-6 py-2.5 text-sm font-semibold text-[#29477A] transition-colors hover:bg-[#29477A] hover:text-white"
                >
                  <FileText size={16} aria-hidden="true" /> Resume
                </button>
              }
            />
          </motion.div>

        </div>

        {/* Visual: the best design shot, in a browser frame, with a second project behind it */}
        <motion.div {...fadeUp(0.2)} className="mx-auto w-full max-w-2xl">
          <div className="relative pb-10 lg:pb-14">
          <a
            href="#work"
            aria-label="Rowth Farms storefront, see the project"
            className="absolute -right-2 bottom-0 hidden w-[52%] rotate-3 overflow-hidden rounded-xl border border-white bg-white shadow-xl transition-transform hover:rotate-1 sm:block"
          >
            <Image src="/work/rowth-farms.jpg" alt="" width={1440} height={900} sizes="(min-width: 1024px) 340px, 50vw" className="h-auto w-full" />
          </a>
          <a
            href="#work"
            className="relative block w-[92%] overflow-hidden rounded-2xl border border-white bg-white shadow-2xl sm:w-[88%]"
          >
            <span className="flex h-8 items-center gap-1.5 bg-[#E8EBF0] px-3" aria-hidden="true">
              <i className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
              <span className="ml-3 rounded bg-white px-2 py-0.5 text-[11px] text-slate-text">console.devmarvibe.com</span>
            </span>
            <Image
              src="/work/dmv-console.jpg"
              alt="DMV Console, the multi-tenant SaaS platform I designed and built"
              width={1440}
              height={900}
              preload
              sizes="(min-width: 1024px) 560px, 92vw"
              className="h-auto w-full"
            />
          </a>
          </div>

          {/* Proof numbers under the screenshots */}
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-[#29477A]/10 pt-6 text-center lg:text-left">
            {proof.map((p) => (
              <div key={p.label}>
                <dt className="sr-only">{p.label}</dt>
                <dd className="text-2xl font-extrabold text-[#1B2F52] sm:text-3xl">{p.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-slate-text sm:text-sm">{p.label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
