import { ACCODE, getJson } from './shared';

// ── Page banners: GET /public/page-banners ──
export interface BannerSlide {
  image: { src: string; alt: string; width?: number; height?: number };
  title?: string;
  subtitle?: string;
  linkUrl?: string;
}

/** Active slides for one page, in console order. [] when the page has none. */
export async function fetchPageBanners(page: string): Promise<BannerSlide[]> {
  const result = await getJson<{ data?: { slides?: BannerSlide[] } }>(
    `/api/public/page-banners?accode=${ACCODE}&page=${encodeURIComponent(page)}`
  );
  const slides = result?.data?.slides;
  return Array.isArray(slides) ? slides.filter((s) => s?.image?.src) : [];
}

// ── Policies: GET /public/policies ──
export type PolicyType = 'privacy' | 'terms' | 'payment';
export const POLICY_TYPES: PolicyType[] = ['privacy', 'terms', 'payment'];

export interface Policy {
  policyType: PolicyType;
  title: string;
  html: string;
  sections?: { heading: string; points: string[] }[];
  effectiveDate?: string;
  version?: number;
}

/** Every published policy (privacy, terms, payment order). */
export async function fetchPolicies(): Promise<Policy[]> {
  const result = await getJson<{ data?: Policy[] }>(`/api/public/policies?accode=${ACCODE}`);
  return Array.isArray(result?.data) ? result.data : [];
}

/** One published policy, or null when it isn't published. */
export async function fetchPolicy(type: PolicyType): Promise<Policy | null> {
  try {
    const result = await getJson<{ data?: Policy }>(`/api/public/policies?accode=${ACCODE}&type=${type}`);
    return result?.data?.html ? result.data : null;
  } catch {
    return null;
  }
}

// ── Visit count: GET /visitors/count ──
export async function fetchVisitCount(): Promise<number | null> {
  const result = await getJson<{ data?: { total?: number } }>(`/api/visitors/count?accode=${ACCODE}`);
  const total = result?.data?.total;
  return typeof total === 'number' ? total : null;
}
