import { useRef } from "react";
import { Accordion, Btn, Kicker, Lines, PageHero, Plate, Reveal, SectionIndex } from "../components/ui";
import { useReveal } from "../lib/motion";

/* -------- reusable specimen plate: honest, designed product presentation --- */

function Specimen({ n, kind, note }: { n: string; kind: "bottle" | "can" | "pouch"; note: string }) {
  const shapes = {
    bottle: (
      <path d="M46 14h12v14c0 6 12 12 12 26v78c0 8-6 14-14 14H48c-8 0-14-6-14-14V54c0-14 12-20 12-26V14z" />
    ),
    can: (
      <path d="M38 22c0-5 5-8 26-8s26 3 26 8v116c0 6-5 9-26 9s-26-3-26-9V22z M38 34h52 M38 126h52" />
    ),
    pouch: (
      <path d="M32 30h72v104H32z M32 30l10-14h48l10 14 M46 52h44 M46 66h30" />
    ),
  }[kind];

  return (
    <div className="group relative flex flex-col border border-ivory/12 bg-obsidian transition-colors duration-500 hover:border-gold/60">
      <div className="relative flex h-64 items-center justify-center overflow-hidden md:h-72">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 50% 120%, rgba(37,77,145,0.55), transparent 65%)" }} />
        <svg viewBox="0 0 132 160" className="relative h-40 w-auto fill-none stroke-gold/70 stroke-[2] transition-all duration-700 group-hover:stroke-gold" aria-hidden>
          {shapes}
        </svg>
        <span className="num absolute left-5 top-5 font-display text-xs font-semibold text-gold">{n}</span>
      </div>
      <div className="border-t border-ivory/12 p-6">
        <p className="kicker text-silver/50">Product presentation</p>
        <p className="mt-3 text-sm leading-relaxed text-silver/70">{note}</p>
      </div>
    </div>
  );
}

/* =============================== BEVERAGES ============================== */

export function Beverages() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  const faqs = [
    { q: "What products does AMANI Beverages offer?", a: "The current range is published from the division's own catalogue. Product names, categories, descriptions and packaging details are supplied directly by AMANI rather than being listed generically on this website." },
    { q: "Can I distribute AMANI beverages in my market?", a: "Yes — through the Authorized Distribution or Virtual Distribution models. Availability depends on the market and on current expansion priorities, and is discussed during the commercial evaluation." },
    { q: "Do you supply retailers and food service?", a: "Channel coverage is confirmed per market during discussion. Share your channel profile in an inquiry and the division will respond accordingly." },
    { q: "Are product specifications and certifications published here?", a: "Only verified specifications are published. Request the technical and compliance documentation relevant to your market through the inquiry form." },
  ];

  return (
    <div ref={scope}>
      <PageHero
        n="03"
        kicker="AMANI Beverages"
        lines={["Refreshing possibilities.", "Built on quality."]}
        sub="A consumer beverage division developing refreshment brands with a focus on product quality, shelf presence and dependable supply."
        image="images/beverages.jpg"
        alt="Unbranded glass beverage bottles with condensation on wet black stone"
      >
        <Btn to="#inquiry" variant="gold">Business Inquiry</Btn>
        <Btn to="/distribution" variant="outline">Distribution Opportunities</Btn>
      </PageHero>

      {/* division introduction — cobalt band */}
      <section data-index="01" data-label="Division Introduction" className="relative overflow-hidden bg-midnight py-24 md:py-36">
        <div className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: "radial-gradient(rgba(217,220,226,0.35) 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="01" label="Division Introduction" />
          <div className="offset-grid gap-y-12">
            <div className="col-span-12 lg:col-span-6 lg:col-start-4">
              <Lines
                lines={["A division built", "around refreshment."]}
                className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-semibold uppercase leading-[1.04] tracking-[-0.035em] text-ivory"
              />
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-10">
              <Reveal className="space-y-5 leading-relaxed text-silver/75">
                <p>
                  AMANI Beverages exists to make refreshment a repeat decision: products that look right on shelf, taste
                  consistent every time, and arrive when the market needs them.
                </p>
                <p>
                  The division combines consumer-facing brand development with the operational discipline of a group
                  that also runs distribution — giving partners a counterpart who understands the market from the
                  shelf backwards.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* philosophy — editorial pull quote */}
      <section data-index="02" data-label="Beverage Philosophy" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="02" label="Our Beverage Philosophy" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <p data-reveal className="serif text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.26]">
                “A beverage is chosen in a second and judged in a sip. Everything we do — formulation, presentation,
                supply — exists to make that second and that sip consistent.”
              </p>
            </div>
          </div>
          <div className="offset-grid mt-14">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-px bg-obsidian/15 md:grid-cols-3">
                {[
                  ["Consumer relevance", "Products developed around how people actually choose — occasion, format, taste and shelf context."],
                  ["Consistency", "A standard applied batch to batch and market to market, because a brand is only as strong as its last serve."],
                  ["Presence", "Packaging and identity designed to hold their own in a crowded cold cabinet."],
                ].map(([t, b]) => (
                  <div key={t} data-reveal className="bg-ivory p-8">
                    <span className="h-3 w-3 rotate-45 border border-gold" />
                    <h3 className="mt-6 font-display text-lg font-semibold uppercase tracking-[-0.02em]">{t}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-obsidian/70">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* product portfolio */}
      <section data-index="03" data-label="Product Portfolio" className="bg-ink py-24 md:py-32 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="03" label="Product Portfolio" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-7 lg:col-start-4">
              <Lines
                lines={["Presented with", "the same rigour."]}
                className="font-display text-[clamp(1.8rem,4vw,3.2rem)] font-semibold uppercase leading-[1.04] tracking-[-0.035em] text-ivory"
              />
              <p data-reveal className="mt-6 max-w-2xl leading-relaxed text-silver/70">
                Every AMANI beverage is published with verified imagery, category, description and packaging
                information, supplied by the division. The three formats below illustrate how each entry in the
                catalogue is presented.
              </p>
            </div>
          </div>

          <div className="offset-grid mt-12">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-6 md:grid-cols-3">
                <Specimen n="01" kind="bottle" note="Primary product image, category, verified description and available packaging details." />
                <Specimen n="02" kind="can" note="Alternate format entry with its own imagery and specification fields." />
                <Specimen n="03" kind="pouch" note="Format variant presented with the same four verified data fields." />
              </div>
              <div data-reveal className="mt-10 flex flex-wrap items-center gap-6">
                <Btn to="#inquiry" variant="gold">Request the current portfolio</Btn>
                <p className="max-w-md text-xs leading-relaxed text-silver/55">
                  Product names, specifications and packaging sizes are not published here until confirmed by the
                  division.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* quality + brand development */}
      <section data-index="04" data-label="Quality & Brand" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="04" label="Product Quality & Brand Development" tone="dark" />
          <div className="offset-grid gap-y-14">
            <div className="col-span-12 lg:col-span-5 lg:col-start-4">
              <Reveal>
                <Kicker n="A" tone="dark">Product Quality</Kicker>
                <h3 className="mt-6 font-display text-[clamp(1.5rem,2.8vw,2.4rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                  Quality is a process, not a claim
                </h3>
                <p className="mt-5 leading-relaxed text-obsidian/70">
                  Specifications, handling requirements and compliance documentation are maintained by the division and
                  shared with partners for the markets they serve. Nothing is claimed here that has not been verified
                  internally.
                </p>
              </Reveal>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-9">
              <Reveal>
                <Kicker n="B" tone="dark">Brand Development</Kicker>
                <h3 className="mt-6 font-display text-[clamp(1.5rem,2.8vw,2.4rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                  Brands with a reason to exist
                </h3>
                <p className="mt-5 leading-relaxed text-obsidian/70">
                  Each beverage brand is developed around a clear consumer promise, a distinct identity and a long-term
                  role in the portfolio — not launched for a season and abandoned.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="offset-grid mt-16">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <Plate
                src="images/beverages.jpg"
                alt="Macro studio photograph of glass bottles with condensation and cobalt backlight"
                className="h-[40vh] md:h-[58vh]"
                parallax={0.1}
                caption="Studio standard — how AMANI beverages are photographed for market"
              />
            </div>
          </div>
        </div>
      </section>

      {/* distribution + benefits */}
      <section data-index="05" data-label="Distribution" className="bg-obsidian py-24 md:py-32 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="05" label="Distribution & Partnership Benefits" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-px bg-ivory/12 md:grid-cols-2">
                <div data-reveal className="bg-obsidian p-8 md:p-10">
                  <span className="kicker text-gold">Distribution opportunities</span>
                  <ul className="mt-6 space-y-4">
                    {[
                      "Authorized Distribution — operate your own distribution business with AMANI's brand portfolio behind it.",
                      "Virtual Distribution — collaborate with a company-operated distribution function in your market.",
                      "Division-level support for product, brand and market development.",
                    ].map((t) => (
                      <li key={t} className="flex gap-4 border-b border-ivory/10 pb-4 text-sm leading-relaxed text-silver/75">
                        <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Btn to="/distribution" variant="outline">View both models</Btn>
                  </div>
                </div>
                <div data-reveal className="bg-obsidian p-8 md:p-10">
                  <span className="kicker text-gold">Partnership benefits</span>
                  <ul className="mt-6 space-y-4">
                    {[
                      "A defined, transparent commercial framework agreed before any commitment.",
                      "Access to a portfolio rather than a single line.",
                      "A counterpart that understands distribution from the shelf backwards.",
                      "Relationships designed for long-term growth rather than short-term volume.",
                    ].map((t) => (
                      <li key={t} className="flex gap-4 border-b border-ivory/10 pb-4 text-sm leading-relaxed text-silver/75">
                        <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + inquiry CTA */}
      <section id="inquiry" data-index="06" data-label="Business Inquiry" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="06" label="Frequently Asked" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <Accordion items={faqs} tone="dark" />
            </div>
          </div>

          <div className="offset-grid mt-20">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <div className="border-t-2 border-obsidian pt-10">
                <Lines
                  lines={["Talk to the", "beverages division."]}
                  className="font-display text-[clamp(1.7rem,3.8vw,3rem)] font-semibold uppercase leading-[1.05] tracking-[-0.035em]"
                />
                <div data-reveal className="mt-8 flex flex-wrap gap-4">
                  <Btn to="/partnerships" variant="gold">Business Inquiry</Btn>
                  <Btn to="/contact" variant="outlineDark">Contact Our Team</Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================== FROZEN FOODS ============================ */

export function FrozenFoods() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  const faqs = [
    { q: "What product categories does AMANI Frozen Foods cover?", a: "The division's current categories and individual products are published from its own catalogue. Entries on this website are added only once the division confirms the product, description and packaging details." },
    { q: "How is product quality maintained?", a: "Quality requirements, handling procedures and specification documentation are maintained internally by the division and shared with partners for the markets they serve." },
    { q: "Do you supply retail and food service channels?", a: "Channel coverage is confirmed per market. Share your channel profile in an inquiry and the division will respond with what is currently available." },
    { q: "Can I become a frozen foods distribution partner?", a: "Yes — through either distribution model. The right route depends on your existing capability and the market you serve, and is discussed during the commercial evaluation." },
  ];

  const categories = [
    { n: "01", t: "Frozen Prepared Foods", d: "Convenience-led products developed for modern retail and food service demand." },
    { n: "02", t: "Frozen Staples", d: "Everyday categories where consistency of supply and quality matters most." },
    { n: "03", t: "Food Service Formats", d: "Formats developed for professional kitchens and bulk commercial use." },
  ];

  return (
    <div ref={scope}>
      <PageHero
        n="04"
        kicker="AMANI Frozen Foods"
        lines={["Quality you can trust.", "Possibilities you can taste."]}
        sub="A frozen food division built around consistency, careful handling and appetising products for modern retail and food service channels."
        image="images/frozen.jpg"
        alt="Macro photograph of crisp golden food pieces on frosted black slate"
      >
        <Btn to="#inquiry" variant="gold">Business Inquiry</Btn>
        <Btn to="/distribution" variant="outline">Distribution Opportunities</Btn>
      </PageHero>

      {/* cold-chain band — distinct diagonal motif */}
      <section data-index="01" data-label="Division Introduction" className="relative overflow-hidden bg-obsidian py-24 md:py-36 grain">
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "repeating-linear-gradient(115deg, rgba(217,220,226,0.14) 0 1px, transparent 1px 44px)" }}
        />
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="01" label="Division Introduction" />
          <div className="offset-grid gap-y-12">
            <div className="col-span-12 lg:col-span-6 lg:col-start-4">
              <Lines
                lines={["Care at every", "temperature."]}
                className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-semibold uppercase leading-[1.04] tracking-[-0.035em] text-ivory"
              />
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-10">
              <Reveal className="space-y-5 leading-relaxed text-silver/75">
                <p>
                  AMANI Frozen Foods is built on a straightforward promise: products that reach the customer in the
                  condition they left in, with handling discipline applied at every step.
                </p>
                <p>
                  The division serves modern retail and food service channels with a growing portfolio — and works with
                  distribution partners who treat cold-chain responsibility as seriously as we do.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="offset-grid mt-16">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-px bg-ivory/12 sm:grid-cols-3">
                {[
                  ["Careful handling", "Procedures designed around product integrity from production to shelf."],
                  ["Consistency", "The same result in every pack, every delivery, every market."],
                  ["Appetite", "Products chosen and presented to be wanted, not merely stocked."],
                ].map(([t, b]) => (
                  <div key={t} data-reveal className="bg-obsidian p-8">
                    <span className="num font-display text-xs font-semibold text-gold">—</span>
                    <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-[-0.02em] text-ivory">{t}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-silver/70">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* quality approach — ivory editorial */}
      <section data-index="02" data-label="Food Quality" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="02" label="Our Approach to Food Quality" tone="dark" />
          <div className="offset-grid gap-y-12">
            <div className="col-span-12 lg:col-span-5 lg:col-start-4">
              <p data-reveal className="serif text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.3]">
                “Trust is not a certificate on a wall. It is the same product, the same condition, the same standard —
                every single time.”
              </p>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-10">
              <Reveal className="space-y-6 text-[0.98rem] leading-relaxed text-obsidian/75">
                <p>
                  Our approach to food quality is procedural rather than promotional: specifications are defined,
                  handling requirements are documented, and compliance information is maintained for the markets we
                  serve.
                </p>
                <p>
                  Where documentation exists, it is shared with partners during the commercial discussion. Where a claim
                  has not been verified, it is not published — on this website or anywhere else.
                </p>
                <p>
                  That discipline is what allows a distributor, a retailer or a food service buyer to plan around our
                  supply with confidence.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="offset-grid mt-16">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <Plate
                src="images/frozen.jpg"
                alt="Close-up of golden food pieces with frost crystals on dark slate"
                className="h-[38vh] md:h-[56vh]"
                parallax={0.1}
                caption="Product presentation standard — macro, honest, appetising"
              />
            </div>
          </div>
        </div>
      </section>

      {/* categories + portfolio */}
      <section data-index="03" data-label="Product Categories" className="bg-ink py-24 md:py-32 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="03" label="Product Categories & Portfolio" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="border-t border-ivory/15">
                {categories.map((c) => (
                  <div key={c.n} data-reveal className="group grid gap-4 border-b border-ivory/15 py-8 md:grid-cols-[4rem_1fr_1.3fr] md:gap-10">
                    <span className="num font-display text-sm font-semibold text-gold">{c.n}</span>
                    <h3 className="font-display text-xl font-semibold uppercase tracking-[-0.02em] text-ivory transition-colors group-hover:text-gold md:text-2xl">
                      {c.t}
                    </h3>
                    <p className="text-sm leading-relaxed text-silver/70">{c.d}</p>
                  </div>
                ))}
              </div>

              <div data-reveal className="mt-10 border border-ivory/12 p-8">
                <p className="kicker text-gold">Product portfolio</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-silver/70">
                  Individual products are published with verified imagery, name, category, description and packaging
                  information supplied by the division. Product entries are not listed generically, and no nutritional,
                  safety or certification claim is made on this website.
                </p>
                <div className="mt-7">
                  <Btn to="#inquiry" variant="outline">Request the current portfolio</Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* market opportunities + distribution */}
      <section data-index="04" data-label="Market Opportunities" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="04" label="Market Opportunities & Distribution" tone="dark" />
          <div className="offset-grid gap-y-12">
            <div className="col-span-12 lg:col-span-5 lg:col-start-4">
              <Reveal>
                <Kicker n="A" tone="dark">Market Opportunities</Kicker>
                <h3 className="mt-6 font-display text-[clamp(1.5rem,2.8vw,2.4rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                  Frozen is growing where convenience grows
                </h3>
                <p className="mt-5 leading-relaxed text-obsidian/70">
                  Modern retail, quick service and evolving consumer routines continue to expand the role of frozen
                  products. AMANI is building capability to serve that demand where it can maintain its standard.
                </p>
              </Reveal>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-9">
              <Reveal>
                <Kicker n="B" tone="dark">Distribution Partnerships</Kicker>
                <h3 className="mt-6 font-display text-[clamp(1.5rem,2.8vw,2.4rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                  Built for partners who respect the cold chain
                </h3>
                <p className="mt-5 leading-relaxed text-obsidian/70">
                  Both the Authorized and Virtual Distribution models are open to frozen foods partners, subject to
                  capability assessment. Responsibilities, scope and terms are defined in the commercial evaluation —
                  never assumed.
                </p>
                <div className="mt-7">
                  <Btn to="/distribution" variant="outlineDark">See distribution models</Btn>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="inquiry" data-index="05" data-label="Business Inquiry" className="bg-midnight py-24 md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="05" label="Frequently Asked & Inquiry" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <Accordion items={faqs} tone="dark" />
              <div className="mt-16 border-t-2 border-ivory/40 pt-10">
                <Lines
                  lines={["Talk to the", "frozen foods division."]}
                  className="font-display text-[clamp(1.7rem,3.8vw,3rem)] font-semibold uppercase leading-[1.05] tracking-[-0.035em] text-ivory"
                />
                <div data-reveal className="mt-8 flex flex-wrap gap-4">
                  <Btn to="/partnerships" variant="gold">Business Inquiry</Btn>
                  <Btn to="/contact" variant="outline">Contact Our Team</Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
