import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { MarketingHeader } from '@/components/layout/marketing-header';
import { Footer } from '@/components/layout/footer';
import styles from './case-studies-list.module.css';

export const metadata: Metadata = {
  title: 'Case Studies | Webara Studio',
  description:
    'Explore permissioned Webara Studio client work, including Autech, a gold-operations record system built for OOME Minerals in Accra, Ghana.',
  alternates: { canonical: 'https://www.webarastudio.com/case-studies' },
  openGraph: {
    title: 'Case Studies | Webara Studio',
    description:
      'Selected client work, published with permission and written around what was actually built.',
    url: 'https://www.webarastudio.com/case-studies',
    type: 'website',
  },
};

export default function CaseStudiesPage() {
  return (
    <div className={styles.page}>
      <MarketingHeader />
      <main>
        <section className={styles.intro} aria-labelledby="page-title">
          <div className={styles.shell}>
            <p className={styles.eyebrow}>Selected work / Webara Studio</p>
            <h1 id="page-title">Case studies.</h1>
            <p className={styles.introCopy}>
              Real operating briefs. Considered builds. Client work shared only with permission—and with the claims kept close to the evidence.
            </p>
            <a className={styles.scrollLink} href="#case-list">
              Explore the work <ArrowDownRight aria-hidden="true" size={17} />
            </a>
          </div>
          <span className={styles.introIndex} aria-hidden="true">01—</span>
        </section>

        <section className={styles.caseList} id="case-list" aria-label="Published case studies">
          <div className={styles.shell}>
            <p className={styles.listLabel}><span>01</span> Accra, Ghana / Gold operations</p>
            <article className={styles.caseCard}>
              <Link
                className={styles.caseLink}
                href="/case-studies/autech-oome-minerals"
                aria-label="Read the Autech and OOME Minerals case study: Gold operations, held to account"
              >
                <div className={styles.caseImage}>
                  <Image
                    src="/case-studies/autech-oome-minerals/oome-public-home.webp"
                    alt="OOME Minerals’ public homepage; its visual is labelled illustrative and depicts no real transaction."
                    width={1264}
                    height={788}
                    quality={80}
                    sizes="(max-width: 760px) 100vw, 52vw"
                  />
                  <span className={styles.imageIndex}>WEBARA / 01</span>
                </div>
                <div className={styles.caseCopy}>
                  <p className={styles.clientLine}>Autech <span aria-hidden="true">×</span> OOME Minerals</p>
                  <h2>Gold operations,<br />held to account.</h2>
                  <p className={styles.caseSummary}>
                    A private gold-operations record system, built around Ghanaian measures, purchase evidence and the context behind each price.
                  </p>
                  <span className={styles.readLink}>
                    Read the case study <ArrowUpRight aria-hidden="true" size={17} />
                  </span>
                </div>
              </Link>
            </article>
            <p className={styles.permissionNote}>
              Published with OOME Minerals’ permission. The public images show no purchase or transaction data.
            </p>
            <div className={styles.moreLinks}>
              <Link href="/services">Explore services</Link>
              <span aria-hidden="true">/</span>
              <Link href="/pricing">View the pricing approach</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#contact">Start a project conversation</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
