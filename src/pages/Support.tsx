import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Accordion, Btn, Lines, PageHero, Reveal, SectionIndex } from "../components/ui";
import { ContactForm } from "../components/forms";
import { Object404 } from "../three/Scenes";
import { useReveal } from "../lib/motion";
import { COMPANY, FAQ_CATEGORIES, INQUIRY_CATEGORIES } from "../lib/site";

/* ================================= CONTACT ============================== */

export function Contact() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent("Hello AMANI GROUP, I would like to discuss a business opportunity.")}`;

  const methods = [
    { k: "Head Office", v: COMPANY.address, href: "https://www.openstreetmap.org/search?query=Hali%20Road%20Gulberg%20II%20Lahore", external: true, note: "Gulberg II, Lahore" },
    { k: "UAN / Business Contact", v: COMPANY.phone, href: `tel:${COMPANY.phoneRaw}`, external: false, note: "Tap to call" },
    { k: "Email", v: COMPANY.email, href: `mailto:${COMPANY.email}`, external: false, note: "Tap to email" },
    { k: "WhatsApp", v: "Message the business desk", href: whatsapp, external: true, note: "Opens WhatsApp" },
  ];

  return (
    <div ref={scope}>
      <PageHero
        n="10"
        kicker="Contact"
        lines={["Let's start a", "conversation."]}
        sub="Whether it is a distribution inquiry, a product question, a partnership or an international trade discussion — the right team is one message away."
        image="images/about.jpg"
        alt="Daylit corporate atrium interior"
      >
        <Btn href={`tel:${COMPANY.phoneRaw}`} variant="gold">Call {COMPANY.phone}</Btn>
        <Btn href={`mailto:${COMPANY.email}`} variant="outline">Email the group</Btn>
      </PageHero>

      {/* methods */}
      <section data-index="01" data-label="Direct Contact" className="bg-ivory py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="01" label="Direct Contact" tone="dark" />
          <div className="offset-grid">
            <div className="col-span-12 lg:col-span-10 lg:col-start-4">
              <div className="grid gap-px bg-obsidian/15 sm:grid-cols-2 lg:grid-cols-4">
                {methods.map((m) => (
                  <a
                    key={m.k}
                    href={m.href}
                    target={m.external ? "_blank" : undefined}
                    rel={m.external ? "noreferrer noopener" : undefined}
                    data-reveal
                    className="group flex flex-col justify-between gap-6 bg-ivory p-7 transition-colors duration-500 hover:bg-obsidian hover:text-ivory"
                  >
                    <span className="kicker text-gold-deep transition-colors group-hover:text-gold">{m.k}</span>
                    <span className="font-display text-base font-medium leading-snug transition-colors group-hover:text-ivory">
                      {m.v}
                    </span>
                    <span className="kicker text-obsidian/45 transition-colors group-hover:text-silver/60">{m.note} →</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* form + map */}
      <section data-index="02" data-label="Send a Message" className="bg-ivory-dim py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <SectionIndex n="02" label="Send a Message" tone="dark" />
          <div className="offset-grid gap-y-12">
            <div className="col-span-12 lg:col-span-6 lg:col-start-4">
              <div data-reveal className="border border-obsidian/15 bg-ivory p-6 md:p-10">
                <ContactForm />
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-10">
              <Reveal>
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-obsidian/15 bg-obsidian">
                  <iframe
                    title="Map showing AMANI GROUP head office, Gulberg II, Lahore"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=74.3300%2C31.5050%2C74.3750%2C31.5300&layer=mapnik&marker=31.5175%2C74.3525"
                    className="h-full w-full border-0 grayscale-[0.35]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm leading-relaxed text-obsidian/70">{COMPANY.address}</p>
                  <a
                    href="https://www.openstreetmap.org/search?query=Hali%20Road%20Gulberg%20II%20Lahore"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="kicker border border-obsidian/25 px-5 py-3 transition-colors hover:bg-obsidian hover:text-ivory"
                  >
                    Open in maps
                  </a>
                </div>
              </Reveal>

              <Reveal className="mt-10">
                <p className="kicker text-obsidian/45">Business inquiry categories</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {INQUIRY_CATEGORIES.map((c) => (
                    <li key={c} className="kicker border border-obsidian/20 px-4 py-2 text-obsidian/60">{c}</li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="mt-10 border-t border-obsidian/20 pt-6">
                <p className="kicker text-obsidian/45">Office information</p>
                <address className="mt-4 not-italic text-sm leading-relaxed text-obsidian/75">
                  {COMPANY.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
                <p className="mt-4 text-xs leading-relaxed text-obsidian/55">
                  Business hours and visiting arrangements are confirmed when an appointment is arranged.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================================== FAQ ================================= */

export function Faq() {
  const scope = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState(FAQ_CATEGORIES[0].id);
  const [q, setQ] = useState("");
  useReveal(scope, []);

  const matches = useMemo(
    () =>
      FAQ_CATEGORIES.map((c) => ({
        ...c,
        items: c.items.filter(
          (i) => !q.trim() || (i.q + i.a).toLowerCase().includes(q.trim().toLowerCase()),
        ),
      })).filter((c) => (q.trim() ? c.items.length > 0 : c.id === cat)),
    [q, cat],
  );

  const total = matches.reduce((n, c) => n + c.items.length, 0);

  return (
    <div ref={scope}>
      <PageHero
        n="12"
        kicker="Frequently Asked Questions"
        lines={["Answers, before", "you ask."]}
        sub="Clear explanations of AMANI's businesses, distribution models and partnership process — based only on verified company information."
      >
        <Btn to="/contact" variant="gold">Ask a question</Btn>
        <Btn to="/distribution" variant="outline">Distribution models</Btn>
      </PageHero>

      <section data-index="01" data-label="FAQ" className="bg-ivory py-24 text-obsidian md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:pl-28">
          <div className="offset-grid gap-y-10">
            <div className="col-span-12 lg:col-span-3 lg:col-start-4">
              <label htmlFor="faq-search" className="kicker block text-obsidian/45">Search</label>
              <input
                id="faq-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search questions…"
                className="mt-3 w-full border-b border-obsidian/25 bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold"
              />

              <p className="kicker mt-9 text-obsidian/45">Categories</p>
              <ul className="mt-4 space-y-1">
                {FAQ_CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => {
                        setQ("");
                        setCat(c.id);
                      }}
                      aria-pressed={cat === c.id && !q}
                      className={`flex w-full items-center justify-between gap-3 border-b border-obsidian/12 py-3 text-left text-sm transition-colors ${
                        cat === c.id && !q ? "text-gold-deep" : "text-obsidian/70 hover:text-obsidian"
                      }`}
                    >
                      <span>{c.name}</span>
                      <span className="num text-xs opacity-60">{c.items.length}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 lg:col-span-8 lg:col-start-5">
              <SectionIndex n="01" label={q ? `Search results — ${total}` : FAQ_CATEGORIES.find((c) => c.id === cat)!.name} tone="dark" />
              {total === 0 ? (
                <div className="border border-obsidian/20 p-10 text-center">
                  <p className="font-display text-xl uppercase tracking-[-0.02em]">No matching questions</p>
                  <p className="mt-4 text-sm text-obsidian/65">
                    Try a different term, or contact the team directly — we will answer and add it here.
                  </p>
                  <div className="mt-7 flex justify-center">
                    <Btn to="/contact" variant="outlineDark">Contact our team</Btn>
                  </div>
                </div>
              ) : (
                matches.map((c) => (
                  <div key={c.id} className="mb-12">
                    {q && <p className="kicker mb-4 text-gold-deep">{c.name}</p>}
                    <Accordion items={c.items} tone="dark" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================================== 404 ================================= */

export function NotFound() {
  const scope = useRef<HTMLDivElement>(null);
  useReveal(scope, []);

  return (
    <div ref={scope} className="relative min-h-[100svh] overflow-hidden bg-obsidian grain">
      <img src="images/hero.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/60 to-obsidian" />
      <Object404 className="absolute inset-0 h-full w-full opacity-90" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-center px-6 pb-20 pt-32 md:px-10 lg:pl-28">
        <div className="offset-grid">
          <div className="col-span-12 lg:col-span-8 lg:col-start-4">
            <div data-reveal className="kicker flex items-center gap-4 text-silver/70">
              <span className="num text-gold">404</span>
              <span className="h-px w-10 bg-gold/60" />
              <span>Page not found</span>
            </div>
            <Lines
              as="h1"
              manual
              delay={0.2}
              lines={["This is not", "the destination."]}
              className="mt-7 font-display text-[clamp(2.4rem,7vw,6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-ivory"
            />
            <p data-reveal className="mt-7 max-w-xl leading-relaxed text-silver/75">
              The page you are looking for has moved, been renamed, or does not exist. Every business, division and
              opportunity is still one step away.
            </p>
            <div data-reveal className="mt-10 flex flex-wrap gap-4">
              <Btn to="/" variant="gold">Return Home</Btn>
              <Btn to="/businesses/beverages" variant="outline">Explore AMANI</Btn>
            </div>

            <nav data-reveal aria-label="Suggested pages" className="mt-14 border-t border-ivory/12 pt-6">
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {[
                  ["About Us", "/about"],
                  ["Our Businesses", "/businesses/beverages"],
                  ["Distribution", "/distribution"],
                  ["Global Vision", "/global-presence"],
                  ["Contact", "/contact"],
                ].map(([l, to]) => (
                  <li key={to}>
                    <Link to={to} className="kicker text-silver/60 transition-colors hover:text-gold">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
