'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ResumeDialog } from './ResumeDialog';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Recommendations', href: '#recommendations' },
  { label: 'Referral Hub', href: '/referral-hub' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileResumeOpen, setMobileResumeOpen] = useState(false);
  const [active, setActive] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    const ids = links.filter((l) => l.href.startsWith('#')).map((l) => l.href);
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      // Active = last navbar section whose top has passed just below the navbar.
      let current = '';
      for (const id of ids) {
        const el = document.querySelector(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = ids[ids.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const isActive = (href: string) =>
    href.startsWith('/') ? pathname === href : active === href;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-card border-b border-slate-100'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <a href="#hero" className="flex items-center gap-2">
          <Image
            src="/Portfolio_Logo_-1.png"
            alt="Soumya Balamaala logo"
            width={40}
            height={40}
            className="rounded-lg"
            priority
          />
          <span className="hidden whitespace-nowrap font-bold text-navy sm:block">Soumya Balamaala</span>
        </a>

        <ul className="hidden items-center gap-5 whitespace-nowrap xl:flex 2xl:gap-8">
          {links.map((link) => {
            const isRoute = link.href.startsWith('/');
            return (
              <li key={link.href}>
                {isRoute ? (
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'location' : undefined}
                    className={`group relative text-sm font-medium transition-colors hover:text-navy ${isActive(link.href) ? 'text-navy' : 'text-slate-text'}`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-200 group-hover:w-full ${isActive(link.href) ? 'w-full' : 'w-0'}`} />
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    aria-current={isActive(link.href) ? 'location' : undefined}
                    className={`group relative text-sm font-medium transition-colors hover:text-navy ${isActive(link.href) ? 'text-navy' : 'text-slate-text'}`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-200 group-hover:w-full ${isActive(link.href) ? 'w-full' : 'w-0'}`} />
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <ResumeDialog
          trigger={
            <button className="hidden rounded-pill bg-navy px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-navy-light hover:shadow-card xl:inline-block">
              Resume
            </button>
          }
        />

        <button
          onClick={() => setOpen(!open)}
          className="-mr-2 p-2 text-navy xl:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-white border-t border-slate-100 xl:hidden"
          >
            <ul className="flex max-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto overscroll-contain px-6 py-4">
              {links.map((link) => {
                const isRoute = link.href.startsWith('/');
                return (
                  <li key={link.href}>
                    {isRoute ? (
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(link.href) ? 'location' : undefined}
                        className={`block py-2 text-center hover:text-navy ${isActive(link.href) ? 'font-semibold text-navy' : 'text-slate-text'}`}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(link.href) ? 'location' : undefined}
                        className={`block py-2 text-center hover:text-navy ${isActive(link.href) ? 'font-semibold text-navy' : 'text-slate-text'}`}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                );
              })}
              <li>
                <button
                  onClick={() => {
                    setOpen(false);
                    setMobileResumeOpen(true);
                  }}
                  className="mt-2 block w-full rounded-pill bg-navy px-5 py-2 text-center font-semibold text-white"
                >
                  Resume
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <ResumeDialog open={mobileResumeOpen} onOpenChange={setMobileResumeOpen} />
    </motion.header>
  );
}
