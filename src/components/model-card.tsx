import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fmt, type Vehicle } from "@/lib/vehicles";

export function ModelCard({ v, priority }: { v: Vehicle; priority?: boolean }) {
  const stats = [
    { k: "Payload", v: `${fmt(v.payloadKg)} kg` },
    { k: "Seats", v: String(v.seats) },
    v.cargoFt
      ? { k: v.family === "van" ? "Cargo length" : "Bed length", v: `${v.cargoFt.split(" × ")[0]} ft` }
      : { k: "Licence", v: v.heavyT ? "Heavy-T" : "No Heavy-T" },
  ];
  return (
    <article className="group card-surface relative flex h-full flex-col overflow-hidden transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(29,30,135,0.45)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        <Image
          src={v.card.src}
          alt={v.card.alt}
          fill
          priority={priority}
          placeholder="blur"
          sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy-900 backdrop-blur">
          {v.family === "van" ? "Van" : "Truck"}
        </span>
        {!v.heavyT && (
          <span className="absolute top-4 right-4 rounded-full bg-cyan-accent px-3 py-1 text-xs font-semibold text-navy-950">
            No Heavy-T licence
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-sm font-medium text-kama-600">{v.tagline}</p>
        <h3 className="mt-2 leading-none">
          <Link href={`/models/${v.slug}`} className="after:absolute after:inset-0">
            <span className="font-badge text-3xl text-navy-950 sm:text-[2.1rem]">{v.name}</span>
            <span className="font-badge ml-2 text-lg text-kama-600 sm:text-xl">{v.body}</span>
          </Link>
        </h3>
        <dl className="mt-6 grid grid-cols-3 divide-x divide-line rounded-2xl bg-mist py-3">
          {stats.map((s) => (
            <div key={s.k} className="px-3 text-center">
              <dt className="text-[11px] font-medium tracking-wide text-muted uppercase">{s.k}</dt>
              <dd className="mt-1 text-[15px] font-semibold text-navy-950">{s.v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex items-center justify-between pt-1">
          <span className="text-sm font-semibold text-navy-950">Explore {v.name}</span>
          <span className="grid size-10 place-items-center rounded-full bg-kama-600 text-white transition-transform duration-500 ease-out-expo group-hover:rotate-45">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
      </div>
    </article>
  );
}
