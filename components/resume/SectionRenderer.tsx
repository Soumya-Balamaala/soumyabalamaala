import type { Align, EducationEntry, ResumeSection, SectionLayout, TimelineEntry } from '@/lib/api/publicResume';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseYm(v?: string): { y: number; m: number } | null {
  const match = /^(\d{4})-(\d{1,2})/.exec(v ?? '');
  if (!match) return null;
  const m = Number(match[2]);
  if (m < 1 || m > 12) return null;
  return { y: Number(match[1]), m };
}

const fmt = (d: { y: number; m: number }) => `${MONTHS[d.m - 1]} ${d.y}`;

/** "Jan 2022 - Present", plus "(3 Years 3 Months)" when the section asks for the duration. */
function dateLine(e: { startDate?: string; endDate?: string; current?: boolean }, showDuration: boolean): string {
  const start = parseYm(e.startDate);
  if (!start) return '';
  const end = e.current ? null : parseYm(e.endDate);
  let duration = '';
  if (showDuration) {
    const now = new Date();
    const last = end ?? { y: now.getFullYear(), m: now.getMonth() + 1 };
    // Inclusive of both months.
    const total = (last.y - start.y) * 12 + (last.m - start.m) + 1;
    if (total > 0) {
      const yrs = Math.floor(total / 12);
      const mos = total % 12;
      const parts = [];
      if (yrs) parts.push(`${yrs} Year${yrs > 1 ? 's' : ''}`);
      if (mos) parts.push(`${mos} Month${mos > 1 ? 's' : ''}`);
      duration = ` (${parts.join(' ')})`;
    }
  }
  const endText = end ? fmt(end) : e.current || !e.endDate ? 'Present' : '';
  return `${fmt(start)}${endText ? ` - ${endText}` : ''}${duration}`;
}

const TEXT_ALIGN: Record<Align, string> = { left: 'text-left', center: 'text-center', right: 'text-right' };
/** One column on phones; the chosen 1–3 columns from small screens up and in print. */
const GRID: Record<number, string> = {
  1: '',
  2: 'grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-x-6 gap-y-1',
  3: 'grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-x-6 gap-y-1',
};
const TEXT_COLS: Record<number, string> = { 1: '', 2: 'sm:columns-2 print:columns-2 gap-x-6', 3: 'sm:columns-3 print:columns-3 gap-x-6' };

function layoutOf(section: ResumeSection) {
  const l: SectionLayout = section.content?.layout ?? {};
  const columns = l.columns === 2 || l.columns === 3 ? l.columns : 1;
  return {
    align: (l.align ?? 'left') as Align,
    datesBelow: l.dates === 'below',
    showDuration: l.showDuration === true,
    columns,
  };
}

function SectionTitle({ title }: { title?: string }) {
  return title ? <h2 className="text-[13pt] font-bold uppercase text-black mb-1">{title}</h2> : null;
}

/** Title line with the dates on the right, or the dates on their own line below. */
function EntryHead({ title, link, dates, datesBelow, centered }: { title: string; link?: string; dates: string; datesBelow: boolean; centered: boolean }) {
  const heading = title ? (
    <h3 className="text-[11.5pt] font-bold text-gray-900 break-words">
      {link ? <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline">{title}</a> : title}
    </h3>
  ) : null;
  if (datesBelow || centered) {
    return (
      <>
        {heading}
        {dates && <p className="text-[11pt] text-gray-800">{dates}</p>}
      </>
    );
  }
  return (title || dates) ? (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      {heading}
      {dates && <span className="text-[11pt] text-gray-800 whitespace-nowrap ml-auto">{dates}</span>}
    </div>
  ) : null;
}

type Lay = ReturnType<typeof layoutOf>;

function Timeline({ entries, heading, lay }: { entries: TimelineEntry[]; heading?: string; lay: Lay }) {
  return (
    <div className={lay.columns > 1 ? GRID[lay.columns] : 'space-y-2'}>
      {entries.map((e, i) => {
        const title = [e.title, e.organization].map((s) => s?.trim()).filter(Boolean).join(', ');
        const meta = [e.location, e.mode, e.employmentType].map((s) => s?.trim()).filter(Boolean).join(' | ');
        return (
          // Each entry is kept whole on one page; in one column the section heading rides with the first entry.
          <div key={i} className="print-keep break-inside-avoid-page">
            {i === 0 && lay.columns === 1 && <SectionTitle title={heading} />}
            <EntryHead title={title} link={e.link} dates={dateLine(e, lay.showDuration)} datesBelow={lay.datesBelow} centered={lay.align !== 'left'} />
            {meta && <p className="text-[11pt] font-semibold text-gray-800">{meta}</p>}
            {e.link?.trim() && (
              <p className="text-[11pt] text-gray-800 break-words [overflow-wrap:anywhere]">
                <span className="font-semibold">Link: </span>
                <a href={/^https?:\/\//i.test(e.link) ? e.link : `https://${e.link}`} target="_blank" rel="noopener noreferrer" className="underline">
                  {e.link.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')}
                </a>
              </p>
            )}
            {e.description && <div className="resume-html text-[11pt] text-gray-800 mt-0.5" dangerouslySetInnerHTML={{ __html: e.description }} />}
          </div>
        );
      })}
    </div>
  );
}

function Education({ entries, lay }: { entries: EducationEntry[]; lay: Lay }) {
  return (
    <div className={lay.columns > 1 ? GRID[lay.columns] : 'space-y-2'}>
      {entries.map((e, i) => {
        const title = [e.degree, e.fieldOfStudy].map((s) => s?.trim()).filter(Boolean).join(', ');
        const place = [e.institution, e.board, e.location].map((s) => s?.trim()).filter(Boolean).join(' | ');
        return (
          <div key={i} className="print-keep break-inside-avoid-page">
            <EntryHead title={title} dates={dateLine(e, lay.showDuration)} datesBelow={lay.datesBelow} centered={lay.align !== 'left'} />
            {place && <p className="text-[11pt] font-semibold text-gray-800">{place}</p>}
            {e.grade?.trim() && <p className="text-[11pt] text-gray-800">{e.grade}</p>}
            {e.description && <div className="resume-html text-[11pt] text-gray-800 mt-0.5" dangerouslySetInnerHTML={{ __html: e.description }} />}
          </div>
        );
      })}
    </div>
  );
}

function renderBody(section: ResumeSection, lay: Lay) {
  const c = section.content ?? {};
  // Centred or right-aligned lists drop the bullet marker indent so the text really sits in the middle / on the right.
  const listCls = lay.align === 'left' ? 'list-disc pl-5' : 'list-none pl-0';
  switch (section.type) {
    case 'richText':
      return c.html ? <div className={`resume-html text-[11pt] text-gray-800 ${TEXT_COLS[lay.columns]}`} dangerouslySetInnerHTML={{ __html: c.html }} /> : null;
    case 'bulletList': {
      const items = (c.items ?? []).filter(Boolean);
      if (!items.length) return null;
      return (
        <ul className={`${listCls} text-[11pt] text-gray-800 m-0 ${GRID[lay.columns]}`}>
          {items.map((it, i) => <li key={i} className="break-words">{it}</li>)}
        </ul>
      );
    }
    case 'keyValue': {
      const entries = (c.entries ?? []).filter((e) => e.key || e.value);
      if (!entries.length) return null;
      return (
        <ul className={`${listCls} text-[11pt] text-gray-800 list-outside m-0 ${GRID[lay.columns]}`}>
          {entries.map((e, i) => (
            <li key={i} className="break-words">
              {e.key && <span className="font-semibold">{e.key}: </span>}
              {e.value}
            </li>
          ))}
        </ul>
      );
    }
    case 'timeline': {
      const entries = (c.entries ?? []) as TimelineEntry[];
      return entries.length ? <Timeline entries={entries} heading={section.title} lay={lay} /> : null;
    }
    case 'education': {
      const entries = (c.entries ?? []) as EducationEntry[];
      return entries.length ? <Education entries={entries} lay={lay} /> : null;
    }
    default:
      return null;
  }
}

export function SectionRenderer({ section }: { section: ResumeSection }) {
  const lay = layoutOf(section);
  // A one-column timeline prints its heading with the first entry; everything else prints it above.
  const titleInside = section.type === 'timeline' && lay.columns === 1;
  const body = renderBody(section, lay);
  if (!body) return null;
  return (
    // Short sections (summary, skills, ...) are kept whole on one page. No divider under the last section.
    <section className={`pt-3 pb-3 border-b border-black last:border-b-0 ${TEXT_ALIGN[lay.align]} ${section.type === 'timeline' ? '' : 'print-keep'}`}>
      {!titleInside && <SectionTitle title={section.title} />}
      {body}
    </section>
  );
}
