import { useRef } from "react";
import { Accordion, Btn, Kicker, Lines, PageHero, Reveal, SectionIndex } from "../components/ui";
import { PartnershipForm } from "../components/forms";
import { useReveal } from "../lib/motion";
import { APPLICATION_STEPS, DISTRIBUTION_MODELS, PARTNERSHIP_TYPES } from "../lib/site";

/* ============================== DISTRIBUTION ============================ */

function ModelDeepDive({ id, tone }: { id: "authorized" | "virtual"; tone: "light" | "dark" }) {
  const m = DISTRIBUTION_MODELS.find((x) => x.id === id)!;
  const dark = tone === "dark";
  return (
    <section
      id={m.id}
      data-index={m.n}
      data-label={m.name}
      className={`py-24 md:py-36 ${dark ? "bg-obsidian text-ivory grain" : "bg-ivory text-obsidian"}`}
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
        <div className="mb-10 flex items-baseline gap-5">
          <span className="num font-display text-sm font-semibold text-gold">{m.n}</span>
          <span className={`kicker ${dark ? "text-silver/60" : "text-obsidian/50"}`}>{m.sub}</span>
          <span className={`h-px flex-1 ${dark ? "bg-ivory/15" : "bg-obsidian/15"}`} />
        </div>

        <div className="offset-grid gap-y-12">
          <div className="col-span-12 lg:col-span-5 lg:col-start-4">
            <Lines
              lines={[m.name.replace(" ", "\n").split("\n")[0], m.name.split(" ").slice(1).join(" ")]}
              className="font-display text-[clamp(2rem,4.6vw,3.8rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em]"
            />
            <p data-reveal className={`mt-6 max-w-lg text-lg leading-relaxed ${dark ? "text-silver/75" : "text-obsidian/70"}`}>
              {m.summary}
            </p>
            <div data-reveal className="mt-9">
              <Btn to="/partnerships" variant={dark ? "gold" : "gold"}>
                {id === "authorized" ? "Apply for Authorized Distribution" : "Explore Virtual Distribution"}
              </Btn>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-9">
            <div className="grid gap-10 sm:grid-cols-2">
              <Reveal>
                <p className="kicker text-gold">Business model</p>
                <ul className="mt-5 space-y-4">
                  {m.model.map((t) => (
                    <li key={t} className={`flex gap-4 border-b pb-4 text-sm leading-relaxed ${dark ? "border-ivory/12 text-silver/75" : "border-obsidian/12 text-obsidian/75"}`}>
                      <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal>
                <p className="kicker text-gold">Responsibilities</p>
                <ul className="mt-5 space-y-4">
                  {m.responsibilities.map((t) => (
                    <li key={t} className={`flex gap-4 border-b pb-4 text-sm leading-relaxed ${dark ? "border-ivory/12 text-silver/75" : "border-obsidian/12 text-obsidian/75"}`}>
                      <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal>
                <p className="kicker text-gold">Benefits</p>
                <ul className="mt-5 space-y-4">
                  {m.benefits.map((t) => (
                    <li key={t} className={`flex gap-4 text-sm leading-relaxed ${dark ? "text-silver/75" : "text-obsidian/75"}`}>
                      <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal>
                <p className="kicker text-gold">General eligibility considerations</p>
                <ul className="mt-5 space-y-4">
                  {m.eligibility.map((t) => (
                    <li key={t} className={`flex gap-4 text-sm leading-relaxed ${dark ? "text-silver/75" : "text-obsidian/75"}`}>
                      <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className={`mt-5 text-xs leading-relaxed ${dark ? "text-silver/50" : "text-obsidian/50"}`}>
                  Considerations are indicative only. Criteria are discussed individually and no approval, territory or
                  commercial term is implied.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="offset-grid mt-20">
          <div className="col-span-12 lg:col-span-9 lg:col-start-4">
            <p className={`kicker mb-6 ${dark ? "text-silver/60" : "text-obsidian/50"}`}>Frequently asked</p>
            <Accordion items={m.faq} tone={dark ? "dark" : "light"} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Distribution() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  const rows = [
    { l: "Operating structure", a: "Independent partner-operated distribution business", b: "Company-operated distribution function" },
    { l: "Who runs the day-to-day operation", a: "The authorized partner", b: "AMANI GROUP" },
    { l: "Partner's core contribution", a: "Distribution capability, storage, service and market coverage", b: "Market access, customer engagement and commercial collaboration" },
    { l: "Commercial terms", a: "Defined jointly during the commercial evaluation", b: "Defined jointly during the commercial evaluation" },
    { l: "Operational burden on the partner", a: "Higher — the partner owns the operation", b: "Lighter — AMANI leads the operation" },
    { l: "Typically suited to", a: "Established distributors building their own business", b: "Businesses with market strength, not distribution infrastructure" },
    { l: "Approval", a: "Subject to review — submission is not an approval", b: "Subject to review — submission is not an approval" },
  ];

  return (
    <div ref={scope}>
      <PageHero
        n="05"
        kicker="Distribution Opportunities"
        lines={["Build your next", "business opportunity", "with AMANI."]}
        sub="Two structured pathways into the AMANI ecosystem — evaluated individually, agreed in writing, and built for the long term."
        image="images/distribution.jpg"
        alt="Distribution warehouse interior with tall racking in cool blue light"
      >
        <Btn to="/partnerships" variant="gold">Apply Now</Btn>
        <Btn to="#comparison" variant="outline">Compare the models</Btn>
      </PageHero>

      {/* overview */}
      <section data-index="01" data-label="Two Models" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="01" label="Two Pathways" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <Lines
                lines={["Two models.", "One standard."]}
                className="font-display text-[clamp(2rem,4.8vw,4rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em]"
              />
              <p data-reveal className="mt-6 max-w-2xl leading-relaxed text-obsidian/70">
                Both pathways are designed to move product to market responsibly. The difference is who operates the
                distribution function — and therefore what each side takes on.
              </p>
            </div>
          </div>

          <div className="offset-grid mt-14">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-px bg-obsidian/15 md:grid-cols-2">
                {DISTRIBUTION_MODELS.map((m) => (
                  <div key={m.id} data-reveal className="flex flex-col bg-ivory p-8 md:p-10">
                    <span className="num font-display text-sm font-semibold text-gold-deep">{m.n}</span>
                    <h2 className="mt-6 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                      {m.name}
                    </h2>
                    <p className="kicker mt-3 text-obsidian/50">{m.sub}</p>
                    <p className="mt-5 flex-1 text-sm leading-relaxed text-obsidian/70">{m.summary}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a href={`#${m.id}`} className="kicker border border-obsidian/25 px-5 py-3 transition-colors hover:bg-obsidian hover:text-ivory">
                        Read the model
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ModelDeepDive id="authorized" tone="light" />
      <ModelDeepDive id="virtual" tone="dark" />

      {/* comparison ledger */}
      <section id="comparison" data-index="03" data-label="Comparison" className="bg-ivory-dim py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="03" label="Model Comparison" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="overflow-x-auto border-t-2 border-obsidian">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <caption className="sr-only">Comparison of Authorized Distribution and Virtual Distribution</caption>
                  <thead>
                    <tr className="border-b border-obsidian/30">
                      <th scope="col" className="kicker w-[26%] py-5 pr-6 text-obsidian/50">Dimension</th>
                      <th scope="col" className="kicker w-[37%] py-5 pr-6 text-obsidian">
                        <span className="text-gold-deep">01</span> <span className="ml-2">Authorized Distribution</span>
                      </th>
                      <th scope="col" className="kicker w-[37%] py-5 text-obsidian">
                        <span className="text-gold-deep">02</span> <span className="ml-2">Virtual Distribution</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.l} className="border-b border-obsidian/15 align-top transition-colors duration-300 hover:bg-obsidian/[0.04]">
                        <th scope="row" className="py-6 pr-6 text-sm font-medium text-obsidian/60">{r.l}</th>
                        <td className="py-6 pr-6 text-sm leading-relaxed text-obsidian/85">{r.a}</td>
                        <td className="py-6 text-sm leading-relaxed text-obsidian/85">{r.b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p data-reveal className="mt-6 border-l border-gold pl-5 text-xs leading-relaxed text-obsidian/55">
                No investment requirement, margin, return, territory or exclusivity is published or implied. All terms
                are defined only in a written commercial agreement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* application process */}
      <section data-index="04" data-label="Application Process" className="relative overflow-hidden bg-obsidian py-24 text-ivory grain md:py-36">
        <img src="images/foil.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/85 to-obsidian" />
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="04" label="Application Process" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <Lines
                lines={["From inquiry", "to decision."]}
                className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em] text-ivory"
              />
            </div>
          </div>

          <div className="offset-grid mt-14">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <ol className="grid gap-px bg-ivory/12 md:grid-cols-3 lg:grid-cols-5">
                {APPLICATION_STEPS.map((s) => (
                  <li key={s.n} data-reveal className="group bg-obsidian p-7 transition-colors duration-500 hover:bg-midnight">
                    <span className="num font-display text-2xl font-semibold text-gold">{s.n}</span>
                    <div className="mt-6 h-px w-full bg-ivory/15 transition-colors duration-500 group-hover:bg-gold" />
                    <h3 className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.02em] text-ivory">{s.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-silver/70">{s.body}</p>
                  </li>
                ))}
              </ol>
              <p data-reveal className="mt-8 border-l border-gold/60 pl-5 text-sm leading-relaxed text-silver/65">
                Submission of an inquiry does not guarantee approval. A partnership decision is taken by AMANI following
                the commercial evaluation.
              </p>
              <div data-reveal className="mt-10 flex flex-wrap gap-4">
                <Btn to="/partnerships" variant="gold">Start your inquiry</Btn>
                <Btn to="/faq" variant="outline">Read the FAQ</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================== PARTNERSHIPS ============================ */

export function Partnerships() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  const routes = [
    ["Distribution partnerships", "Authorized and Virtual models for qualified partners."],
    ["Strategic commercial relationships", "Long-horizon relationships built on shared standards."],
    ["Business development", "New channels, formats and market opportunities."],
    ["Brand collaboration", "Co-branded and portfolio-driven collaboration inquiries."],
    ["International trade", "Cross-border supply and market development conversations."],
  ];

  return (
    <div ref={scope}>
      <PageHero
        n="09"
        kicker="Partnerships"
        lines={["Great businesses are", "built through great", "partnerships."]}
        sub="One group. Multiple industries. Global opportunities — open to partners who value quality, transparency and a long view."
        image="images/about.jpg"
        alt="Daylit corporate atrium with ivory limestone walls"
      >
        <Btn to="#inquiry" variant="gold">Start a Partnership</Btn>
        <Btn to="/distribution" variant="outline">See distribution models</Btn>
      </PageHero>

      <section data-index="01" data-label="Partnership Routes" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="01" label="Ways to Work With AMANI" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="border-t-2 border-obsidian">
                {routes.map(([t, d], i) => (
                  <div key={t} data-reveal className="group grid gap-3 border-b border-obsidian/15 py-7 md:grid-cols-[4rem_1.1fr_1.4fr] md:gap-10">
                    <span className="num font-display text-sm font-semibold text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-display text-lg font-semibold uppercase tracking-[-0.02em] transition-colors group-hover:text-gold-deep md:text-xl">
                      {t}
                    </h3>
                    <p className="text-sm leading-relaxed text-obsidian/70">{d}</p>
                  </div>
                ))}
              </div>
              <p data-reveal className="mt-6 text-xs leading-relaxed text-obsidian/55">
                Partnership types are routing categories only — they do not constitute offers, and the specific
                structure of any arrangement is defined during the commercial evaluation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="inquiry" data-index="02" data-label="Inquiry Form" className="bg-ivory-dim py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="02" label="Partnership Inquiry" tone="dark" />
          <div className="offset-grid gap-y-10">
            <div className="col-span-12 lg:col-span-3 lg:col-start-4">
              <Kicker n="Form" tone="dark">Tell us about your business</Kicker>
              <p data-reveal className="mt-6 text-sm leading-relaxed text-obsidian/70">
                Complete every field you can — clearer submissions are easier to evaluate. Required fields are marked.
              </p>
              <div data-reveal className="mt-8 border-t border-obsidian/20 pt-6">
                <p className="kicker text-obsidian/45">Prefer direct contact?</p>
                <a href="tel:+923452386877" className="mt-3 block font-display text-lg transition-colors hover:text-gold-deep">
                  +92 345 2386877
                </a>
                <a href="mailto:info@amanigroup.net" className="mt-1 block text-sm text-obsidian/70 transition-colors hover:text-gold-deep">
                  info@amanigroup.net
                </a>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 lg:col-start-7">
              <div data-reveal className="border border-obsidian/15 bg-ivory p-6 md:p-10">
                <PartnershipForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-index="03" data-label="What Happens Next" className="bg-obsidian py-24 text-ivory md:py-32 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="03" label="What Happens Next" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-px bg-ivory/12 md:grid-cols-4">
                {APPLICATION_STEPS.slice(0, 4).map((s) => (
                  <div key={s.n} data-reveal className="bg-obsidian p-7">
                    <span className="num font-display text-sm font-semibold text-gold">{s.n}</span>
                    <h3 className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.02em]">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver/70">{s.body}</p>
                  </div>
                ))}
              </div>
              <div data-reveal className="mt-10 flex flex-wrap gap-4">
                <Btn to="/contact" variant="outline">Contact Our Team</Btn>
                <Btn to="/faq" variant="ghost">Read common questions</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 text-obsidian">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="flex flex-wrap gap-3">
                {PARTNERSHIP_TYPES.map((p) => (
                  <span key={p} className="kicker border border-obsidian/20 px-4 py-2 text-obsidian/60">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


