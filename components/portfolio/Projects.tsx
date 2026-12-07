'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ArrowUpRight, Building2 } from 'lucide-react';
import { Reveal, SectionReveal } from './motion';
import { usePortfolioProjects } from '@/lib/query/hooks';
import { RetryButton } from './RetryButton';

const ALL = 'All';

export function Projects() {
  const { data: projectsData = [], isPending: loading, isError, refetch, isFetching } = usePortfolioProjects();
  const [filter, setFilter] = useState(ALL);

  // Filter chips come from the projects' own "associated with" values.
  const groups = [ALL, ...Array.from(new Set(projectsData.map((p) => p.associatedWith).filter(Boolean)))];
  const visible = filter === ALL ? projectsData : projectsData.filter((p) => p.associatedWith === filter);

  return (
    <SectionReveal id="projects" className="section-padding bg-gradient-to-b from-sage-light/20 to-white">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-8 flex items-center justify-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-card bg-navy text-white">
              <FolderGit2 size={20} />
            </span>
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Projects</h2>
          </div>
        </Reveal>

        {loading ? (
          <p className="text-center text-sm text-slate-light">Loading projects...</p>
        ) : isError ? (
          <div className="flex justify-center">
            <RetryButton message="Couldn't load projects right now." onRetry={() => refetch()} retrying={isFetching} />
          </div>
        ) : projectsData.length === 0 ? (
          <p className="text-center text-sm text-slate-light">No projects listed yet.</p>
        ) : (
          <>
            {groups.length > 2 && (
              <Reveal delay={0.05}>
                {/* Swipeable on phones, wrapped and centred on larger screens */}
                <div
                  role="tablist"
                  aria-label="Filter projects"
                  className="-mx-6 mb-10 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
                >
                  {groups.map((g) => {
                    const selected = g === filter;
                    const n = g === ALL ? projectsData.length : projectsData.filter((p) => p.associatedWith === g).length;
                    return (
                      <button
                        key={g}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setFilter(g)}
                        className={`relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                          selected ? 'border-navy text-white' : 'border-slate-100 bg-white text-navy hover:border-navy/30'
                        }`}
                      >
                        {selected && (
                          <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                        )}
                        <span className="relative whitespace-nowrap">{g}</span>
                        <span className={`relative rounded-full px-2 text-xs font-bold ${selected ? 'bg-gold text-navy' : 'bg-sage-light/50 text-sage-dark'}`}>{n}</span>
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            )}

            <motion.ul layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              <AnimatePresence mode="popLayout">
                {visible.map((project, i) => (
                  <motion.li
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.04 }}
                    className="min-w-0"
                  >
                    <motion.article
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition-shadow hover:shadow-card-hover"
                    >
                      {/* Navy header band with index and organisation */}
                      <div className="relative overflow-hidden bg-navy px-6 pb-5 pt-6 text-white">
                        <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full border-[10px] border-[rgba(239,200,115,0.25)] transition-transform duration-500 group-hover:scale-125" />
                        <div className="relative flex items-center justify-between gap-3">
                          <span className="text-3xl font-extrabold text-gold">{String(projectsData.indexOf(project) + 1).padStart(2, '0')}</span>
                          {project.projectUrl ? (
                            <a
                              href={project.projectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${project.projectName}`}
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold hover:text-navy"
                            >
                              <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
                            </a>
                          ) : (
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/60">
                              <FolderGit2 size={18} />
                            </span>
                          )}
                        </div>
                        <h3 className="relative mt-3 text-lg font-bold leading-snug text-white">{project.projectName}</h3>
                        {project.associatedWith && (
                          <p className="relative mt-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gold">
                            <Building2 size={13} /> {project.associatedWith}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        {project.tagline && (
                          <p className="mb-3 border-l-4 border-gold pl-3 text-sm font-medium italic leading-snug text-navy">{project.tagline}</p>
                        )}
                        <p className="mb-5 break-words text-sm leading-relaxed text-slate-text">{project.description}</p>

                        <ul className="mt-auto flex flex-wrap gap-2">
                          {project.skills.map((skill) => (
                            <li
                              key={skill}
                              className="rounded-pill bg-sage-light/30 px-2.5 py-1 text-[11px] font-semibold text-sage-dark transition-colors group-hover:bg-gold/20 group-hover:text-navy"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>

                        {project.projectUrl && (
                          <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-navy-light"
                          >
                            View project <ArrowUpRight size={15} />
                          </a>
                        )}
                      </div>
                    </motion.article>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </>
        )}
      </div>
    </SectionReveal>
  );
}
