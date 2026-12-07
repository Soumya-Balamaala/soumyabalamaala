import { ACCODE, getJson } from './shared';
import { hasResumeContent, type PublicResume } from './publicResume';

/** One entry of GET /public/resume/downloads: the primary resume and published country resumes. */
export interface Resume {
  type: 'primary' | 'country' | string;
  label: string;
  countryCode: string | null;
  slug: string;
  url: string;
  downloadUrl: string;
  coverLetterDownloadUrl: string | null;
}

interface DownloadsResponse {
  resumes?: Resume[];
  data?: { resumes?: Resume[] };
}

/**
 * Resumes for the Download Resume dialog. The download URLs record each download
 * (with the visitor's location) on the server, so no separate tracking call is needed.
 */
export async function fetchResumes(): Promise<Resume[]> {
  const result = await getJson<DownloadsResponse>(`/api/public/resume/downloads?accode=${ACCODE}`);
  const list = result?.data?.resumes ?? result?.resumes;
  const resumes = Array.isArray(list) ? list.filter((r) => r.downloadUrl) : [];
  // Leave out resumes with nothing filled in yet (e.g. a blank general resume).
  const checks = await Promise.all(
    resumes.map(async (r) => {
      try {
        const path = r.type === 'primary'
          ? `/api/public/resume?accode=${ACCODE}`
          : `/api/public/resume/${encodeURIComponent(r.slug)}?accode=${ACCODE}`;
        const json = await getJson<{ data?: Record<string, PublicResume>; primary?: PublicResume; resume?: PublicResume }>(path);
        const body = (json?.data ?? json) as { primary?: PublicResume; resume?: PublicResume };
        return hasResumeContent(r.type === 'primary' ? body.primary : body.resume);
      } catch {
        return true; // Can't tell: keep it listed.
      }
    }),
  );
  return resumes.filter((_, i) => checks[i]);
}
