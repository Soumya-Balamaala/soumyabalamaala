import { ACCODE, getJson } from './shared';
import type { PublicResume, ResumeSection } from './publicResume';

/**
 * Achievements come from the resume's "Achievements" section (the API has no separate achievements endpoint).
 * Tries the primary resume first, then the published country resumes in order, and returns the first non-empty list.
 * GET /public/resume and GET /public/resume/{slug} (see SOU-api-documentation.md).
 */
const strip = (html: string) =>
  html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

function itemsOf(section: ResumeSection): string[] {
  const c = section.content ?? {};
  const items = (c.items ?? []).map((s) => strip(s)).filter(Boolean);
  if (items.length) return items;
  // Rich text: one achievement per list item or paragraph.
  const blocks = (c.html ?? '').match(/<(li|p)[^>]*>[\s\S]*?<\/\1>/gi) ?? [];
  return blocks.map(strip).filter(Boolean);
}

function achievementsIn(resume?: PublicResume | null): string[] {
  const section = (resume?.sections ?? []).find((s) => /achievement/i.test(s.title ?? ''));
  return section ? itemsOf(section) : [];
}

type Body<T> = T & { data?: T };
const unwrap = <T,>(json: Body<T>): T => (json?.data ?? json) as T;

export async function fetchResumeAchievements(): Promise<string[]> {
  const main = unwrap(await getJson<Body<{ primary?: PublicResume; countries?: Array<{ slug: string }> }>>(`/api/public/resume?accode=${ACCODE}`));
  const fromPrimary = achievementsIn(main.primary);
  if (fromPrimary.length) return fromPrimary;

  for (const c of main.countries ?? []) {
    try {
      const one = unwrap(
        await getJson<Body<{ resume?: PublicResume }>>(`/api/public/resume/${encodeURIComponent(c.slug)}?accode=${ACCODE}&summary=true`),
      );
      const list = achievementsIn(one.resume);
      if (list.length) return list;
    } catch {
      /* try the next country resume */
    }
  }
  return [];
}

export interface Achievement {
  id: string;
  metric: string;
  title: string;
  description: string;
  descriptionParts: Array<{ text: string; highlight: boolean }>;
  icon: string;
  relatedTo: string | null;
}

/** Achievements managed in the console (Achievements module). Falls back to the resume's Achievements section. */
export async function fetchAchievements(): Promise<Achievement[]> {
  try {
    const res = await getJson<{ data?: { items?: Achievement[] } }>(`/api/achievements?accode=${ACCODE}&lang=en`);
    const items = res?.data?.items ?? [];
    if (items.length) return items;
  } catch {
    /* module off or API down: use the resume */
  }
  const lines = await fetchResumeAchievements();
  return lines.map((text, i) => ({
    id: `resume-${i}`,
    metric: '',
    title: '',
    description: text,
    descriptionParts: [{ text, highlight: false }],
    icon: '',
    relatedTo: null,
  }));
}
