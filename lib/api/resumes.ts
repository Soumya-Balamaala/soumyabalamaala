import { ACCODE, getJson } from './shared';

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
  return Array.isArray(list) ? list.filter((r) => r.downloadUrl) : [];
}
