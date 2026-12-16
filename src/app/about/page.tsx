import type { Metadata } from "next";
import Link from "next/link";
import { QuoteCta } from "@/components/QuoteCta";
import { Button } from "@/components/ui/Button";
import { Container, PageHero, Section, SectionHeading } from "@/components/ui/Section";
import { company } from "@/lib/company";
import { divisionGridClass, divisions } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About ADEPT Fragrances",
  description:
    "Discover how ADEPT Fragrances partners with brand owners on fragrance concentrates, packaging, manufacturing, private label, and Technology & Growth.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`About ${company.logoPrimary}`}
        title="Crafted for brands that build with fragrance"
        description="ADEPT Fragrances brings concentrates, packaging, manufacturing, private label, and Technology & Growth together for business buyers who value clarity and composure."
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Introduction"
            title="A considered B2B partner"
            description="We work with brand owners, formulators, and procurement teams — from first brief through commercial supply and the systems that support growth."
          />
          <div className="space-y-5 text-base leading-relaxed text-charcoal-muted">
            <p>
              {company.name} is organised for business buyers. We offer fragrance concentrates,
              perfume packaging and accessories, private-label pathways, manufacturing support, and
              Technology & Growth — presented as commercial services, not a retail perfume
              storefront.
            </p>
            <p>
              Trading, sourcing, and manufacturing are distinguished with care, so each engagement
              begins with a clear understanding of scope. What is confirmed in conversation and
              contract is what we undertake to deliver.
            </p>
            <p>
              Our five divisions work as a coordinated pathway: concentrates and components for the
              brand, manufacturing and private label for finished goods, and Technology & Growth for
              the systems and channels that help commercial teams scale.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Divisions"
            title="Five business divisions"
            description="Each division offers a distinct commercial pathway — with Technology & Growth providing ERP, websites, marketing, and AI support."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {divisions.map((d, i) => (
              <Link
                key={d.href}
                href={d.href}
                className={`group flex h-full flex-col border border-charcoal/10 bg-ivory p-6 transition hover:border-champagne/40 ${divisionGridClass(i)}`}
              >
                <p className="text-xs uppercase tracking-wideish text-champagne-deep">{d.mode}</p>
                <h3 className="mt-2 font-display text-2xl text-charcoal group-hover:text-champagne-deep">
                  {d.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-muted">{d.summary}</p>
                <span className="mt-auto pt-5 text-sm font-medium text-charcoal underline-offset-4 group-hover:underline">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-charcoal">Mission</h2>
            <p className="mt-4 leading-relaxed text-charcoal-muted">
              To help fragrance brands move from concept to finished product — and to equip them
              with the operational and digital capabilities that sustain commercial growth.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl text-charcoal">Vision</h2>
            <p className="mt-4 leading-relaxed text-charcoal-muted">
              To be a trusted counterpart for fragrance brand builders: composed in presentation,
              precise in process, and reliable from first inquiry through long-term supply.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <SectionHeading eyebrow="Principles" title="How we work with clients" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                t: "Clarity of scope",
                d: "Trading, sourcing, and manufacturing are described plainly, so every engagement begins with shared expectations.",
              },
              {
                t: "Catalogue with care",
                d: "Packaging references appear when specifications and imagery are ready for commercial discussion — quality over haste.",
              },
              {
                t: "Substance first",
                d: "We favour measured claims and confirmed detail. Commercial terms are always set in writing.",
              },
            ].map((item) => (
              <div key={item.t} className="border border-charcoal/10 bg-ivory p-6">
                <h3 className="font-display text-xl text-charcoal">{item.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{item.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-ivory-soft">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-charcoal">Operational approach</h2>
            <p className="mt-4 leading-relaxed text-charcoal-muted">
              Fragrance, packaging, manufacturing, and private-label work follow our published
              process — from brief and sampling through production, quality, packing, and dispatch.
              Technology & Growth projects follow a discovery-to-delivery path on each service page.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl text-charcoal">Trading, sourcing, manufacturing</h2>
            <p className="mt-4 leading-relaxed text-charcoal-muted">
              Fragrance trading and packaging components are typically commercial supply
              relationships. Toll manufacturing and private-label programmes may include blending,
              processing, filling, and packaging coordination according to the agreed brief and
              available partners.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-white" id="brand-partnerships">
        <Container>
          <SectionHeading
            eyebrow="Partnerships"
            title="Brand Partnerships"
            description="Two commercial relationships sit alongside ADEPT’s own services: the BWY brand, within a defined market scope, and an authorised dealership with DSM-Firmenich Fine Fragrances."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="border border-charcoal/10 bg-ivory p-6 md:p-8">
              <p className="text-xs font-medium uppercase tracking-wideish text-champagne-deep">
                Brand scope
              </p>
              <h3 className="mt-3 font-display text-2xl text-charcoal">BWY Global</h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-charcoal-muted">
                <p>
                  BWY is a United Kingdom fragrance house. BWY Global is the trading name of BWY
                  FRAGRANCES (PRIVATE) LTD, Company No. 16752572, registered in England and Wales.
                  The registered office is 1a Electric Parade, Seven Kings Road, Ilford, Essex,
                  England, IG3 8BY. The company profile is at bwyfragrance.com. The brand scope is
                  its eau de parfum, sold through its own market stores.
                </p>
                <p>
                  The United Kingdom operation is bwyfragrance.uk. BWY (Private) Limited operates
                  bwyfragrance.pk and is the seller for orders placed on that store.
                </p>
                <div className="border-t border-charcoal/10 pt-4">
                  <h4 className="font-medium text-charcoal">Certificate of Authorisation</h4>
                  <p className="mt-1">
                    BWY Global authorises ADEPT Fragrances to market, sell and distribute BWY
                    fragrances in Pakistan.
                  </p>
                  <p className="mt-2 text-xs text-charcoal-muted">
                    Certificate reference: <span className="font-medium text-charcoal">BWY-UK-2026PK01</span>
                  </p>
                </div>
              </div>
            </article>
            <article className="border border-charcoal/10 bg-ivory p-6 md:p-8">
              <p className="text-xs font-medium uppercase tracking-wideish text-champagne-deep">
                Authorised dealer
              </p>
              <h3 className="mt-3 font-display text-2xl text-charcoal">
                DSM-Firmenich Fine Fragrances
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
                ADEPT Fragrances is an authorised dealer of DSM-Firmenich Fine Fragrances. Supply,
                specifications, and commercial terms are confirmed in writing for each engagement.
              </p>
            </article>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/request-quote">Trade enquiry</Button>
            <Button href="https://www.bwyfragrance.pk" variant="secondary">
              Shop BWY Pakistan
            </Button>
            <Button href="https://www.bwyfragrance.com" variant="ghost">
              BWY Global
            </Button>
          </div>
          <address className="not-italic mt-10 max-w-xl border border-charcoal/10 bg-ivory p-6 md:p-8">
            <p className="text-xs font-medium uppercase tracking-wideish text-champagne-deep">
              Registered office
            </p>
            <h3 className="mt-3 font-display text-2xl text-charcoal">BWY Global</h3>
            <p className="mt-4 text-sm leading-relaxed text-charcoal">
              BWY FRAGRANCES (PRIVATE) LTD
              <br />
              Company No. 16752572
              <br />
              Registered in England and Wales
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
              1a Electric Parade
              <br />
              Seven Kings Road
              <br />
              Ilford, Essex
              <br />
              England, IG3 8BY
            </p>
            <p className="mt-5 text-sm leading-relaxed">
              <a
                className="text-charcoal underline-offset-4 hover:underline"
                href="https://www.bwyfragrance.com"
                rel="noopener noreferrer"
              >
                www.bwyfragrance.com
              </a>
            </p>
          </address>
        </Container>
      </Section>

      <QuoteCta
        title={`Partner with ${company.name}`}
        description="Share a fragrance, packaging, manufacturing, private-label, or Technology & Growth brief. Our team will respond with considered next steps."
        primaryHref="/request-quote"
        primaryLabel="Request a Quote"
        secondaryHref="/technology/request-quote"
        secondaryLabel="Technology quotation"
      />
    </>
  );
}
