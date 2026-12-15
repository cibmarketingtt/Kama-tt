import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Download } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { GasAdvantagesCompact } from "@/components/gas-advantages";
import { featureIcons } from "@/components/icons";
import { LeadForm } from "@/components/lead-form";
import { Reveal } from "@/components/reveal";
import { SpecTable } from "@/components/spec-table";
import { UseCases } from "@/components/use-cases";
import { ButtonLink, SectionHeading, SpecStrip, cx } from "@/components/ui";
import { fmt, formatPrice, getVehicle, mmToFt, powertrain, vehicles } from "@/lib/vehicles";

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/models/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const v = getVehicle(slug);
  if (!v) return {};
  return {
    title: `${v.fullName} — ${v.tagline}`,
    description: `${v.fullName}: ${v.intro}`,
    openGraph: { images: [{ url: v.card.src.src, width: v.card.src.width, height: v.card.src.height, alt: v.card.alt }] },
  };
}

export default async function ModelPage({ params }: PageProps<"/models/[slug]">) {
  const { slug } = await params;
  const v = getVehicle(slug);
  if (!v) notFound();

  const sibling = vehicles.find((o) => o.family === v.family && o.slug !== v.slug)!;
  const longName = v.name.length > 4;
  const keyStats = [
    { k: "Payload", v: fmt(v.payloadKg), u: "kg" },
    { k: "Seats", v: String(v.seats) },
    { k: "1.6L gasoline", v: String(powertrain.powerHp), u: "hp" },
    v.cargoFt
      ? { k: v.family === "van" ? "Cargo length" : "Bed length", v: v.cargoFt.split(" × ")[0], u: "ft" }
      : { k: "Gross vehicle weight", v: fmt(v.gvwKg), u: "kg" },
  ];
  const subnav = [
    ["overview", "Overview"],
    ["uses", "Uses"],
    ["why-gas", "Why gas"],
    ["dimensions", "Dimensions"],
    ["gallery", "Gallery"],
    ["specs", "Specifications"],
    ["book", "Test drive"],
  ];

  // Proportional "ruler" rows: every bar is scaled against overall length.
  const ft = (mm: number) => `${mmToFt(mm).toFixed(2)} ft`;
  const rulers: { k: string; mm: number; label: string; note?: string }[] = [
    { k: "Overall length", mm: v.dims.l, label: ft(v.dims.l) },
    { k: "Wheelbase", mm: v.wheelbaseMm, label: `${v.wheelbaseFt.toFixed(2)} ft` },
    ...(v.cargo
      ? [{ k: v.family === "van" ? "Cargo box length" : "Bed length", mm: v.cargo.l, label: `${v.cargoFt!.split(" × ")[0]} ft` }]
      : []),
    { k: "Overall height", mm: v.dims.h, label: ft(v.dims.h) },
    { k: "Overall width", mm: v.dims.w, label: ft(v.dims.w) },
    { k: "Ground clearance", mm: powertrain.groundClearanceMm, label: `${(powertrain.groundClearanceMm / 25.4).toFixed(1)} in` },
  ];

  const siblingNeed = v.family === "van" ? (v.seats > 2 ? "cargo space" : "seats") : v.seats > 3 ? "a longer bed" : "more seats";

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div className="blueprint absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(60%_70%_at_0%_10%,rgba(58,75,214,0.4),transparent_70%),radial-gradient(50%_60%_at_100%_90%,rgba(34,211,238,0.12),transparent_70%)]" />
        <div className="container-x grid items-center gap-x-12 gap-y-10 pt-24 pb-28 sm:pt-28 lg:grid-cols-12 lg:pt-40 lg:pb-32">
          <Reveal className="relative lg:order-last lg:col-span-7">
            <div aria-hidden className="cut-lg absolute inset-0 translate-x-3 translate-y-3 bg-kama-600 sm:translate-x-4 sm:translate-y-4" />
            <div aria-hidden className="cut-lg absolute inset-0 translate-x-1.5 translate-y-1.5 bg-cyan-accent sm:translate-x-2 sm:translate-y-2" />
            <div className="cut-lg relative aspect-[16/10] overflow-hidden bg-navy-900">
              <Image
                src={v.card.src}
                alt={v.card.alt}
                fill
                priority
                quality={90}
                placeholder="blur"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-cyan-accent">
                {v.family === "van" ? "Light commercial van" : "Light commercial truck"} · {v.code}
              </p>
              <h1 className="mt-6 leading-[0.88]">
                <span
                  className={cx(
                    "font-badge block",
                    longName ? "text-[2.6rem] sm:text-6xl lg:text-[min(3.5vw,3.4rem)]" : "text-7xl sm:text-8xl lg:text-[min(7.5vw,8rem)]",
                  )}
                >
                  {v.name.replace("-", "‑")}
                </span>
                <span className="font-badge mt-3 inline-block -skew-x-12 bg-kama-600 px-3 py-1.5 text-2xl sm:px-4 sm:text-[2.1rem]">
                  <span className="inline-block skew-x-12">{v.body}</span>
                </span>
              </h1>
              <p className="mt-7 max-w-md text-lg text-white/75 sm:text-xl">{v.tagline}</p>
              <p className="mt-7 border-l-2 border-cyan-accent pl-4">
                <span className="font-cond block text-xs text-cyan-accent">{v.priceFrom ? "Starting from" : "Price"}</span>
                <span className="font-headline mt-1 block text-3xl sm:text-4xl">{formatPrice(v)}</span>
                {v.priceNote && <span className="mt-1 block text-sm text-white/60">{v.priceNote}</span>}
              </p>
            </Reveal>
            <Reveal delay={0.12} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ButtonLink href={`/book?type=test_drive&model=${v.slug}`} size="lg">
                Book a test drive <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" />
              </ButtonLink>
              <ButtonLink href={`/book?type=quote&model=${v.slug}`} size="lg" variant="outline-light">
                Request a quote
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="container-x relative z-10 -mt-14">
        <Reveal delay={0.2}>
          <div className="cut shadow-[0_30px_60px_-30px_rgba(11,13,46,0.45)]">
            <SpecStrip items={keyStats} />
          </div>
        </Reveal>
      </div>

      {/* Sticky sub-navigation */}
      <nav aria-label={`${v.fullName} sections`} className="sticky top-[72px] z-40 mt-14 border-y border-line bg-white/90 backdrop-blur-xl">
        <div className="container-x flex h-14 items-center justify-between gap-4">
          <p className="hidden shrink-0 items-baseline gap-2 sm:flex">
            <span className="font-badge text-navy-950">{v.name}</span>
            <span className="font-cond text-xs text-muted">{v.body}</span>
          </p>
          <ul className="-mx-2 flex gap-1 overflow-x-auto">
            {subnav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="font-cond block px-3 py-2 text-xs whitespace-nowrap text-ink/60 transition-colors hover:text-kama-600">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Overview */}
      <section id="overview" className="py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Overview" title={v.tagline} lead={v.intro} />
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={v.brochure} target="_blank" className="font-cond inline-flex items-center gap-2 border-b-[1.5px] border-current pb-1 text-sm text-navy-950 hover:text-kama-600">
                <Download className="size-4" /> Download spec sheet
              </a>
              {!v.heavyT && (
                <span className="font-cond inline-flex items-center gap-2 bg-cyan-accent/15 px-3 py-2 text-xs text-navy-900">
                  <Check className="size-4" strokeWidth={2.5} /> No Heavy-T licence required
                </span>
              )}
            </div>
          </Reveal>
          {v.lifestyle && (
            <Reveal delay={0.1} className="cut relative aspect-[4/3] overflow-hidden bg-mist lg:col-span-7">
              <Image src={v.lifestyle.src} alt={v.lifestyle.alt} fill placeholder="blur" sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            </Reveal>
          )}
        </div>

        <div className="container-x mt-20">
          <ul className="grid gap-x-10 border-t-2 border-navy-950 sm:grid-cols-2 lg:grid-cols-3">
            {v.highlights.map((h, i) => {
              const Icon = featureIcons[h.icon];
              return (
                <Reveal as="li" key={h.title} delay={(i % 3) * 0.06} className={cx("border-line pt-7 pb-9", i >= 1 && "max-sm:border-t", i >= 2 && "sm:max-lg:border-t", i >= 3 && "lg:border-t")}>
                  <div className="flex items-center justify-between">
                    <span className="font-cond text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <Icon className="size-6 text-kama-600" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-headline mt-5 text-xl text-navy-950">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{h.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Real-world uses and payload examples */}
      <UseCases v={v} />
      <GasAdvantagesCompact v={v} />

      {/* Dimensions */}
      <section id="dimensions" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-28">
        <div className="blueprint absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_100%_100%,rgba(58,75,214,0.35),transparent_70%)]" />
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal className="lg:col-span-5">
            <SectionHeading dark eyebrow="Dimensions" title="Sized for the job." lead="Every bar is drawn to scale against the vehicle's overall length." />
            <dl className="mt-10 border-t border-white/15">
              {[
                ["Overall (L × W × H)", `${v.dimsFt} ft`],
                v.cargo ? [v.family === "van" ? "Cargo box (L × W × H)" : "Cargo bed (L × W × H)", `${v.cargoFt} ft`] : ["Seating", `${v.seats} seats · ${v.seatLayout}`],
                ["Gross vehicle weight", `${fmt(v.gvwKg)} kg`],
              ].map(([k, val]) => (
                <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/15 py-4">
                  <dt className="font-cond text-xs text-white/55">{k}</dt>
                  <dd className="font-headline text-lg sm:text-xl">{val}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ul className="border-t border-white/15">
              {rulers.map((r) => {
                const pct = Math.max(2, (r.mm / v.dims.l) * 100);
                return (
                  <li key={r.k} className="grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-3 border-b border-white/15 py-5">
                    <p className="font-cond text-xs text-white/60">
                      {r.k} <span className="text-white/35">· {fmt(r.mm)} mm</span>
                    </p>
                    <p className="font-headline row-span-2 text-2xl tabular-nums sm:text-3xl">{r.label}</p>
                    <div className="relative h-3">
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(to_right,rgba(255,255,255,0.18)_0_1px,transparent_1px_10%)]" />
                      <div className="absolute inset-y-0 left-0 bg-kama-600" style={{ width: `${pct}%` }}>
                        <span className="absolute inset-y-0 right-0 w-1 bg-cyan-accent" />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading layout="split" eyebrow="Gallery" title={`The ${v.fullName}, up close.`} lead="Tap any photo to view it full screen." />
          </Reveal>
          <div className="mt-12">
            <Gallery photos={v.gallery} title={v.fullName} />
          </div>
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="bg-mist py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading layout="split" eyebrow="Specifications" title="Every number that matters." lead="From the official KAMA Trinidad & Tobago spec sheet. Switch between imperial and metric." />
          </Reveal>
          <div className="mt-12">
            <SpecTable v={v} />
          </div>
        </div>
      </section>

      {/* Book */}
      <section id="book" className="py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-40">
              <SectionHeading
                eyebrow="Test drive"
                title={
                  <>
                    Feel the {v.name.replace("-", "\u2011")} <span className="text-kama-600">for yourself.</span>
                  </>
                }
                lead="Pick a showroom and a day that suits you. A KAMA consultant will call to confirm — usually within one business day."
              />
              <ul className="mt-8 border-t border-line">
                {["No obligation, no pressure", "Bring your team and your load list", "Ask about fleet & business pricing"].map((t) => (
                  <li key={t} className="flex items-center gap-3 border-b border-line py-3.5 text-navy-950">
                    <Check className="size-4 text-kama-600" strokeWidth={2.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <LeadForm defaultModel={v.slug} />
          </Reveal>
        </div>
      </section>

      {/* Sibling */}
      <section className="bg-mist py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Also consider" title={`Need ${siblingNeed}?`} />
            <ButtonLink href="/compare" variant="outline">
              Compare all models <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
          <Link href={`/models/${sibling.slug}`} className="group cut mt-10 grid overflow-hidden bg-white lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
              <Image src={sibling.card.src} alt={sibling.card.alt} fill placeholder="blur" sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-col p-7 sm:p-10 lg:col-span-5">
              <p className="font-cond text-xs text-kama-600">{sibling.tagline}</p>
              <p className="mt-3 leading-none">
                <span className="font-badge block text-4xl text-navy-950 sm:text-5xl">{sibling.name.replace("-", "‑")}</span>
                <span className="font-badge mt-2 block text-xl text-kama-600">{sibling.body}</span>
              </p>
              <dl className="mt-8 grid grid-cols-3 border-y border-line">
                {[
                  ["Payload", `${fmt(sibling.payloadKg)} kg`],
                  ["Seats", String(sibling.seats)],
                  sibling.cargoFt ? [sibling.family === "van" ? "Cargo" : "Bed", `${sibling.cargoFt.split(" × ")[0]} ft`] : ["Licence", sibling.heavyT ? "Heavy-T" : "Standard"],
                ].map(([k, val], i) => (
                  <div key={k} className={cx("py-4", i > 0 && "border-l border-line pl-4")}>
                    <dt className="font-cond text-[11px] text-muted">{k}</dt>
                    <dd className="mt-1 font-semibold text-navy-950">{val}</dd>
                  </div>
                ))}
              </dl>
              <span className="font-cond mt-auto flex items-center justify-between pt-8 text-sm text-navy-950">
                Explore the {sibling.name} {sibling.body}
                <span className="cut-tr grid size-11 place-items-center bg-kama-600 text-white">
                  <ArrowUpRight className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                </span>
              </span>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
