import type { Metadata } from "next";
import Link from "next/link";
import { QuoteCta } from "@/components/QuoteCta";
import { EditorialImageCard } from "@/components/media/EditorialImageCard";
import { HomepageProcess } from "@/components/media/HomepageProcess";
import { MediaImage } from "@/components/media/MediaImage";
import { PackagingVisualGrid } from "@/components/media/PackagingVisualGrid";
import { Button } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { industries } from "@/content/industries";
import { divisionMediaByHref, industryMediaBySlug } from "@/content/media";
import { technologyServices } from "@/content/technology";
import { company } from "@/lib/company";
import { divisionGridClass, divisions } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Home",
  absoluteTitle: `${company.heroHeadline.replace(/\.\s*$/, "")} | ${company.name}`,
  description:
    "B2B fragrance concentrates, packaging, manufacturing, private label, and Technology & Growth — from brief to finished product with ADEPT Fragrances.",
  path: "/",
  image: "/images/adept/hero-fragrance-solutions.png",
  imageAlt: "Fragrance solutions from ADEPT Fragrances",
});

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-charcoal/10 bg-ivory">
        <Container className="grid items-center gap-8 py-12 md:gap-10 md:py-20 lg:grid-cols-2 lg:gap-14 lg:py-24">
          <div className="order-1">
            <p className="text-xs font-medium uppercase tracking-wideish text-champagne-deep">
              {company.name}
            </p>
            <h1 className="mt-4 max-w-xl font-display text-4xl leading-[1.08] text-charcoal md:text-5xl lg:text-6xl">
              {company.heroHeadline}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-muted md:mt-6 md:text-lg">
              {company.heroSupporting}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
              <Button href="/#application-finder" className="w-full sm:w-auto">
                Explore by Application
              </Button>
              <Button href="/request-quote" variant="secondary" className="w-full sm:w-auto">
                Request a Quote
              </Button>
            </div>
          </div>
          <div className="order-2">
            <MediaImage
              mediaKey="heroFragranceSolutions"
              priority
              hoverScale={false}
              aspectClassName="aspect-[4/3] md:aspect-[5/4]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="border border-charcoal/10"
              imgClassName="object-cover object-center"
            />
          </div>
        </Container>
      </section>

      {/* Application finder */}
      <Section id="application-finder" className="scroll-mt-24 border-b border-charcoal/10 bg-white">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Application finder"
              title="What are you making?"
              description="Choose your product category to see the applications ADEPT supports and find the right place to start."
            />
            <Button href="/#divisions" variant="secondary" className="mt-6 w-full sm:w-auto">
              Browse all services
            </Button>
          </div>
          <div className="min-w-0 space-y-3">
            {industries.map((industry, index) => (
              <details key={industry.slug} name="adept-application" className="group border border-charcoal/10 bg-ivory open:border-champagne">
                <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal [&::-webkit-details-marker]:hidden sm:px-6">
                  <span aria-hidden="true" className="shrink-0 text-xs tracking-wideish text-charcoal-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 font-display text-lg sm:text-xl">{industry.title}</span>
                  <span aria-hidden="true" className="shrink-0 text-xl">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <div className="border-t border-charcoal/10 px-4 py-5 sm:px-6">
                  <p className="text-sm leading-relaxed text-charcoal-muted">{industry.summary}</p>
                  <ul className="mt-4 list-disc gap-x-6 gap-y-2 space-y-2 pl-5 text-sm text-charcoal sm:grid sm:grid-cols-2 sm:space-y-0" aria-label="Example applications">
                    {industry.applications.map((application) => <li key={application}>{application}</li>)}
                  </ul>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    <Button href={`/industries/${industry.slug}`} variant="secondary">
                      Explore this industry
                    </Button>
                    <Button href="/request-quote?type=FRAGRANCE_TRADING">
                      Request a fragrance quote
                    </Button>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* Five divisions */}
      <Section id="divisions" className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Business divisions"
            title="Five business divisions"
            description="Fragrance concentrates, packaging, manufacturing, private label, and Technology & Growth — coordinated for B2B brand builders."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-12 lg:grid-cols-6">
            {divisions.map((d, i) => (
              <EditorialImageCard
                key={d.href}
                href={d.href}
                mediaKey={divisionMediaByHref[d.href] ?? "packagingComponents"}
                index={`0${i + 1}`}
                label={d.mode}
                title={d.title}
                description={d.summary}
                aspectClassName="aspect-[16/10]"
                className={divisionGridClass(i)}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Inside Technology & Growth */}
      <Section className="bg-charcoal text-ivory">
        <Container>
          <p className="text-xs font-medium uppercase tracking-wideish text-champagne-soft">
            Inside Technology & Growth
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ivory md:text-4xl lg:text-5xl">
            Build the Brand. Power the Business.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/75 md:mt-6 md:text-lg">
            From operational software and digital storefronts to marketing and AI chat support,
            ADEPT helps fragrance businesses connect their products with the systems and channels
            needed to grow.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {technologyServices.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group flex h-full flex-col border border-ivory/15 bg-charcoal-soft/40 transition duration-soft hover:border-champagne/40"
              >
                <MediaImage
                  mediaKey={s.mediaKey}
                  decorative
                  aspectClassName="aspect-[4/3]"
                  className="border-0 border-b border-ivory/10"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  hoverScale={false}
                />
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-xs uppercase tracking-wideish text-champagne-soft">{s.label}</p>
                  <h3 className="mt-2 font-display text-xl text-ivory md:text-2xl">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/65">{s.summary}</p>
                  <span className="mt-auto pt-4 text-sm font-medium text-champagne-soft group-hover:underline">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex justify-center md:mt-10">
            <Button href="/technology" variant="champagne" className="border-0">
              Technology & Growth overview
            </Button>
          </div>
        </Container>
      </Section>

      {/* Packaging visual grid */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Packaging & Components"
            title="Build Every Detail of the Pack."
            description="Source individual components or coordinate a complete packaging system through ADEPT."
          />
          <PackagingVisualGrid className="mt-8 md:mt-12" />
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-8">
            <Button href="/request-quote?type=PACKAGING_COMPONENTS" className="w-full sm:w-auto">
              Request a Quote
            </Button>
            <Button href="/packaging" variant="secondary" className="w-full sm:w-auto">
              All packaging
            </Button>
          </div>
        </Container>
      </Section>

      {/* Complete solution */}
      <Section className="bg-white">
        <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16 md:gap-10">
          <MediaImage
            mediaKey="completeBrandSolution"
            hoverScale={false}
            aspectClassName="aspect-[4/3]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="border border-charcoal/10"
          />
          <div>
            <p className="text-xs font-medium uppercase tracking-wideish text-champagne-deep">
              Complete solutions
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-charcoal md:text-4xl">
              One Project. Every Component.
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-charcoal-muted md:mt-5 md:text-lg">
              Source individual components or coordinate fragrance, packaging and production as
              one project.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-charcoal-muted md:mt-8">
              {[
                "Fragrance concentrate",
                "Bottle · Pump · Collar · Cap",
                "Label · Rigid / folding box",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-l-2 border-champagne pl-4">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 md:mt-9">
              <Button href="/request-quote">Discuss Your Project</Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Manufacturing feature */}
      <Section className="bg-charcoal text-ivory">
        <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 md:gap-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-wideish text-champagne-soft">
              Toll manufacturing
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ivory md:text-4xl">
              From Compound to Finished Product.
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-ivory/75 md:mt-5">
              Blending, processing, filling and packaging support — scoped with care for each
              project brief.
            </p>
            <div className="mt-7 md:mt-9">
              <Button
                href="/services/toll-manufacturing"
                variant="champagne"
                className="border-0"
              >
                Explore Toll Manufacturing
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <MediaImage
              mediaKey="manufacturingMixing"
              hoverScale={false}
              aspectClassName="aspect-square"
              sizes="25vw"
              className="border border-ivory/10"
            />
            <MediaImage
              mediaKey="manufacturingFilling"
              hoverScale={false}
              aspectClassName="aspect-square"
              sizes="25vw"
              className="border border-ivory/10"
            />
            <MediaImage
              mediaKey="qualityControl"
              hoverScale={false}
              aspectClassName="aspect-[2/1] col-span-2"
              sizes="50vw"
              className="border border-ivory/10"
            />
          </div>
        </Container>
      </Section>

      {/* Process — 4 strong phases */}
      <Section className="bg-ivory-soft">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="A clear commercial process"
            description="Four composed phases from brief to dispatch — the full pathway is detailed on Our Process."
          />
          <HomepageProcess className="mt-8 md:mt-12" />
        </Container>
      </Section>

      {/* Industries */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Industries we serve"
            title="Industries shaped by fragrance"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-5 xl:grid-cols-4">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group flex h-full flex-col border border-charcoal/10 bg-ivory transition duration-soft hover:border-champagne/50"
              >
                <MediaImage
                  mediaKey={industryMediaBySlug[ind.slug] ?? "fragranceOils"}
                  decorative
                  aspectClassName="aspect-[4/3]"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <div className="flex flex-1 flex-col border-t border-charcoal/5 p-4 md:p-5">
                  <h3 className="font-display text-xl leading-snug text-charcoal group-hover:text-champagne-deep md:text-2xl">
                    {ind.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-muted">
                    {ind.summary}
                  </p>
                  <span className="mt-auto pt-4 text-sm font-medium text-charcoal underline-offset-4 group-hover:underline">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-7 md:mt-8">
            <Button href="/industries" variant="ghost" className="px-0">
              View all industries →
            </Button>
          </div>
        </Container>
      </Section>

      <QuoteCta
        title="Request a quotation"
        description="Brief fragrance, packaging, manufacturing, private label, or Technology & Growth requirements. We respond by email."
        showEmail
      />
    </>
  );
}
