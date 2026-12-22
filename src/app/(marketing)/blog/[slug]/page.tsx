import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MarketingHeader } from '@/components/layout/marketing-header';
import { Footer } from '@/components/layout/footer';
import { getPostBySlug } from '@/lib/blog-posts';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function formatPublicationDate(date: string): string {
  return new Date(`${date}T12:00:00.000Z`).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Africa/Accra',
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post not found | Webara Studio',
      description: 'The requested Webara Studio article is not available.',
      robots: { index: false, follow: false },
    };
  }

  const url = `https://www.webarastudio.com/blog/${post.slug}`;
  const title = `${post.title} | Webara Studio`;

  return {
    title,
    description: post.summary,
    alternates: { canonical: url },
    authors: [{ name: post.author, url: 'https://www.webarastudio.com' }],
    openGraph: {
      title,
      description: post.summary,
      url,
      type: 'article',
      siteName: 'Webara Studio',
      publishedTime: post.date,
      authors: [post.author],
      images: [
        {
          url: post.imageUrl,
          width: post.imageWidth,
          height: post.imageHeight,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: post.summary,
      images: [post.imageUrl],
    },
  };
}

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const postUrl = `https://www.webarastudio.com/blog/${post.slug}`;
  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    image: [new URL(post.imageUrl, 'https://www.webarastudio.com').toString()],
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author,
      url: 'https://www.webarastudio.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
  };
  const jsonLd = JSON.stringify(blogPostingJsonLd).replace(/</g, '\\u003c');

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <MarketingHeader />
      <main className="flex-1 py-12 sm:py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <article className="space-y-8">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
            <header className="space-y-4">
              <Link
                href="/blog"
                className="mb-4 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to articles
              </Link>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Badge variant="secondary">
                  <time dateTime={post.date}>{formatPublicationDate(post.date)}</time>
                </Badge>
                <span>By {post.author}</span>
              </div>
              <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
                {post.title}
              </h1>
              <p className="text-lg text-muted-foreground">{post.summary}</p>
            </header>

            <figure className="space-y-3">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src={post.imageUrl}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 768px"
                  className="object-cover"
                  priority
                />
              </div>
              {post.imageCaption ? (
                <figcaption className="text-sm text-muted-foreground">{post.imageCaption}</figcaption>
              ) : null}
            </figure>

            <div className="prose prose-lg prose-invert max-w-none text-foreground/80">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
            </div>

            <Separator />

            <section
              aria-label="Next step"
              className="rounded-xl border border-primary/25 bg-primary/5 p-6 text-center sm:p-8"
            >
              <p className="mx-auto max-w-2xl text-base text-foreground/80">{post.ctaText}</p>
              {post.ctaHref.startsWith('/') ? (
                <Link
                  href={post.ctaHref}
                  className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {post.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href={post.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {post.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
