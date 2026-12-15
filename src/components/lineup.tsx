"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { fmt, formatPrice, vehicles } from "@/lib/vehicles";
import { buttonClass, cx } from "./ui";

/** Showroom-style model selector: pick a model on the left, see it on the stage. */
export function Lineup() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const v = vehicles[active];

  const onKey = (e: KeyboardEvent) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + vehicles.length) % vehicles.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const stats = [
    { k: "Payload", v: fmt(v.payloadKg), u: "kg" },
    { k: "Seats", v: String(v.seats), u: "" },
    v.cargoFt
      ? {
          k: v.family === "van" ? "Cargo length" : "Bed length",
          v: v.cargoFt.split(" × ")[0],
          u: "ft",
        }
      : { k: "GVW", v: fmt(v.gvwKg), u: "kg" },
    { k: v.priceFrom ? "Starting from" : "Price", v: formatPrice(v), u: "" },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      {/* Selector */}
      <div className="flex min-w-0 flex-col lg:col-span-4">
        <div
          role="tablist"
          aria-label="KAMA models"
          aria-orientation="vertical"
          onKeyDown={onKey}
          className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
        >
          {vehicles.map((m, i) => {
            const selected = i === active;
            const firstOfFamily =
              i === 0 || vehicles[i - 1].family !== m.family;
            return (
              <div key={m.slug} className="contents lg:block">
                {firstOfFamily && (
                  <p
                    aria-hidden
                    className={cx(
                      "font-cond hidden pb-3 text-xs text-muted lg:block",
                      i > 0 && "pt-8",
                    )}
                  >
                    {m.family === "van" ? "Vans" : "Trucks"}
                  </p>
                )}
                <button
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`lineup-tab-${m.slug}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="lineup-stage"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cx(
                    "group relative shrink-0 snap-start text-left transition-colors duration-300",
                    // mobile: chips
                    "min-w-[46%] border px-4 py-3 sm:min-w-[30%]",
                    selected
                      ? "border-navy-950 bg-navy-950 text-white"
                      : "border-line bg-white text-navy-950",
                    // desktop: rows
                    "lg:grid lg:w-full lg:min-w-0 lg:grid-cols-[2.25rem_1fr_auto] lg:items-center lg:border-0 lg:border-t lg:bg-transparent lg:px-0 lg:py-5",
                    selected
                      ? "lg:border-navy-950 lg:text-navy-950"
                      : "lg:border-line lg:text-navy-950/45 lg:hover:text-navy-950",
                  )}
                >
                  <span className="font-cond hidden text-xs lg:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="block">
                    <span className="font-badge block text-lg leading-none lg:text-[1.75rem]">
                      {m.name}
                    </span>
                    <span className="font-cond mt-1.5 block text-[11px] opacity-80 lg:text-xs">
                      {m.body}
                    </span>
                  </span>
                  <span
                    className={cx(
                      "hidden size-10 place-items-center transition-all duration-500 ease-out-expo lg:grid",
                      selected
                        ? "cut-tr bg-kama-600 text-white"
                        : "-translate-x-2 text-navy-950/0 group-hover:translate-x-0 group-hover:text-navy-950/40",
                    )}
                  >
                    <ArrowRight className="size-5" />
                  </span>
                  {selected && (
                    <motion.span
                      layoutId="lineup-bar"
                      className="absolute -top-px left-0 hidden h-[3px] w-24 bg-kama-600 lg:block"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 40,
                      }}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-auto hidden border-t-2 border-navy-950 pt-6 lg:block">
          <p className="font-cond text-xs text-muted">
            Every model, as standard
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-navy-950">
            {[
              "1.6L · 120 hp petrol",
              "Factory A/C",
              "CarPlay & Android Auto",
              "Reversing camera",
              "ABS brakes",
              "Full-size spare",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="size-1.5 shrink-0 -skew-x-12 bg-kama-600" />{" "}
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stage */}
      <div
        id="lineup-stage"
        role="tabpanel"
        aria-labelledby={`lineup-tab-${v.slug}`}
        className="min-w-0 lg:col-span-8"
      >
        <div className="cut-lg relative aspect-[4/3] overflow-hidden bg-navy-950 sm:aspect-[16/10]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={v.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={v.card.src}
                alt={v.card.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 60vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(11,13,46,0.9)_0%,rgba(11,13,46,0.45)_30%,transparent_55%),linear-gradient(to_right,rgba(11,13,46,0.55)_0%,transparent_45%)]" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-8">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={v.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-cond hidden text-sm text-cyan-accent sm:block">
                  {v.tagline}
                </p>
                <p className="mt-2 leading-[0.9]">
                  <span className="font-badge block text-5xl sm:text-7xl">
                    {v.name.replace("-", "‑")}
                  </span>
                  <span className="font-badge mt-1 inline-block -skew-x-12 bg-kama-600 px-2.5 py-1 text-base sm:text-xl">
                    <span className="inline-block skew-x-12">{v.body}</span>
                  </span>
                </p>
              </motion.div>
            </AnimatePresence>
            {!v.heavyT && (
              <span className="font-cond hidden shrink-0 bg-cyan-accent px-3 py-1.5 text-xs text-navy-950 sm:block">
                No Heavy-T licence
              </span>
            )}
          </div>
        </div>

        <div className="mt-px grid grid-cols-2 border-b border-line sm:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.k}
              className={cx(
                "py-5 pr-4",
                i > 0 && "sm:border-l sm:border-line sm:pl-5",
                i % 2 === 1 && "border-l border-line pl-5",
                i > 1 && "border-t border-line sm:border-t-0",
              )}
            >
              <p className="font-cond text-[11px] text-muted">{s.k}</p>
              <p className="font-headline mt-1.5 text-2xl text-navy-950">
                {s.v}
                {s.u && (
                  <span className="ml-1 text-sm text-kama-600">{s.u}</span>
                )}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            href={`/models/${v.slug}`}
            className={buttonClass("primary", "lg")}
          >
            Explore {v.name} {v.body}{" "}
            <ArrowUpRight className="size-5 transition-transform group-hover/btn:rotate-45" />
          </Link>
          <Link
            href={`/book?type=test_drive&model=${v.slug}`}
            className={buttonClass("outline", "lg")}
          >
            Book a test drive
          </Link>
        </div>
      </div>
    </div>
  );
}
