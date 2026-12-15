"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { formatPrice, vehicles } from "@/lib/vehicles";
import { cx } from "./ui";

const INTERVAL = 4500;

/** Framed hero photo that cycles through every model, one clear studio shot at a time. */
export function HeroShowcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const v = vehicles[i];

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(
      () => setI((n) => (n + 1) % vehicles.length),
      INTERVAL,
    );
    return () => clearTimeout(t);
  }, [i, paused, reduce]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative">
        <div
          aria-hidden
          className="cut-lg absolute inset-0 translate-x-3 translate-y-3 bg-kama-600 sm:translate-x-4 sm:translate-y-4"
        />
        <div
          aria-hidden
          className="cut-lg absolute inset-0 translate-x-1.5 translate-y-1.5 bg-cyan-accent sm:translate-x-2 sm:translate-y-2"
        />
        <div className="cut-lg relative aspect-[16/10] overflow-hidden bg-navy-900">
          <AnimatePresence initial={false}>
            <motion.div
              key={v.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={v.card.src}
                alt={v.card.alt}
                fill
                priority={i === 0}
                quality={90}
                placeholder="blur"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(11,13,46,0.7),transparent)]" />

          <Link
            href={`/models/${v.slug}`}
            className="group absolute top-0 left-0 flex items-center gap-3 bg-navy-950/85 py-2.5 pr-4 pl-4 text-white backdrop-blur-sm transition-colors hover:bg-kama-600 sm:py-3 sm:pl-5"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={v.slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="flex items-baseline gap-2.5"
              >
                <span className="font-badge text-lg sm:text-xl">
                  {v.name.replace("-", "‑")}
                </span>
                <span className="font-cond hidden text-xs text-cyan-accent sm:inline">
                  {v.body}
                </span>
                <span className="font-cond text-xs text-white/70">
                  {formatPrice(v)}
                </span>
              </motion.span>
            </AnimatePresence>
            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </Link>
        </div>
      </div>

      <div
        className="relative mt-7 grid grid-cols-4 gap-2 sm:mt-8 sm:gap-3"
        role="group"
        aria-label="Choose a model to show"
      >
        {vehicles.map((m, n) => (
          <button
            key={m.slug}
            type="button"
            onClick={() => setI(n)}
            aria-pressed={n === i}
            className="group text-left"
          >
            <span className="relative block h-[3px] overflow-hidden bg-white/20">
              {n === i && (
                <motion.span
                  key={`${m.slug}-${paused || reduce ? "hold" : "run"}`}
                  className="absolute inset-y-0 left-0 bg-cyan-accent"
                  initial={{ width: paused || reduce ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: paused || reduce ? 0 : INTERVAL / 1000,
                    ease: "linear",
                  }}
                />
              )}
            </span>
            <span
              className={cx(
                "font-cond mt-2.5 block truncate text-[11px] transition-colors sm:text-xs",
                n === i
                  ? "text-white"
                  : "text-white/50 group-hover:text-white/80",
              )}
            >
              {m.name} <span className="hidden sm:inline">{m.body}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
