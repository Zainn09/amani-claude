import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Btn, Kicker, Lines, Marquee, Plate, Reveal, SectionIndex } from "../components/ui";
import { GlobeScene, HeroScene } from "../three/Scenes";
import { gsap, reduced, useReveal } from "../lib/motion";
import { DIVISIONS, FUTURE, MODEL_PILLARS, REGIONS, ROADMAP, SUPPORTING, VALUES, DISTRIBUTION_MODELS } from "../lib/site";

const heroDelay = () => (typeof window !== "undefined" && sessionStorage.getItem("amani_intro") === "1" ? 0.25 : 1.75);

/* --------------------------- ecosystem diagram --------------------------- */

function Ecosystem() {
  const [active, setActive] = useState(MODEL_PILLARS[0].id);
  const pillar = MODEL_PILLARS.find((p) => p.id === active)!;
  const nodes = [
    { id: "brands", x: 50, y: 13 },
    { id: "distribution", x: 24, y: 75 },
    { id: "trade", x: 76, y: 75 },
  ];

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r="31" fill="none" stroke="#C5A46D" strokeOpacity="0.22" strokeWidth="0.3" strokeDasharray="1.4 2.2" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="#F6F3EC" strokeOpacity="0.08" strokeWidth="0.25" />
          {nodes.map((n) => (
            <line
              key={n.id}
              x1="50"
              y1="50"
              x2={n.x}
              y2={n.y}
              stroke={active === n.id ? "#C5A46D" : "#F6F3EC"}
              strokeOpacity={active === n.id ? 0.95 : 0.22}
              strokeWidth={active === n.id ? 0.6 : 0.3}
              className="transition-all duration-500"
            />
          ))}
        </svg>

        <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold/50 bg-obsidian text-center">
          <span className="font-display text-sm font-bold tracking-[0.2em] text-ivory">AMANI</span>
          <span className="kicker mt-1 text-[0.45rem] text-gold">Ecosystem</span>
        </div>

        {nodes.map((n) => (
          <button
            key={n.id}
            onClick={() => setActive(n.id)}
            aria-pressed={active === n.id}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 border px-5 py-3 text-center transition-all duration-500 ${
              active === n.id
                ? "border-gold bg-gold text-obsidian"
                : "border-ivory/25 bg-obsidian text-ivory/75 hover:border-gold hover:text-ivory"
            }`}
          >
            <span className="kicker whitespace-nowrap">{MODEL_PILLARS.find((p) => p.id === n.id)!.title}</span>
          </button>
        ))}
      </div>

      <div className="border-l border-ivory/15 pl-0 lg:pl-10">
        <span className="num font-display text-6xl font-semibold text-gold/25">{pillar.n}</span>
        <h3 className="mt-3 font-display text-3xl font-semibold uppercase tracking-[-0.02em] md:text-4xl">{pillar.title}</h3>
        <p className="mt-5 max-w-md leading-relaxed text-silver/75">{pillar.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {MODEL_PILLARS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`kicker border px-4 py-2 transition-colors duration-300 ${
                active === p.id ? "border-gold text-gold" : "border-ivory/20 text-ivory/55 hover:border-ivory/50"
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- distribution ledger ------------------------ */

function Ledger() {
  const rows = [
    { label: "Model", a: "Independent business partnership", b: "Company-operated distribution" },
    { label: "Who operates the market operation", a: "The authorized partner", b: "AMANI GROUP" },
    { label: "Partner contributes", a: "Distribution capability, local service, market coverage", b: "Market access, customer engagement, commercial collaboration" },
    { label: "Best suited to", a: "Established distributors building their own business", b: "Businesses with market strength seeking a lighter operation" },
    { label: "Terms", a: "Defined in the commercial evaluation", b: "Defined in the commercial evaluation" },
  ];
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-obsidian/25">
            <th className="kicker w-[24%] py-4 pr-6 text-obsidian/45">Comparison</th>
            <th className="kicker w-[38%] py-4 pr-6">
              <span className="text-gold">01</span> <span className="ml-2 text-obsidian">Authorized Distribution</span>
            </th>
            <th className="kicker w-[38%] py-4">
              <span className="text-gold">02</span> <span className="ml-2 text-obsidian">Virtual Distribution</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-obsidian/12 align-top transition-colors duration-300 hover:bg-obsidian/[0.03]">
              <td className="py-5 pr-6 text-sm text-obsidian/55">{r.label}</td>
              <td className="py-5 pr-6 text-sm text-obsidian/85">{r.a}</td>
              <td className="py-5 text-sm text-obsidian/85">{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ================================== HOME ================================= */

export default function Home() {
  const scope = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [region, setRegion] = useState("pk");
  const delay = useRef(heroDelay()).current;

  useReveal(scope, []);

  useEffect(() => {
    const el = scope.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-hero-fade]"),
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.05, ease: "power3.out", stagger: 0.12, delay: delay + 0.5, clearProps: "all" },
      );
    }, el);
    return () => ctx.revert();
  }, [delay]);

  /* pinned horizontal gallery — desktop only */
  const hWrap = useRef<HTMLDivElement>(null);
  const hTrack = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = hWrap.current;
    const track = hTrack.current;
    if (!el || !track || reduced() || window.innerWidth < 1024) return;
    const ctx = gsap.context(() => {
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);
      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7, invalidateOnRefresh: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={scope}>
      {/* ------------------------------ 01 HERO ------------------------------ */}
      <section
        data-index="01"
        data-label="Introduction"
        className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-obsidian grain"
      >
        <img src="images/hero.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/55 to-obsidian" />
        <HeroScene className="absolute inset-0 h-full w-full" />

        <div className="relative mx-auto w-full max-w-[1500px] px-6 pb-16 pt-32 md:px-10 md:pb-20 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <div data-hero-fade className="kicker mb-7 flex items-center gap-4 text-silver/70">
                <span className="num text-gold">01</span>
                <span className="h-px w-10 bg-gold/60" />
                <span>AMANI GROUP OF INDUSTRIES — Lahore, Pakistan</span>
              </div>

              <Lines
                as="h1"
                manual
                delay={delay}
                lines={["ONE GROUP.", "A WORLD OF", "POSSIBILITIES."]}
                className="font-display text-[clamp(2.5rem,8.4vw,7.2rem)] font-semibold uppercase leading-[0.92] tracking-[-0.04em] text-ivory"
              />

              <div className="mt-8 grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end">
                <p data-hero-fade className="max-w-xl text-base leading-relaxed text-silver/80 md:text-lg">
                  Building businesses, strengthening partnerships, and creating opportunities across industries and markets.
                </p>
                <div data-hero-fade className="flex flex-wrap gap-4 md:justify-end">
                  <Btn to="/businesses/beverages" variant="gold">Explore Our Businesses</Btn>
                  <Btn to="/partnerships" variant="outline">Become a Partner</Btn>
                </div>
              </div>

              <div data-hero-fade className="mt-14 flex items-center gap-5 border-t border-ivory/10 pt-6">
                <span className="kicker text-silver/50">Scroll to explore the ecosystem</span>
                <span className="relative h-10 w-px overflow-hidden bg-ivory/20">
                  <span className="absolute inset-x-0 top-0 h-4 animate-[drop_2.2s_ease-in-out_infinite] bg-gold" />
                </span>
                <style>{`@keyframes drop{0%{transform:translateY(-100%)}60%,100%{transform:translateY(260%)}}`}</style>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={SUPPORTING} className="border-ivory/10 bg-ink" />

      {/* --------------------------- 02 BRAND INTRO -------------------------- */}
      <section data-index="02" data-label="Who We Are" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid gap-y-12">
            <div className="col-span-12 lg:col-span-6 lg:col-start-4">
              <Kicker n="02" tone="dark">
                Who We Are
              </Kicker>
              <Lines
                lines={["We build more than", "businesses. We build", "possibilities."]}
                className="mt-7 font-display text-[clamp(2rem,4.6vw,4.2rem)] font-semibold uppercase leading-[0.98] tracking-[-0.035em]"
                lineClassName="[text-transform:capitalize]"
              />
            </div>
            <div className="col-span-12 lg:col-span-3 lg:col-start-10">
              <Reveal className="space-y-5 text-[0.98rem] leading-relaxed text-obsidian/75">
                <p>
                  AMANI GROUP is a diversified business group focused on developing consumer brands, building trusted
                  commercial relationships, and creating sustainable opportunities across industries.
                </p>
                <p>
                  Through a growing ecosystem of businesses, strategic partnerships, and an ambitious international
                  outlook, we are building a platform for long-term growth.
                </p>
                <div className="h-px w-full rule-gold" />
                <Link to="/about" className="kicker inline-flex items-center gap-3 text-obsidian transition-colors hover:text-gold-deep">
                  Read our story
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </Reveal>
            </div>
          </div>

          <div className="offset-grid mt-16">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <Plate
                src="images/about.jpg"
                alt="Daylit corporate atrium with ivory limestone walls and a dark staircase"
                className="h-[42vh] md:h-[62vh]"
                parallax={0.1}
                caption="Architectural precision — the way AMANI approaches every structure it builds"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------ 3 BUSINESS ECOSYSTEM ----------------------- */}
      <section data-index="03" data-label="Our Businesses" className="bg-obsidian py-24 md:py-32 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="03" label="Business Ecosystem" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-7 lg:col-start-4">
              <Lines
                lines={["Two core industries.", "One shared vision."]}
                className="font-display text-[clamp(2rem,5vw,4.4rem)] font-semibold uppercase leading-[1] tracking-[-0.035em] text-ivory"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 space-y-px">
          {DIVISIONS.map((d, i) => (
            <Link
              key={d.id}
              to={d.to}
              className={`group grid items-stretch border-t border-ivory/10 lg:grid-cols-2 ${i % 2 ? "lg:[direction:rtl]" : ""}`}
            >
              <div className="relative h-[46vh] overflow-hidden lg:h-[70vh] lg:[direction:ltr]">
                <img
                  src={d.image}
                  alt={d.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                <span
                  className="num absolute left-6 top-6 font-display text-[clamp(3rem,7vw,6rem)] font-bold leading-none text-transparent"
                  style={{ WebkitTextStroke: "1px rgba(197,164,109,0.55)" }}
                >
                  {d.index}
                </span>
              </div>
              <div className="flex flex-col justify-center gap-6 bg-obsidian px-6 py-14 md:px-12 lg:[direction:ltr]">
                <span className="kicker text-gold">{d.name}</span>
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.8rem)] font-semibold uppercase leading-[1.05] tracking-[-0.03em] text-ivory">
                  {d.line}
                </h3>
                <p className="max-w-lg leading-relaxed text-silver/70">{d.copy}</p>
                <span className="mt-2 inline-flex items-center gap-3 kicker text-ivory transition-colors group-hover:text-gold">
                  {d.id === "beverages" ? "Explore Beverages" : "Explore Frozen Foods"}
                  <span className="h-px w-10 bg-gold transition-all duration-500 group-hover:w-16" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* -------------------------- 4 BUSINESS MODEL ------------------------- */}
      <section data-index="04" data-label="Business Model" className="relative overflow-hidden bg-midnight py-24 md:py-36">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(#F6F3EC 1px,transparent 1px),linear-gradient(90deg,#F6F3EC 1px,transparent 1px)", backgroundSize: "64px 64px" }} />
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="04" label="Our Business Model" />
          <div className="offset-grid mb-16">
            <div className="col-span-12 lg:col-span-7 lg:col-start-4">
              <Lines
                lines={["Connecting brands", "with opportunity."]}
                className="font-display text-[clamp(2rem,5vw,4.4rem)] font-semibold uppercase leading-[1] tracking-[-0.035em] text-ivory"
              />
            </div>
          </div>
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <Ecosystem />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------ 5 DISTRIBUTION OPPS ------------------------ */}
      <section data-index="05" data-label="Distribution" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="05" label="Distribution Opportunities" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <Lines
                lines={["Your next business", "opportunity starts here."]}
                className="font-display text-[clamp(2rem,4.8vw,4rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em]"
              />
              <p data-reveal className="mt-6 max-w-2xl leading-relaxed text-obsidian/70">
                Two structured pathways into the AMANI ecosystem — one where you build your own distribution business,
                one where AMANI operates the distribution function with you. Neither is a template: every arrangement is
                evaluated on its own merits.
              </p>
            </div>
          </div>

          <div className="offset-grid mt-14">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <Ledger />
            </div>
          </div>

          <div className="offset-grid mt-12">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-8 border-t border-obsidian/20 pt-10 md:grid-cols-2">
                {DISTRIBUTION_MODELS.map((m) => (
                  <Reveal key={m.id} className="flex flex-col gap-4">
                    <span className="kicker text-gold-deep">{m.n} — {m.sub}</span>
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.02em]">{m.name}</h3>
                    <p className="text-sm leading-relaxed text-obsidian/70">{m.summary}</p>
                    <ul className="space-y-2">
                      {m.benefits.slice(0, 3).map((b) => (
                        <li key={b} className="flex gap-3 text-sm text-obsidian/75">
                          <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <Btn to={`/distribution#${m.id}`} variant="outlineDark" className="mt-2 self-start">
                      Inquiry CTA
                    </Btn>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------- 6 FUTURE HORIZONS ------------------------ */}
      <section data-index="06" data-label="Future Horizons" ref={hWrap} className="relative overflow-hidden bg-ink py-24 md:py-28">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="06" label="Future Business Horizons" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-7 lg:col-start-4">
              <Lines
                lines={["The future is bigger", "than today."]}
                className="font-display text-[clamp(2rem,5vw,4.4rem)] font-semibold uppercase leading-[1] tracking-[-0.035em] text-ivory"
              />
            </div>
          </div>
        </div>

        <div className="x-scroll mt-14 snap-x snap-mandatory lg:overflow-visible">
          <div ref={hTrack} className="flex gap-6 px-6 md:px-10 lg:pl-28">
            {FUTURE.map((f) => (
              <article
                key={f.id}
                className="group relative w-[80vw] shrink-0 snap-start border border-ivory/12 bg-obsidian p-7 transition-colors duration-500 hover:border-gold/60 sm:w-[46vw] lg:w-[30vw]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="num font-display text-sm font-semibold text-gold">{f.n}</span>
                  <span className="kicker text-silver/40">Exploration</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold uppercase leading-tight tracking-[-0.02em] text-ivory">
                  {f.name.replace("AMANI ", "")}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-silver/65">{f.intro}</p>
                <div className="mt-8 h-px w-full bg-ivory/12" />
                <p className="mt-4 kicker text-silver/45">Potential direction</p>
                <p className="mt-2 text-sm text-silver/70">{f.direction}</p>
                <span className="absolute bottom-7 right-7 h-3 w-3 rotate-45 border border-gold/70 transition-transform duration-500 group-hover:rotate-[135deg] group-hover:bg-gold" />
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <p data-reveal className="max-w-3xl border-l border-gold/50 pl-5 text-xs leading-relaxed text-silver/55">
            Future horizons are areas the group is exploring. Their inclusion here does not establish current commercial
            availability, products, services or market operations.
          </p>
          <div className="mt-8">
            <Btn to="/future-horizons" variant="outline">Explore Future Horizons</Btn>
          </div>
        </div>
      </section>

      {/* -------------------------- 7 GLOBAL EXPANSION ---------------------- */}
      <section data-index="07" data-label="Global Vision" className="bg-obsidian py-24 md:py-32 grain">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="07" label="Global Expansion" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-6 lg:col-start-4">
              <Lines
                lines={["From local foundations", "to global horizons."]}
                className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-semibold uppercase leading-[1.04] tracking-[-0.035em] text-ivory"
              />
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <GlobeScene
              className="h-[340px] w-full sm:h-[440px] lg:h-[560px]"
              regions={REGIONS}
              selected={region}
              onSelect={setRegion}
            />
            <ol className="border-t border-ivory/12">
              {ROADMAP.map((r, i) => {
                const regionId = REGIONS.find((x) => x.name === r.regions[0] || (r.year === "2028" && x.id === "gcc") || (r.year === "2029" && x.id === "sea") || (r.year === "2030" && x.id === "uk"))?.id || "pk";
                const active = stage === i;
                return (
                  <li key={r.year} className="border-b border-ivory/12">
                    <button
                      onClick={() => {
                        setStage(i);
                        setRegion(regionId);
                      }}
                      aria-expanded={active}
                      className="group flex w-full items-start gap-6 py-5 text-left"
                    >
                      <span className={`num font-display text-lg font-semibold transition-colors ${active ? "text-gold" : "text-silver/45"}`}>
                        {r.year}
                      </span>
                      <span className="flex-1">
                        <span className={`block font-display text-base font-medium uppercase tracking-[-0.01em] transition-colors md:text-lg ${active ? "text-ivory" : "text-silver/70 group-hover:text-ivory"}`}>
                          {r.title}
                        </span>
                        <span className="mt-1 block text-xs text-silver/50">{r.regions.join(" · ")}</span>
                        <span
                          className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                          style={{ gridTemplateRows: active ? "1fr" : "0fr" }}
                        >
                          <span className="overflow-hidden">
                            <span className="block pt-3 text-sm leading-relaxed text-silver/70">{r.narrative}</span>
                          </span>
                        </span>
                      </span>
                      <span className={`mt-2 h-2 w-2 rotate-45 border transition-colors ${active ? "border-gold bg-gold" : "border-silver/40"}`} />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <p data-reveal className="mt-8 max-w-3xl border-l border-gold/50 pl-5 text-xs leading-relaxed text-silver/55">
            All dates and markets shown are strategic targets published by the group, not confirmed operational
            presence. <Link to="/global-presence" className="text-gold underline-offset-4 hover:underline">See the full Global Vision →</Link>
          </p>
        </div>
      </section>

      {/* ------------------------------ 8 VALUES ---------------------------- */}
      <section data-index="08" data-label="Our Values" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="08" label="Corporate Values" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <Lines
                lines={["Driven by vision.", "Defined by quality."]}
                className="font-display text-[clamp(2rem,4.8vw,4rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em]"
              />
            </div>
          </div>

          <div className="offset-grid mt-14">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="border-t border-obsidian/20">
                {VALUES.map((v) => (
                  <div key={v.n} className="group border-b border-obsidian/15">
                    <div className="flex items-center gap-6 py-6 transition-colors duration-500 group-hover:bg-obsidian md:gap-10 md:px-4">
                      <span className="num font-display text-sm font-semibold text-gold-deep transition-colors group-hover:text-gold">
                        {v.n}
                      </span>
                      <h3 className="flex-1 font-display text-[clamp(1.4rem,3.4vw,2.6rem)] font-semibold uppercase leading-none tracking-[-0.03em] transition-colors duration-500 group-hover:text-ivory">
                        {v.name}
                      </h3>
                      <p className="hidden max-w-md text-sm leading-relaxed text-obsidian/65 transition-colors duration-500 group-hover:text-silver/75 md:block">
                        {v.body}
                      </p>
                      <span className="h-3 w-3 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[135deg] group-hover:bg-gold" />
                    </div>
                    <p className="px-1 pb-6 text-sm leading-relaxed text-obsidian/65 md:hidden">{v.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ 9 FINAL CTA ------------------------- */}
      <section data-index="09" data-label="Partner With Us" className="relative overflow-hidden bg-ink py-24 md:py-36 grain">
        <img src="images/foil.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/75 to-ink" />
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <Kicker n="09">Let's talk</Kicker>
              <Lines
                lines={["Let's build something", "meaningful."]}
                className="mt-7 font-display text-[clamp(2.2rem,6vw,5.4rem)] font-semibold uppercase leading-[0.98] tracking-[-0.04em] text-ivory"
              />
              <p data-reveal className="mt-7 max-w-2xl text-lg leading-relaxed text-silver/75">
                Whether you are looking for a distribution opportunity, a commercial partnership, or a strategic business
                connection, AMANI GROUP welcomes conversations that create value.
              </p>
              <div data-reveal className="mt-10 flex flex-wrap gap-4">
                <Btn to="/partnerships" variant="gold">Start a Partnership</Btn>
                <Btn to="/contact" variant="outline">Contact Our Team</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
