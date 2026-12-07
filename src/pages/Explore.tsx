import { useEffect, useRef, useState } from "react";
import { Btn, Kicker, Lines, PageHero, Reveal, SectionIndex } from "../components/ui";
import { GlobeScene } from "../three/Scenes";
import { useReveal } from "../lib/motion";
import { FUTURE, REGIONS, ROADMAP } from "../lib/site";

/* --------------------------- per-category artwork ------------------------ */

function Art({ id }: { id: string }) {
  if (id === "fragrances" || id === "textiles") {
    const src = id === "fragrances" ? "images/fragrance.jpg" : "images/textile.jpg";
    const alt =
      id === "fragrances"
        ? "Faceted unbranded glass forms with gold caps on a black reflective surface"
        : "Heavy ivory linen fabric rippling in soft studio light";
    return (
      <div className="relative h-full min-h-[46vh] w-full overflow-hidden">
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
      </div>
    );
  }

  const common = "h-full w-full";

  if (id === "retail")
    return (
      <div className="relative flex min-h-[46vh] w-full items-center justify-center overflow-hidden bg-midnight p-8">
        <svg viewBox="0 0 400 300" className={common} aria-hidden preserveAspectRatio="xMidYMid meet">
          <g stroke="#D9DCE2" strokeOpacity="0.35" fill="none" strokeWidth="1">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={i} x1={200 + i * 26} y1="300" x2={200 + i * 70 - 130} y2="150" />
            ))}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={`l${i}`} x1={200 - i * 26} y1="300" x2={200 - i * 70 + 130} y2="150" />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={`h${i}`} x1={40 - i * 8} y1={300 - i * 37} x2={360 + i * 8} y2={300 - i * 37} strokeOpacity={0.18 + i * 0.06} />
            ))}
            <rect x="150" y="60" width="100" height="90" stroke="#C5A46D" strokeOpacity="0.8" strokeWidth="1.6" />
            <line x1="200" y1="60" x2="200" y2="150" stroke="#C5A46D" strokeOpacity="0.5" />
          </g>
        </svg>
        <span className="kicker absolute bottom-6 left-6 text-silver/50">Spatial study — retail environment</span>
      </div>
    );

  if (id === "properties")
    return (
      <div className="relative flex min-h-[46vh] w-full items-end justify-center overflow-hidden bg-ink p-8">
        <svg viewBox="0 0 400 300" className={common} aria-hidden preserveAspectRatio="xMidYMax meet">
          <g fill="none" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.4">
            <rect x="40" y="150" width="70" height="140" />
            <rect x="130" y="90" width="80" height="200" />
            <rect x="230" y="130" width="60" height="160" />
            <rect x="305" y="190" width="55" height="100" />
          </g>
          <g stroke="#D9DCE2" strokeOpacity="0.25" strokeWidth="1">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1="40" y1={170 + i * 22} x2="360" y2={170 + i * 22} />
            ))}
          </g>
          <line x1="20" y1="290" x2="380" y2="290" stroke="#F6F3EC" strokeOpacity="0.6" strokeWidth="1.6" />
        </svg>
        <span className="kicker absolute bottom-6 left-6 text-silver/50">Massing study — development</span>
      </div>
    );

  if (id === "healthcare")
    return (
      <div className="relative flex min-h-[46vh] w-full items-center justify-center overflow-hidden bg-ivory p-8">
        <svg viewBox="0 0 400 300" className={common} aria-hidden preserveAspectRatio="xMidYMid meet">
          <g stroke="#254D91" strokeOpacity="0.55" fill="none" strokeWidth="1">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <line key={i} x1={40 + i * 40} y1="30" x2={40 + i * 40} y2="270" />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={`h${i}`} x1="40" y1={30 + i * 48} x2="360" y2={30 + i * 48} />
            ))}
          </g>
          <g stroke="#254D91" strokeWidth="4" fill="none">
            <path d="M200 95 v110 M145 150 h110" />
          </g>
          <circle cx="200" cy="150" r="70" stroke="#C5A46D" strokeWidth="1.4" fill="none" />
        </svg>
        <span className="kicker absolute bottom-6 left-6 text-obsidian/45">Standards study — care</span>
      </div>
    );

  // beauty
  return (
    <div className="relative flex min-h-[46vh] w-full items-center justify-center overflow-hidden bg-obsidian">
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 45%, rgba(197,164,109,0.35), rgba(16,17,20,0) 62%)" }} />
      <svg viewBox="0 0 400 300" className="relative h-full w-full" aria-hidden>
        <g fill="none" stroke="#F6F3EC" strokeOpacity="0.35">
          <ellipse cx="200" cy="150" rx="120" ry="60" />
          <ellipse cx="200" cy="150" rx="90" ry="90" strokeOpacity="0.2" />
          <ellipse cx="200" cy="150" rx="140" ry="30" stroke="#C5A46D" strokeOpacity="0.7" />
        </g>
        <circle cx="200" cy="150" r="34" fill="none" stroke="#C5A46D" strokeWidth="1.4" />
      </svg>
      <span className="kicker absolute bottom-6 left-6 text-silver/50">Material study — finish</span>
    </div>
  );
}

/* =========================== FUTURE HORIZONS =========================== */

export function FutureHorizons() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  const tones = ["bg-obsidian text-ivory", "bg-midnight text-ivory", "bg-ink text-ivory", "bg-ivory text-obsidian", "bg-obsidian text-ivory", "bg-midnight text-ivory"];

  return (
    <div ref={scope}>
      <PageHero
        n="06"
        kicker="Future Business Horizons"
        lines={["Exploring new", "industries. Creating", "new possibilities."]}
        sub="Six categories the group is evaluating for future development — each with its own identity, each with its own reasoning."
        image="images/fragrance.jpg"
        alt="Faceted glass forms with gold caps on a black reflective surface"
      >
        <Btn to="/partnerships" variant="gold">Discuss an Opportunity</Btn>
        <Btn to="#horizons" variant="outline">See the categories</Btn>
      </PageHero>

      <section data-index="01" data-label="Disclaimer" className="border-y border-gold/40 bg-ink py-10">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <p className="text-sm leading-relaxed text-silver/75">
                <span className="kicker mr-3 text-gold">Important</span>
                The categories on this page are future exploration areas. Their inclusion does not establish current
                commercial availability, products, services, partnerships or market operations. Any future activity
                would be announced by AMANI GROUP when confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div id="horizons">
        {FUTURE.map((f, i) => {
          const light = tones[i] === "bg-ivory text-obsidian";
          return (
            <section
              key={f.id}
              data-index={f.n}
              data-label={f.name.replace("AMANI ", "")}
              className={`${tones[i]} ${i % 2 ? "" : ""} relative overflow-hidden`}
            >
              <div className={`grid lg:grid-cols-2 ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
                <div className="lg:[direction:ltr]">
                  <Art id={f.id} />
                </div>
                <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:[direction:ltr]">
                  <div className="flex items-baseline gap-5">
                    <span className={`num font-display text-sm font-semibold ${light ? "text-gold-deep" : "text-gold"}`}>{f.n}</span>
                    <span className={`kicker ${light ? "text-obsidian/45" : "text-silver/50"}`}>Future horizon</span>
                    <span className={`h-px w-16 ${light ? "bg-obsidian/25" : "bg-ivory/20"}`} />
                  </div>

                  <h2 className="mt-7 font-display text-[clamp(1.9rem,4vw,3.4rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em]">
                    {f.name}
                  </h2>

                  <p className={`mt-6 max-w-xl text-lg leading-relaxed ${light ? "text-obsidian/75" : "text-silver/80"}`}>{f.intro}</p>

                  <dl className="mt-10 space-y-6">
                    {[
                      ["Strategic vision", f.vision],
                      ["Potential business direction", f.direction],
                      ["Future opportunity", f.opportunity],
                    ].map(([t, b]) => (
                      <div key={t} className={`border-t pt-5 ${light ? "border-obsidian/15" : "border-ivory/15"}`}>
                        <dt className={`kicker ${light ? "text-gold-deep" : "text-gold"}`}>{t}</dt>
                        <dd className={`mt-3 max-w-xl text-sm leading-relaxed ${light ? "text-obsidian/70" : "text-silver/70"}`}>{b}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-10">
                    <Btn to="/partnerships" variant={light ? "outlineDark" : "outline"}>
                      Register your interest
                    </Btn>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section data-index="07" data-label="Next" className="bg-ivory py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <Lines
                lines={["Today's foundations,", "tomorrow's industries."]}
                className="font-display text-[clamp(1.8rem,4.2vw,3.4rem)] font-semibold uppercase leading-[1.04] tracking-[-0.035em]"
              />
              <div data-reveal className="mt-9 flex flex-wrap gap-4">
                <Btn to="/global-presence" variant="gold">See the global roadmap</Btn>
                <Btn to="/about" variant="outlineDark">About AMANI</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================= GLOBAL VISION ============================ */

export function GlobalVision() {
  const scope = useRef<HTMLDivElement>(null);
  const [region, setRegion] = useState("pk");
  const [stage, setStage] = useState(0);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  useReveal(scope, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.stage);
            setStage(i);
            const id = regionForStage(i);
            setRegion(id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" },
    );
    stageRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const regionForStage = (i: number) => {
    const y = ROADMAP[i].year;
    if (y === "2028") return "gcc";
    if (y === "2029") return "sea";
    if (y === "2030") return "uk";
    return "pk";
  };

  const activeRegion = REGIONS.find((r) => r.id === region)!;

  return (
    <div ref={scope}>
      <PageHero
        n="07"
        kicker="Global Vision"
        lines={["From strong foundations", "to global horizons."]}
        sub="A five-stage strategic roadmap from domestic consolidation to international diversification — published as targets, not as confirmed operations."
        image="images/distribution.jpg"
        alt="Distribution warehouse interior with tall racking"
      >
        <Btn to="/partnerships" variant="gold">Discuss a Market</Btn>
        <Btn to="#roadmap" variant="outline">View the roadmap</Btn>
      </PageHero>

      {/* sticky globe + region rail */}
      <section data-index="01" data-label="World Map" className="bg-obsidian py-24 text-ivory grain md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="01" label="Interactive World Map" />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <GlobeScene className="h-[340px] w-full sm:h-[460px] lg:h-[600px]" regions={REGIONS} selected={region} onSelect={setRegion} />
            <div>
              <p className="kicker text-silver/55">Select a region</p>
              <ul className="mt-6 border-t border-ivory/12">
                {REGIONS.map((r) => {
                  const active = r.id === region;
                  return (
                    <li key={r.id} className="border-b border-ivory/12">
                      <button
                        onClick={() => setRegion(r.id)}
                        aria-pressed={active}
                        className="group flex w-full items-center gap-6 py-5 text-left"
                      >
                        <span className={`h-2.5 w-2.5 rotate-45 border transition-colors ${active ? "border-gold bg-gold" : "border-silver/40 group-hover:border-gold"}`} />
                        <span className={`flex-1 font-display text-lg font-medium uppercase tracking-[-0.02em] transition-colors ${active ? "text-gold" : "text-ivory/80 group-hover:text-ivory"}`}>
                          {r.name}
                        </span>
                        <span className="kicker text-silver/40">{active ? "Selected" : "View"}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 border-l border-gold/60 pl-6">
                <p className="kicker text-gold">{activeRegion.name}</p>
                <p className="mt-3 text-sm leading-relaxed text-silver/75">{activeRegion.note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* scroll-controlled timeline */}
      <section id="roadmap" data-index="02" data-label="Expansion Timeline" className="bg-ivory py-24 text-obsidian md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="02" label="Expansion Timeline 2026 — 2030" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="relative border-l-2 border-obsidian/15 pl-8 md:pl-14">
                {ROADMAP.map((r, i) => {
                  const active = stage === i;
                  return (
                    <div
                      key={r.year}
                      data-stage={i}
                      ref={(el) => {
                        stageRefs.current[i] = el;
                      }}
                      className="relative pb-14 last:pb-0"
                    >
                      <span
                        className={`absolute -left-[calc(2rem+7px)] top-2 h-3.5 w-3.5 rotate-45 border-2 transition-all duration-500 md:-left-[calc(3.5rem+7px)] ${
                          active ? "border-gold bg-gold scale-125" : "border-obsidian/30 bg-ivory"
                        }`}
                      />
                      <div className="flex flex-wrap items-baseline gap-5">
                        <span className={`num font-display text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-none tracking-[-0.04em] transition-colors duration-500 ${active ? "text-gold-deep" : "text-obsidian/25"}`}>
                          {r.year}
                        </span>
                        <span className={`kicker ${active ? "text-obsidian" : "text-obsidian/45"}`}>Strategic target</span>
                      </div>
                      <h3 className="mt-4 font-display text-[clamp(1.3rem,2.6vw,2.2rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                        {r.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm font-medium tracking-[0.06em] text-gold-deep">{r.regions.join(" · ")}</p>
                      <p className="mt-4 max-w-2xl leading-relaxed text-obsidian/70">{r.narrative}</p>
                      <button
                        onClick={() => setRegion(regionForStage(i))}
                        className="kicker mt-5 inline-flex items-center gap-3 border border-obsidian/25 px-5 py-2.5 transition-colors hover:bg-obsidian hover:text-ivory"
                      >
                        Locate on map
                      </button>
                    </div>
                  );
                })}
              </div>

              <Reveal className="mt-12 border-l border-gold pl-6">
                <p className="text-sm leading-relaxed text-obsidian/65">
                  All years, regions and objectives shown above are strategic targets published by AMANI GROUP. They do
                  not represent confirmed market operations, and market entry is subject to evaluation and partnership
                  readiness.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section data-index="03" data-label="Trade Inquiries" className="relative overflow-hidden bg-ink py-24 text-ivory md:py-32 grain">
        <img src="images/foil.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 to-ink" />
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <Kicker n="03">International trade</Kicker>
              <Lines
                lines={["Markets open", "through conversation."]}
                className="mt-7 font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em] text-ivory"
              />
              <div data-reveal className="mt-9 flex flex-wrap gap-4">
                <Btn to="/partnerships" variant="gold">International Trade Inquiry</Btn>
                <Btn to="/contact" variant="outline">Contact Our Team</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
