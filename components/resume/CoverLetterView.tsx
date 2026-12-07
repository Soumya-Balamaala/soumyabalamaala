import type { ReactNode } from 'react';
import type { Align, CoverLetter } from '@/lib/api/publicResume';

const BLOCKS = ['header', 'date', 'recipient', 'subject', 'greeting', 'body', 'skills', 'signature'] as const;
type Block = (typeof BLOCKS)[number];
const TEXT_ALIGN: Record<Align, string> = { left: 'text-left', center: 'text-center', right: 'text-right' };

/**
 * The cover letter as the console lays it out: name in capitals, title, location, phone | email and note; "Date:";
 * "To," with the company, then the person or "Hiring Manager"; bold subject; greeting; body; key skills; sign-off and name.
 * `layout.order` sets the block order, `layout.hidden` leaves blocks out, blank fields are skipped.
 */
export function CoverLetterView({ letter, fallbackName }: { letter: CoverLetter; fallbackName?: string }) {
  const name = letter.candidateName?.trim() || fallbackName?.trim() || '';
  // The date the owner set on the letter; without one, the console shows today's date, so do the same.
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(letter.letterDate ?? '') ? new Date(`${letter.letterDate}T12:00:00`) : new Date();
  const date = (Number.isNaN(parsed.getTime()) ? new Date() : parsed).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const skills = (letter.keySkills ?? []).filter(Boolean);
  const contact = [letter.candidatePhone, letter.candidateEmail].map((s) => s?.trim()).filter(Boolean).join(' | ');
  const person = letter.companyPerson?.trim() || 'Hiring Manager';
  const layout = letter.layout ?? {};
  const align = TEXT_ALIGN[layout.align ?? 'left'];
  const headerAlign = TEXT_ALIGN[layout.headerAlign ?? 'left'];
  const hidden = new Set((layout.hidden ?? []).filter((b) => b !== 'body'));
  const order = [...(layout.order ?? []).filter((b): b is Block => (BLOCKS as readonly string[]).includes(b)), ...BLOCKS]
    .filter((b, i, all) => all.indexOf(b) === i);

  const blocks: Record<Block, ReactNode> = {
    header: (
      <header className={`break-words ${headerAlign}`}>
        {name && <p className="font-bold uppercase text-[12pt]">{name}</p>}
        {letter.candidateTitle?.trim() && <p>{letter.candidateTitle}</p>}
        {letter.candidateLocation?.trim() && <p>{letter.candidateLocation}</p>}
        {contact && <p>{contact}</p>}
        {letter.headerNote?.trim() && <p>{letter.headerNote}</p>}
      </header>
    ),
    date: <p className={align}><strong>Date:</strong> {date}</p>,
    recipient: (
      <address className={`not-italic break-words ${align}`}>
        <p className="font-bold">To,</p>
        {letter.companyName?.trim() && <p>{letter.companyName}</p>}
        <p>{person}</p>
      </address>
    ),
    subject: letter.subject?.trim() ? <p className={`font-bold break-words ${align}`}>Subject: {letter.subject}</p> : null,
    greeting: <p className={align}>Dear {person},</p>,
    body: letter.body?.trim() ? <div className={`resume-html cover-letter-body break-words ${align}`} dangerouslySetInnerHTML={{ __html: letter.body }} /> : null,
    skills: skills.length > 0 ? <p className={`break-words ${align}`}><strong>Key skills:</strong> {skills.join(' • ')}</p> : null,
    signature: (
      <div className={align}>
        <p>{letter.closing?.trim() || 'Sincerely,'}</p>
        {name && <p className="font-bold break-words">{name}</p>}
      </div>
    ),
  };

  return (
    <article className="resume-card bg-white shadow-lg w-full max-w-[210mm] h-full mx-auto p-4 sm:p-[12mm] sm:min-h-[297mm] text-[10pt] text-gray-900 overflow-hidden">
      <div className="space-y-3">
        {order.filter((b) => !hidden.has(b) && blocks[b]).map((b) => <div key={b}>{blocks[b]}</div>)}
      </div>
    </article>
  );
}
