import { useRef } from "react";
import { Btn, Kicker, Lines, PageHero, Plate, Reveal, SectionIndex } from "../components/ui";
import { useReveal } from "../lib/motion";
import { COMPANY, DEFINES_US, VALUES } from "../lib/site";

/* =============================== ABOUT ================================= */

export function About() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  return (
    <div ref={scope}>
      <PageHero
        n="02"
        kicker="About AMANI GROUP"
        lines={["Built on vision.", "Driven by possibilities."]}
        sub="An evolving business group committed to quality, trusted partnerships, and long-term growth."
        image="images/about.jpg"
        alt="Daylit corporate atrium with ivory limestone walls"
      >
        <Btn to="/leadership" variant="gold">Meet Our Leadership</Btn>
        <Btn to="/partnerships" variant="outline">Partner With Us</Btn>
      </PageHero>

      {/* OUR STORY — asymmetric editorial */}
      <section data-index="01" data-label="Our Story" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid gap-y-14">
            <div className="col-span-12 lg:col-span-3 lg:col-start-4">
              <Kicker n="01" tone="dark">Our Story</Kicker>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <Lines
                lines={["An ecosystem in", "the making."]}
                className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-semibold uppercase leading-[1.04] tracking-[-0.035em]"
              />
              <Reveal className="mt-8 space-y-6 text-[1.02rem] leading-relaxed text-obsidian/75">
                <p className="serif text-[1.45rem] leading-[1.5] text-obsidian/90">
                  AMANI GROUP is not a collection of businesses. It is an evolving business ecosystem.
                </p>
                <p>
                  Beginning with consumer-focused industries, the group has developed around a simple ambition: creating
                  meaningful opportunities through quality-driven businesses, trusted partnerships and strategic
                  expansion. From that foundation, an interconnected ecosystem has taken shape across beverages, frozen
                  foods, distribution and international trade.
                </p>
                <p>
                  Each business operates with its own identity and its own standards, yet all of them draw on the same
                  discipline — product quality, transparent commercial relationships, and a long view of what a brand is
                  worth over time.
                </p>
                <p>
                  With an ambitious outlook toward future industries and international markets, AMANI aims to create
                  lasting value through innovation, operational excellence and sustainable business relationships.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="offset-grid mt-16">
            <div className="col-span-12 lg:col-span-7 lg:col-start-4">
              <Plate
                src="images/distribution.jpg"
                alt="Distribution warehouse interior with tall racking in cool blue light"
                className="h-[38vh] md:h-[54vh]"
                parallax={0.12}
                caption="Distribution capability — the connective tissue of the group"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE / PURPOSE */}
      <section data-index="02" data-label="Purpose & Vision" className="bg-obsidian py-24 md:py-36 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="02" label="Purpose, Vision, Mission" />
          <div className="offset-grid gap-y-14">
            <div className="col-span-12 lg:col-span-5 lg:col-start-4">
              <Reveal className="border-l border-gold/50 pl-7">
                <span className="kicker text-gold">Our Vision</span>
                <p className="serif mt-5 text-[clamp(1.5rem,2.6vw,2.3rem)] leading-[1.32] text-ivory">
                  “To become a diversified business group with a strong international presence, creating sustainable
                  value across industries and markets.”
                </p>
              </Reveal>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-9">
              <Reveal className="border-l border-ivory/20 pl-7">
                <span className="kicker text-silver/60">Our Mission</span>
                <p className="serif mt-5 text-[clamp(1.5rem,2.6vw,2.3rem)] leading-[1.32] text-ivory">
                  “To deliver quality, build trust, and create opportunities through purposeful businesses and lasting
                  commercial partnerships.”
                </p>
              </Reveal>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-4">
              <Reveal>
                <span className="kicker text-silver/60">Our Purpose</span>
                <p className="mt-5 max-w-2xl leading-relaxed text-silver/75">
                  To build brands people choose, and to create the commercial conditions in which partners can grow
                  alongside them — one relationship, one product and one market at a time.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section data-index="03" data-label="Our Values" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="03" label="Our Values" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <Lines
                lines={["Five principles.", "One standard."]}
                className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em]"
              />
            </div>
          </div>
          <div className="offset-grid mt-12">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-px bg-obsidian/15 sm:grid-cols-2 lg:grid-cols-3">
                {VALUES.map((v) => (
                  <div key={v.n} data-reveal className="group bg-ivory p-8 transition-colors duration-500 hover:bg-obsidian">
                    <span className="num font-display text-sm font-semibold text-gold-deep group-hover:text-gold">{v.n}</span>
                    <h3 className="mt-6 font-display text-xl font-semibold uppercase tracking-[-0.02em] transition-colors group-hover:text-ivory">
                      {v.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-obsidian/70 transition-colors group-hover:text-silver/70">
                      {v.body}
                    </p>
                  </div>
                ))}
                <div className="hidden bg-obsidian p-8 lg:block">
                  <p className="serif text-2xl leading-snug text-gold">Quality. Integrity. Innovation. Partnership. Sustainable growth.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT DEFINES US */}
      <section data-index="04" data-label="What Defines Us" className="bg-midnight py-24 md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="04" label="What Defines Us" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="border-t border-ivory/15">
                {DEFINES_US.map((d) => (
                  <div key={d.n} data-reveal className="group grid gap-4 border-b border-ivory/15 py-8 md:grid-cols-[5rem_1fr_1.4fr] md:gap-10">
                    <span className="num font-display text-sm font-semibold text-gold">{d.n}</span>
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.02em] text-ivory transition-colors group-hover:text-gold">
                      {d.title}
                    </h3>
                    <p className="leading-relaxed text-silver/70">{d.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS PHILOSOPHY */}
      <section data-index="05" data-label="Philosophy" className="relative overflow-hidden bg-ink py-24 md:py-36 grain">
        <img src="images/foil.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 to-ink" />
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <Kicker n="05">Our Business Philosophy</Kicker>
              <p data-reveal className="serif mt-8 text-[clamp(1.7rem,3.6vw,3.1rem)] leading-[1.28] text-ivory">
                “Quality before scale. Partnership before transaction. Ambition with discipline.”
              </p>
              <p data-reveal className="mt-8 max-w-2xl leading-relaxed text-silver/70">
                Products are developed with consumer relevance and consistency in mind, and scale follows quality rather
                than the reverse. Commercial relationships are structured to be transparent and mutually beneficial, with
                responsibilities defined before terms are agreed. Expansion is pursued at the pace at which capability
                and quality can be sustained.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEASER */}
      <section data-index="06" data-label="Leadership" className="bg-ivory py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="06" label="Executive Leadership" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-4 lg:col-start-4">
              <Plate
                src="images/hero.jpg"
                alt="AMANI executive portrait plate"
                className="aspect-[4/5] w-full max-w-sm"
                caption={`${COMPANY.ceo} — ${COMPANY.ceoRole}`}
              />
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-8">
              <Reveal>
                <span className="kicker text-gold-deep">Chief Executive</span>
                <h3 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,3rem)] font-semibold uppercase leading-none tracking-[-0.03em]">
                  {COMPANY.ceo}
                </h3>
                <p className="mt-3 text-sm tracking-[0.18em] text-obsidian/55">{COMPANY.ceoRole}</p>
                <p className="mt-7 max-w-xl leading-relaxed text-obsidian/75">
                  “AMANI GROUP was built on a belief that quality and trust are the only durable foundations for
                  growth. We are developing businesses that serve real consumer needs, partnerships that are transparent
                  by design, and an international outlook that carries our standards into new markets. We move
                  deliberately, we honour our commitments, and we build for the long term.”
                </p>
                <div className="mt-9">
                  <Btn to="/leadership" variant="outlineDark">Read the leadership message</Btn>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section data-index="07" data-label="Roadmap" className="bg-obsidian py-24 md:py-32 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="07" label="Strategic Roadmap" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-px bg-ivory/12 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  ["2026", "Foundation & Brand Development", "Pakistan"],
                  ["2027", "Nationwide Distribution Expansion", "Pakistan"],
                  ["2028", "GCC Market Expansion", "UAE · Saudi Arabia · Qatar · Oman · Bahrain"],
                  ["2029", "Asia-Pacific Market Development", "Malaysia · Singapore · Indonesia"],
                  ["2030", "Global Business Diversification", "United Kingdom · Canada · further markets"],
                ].map(([y, t, r]) => (
                  <div key={y} data-reveal className="bg-obsidian p-7 transition-colors duration-500 hover:bg-midnight">
                    <span className="num font-display text-2xl font-semibold text-gold">{y}</span>
                    <h3 className="mt-5 font-display text-sm font-semibold uppercase leading-snug tracking-[-0.01em] text-ivory">
                      {t}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-silver/60">{r}</p>
                  </div>
                ))}
              </div>
              <p data-reveal className="mt-8 border-l border-gold/50 pl-5 text-xs leading-relaxed text-silver/55">
                Strategic targets published by the group. Not confirmed market operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP CTA */}
      <section className="bg-ivory py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <Lines
                lines={["Creating partnerships.", "Expanding possibilities."]}
                className="font-display text-[clamp(1.9rem,4.6vw,3.8rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em]"
              />
              <div data-reveal className="mt-9 flex flex-wrap gap-4">
                <Btn to="/partnerships" variant="gold">Start a Partnership</Btn>
                <Btn to="/contact" variant="outlineDark">Contact Our Team</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================= LEADERSHIP ============================== */

export function Leadership() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  return (
    <div ref={scope}>
      <PageHero
        n="11"
        kicker="Leadership"
        lines={["Leadership is a", "long-term discipline."]}
        sub="The direction, standards and character of AMANI GROUP — set at the top, applied across every business."
      />

      <section data-index="01" data-label="Chief Executive" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid gap-y-12">
            <div className="col-span-12 lg:col-span-4 lg:col-start-4">
              <div data-clip className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8 text-center">
                  <svg viewBox="0 0 64 64" className="h-24 w-24" fill="none" aria-hidden>
                    <path d="M32 3.5 L60.5 32 L32 60.5 L3.5 32 Z" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.2" />
                    <path d="M13 51.5 L32 12.5 L51 51.5" stroke="#F6F3EC" strokeWidth="4.4" />
                    <path d="M22.6 38.5 H41.4" stroke="#C5A46D" strokeWidth="4.4" />
                  </svg>
                  <p className="kicker text-silver/60">Official executive portrait</p>
                  <p className="max-w-[16rem] text-xs leading-relaxed text-silver/45">
                    The approved portrait of {COMPANY.ceo} is published here from the company's media library.
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-obsidian/20 pt-5">
                <h2 className="font-display text-2xl font-semibold uppercase leading-tight tracking-[-0.02em] md:text-3xl">
                  {COMPANY.ceo}
                </h2>
                <p className="mt-2 kicker text-gold-deep">{COMPANY.ceoRole}</p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6 lg:col-start-9">
              <Kicker n="01" tone="dark">Message from the CEO</Kicker>
              <Reveal className="mt-7 space-y-6 text-[1.02rem] leading-relaxed text-obsidian/75">
                <p className="serif text-[1.5rem] leading-[1.45] text-obsidian/90">
                  “We are not building a single business. We are building a group that people trust — with their money,
                  their markets and their time.”
                </p>
                <p>
                  When we began, our focus was simple: build consumer products of a standard we would be proud to put our
                  name on. That standard has not changed. It now extends across our beverages and frozen foods
                  divisions, and into the distribution partnerships that carry our products to market.
                </p>
                <p>
                  What distinguishes AMANI is the way we work with people. We define responsibilities before we define
                  terms. We say what we will do, and we do it. And we take a long view — investing in brands, in
                  capability and in relationships that will still be valuable a decade from now.
                </p>
                <p>
                  Our roadmap toward the GCC, Asia-Pacific and wider international markets is ambitious, but it is
                  deliberate. We will expand where we can maintain the quality and the service our partners expect, and
                  not before.
                </p>
                <p>
                  I welcome conversations with partners who share that outlook.
                </p>
                <div className="pt-2">
                  <p className="font-display text-lg font-semibold uppercase tracking-[-0.01em]">{COMPANY.ceo}</p>
                  <p className="kicker mt-1 text-obsidian/50">{COMPANY.ceoRole}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section data-index="02" data-label="Philosophy" className="bg-obsidian py-24 md:py-32 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="02" label="Company Philosophy" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <div className="grid gap-px bg-ivory/12 md:grid-cols-3">
                {[
                  ["Standards", "Every product and every partnership is measured against a single standard of quality — applied consistently, without exception."],
                  ["Transparency", "Responsibilities, scope and terms are defined before commitments are made. Nothing is assumed."],
                  ["Horizon", "Decisions are taken with a decade in view: brands, capability and relationships that compound over time."],
                ].map(([t, b]) => (
                  <div key={t} data-reveal className="bg-obsidian p-8">
                    <span className="h-3 w-3 rotate-45 border border-gold" />
                    <h3 className="mt-6 font-display text-xl font-semibold uppercase tracking-[-0.02em] text-ivory">{t}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-silver/70">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="offset-grid mt-16">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <div data-reveal className="border-l border-gold/50 pl-7">
                <span className="kicker text-gold">Strategic direction</span>
                <p className="serif mt-5 text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.35] text-ivory">
                  Consolidate the home market, extend distribution capability, then expand internationally — in that
                  order, and only as fast as quality allows.
                </p>
              </div>
              <div data-reveal className="mt-10 flex flex-wrap gap-4">
                <Btn to="/partnerships" variant="gold">Partner with AMANI</Btn>
                <Btn to="/about" variant="outline">About the group</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-midnight py-20">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <p data-reveal className="text-sm leading-relaxed text-silver/60">
                Further executive profiles are published here once confirmed by the group. AMANI does not list
                unverified personnel, qualifications or appointments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
