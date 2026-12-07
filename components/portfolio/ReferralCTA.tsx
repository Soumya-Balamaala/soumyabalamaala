'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { Reveal } from './motion';

/** Call-to-action banner pointing visitors to the Referral Hub. */
export function ReferralCTA() {
  return (
    <section aria-labelledby="referral-cta-title" className="px-6 py-12 md:px-12 lg:px-24 lg:py-16">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-navy px-6 py-10 text-center shadow-card-hover sm:px-10 md:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:text-left">
          {/* decorative rings */}
          <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border-[10px] border-[rgba(239,200,115,0.3)] motion-safe:animate-float-slow" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/5 motion-safe:animate-float" />

          <div className="relative flex flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold text-navy">
              <Users size={26} />
            </span>
            <div>
              <h2 id="referral-cta-title" className="text-2xl font-extrabold text-white sm:text-3xl">
                Join My Referral Network
              </h2>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-white/80">
                Looking for your next role? Browse open positions I can refer you for, or share your resume so I can
                connect you with the right opportunity.
              </p>
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="relative mt-8 shrink-0 lg:mt-0">
            <Link
              href="/referral-hub"
              className="inline-flex items-center gap-2 rounded-pill bg-gold px-7 py-3 font-semibold text-navy shadow-card transition-colors hover:bg-gold/90"
            >
              Join the Network <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}
