import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Download } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { featureIcons } from "@/components/icons";
import { LeadForm } from "@/components/lead-form";
import { ModelCard } from "@/components/model-card";
import { Reveal } from "@/components/reveal";
import { SpecTable } from "@/components/spec-table";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { fmt, getVehicle, powertrain, vehicles } from "@/lib/vehicles";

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
  const keyStats = [
    { k: "Payload", v: `${fmt(v.payloadKg)}`, u: "kg" },
    { k: "Seats", v: String(v.seats), u: "" },
    { k: "Power", v: String(powertrain.powerHp), u: "hp" },
    v.cargo ? { k: v.family === "van" ? "Cargo length" : "Bed length", v: v.cargoFt!.split(" × ")[0], u: "ft" } : { k: "GVW", v: fmt(v.gvwKg), u: "kg" },
  ];
  const subnav = [
    ["overview", "Overview"],
    ["gallery", "Gallery"],
    ["specs", "Specifications"],
    ["book", "Test drive"],
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_0%_40%,rgba(58,75,214,0.4),transparent_70%)]">
          <div className="absolute inset-0 overflow-hidden lg:left-[36%]">
            <Image
              src={v.hero.src}
              alt={v.hero.alt}
              fill
              priority
              quality={90}
              placeholder="blur"
              sizes="(min-width: 1024px) 64vw, 100vw"
              style={{ objectPosition: v.heroPosition }}
              className="animate-kenburns object-cover"
            />
            <div className="absolute inset-0 bg-navy-950/55 lg:bg-transparent lg:bg-[linear-gradient(to_right,var(--color-navy-950)_0%,rgba(11,13,46,0.55)_16%,transparent_42%)]" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-navy-950)_0%,rgba(11,13,46,0.6)_25%,transparent_50%,transparent_80%,rgba(11,13,46,0.55)_100%)]" />
        </div>
        <div className="container-x flex flex-1 flex-col justify-end pt-36 pb-10">
          <Reveal>
            <p className="eyebrow text-cyan-accent">
              {v.family === "van" ? "KAMA Vans" : "KAMA Trucks"} · {v.code}
            </p>
            <h1 className="mt-5 leading-[0.9]">
              <span className={`font-badge block ${v.name.length > 4 ? "text-[2.75rem] sm:text-7xl lg:text-8xl" : "text-6xl sm:text-8xl lg:text-9xl"}`}>
                {v.name.replace("-", "\u2011")}
              </span>
              <span className="font-badge mt-2 inline-block rounded-lg bg-kama-600 px-4 py-1.5 text-2xl sm:text-4xl">{v.body}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl">{v.tagline}</p>
          </Reveal>
          <Reveal delay={0.12} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`/book?type=test_drive&model=${v.slug}`} size="lg">
              Book a test drive
            </ButtonLink>
            <ButtonLink href={`/book?type=quote&model=${v.slug}`} size="lg" variant="outline-light">
              Request a quote
            </ButtonLink>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-4">
              {keyStats.map((s) => (
                <div key={s.k} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-white/60">{s.k}</dt>
                  <dd className="font-headline text-3xl sm:text-4xl">
                    {s.v}
                    {s.u && <span className="ml-1 text-lg text-cyan-accent">{s.u}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Sticky sub-navigation */}
      <nav aria-label={`${v.fullName} sections`} className="sticky top-[72px] z-40 border-b border-line bg-white/90 backdrop-blur-xl">
        <div className="container-x flex h-14 items-center justify-between gap-4">
          <p className="hidden shrink-0 sm:block">
            <span className="font-badge text-navy-950">{v.name}</span> <span className="text-sm text-muted">{v.body}</span>
          </p>
          <ul className="-mx-2 flex gap-1 overflow-x-auto text-sm font-medium">
            {subnav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded-full px-3 py-2 whitespace-nowrap text-ink/70 hover:bg-mist hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Overview */}
      <section id="overview" className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading eyebrow="Overview" title={v.tagline} lead={v.intro} />
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={v.brochure} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-kama-600 hover:text-kama-600">
                <Download className="size-4" /> Download spec sheet
              </a>
              {!v.heavyT && (
                <span className="inline-flex items-center gap-2 rounded-full bg-cyan-accent/15 px-5 py-3 text-sm font-semibold text-navy-900">
                  <Check className="size-4" /> No Heavy-T licence required
                </span>
              )}
            </div>
          </Reveal>
          {v.lifestyle && (
            <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist">
              <Image src={v.lifestyle.src} alt={v.lifestyle.alt} fill placeholder="blur" sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </Reveal>
          )}
        </div>

        <div className="container-x mt-16">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {v.highlights.map((h, i) => {
              const Icon = featureIcons[h.icon];
              return (
                <Reveal as="li" key={h.title} delay={(i % 3) * 0.06} className="card-surface group p-7 transition hover:border-kama-300">
                  <span className="grid size-12 place-items-center rounded-2xl bg-kama-600 text-white transition-transform duration-500 group-hover:-rotate-6">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="font-headline mt-6 text-xl text-navy-950">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{h.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Dimensions */}
      <section className="overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading dark eyebrow="Dimensions" title="Sized for the job." lead={`Overall ${v.dimsFt} ft (L × W × H) on a ${v.wheelbaseFt} ft wheelbase, with 195 mm of ground clearance.`} />
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10">
              {[
                ["Length", `${(v.dims.l / 304.8).toFixed(2)} ft`, `${fmt(v.dims.l)} mm`],
                ["Width", `${(v.dims.w / 304.8).toFixed(2)} ft`, `${fmt(v.dims.w)} mm`],
                ["Height", `${(v.dims.h / 304.8).toFixed(2)} ft`, `${fmt(v.dims.h)} mm`],
                ["Wheelbase", `${v.wheelbaseFt} ft`, `${fmt(v.wheelbaseMm)} mm`],
                ...(v.cargo
                  ? [
                      [v.family === "van" ? "Cargo box (L × W × H)" : "Cargo bed (L × W × H)", `${v.cargoFt} ft`, `${v.cargo.l} × ${v.cargo.w} × ${v.cargo.h} mm`],
                    ]
                  : [["Seating", `${v.seats} seats`, v.seatLayout]]),
              ].map(([k, a, b], i, arr) => (
                <div key={k} className={`flex flex-col-reverse bg-navy-950 p-6 ${i === arr.length - 1 ? "col-span-2" : ""}`}>
                  <dt className="mt-1 text-sm text-white/55">
                    {k} <span className="text-white/35">· {b}</span>
                  </dt>
                  <dd className="font-headline text-2xl sm:text-3xl">{a}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Gallery" title={`The ${v.fullName}, up close.`} />
          </Reveal>
          <div className="mt-12">
            <Gallery photos={v.gallery} title={v.fullName} />
          </div>
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Specifications" title="Every number that matters." />
          </Reveal>
          <div className="mt-12">
            <SpecTable v={v} />
          </div>
        </div>
      </section>

      {/* Book */}
      <section id="book" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Test drive"
              title={
                <>
                  Feel the {v.name} <span className="text-kama-600">for yourself.</span>
                </>
              }
              lead="Pick a showroom and a day that suits you. A KAMA consultant will call to confirm — usually within one business day."
            />
            <ul className="mt-8 space-y-3 text-muted">
              {["No obligation, no pressure", "Bring your team and your load list", "Ask about fleet & business pricing"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-kama-50 text-kama-600">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <LeadForm defaultModel={v.slug} />
          </Reveal>
        </div>
      </section>

      {/* Sibling */}
      <section className="bg-mist py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="You may also like" title={`Need ${v.family === "van" ? (v.seats > 2 ? "cargo space" : "seats") : v.seats > 3 ? "a longer bed" : "more seats"}?`} />
            <Link href="/compare" className="inline-flex items-center gap-2 font-semibold text-kama-600 hover:underline">
              Compare all models <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 max-w-2xl">
            <ModelCard v={sibling} />
          </div>
        </div>
      </section>
    </>
  );
}
