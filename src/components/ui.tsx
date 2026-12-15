import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export { cx };

type Variant = "primary" | "dark" | "light" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-cond transition-[background-color,color,transform] duration-300 ease-out-expo active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

/* Solid buttons carry the chamfered corner; secondary actions are underlined text links of the same height. */
const underline =
  "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:100%_1.5px] bg-[position:0_calc(50%+0.95em)] hover:bg-[length:0%_1.5px] hover:bg-[position:100%_calc(50%+0.95em)] [transition:background-size_.4s_var(--ease-out-expo),color_.3s]";

const variants: Record<Variant, string> = {
  primary: "cut-tr bg-kama-600 text-white hover:bg-kama-700",
  dark: "cut-tr bg-navy-950 text-white hover:bg-navy-800",
  light: "cut-tr bg-white text-navy-950 hover:bg-kama-50",
  outline: cx("text-ink hover:text-kama-600", underline),
  "outline-light": cx("text-white hover:text-cyan-accent", underline),
  ghost: "text-kama-600 hover:text-kama-800",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-[15px]",
};

const linkSizes: Record<Size, string> = { sm: "h-10 px-0 text-[13px]", md: "h-12 px-0 text-sm", lg: "h-14 px-0 text-[15px]" };

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  const isLink = variant === "outline" || variant === "outline-light" || variant === "ghost";
  return cx(base, variants[variant], isLink ? linkSizes[size] : sizes[size], className);
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size; children: ReactNode }) {
  return (
    <Link className={buttonClass(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

/** The three diagonal bars of the KAMA mark, used as a recurring graphic device. */
export function Slashes({ className, count = 3 }: { className?: string; count?: number }) {
  const w = 14 + (count - 1) * 12 + 6;
  return (
    <svg viewBox={`0 0 ${w} 20`} className={className} aria-hidden fill="currentColor">
      {Array.from({ length: count }, (_, i) => (
        <polygon key={i} points={`${8 + i * 12},0 ${14 + i * 12},0 ${6 + i * 12},20 ${i * 12},20`} />
      ))}
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  layout = "stack",
  dark,
  className,
  aside,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  /** "split" puts the lead in a right-hand column, aligned to the title's baseline. */
  layout?: "stack" | "split";
  dark?: boolean;
  className?: string;
  aside?: ReactNode;
}) {
  const heading = (
    <>
      {eyebrow && <p className={cx("eyebrow", dark && "text-cyan-accent")}>{eyebrow}</p>}
      <h2
        className={cx(
          "font-headline mt-5 text-[2rem] leading-[1.02] text-balance sm:text-5xl lg:text-[3.4rem]",
          dark ? "text-white" : "text-navy-950",
        )}
      >
        {title}
      </h2>
    </>
  );
  const leadEl = lead && (
    <p className={cx("text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-muted")}>{lead}</p>
  );

  if (layout === "split") {
    return (
      <div className={cx("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
        <div className="lg:col-span-7">{heading}</div>
        {(leadEl || aside) && (
          <div className={cx("lg:col-span-5 lg:border-l lg:pl-8", dark ? "lg:border-white/15" : "lg:border-line")}>
            {leadEl}
            {aside && <div className={cx(Boolean(leadEl) && "mt-5")}>{aside}</div>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cx(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {heading}
      {leadEl && <div className="mt-5">{leadEl}</div>}
      {aside && <div className="mt-6">{aside}</div>}
    </div>
  );
}

/** Navy hero panel with a slanted right edge and a double brand stripe (desktop only). */
export function SlantPanel({ className = "w-[58%]" }: { className?: string }) {
  const shape = "absolute inset-y-0 left-0 hidden [clip-path:polygon(0_0,100%_0,74%_100%,0_100%)] lg:block";
  return (
    <>
      <div aria-hidden className={cx(shape, className, "-z-20 translate-x-[26px] bg-cyan-accent")} />
      <div aria-hidden className={cx(shape, className, "-z-20 translate-x-[18px] bg-kama-600")} />
      <div aria-hidden className={cx(shape, className, "-z-10 overflow-hidden bg-navy-950")}>
        <div className="blueprint absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_0%_20%,rgba(58,75,214,0.45),transparent_70%)]" />
      </div>
    </>
  );
}

/** Spec-sheet style figure strip (hero stats). */
export function SpecStrip({
  items,
  className,
}: {
  items: { k: string; v: string; u?: string }[];
  className?: string;
}) {
  return (
    <dl className={cx("grid grid-cols-2 bg-white text-navy-950 md:grid-cols-4", className)}>
      {items.map((s, i) => (
        <div
          key={s.k}
          className={cx(
            "relative flex flex-col-reverse justify-end px-5 py-5 sm:px-7 sm:py-6",
            i % 2 === 1 && "border-l border-line",
            i > 1 && "border-t border-line md:border-t-0",
            i === 2 && "md:border-l",
          )}
        >
          <dt className="font-cond mt-1.5 text-xs text-muted">{s.k}</dt>
          <dd className="font-headline text-2xl leading-none sm:text-[2rem]">
            {s.v}
            {s.u && <span className="ml-1 text-base text-kama-600 sm:text-lg">{s.u}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Navy page header used on interior pages (header floats over it). */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  image,
  imagePosition = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  image?: StaticImageData;
  imagePosition?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-36 pb-16 text-white sm:pt-44 sm:pb-24">
      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 w-full opacity-35 lg:w-[50%] lg:opacity-100 lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
          <Image src={image} alt="" fill priority placeholder="blur" sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: imagePosition }} />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,13,46,0.55)_0%,transparent_45%),linear-gradient(to_top,rgba(11,13,46,0.7)_0%,transparent_35%)]" />
        </div>
      )}
      {image && (
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 -z-20 hidden w-[50%] -translate-x-3 bg-kama-600 lg:block lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]"
        />
      )}
      <div className="blueprint absolute inset-0 -z-30" />
      <div className="absolute inset-0 -z-30 bg-[radial-gradient(70%_60%_at_15%_0%,rgba(58,75,214,0.35),transparent_60%)]" />
      <div className="container-x">
        <p className="eyebrow text-cyan-accent">{eyebrow}</p>
        <h1 className="font-headline mt-6 max-w-3xl text-[2.5rem] leading-[1] text-balance sm:text-6xl lg:max-w-[min(42vw,40rem)] lg:text-[min(3.9vw,3.75rem)]">{title}</h1>
        {lead && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 lg:max-w-[min(40vw,36rem)]">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
