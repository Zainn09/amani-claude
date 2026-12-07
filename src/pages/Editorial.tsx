import { useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Btn, Kicker, Lines, PageHero, Reveal, SectionIndex } from "../components/ui";
import { useReveal } from "../lib/motion";
import { INSIGHTS, LEGAL, type Insight } from "../lib/site";
import { NotFound } from "./Support";

const COVER: Record<string, string> = {
  "one-vision-multiple-industries": "images/hero.jpg",
  "authorized-vs-virtual-distribution": "images/distribution.jpg",
  "expansion-roadmap-2026-2030": "images/about.jpg",
  "building-brands-creating-possibilities": "images/foil.jpg",
};

function Cover({ slug, alt, className = "" }: { slug: string; alt: string; className?: string }) {
  return (
    <img
      src={COVER[slug] || "images/hero.jpg"}
      alt={alt}
      loading="lazy"
      className={`h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
    />
  );
}

/* ================================ INSIGHTS ============================= */

export function Insights() {
  const scope = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  useReveal(scope, []);

  const cats = useMemo(() => ["All", ...Array.from(new Set(INSIGHTS.map((i) => i.category)))], []);
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return INSIGHTS.filter(
      (a) =>
        (cat === "All" || a.category === cat) &&
        (!term || (a.title + a.excerpt + a.category).toLowerCase().includes(term)),
    );
  }, [q, cat]);

  const featured = INSIGHTS.find((i) => i.featured) || INSIGHTS[0];

  return (
    <div ref={scope}>
      <PageHero
        n="13"
        kicker="News & Insights"
        lines={["Corporate notes", "& market thinking."]}
        sub="Announcements, distribution guidance, strategic developments and industry perspective — published by AMANI as they are confirmed."
        image="images/foil.jpg"
        alt="Obsidian paper stock with champagne gold foil hairlines"
      >
        <Btn to="/contact" variant="gold">Media inquiry</Btn>
      </PageHero>

      {/* featured */}
      <section data-index="01" data-label="Featured" className="bg-ivory py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="01" label="Featured Note" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <Link to={`/insights/${featured.slug}`} className="group grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                <div className="relative h-[36vh] overflow-hidden md:h-[52vh]">
                  <Cover slug={featured.slug} alt={featured.title} className="group-hover:scale-[1.05]" />
                  <span className="absolute left-0 top-0 bg-gold px-4 py-2 kicker text-obsidian">Featured</span>
                </div>
                <div>
                  <div className="flex items-center gap-4 kicker text-obsidian/50">
                    <span className="text-gold-deep">{featured.category}</span>
                    <span className="h-px w-6 bg-obsidian/25" />
                    <span className="num">{featured.date}</span>
                  </div>
                  <h2 className="mt-6 font-display text-[clamp(1.7rem,3.4vw,3rem)] font-semibold uppercase leading-[1.05] tracking-[-0.035em] transition-colors group-hover:text-gold-deep">
                    {featured.title}
                  </h2>
                  <p className="mt-5 max-w-xl leading-relaxed text-obsidian/70">{featured.excerpt}</p>
                  <span className="mt-8 inline-flex items-center gap-3 kicker text-obsidian">
                    Read the note
                    <span className="h-px w-10 bg-gold transition-all duration-500 group-hover:w-16" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* listing */}
      <section data-index="02" data-label="All Insights" className="bg-ivory-dim py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="02" label="All Insights" tone="dark" />
          <div className="offset-grid gap-y-8">
            <div className="col-span-12 lg:col-span-4 lg:col-start-4">
              <label htmlFor="insight-search" className="kicker block text-obsidian/45">Search</label>
              <input
                id="insight-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search insights…"
                className="mt-3 w-full border-b border-obsidian/25 bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-8">
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {cats.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    aria-pressed={cat === c}
                    className={`kicker border px-4 py-2.5 transition-colors duration-300 ${
                      cat === c ? "border-obsidian bg-obsidian text-ivory" : "border-obsidian/25 text-obsidian/60 hover:border-obsidian"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="offset-grid mt-12">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              {list.length === 0 ? (
                <div className="border border-obsidian/20 bg-ivory p-12 text-center">
                  <p className="font-display text-xl uppercase tracking-[-0.02em]">No notes match that search</p>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-obsidian/65">
                    Try another term or clear the filters. AMANI publishes only confirmed corporate information, so the
                    archive grows as the group does.
                  </p>
                  <div className="mt-8 flex justify-center gap-4">
                    <button onClick={() => { setQ(""); setCat("All"); }} className="kicker border border-obsidian/25 px-6 py-3 transition-colors hover:bg-obsidian hover:text-ivory">
                      Clear filters
                    </button>
                    <Btn to="/contact" variant="outlineDark">Contact the team</Btn>
                  </div>
                </div>
              ) : (
                <div className="border-t-2 border-obsidian">
                  {list.map((a, i) => (
                    <Link key={a.slug} to={`/insights/${a.slug}`} className="group grid gap-4 border-b border-obsidian/15 py-8 md:grid-cols-[3rem_1fr_auto] md:items-baseline md:gap-8">
                      <span className="num font-display text-sm font-semibold text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <div className="flex flex-wrap items-center gap-4 kicker text-obsidian/45">
                          <span className="text-gold-deep">{a.category}</span>
                          <span className="num">{a.date}</span>
                          <span>{a.readTime}</span>
                        </div>
                        <h3 className="mt-4 font-display text-xl font-semibold uppercase leading-tight tracking-[-0.02em] transition-colors group-hover:text-gold-deep md:text-2xl">
                          {a.title}
                        </h3>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-obsidian/65">{a.excerpt}</p>
                      </div>
                      <span className="kicker hidden items-center gap-3 text-obsidian transition-colors group-hover:text-gold-deep md:flex">
                        Read
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M4 12h15M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================================= ARTICLE ============================== */

export function Article() {
  const { slug } = useParams();
  const scope = useRef<HTMLDivElement>(null);
  const article = INSIGHTS.find((a) => a.slug === slug);
  useReveal(scope, [slug]);

  if (!article) return <NotFound />;

  const related = INSIGHTS.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div ref={scope}>
      <article>
        <header className="relative overflow-hidden bg-obsidian pt-40 pb-16 grain md:pt-48">
          <div className="absolute inset-0">
            <Cover slug={article.slug} alt="" className="opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/50" />
          </div>
          <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
            <div className="offset-grid">
              <div className="col-span-12 lg:col-span-8 lg:col-start-4">
                <Link to="/insights" className="kicker text-silver/60 transition-colors hover:text-gold">← All insights</Link>
                <div className="mt-7 flex flex-wrap items-center gap-4 kicker text-silver/60">
                  <span className="text-gold">{article.category}</span>
                  <span className="h-px w-8 bg-gold/50" />
                  <span className="num">{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                <Lines
                  as="h1"
                  manual
                  delay={0.15}
                  lines={[article.title]}
                  className="mt-6 font-display text-[clamp(2rem,5vw,4.2rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em] text-ivory"
                />
                <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-silver/80">{article.excerpt}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-ivory py-20 text-obsidian md:py-28">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
            <div className="offset-grid">
              <aside className="col-span-12 lg:col-span-3 lg:col-start-4">
                <div className="lg:sticky lg:top-28">
                  <p className="kicker text-obsidian/45">In this note</p>
                  <ul className="mt-4 space-y-2 border-l border-obsidian/15 pl-4">
                    {article.body.filter((b) => b.h).map((b) => (
                      <li key={b.h} className="text-sm leading-relaxed text-obsidian/60">{b.h}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-2">
                    <button
                      onClick={() => navigator.clipboard?.writeText(window.location.href)}
                      className="kicker border border-obsidian/25 px-4 py-2.5 transition-colors hover:bg-obsidian hover:text-ivory"
                    >
                      Copy link
                    </button>
                  </div>
                </div>
              </aside>

              <div className="col-span-12 lg:col-span-6 lg:col-start-8">
                {article.body.map((b, i) => (
                  <div key={i} data-reveal className="mb-8">
                    {b.h && (
                      <h2 className="mb-4 font-display text-xl font-semibold uppercase tracking-[-0.02em] md:text-2xl">{b.h}</h2>
                    )}
                    <p className="text-[1.05rem] leading-[1.8] text-obsidian/80">{b.p}</p>
                  </div>
                ))}

                <div data-reveal className="mt-12 border-t-2 border-obsidian pt-8">
                  <p className="text-sm leading-relaxed text-obsidian/60">
                    This note is published for general information. It does not constitute an offer, a commitment or
                    commercial advice.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-4">
                    <Btn to="/partnerships" variant="gold">Start a partnership</Btn>
                    <Btn to="/contact" variant="outlineDark">Contact our team</Btn>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-ivory-dim py-20 text-obsidian">
          <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
            <SectionIndex n="—" label="Related articles" tone="dark" />
            <div className="offset-grid">
              <div className="col-span-12 lg:col-span-10 lg:col-start-4">
                <div className="grid gap-8 md:grid-cols-2">
                  {related.map((r) => (
                    <Link key={r.slug} to={`/insights/${r.slug}`} className="group border-t-2 border-obsidian pt-6">
                      <span className="kicker text-gold-deep">{r.category}</span>
                      <h3 className="mt-4 font-display text-xl font-semibold uppercase leading-tight tracking-[-0.02em] transition-colors group-hover:text-gold-deep">
                        {r.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-obsidian/65">{r.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/* ================================= LEGAL =============================== */

function LegalPage({
  n,
  kicker,
  title,
  intro,
  blocks,
  updated,
}: {
  n: string;
  kicker: string;
  title: string[];
  intro: string;
  blocks: { h: string; p: string }[];
  updated: string;
}) {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  return (
    <div ref={scope}>
      <PageHero n={n} kicker={kicker} lines={title} sub={intro} />
      <section data-index="01" data-label={kicker} className="bg-ivory py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid gap-y-10">
            <div className="col-span-12 lg:col-span-3 lg:col-start-4">
              <div className="lg:sticky lg:top-28">
                <p className="kicker text-obsidian/45">Contents</p>
                <ol className="mt-4 space-y-2 border-l border-obsidian/15 pl-4">
                  {blocks.map((b) => (
                    <li key={b.h} className="text-sm leading-snug text-obsidian/60">{b.h}</li>
                  ))}
                </ol>
                <p className="mt-8 kicker text-obsidian/45">Last updated</p>
                <p className="mt-2 num text-sm text-obsidian/70">{updated}</p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <div className="border-t-2 border-obsidian pt-10">
                {blocks.map((b, i) => (
                  <div key={b.h} data-reveal className="mb-9">
                    <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-[-0.02em] md:text-xl">
                      {b.h}
                    </h2>
                    <p className="text-[1rem] leading-[1.8] text-obsidian/75">{b.p}</p>
                    {i === blocks.length - 1 && (
                      <div className="mt-10 flex flex-wrap gap-4">
                        <Btn to="/contact" variant="outlineDark">Contact us</Btn>
                        <Btn to="/" variant="outlineDark">Return home</Btn>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Privacy() {
  return (
    <LegalPage
      n="14"
      kicker="Privacy Policy"
      title={["How we handle", "your information."]}
      intro="A clear account of what AMANI GROUP collects through this website, why it is used, and the rights available to you."
      blocks={LEGAL.privacy}
      updated="Prepared for legal review"
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      n="15"
      kicker="Terms & Conditions"
      title={["The terms of", "using this site."]}
      intro="The conditions that govern use of this website, its content, and the business inquiries submitted through it."
      blocks={LEGAL.terms}
      updated="Prepared for legal review"
    />
  );
}

export { Kicker, Reveal };
export type { Insight };
