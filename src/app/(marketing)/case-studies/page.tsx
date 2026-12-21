import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingHeader } from '@/components/layout/marketing-header';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Case Studies | Webara Studio',
  description:
    'Webara Studio publishes client case studies only when the work, outcomes and publication permissions are approved.',
  alternates: { canonical: 'https://www.webarastudio.com/case-studies' },
  openGraph: {
    title: 'Case Studies | Webara Studio',
    description:
      'Client work and outcomes are published only after evidence and permission are confirmed.',
    url: 'https://www.webarastudio.com/case-studies',
    type: 'website',
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <MarketingHeader />
      <main className="flex-1 py-14 sm:py-16 md:py-20">
        <div className="container mx-auto max-w-4xl space-y-8 px-4 md:px-6">
          <header className="space-y-4 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl font-headline">Case Studies</h1>
            <p className="mx-auto max-w-3xl text-lg text-foreground/80">
              We publish client work only when the project details, outcomes and permission to share them are confirmed.
            </p>
          </header>
          <section className="rounded-xl border border-border bg-card p-6 text-center sm:p-8">
            <h2 className="text-xl font-semibold">No permissioned case studies are published here yet</h2>
            <p className="mt-3 text-sm leading-7 text-foreground/75">
              We are keeping unverified project cards, testimonials and performance figures off the public site. Ask us about our delivery approach and we can discuss a suitable brief without implying a client endorsement.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link className="font-semibold underline underline-offset-4 hover:text-primary" href="/services">Explore services</Link>
              <Link className="font-semibold underline underline-offset-4 hover:text-primary" href="/pricing">View pricing approach</Link>
              <Link className="font-semibold underline underline-offset-4 hover:text-primary" href="/#contact">Start a project conversation</Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
