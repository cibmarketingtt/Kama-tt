import type { Metadata } from "next";
import heroImg from "@/assets/images/vans-lineup.jpg";
import Image from "next/image";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { ButtonLink, PageHero } from "@/components/ui";
import { fmt, formatPrice, powertrain, vehicles, type Vehicle } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Compare models",
  description: "Compare KAMA light commercial vehicles: the S7 Panel Van, SP7 Passenger Van and V-Series 3400 Single & Double Cab side by side.",
};

type Row = { label: string; get: (v: Vehicle) => React.ReactNode; best?: (v: Vehicle) => boolean };

const yes = <Check className="mx-auto size-5 text-kama-600" strokeWidth={2.5} aria-label="Yes" />;
const no = <Minus className="mx-auto size-5 text-muted" aria-label="No" />;

const lowestPrice = Math.min(...vehicles.map((v) => v.price));

const groups: { title: string; rows: Row[] }[] = [
  {
    title: "Price",
    rows: [
      {
        label: "Price (TT$)",
        get: (v) => (
          <>
            {v.priceFrom && "From "}
            {formatPrice(v)}
            {v.priceNote && <span className="mt-0.5 block text-xs font-normal text-muted">{v.priceNote}</span>}
          </>
        ),
        best: (v) => v.price === lowestPrice,
      },
    ],
  },
  {
    title: "Capacity",
    rows: [
      { label: "Seating capacity", get: (v) => v.seats, best: (v) => v.seats === Math.max(...vehicles.map((x) => x.seats)) },
      { label: "Seat layout", get: (v) => v.seatLayout },
      { label: "Payload", get: (v) => `${fmt(v.payloadKg)} kg`, best: (v) => v.payloadKg === 1500 },
      { label: "Cargo area (L × W × H)", get: (v) => (v.cargoFt ? `${v.cargoFt} ft` : "—") },
      { label: "Gross vehicle weight", get: (v) => `${fmt(v.gvwKg)} kg` },
      { label: "Curb weight", get: (v) => `${fmt(v.curbKg)} kg` },
      { label: "Heavy-T licence required", get: (v) => (v.heavyT ? "Yes" : "No"), best: (v) => !v.heavyT },
    ],
  },
  {
    title: "Dimensions",
    rows: [
      { label: "Overall (L × W × H)", get: (v) => `${v.dimsFt} ft` },
      { label: "Length", get: (v) => `${fmt(v.dims.l)} mm` },
      { label: "Wheelbase", get: (v) => `${fmt(v.wheelbaseMm)} mm` },
      { label: "Ground clearance", get: () => `${powertrain.groundClearanceMm} mm` },
    ],
  },
  {
    title: "Powertrain",
    rows: [
      { label: "Engine", get: () => "1.6L gasoline (1,597 cc)" },
      { label: "Power / torque", get: () => `${powertrain.powerHp} hp / ${powertrain.torqueNm} N·m` },
      { label: "Transmission", get: () => "5-speed manual" },
      { label: "Fuel economy", get: () => `${powertrain.economyKmL} km/L` },
      { label: "Fuel tank", get: () => `${powertrain.fuelTankL} L` },
      { label: "Drive", get: () => "Rear-wheel drive (4×2)" },
    ],
  },
  {
    title: "Equipment",
    rows: [
      { label: "Air conditioning", get: () => yes },
      { label: "Apple CarPlay & Android Auto", get: () => yes },
      { label: "Reversing camera", get: () => yes },
      { label: "Front & rear parking sensors", get: (v) => (v.slug === "sp7-passenger-van" ? yes : no) },
      { label: "ABS", get: () => yes },
      { label: "Power windows & central locking", get: () => yes },
      { label: "Full-size spare", get: () => yes },
    ],
  },
];

export default function ComparePage() {
  return (
    <>
      <PageHero
        image={heroImg}
        imagePosition="50% 50%"
        eyebrow="Compare"
        title="Find the KAMA that fits your business."
        lead="Every KAMA is a light commercial vehicle with the same proven 120 hp 1.6L gasoline engine and core equipment. Here's how the four models differ."
      />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[860px] table-fixed border-separate border-spacing-0 text-[15px]">
              <caption className="sr-only">KAMA model comparison</caption>
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 w-[22%] bg-white" />
                  {vehicles.map((v) => (
                    <th key={v.slug} scope="col" className="px-3 pb-6 align-bottom font-normal">
                      <Link href={`/models/${v.slug}`} className="group block">
                        <span className="cut-sm relative block aspect-[16/10] overflow-hidden bg-mist">
                          <Image src={v.card.src} alt={v.card.alt} fill sizes="240px" placeholder="blur" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        </span>
                        <span className="font-badge mt-4 block text-xl leading-none text-navy-950">{v.name}</span>
                        <span className="font-cond mt-1.5 block text-xs text-kama-600">{v.body}</span>
                      </Link>
                      <ButtonLink href={`/book?type=test_drive&model=${v.slug}`} size="sm" className="mt-4 w-full">
                        Test drive
                      </ButtonLink>
                    </th>
                  ))}
                </tr>
              </thead>
              {groups.map((g) => (
                <tbody key={g.title}>
                  <tr>
                    <th colSpan={5} scope="colgroup" className="font-cond sticky left-0 bg-white pt-10 pb-3 text-left text-sm text-navy-950">
                      {g.title}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="group">
                      <th scope="row" className="sticky left-0 z-10 border-t border-line bg-white py-4 pr-4 text-left font-normal text-muted group-hover:bg-mist">
                        {r.label}
                      </th>
                      {vehicles.map((v) => (
                        <td
                          key={v.slug}
                          className={`border-t border-line px-3 py-4 text-center font-medium tabular-nums group-hover:bg-mist ${r.best?.(v) ? "text-kama-600" : "text-navy-950"}`}
                        >
                          {r.get(v)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="mt-8 text-sm text-muted">
            Source: official KAMA Trinidad & Tobago spec sheets. *Features shown may vary.
          </p>
        </div>
      </section>
    </>
  );
}
