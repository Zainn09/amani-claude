import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Cursor, Footer, IndexRail, Loader, Nav, RouteWipe } from "./components/chrome";
import { gsap, ScrollTrigger, reduced, finePointer } from "./lib/motion";

import Home from "./pages/Home";
import { About, Leadership } from "./pages/About";
import { Beverages, FrozenFoods } from "./pages/Divisions";
import { Distribution, Partnerships } from "./pages/Commercial";
import { FutureHorizons, GlobalVision } from "./pages/Explore";
import { Contact, Faq, NotFound } from "./pages/Support";
import { Article, Insights, Privacy, Terms } from "./pages/Editorial";

const META: Record<string, [string, string]> = {
  "/": [
    "AMANI GROUP OF INDUSTRIES — One Group. A World of Possibilities.",
    "AMANI GROUP is a diversified business group spanning beverages, frozen foods, distribution and international trade.",
  ],
  "/about": ["About AMANI GROUP — Built on Vision, Driven by Possibilities.", "The story, purpose, vision, mission and values of AMANI GROUP OF INDUSTRIES, Lahore."],
  "/businesses/beverages": ["AMANI Beverages — Refreshing Possibilities, Built on Quality.", "AMANI Beverages: consumer beverage brands developed with a focus on quality, presentation and dependable supply."],
  "/businesses/frozen-foods": ["AMANI Frozen Foods — Quality You Can Trust.", "AMANI Frozen Foods: a division built around consistency, careful handling and appetising products."],
  "/distribution": ["Distribution Opportunities with AMANI GROUP — Authorized & Virtual.", "Two structured distribution partnership models for qualified business partners."],
  "/future-horizons": ["Future Business Horizons — AMANI GROUP", "Fragrances, retail, properties, healthcare, beauty and home textiles: AMANI's future exploration areas."],
  "/global-presence": ["Global Vision — AMANI GROUP Expansion Roadmap 2026–2030.", "AMANI's published strategic expansion targets across Pakistan, the GCC, Asia-Pacific and global markets."],
  "/partnerships": ["Partner With AMANI GROUP — Partnership Inquiries", "Distribution, strategic commercial, brand collaboration and international trade partnership inquiries."],
  "/leadership": ["Leadership — AMANI GROUP OF INDUSTRIES", "Leadership message and company philosophy from Chaudhry Muhammad Zia Ullah, CEO, AMANI GROUP OF INDUSTRIES."],
  "/contact": ["Contact AMANI GROUP — Lahore, Pakistan", "Head office address, phone, email, WhatsApp and inquiry form for AMANI GROUP OF INDUSTRIES."],
  "/faq": ["Frequently Asked Questions — AMANI GROUP", "Answers about AMANI's businesses, distribution models, partnerships and international opportunities."],
  "/insights": ["News & Insights — AMANI GROUP", "Corporate notes, distribution guidance and strategic perspective published by AMANI GROUP."],
  "/privacy-policy": ["Privacy Policy — AMANI GROUP", "How AMANI GROUP collects, uses and protects information submitted through this website."],
  "/terms-and-conditions": ["Terms & Conditions — AMANI GROUP", "Terms governing use of the AMANI GROUP website and its business inquiries."],
};

function setMeta(path: string) {
  const [title, desc] = META[path] || [
    "This is not the destination — AMANI GROUP",
    "The page you are looking for does not exist. Explore AMANI GROUP's businesses, distribution opportunities and partnerships.",
  ];
  document.title = title;
  const el = document.querySelector('meta[name="description"]');
  if (el) el.setAttribute("content", desc);
  const og = document.querySelector('meta[property="og:title"]');
  if (og) og.setAttribute("content", title);
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMeta(pathname);
    if (hash) {
      const id = hash.slice(1);
      const t = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
        else window.scrollTo(0, 0);
      }, 140);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 260);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}

function SmoothScroll() {
  useEffect(() => {
    if (reduced() || !finePointer()) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.6 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
    };
  }, []);
  return null;
}

function Layout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:bg-gold focus:px-5 focus:py-3 focus:text-obsidian focus:outline-none"
      >
        Skip to content
      </a>
      <Loader />
      <Cursor />
      <Nav />
      <IndexRail />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/businesses" element={<Navigate to="/businesses/beverages" replace />} />
          <Route path="/businesses/beverages" element={<Beverages />} />
          <Route path="/businesses/frozen-foods" element={<FrozenFoods />} />
          <Route path="/distribution" element={<Distribution />} />
          <Route path="/future-horizons" element={<FutureHorizons />} />
          <Route path="/global-presence" element={<GlobalVision />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<Article />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <RouteWipe />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <ScrollManager />
      <Layout />
    </BrowserRouter>
  );
}
