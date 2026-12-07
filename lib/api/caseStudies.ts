import { ACCODE, getJson } from './shared';

export interface CaseStudy {
  id: number | string;
  title: string;
  clientName: string | null;
  industry: string | null;
  summary: string | null;
  challenge: string | null;
  solution: string | null;
  results: string | null;
  coverImageUrl: string | null;
  images: string[];
  tags: string[];
  caseStudyUrl: string | null;
  status?: string;
  displayOrder?: number;
}

/** Published case studies (the API already excludes drafts), in display order. */
export async function fetchCaseStudies(): Promise<CaseStudy[]> {
  const result = await getJson<{ data: CaseStudy[] }>(`/api/public/case-studies?accode=${ACCODE}`);
  const items = Array.isArray(result?.data) ? result.data : [];
  return items
    .filter((c) => c.title && (!c.status || c.status === 'published'))
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}
