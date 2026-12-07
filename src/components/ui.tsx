import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLines, useMagnetic } from "../lib/motion";

/* ============================== BRAND MARK ============================== */

export function Emblem({ className = "h-9 w-9", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M32 3.5 L60.5 32 L32 60.5 L3.5 32 Z" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.4" />
      <path d="M13 51.5 L32 12.5 L51 51.5" stroke={stroke} strokeWidth="4.6" strokeLinejoin="miter" />
      <path d="M22.6 38.5 H41.4" stroke="#C5A46D" strokeWidth="4.6" />
      <path d="M32 12.5 L32 3.5" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1.4" />
    </svg>
  );
}

type Tone = "light" | "dark" | "mono";

export function Logo({
  tone = "light",
  className = "",
  compact = false,
}: {
  tone?: Tone;
  className?: string;
  compact?: boolean;
}) {
  const text = tone === "dark" ? "text-obsidian" : tone === "mono" ? "text-current" : "text-ivory";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Emblem className={compact ? "h-8 w-8" : "h-10 w-10"} stroke={tone === "dark" ? "#101114" : "#F6F3EC"} />
      <span className={`flex flex-col leading-none ${text}`}>
        <span
          className="font-display font-bold"
          style={{ fontSize: compact ? "1.02rem" : "1.2rem", letterSpacing: "0.24em" }}
        >
          AMANI
        </span>
        <span
          className="mt-1 font-body text-[0.5rem] font-medium opacity-60"
          style={{ letterSpacing: "0.34em" }}
        >
          GROUP OF INDUSTRIES
        </span>
      </span>
    </span>
  );
}

/* ============================== TYPOGRAPHY ============================== */

type LinesProps = {
  lines: string[];
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  lineClassName?: string;
  delay?: number;
  manual?: boolean;
};

/** Masked line-by-line headline — each line sits in an overflow-hidden track. */
export function Lines({ lines, as: Tag = "h2", className = "", lineClassName = "", delay = 0, manual }: LinesProps) {
  const ref = useRef<HTMLElement>(null);
  useLines(ref as React.RefObject<HTMLElement>, { delay, manual });
  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span data-line-inner className={`block will-change-transform ${lineClassName}`}>
            {l}
          </span>
        </span>
      ))}
    </Tag>
  );
}

export function Kicker({
  n,
  children,
  tone = "light",
  className = "",
}: {
  n?: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={`kicker flex items-center gap-4 ${tone === "dark" ? "text-obsidian/55" : "text-silver/70"} ${className}`}
    >
      {n && <span className="num text-gold">{n}</span>}
      <span className={`h-px w-8 ${tone === "dark" ? "bg-obsidian/25" : "bg-gold/50"}`} />
      <span>{children}</span>
    </div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div data-reveal className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/* ================================ BUTTONS =============================== */

type BtnProps = {
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "gold" | "outline" | "outlineDark" | "ghost";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

export function Btn({
  to,
  href,
  onClick,
  variant = "outline",
  children,
  className = "",
  type = "button",
  disabled,
  ariaLabel,
}: BtnProps) {
  const mag = useMagnetic<HTMLAnchorElement & HTMLButtonElement>();
  const base =
    "group relative inline-flex items-center justify-center gap-3 px-7 py-4 kicker transition-colors duration-300 will-change-transform disabled:opacity-50 disabled:pointer-events-none";
  const styles = {
    gold: "bg-gold text-obsidian hover:bg-ivory",
    outline: "border border-ivory/25 text-ivory hover:bg-ivory hover:text-obsidian",
    outlineDark: "border border-obsidian/25 text-obsidian hover:bg-obsidian hover:text-ivory",
    ghost: "text-ivory/80 hover:text-gold",
  }[variant];

  const inner = (
    <>
      <span>{children}</span>
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </>
  );

  if (to) {
    return (
      <Link ref={mag} to={to} aria-label={ariaLabel} className={`${base} ${styles} ${className}`}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a ref={mag} href={href} aria-label={ariaLabel} className={`${base} ${styles} ${className}`}>
        {inner}
      </a>
    );
  }
  return (
    <button ref={mag} type={type} onClick={onClick} disabled={disabled} aria-label={ariaLabel} className={`${base} ${styles} ${className}`}>
      {inner}
    </button>
  );
}

/* =============================== IMAGE PLATE ============================ */

export function Plate({
  src,
  alt,
  className = "",
  imgClassName = "",
  caption,
  parallax,
  eager,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  parallax?: number;
  eager?: boolean;
}) {
  return (
    <figure className={`relative overflow-hidden ${className}`}>
      <div data-clip className="relative h-full w-full overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          data-parallax={parallax ? String(parallax) : undefined}
          className={
            parallax
              ? `absolute inset-x-0 -top-[8%] h-[118%] w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`
              : `h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`
          }
        />
      </div>
      {caption && (
        <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-obsidian/85 to-transparent p-5 kicker text-silver/80">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* =============================== ACCORDION ============================== */

export function Accordion({
  items,
  tone = "light",
}: {
  items: { q: string; a: string }[];
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(0);
  const dark = tone === "dark";
  return (
    <div className={`border-t ${dark ? "border-ivory/15" : "border-obsidian/15"}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`border-b ${dark ? "border-ivory/15" : "border-obsidian/15"}`}>
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-8 py-6 text-left transition-colors duration-300 hover:text-gold"
              >
                <span className="font-display text-base font-medium leading-snug md:text-lg">{it.q}</span>
                <span className="relative mt-1 h-4 w-4 shrink-0">
                  <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-gold" />
                  <span
                    className={`absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-gold transition-transform duration-500 ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>
            <div
              className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-3xl pb-7 pr-10 text-[0.95rem] leading-relaxed ${
                    dark ? "text-silver/75" : "text-obsidian/70"
                  }`}
                >
                  {it.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ================================= FORM ================================ */

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  error?: string;
  type?: string;
  as?: "input" | "textarea" | "select";
  options?: string[];
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
};

export function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  as = "input",
  options = [],
  placeholder,
  required,
  autoComplete,
  className = "",
}: FieldProps) {
  const shared = `w-full bg-transparent border-b px-0 py-3 font-body text-[0.95rem] outline-none transition-colors duration-300 ${
    error ? "border-red-500" : "border-obsidian/25 focus:border-gold"
  }`;
  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={name} className="kicker mb-1 text-obsidian/50">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      {as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          aria-invalid={!!error}
          className={`${shared} resize-none`}
        />
      ) : as === "select" ? (
        <select id={name} name={name} value={value} onChange={onChange} aria-invalid={!!error} className={shared}>
          <option value="">Select…</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={onChange}
          aria-invalid={!!error}
          className={shared}
        />
      )}
      {error && (
        <span role="alert" className="mt-2 text-xs text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}

/* ================================ MARQUEE =============================== */

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`relative overflow-hidden border-y border-ivory/10 py-5 ${className}`}>
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-14 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="kicker flex items-center gap-14 text-ivory/45">
            {t}
            <span className="h-1 w-1 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

/* ============================ SECTION SCAFFOLD ========================== */

export function SectionIndex({ n, label, tone = "light" }: { n: string; label: string; tone?: "light" | "dark" }) {
  return (
    <div className="mb-8 flex items-baseline gap-5">
      <span className="num font-display text-sm font-semibold text-gold">{n}</span>
      <span className={`kicker ${tone === "dark" ? "text-obsidian/50" : "text-silver/60"}`}>{label}</span>
      <span className={`h-px flex-1 ${tone === "dark" ? "bg-obsidian/15" : "bg-ivory/15"}`} />
    </div>
  );
}

export function PageHero({
  n,
  kicker,
  lines,
  sub,
  image,
  alt,
  tone = "dark",
  children,
}: {
  n: string;
  kicker: string;
  lines: string[];
  sub?: string;
  image?: string;
  alt?: string;
  tone?: "dark" | "light";
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <header
      className={`relative overflow-hidden ${dark ? "bg-obsidian text-ivory grain" : "bg-ivory text-obsidian"}`}
    >
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt={alt || ""} className="h-full w-full object-cover opacity-40" loading="eager" />
          <div
            className={`absolute inset-0 ${
              dark
                ? "bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/30"
                : "bg-gradient-to-r from-ivory via-ivory/85 to-ivory/30"
            }`}
          />
        </div>
      )}
      <div className="relative mx-auto max-w-[1500px] px-6 pb-20 pt-36 md:px-10 md:pb-28 md:pt-48 lg:pl-28">
        <div className="offset-grid">
          <div className="col-span-12 lg:col-span-9 lg:col-start-4">
            <div className="kicker mb-8 flex items-center gap-4 opacity-70">
              <span className="num text-gold">{n}</span>
              <span className="h-px w-10 bg-gold/50" />
              <span>{kicker}</span>
            </div>
            <Lines
              as="h1"
              lines={lines}
              delay={0.15}
              manual
              className="font-display text-[2.6rem] font-semibold uppercase leading-[0.94] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[5.4rem]"
            />
            {sub && (
              <p
                data-reveal
                className={`mt-8 max-w-2xl text-lg leading-relaxed ${dark ? "text-silver/80" : "text-obsidian/70"}`}
              >
                {sub}
              </p>
            )}
            {children && <div data-reveal className="mt-10 flex flex-wrap gap-4">{children}</div>}
          </div>
        </div>
        <div className="mt-16 h-px w-full rule-gold" />
      </div>
    </header>
  );
}
