import type { PublicResume } from "@/lib/api/publicResume";
import { ProfileGrid } from "./ProfileGrid";
import { SectionRenderer } from "./SectionRenderer";

const TEXT_ALIGN = { left: "text-left", center: "text-center", right: "text-right" } as const;
const JUSTIFY = { left: "justify-start", center: "justify-center", right: "justify-end" } as const;

export function ResumeView({ resume }: { resume: PublicResume }) {
  const info = resume.basicInfo ?? {};
  const sections = [...(resume.sections ?? [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0),
  );
  const photo = info.photoUrl?.trim();
  // Header layout from the console: alignment of the name and details, and the photo on the left, right or above.
  const align = info.layout?.align ?? "left";
  const photoAt = info.layout?.photo ?? "left";
  const row = photoAt === "top" ? "flex-col" : photoAt === "right" ? "flex-col sm:flex-row-reverse print:flex-row-reverse" : "flex-col sm:flex-row print:flex-row";

  return (
    <article className="resume-card bg-white shadow-lg w-full max-w-[210mm] h-full mx-auto p-4 sm:p-[10mm] sm:min-h-[297mm] text-gray-900 overflow-hidden">
      <div className={`pb-3 border-b border-black last:border-b-0 flex ${row} ${photoAt === "top" ? "items-center" : "sm:items-center print:items-center"} gap-4`}>
        {photo && (
          <div className={`flex shrink-0 ${photoAt === "top" ? JUSTIFY[align] + " w-full" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt={info.fullName ?? "Photo"}
              className="h-20 w-20 sm:h-32 sm:w-32 rounded-full object-cover"
            />
          </div>
        )}
        <div className={`min-w-0 flex-1 w-full ${TEXT_ALIGN[align]}`}>
          <h1 className="text-[22pt] leading-none font-bold break-words mb-2">
            {info.fullName?.trim()}
          </h1>
          {info.title?.trim() && <p className="text-[11pt] font-semibold mb-1 break-words">{info.title}</p>}
          <ProfileGrid info={info} justify={JUSTIFY[align]} />
        </div>
      </div>
      {sections.map((s) => (
        <SectionRenderer key={s.id} section={s} />
      ))}
    </article>
  );
}
