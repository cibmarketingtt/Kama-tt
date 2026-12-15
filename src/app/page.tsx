import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Fuel, MapPin, Phone, ShieldCheck, Snowflake, Wrench } from "lucide-react";
import heroImg from "@/assets/images/s7-trinidad-highway.jpg";
import cargoImg from "@/assets/images/s7-rear-doors-open.jpg";
import steeringImg from "@/assets/images/steering-wheel.jpg";
import seatingImg from "@/assets/images/sp7-seating.jpg";
import coastImg from "@/assets/images/v3400-double-cab-coast.jpg";
import vansImg from "@/assets/images/vans-lineup.jpg";
import trucksImg from "@/assets/images/trucks-lineup.jpg";
import { ModelCard } from "@/components/model-card";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { locations, mapsUrl } from "@/lib/site";
import { vehicles } from "@/lib/vehicles";

export default function Home() {
  return (
    <>
      <Hero />
      <Range />
      <Marquee />
      <BuiltForBusiness />
      <CrewBanner />
      <WhyKama />
      <Showrooms />
    </>
  );
}

function Hero() {
  const stats = [
    { v: "120 hp", k: "1.6L petrol engine" },
    { v: "1,500 kg", k: "Payload capacity" },
    { v: "Up to 14", k: "Seats (SP7)" },
    { v: "12.1 km/L", k: "Fuel economy" },
  ];
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_0%_30%,rgba(58,75,214,0.45),transparent_70%)]">
        <div className="absolute inset-0 overflow-hidden lg:left-[34%]">
          <Image
            src={heroImg}
            alt="KAMA S7 Panel Van driving on a highway in Trinidad"
            fill
            priority
            quality={90}
            placeholder="blur"
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="animate-kenburns object-cover object-[60%_center] lg:object-[30%_center]"
          />
          <div className="absolute inset-0 bg-navy-950/60 lg:bg-transparent lg:bg-[linear-gradient(to_right,var(--color-navy-950)_0%,rgba(11,13,46,0.55)_16%,transparent_42%)]" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-navy-950)_0%,rgba(11,13,46,0.55)_22%,transparent_45%,transparent_80%,rgba(11,13,46,0.55)_100%)]" />
      </div>

      <div className="container-x flex flex-1 flex-col justify-center pt-32 pb-10">
        <Reveal>
          <p className="eyebrow text-cyan-accent">Commercial vehicles · Trinidad & Tobago</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-headline mt-6 text-[2.6rem] leading-[0.98] uppercase sm:text-7xl lg:text-[5.5rem]">
            Your customers
            <br />
            <span className="mt-2 inline-block bg-white px-3 pb-1 text-transparent sm:px-4">
              <span className="bg-gradient-to-r from-navy-800 via-kama-600 to-cyan-accent bg-clip-text">Depend on you.</span>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="font-headline mt-6 text-2xl uppercase sm:text-4xl">
            You can depend on KAMA<span className="text-cyan-accent">.</span>
          </p>
          <p className="mt-5 max-w-xl text-base text-white/75 sm:text-lg">
            Reliable & affordable vans and trucks — built to work as hard as you do, backed by Southern Sales across Trinidad
            and Tobago.
          </p>
        </Reveal>
        <Reveal delay={0.24} className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/models" size="lg">
            Explore the range <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" />
          </ButtonLink>
          <ButtonLink href="/book?type=test_drive" size="lg" variant="outline-light">
            Book a test drive
          </ButtonLink>
        </Reveal>
      </div>

      <div className="container-x pb-8">
        <Reveal delay={0.32}>
          <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.07] backdrop-blur-xl md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.k}
                className={`px-5 py-5 sm:px-7 sm:py-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""} border-white/10`}
              >
                <dt className="sr-only">{s.k}</dt>
                <dd>
                  <span className="font-headline block text-2xl sm:text-3xl">{s.v}</span>
                  <span className="mt-1 block text-xs text-white/60 sm:text-sm">{s.k}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Range() {
  return (
    <section className="relative py-20 sm:py-28" aria-labelledby="range-title">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="The range"
              title={<span id="range-title">Work-ready commercial vehicles.</span>}
              lead="KAMA Commercial Vehicles are built to serve your business — four models, one tough 1.6L powertrain, and standard tech you'd expect in a car."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/compare" variant="outline">
              Compare models <ArrowRight className="size-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10">
          {[
            { label: "Vans", sub: "S7 Panel Van & SP7 Passenger Van", list: vehicles.filter((v) => v.family === "van") },
            { label: "Trucks", sub: "V-Series 3400 Single & Double Cab", list: vehicles.filter((v) => v.family === "truck") },
          ].map((g) => (
            <div key={g.label}>
              <div className="mb-5 flex items-baseline gap-3">
                <h3 className="font-badge text-xl text-navy-950">{g.label}</h3>
                <span className="text-sm text-muted">{g.sub}</span>
              </div>
              <ul className="grid gap-6 md:grid-cols-2">
                {g.list.map((v, i) => (
                  <Reveal as="li" key={v.slug} delay={i * 0.08}>
                    <ModelCard v={v} />
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Crew in.", "Load up.", "Move out.", "Maximum volume.", "Real-world deliveries.", "Built for real work."];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden bg-kama-600 py-5 text-white" aria-hidden>
      <div className="flex w-max animate-marquee gap-10">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="font-badge flex items-center gap-10 text-2xl whitespace-nowrap sm:text-3xl">
            {w} <span className="size-2.5 rounded-full bg-cyan-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

function BuiltForBusiness() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Built for business"
            title="Everything your business needs. Nothing it doesn't."
            lead="Standard across the range: factory A/C, smartphone integration, a reversing camera and ABS — at a price that keeps your fleet working for you."
          />
        </Reveal>

        <div className="mt-14 grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-6 lg:grid-cols-12">
          <Reveal className="relative isolate overflow-hidden rounded-3xl text-white md:col-span-6 md:row-span-2 lg:col-span-7">
            <Image src={cargoImg} alt="S7 Panel Van rear doors open to a clean, square cargo bay" fill placeholder="blur" sizes="(min-width:1024px) 58vw, 100vw" className="-z-10 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
            <div className="flex h-full min-h-[420px] flex-col justify-end p-7 sm:p-9">
              <p className="text-sm font-semibold tracking-wider text-cyan-accent uppercase">S7 Panel Van</p>
              <p className="font-headline mt-2 text-3xl sm:text-4xl">9.51 × 5.09 × 4.43 ft cargo box</p>
              <p className="mt-3 max-w-md text-white/75">Vertical 50/50 split rear doors and a sliding side door — load from the back or the kerb.</p>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="relative isolate overflow-hidden rounded-3xl text-white md:col-span-3 lg:col-span-5">
            <Image src={steeringImg} alt="KAMA steering wheel and instrument cluster" fill placeholder="blur" sizes="(min-width:1024px) 40vw, 50vw" className="-z-10 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-navy-950/10" />
            <div className="flex h-full flex-col justify-end p-7">
              <p className="font-headline text-2xl">Apple CarPlay & Android Auto</p>
              <p className="mt-1 text-white/75">MP5 multimedia with reversing camera</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-between rounded-3xl bg-navy-950 p-7 text-white md:col-span-3 lg:col-span-5">
            <p className="text-sm font-semibold tracking-wider text-white/60 uppercase">Payload</p>
            <div>
              <p className="font-headline text-6xl">
                1,500<span className="ml-1 text-2xl text-cyan-accent">kg</span>
              </p>
              <p className="mt-2 text-white/70">S7 Panel Van and V-Series 3400 trucks</p>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="relative isolate overflow-hidden rounded-3xl text-white md:col-span-3 lg:col-span-4">
            <Image src={seatingImg} alt="SP7 passenger seating" fill placeholder="blur" sizes="(min-width:1024px) 33vw, 50vw" className="-z-10 object-cover object-[center_75%]" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
            <div className="flex h-full flex-col justify-end p-7">
              <p className="font-headline text-2xl">14 seats. No Heavy-T.</p>
              <p className="mt-1 text-white/75">SP7 Passenger Van — 2,810 kg GVW</p>
            </div>
          </Reveal>

          {[
            { Icon: Fuel, t: "12.1 km/L", d: "Petrol efficiency with a 60 L tank for long routes." },
            { Icon: Snowflake, t: "Factory A/C", d: "Cool cabins, power windows and central locking as standard." },
            { Icon: ShieldCheck, t: "ABS & more", d: "Fog lamps front & rear, anti-collision bars, 3-point belts." },
            { Icon: Wrench, t: "Low running costs", d: "Simple, proven mechanicals and a full-size spare tyre." },
          ].map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={0.05 * i} className="card-surface flex flex-col justify-between p-7 md:col-span-3 lg:col-span-2">
              <span className="grid size-12 place-items-center rounded-2xl bg-kama-50 text-kama-600">
                <Icon className="size-6" />
              </span>
              <div className="mt-8">
                <p className="font-headline text-xl text-navy-950">{t}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CrewBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 -z-10">
        <Image src={coastImg} alt="KAMA V-Series 3400 Double Cab hauling equipment along a Caribbean coastal road" fill placeholder="blur" sizes="100vw" quality={90} className="object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/50 to-transparent" />
      </div>
      <div className="container-x flex min-h-[640px] flex-col justify-center py-24">
        <Reveal className="max-w-xl">
          <p className="eyebrow text-cyan-accent">V-Series 3400 Double Cab</p>
          <h2 className="font-headline mt-5 text-4xl leading-[1.02] uppercase sm:text-6xl">
            Carries the crew<span className="text-cyan-accent">.</span>
            <br />
            Hauls the load<span className="text-cyan-accent">.</span>
          </h2>
          <p className="mt-6 text-lg text-white/75">
            Designed to haul heavy equipment in the bed while comfortably accommodating the crew inside. Six seats, four doors,
            1,500 kg payload.
          </p>
          <ul className="mt-6 grid gap-2 text-white/85 sm:grid-cols-2">
            {["Powerful performance under full load", "Stable handling at highway speeds", "Reliable on coastal roads", "Designed for real work"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm">
                <span className="size-1.5 rounded-full bg-cyan-accent" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/models/v-series-3400-double-cab" size="lg" variant="light">
              Explore Double Cab <ArrowRight className="size-5" />
            </ButtonLink>
            <ButtonLink href="/book?type=test_drive&model=v-series-3400-double-cab" size="lg" variant="outline-light">
              Test drive it
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhyKama() {
  return (
    <section id="why-kama" className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Why KAMA"
            title={
              <>
                Built on strength, reliability <span className="text-kama-600">& innovation.</span>
              </>
            }
          />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              As one of China&apos;s leading commercial vehicle manufacturers, KAMA has earned global trust for delivering durable,
              high-performance trucks that keep businesses moving.
            </p>
            <p>
              With a presence in over 80 countries, KAMA&apos;s lineup ranges from light-duty transporters to heavy-duty workhorses —
              each engineered for efficiency, endurance and value.
            </p>
            <p className="font-semibold text-navy-950">KAMA — powering industries, building economies, and moving the world forward.</p>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {[
              { v: "80+", k: "Countries" },
              { v: "3", k: "T&T showrooms" },
              { v: "4", k: "Models in T&T" },
            ].map(({ v, k }) => (
              <div key={k} className="flex flex-col-reverse border-l-2 border-kama-600 pl-4">
                <dt className="mt-1 text-sm text-muted">{k}</dt>
                <dd className="font-headline text-4xl text-navy-950">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={vansImg} alt="KAMA S7 Panel Van and SP7 Passenger Van" fill placeholder="blur" sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -left-4 w-[62%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl sm:-left-10">
            <div className="relative aspect-[16/10]">
              <Image src={trucksImg} alt="KAMA V-Series 3400 Single and Double Cab" fill placeholder="blur" sizes="40vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Showrooms() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-800 px-6 py-14 text-white sm:px-14 sm:py-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_100%_at_100%_0%,rgba(46,197,245,0.35),transparent_60%),radial-gradient(60%_80%_at_0%_100%,rgba(58,75,214,0.7),transparent_60%)]" />
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="font-headline text-3xl leading-tight uppercase sm:text-5xl">
                Drive it before
                <br /> you decide<span className="text-cyan-accent">.</span>
              </h2>
              <p className="mt-4 max-w-lg text-white/75">
                Book a test drive at San Fernando, Port of Spain or Tobago. Bring your crew, bring your load list — we&apos;ll
                help you pick the right KAMA.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href="/book?type=test_drive" size="lg" variant="light">
                Book a test drive
              </ButtonLink>
              <ButtonLink href="/book?type=quote" size="lg" variant="outline-light">
                Request a quote
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {locations.map((l, i) => (
            <Reveal key={l.id} delay={i * 0.06} className="card-surface flex flex-col p-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-kama-600 uppercase">{l.label}</p>
              <h3 className="font-headline mt-3 text-2xl text-navy-950">{l.name}</h3>
              <p className="mt-2 text-muted">{l.address.join(", ")}</p>
              {l.note && <p className="mt-1 text-sm text-muted">{l.note}</p>}
              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                <a href={`tel:${l.tel}`} className="inline-flex items-center gap-2 rounded-full bg-kama-600 px-4 py-2 text-sm font-semibold text-white hover:bg-kama-700">
                  <Phone className="size-4" /> {l.phone}
                </a>
                <a href={mapsUrl(l.mapsQuery)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-kama-600 hover:text-kama-600">
                  <MapPin className="size-4" /> Directions
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          Prefer to talk? <Link href="/contact" className="font-semibold text-kama-600 hover:underline">See all contact options</Link>
        </p>
      </div>
    </section>
  );
}
