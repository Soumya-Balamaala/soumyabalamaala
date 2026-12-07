'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Linkedin, MessageSquareMore } from 'lucide-react';
import { Playfair_Display } from 'next/font/google';
import Image from 'next/image';
import { contactInfo } from '@/lib/portfolio-data';
import { useTenantConfig } from '@/lib/query/hooks';
import { resolveApiUrl } from '@/lib/utils';
import { ResumeDialog } from './ResumeDialog';

// Display serif for the greeting, as in the reference design.
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['600', '700'], display: 'swap' });

// Brand colours taken from the logo: navy #29477A and gold #F5D488.
// Gold is too light for text on this background, so it is used for fills,
// rings, underlines and highlights; navy carries the text (WCAG AA).
const NAVY_TEXT = 'text-[#29477A]';
const NAVY_BG = 'bg-[#29477A] hover:bg-[#213A66]';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' as const, delay },
});

export function Hero() {
  const { data: tenantConfig } = useTenantConfig();
  const pic = tenantConfig?.settings?.professionalPic;
  const profilePic = pic ? resolveApiUrl(pic) : '/Soumya.png';
  const linkedinHandle = contactInfo.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <section id="hero" className="relative overflow-hidden bg-[#EEF1F7] pt-24 lg:pt-20">
      {/* Decorative shapes (reference: rings and dots around the portrait) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute right-[24%] top-[18%] hidden h-14 w-14 rounded-full border-[3px] border-[#F5D488] motion-safe:animate-float lg:block" />
        <span className="absolute right-[22.6%] top-[17%] hidden h-6 w-6 rounded-full border-[3px] border-[#29477A] motion-safe:animate-float-slow lg:block" />
        <span className="absolute right-[15%] top-[28%] hidden h-7 w-7 rounded-full bg-[#F5D488] motion-safe:animate-float-slow lg:block" />
        <span className="absolute -left-3 top-[58%] h-7 w-7 rounded-full bg-white/80 motion-safe:animate-float" />
        <span className="absolute bottom-24 right-[30%] hidden h-7 w-7 rounded-full bg-white/80 motion-safe:animate-float-slow lg:block" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-[1fr_minmax(0,1.15fr)_1fr] lg:gap-6">
        {/* Left: greeting, title, primary action */}
        <motion.div {...fadeUp(0.05)} className="text-center lg:pb-24 lg:text-left">
          <h1 className={`${playfair.className} text-5xl font-bold leading-[1.1] text-[#1B2F52] sm:text-6xl`}>
            Hi,
            <br />
            I&rsquo;m{' '}
            <span className={`${NAVY_TEXT} bg-[linear-gradient(transparent_62%,#F5D488_62%,#F5D488_92%,transparent_92%)] px-1`}>Soumya</span>
          </h1>
          <p className="mt-4 text-lg font-medium text-[#1B2F52] sm:text-xl">Senior Frontend Engineer <span className="text-gold">|</span> Product Engineer <span className="mt-1 block text-base text-slate-text sm:text-lg">React.js, Next.js &amp; TypeScript Specialist</span></p>
          <a
            href="#contact"
            className={`mt-10 inline-flex items-center gap-6 rounded-md py-1.5 pl-4 pr-1.5 text-sm font-semibold text-white shadow-sm transition-colors ${NAVY_BG}`}
          >
            Hire Me
            <span className="flex h-8 w-9 items-center justify-center rounded bg-[#F5D488] text-[#29477A]">
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          </a>
        </motion.div>

        {/* Centre: portrait, anchored to the bottom of the section */}
        <motion.div {...fadeUp(0.15)} className="relative w-full self-end">
          <div className="relative mx-auto aspect-[3/4] w-[min(82vw,420px)] overflow-hidden rounded-t-2xl bg-[#EDF0F3] lg:w-full lg:max-w-[480px]">
            <Image
              src={profilePic}
              alt="Soumya Balamaala, Senior Frontend Engineer"
              fill
              preload
              sizes="(min-width: 1024px) 460px, 82vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Right: expertise, short pitch, CV */}
        <motion.div {...fadeUp(0.25)} className="text-center lg:pb-24 lg:text-left">
          <p className={`inline-flex items-center gap-2 text-sm font-semibold ${NAVY_TEXT}`}>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F5D488]" />
            Expert on
          </p>
          <p className="mt-3 text-2xl font-medium leading-snug text-[#1B2F52]">
            React &amp; Next.js, product-focused, and open to relocating to the UAE.
          </p>
          <p className="mx-auto mt-5 max-w-sm text-base leading-relaxed text-[#3A4A66] lg:mx-0">
            Looking for a product engineer to build scalable, user-centric SaaS and fintech products? Let&rsquo;s work
            together.
          </p>
          <ResumeDialog
            trigger={
              <button
                type="button"
                className={`mt-8 inline-flex items-center gap-1.5 border-b-2 border-[#F5D488] pb-1 text-base font-semibold ${NAVY_TEXT} hover:border-[#29477A]`}
              >
                Download CV <Download size={16} aria-hidden="true" />
              </button>
            }
          />
        </motion.div>
      </div>

      {/* Bottom corners: profile link and chat prompt */}
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-6 sm:justify-between pb-8 pt-8 md:px-12 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-0">
        <a
          href={contactInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 text-sm font-medium text-[#1B2F52] hover:underline"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#29477A] text-[#F5D488]">
            <Linkedin size={14} aria-hidden="true" />
          </span>
          {linkedinHandle}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href="#contact" className="inline-flex items-center gap-3 text-sm font-medium text-[#1B2F52] hover:underline">
          Let&rsquo;s Chat
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-[#29477A] text-[#F5D488]">
            <MessageSquareMore size={18} aria-hidden="true" />
            <span aria-hidden="true" className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#EEF1F7] bg-[#22C55E]" />
          </span>
        </a>
      </div>
    </section>
  );
}
