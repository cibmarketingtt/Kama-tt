import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading, Slashes } from "@/components/ui";
import { gasAdvantages, rightSized } from "@/lib/gas";
import { fmt, type Vehicle } from "@/lib/vehicles";

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Home page: the full gas-vs-diesel story on navy. */
export function GasAdvantages() {
  return (
    <section id="why-gas" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
      <div className="blueprint absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_0%_100%,rgba(58,75,214,0.35),transparent_70%)]" />

      <div className="container-x grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-cyan-accent">Gas vs diesel</p>
            <h2 className="font-headline mt-6 text-[2.2rem] leading-[1.02] text-balance sm:text-5xl">
              <span className="text-white/55">Diesel may be cheaper at the pump.</span>{" "}
              <span className="text-cyan-accent">Gas is cheaper to own.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Every KAMA runs on a proven 1.6L gasoline engine. For light commercial work, that&apos;s the smarter
              business decision, from the day you buy to the day you sell.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="cut relative isolate mt-10 overflow-hidden bg-kama-600 p-7 sm:p-8">
            <Slashes className="absolute -right-4 -bottom-6 -z-10 h-36 w-auto text-white/10" />
            <p className="font-headline text-xl leading-snug sm:text-2xl">{rightSized.title}</p>
            <p className="mt-3 leading-relaxed text-white/85">{rightSized.text}</p>
          </Reveal>

          <Reveal delay={0.15} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ButtonLink href="/models/s7-panel-van#uses" variant="light">
              Work out your fuel costs <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="/models" variant="outline-light">
              Explore the range
            </ButtonLink>
          </Reveal>
        </div>

        <ol className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
          {gasAdvantages.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 0.05}
              className="grid grid-cols-[3rem_1fr] gap-x-5 py-7 sm:grid-cols-[4.5rem_3rem_1fr] sm:items-start sm:gap-x-6"
            >
              <span className="font-headline text-3xl leading-none text-cyan-accent sm:text-4xl">{num(i)}</span>
              <span className="cut-tr hidden size-12 place-items-center bg-white/10 text-cyan-accent sm:grid">
                <Icon className="size-6" strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="font-headline text-xl sm:text-2xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const sizedFor: Record<string, string> = {
  "s7-panel-van": "everyday deliveries, stock runs and trade work",
  "sp7-passenger-van": "moving staff, guests and passengers every day",
  "v-series-3400-single-cab": "everyday hauling, supplies and produce",
  "v-series-3400-double-cab": "moving a crew and its gear together",
};

/** Model pages: the same five advantages, compact, with a note sized to the vehicle. */
export function GasAdvantagesCompact({ v }: { v: Vehicle }) {
  return (
    <section id="why-gas" className="py-24 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            layout="split"
            eyebrow="Why gas"
            title="Cheaper at the pump isn't cheaper to own."
            lead={`Diesel may cost less per litre, but the ${v.name}'s 1.6L gasoline engine wins where it counts for a business.`}
          />
        </Reveal>

        <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {gasAdvantages.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.05} className="flex flex-col bg-white p-6 sm:p-7">
              <div className="flex items-start justify-between">
                <span className="cut-tr grid size-11 place-items-center bg-kama-600 text-white">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <span className="font-cond text-xs text-muted">{num(i)}</span>
              </div>
              <h3 className="font-headline mt-6 text-lg leading-snug text-navy-950">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="cut relative isolate mt-4 flex flex-col gap-6 overflow-hidden bg-navy-950 p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="blueprint absolute inset-0 -z-10" />
          <div className="max-w-3xl">
            <p className="eyebrow text-cyan-accent">Light commercial, by design</p>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              The {v.fullName} is built for {sizedFor[v.slug] ?? "everyday business work"}, with up to{" "}
              <span className="font-semibold text-white">{fmt(v.payloadKg)} kg</span> of payload. Work on that scale
              doesn&apos;t call for a big, heavy diesel engine, so you don&apos;t have to pay to buy, carry and maintain one.
            </p>
          </div>
          <ButtonLink href={`/book?type=quote&model=${v.slug}`} variant="light" className="shrink-0">
            Get a quote <ArrowRight className="size-4" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
