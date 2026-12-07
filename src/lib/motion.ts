import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

/** Generic scroll reveals for every [data-reveal] / [data-clip] element in scope. */
export function useReveal(scope: React.RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    if (reduced()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]", el).forEach((n) => {
        gsap.fromTo(
          n,
          { y: 38, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: n, start: "top 92%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]", el).forEach((n) => {
        gsap.fromTo(
          n,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            ease: "power4.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: n, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]", el).forEach((n) => {
        const depth = parseFloat(n.dataset.parallax || "0.12");
        gsap.to(n, {
          yPercent: -depth * 100,
          ease: "none",
          scrollTrigger: { trigger: n.parentElement || n, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Magnetic pull for desktop CTAs. */
export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || reduced()) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${(x * 0.18).toFixed(2)}px, ${(y * 0.28).toFixed(2)}px)`;
    };
    const leave = () => {
      el.style.transform = "translate(0px, 0px)";
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);
  return ref;
}

/** Masked, line-by-line headline reveal. */
export function useLines(ref: React.RefObject<HTMLElement | null>, opts: { delay?: number; manual?: boolean } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inner = el.querySelectorAll<HTMLElement>("[data-line-inner]");
    if (!inner.length) return;

    if (reduced()) {
      gsap.set(inner, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.1,
          delay: opts.delay ?? 0,
          ...(opts.manual
            ? {}
            : { scrollTrigger: { trigger: el, start: "top 90%", once: true } }),
          clearProps: "transform",
        },
      );
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
