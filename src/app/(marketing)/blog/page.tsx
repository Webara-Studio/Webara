import type { Metadata } from 'next';
import { MarketingHeader } from '@/components/layout/marketing-header';
import { Footer } from '@/components/layout/footer';
import { getPublishedPosts } from '@/lib/blog-posts';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Web design in Ghana, website costs and product notes | Webara Studio',
  description:
    'Practical guidance on website costs, web design and custom software in Ghana, alongside first-hand notes from projects built by Webara Studio.',
  alternates: {
    canonical: 'https://www.webarastudio.com/blog',
  },
  openGraph: {
    title: 'Webara Studio Notes | Web design and software in Ghana',
    description:
      'Plain advice on website pricing, customer conversion and software shaped around real Ghanaian operations.',
    url: 'https://www.webarastudio.com/blog',
    type: 'website',
  },
};

function formatPublicationDate(date: string): string {
  return new Date(`${date}T12:00:00.000Z`).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Africa/Accra',
  });
}

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <MarketingHeader />
      <main className="flex-1 py-12 sm:py-16 md:py-20">
        <div className="container mx-auto max-w-5xl px-4">
          <header className="mb-12 text-center">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Webara Studio notes
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Practical advice on website cost, web design and custom software, grounded in the work we do in Ghana.
            </p>
          </header>

          <div className="grid gap-8" aria-label="Webara Studio articles">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <Card className="grid overflow-hidden transition-shadow hover:shadow-lg md:grid-cols-3">
                  <div className="relative h-60 md:col-span-1 md:h-full">
                    <Image
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 320px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <CardHeader>
                      <Badge variant="secondary" className="mb-2 w-fit">
                        <time dateTime={post.date}>{formatPublicationDate(post.date)}</time>
                      </Badge>
                      <CardTitle className="text-2xl font-bold transition-colors group-hover:text-primary">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mb-4 line-clamp-3">{post.summary}</CardDescription>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm text-muted-foreground">By {post.author}</span>
                        <span className="flex items-center gap-2 text-sm font-semibold text-primary">
                          Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
