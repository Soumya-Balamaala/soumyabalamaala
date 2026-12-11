'use client';

import { FileText, Mail, MessageSquare } from 'lucide-react';
import { Reveal } from './motion';
import { ResumeDialog } from './ResumeDialog';
import { contactInfo } from '@/lib/portfolio-data';

/** One last, clear action before the contact form and footer. */
export function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-title" className="px-6 py-16 md:px-12 lg:py-20">
      <Reveal>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-center shadow-card-hover sm:px-12 sm:py-16">
          <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border-[12px] border-[rgba(239,200,115,0.3)]" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-white/5" />

          <h2 id="final-cta-title" className="relative text-3xl font-extrabold text-white sm:text-4xl">
            Hiring a frontend or product engineer?
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
            I&rsquo;m open to roles in the UAE and available to join immediately. Let&rsquo;s talk about what you&rsquo;re building.
          </p>

          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center gap-2 rounded-pill bg-gold px-7 py-3 font-semibold text-navy transition-colors hover:bg-gold/90"
            >
              <Mail size={18} aria-hidden="true" /> Email me
            </a>
            <ResumeDialog
              trigger={
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-pill border-2 border-white/70 px-7 py-2.5 font-semibold text-white transition-colors hover:bg-white hover:text-navy"
                >
                  <FileText size={18} aria-hidden="true" /> View resume
                </button>
              }
            />
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-pill px-5 py-3 font-semibold text-white underline decoration-gold decoration-2 underline-offset-4"
            >
              <MessageSquare size={18} aria-hidden="true" /> Send a message
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
