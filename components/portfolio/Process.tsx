'use client';

import { motion } from 'framer-motion';
import { Workflow, Search, PenTool, Code2, Rocket } from 'lucide-react';
import { Reveal, SectionReveal, StaggerContainer, StaggerItem } from './motion';

const steps = [
  {
    icon: Search,
    title: 'Discover',
    text: 'Understand the product goals, users and constraints, and turn requirements into a clear scope.',
  },
  {
    icon: PenTool,
    title: 'Plan & Design',
    text: 'Break wireframes into reusable components, define state and API contracts, and pick the right stack.',
  },
  {
    icon: Code2,
    title: 'Build',
    text: 'Develop responsive, accessible, high-performance UI with React, Next.js and TypeScript, with clean, reviewed code.',
  },
  {
    icon: Rocket,
    title: 'Deliver & Support',
    text: 'Test, deploy to GCP, Firebase or Vercel, and monitor production so issues are resolved quickly.',
  },
];

export function Process() {
  return (
    <SectionReveal id="process" className="section-padding bg-gradient-to-b from-white to-sage-light/20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 flex items-center justify-center gap-3 sm:mb-12">
            <span className="flex h-10 w-10 items-center justify-center rounded-card bg-navy text-white">
              <Workflow size={20} />
            </span>
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">My Process</h2>
          </div>
        </Reveal>

        <StaggerContainer className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6" staggerDelay={0.1}>
          {/* connector line behind the step numbers on large screens */}
          <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t-2 border-dashed border-[#8C9DBE] lg:block" />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title} className="relative min-w-0">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col items-center text-center"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-navy text-lg font-extrabold text-gold shadow-card">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="mt-5 flex w-full flex-1 flex-col items-center rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-light/50 text-sage-dark">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-text">{text}</p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionReveal>
  );
}
