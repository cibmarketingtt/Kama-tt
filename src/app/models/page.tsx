import type { Metadata } from "next";
import heroImg from "@/assets/images/trucks-lineup.jpg";
import { ModelCard } from "@/components/model-card";
import { Reveal } from "@/components/reveal";
import { ButtonLink, PageHero } from "@/components/ui";
import { vehicles } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Models — Vans & Trucks",
  description:
    "Explore the KAMA range in Trinidad & Tobago: S7 Panel Van, SP7 14-seat Passenger Van, V-Series 3400 Single Cab and Double Cab trucks.",
};

export default function ModelsPage() {
  return (
    <>
      <PageHero
        image={heroImg}
        imagePosition="40% 50%"
        eyebrow="The KAMA range"
        title={
          <>
            The most affordable commercial vehicles <span className="text-cyan-accent">are here.</span>
          </>
        }
        lead="Two vans. Two trucks. One proven 120 hp 1.6L petrol powertrain, factory A/C, Apple CarPlay & Android Auto and a reversing camera — standard on every model."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
          <ButtonLink href="#vans" variant="light">Vans</ButtonLink>
          <ButtonLink href="#trucks" variant="outline-light">Trucks</ButtonLink>
          <ButtonLink href="/compare" variant="outline-light">Compare all</ButtonLink>
        </div>
      </PageHero>

      {(["van", "truck"] as const).map((fam) => (
        <section key={fam} id={fam === "van" ? "vans" : "trucks"} className={fam === "truck" ? "bg-mist py-20" : "py-20"}>
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{fam === "van" ? "Light-duty vans" : "Light trucks"}</p>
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
