'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchJobPostings, type JobPosting } from '@/lib/api/jobPostings';
import { fetchPortfolioProjects, type PortfolioProject } from '@/lib/api/projects';
import { fetchResumes, type Resume } from '@/lib/api/resumes';
import { fetchSkills, type SkillsEntry } from '@/lib/api/skills';
import { fetchTenantConfig, type TenantConfig } from '@/lib/api/tenant';
import { fetchTestimonials, type Testimonial } from '@/lib/api/testimonials';
import { fetchJourneys, toTimeline, type JourneyEntry } from '@/lib/api/journeys';
import { fetchAchievements, type Achievement } from '@/lib/api/achievements';
import { fetchCaseStudies, type CaseStudy } from '@/lib/api/caseStudies';
import { fetchPageBanners, fetchPolicies, fetchVisitCount, type BannerSlide, type Policy } from '@/lib/api/content';
import type { TimelineEntry } from '@/lib/portfolio-data';

/** Query keys in one place so cache entries and invalidation stay consistent. */
export const queryKeys = {
  tenant: ['tenant-config'] as const,
  projects: ['portfolio-projects'] as const,
  timeline: ['journeys', 'raw'] as const,
  caseStudies: ['case-studies'] as const,
  skills: ['skills'] as const,
  testimonials: ['testimonials'] as const,
  resumes: ['resumes'] as const,
  jobPostings: ['job-postings'] as const,
  banners: (page: string) => ['page-banners', page] as const,
  policies: ['policies'] as const,
  visitCount: ['visit-count'] as const,
  achievements: ['achievements'] as const,
};

export const useTenantConfig = () =>
  useQuery<TenantConfig | null>({ queryKey: queryKeys.tenant, queryFn: () => fetchTenantConfig() });

export const usePortfolioProjects = () =>
  useQuery<PortfolioProject[]>({ queryKey: queryKeys.projects, queryFn: fetchPortfolioProjects });

// The timeline is derived from the cached journeys request.
export const useTimeline = () =>
  useQuery<JourneyEntry[], Error, TimelineEntry[]>({ queryKey: queryKeys.timeline, queryFn: fetchJourneys, select: toTimeline });

// Achievements come from the console's Achievements module (resume section as fallback).
export const useAchievements = () => useQuery<Achievement[]>({ queryKey: queryKeys.achievements, queryFn: fetchAchievements });

export const useCaseStudies = () => useQuery<CaseStudy[]>({ queryKey: queryKeys.caseStudies, queryFn: fetchCaseStudies });

export const useSkills = () => useQuery<SkillsEntry[]>({ queryKey: queryKeys.skills, queryFn: fetchSkills });

export const useTestimonials = () =>
  useQuery<Testimonial[]>({ queryKey: queryKeys.testimonials, queryFn: fetchTestimonials });

export const useResumes = () => useQuery<Resume[]>({ queryKey: queryKeys.resumes, queryFn: () => fetchResumes() });

export const useJobPostings = () =>
  useQuery<JobPosting[]>({ queryKey: queryKeys.jobPostings, queryFn: fetchJobPostings });

export const usePageBanners = (page: string) =>
  useQuery<BannerSlide[]>({ queryKey: queryKeys.banners(page), queryFn: () => fetchPageBanners(page) });

export const usePolicies = () => useQuery<Policy[]>({ queryKey: queryKeys.policies, queryFn: fetchPolicies });

export const useVisitCount = () => useQuery<number | null>({ queryKey: queryKeys.visitCount, queryFn: fetchVisitCount, staleTime: 5 * 60_000 });
