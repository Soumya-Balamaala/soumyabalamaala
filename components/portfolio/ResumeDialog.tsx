'use client';

import type { ReactNode } from 'react';
import { Download, FileText } from 'lucide-react';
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

export function ResumeDialog({ trigger, open, onOpenChange }: ResumeDialogProps) {
  const { data: resumes = [], isPending: loading, isError: error, refetch, isFetching } = useResumes();

  // The download URL itself records the download on the server.
  const download = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="rounded-card sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-navy">Download My Resume</DialogTitle>
          <DialogDescription>Choose the version that fits the role you&apos;re hiring for.</DialogDescription>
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
              <div key={r.slug} className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => download(r.downloadUrl)}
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
                  <Download size={18} className="text-sage-dark" />
                </button>
                {r.coverLetterDownloadUrl && (
                  <button
                    type="button"
                    onClick={() => download(r.coverLetterDownloadUrl!)}
                    className="ml-4 flex items-center justify-between gap-3 rounded-card border border-slate-100 bg-white px-4 py-3 text-left text-sm font-semibold text-navy transition-shadow hover:shadow-card"
                  >
                    {r.label} cover letter
                    <Download size={16} className="text-sage-dark" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
