import { FuelCalculator } from "@/components/fuel-calculator";
import { Reveal } from "@/components/reveal";
import { SectionHeading, Slashes, cx } from "@/components/ui";
import { useCases } from "@/lib/use-cases";
import { fmt, powertrain, type Vehicle } from "@/lib/vehicles";

const roundBudget = (kg: number) =>
  kg >= 500 ? Math.round(kg / 100) * 100 : Math.round(kg / 10) * 10;

export function UseCases({ v }: { v: Vehicle }) {
  const content = useCases[v.slug];
  if (!content) return null;
  const { load } = content;

  return (
    <section id="uses" className="bg-mist py-24 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            layout="split"
            eyebrow="Put it to work"
            title={content.title}
            lead={content.lead}
          />
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.cases.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal
                as="li"
                key={c.title}
                delay={(i % 3) * 0.06}
                className="flex flex-col border border-line bg-white p-6 sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="cut-tr grid size-12 place-items-center bg-kama-600 text-white">
                    <Icon className="size-6" strokeWidth={1.7} />
                  </span>
                  <span className="font-cond text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-headline mt-6 text-xl text-navy-950">
                  {c.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
                <div className="mt-auto pt-6">
                  <p className="font-cond border-t border-line pt-4 text-[11px] text-kama-600">
                    Ideal for
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-navy-950">
                    {c.who.join(" · ")}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ul>

        {v.family === "van" ? (
          <Reveal>
            <FuelCalculator
              name={v.name}
              economyKmL={powertrain.economyKmL}
              tankL={powertrain.fuelTankL}
            />
          </Reveal>
        ) : (
          load && (
            <Reveal className="mt-4 grid lg:grid-cols-12">
              <div className="relative isolate overflow-hidden bg-navy-950 p-8 text-white sm:p-10 lg:col-span-4">
                <div className="blueprint absolute inset-0 -z-10" />
                <p className="eyebrow text-cyan-accent">Payload in practice</p>
                <h3 className="font-headline mt-5 text-2xl leading-tight sm:text-[1.7rem]">
                  {load.heading}
                </h3>
                <p className="mt-4 leading-relaxed text-white/70">
                  {load.note}
                </p>
                <p className="mt-8 border-t border-white/15 pt-6">
                  <span className="font-cond block text-xs text-cyan-accent">
                    Left for cargo
                  </span>
                  <span className="font-headline mt-1 block text-5xl">
                    ≈{fmt(roundBudget(load.budgetKg))}
                    <span className="ml-1.5 text-xl text-cyan-accent">kg</span>
                  </span>
                </p>
                <Slashes className="absolute right-8 bottom-8 hidden h-6 text-kama-600 sm:block" />
              </div>

              <div className="flex flex-col justify-between border-x border-b border-line bg-white lg:col-span-8 lg:border-t lg:border-l-0">
                <dl
                  className={cx(
                    "grid flex-1 gap-px bg-line",
                    load.items.length === 3 && "sm:grid-cols-3",
                    load.items.length === 4 && "grid-cols-2",
                    load.items.length > 4 && "grid-cols-2 lg:grid-cols-3",
                  )}
                >
                  {load.items.map((it) => (
                    <div
                      key={it.item}
                      className="flex flex-col justify-center bg-white p-5 sm:p-8"
                    >
                      <dt className="font-headline text-3xl text-navy-950 sm:text-4xl">
                        {it.qty}
                      </dt>
                      <dd className="mt-2">
                        <span className="block font-semibold text-navy-950">
                          {it.item}
                        </span>
                        <span className="font-cond mt-1 block text-xs text-muted">
                          {it.each}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t border-line px-7 py-5 text-sm text-muted sm:px-8">
                  Approximate, based on typical weights. Payload covers everyone
                  and everything on board. Always secure your load and stay
                  within the rated {fmt(v.payloadKg)} kg payload.
                </p>
              </div>
            </Reveal>
          )
        )}
      </div>
    </section>
  );
}
