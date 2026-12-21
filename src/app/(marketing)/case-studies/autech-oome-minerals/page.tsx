import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { MarketingHeader } from '@/components/layout/marketing-header';
import { Footer } from '@/components/layout/footer';
import styles from './case-study.module.css';

const pageUrl = 'https://www.webarastudio.com/case-studies/autech-oome-minerals';
const socialImage =
  'https://www.webarastudio.com/case-studies/autech-oome-minerals/autech-oome-social-preview.jpg';

export const metadata: Metadata = {
  title: 'Autech × OOME Minerals | Gold Operations Case Study | Webara Studio',
  description:
    'How Webara Studio built Autech for OOME Minerals in Accra: a gold-operations record system shaped around Ghanaian measures, evidence and price context.',
  alternates: { canonical: pageUrl },
  authors: [{ name: 'Webara Studio', url: 'https://www.webarastudio.com' }],
  openGraph: {
    type: 'article',
    siteName: 'Webara Studio',
    title: 'Gold operations, held to account — Autech × OOME Minerals',
    description:
      'An editorial case study about building a gold-operations record system around the realities of an Accra-based aggregator.',
    url: pageUrl,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: 'Gold operations, held to account: Autech for OOME Minerals in Accra, Ghana.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gold operations, held to account — Autech × OOME Minerals',
    description:
      'A gold-operations record system, built around Ghanaian measures and the detail behind every purchase.',
    images: [socialImage],
  },
};

const recordSteps = [
  {
    id: 'purchase',
    number: '01',
    title: 'Capture the purchase',
    description:
      'Keep the supplier, operator, weight in grams, the Water displacement reading, estimated quality, agreed rate and supporting evidence together in one purchase record. Grams remain the canonical quantity.',
  },
  {
    id: 'reference',
    number: '02',
    title: 'Keep the price basis visible',
    description:
      'Reference snapshots retain their source, unit, quality basis and time. A later market update does not quietly rewrite the context of an earlier purchase.',
  },
  {
    id: 'quality',
    number: '03',
    title: 'Separate an estimate from an assay',
    description:
      'A density-derived carat is presented as an operational estimate—not a laboratory assay or a guarantee about the parcel.',
  },
  {
    id: 'movement',
    number: '04',
    title: 'Keep movement attached to its origin',
    description:
      'The stock model connects an offload to the purchase it came from. The ledger is designed to preserve movement rather than erase the original record.',
  },
];

export default function AutechOomeMineralsCaseStudyPage() {
  return (
    <div className={styles.page}>
      <MarketingHeader />
      <main>
        <section className={styles.hero} aria-labelledby="case-title">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <div className={styles.heroEyebrow}>
                <span>Webara Studio / Case study 01</span>
                <span>Accra, Ghana</span>
              </div>
              <p className={styles.heroClient}>Autech <span aria-hidden="true">×</span> OOME Minerals</p>
              <h1 id="case-title">Gold operations, held to account.</h1>
              <p className={styles.heroIntro}>
                Autech is a gold-operations record system built for OOME Minerals, a licensed gold aggregator in Accra. The work began with one question: how do you keep the facts behind a parcel together?
              </p>
              <p className={styles.originStory}>
                <span className={styles.originRule} aria-hidden="true" />
                <span>I was brought in from outside to build the system. The work made me part of the project.</span>
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryAction} href="#problem">
                  Follow the record <ArrowDownRight aria-hidden="true" size={18} />
                </Link>
                <a
                  className={styles.secondaryAction}
                  href="https://app.autech.webarastudio.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Autech workspace <ArrowUpRight aria-hidden="true" size={16} />
                  <span className={styles.accessNote}>Sign-in required</span>
                </a>
              </div>
            </div>

            <figure className={styles.heroFigure}>
              <div className={styles.heroImageFrame}>
                <Image
                  src="/case-studies/autech-oome-minerals/oome-public-home.webp"
                  alt="OOME Minerals’ public homepage, including its notice that the visual is illustrative and depicts no real transaction."
                  width={1264}
                  height={788}
                  priority
                  quality={84}
                  sizes="(max-width: 760px) 100vw, (max-width: 1280px) 48vw, 620px"
                />
              </div>
              <figcaption>
                <span>OOME Minerals / public site</span>
                <span>Illustrative visual only; no transaction depicted.</span>
              </figcaption>
            </figure>
          </div>
          <div className={styles.heroFoot}>
            <span>Product record</span>
            <span>Private operating workspace</span>
            <span>Built in Ghana</span>
          </div>
        </section>

        <section className={styles.problemSection} id="problem" aria-labelledby="problem-title">
          <div className={styles.sectionShell}>
            <div className={styles.sectionKicker}><span>01</span> The problem</div>
            <div className={styles.problemGrid}>
              <h2 id="problem-title">A parcel is a story, not a row.</h2>
              <div className={styles.bodyCopy}>
                <p>
                  Each purchase brings together a supplier, a measured weight, a quality reading, an agreed price and the reference used to make sense of it. Later, stock may move again. Those facts need to stay connected.
                </p>
                <p>
                  When the record is split between notebooks, chats and spreadsheets, the team is left reconstructing the decisions it should be able to review. Autech was shaped around the actual work: record the purchase clearly, preserve its context and keep the trail understandable.
                </p>
              </div>
            </div>
            <div className={styles.problemNote}>
              <span className={styles.noteMark} aria-hidden="true">01</span>
              <p>Not another generic dashboard. A working record for the decisions around a parcel.</p>
            </div>
          </div>
        </section>

        <section className={styles.buildSection} id="build" aria-labelledby="build-title">
          <div className={styles.sectionShell}>
            <div className={styles.sectionKicker}><span>02</span> What we built</div>
            <div className={styles.buildIntro}>
              <h2 id="build-title">One record. A clearer operating trail.</h2>
              <p>
                Autech brings the purchase record, reference-price context, supporting evidence and stock model into one private workspace. The design is deliberately explicit about what a number means—and what it does not.
              </p>
            </div>

            <div className={styles.buildLayout}>
              <aside className={styles.recordRail} aria-label="Autech record sequence">
                <div className={styles.railCard}>
                  <div className={styles.railHeader}>
                    <span>Record sequence</span>
                    <span>01—04</span>
                  </div>
                  <p className={styles.railStatement}>One parcel.<br />A record that stays with it.</p>
                  <nav className={styles.railNav} aria-label="Jump to a record step">
                    {recordSteps.map((step) => (
                      <a key={step.id} href={`#${step.id}`}>
                        <span className={styles.railNumber}>{step.number}</span>
                        <span>{step.title}</span>
                        <ArrowRight aria-hidden="true" size={14} />
                      </a>
                    ))}
                  </nav>
                  <span className={styles.railFoot}>AUTECH / OOME MINERALS</span>
                </div>
              </aside>

              <ol className={styles.recordSteps}>
                {recordSteps.map((step) => (
                  <li className={styles.recordStep} id={step.id} key={step.id}>
                    <span className={styles.stepNumber}>{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <figure className={styles.accessFigure}>
              <div className={styles.accessImageFrame}>
                <Image
                  src="/case-studies/autech-oome-minerals/autech-access-panel.webp"
                  alt="Autech’s public sign-in panel with empty email and password fields; no purchase records or credentials are shown."
                  width={651}
                  height={385}
                  quality={82}
                  sizes="(max-width: 760px) 100vw, 560px"
                />
              </div>
              <figcaption>
                <span>Autech / authorised access</span>
                <span>Public access panel only; no transaction data shown.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.ghanaSection} id="ghana" aria-labelledby="ghana-title">
          <div className={styles.sectionShell}>
            <div className={styles.sectionKicker}><span>03</span> Ghana-specific by design</div>
            <div className={styles.ghanaIntro}>
              <h2 id="ghana-title">Local measures, made explicit.</h2>
              <p>
                A Ghanaian gold operation should not have to squeeze its working units into an international convention and hope the distinction survives. Autech stores grams, names the Ghana gold pound and keeps each price reference on its own stated basis.
              </p>
            </div>

            <div className={styles.localGrid}>
              <article className={styles.unitCard}>
                <p className={styles.cardLabel}>The working measure</p>
                <p className={styles.unitEquation}><strong>7.75</strong><span>grams</span></p>
                <p className={styles.unitCaption}>One Ghana gold pound</p>
                <div className={styles.unitDivider} />
                <p className={styles.unitCompare}>
                  The international avoirdupois pound is <strong>453.59237 g</strong>. They are not interchangeable.
                </p>
              </article>

              <article className={styles.referenceCard}>
                <p className={styles.cardLabel}>Two references / never blended</p>
                <div className={styles.referenceRow}>
                  <span className={styles.referenceIndex}>LOCAL</span>
                  <div>
                    <h3>GoldBod Ghana</h3>
                    <p>23K reference · GHS per Ghana gold pound</p>
                  </div>
                </div>
                <div className={styles.referenceRow}>
                  <span className={styles.referenceIndex}>GLOBAL</span>
                  <div>
                    <h3>International spot</h3>
                    <p>24K reference · USD per troy ounce</p>
                  </div>
                </div>
                <p className={styles.referenceFoot}>
                  Source, unit, quality basis and timestamp stay attached to the reference. Autech does not present itself as an official GoldBod product.
                </p>
              </article>
            </div>
            <p className={styles.qualityFootnote}>
              Quality calculated from density is an operational estimate, not a laboratory assay.
            </p>
          </div>
        </section>

        <section className={styles.resultsSection} id="results" aria-labelledby="results-title">
          <div className={styles.sectionShell}>
            <div className={styles.sectionKicker}><span>04</span> Result so far</div>
            <div className={styles.resultsGrid}>
              <div>
                <h2 id="results-title">A first system, built around a real operation.</h2>
                <p className={styles.resultsLead}>
                  Autech is a focused, private purchase-record system built around the work of OOME Minerals in Accra. The outcome we can stand behind is the product itself: purchase records, price context and supporting evidence kept together. No unmeasured efficiency or revenue figure is claimed.
                </p>
              </div>
              <div className={styles.resultStamp}>
                <span className={styles.stampOverline}>The work, so far</span>
                <strong>From outside<br />to inside the project.</strong>
                <span className={styles.stampRule} aria-hidden="true" />
                <span className={styles.stampDetail}>Webara Studio × OOME Minerals</span>
              </div>
            </div>

            <aside className={styles.quoteSlot} aria-labelledby="client-voice-title">
              <span className={styles.quoteMark} aria-hidden="true">“</span>
              <div>
                <p className={styles.quoteLabel} id="client-voice-title">Client voice / reserved</p>
                <p className={styles.quoteNotice}>
                  This space is held for an approved statement from OOME Minerals. No client quotation has been invented or published.
                </p>
              </div>
            </aside>
            <p className={styles.projectScopeNote}>
              Autech is a record-keeping and reference-pricing system. It is not a marketplace, payment service or official GoldBod product.
            </p>
          </div>
        </section>

        <section className={styles.ctaSection} aria-labelledby="cta-title">
          <div className={styles.ctaInner}>
            <div>
              <p className={styles.ctaKicker}>A good system begins with the real work.</p>
              <h2 id="cta-title">What does your operation need to keep track of?</h2>
              <p>Bring us the workflow behind the brief. We will help you shape the right record, product and next step.</p>
            </div>
            <Link href="/#contact" className={styles.ctaButton}>
              Start a project conversation <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
