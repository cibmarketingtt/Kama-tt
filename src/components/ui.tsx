import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export { cx };

type Variant = "primary" | "dark" | "light" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-kama-600 text-white shadow-[0_10px_30px_-10px_rgba(58,75,214,0.8)] hover:bg-kama-700 hover:shadow-[0_14px_36px_-10px_rgba(58,75,214,0.9)]",
  dark: "bg-navy-950 text-white hover:bg-navy-800",
  light: "bg-white text-navy-950 hover:bg-kama-50",
  outline: "border border-ink/15 text-ink hover:border-kama-600 hover:text-kama-600",
  "outline-light": "border border-white/30 text-white backdrop-blur-sm hover:border-white hover:bg-white/10",
  ghost: "text-kama-600 hover:text-kama-800",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cx(base, variants[variant], sizes[size], className);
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

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  dark,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cx(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && <p className={cx("eyebrow", dark && "text-cyan-accent")}>{eyebrow}</p>}
      <h2
        className={cx(
          "font-headline mt-4 text-3xl leading-[1.05] text-balance sm:text-5xl",
          dark ? "text-white" : "text-navy-950",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cx("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-muted")}>{lead}</p>
      )}
    </div>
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
        <div className="absolute inset-y-0 right-0 -z-10 w-full opacity-40 lg:w-[58%] lg:opacity-100">
          <Image src={image} alt="" fill priority placeholder="blur" sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" style={{ objectPosition: imagePosition }} />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-navy-950)_0%,rgba(11,13,46,0.6)_30%,rgba(11,13,46,0.1)_70%),linear-gradient(to_top,var(--color-navy-950)_0%,transparent_40%)]" />
        </div>
      )}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(80%_60%_at_80%_0%,rgba(58,75,214,0.55),transparent_60%),radial-gradient(50%_50%_at_0%_100%,rgba(46,197,245,0.18),transparent_60%)]" />
      <div className="grain absolute inset-0 -z-10 opacity-40" />
      <div className="container-x">
        <p className="eyebrow text-cyan-accent">{eyebrow}</p>
        <h1 className="font-headline mt-5 max-w-4xl text-4xl leading-[1.02] text-balance sm:text-6xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
