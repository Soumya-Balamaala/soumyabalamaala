import { ACCODE } from './shared';

const API_BASE = 'https://console.devmarvibe.com';

export interface TimelineEntry {
  title?: string;
  organization?: string;
  location?: string;
  mode?: string;
  employmentType?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  link?: string;
  description?: string;
}

export interface EducationEntry {
  degree?: string;
  fieldOfStudy?: string;
  institution?: string;
  board?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  grade?: string;
  description?: string;
}

export type Align = 'left' | 'center' | 'right';

/** Every section's layout, as the console sends it (defaults filled in for older resumes). */
export interface SectionLayout {
  align?: Align;
  /** Dated sections: dates on the right of the title, or on their own line below. */
  dates?: 'right' | 'below';
  /** Add "(3 Years 3 Months)" after the dates. */
  showDuration?: boolean;
  /** Items or rich text in 1–3 columns (one column on phones). */
  columns?: number;
}

export interface ResumeSection {
  id: string | number;
  title?: string;
  type: 'richText' | 'bulletList' | 'keyValue' | 'timeline' | 'education' | string;
  order?: number;
  content?: {
    html?: string;
    items?: string[];
    entries?: Array<{ key?: string; value?: string } & TimelineEntry & EducationEntry>;
    layout?: SectionLayout;
  };
}

/** Header layout: alignment of the name and details, photo position, details per row. */
export interface HeaderLayout {
  align?: Align;
  photo?: 'right' | 'left' | 'top';
  columns?: number;
}

export interface CoverLetterLayout {
  hidden?: string[];
  headerAlign?: Align;
  align?: Align;
  order?: string[];
}

export interface BasicInfo {
  fullName?: string;
  title?: string;
  photoUrl?: string;
  phone?: string;
  email?: string;
  portfolio?: string;
  linkedin?: string;
  github?: string;
  location?: string;
  nationality?: string;
  visaStatus?: string;
  noticePeriod?: string;
  currentCtc?: string;
  expectedCtc?: string;
  links?: Array<{ label?: string; url?: string } | string>;
  layout?: HeaderLayout;
}

export interface CoverLetter {
  roleName?: string;
  companyName?: string;
  companyPerson?: string;
  candidateName?: string;
  candidateEmail?: string;
  candidatePhone?: string;
  candidateTitle?: string;
  candidateLocation?: string;
  headerNote?: string;
  closing?: string;
  keySkills?: string[];
  subject?: string;
  body?: string;
  layout?: CoverLetterLayout;
  updatedAt?: string;
}

export interface PublicResume {
  type?: 'primary' | 'country' | 'role' | string;
  label?: string;
  slug?: string;
  roleName?: string;
  basicInfo?: BasicInfo;
  sections?: ResumeSection[];
  coverLetter?: CoverLetter | null;
}

export interface CountryLink {
  countryCode?: string;
  label: string;
  slug: string;
}

export type FetchResult<T> = { ok: true; data: T } | { ok: false; status: number };

async function load<T>(path: string, init: RequestInit): Promise<FetchResult<T>> {
  try {
    const res = await fetch(`${API_BASE}${path}`, init);
    if (!res.ok) return { ok: false, status: res.status };
    const json = await res.json();
    return { ok: true, data: (json?.data ?? json) as T };
  } catch {
    return { ok: false, status: 503 };
  }
}

export function fetchPrimaryResume() {
  return load<{ version?: number; primary: PublicResume; countries?: CountryLink[] }>(
    `/api/public/resume?accode=${ACCODE}`,
    { next: { revalidate: 300 } }
  );
}

// Type is unknown before the response: slugs listed as countries are cached, anything else is treated as a private role link.
export async function fetchResumeBySegment(segment: string) {
  const primary = await fetchPrimaryResume();
  const isCountry = primary.ok && (primary.data.countries ?? []).some((c) => c.slug === segment);
  return load<{ version?: number; resume: PublicResume }>(
    `/api/public/resume/${encodeURIComponent(segment)}?accode=${ACCODE}`,
    isCountry ? { next: { revalidate: 300 } } : { cache: 'no-store' }
  );
}

const filled = (v: unknown) => typeof v === 'string' && v.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim() !== '';

/** True when at least one section has something to show (text, a list item or an entry with a filled field). */
export function hasResumeContent(resume?: PublicResume | null): boolean {
  return (resume?.sections ?? []).some((s) => {
    const c = s.content ?? {};
    if (filled(c.html)) return true;
    if ((c.items ?? []).some(filled)) return true;
    return (c.entries ?? []).some((e) =>
      Object.entries(e).some(([k, v]) => k !== 'key' && k !== 'link' && filled(v)),
    );
  });
}
