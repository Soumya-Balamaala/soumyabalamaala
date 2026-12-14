# Soumya Balamaala — Portfolio

A personal portfolio and referral site for Soumya Balamaala, a Frontend Developer
(React.js / Full Stack). Built with Next.js (App Router) and Tailwind CSS, it
combines a one-page portfolio with a small set of interactive subpages —
resume downloads, a referral job board with application forms, a
recommendations wall, and a shareable "recommend me" form.

Live site: https://soumyabalamaala.vercel.app



### v2.29.3 — Content stays in English while the console adds languages (2026-12-15)

- Achievements, Skills and Projects are requested with lang=en. The console now publishes SOU in English and Arabic, and without lang its API would return every language at once.

### v2.29.2 — Achievements section, Skills in the navbar, active navbar link (2026-12-15)

- New Achievements section on the homepage, loaded from the console's achievements API (falls back to the achievements in the resume).
- Navbar and footer now list Work, About, Experience, Skills, Achievements, Recommendations, Referral Hub and Contact, in the same order as the sections on the page.
- The navbar highlights the section you are reading (navy text and gold underline) as you scroll, on desktop and in the mobile menu.
- Experience uses the same section heading style as the other sections.
- The API documentation (SOU-api-documentation.md) is now kept in the repository.

### v2.29.1 — notrack works on every page and after a # (2026-12-15)

- `?notrack=1` / `?notrack=0` is now read on every page (not only pages that count visits) and also after a `#`, e.g. `/#about?notrack=1` or `/#notrack=1`, including when only the `#` part changes.

### v2.29.0 — Skip counting your own visits (2026-12-14)

- Open any page once with `?notrack=1` (e.g. https://soumyabalamaala.vercel.app/?notrack=1) and that browser stops counting page visits, resume and cover-letter views and downloads; `?notrack=0` counts it again.
- Saved per browser (localStorage), so do it once on each browser and phone you use. Share the normal links with everyone else.
- Downloads send `notrack=1` to the console, which skips recording them (needs console 1.107.0).

### v2.28.2 — Resume and cover letter as separate tabs, View Portfolio button (2026-12-11)

- Resume pages show the resume and cover letter one at a time behind Resume / Cover Letter tabs on every screen size, instead of side by side on wide screens.
- New View Portfolio button next to the download buttons, back to the homepage.
- A cover-letter view is recorded when its tab is opened.
- Downloads unchanged: resume 2 A4 pages, cover letter 1.

### v2.28.1 — Hero fits the screen, About facts grid, 3 recommendations (2026-12-11)

- Hero is more compact so the See my work and Resume buttons stay on screen on laptops and zoomed browsers; the 5 yrs / 100+ / 4 mo numbers sit under the screenshots.
- About: the four quick facts (nationality, relocation, visa, notice period) are a full-width grid of cards, 4 across on desktop and 2 x 2 on phones.
- Homepage shows 3 recommendations, with a link to all of them.
- The "This portfolio" screenshot in Selected work now shows the current design.

### v2.28.0 — Cover letter date, resume changes show at once (2026-12-08)

- The cover letter shows the date set in the console (Letter date); without one it shows today, as the console does. It used the last-saved date before.
- Resumes and cover letters are fetched fresh on every visit (no 5-minute cache), so a change published in the console shows on the next page load.

### v2.28.0 — Homepage redesign following portfolio-homepage anatomy (2026-12-11)

- **Order:** sticky navbar → hero → selected work → more projects → case studies → about → experience → skills → achievements → recommendations → referral network → final call to action → contact → footer. "My Process" is no longer on the homepage.
- **Navbar:** Work, About, Experience, Testimonials, Referral Hub, Contact, with a primary **Resume** button.
- **Hero:** value statement H1, short supporting paragraph, See my work / Resume buttons, three proof numbers, and the DMV Console screenshot (Rowth Farms behind it) as the visual; photo, name and title in a badge.
- **Selected work:** DMV Console, Rowth Farms and this portfolio in alternating rows with screenshots (`public/work/`), [action] + [impact] headlines, stack and live links. A "Read the case study" button appears when a matching case study is published (matched by DevMarVibe/DMV, Rowth or portfolio in the title, client or link).
- **More projects:** the remaining console projects as compact cards.
- **About:** "An engineer who thinks like a product owner", short intro, four highlights, portrait with name and title, quick-fact cards.
- **Skills:** a Core stack band and one icon card per category; the scrolling ribbons and letter badges are gone.
- **Recommendations:** up to five scannable cards with Read more for long ones, and a link to all recommendations.
- **Final call to action:** "Hiring a frontend or product engineer?" with Email me, View resume and Send a message. The footer now also links your email.
- One shared section heading style across Work, Projects, About, Skills and Recommendations.

### v2.27.4 — A4 sheets for resume and cover letter (2026-12-07)

- The cover letter is shown and downloaded as one A4 sheet, shrinking the text only if needed; it no longer stretches to the resume's height.
- The resume stays at most two A4 sheets, on screen and in the download.

### v2.27.3 — Two-page resume download, no overlap, cleaner header (2026-12-07)

- Save as PDF prints the same two A4 pages shown on screen, so the resume no longer spills onto a third page.
- The A4 pages scale down to fit their column (browser zoom, narrower windows), so the resume no longer runs under the cover letter.
- "Download" button renamed to "Download Resume".
- Header contact details show without labels (Mobile, Email, …); screen readers still hear them.
- `SOU-api-documentation.md` added to .gitignore.

### v2.27.2 — Resume shown as two A4 pages, larger text (2026-12-07)

- Resume text is about 1pt larger (body 11pt, entry titles 11.5pt, headings 13pt, name 24pt).
- On screens 840px and wider the resume is shown as separate A4 pages (at most two), shrinking the text only as much as needed to fit. Page 2 starts at the first whole section or entry that does not fit; the section divider is hidden at the page break.
- Phones keep the single scrolling card; Save as PDF keeps its own two-page fit.

### v2.27.1 — Project links on resumes, empty resumes hidden (2026-12-07)

- Projects and experience entries with a link show it on its own line ("Link: rowthfarms.com"), clickable and visible in the PDF.
- Resumes with nothing filled in are hidden: left out of the Download CV dialog, `/resume` redirects to the first country version (or shows not found), and empty country/role links show not found.

### v2.27.0 — Resume & cover letter follow the console layout (2026-12-07)

- Resume header: name/details alignment and photo position (left, right or top) from the console, plus the job title under the name.
- Sections: per-section alignment, 1–3 columns, dates on the right or below, optional duration, and a new Education section type.
- Cover letter: console block order and hidden blocks, header and body alignment; header with title, location and note, "Date:", "To," recipient, bold subject, key skills and custom sign-off.
- Clearer paragraph spacing in cover letters; centred bullet lists keep their markers.

### v2.26.1 — Resume dialog opens resume pages, local Hero photo (2026-12-07)

- Download CV dialog: each resume (General, UAE…) opens its resume page in a new tab instead of
  downloading directly. The page has the Download and Download Cover Letter buttons, so the separate
  cover-letter row is gone.
- The Hero photo always uses the local `/Soumya.png`; the console's smaller copy looked blurred.

### v2.26.0 — Redesign, resume-based content & DMV Console API update (2026-12-07)

- **Data layer:** TanStack Query with retries and a session cache replaces the zustand stores.
- **Redesigned sections:** Hero, About, Skills, Experience, Projects (filter chips), Recommendations
  (spotlight carousel), Contact and Footer, with a full responsiveness pass (320–1920px).
- **New sections:** My Process, a Referral Network call-to-action, Achievements (journey entries of type
  `achievement`) and Case Studies. Achievements and Case Studies stay hidden until the console has data.
- **Content from the resume:** Senior Frontend Engineer | Product Engineer title, About summary,
  page metadata, footer copy and UAE relocation.
- **APIs now on `https://console.devmarvibe.com`** (per the SOU API documentation):
  - Case studies from `/public/case-studies`.
  - Download CV lists resumes from `/public/resume/downloads`, with cover letters when published.
  - New: page banner carousel (`/public/page-banners`, Home), policy pages at `/policies/{privacy|terms|payment}`
    with footer links (`/public/policies`), and a visitor counter (`/visitors/count`). Each hides when empty.
- **Visit tracking:** one visit per page; sections no longer record visits as they scroll into view.
- **Resume links:** cover-letter views are recorded (`target: cover_letter`), country resumes show their cover
  letter, and Download / Download Cover Letter go through the console's download endpoints so each download is
  recorded (falls back to Save as PDF if the console can't generate the PDF).

### v2.25.1 — Resume view tracking & header separators (2026-11-24)

- Role and country resume visits are now recorded against their own
  resume: the view beacon sends the bare segment (`{slug}` or
  `{slug}-{token}`) instead of `resume-{segment}`, which the backend
  could not match, so those visits were never saved.
- Header contact details are separated with `|`.
- No divider line is drawn under the last section of the resume.

### v2.25.0 — Resume download fixes (2026-11-23)

- Buttons renamed to **Download** / **Download Cover Letter**.
- Resume prints on A4 with 10mm margins on every page and is scaled down
  when needed so it never exceeds 2 pages.
- Timeline entries, bullets and short sections are never split across
  pages; section headings stay with their first entry.
- Header: photo beside the name with inline labelled contact details.

### v2.24.0 — Resume UI restyle (2026-11-08)

- Restyled the public resume to a black-only look matching the reference:
  name and profile grid (contacts left, attributes right) beside the
  photo, thin grey rules, uppercase black section headings.
- Removed the top rule and the title line under the name.
- Buttons, tabs, cover-letter highlight and link colours are now black.

### v2.23.0 — Public resume pages (2026-11-08)

- Added `/resume` (primary resume with a country switcher) and
  `/resume-[segment]` (country or private role resume) rendered as A4
  cards, with print CSS. Data comes from `/api/public/resume`.
- Role resumes are `noindex,nofollow`, fetched with `no-store`, and show
  the cover letter beside the resume from `lg` (tabs below `lg`).
  Country resumes revalidate every 300 seconds.
- Added Download PDF / Download Cover Letter buttons via `next.config.js`
  rewrites to the console download endpoints.
- Added once-per-session view tracking to `/api/public/resume-events`.

### v2.22.0 — Full-screen backend outage state (2026-09-09)

- Removed the bundled static-data fallback for Timeline, Skills, and
  Projects — a failed API call now surfaces as a real failure instead
  of silently substituting old hardcoded content.
- Added a backend health check (`lib/checkBackend.ts`, probing
  `/api/public/health`) that runs once on load. If the backend is
  unreachable, `BackendGate` replaces the entire page with a full-screen
  message (logo, explanation, and a "Try Again" button that re-checks
  and restores the site) instead of leaving broken or empty sections
  visible.

### v2.21.0 — Project card redesign & per-section visit tracking (2026-09-09)

- Redesigned the project cards: company badge moved to its own pill,
  added the project's tagline as an italic line above the description,
  restored the external-link icon (and a proper "View Project" link,
  later simplified back to just the icon) for projects that have a
  `projectUrl`, and made every card in a row stretch to equal height
  with its skill tags pinned to the bottom regardless of description
  length.
- Moved scroll-triggered visit tracking into `SectionReveal` itself,
  keyed by each section's own `id`. Every home-page section already
  renders through that one wrapper, so About, Skills, Experience,
  Projects, Recommendations, and Contact all now record a visit the
  moment they're actually scrolled into view — removed the
  one-off manual version this replaced on the Experience section.

### v2.20.0 — Refreshed Hero copy & metadata (2026-09-06)

- Updated the Hero section's summary paragraph and the "4.5+ yrs"
  badge (now 4.9+ yrs) to match the latest experience and stack
  (React.js, Next.js, TypeScript, 100+ incidents resolved with zero
  downtime across fintech platforms, expanding into Node.js,
  Express.js & PostgreSQL).
- Updated the page meta description to match, kept concise for SEO
  rather than reusing the full Hero paragraph verbatim.

### v2.19.0 — Live API integration for Timeline, Skills & Projects (2026-09-06)

- Replaced the static timeline, skills, and projects data with live
  fetches from the backend (`/api/journeys`, `/api/skills`,
  `/api/projects`), each cached in a shared, persisted store like the
  other API-backed sections. The Recommend Soumya form's "Company We
  Worked At" and "Project We Worked On" dropdowns now read from the
  same live data instead of the old static arrays.
- The My Story (Timeline) section now records a visit the moment it's
  actually scrolled into view, rather than relying on the page-load
  visit alone.
- **Known issue**: `/api/journeys`, `/api/skills`, and `/api/projects`
  currently don't send CORS headers, so browsers block the requests
  and these three sections fall back to their "couldn't load" state
  live — confirmed via real browser testing, not just `curl` (which
  isn't subject to CORS). Needs a backend fix (the same
  `Access-Control-Allow-Origin` headers `/api/public/testimonials`,
  `/api/master-options`, and `/api/files/{id}` already have) before
  this shows real data.

### v2.18.0 — Photo-only social share image (2026-08-31)

- Simplified the generated share-preview image to just the photo,
  filling the full 1200x630 card edge-to-edge (no name/title text
  overlay, no letterbox bars) — cropped and positioned to keep the
  face and shoulders well-framed.

### v2.17.0 — Fixed cropped social share preview (2026-08-31)

- Link previews on WhatsApp, LinkedIn, Slack, etc. were cropping the
  profile photo (cutting off the top of the head) — the metadata
  declared it as `1200x1200` when the actual file is a `1254x1354`
  portrait, so platforms miscalculated the crop for their standard
  `1200x630` landscape preview box.
- Added a generated `1200x630` branded OG image (navy gradient
  background, name/title/summary, full photo shown as a circular
  avatar) so the whole thing renders correctly everywhere instead of
  being cropped.
- Also fixed `buildMetadata()`, used by every subpage: it no longer
  forces fake `1200x1200` dimensions onto custom images either (e.g. a
  job posting's company logo, whose real size isn't known) and now
  defaults to the new generated image instead of the raw photo.

### v2.16.0 — Title rebrand & updated bio (2026-08-31)

- Retitled "Frontend Developer" to "Frontend Engineer" site-wide (page
  title/meta, Hero tagline, image alt text, About summary) — left the
  two historical job titles in the work timeline unchanged, since
  those reflect the actual title held at each company.
- Rewrote the About section bio into two paragraphs covering current
  stack (React.js ecosystem, Next.js, TypeScript, Redux Toolkit,
  PostgreSQL/MongoDB/Prisma) and recent highlights (M2P Fintech,
  Solaiera.ai, Kapil Technologies, VMax), updated to 4.9 years of
  experience; also refreshed the page meta description to match.
- Updated the profile photo.

### v2.15.0 — Public vulnerability report form (2026-08-27)

- Added `/report-vulnerability`, a public form for responsibly
  disclosing security issues (reporter details, title, vulnerability
  type, severity, affected URL, description, steps to reproduce,
  impact), submitting to the backend's `/api/vulnerability-reports`
  endpoint. Severity options are fetched live from
  `/api/master-options?category=vulnerability_severity` rather than
  hardcoded.
- Linked from the footer's Quick Links, and added to the sitemap.

### v2.14.0 — Backend-driven filenames, shared & persisted data stores (2026-08-27)

- Removed the same-origin résumé proxy added in v2.13.0: the backend
  now sends the correct filename itself, via a new `downloadFileName`
  field on each résumé record whose value matches the file's own
  `Content-Disposition` header exactly (and now sends proper CORS
  headers too) — so the frontend just links to the backend file
  directly again and trusts `downloadFileName` for the `download`
  attribute, no proxy needed.
- Résumé downloads are now triggered from a button (no `href` exposed
  in markup) via a temporary, programmatically-created link, so the
  download starts immediately without waiting on the visit-tracking
  calls that fire right alongside it.
- Added a shared, `sessionStorage`-persisted Zustand store per
  GET-based API (résumés, testimonials, job postings, tenant config).
  Previously every component fetched independently — e.g. three
  separate `<ResumeDialog>` instances (Hero, desktop Navbar, mobile
  Navbar) each called `/api/public/resumes` on mount. Now the first
  component to mount fetches once and every consumer shares the same
  cached result, which also survives page reloads/back-forward
  navigation within a tab.

### v2.13.0 — Reliable résumé filename via a same-origin proxy (2026-08-27)

- Both résumé downloads were coming through with the same wrong
  filename — the browser's cross-origin `download` attribute isn't
  reliably honored, so the server's own `Content-Disposition` filename
  won out instead (both files are correctly named differently on the
  backend; this was purely a browser cross-origin quirk).
- Removed the View action and the blob-`fetch()` download attempt from
  the previous release, since the backend's file endpoint sends no
  CORS headers at all, silently breaking that approach.
- Added a same-origin proxy route (`/api/resume/{id}`) that fetches
  the file server-side (no CORS involved) and re-serves it from this
  app's own domain with the exact filename set —
  `SoumyaB_React_4.8YOE.pdf` for both résumé variants, guaranteed
  regardless of browser behavior.

### v2.12.0 — Fixed résumé downloads, added View, custom filename (2026-08-27)

- Fixed résumé downloads doing nothing: the code read `r.fileUrl`, a
  field the API has never actually returned (it's `resume`) — so the
  download links had no destination at all.
- Downloads now fetch the file as a blob and save it through a
  same-origin `blob:` URL instead of linking directly to the
  cross-origin backend file, since the `download` attribute isn't
  reliably honored across origins; both résumé variants now save as
  `SoumyaB_React_4.8YOE.pdf`.
- Added a separate "View" action (eye icon) that opens the résumé in a
  new tab without downloading, tracked as its own visitor event
  (`resume-view-indian` / `resume-view-uae`) alongside the existing
  download tracking.

### v2.11.0 — Fixed Recommend Soumya's dropdown options (2026-08-27)

- The "How We Worked Together" and "You Are A" dropdowns on the
  Recommend Soumya form were stuck on "Loading..." forever — the
  endpoint they called (`/api/public/options/testimonials`) has been
  removed from the backend. Switched them to
  `/api/master-options?category=testimonials`, which also now returns
  proper display labels directly, so the local guess-the-label
  fallback (`labelize()`) was removed in favor of the API's own text.

### v2.10.0 — Custom file-upload fields for job applications (2026-08-27)

- Job application custom fields of type `file` (e.g. an uploaded
  certification) now actually render as a file picker instead of a
  plain text box, and submit as their own multipart part named
  `customField_{id}` — the contract the backend expects; a bare field
  id is silently ignored server-side, which would have looked like a
  successful submission while the file never arrived.
- Fixed dependent-field visibility for postings that leave
  `dependsOnValue` blank: it's now treated as "show once the
  controlling field has any answer" instead of an impossible exact
  match against `""`, which had kept a required upload field from ever
  appearing regardless of the user's answer.
- Custom file uploads are restricted to PDF only, capped at 1.5MB
  (validated on selection, not just on submit), with the limit shown
  upfront next to the upload button.

### v2.9.0 — Dependent job application fields, tracking & alignment fixes (2026-08-27)

- Job application custom fields now support conditional visibility: a
  field with `dependsOnFieldId`/`dependsOnValue` only appears (and is
  only actually required) once its controlling field matches that
  value, e.g. a funding-amount question that only shows up after
  answering "yes" to a self-funding checkbox.
- Fixed the submitted `customFieldResponses` payload to send every
  value as a string (matching the API's contract) instead of a JSON
  boolean for checkbox fields — this also matters for dependsOnValue
  matching server-side, which compares as a string.
- Recommendation cards are now left-aligned at every width instead of
  centered on mobile.
- Job apply page visits are now tracked by posting code instead of the
  internal numeric job id.

### v2.8.0 — Card centering, responsive timeline animation & subpage reveals (2026-08-27)

- Fixed a layout bug where a leftover card in the last row of the
  Skills and Recommendations grids (both the homepage preview and the
  full peer-recommendations wall) sat flush left instead of centered
  whenever the item count didn't evenly divide the column count —
  switched those grids from CSS Grid to a wrapping flexbox layout,
  which centers an incomplete row regardless of how many cards there
  are.
- My Story timeline: entries now animate in from the side only on
  desktop (where they alternate left/right); on mobile, where the
  layout collapses to a single left-aligned stack, they now rise from
  the bottom instead so the slide-in animation no longer shifts them
  out of alignment.
- Applied the same whole-section scroll-reveal animation used on the
  home page to the Recommend Soumya form and the Peer Recommendations
  wall page. (The crop-photo modal in Recommend Soumya was moved
  outside the animated wrapper — a CSS transform on an ancestor breaks
  `position: fixed` children, which would have broken the modal's
  full-viewport overlay.)

### v2.7.0 — Reliable hash-scroll on back navigation (2026-08-26)

- Recommend Soumya's "Go Back" now returns to `/peer-recommendations`'s
  recommendations section (`/#recommendations`) instead of just the
  page root.
- Added `HashScrollHandler` to the home page: scrolls to the section
  matching the URL hash on load and on browser back/forward
  (`popstate`), fixing cases where Next.js keeps the home page's
  component instance cached across a back navigation and a mount-only
  scroll effect would otherwise never re-fire — e.g. navigating
  `/#contact` → Referral Hub → Go Back now lands back on the Contact
  section instead of the page top.
- Recommendations section gained its own retry effect for the same
  issue, since it only mounts once its testimonials finish loading.

### v2.6.0 — Page-specific Go Back targets (2026-08-26)

- `SubpageHeader` now accepts a `backHref` to send "Go Back" to a fixed
  route instead of browser history: the Recommend Soumya form goes
  back to `/peer-recommendations`, and a job's apply page goes back to
  `/referral-hub`. Other subpages keep the default `router.back()`.

### v2.5.0 — Recommendations route rename (2026-08-26)

- Renamed the full recommendations wall route from `/recommendations`
  to `/peer-recommendations` (updated the "View More" link, sitemap
  entry, and page metadata); its visitor-tracking record now logs as
  `peer-recommendations` instead of `recommendations`.

### v2.4.0 — Scroll animations, nav & resume-download tracking (2026-08-26)

- Each home page section (About, Skills, My Story, Projects,
  Recommendations, Contact) now fades/slides in as a whole block when
  scrolled into view, on top of the existing per-card/per-field
  animations.
- Navbar: added a "Recommendations" link, and fixed anchor-link
  scrolling so a section's heading no longer lands hidden behind the
  fixed navbar after a nav click.
- Résumé downloads now also record a visitor entry per region
  (`resume-download-indian` / `resume-download-uae`) alongside the
  existing download-tracking call.

### v2.3.0 — Testimonial layout, geolocated download tracking & nav fixes (2026-08-26)

- Testimonial cards: LinkedIn icon moved to the top-right corner of the
  card, and the author's company now renders on its own line beneath
  their role instead of joined inline with a "·" separator.
- Résumé downloads now capture the visitor's city/state/country via the
  browser's Geolocation API (reverse-geocoded client-side) and send it
  along with the download-tracking event.
- Job-posting visitor tracking now records which specific job was
  viewed (`job-{id}`) instead of a single generic "job-apply" page
  value.
- Subpage header's "Go Back" control now navigates browser history
  (`router.back()`) instead of always returning to the homepage.

### v2.2.0 — Recommendation form & testimonial ordering (2026-08-25)

- Recommend Soumya form: the "Company" field is now a dropdown of the
  companies Soumya has actually worked at (sourced from the experience
  timeline) instead of free text, and its label was changed to "During
  our collaboration, your role was..." for the role field / "Company We
  Worked At" for the company field to better guide recommenders.
- Recommendations now render in the backend-defined `displayOrder`
  (both the homepage preview and the full `/recommendations` wall)
  instead of raw API fetch order; entries missing an order value sort
  to the end.
- Fixed garbled en-dash characters and a company-name typo
  ("VMax e-Solution" → "VMax e-Solutions") across the experience
  timeline and projects data, and updated the M2P Fintech project name
  to "VKYC, DKYC & OCAC Modules".

### v2.1.0 — Recommendation form field fixes (2026-08-24)

- Corrected the testimonial submission payload to match the live API's
  actual field names (`authorTitle`, `authorCompany`, `relationshipType`)
  after they drifted from what was originally wired up.
- Added a new required "Project We Worked On" field (`subjectLabel`) to
  the Recommend Soumya form, capturing what specifically the
  recommendation is about.

### v2.0.0 — Live API integration & SEO overhaul (2026-08-24)

- Replaced static placeholder content with live data across the site:
  job postings, testimonials/recommendations, resumes, and tenant
  profile info (photo, logo) are now fetched from the backend API.
- Referral Hub: jobs are now backed by real postings, each with a
  dynamic application form built from the posting's own custom
  questions; added a résumé-download-tracking and a direct
  résumé-submission flow. Route restructured to
  `/referral-hub/{postingCode}/apply`. Removed the old static
  "join my network" signup form.
- Recommend Soumya form now submits real testimonials (with photo
  upload/crop) instead of a placeholder submission; the Recommendations
  wall only renders once there's at least one live testimonial.
- Contact form now submits real leads to the backend and collects a
  proper international phone number (flag + country code + formatted
  number), reused across every form that collects a phone number.
- Added site-wide visitor-page-view tracking.
- SEO: per-page Open Graph and Twitter Card metadata, plus a dynamic
  `sitemap.xml` and `robots.txt` that include live job-posting routes.
- Performance/cleanup: removed an unused shadcn/ui component scaffold
  (45 files) and ~26 orphaned dependencies that were never imported.
- Various mobile-layout and alignment fixes across forms and sections.

### v1.0.0 — Initial release (2026-07-26)

- Full one-page portfolio: Navbar, Hero, About, Skills, Experience
  ("My Story" timeline), Projects, Recommendations preview, Contact, Footer.
- Résumé download dialog with region-specific PDF options.
- Referral Hub: open-roles listing, per-job detail + application pages,
  and a "join my network" signup form.
- Recommendations wall backed by static testimonial data.
