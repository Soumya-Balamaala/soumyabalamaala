'use client';

import { motion } from 'framer-motion';
import { User, Globe2, Plane, FileCheck, Zap } from 'lucide-react';
import { Reveal, SectionReveal, StaggerContainer, StaggerItem } from './motion';
import { aboutInfo } from '@/lib/portfolio-data';

const icons = [Globe2, Plane, FileCheck, Zap];

const summary = [
  "Product-focused Software Engineer with approximately 5 years of experience in React.js, Next.js, TypeScript, Node.js, and full-stack development. I specialise in end-to-end product development, SaaS platforms, API integration, WCAG accessibility, and AI-assisted development, and I am currently looking for a Product Engineer role in the UAE to build scalable, innovative, and user-centric digital products.",
  "At M2P Fintech, I maintained 100% uptime for critical fintech modules (VKYC, DKYC, OCAC) by resolving 100+ high-priority production incidents and delivering 20+ change requests on time. I independently launched DMV Console, a multi-tenant SaaS platform with RBAC, Razorpay billing, and REST APIs, in 4 months, and built Rowth Farms, an e-commerce storefront using SSG/ISR. Earlier, I built Dost AI at Solaiera.ai and delivered SPAs and admin platforms at Kapil Technologies, VMax, and Talentkind.",
];

export function About() {
  return (
    <SectionReveal id="about" className="section-padding bg-white">
      {/* Reference layout: text on the left, a 2×2 grid of square tiles on the right */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <Reveal>
            <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
              <span className="flex h-10 w-10 items-center justify-center rounded-card bg-navy text-white">
                <User size={20} />
              </span>
              <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">About Me</h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4 text-center text-base leading-relaxed text-slate-text sm:text-lg lg:text-left">
              {summary.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <StaggerContainer className="mx-auto grid w-full max-w-md grid-cols-2 gap-3 sm:max-w-lg sm:gap-4 lg:max-w-none" staggerDelay={0.1}>
          {aboutInfo.map((info, i) => {
            const Icon = icons[i] ?? Globe2;
            return (
              <StaggerItem key={info.label} className="min-w-0">
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="flex aspect-square h-full flex-col items-center justify-center gap-3 rounded-card border border-slate-100 bg-sage-light/30 p-3 text-center shadow-card sm:gap-4 sm:p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-sage-dark shadow-sm sm:h-16 sm:w-16">
                    <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-light sm:text-xs">
                      {info.label}
                    </p>
                    <p className="mt-1 break-words text-sm font-bold leading-snug text-navy sm:text-base">{info.value}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </SectionReveal>
  );
}
