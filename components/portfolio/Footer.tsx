'use client';

import { motion } from 'framer-motion';
import { Linkedin, Github, Globe, Heart, ArrowUp, Mail } from 'lucide-react';
import Image from 'next/image';
import NextLink from 'next/link';
import { Reveal } from './motion';
import { contactInfo } from '@/lib/portfolio-data';
import { APP_VERSION } from '@/config';
import { usePolicies, useVisitCount } from '@/lib/query/hooks';

const quickLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Recommendations', href: '#recommendations' },
  { label: 'Referral Hub', href: '/referral-hub' },
  { label: 'Contact', href: '#contact' },
  { label: 'Report a Vulnerability', href: '/report-vulnerability' },
];

const socials = [
  { icon: Linkedin, href: contactInfo.linkedin, label: 'LinkedIn' },
  { icon: Github, href: contactInfo.github, label: 'GitHub' },
  { icon: Globe, href: contactInfo.portfolio, label: 'Portfolio' },
  { icon: Mail, href: `mailto:${contactInfo.email}`, label: 'Email' },
];

export function Footer() {
  const { data: policies = [] } = usePolicies();
  const { data: visits } = useVisitCount();
  const linkClass =
    'group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-gold';
  const dot = <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/20 transition-colors group-hover:bg-gold" />;

  return (
    <Reveal>
      <footer className="relative overflow-hidden bg-navy-dark px-6 pb-8 pt-14 md:px-12 lg:px-24">
        {/* decorative rings */}
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[18px] border-[rgba(239,200,115,0.12)] motion-safe:animate-float-slow" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-white/[0.03]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.5fr)_minmax(0,1fr)] md:gap-12 md:text-left">
            {/* Brand */}
            <div className="flex flex-col items-center gap-4 md:items-start">
              <div className="flex items-center gap-3">
                <Image
                  src="/Portfolio_Logo_-1.png"
                  alt="Soumya Balamaala logo"
                  width={56}
                  height={56}
                  className="rounded-full ring-2 ring-[rgba(239,200,115,0.4)]"
                />
                <p className="text-lg font-bold text-white/70">Soumya Balamaala</p>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-white/70">
                Senior Frontend Engineer building scalable, user-centric SaaS and fintech products with
                React, Next.js and TypeScript.
              </p>
            </div>

            {/* Quick links in two columns */}
            <nav aria-label="Footer" className="flex flex-col items-center gap-4 md:items-start">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gold">Quick Links</h4>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-left">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith('/') ? (
                      <NextLink href={link.href} className={linkClass}>
                        {dot}
                        {link.label}
                      </NextLink>
                    ) : (
                      <a href={link.href} className={linkClass}>
                        {dot}
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Connect */}
            <div className="flex flex-col items-center gap-4 md:items-start">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gold">Connect</h4>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-center md:flex-row md:justify-between md:text-left">
            <div className="flex flex-col gap-1">
              <p className="flex items-center justify-center gap-1.5 text-sm text-white/60 md:justify-start">
                Made with <Heart size={14} className="text-gold" /> by Soumya Balamaala
              </p>
              <p className="text-xs text-white/40">
                &copy; {new Date().getFullYear()} Soumya Balamaala. All rights reserved. · v{APP_VERSION}
                {visits != null && visits > 0 && <> · {visits.toLocaleString('en-IN')} {visits === 1 ? 'visitor' : 'visitors'}</>}
              </p>
              {policies.length > 0 && (
                <nav aria-label="Policies" className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs md:justify-start">
                  {policies.map((p) => (
                    <a key={p.policyType} href={`/policies/${p.policyType}`} className="text-white/60 hover:text-gold">
                      {p.title}
                    </a>
                  ))}
                </nav>
              )}
            </div>
            <motion.a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Back to top"
              whileHover={{ y: -4 }}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-navy shadow-gold"
            >
              <ArrowUp size={18} />
            </motion.a>
          </div>
        </div>
      </footer>
    </Reveal>
  );
}
