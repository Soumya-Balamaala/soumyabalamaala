'use client';

import type { ReactNode } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useResumes } from '@/lib/query/hooks';
import { RetryButton } from './RetryButton';

interface ResumeDialogProps {
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Path of a resume page on this site (/resume, /resume-uae), so it also works on preview and local builds. */
const pagePath = (url: string, slug: string) => {
  try {
    return new URL(url).pathname;
  } catch {
    return slug === 'resume' ? '/resume' : `/resume-${slug}`;
  }
};

/** Lists the resumes; each opens its page in a new tab, where the resume and cover letter can be downloaded. */
export function ResumeDialog({ trigger, open, onOpenChange }: ResumeDialogProps) {
  const { data: resumes = [], isPending: loading, isError: error, refetch, isFetching } = useResumes();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="rounded-card sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-navy">My Resume</DialogTitle>
          <DialogDescription>Choose the version that fits the role you&apos;re hiring for. It opens in a new tab.</DialogDescription>
        </DialogHeader>
        <div className="mt-2 flex flex-col gap-3">
          {loading ? (
            <p className="py-4 text-center text-sm text-slate-light">Loading...</p>
          ) : error ? (
            <div className="py-4">
              <RetryButton message="Couldn't load resumes right now." onRetry={() => refetch()} retrying={isFetching} />
            </div>
          ) : resumes.length === 0 ? (
            <p className="py-4 text-center text-sm text-slate-light">No resumes available right now.</p>
          ) : (
            resumes.map((r) => (
              <a
                key={r.slug}
                href={pagePath(r.url, r.slug)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-card border border-slate-100 bg-white p-4 text-left shadow-card transition-shadow hover:shadow-card-hover"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/10 text-navy">
                    <FileText size={18} />
                  </span>
                  <span className="text-sm font-bold text-navy">
                    {r.type === 'primary' ? 'General resume' : `${r.label} resume`}
                  </span>
                </span>
                <ExternalLink size={18} className="text-sage-dark" />
              </a>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
