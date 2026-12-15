import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Fuel,
  MapPin,
  Phone,
  ShieldCheck,
  Snowflake,
  SquareParking,
  Wrench,
} from "lucide-react";
import cargoImg from "@/assets/images/s7-rear-doors-open.jpg";
import seatingImg from "@/assets/images/sp7-seat-rows.jpg";
import coastImg from "@/assets/images/v3400-double-cab-coast.jpg";
import vansImg from "@/assets/images/vans-lineup.jpg";
import trucksImg from "@/assets/images/trucks-lineup.jpg";
import sp7Img from "@/assets/images/sp7-studio.jpg";
import doubleCabImg from "@/assets/images/v3400-double-studio.jpg";
import { GasAdvantages } from "@/components/gas-advantages";
import { HeroLineups } from "@/components/hero-lineups";
import { Lineup } from "@/components/lineup";
import { Reveal } from "@/components/reveal";
import {
  ButtonLink,
  SectionHeading,
  Slashes,
  SpecStrip,
} from "@/components/ui";
import { locations, mapsUrl } from "@/lib/site";

// Brand marks: Apple logo and Android Auto logo (paths from Simple Icons, CC0).
const appleLogo =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
const androidAutoLogo =
  "M12 0c-.6 0-1.11.32-1.39.8L.48 18.4a1.6 1.6 0 0 0 1.39 2.4h2l7.7-13.58.43-.77 8.13 14.35h2a1.6 1.6 0 0 0 1.39-2.4L13.39.8A1.6 1.6 0 0 0 12 0zm0 7.47l-9.07 16 .54.53L12 20.8l8.53 3.2.54-.53z";

export default function Home() {
  return (
    <>
      <Hero />
      <Range />
      <GasAdvantages />
      <BuiltForBusiness />
      <CrewBanner />
      <WhyKama />
      <Showrooms />
    </>
  );
}

function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div className="blueprint absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(55%_60%_at_0%_0%,rgba(58,75,214,0.45),transparent_70%),radial-gradient(45%_50%_at_100%_100%,rgba(34,211,238,0.14),transparent_70%)]" />
        {/* Brand slashes, top right */}
        <Slashes className="absolute top-20 -right-16 -z-10 hidden h-64 w-auto text-kama-600/15 lg:block" />

        <div className="container-x pt-28 pb-24 sm:pt-32 lg:pt-32 lg:pb-28">
          <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h1 className="text-[2.6rem] leading-[0.95] uppercase sm:text-6xl lg:text-[min(3.5vw,3.6rem)] lg:whitespace-nowrap">
                <span className="font-headline block">Your customers</span>
                <span className="font-badge mt-3 inline-block -skew-x-12 bg-kama-600 px-3 pt-1 pb-2 sm:px-5">
                  <span className="inline-block skew-x-12">Depend on you.</span>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10">
              <p className="font-headline text-xl uppercase sm:text-2xl">
                You can depend on KAMA<span className="text-cyan-accent">.</span>
              </p>
              <p className="mt-3 max-w-md text-base text-white/70 sm:text-lg">
                Reliable, affordable light commercial vans and trucks — built to work as hard as
                you do, and backed by Southern Sales across Trinidad and Tobago.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                <ButtonLink href="/models" size="lg">
                  Explore the range{" "}
                  <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" />
                </ButtonLink>
                <ButtonLink
                  href="/book?type=test_drive"
                  size="lg"
                  variant="outline-light"
                >
                  Book a test drive
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="mt-10 lg:mt-12">
            <HeroLineups
              slides={[
                {
                  img: vansImg,
                  alt: "KAMA S7 Panel Van and SP7 Passenger Van parked by the sea",
                  label: "Vans",
                  models: "S7 Panel · SP7 Passenger",
                  href: "/models#vans",
                },
                {
                  img: trucksImg,
                  alt: "KAMA V-Series 3400 Single Cab and Double Cab in front of a warehouse",
                  label: "Trucks",
                  models: "V-Series 3400 Single · Double Cab",
                  href: "/models#trucks",
                },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* Spec strip overlaps the hero edge */}
      <div className="container-x relative z-10 -mt-14">
        <Reveal delay={0.3}>
          <div className="cut relative shadow-[0_30px_60px_-30px_rgba(11,13,46,0.45)]">
            <SpecStrip
              items={[
                { k: "1.6L gasoline engine", v: "120", u: "hp" },
                { k: "Payload capacity", v: "1,500", u: "kg" },
                { k: "Seats in the SP7", v: "12" },
                { k: "Fuel economy", v: "12.1", u: "km/L" },
              ]}
            />
          </div>
        </Reveal>
      </div>
    </>
  );
}

function Range() {
  return (
    <section
      className="relative pt-20 pb-24 sm:pt-28 sm:pb-32"
      aria-labelledby="range-title"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            layout="split"
            eyebrow="The range"
            title={<span id="range-title">Four models. One job: work.</span>}
            lead="Two vans and two trucks: light commercial vehicles on one proven 1.6L gasoline engine, with the cabin tech you'd expect in a car."
            aside={
              <ButtonLink href="/compare" variant="outline">
                Compare all models <ArrowRight className="size-4" />
              </ButtonLink>
            }
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <Lineup />
        </Reveal>
      </div>
    </section>
  );
}

function BuiltForBusiness() {
  const standard = [
    {
      Icon: Snowflake,
      t: "Factory air conditioning",
      d: "Plus power windows and central locking.",
    },
    { Icon: Camera, t: "Reversing camera", d: "On the MP5 multimedia screen." },
    {
      Icon: ShieldCheck,
      t: "ABS anti-lock brakes",
      d: "With side anti-collision bars.",
    },
    {
      Icon: SquareParking,
      t: "Front & rear fog lamps",
      d: "For early starts and tropical downpours.",
    },
    {
      Icon: Fuel,
      t: "12.1 km/L",
      d: "From a 60 L tank — fewer stops on long routes.",
    },
    {
      Icon: Wrench,
      t: "Full-size spare",
      d: "Simple, proven mechanicals keep costs low.",
    },
  ];
  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            layout="split"
            eyebrow="Built for business"
            title="Everything your business needs. Nothing it doesn't."
            lead="Standard across the range — no option packs, no surprises. Just the kit that keeps a working day moving."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <Reveal className="cut relative isolate min-h-[420px] overflow-hidden text-white lg:col-span-7 lg:min-h-[560px]">
            <Image
              src={cargoImg}
              alt="S7 Panel Van rear doors open to a clean, square cargo bay"
              fill
              placeholder="blur"
              sizes="(min-width:1024px) 58vw, 100vw"
              className="-z-10 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(11,13,46,0.92)_0%,rgba(11,13,46,0.4)_35%,transparent_60%)]" />
            <div className="flex h-full flex-col justify-end p-7 sm:p-10">
              <p className="font-cond text-xs text-cyan-accent sm:text-sm">
                S7 Panel Van · Cargo box
              </p>
              <p className="font-headline mt-3 text-3xl sm:text-5xl">
                9.51 × 5.09 × 4.43
                <span className="ml-1.5 text-xl text-cyan-accent sm:text-2xl">
                  ft
                </span>
              </p>
              <p className="mt-3 max-w-md text-white/75">
                Vertical 50/50 split rear doors and a sliding side door — load
                from the back or the kerb.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="flex flex-col bg-white p-7 sm:p-10 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <p className="font-cond text-xs text-muted">
                Standard on every KAMA
              </p>
              <Slashes className="h-3.5 w-auto text-kama-600" />
            </div>
            <ul className="mt-4 flex flex-1 flex-col justify-between divide-y divide-line">
              {standard.map(({ Icon, t, d }) => (
                <li
                  key={t}
                  className="grid grid-cols-[2rem_1fr] items-start gap-3 py-4"
                >
                  <Icon
                    className="mt-0.5 size-5 text-kama-600"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="font-semibold text-navy-950">{t}</p>
                    <p className="mt-0.5 text-sm text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="cut relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden bg-white p-7 lg:col-span-4">
            <div className="blueprint-light absolute inset-0 -z-10" />
            <p className="font-cond text-xs text-kama-600">Every model</p>
            <ul className="my-7 grid gap-3.5" aria-label="Works with Apple CarPlay and Android Auto">
              <li className="flex items-center gap-4">
                <span className="cut-sm grid size-14 shrink-0 place-items-center bg-black text-white">
                  <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
                    <path d={appleLogo} />
                  </svg>
                </span>
                <span className="text-[1.65rem] leading-none font-semibold tracking-tight text-black">
                  CarPlay
                </span>
              </li>
              <li className="flex items-center gap-4">
                <span className="cut-sm grid size-14 shrink-0 place-items-center bg-[#3DDC84] text-navy-950">
                  <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
                    <path d={androidAutoLogo} />
                  </svg>
                </span>
                <span className="text-[1.65rem] leading-none font-semibold tracking-tight text-[#202124]">
                  Android Auto
                </span>
              </li>
            </ul>
            <div>
              <p className="font-headline text-2xl text-navy-950">Your phone, on the dash.</p>
              <p className="mt-1.5 text-sm text-muted">
                Maps, calls and music on the MP5 touchscreen, with Apple CarPlay and Android Auto.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.06}
            className="cut relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden bg-navy-950 p-7 text-white lg:col-span-4"
          >
            <div className="blueprint absolute inset-0 -z-10" />
            <Slashes className="absolute -right-6 -bottom-4 -z-10 h-48 w-auto text-kama-600/60" />
            <p className="font-cond text-xs text-cyan-accent">Payload</p>
            <div>
              <p className="font-headline text-7xl leading-none">
                1,500
                <span className="ml-1.5 text-2xl text-cyan-accent">kg</span>
              </p>
              <p className="mt-3 text-white/70">
                Light commercial capacity in the S7 Panel Van and both V-Series 3400 trucks
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.12}
            className="cut relative isolate min-h-[300px] overflow-hidden text-white lg:col-span-4"
          >
            <Image
              src={seatingImg}
              alt="Rows of passenger seats inside the SP7 Passenger Van"
              fill
              placeholder="blur"
              sizes="(min-width:1024px) 33vw, 100vw"
              className="-z-10 object-cover object-[center_40%]"
            />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(11,13,46,0.9)_0%,rgba(11,13,46,0.35)_32%,transparent_55%)]" />
            <div className="flex h-full flex-col justify-end p-7">
              <p className="font-cond text-xs text-cyan-accent">
                SP7 Passenger Van
              </p>
              <p className="font-headline mt-2 text-2xl">
                12 seats. No Heavy-T.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CrewBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src={coastImg}
          alt="KAMA V-Series 3400 Double Cab hauling equipment along a Caribbean coastal road"
          fill
          placeholder="blur"
          sizes="100vw"
          quality={90}
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,13,46,0.94)_0%,rgba(11,13,46,0.75)_35%,rgba(11,13,46,0.1)_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,13,46,0.6)_0%,transparent_30%)] max-lg:bg-navy-950/55" />
      </div>
      <div className="container-x flex min-h-[680px] flex-col justify-center py-24">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-cyan-accent">V-Series 3400 Double Cab</p>
          <h2 className="font-headline mt-6 text-[2.5rem] leading-[0.98] uppercase sm:text-[3.4rem]">
            Carries the crew<span className="text-cyan-accent">.</span>
            <br />
            Hauls the load<span className="text-cyan-accent">.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Tools and equipment in the bed, the whole crew comfortable inside. Six
            seats, four doors and a 1,500 kg payload.
          </p>
          <dl className="mt-8 grid max-w-xl grid-cols-3 border-y border-white/15">
            {[
              ["Seats", "6"],
              ["Payload", "1,500 kg"],
              ["Bed length", "9.84 ft"],
            ].map(([k, val], i) => (
              <div
                key={k}
                className={
                  i > 0 ? "border-l border-white/15 py-4 pl-4" : "py-4"
                }
              >
                <dt className="font-cond text-[11px] text-white/55">{k}</dt>
                <dd className="font-headline mt-1 text-xl sm:text-2xl">
                  {val}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ButtonLink
              href="/models/v-series-3400-double-cab"
              size="lg"
              variant="light"
            >
              Explore Double Cab{" "}
              <ArrowUpRight className="size-5 transition-transform group-hover/btn:rotate-45" />
            </ButtonLink>
            <ButtonLink
              href="/book?type=test_drive&model=v-series-3400-double-cab"
              size="lg"
              variant="outline-light"
            >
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
    <section id="why-kama" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Why KAMA</p>
          <p className="font-headline mt-6 max-w-6xl text-[1.9rem] leading-[1.08] text-balance text-navy-950 sm:text-5xl lg:text-[3.4rem]">
            One of China&apos;s leading commercial vehicle makers,{" "}
            <span className="text-kama-600">
              trusted in more than 80 countries
            </span>{" "}
            — and backed here at home by Southern Sales.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {[
            {
              img: sp7Img,
              alt: "KAMA SP7 Passenger Van, front three-quarter view",
              label: "Vans",
              sub: "S7 Panel · SP7 Passenger",
              href: "/models#vans",
            },
            {
              img: doubleCabImg,
              alt: "KAMA V-Series 3400 Double Cab, front three-quarter view",
              label: "Trucks",
              sub: "V-Series 3400 Single · Double Cab",
              href: "/models#trucks",
            },
          ].map((t, i) => (
            <Reveal key={t.label} delay={i * 0.08}>
              <Link href={t.href} className="group cut relative block bg-navy-950 text-white">
                <span className="relative block aspect-[16/10] overflow-hidden bg-mist">
                  <Image
                    src={t.img}
                    alt={t.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width:768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex items-center justify-between gap-4 p-5 sm:px-7 sm:py-6">
                  <span>
                    <span className="font-badge block text-3xl sm:text-4xl">{t.label}</span>
                    <span className="font-cond mt-1 block text-xs text-white/70">{t.sub}</span>
                  </span>
                  <span className="cut-tr grid size-11 shrink-0 place-items-center bg-white text-navy-950 transition-colors group-hover:bg-kama-600 group-hover:text-white">
                    <ArrowUpRight className="size-5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-6">
            <p>
              KAMA has earned global trust for durable, high-performance
              commercial vehicles, each engineered for efficiency, endurance and
              value. Here, the range is built around light commercial vans and
              trucks, sized for the way local businesses work.
            </p>
            <p>
              In Trinidad and Tobago, every KAMA is sold and serviced by
              Southern Sales & Service Company Limited, with showrooms in San
              Fernando and Port of Spain and a dealer partner in Tobago.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <dl className="grid grid-cols-3 border-t-2 border-navy-950">
              {[
                { v: "80+", k: "Countries" },
                { v: "3", k: "T&T locations" },
                { v: "4", k: "Models in T&T" },
              ].map(({ v, k }, i) => (
                <div
                  key={k}
                  className={`flex flex-col-reverse pt-5 ${i > 0 ? "border-l border-line pl-5" : ""}`}
                >
                  <dt className="font-cond mt-2 text-xs text-muted">{k}</dt>
                  <dd className="font-headline text-5xl leading-none text-navy-950 sm:text-6xl">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Showrooms() {
  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className="container-x">
        <div className="cut-lg relative isolate overflow-hidden bg-navy-950 px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="blueprint absolute inset-0 -z-10" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_100%_100%,rgba(58,75,214,0.55),transparent_70%)]" />
          <Slashes className="absolute top-1/2 right-[-3%] -z-10 hidden h-[130%] w-auto -translate-y-1/2 text-white/[0.04] lg:block" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-cyan-accent">Test drive</p>
              <h2 className="font-headline mt-5 text-[2.25rem] leading-[1] uppercase sm:text-6xl">
                Drive it before you decide
                <span className="text-cyan-accent">.</span>
              </h2>
              <p className="mt-5 max-w-lg text-white/70">
                Book a test drive in San Fernando, Port of Spain or Tobago.
                Bring your crew and your load list — we&apos;ll help you pick
                the right KAMA.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 lg:col-span-5 lg:justify-end">
              <ButtonLink
                href="/book?type=test_drive"
                size="lg"
                variant="light"
              >
                Book a test drive{" "}
                <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" />
              </ButtonLink>
              <ButtonLink
                href="/book?type=quote"
                size="lg"
                variant="outline-light"
              >
                Request a quote
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {locations.map((l, i) => (
            <Reveal
              key={l.id}
              delay={i * 0.06}
              className="flex flex-col bg-white p-7 sm:p-8"
            >
              <div className="flex items-baseline justify-between border-b border-line pb-4">
                <p className="font-cond text-xs text-kama-600">
                  {l.label}
                </p>
                <p className="font-cond text-xs text-muted">
                  {String(i + 1).padStart(2, "0")}
                </p>
              </div>
              <h3 className="font-headline mt-5 text-2xl text-navy-950 sm:text-[1.75rem]">
                {l.name}
              </h3>
              <p className="mt-2 text-muted">{l.address.join(", ")}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
                <a
                  href={`tel:${l.tel}`}
                  className="font-cond cut-tr inline-flex h-11 items-center gap-2 bg-kama-600 px-4 text-sm text-white transition-colors hover:bg-kama-700"
                >
                  <Phone className="size-4" /> {l.phone}
                </a>
                <a
                  href={mapsUrl(l.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-cond inline-flex items-center gap-2 text-sm text-navy-950 hover:text-kama-600"
                >
                  <MapPin className="size-4" /> Directions
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
