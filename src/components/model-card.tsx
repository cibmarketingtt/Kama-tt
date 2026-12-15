import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fmt, formatPrice, type Vehicle } from "@/lib/vehicles";

export function ModelCard({ v, priority, index }: { v: Vehicle; priority?: boolean; index?: number }) {
  const stats = [
    { k: "Payload", v: `${fmt(v.payloadKg)} kg` },
    { k: "Seats", v: String(v.seats) },
    v.cargoFt
      ? { k: v.family === "van" ? "Cargo length" : "Bed length", v: `${v.cargoFt.split(" × ")[0]} ft` }
      : { k: "Licence", v: v.heavyT ? "Heavy-T" : "Standard" },
  ];
  return (
    <article className="group relative flex h-full flex-col bg-white">
      <div className="cut relative aspect-[16/10] overflow-hidden bg-mist">
        <Image
          src={v.card.src}
          alt={v.card.alt}
          fill
          priority={priority}
          placeholder="blur"
          sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
        />
        {!v.heavyT && (
          <span className="font-cond absolute top-4 left-4 bg-cyan-accent px-2.5 py-1 text-[11px] text-navy-950">No Heavy-T licence</span>
        )}
      </div>
      <div className="flex flex-1 flex-col border-x border-b border-line p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-cond text-xs text-kama-600">{v.tagline}</p>
          {index !== undefined && <p className="font-cond text-xs text-muted">{String(index).padStart(2, "0")}</p>}
        </div>
        <h3 className="mt-3 leading-none">
          <Link href={`/models/${v.slug}`} className="after:absolute after:inset-0">
            <span className="font-badge text-3xl text-navy-950 sm:text-[2.1rem]">{v.name.replace("-", "‑")}</span>
            <span className="font-badge ml-2 text-lg text-kama-600 sm:text-xl">{v.body}</span>
          </Link>
        </h3>
        <dl className="mt-6 grid grid-cols-3 border-y border-line">
          {stats.map((s, i) => (
            <div key={s.k} className={i > 0 ? "border-l border-line py-3.5 pl-4" : "py-3.5"}>
              <dt className="font-cond text-[11px] text-muted">{s.k}</dt>
              <dd className="mt-1 text-[15px] font-semibold text-navy-950">{s.v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex items-center justify-between pt-6">
          <p>
            <span className="font-cond block text-[11px] text-muted">{v.priceFrom ? "Starting from" : "Price"}</span>
            <span className="font-headline mt-0.5 block text-2xl text-navy-950 transition-colors group-hover:text-kama-600">{formatPrice(v)}</span>
          </p>
          <span className="cut-tr grid size-11 place-items-center bg-kama-600 text-white">
            <ArrowUpRight className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
          </span>
        </div>
      </div>
    </article>
  );
}
