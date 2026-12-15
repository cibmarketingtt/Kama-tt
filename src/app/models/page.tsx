import type { Metadata } from "next";
import { ModelCard } from "@/components/model-card";
import { Reveal } from "@/components/reveal";
import { HeroShowcase } from "@/components/hero-showcase";
import { ButtonLink } from "@/components/ui";
import { vehicles } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Models — Vans & Trucks",
  description:
    "Explore the KAMA light commercial range in Trinidad & Tobago: S7 Panel Van, SP7 12-seat Passenger Van, V-Series 3400 Single Cab and Double Cab trucks.",
};

export default function ModelsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div className="blueprint absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(60%_70%_at_0%_10%,rgba(58,75,214,0.4),transparent_70%),radial-gradient(50%_60%_at_100%_90%,rgba(34,211,238,0.12),transparent_70%)]" />
        <div className="container-x grid items-center gap-x-12 gap-y-12 pt-28 pb-20 sm:pt-36 lg:grid-cols-12 lg:pt-40 lg:pb-24">
          <div className="lg:col-span-5">
            <p className="eyebrow text-cyan-accent">The KAMA range</p>
            <h1 className="font-headline mt-6 text-[2.5rem] leading-[1] text-balance sm:text-6xl lg:text-[min(3.6vw,3.5rem)]">
              The most affordable light commercial vehicles <span className="text-cyan-accent">are here.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Two vans. Two trucks. One proven 120 hp 1.6L gasoline engine, factory A/C, Apple CarPlay &amp; Android Auto and a
              reversing camera — standard on every model.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ButtonLink href="#vans" variant="light">Vans</ButtonLink>
              <ButtonLink href="#trucks" variant="outline-light">Trucks</ButtonLink>
              <ButtonLink href="/compare" variant="outline-light">Compare all</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <HeroShowcase />
          </div>
        </div>
      </section>

      {(["van", "truck"] as const).map((fam) => (
        <section key={fam} id={fam === "van" ? "vans" : "trucks"} className={fam === "truck" ? "bg-mist py-20" : "py-20"}>
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{fam === "van" ? "Light commercial vans" : "Light commercial trucks"}</p>
                <h2 className="font-badge mt-4 text-4xl text-navy-950 sm:text-5xl">{fam === "van" ? "Vans" : "Trucks"}</h2>
              </div>
              <p className="max-w-md border-line text-muted lg:border-l lg:pl-8">
                {fam === "van"
                  ? "Panel van for cargo, passenger van for people — the same 5.27 m footprint and 3,450 mm wheelbase."
                  : "Single Cab for maximum bed length, Double Cab for crew and cargo — both rated for 1,500 kg."}
              </p>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {vehicles
                .filter((v) => v.family === fam)
                .map((v, i) => (
                  <Reveal as="li" key={v.slug} delay={i * 0.08}>
                    <ModelCard v={v} priority={fam === "van"} index={vehicles.indexOf(v) + 1} />
                  </Reveal>
                ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
