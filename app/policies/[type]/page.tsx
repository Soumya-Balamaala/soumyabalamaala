import { notFound } from 'next/navigation';
import { SubpageHeader } from '@/components/portfolio/SubpageHeader';
import { Footer } from '@/components/portfolio/Footer';
import { VisitorTracker } from '@/components/portfolio/VisitorTracker';
import { fetchPolicy, POLICY_TYPES, type PolicyType } from '@/lib/api/content';
import { buildMetadata } from '@/lib/seo';

const TITLES: Record<PolicyType, string> = { privacy: 'Privacy Policy', terms: 'Terms and Conditions', payment: 'Payment Policy' };

type Props = { params: Promise<{ type: string }> };

const isType = (t: string): t is PolicyType => (POLICY_TYPES as string[]).includes(t);

export async function generateMetadata({ params }: Props) {
  const { type } = await params;
  const title = isType(type) ? TITLES[type] : 'Policy';
  return buildMetadata({ title: `${title} — Soumya Balamaala`, description: `${title} for soumyabalamaala.vercel.app`, path: `/policies/${type}` });
}

export default async function PolicyPage({ params }: Props) {
  const { type } = await params;
  if (!isType(type)) notFound();
  const policy = await fetchPolicy(type);
  if (!policy) notFound();

  return (
    <main className="min-h-screen bg-white">
      <VisitorTracker page={`policy-${type}`} />
      <SubpageHeader backHref="/" />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{policy.title || TITLES[type]}</h1>
        {policy.effectiveDate && (
          <p className="mt-2 text-sm text-slate-light">
            Last updated {new Date(policy.effectiveDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        )}
        {/* The API escapes any HTML typed into the policy, so its html is safe to render. */}
        <div
          className="mt-8 space-y-4 text-slate-text [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_h3]:mt-6 [&_h3]:font-bold [&_h3]:text-navy [&_li]:ml-5 [&_li]:list-disc [&_p]:leading-relaxed"
          dangerouslySetInnerHTML={{ __html: policy.html }}
        />
      </article>
      <Footer />
    </main>
  );
}
