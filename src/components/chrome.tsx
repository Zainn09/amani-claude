import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { gsap, reduced, finePointer } from "../lib/motion";
import { COMPANY, NAV, MENU_EXTRA } from "../lib/site";
import { Btn, Emblem, Logo } from "./ui";

/* ================================ LOADER =============================== */

export function Loader() {
  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return true;
    return sessionStorage.getItem("amani_intro") === "1";
  });
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) return;
    const el = root.current;
    if (!el) return;

    const finish = () => {
      sessionStorage.setItem("amani_intro", "1");
      setDone(true);
      document.body.style.overflow = "";
    };

    document.body.style.overflow = "hidden";
    const skip = () => finish();
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    if (reduced()) {
      const t = window.setTimeout(finish, 200);
      return () => window.clearTimeout(t);
    }

    const paths = el.querySelectorAll<SVGPathElement>("[data-draw]");
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(
      paths,
      { strokeDasharray: 240, strokeDashoffset: 240 },
      { strokeDashoffset: 0, duration: 0.75, ease: "power2.inOut", stagger: 0.1 },
    )
      .fromTo(el.querySelector("[data-word]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, "-=0.35")
      .to(el.querySelector("[data-count]"), { autoAlpha: 0, duration: 0.25 }, "-=0.1")
      .to(el, { yPercent: -100, duration: 0.6, ease: "power4.inOut" }, "-=0.15");

    return () => {
      tl.kill();
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      document.body.style.overflow = "";
    };
  }, [done]);

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-obsidian grain" aria-hidden="true">
      <svg viewBox="0 0 64 64" className="h-24 w-24" fill="none">
        <path data-draw d="M32 3.5 L60.5 32 L32 60.5 L3.5 32 Z" stroke="#C5A46D" strokeOpacity="0.5" strokeWidth="1.2" />
        <path data-draw d="M13 51.5 L32 12.5 L51 51.5" stroke="#F6F3EC" strokeWidth="4.4" />
        <path data-draw d="M22.6 38.5 H41.4" stroke="#C5A46D" strokeWidth="4.4" />
      </svg>
      <div data-word className="mt-7 font-display text-sm font-semibold tracking-[0.5em] text-ivory">
        AMANI
      </div>
      <div data-count className="absolute bottom-10 kicker text-silver/40">Building brands. Creating possibilities.</div>
    </div>
  );
}

/* ================================ CURSOR =============================== */

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!finePointer() || reduced()) return;
    let x = window.innerWidth / 2,
      y = window.innerHeight / 2,
      rx = x,
      ry = y,
      raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      const t = e.target as HTMLElement;
      const active = !!t.closest?.("a,button,[data-cursor]");
      if (ring.current) ring.current.dataset.active = active ? "1" : "0";
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!finePointer() || reduced()) return null;

  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[110] h-1.5 w-1.5 rounded-full bg-gold mix-blend-difference" />
      <div
        ref={ring}
        data-active="0"
        className="pointer-events-none fixed left-0 top-0 z-[110] h-9 w-9 rounded-full border border-gold/60 transition-[width,height,background-color] duration-300 after:absolute after:inset-0 after:rounded-full after:transition-[inset] data-[active=1]:h-14 data-[active=1]:w-14 data-[active=1]:bg-gold/10"
      />
    </>
  );
}

/* ================================= NAV ================================= */

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    if (open && panel.current && !reduced()) {
      const items = panel.current.querySelectorAll("[data-menu-item]");
      gsap.fromTo(items, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "power4.out", stagger: 0.055, delay: 0.12, clearProps: "transform,opacity,visibility" });
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 kicker transition-colors duration-300 ${isActive ? "text-gold" : "text-ivory/75 hover:text-ivory"}`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-500 ${
          scrolled || open ? "border-b border-ivory/10 bg-obsidian" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4 md:px-10 lg:pl-28">
          <Link to="/" aria-label="AMANI GROUP home" className="shrink-0">
            <Logo compact />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="group relative">
                  <NavLink to={item.to} className={linkCls}>
                    {({ isActive }) => (
                      <span className="flex items-center gap-1.5">
                        {item.label}
                        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 opacity-60 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.6">
                          <path d="M2 4.5 6 8.5l4-4" />
                        </svg>
                        {isActive && <span className="absolute -bottom-0.5 left-0 h-px w-full bg-gold" />}
                      </span>
                    )}
                  </NavLink>
                  <div className="invisible pointer-events-none absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                    <div className="border border-ivory/12 bg-obsidian p-2 shadow-2xl shadow-black/40">
                      {item.children.map((c) => (
                        <Link key={c.to} to={c.to} className="block px-4 py-3 kicker text-ivory/70 transition-colors hover:bg-ivory/5 hover:text-gold">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.label} to={item.to} className={linkCls}>
                  {({ isActive }) => (
                    <span className="relative">
                      {item.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ${
                          isActive ? "w-full" : "w-0"
                        }`}
                      />
                    </span>
                  )}
                </NavLink>
              ),
            )}
            <Btn to="/partnerships" variant="gold" className="ml-2 px-6! py-3!">
              Partner With Us
            </Btn>
          </nav>

          <div className="flex items-center gap-3 xl:hidden">
            <Btn to="/partnerships" variant="gold" className="px-5! py-3! text-[0.6rem]!">
              Partner
            </Btn>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-ivory/20"
            >
              <span className={`h-px w-5 bg-ivory transition-transform duration-400 ${open ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`h-px w-5 bg-ivory transition-transform duration-400 ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* full-screen editorial menu */}
      <div
        ref={panel}
        className={`fixed inset-0 z-[70] overflow-y-auto bg-obsidian transition-[clip-path,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ clipPath: open ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }}
        aria-hidden={!open}
        inert={!open}
      >
        <img src="images/hero.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-15 blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/95 to-obsidian" />
        <div className="relative mx-auto flex min-h-full max-w-[1500px] flex-col justify-center px-6 pb-16 pt-28 md:px-10 lg:pl-28">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <nav aria-label="Menu" className="flex flex-col">
              {[...NAV, ...MENU_EXTRA].map((item, i) => (
                <div key={item.label} className="overflow-hidden border-b border-ivory/10">
                  <Link
                    data-menu-item
                    to={item.to}
                    className="group flex items-baseline gap-5 py-4 font-display text-[clamp(1.7rem,5vw,3.2rem)] font-semibold uppercase leading-none tracking-[-0.03em] text-ivory/85 transition-colors duration-300 hover:text-gold"
                  >
                    <span className="num text-[0.7rem] font-medium tracking-normal text-gold/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="transition-transform duration-500 group-hover:translate-x-3">{item.label}</span>
                  </Link>
                </div>
              ))}
            </nav>

            <div data-menu-item className="flex flex-col justify-end gap-8 lg:pl-10">
              <div>
                <p className="kicker mb-3 text-silver/50">Head Office</p>
                <p className="text-sm leading-relaxed text-silver/80">{COMPANY.address}</p>
              </div>
              <div className="flex flex-col gap-2">
                <a href={`tel:${COMPANY.phoneRaw}`} className="font-display text-xl text-ivory transition-colors hover:text-gold">
                  {COMPANY.phone}
                </a>
                <a href={`mailto:${COMPANY.email}`} className="text-sm text-silver/70 transition-colors hover:text-gold">
                  {COMPANY.email}
                </a>
              </div>
              <Btn to="/contact" variant="outline" className="self-start">
                Contact Our Team
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================== INDEX RAIL ============================= */

export function IndexRail() {
  const [active, setActive] = useState<{ n: string; label: string } | null>(null);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-index]"));
    if (!els.length) {
      setActive(null);
      return;
    }
    setActive({ n: els[0].dataset.index || "", label: els[0].dataset.label || "" });
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const t = visible.target as HTMLElement;
          setActive({ n: t.dataset.index || "", label: t.dataset.label || "" });
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.6] },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-screen w-20 flex-col items-center justify-center border-r border-ivory/10 lg:flex">
      <span className="num absolute top-24 font-display text-[0.65rem] tracking-[0.3em] text-gold">AMANI</span>
      <div className="relative h-40 w-px bg-ivory/15">
        <div className="absolute left-0 top-0 w-px bg-gold transition-[height] duration-200" style={{ height: `${progress * 100}%` }} />
      </div>
      {active && (
        <div className="mt-6 flex flex-col items-center gap-3">
          <span className="num font-display text-lg font-semibold text-ivory">{active.n}</span>
          <span
            className="kicker whitespace-nowrap text-silver/50"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {active.label}
          </span>
        </div>
      )}
      <span className="num absolute bottom-24 font-display text-[0.65rem] text-silver/40" style={{ writingMode: "vertical-rl" }}>
        {String(Math.round(progress * 100)).padStart(3, "0")}
      </span>
    </div>
  );
}

/* ============================== ROUTE WIPE ============================= */

export function RouteWipe() {
  const { pathname } = useLocation();
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced() || !root.current) return;
    const cols = root.current.querySelectorAll<HTMLElement>("[data-col]");
    const tl = gsap.timeline();
    tl.to(cols, { yPercent: -101, duration: 0.4, ease: "power3.inOut", stagger: 0.05 })
      .to(cols, { yPercent: -202, duration: 0.5, ease: "power3.inOut", stagger: 0.05 }, "+=0.06")
      .set(cols, { yPercent: 0 });
    return () => {
      tl.kill();
      gsap.set(cols, { yPercent: 0 });
    };
  }, [pathname]);

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[95] overflow-hidden">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} data-col className="absolute inset-x-0 top-full h-full bg-obsidian" style={{ left: `${i * 25}%`, width: "25.2%" }} />
      ))}
    </div>
  );
}

/* ================================ FOOTER =============================== */

export function Footer() {
  const cols: { title: string; links: { label: string; to: string }[] }[] = [
    { title: "Company", links: [{ label: "About Us", to: "/about" }, { label: "Leadership", to: "/leadership" }, { label: "News & Insights", to: "/insights" }, { label: "FAQ", to: "/faq" }, { label: "Contact", to: "/contact" }] },
    { title: "Businesses", links: [{ label: "AMANI Beverages", to: "/businesses/beverages" }, { label: "AMANI Frozen Foods", to: "/businesses/frozen-foods" }, { label: "Future Horizons", to: "/future-horizons" }, { label: "Global Vision", to: "/global-presence" }] },
    { title: "Distribution", links: [{ label: "Opportunities", to: "/distribution" }, { label: "Authorized Distribution", to: "/distribution#authorized" }, { label: "Virtual Distribution", to: "/distribution#virtual" }, { label: "Partnerships", to: "/partnerships" }] },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-ink text-ivory grain">
      <img src="images/foil.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/90 to-ink" />

      <div className="relative mx-auto max-w-[1500px] px-6 pt-20 md:px-10 lg:pl-28">
        <div className="grid gap-10 border-b border-ivory/10 pb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(1.9rem,4.6vw,3.6rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em]">
              The next possibility
              <br />
              starts with a <span className="serif normal-case text-gold">conversation</span>.
            </h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <Btn to="/contact" variant="gold">Let's Connect</Btn>
              <Btn to="/partnerships" variant="outline">Partner With Us</Btn>
            </div>
          </div>
          <div className="lg:justify-self-end">
            <Emblem className="h-28 w-28 text-ivory/80 lg:h-40 lg:w-40" />
          </div>
        </div>

        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-silver/65">
              AMANI GROUP is a diversified business group building consumer brands, trusted commercial relationships and
              sustainable opportunities across industries and markets.
            </p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="kicker mb-5 text-gold">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-silver/70 transition-colors duration-300 hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="grid gap-8 border-t border-ivory/10 py-10 md:grid-cols-3">
          <div>
            <p className="kicker mb-3 text-gold">Head Office</p>
            <address className="not-italic text-sm leading-relaxed text-silver/70">
              {COMPANY.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
          <div>
            <p className="kicker mb-3 text-gold">Business Contact</p>
            <a href={`tel:${COMPANY.phoneRaw}`} className="block text-sm text-silver/70 transition-colors hover:text-ivory">
              {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="block text-sm text-silver/70 transition-colors hover:text-ivory">
              {COMPANY.email}
            </a>
          </div>
          <div>
            <p className="kicker mb-3 text-gold">Follow the group</p>
            <p className="text-sm leading-relaxed text-silver/60">
              Official AMANI social channels are published here as they are verified by the group.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/10 py-8 md:flex-row md:items-center md:justify-between">
          <p className="num text-xs text-silver/45">
            © {COMPANY.year} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link to="/privacy-policy" className="kicker text-silver/55 transition-colors hover:text-gold">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="kicker text-silver/55 transition-colors hover:text-gold">Terms &amp; Conditions</Link>
            <span className="kicker text-silver/35">{COMPANY.concept}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
