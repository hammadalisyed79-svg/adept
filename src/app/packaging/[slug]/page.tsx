import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container, PageHero, Section } from "@/components/ui/Section";
import { getPublishedProducts } from "@/content/catalogue";
import { getMedia, packagingMediaBySlug, type MediaKey } from "@/content/media";
import { getPackagingCategory, packagingCategories } from "@/content/packaging";
import { pageMetadata } from "@/lib/seo";
import { briefCategories, briefSizes } from "@/lib/packaging-brief";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return packagingCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getPackagingCategory(slug);
  if (!category) return {};
  const mediaKey = (packagingMediaBySlug[category.slug] ?? "packagingComponents") as MediaKey;
  return pageMetadata({
    title: category.title,
    description: category.metaDescription,
    path: category.href,
    image: getMedia(mediaKey).src,
    imageAlt: getMedia(mediaKey).alt,
  });
}

export default async function PackagingCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getPackagingCategory(slug);
  if (!category) notFound();

  const products = getPublishedProducts(category.slug);
  const mediaKey = (packagingMediaBySlug[category.slug] ?? "packagingComponents") as MediaKey;

  return (
    <>
      <PageHero
        eyebrow="Packaging & Components"
        title={category.title}
        description={category.summary}
        mediaKey={mediaKey}
      />

      <Section className="bg-white">
        <Container>
          <h2 className="font-display text-3xl text-charcoal">Capabilities & options</h2>
          <p className="mt-3 max-w-prose text-sm text-charcoal-muted">
            Typical discussion areas for this category. Availability, finishes, and volumes are
            confirmed during commercial review.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.points.map((p) => (
              <li
                key={p}
                className="border border-charcoal/10 bg-ivory px-5 py-4 text-sm text-charcoal"
              >
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {(slug === "complete-packaging-sets" || slug === "perfume-bottles") && (
        <Section id="packaging-brief" className="scroll-mt-24 bg-white">
          <Container className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wideish text-champagne-deep">Packaging inquiry</p>
              <h2 className="mt-3 font-display text-3xl text-charcoal md:text-4xl">Build your packaging brief</h2>
              <p className="mt-4 max-w-prose text-sm leading-relaxed text-charcoal-muted">
                Start with what you need. Review and edit it on the next screen before sending your inquiry.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
                Sizes are preferences only. Stock, pricing and technical fit are confirmed after review.
              </p>
            </div>
            <form action="/request-quote" method="get" className="min-w-0 border border-charcoal/10 bg-ivory p-5 md:p-8">
              <input type="hidden" name="type" value="PACKAGING_COMPONENTS" />
              <input type="hidden" name="briefFrom" value={slug} />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-charcoal">
                  What do you need?
                  <select name="briefCategory" defaultValue={slug === "perfume-bottles" ? "bottles" : "sets"} className="w-full border border-charcoal/25 bg-white px-3 py-2.5 text-charcoal">
                    {Object.entries(briefCategories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium text-charcoal">
                  New packaging or a match?
                  <select name="briefMode" className="w-full border border-charcoal/25 bg-white px-3 py-2.5 text-charcoal">
                    <option value="new">Source for a new project</option>
                    <option value="match">Match an existing component</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium text-charcoal">
                  Bottle capacity (optional)
                  <select name="briefSize" className="w-full border border-charcoal/25 bg-white px-3 py-2.5 text-charcoal">
                    <option value="">Not sure yet</option>
                    {briefSizes.map((n) => <option key={n} value={n}>{n} mL</option>)}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium text-charcoal">
                  Estimated quantity (optional)
                  <input name="briefQuantity" type="number" min="1" max="99999999" step="1" inputMode="numeric" placeholder="e.g. 1000" className="w-full border border-charcoal/25 bg-white px-3 py-2.5 text-charcoal" />
                </label>
              </div>
              <div className="mt-6">
                <Button type="submit" className="w-full sm:w-auto">Review my brief</Button>
              </div>
            </form>
          </Container>
        </Section>
      )}

      <Section>
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="border border-charcoal/10 bg-white p-8">
            <h3 className="font-display text-2xl text-charcoal">Catalogue</h3>
            {products.length === 0 ? (
              <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
                No verified {category.title.toLowerCase()} items are published yet. Use the quotation
                form to brief your requirements.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/catalogue/${p.slug}`}
                      className="text-charcoal underline-offset-2 hover:underline"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/packaging" variant="secondary">
                All packaging
              </Button>
            </div>
          </div>
          <div className="flex flex-col justify-center border border-charcoal/10 bg-ivory p-8 md:p-10">
            <h3 className="font-display text-3xl text-charcoal">
              Tell Us What You&apos;re Looking For
            </h3>
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-charcoal-muted">
              Share sizes, finishes, volumes and matching notes. We will confirm commercial options
              against your brief.
            </p>
            <div className="mt-8">
              <Button href="/request-quote?type=PACKAGING_COMPONENTS">Request a Quote</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
