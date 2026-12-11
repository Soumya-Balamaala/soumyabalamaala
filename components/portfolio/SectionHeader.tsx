import { Reveal } from './motion';

/** Shared section heading: small uppercase label, large title and an optional line of context. */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  id?: string;
}) {
  const centered = align === 'center';
  return (
    <Reveal>
      <div className={`mb-10 sm:mb-12 ${centered ? 'mx-auto max-w-2xl text-center' : 'text-center lg:text-left'}`}>
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-sage-dark">
          <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-gold" />
          {eyebrow}
        </p>
        <h2 id={id} className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
          {title}
        </h2>
        {subtitle && <p className={`mt-3 text-base leading-relaxed text-slate-text sm:text-lg ${centered ? '' : 'lg:max-w-xl'}`}>{subtitle}</p>}
      </div>
    </Reveal>
  );
}
