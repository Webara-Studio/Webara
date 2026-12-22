export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  author: string;
  /** Ghana-local publication date, YYYY-MM-DD. */
  date: string;
  imageUrl: string;
  imageHint: string;
  content: string;
};

export type PublishedBlogPost = BlogPost & {
  imageAlt: string;
  imageCaption?: string;
  imageWidth: number;
  imageHeight: number;
  ctaLabel: string;
  ctaHref: string;
  ctaText: string;
};

const posts: PublishedBlogPost[] = [
  {
    slug: 'how-much-does-a-website-cost-in-ghana',
    title: 'How much does a website cost in Ghana?',
    summary:
      'A plain-English guide to Webara Studio’s GHS 4,000 website launch, what it includes, why stores and booking systems cost more, and where an audit fits.',
    author: 'Oswald Benjamin',
    date: '2026-12-22',
    imageUrl: '/research/practical-insight-card.webp',
    imageHint: 'website planning and wireframes',
    imageAlt:
      'Illustration of website wireframes and design notes on a dark desk; it is not a pricing chart.',
    imageWidth: 1586,
    imageHeight: 992,
    content: `A website quote in Ghana can mean very different things. A clear service site and an online shop with products, payments, stock and order handling are not the same job. If someone gives you one number before asking what the site must do, treat it as a starting point, not the whole answer.

At Webara Studio, a website launch starts from GHS 4,000. That is a defined entry offer for a business that needs a professional site and a reliable way for customers to make contact. The final quote depends on the agreed pages, content and features, so the starting price should not be read as a promise that every brief will fit it.

## What the GHS 4,000 launch includes

The launch package includes a professional, mobile-ready website, professional email set-up, a contact form and basic search optimisation. It also includes training so you can update the site yourself, plus 30 days of support after launch. The project begins with a 50 per cent deposit; the balance is due before launch. Ghana-based clients can pay by MoMo, with the exact payment details confirmed before work begins.

That gives a small business a proper public home: people can understand what you do, check the essentials and contact you without chasing a social-media post. The project still needs a written scope. Agree the pages, supplied copy and images, contact route, handover and any third-party costs before work starts. Extra pages or languages are quoted separately.

## What pushes the price up

An online store adds work beyond placing product photographs on a page. You may need a catalogue, product options, stock handling, checkout, payment steps, order updates and a way for staff to manage what has been sold. Each requirement affects the build. If you plan to accept MoMo, make the payment and confirmation steps clear; do not assume a payment integration is included until it appears in the scope.

Bookings add their own rules. A customer may need to choose a service, date and time, while the business needs to manage availability, changes, cancellations, reminders or deposits. A booking button is simple. A booking system that reflects how the business actually works is a different piece of software.

Custom web apps start from GHS 8,000. That is a starting point, not a fixed fee for any idea. User roles, records, approvals, integrations and reporting all affect the work. The sensible route is to describe the task the software must handle, then agree the smallest useful first version.

## Care and audits

Website care is available at GHS 300 or GHS 600 per month. The level of support differs, so the proposal should state what is covered rather than leaving “maintenance” open to interpretation.

A full website audit is GHS 1,500. It reviews speed, usability and search readiness, then gives you a fix-first action plan in plain English. It can be a sensible first step when you already have a site but are unsure whether to repair it, improve it or rebuild it.

## Compare scope, not just the headline price

Before accepting a quote, ask what you will receive, who supplies the copy and imagery, how changes are handled, whether email and training are included, and what happens after launch. A low number with vague boundaries can become expensive once ordinary requirements are treated as extras. A clear quote makes the trade-offs visible before you commit.

Also check whether the price is for the build itself or includes recurring services. Hosting, domain registration, email subscriptions and payment-provider charges can have their own bills. The proposal should name those costs and say who administers each account, so the launch fee is not mistaken for every future platform charge.

A basic launch site should solve a real first problem: give the business a credible place to be found and a straightforward route to an enquiry. Add the shop, booking flow or custom workflow when the need is clear and the scope can be priced properly.`,
    ctaLabel: 'See Webara Studio pricing',
    ctaHref: '/pricing',
    ctaText: 'Review the launch offer, audit, app and monthly care starting points.',
  },
  {
    slug: 'web-design-in-ghana-what-actually-converts',
    title: 'Web design in Ghana: what actually converts',
    summary:
      'Five practical choices that make a Ghanaian business website easier to use and easier to trust, from mobile data and WhatsApp to prices and MoMo.',
    author: 'Oswald Benjamin',
    date: '2026-12-29',
    imageUrl: '/research/ai-web-strategy-card.webp',
    imageHint: 'abstract web interface and connected design elements',
    imageAlt:
      'Abstract illustration of website interface panels and connected design elements; it is not a live site or conversion data.',
    imageWidth: 1586,
    imageHeight: 992,
    content: `Good web design in Ghana is not proved by a polished desktop screenshot. The site has to help a real person on a real phone decide what you do, whether they can trust you and what to do next. These five choices make more difference than another decorative animation.

## 1. Make it fast on a real phone

Test the site on a phone over ordinary mobile data, not only on office Wi-Fi and a large monitor. Heavy images, oversized videos and slow third-party widgets can turn a simple visit into a wait. Keep the first screen useful while the rest loads: show the business, the offer and a clear next step before asking visitors to scroll through a long introduction.

A quick check is practical. Open the page on the kind of handset your customers use, follow the main path and notice where it hesitates. Compress images, remove scripts that do not earn their place and make the text readable without pinching and zooming. A fast site feels more dependable because it lets people get on with the reason they came.

## 2. Put WhatsApp one tap away

For many Ghanaian service businesses, a visitor’s next question is easier to ask in a message than in a long form. Keep a direct WhatsApp action easy to find, with a pre-filled opening that tells the business what the person is enquiring about. Do not bury it at the very bottom or make the visitor hunt through social links.

The link should reach an account someone actually monitors. Set expectations too: if replies happen during business hours, say so. A convenient button is only useful when there is a real person or a well-managed process behind it.

## 3. Publish prices or a useful starting point

When every price is hidden behind “contact us”, suitable customers may leave before asking. Publish a price, a starting figure or clear factors that change the quote. Explain what the base offer covers and what costs extra. A shop owner does not need an artificial promise that every project costs the same; they need enough information to decide whether a conversation is worth having.

If a service varies, say why. Product volume, booking rules, extra pages, languages or custom workflows can all change the scope. That is more useful than a bare “price on request”.

## 4. Show that the business is real

Trust comes from accurate, consistent details. Use the correct business name, working contact routes and a clear description of the places you serve. Show the people, process or work you can genuinely stand behind. A real case study is stronger than a wall of borrowed logos; an approved customer statement is stronger than a testimonial no one gave.

Keep the proof current. If a location, offer or service has changed, update the page. A customer who spots a dead number or a promise that does not match the conversation has learned something about how the business operates.

## 5. Make MoMo clear if you sell

If customers can buy through the site, explain how Mobile Money fits into the payment journey. State when to pay, how the payment is confirmed, what happens after payment and who to contact if the confirmation is delayed. Keep the amount and next step visible. Do not ask customers to trust a payment instruction that appears only after they have sent money.

The point is not to force every business into online checkout. It is to remove uncertainty from the route you actually offer, whether that is a payment link, a MoMo instruction or a conversation with your team.

## Design the next step, not just the page

Each of these choices reduces a different kind of hesitation: waiting, uncertainty, price anxiety, doubt about the business or confusion at payment. Put them together and the site becomes easier to use without pretending that design alone can fix an unclear offer or poor follow-up.

If you are unsure where visitors are getting stuck, start with evidence. A focused audit can show what is slow, difficult to use or hard to find, then give you a practical order for fixing it.`,
    ctaLabel: 'Book a GHS 1,500 website audit',
    ctaHref: 'https://websites.webarastudio.com/#audit',
    ctaText: 'Get a speed, usability and search-readiness review with a fix-first action plan.',
  },
  {
    slug: 'the-autech-story-building-around-the-facts-behind-a-parcel',
    title: 'The AUtech story: building around the facts behind a parcel',
    summary:
      'How a purchase-record system for OOME Minerals in Accra was shaped around Ghanaian gold units, separate price references and the difference between an estimate and an assay.',
    author: 'Oswald Benjamin',
    date: '2027-01-05',
    imageUrl: '/case-studies/autech-oome-minerals/autech-access-panel.webp',
    imageHint: 'Autech authorised-access sign-in panel',
    imageAlt:
      'Autech authorised-access sign-in panel; no purchase or transaction data is shown.',
    imageCaption: 'Public access panel only; no transaction data shown.',
    imageWidth: 651,
    imageHeight: 385,
    content: `“I was brought in to build the system. The work made me part of the project.”

That is how I describe my work with OOME Minerals in Accra. I was asked to build AUtech around a practical problem: the facts behind a gold parcel need to stay together long after someone has recorded the purchase.

A purchase can involve a supplier, an operator, a measured weight, a quality reading, an agreed rate and the reference used to discuss that rate. Stock may move again after purchase. If those details sit in separate notebooks, chats and spreadsheets, the team has to reconstruct the decision later. The record should carry its context with it.

## What we built

AUtech is a private purchase-record and reference-pricing system for OOME Minerals. The purchase record keeps the supplier, operator, weight in grams, the Water displacement reading, estimated quality, agreed rate and supporting evidence together. The stock model connects later movement to the purchase it came from. Reference snapshots keep their source, unit, quality basis and timestamp attached, so a newer market update does not silently rewrite the history of an earlier record.

That is the product work I can point to. I am not claiming a measured saving, a change in revenue or a result from a client quotation. The useful outcome is the system itself: a more coherent operating record that makes the basis of a number easier to review.

## Ghanaian units need to stay Ghanaian

We made grams the canonical quantity and named the Ghana gold pound separately. In this system, one Ghana gold pound is 7.75 grams. It is not the international avoirdupois pound, which is 453.59237 grams. Treating the two as the same would corrupt the record before anyone reached the pricing screen.

The price references also keep their own basis. The GoldBod Ghana reference is recorded as a 23K reference in GHS per Ghana gold pound. International spot is recorded as a 24K reference in USD per troy ounce. They are separate sources and units, not a blended price. The source, quality basis and timestamp matter just as much as the number on screen. AUtech is independent software; it does not present itself as an official GoldBod product, and a reference rate is not a promise of what a buyer will pay.

That distinction also protects the agreed price. A market reference helps explain the context around a purchase; it is not the same thing as the amount the parties agreed or the final amount a later buyer settles. The record should keep those meanings apart, so a change in a reference does not rewrite the commercial history of the parcel.

The same care applies to quality. Water displacement can support a density-based estimate of carat and purity in the operational record. That estimate is not an assay. A software calculation cannot replace a laboratory result or decide final off-taker terms. The interface needs to make that boundary plain, not leave it in a footnote no one sees.

## What the work taught me

The hardest part was not making another dashboard. It was deciding what each field meant and keeping that meaning intact as the record moved from purchase to stock. Local units, price references and estimates can look like small details. In a high-value workflow they are part of the product’s basic accuracy.

I also learned to resist the temptation to make a case study sound more impressive than the evidence allows. We can show what was built, explain why the distinctions matter and say what the software does not do. We do not need an invented testimonial or a savings percentage to make the work worthwhile.

The case is a reminder to begin with the operation, not a fashionable feature list. If the record is clear, the team has a better basis for review. If the record blurs an estimate, a benchmark and an agreed transaction price, a polished interface only makes the confusion easier to miss.`,
    ctaLabel: 'Read the AUtech × OOME case study',
    ctaHref: '/case-studies/autech-oome-minerals',
    ctaText: 'Custom apps for Ghanaian operating workflows start from GHS 8,000, with scope agreed before work begins.',
  },
];

function ghanaDate(now: Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Accra',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function getPublishedPosts(now: Date = new Date()): PublishedBlogPost[] {
  const today = ghanaDate(now);
  return posts
    .filter((post) => post.date <= today)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string, now: Date = new Date()): PublishedBlogPost | undefined {
  const today = ghanaDate(now);
  return posts.find((post) => post.slug === slug && post.date <= today);
}
