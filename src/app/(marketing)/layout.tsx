// src/app/(marketing)/layout.tsx
import type { Metadata } from 'next';
import React from 'react';
import { NewsletterPopup } from '@/components/newsletter-popup';
import { WhatsAppFloat } from '@/components/whatsapp-float';

const siteUrl = 'https://www.webarastudio.com';

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Webara Studio',
  url: siteUrl,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Webara Studio | SaaS & B2B Product Partner',
    template: '%s | Webara Studio',
  },
  description:
    'Webara Studio co-builds SaaS and B2B products with transparent retainers, shared IP, and enterprise delivery—launch faster with a partner who ships.',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: 'Webara Studio | SaaS & B2B Product Partner',
    description:
      'Co-create modern, performant web apps and marketing sites. Transparent retainers, shared IP, and results-focused builds.',
    url: siteUrl,
    type: 'website',
    images: [
      {
        url: '/webarabadge.webp',
        width: 1200,
        height: 630,
        alt: 'Webara Studio — SaaS & B2B Product Partner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Webara Studio | SaaS & B2B Product Partner',
    description:
      'Webara Studio builds high-converting, performant web experiences in partnership with your team.',
    images: ['/webarabadge.webp'],
  },
};

function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
    </>
  );
}

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StructuredData />
      {children}
      <WhatsAppFloat />
      <NewsletterPopup />
    </>
  );
}
