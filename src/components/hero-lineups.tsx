"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cx } from "./ui";

export type HeroSlide = {
  img: StaticImageData;
  alt: string;
  label: string;
  models: string;
  href: string;
};

const INTERVAL = 5500;

/** Wide framed photo on the home hero that alternates between the van and truck line-ups. */
export function HeroLineups({ slides }: { slides: HeroSlide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const s = slides[i];

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused, reduce, slides.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative">
        <div aria-hidden className="cut-lg absolute inset-0 translate-x-3 translate-y-3 bg-kama-600 sm:translate-x-4 sm:translate-y-4" />
        <div aria-hidden className="cut-lg absolute inset-0 translate-x-1.5 translate-y-1.5 bg-cyan-accent sm:translate-x-2 sm:translate-y-2" />
        <div className="cut-lg relative aspect-[5/2] overflow-hidden bg-navy-900">
          <AnimatePresence initial={false}>
            <motion.div
              key={s.label}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={s.img}
                alt={s.alt}
                fill
                priority={i === 0}
                quality={90}
                placeholder="blur"
                sizes="(min-width: 1320px) 1240px, 100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <Link
            href={s.href}
            className="group absolute top-0 left-0 flex items-center gap-3 bg-navy-950/85 px-4 py-2.5 text-white backdrop-blur-sm transition-colors hover:bg-kama-600 sm:px-5 sm:py-3"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={s.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="flex items-baseline gap-3"
              >
                <span className="font-badge text-lg sm:text-xl">{s.label}</span>
                <span className="font-cond hidden text-xs text-cyan-accent sm:inline">{s.models}</span>
              </motion.span>
            </AnimatePresence>
            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </Link>
        </div>
      </div>

      <div className="mt-7 flex gap-3 sm:mt-8" role="group" aria-label="Choose which line-up to show">
        {slides.map((m, n) => (
          <button
            key={m.label}
            type="button"
            onClick={() => setI(n)}
            aria-pressed={n === i}
            className="group w-28 text-left sm:w-36"
          >
            <span className="relative block h-[3px] overflow-hidden bg-white/20">
              {n === i && (
                <motion.span
                  key={`${m.label}-${paused || reduce ? "hold" : "run"}`}
                  className="absolute inset-y-0 left-0 bg-cyan-accent"
                  initial={{ width: paused || reduce ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: paused || reduce ? 0 : INTERVAL / 1000, ease: "linear" }}
                />
              )}
            </span>
            <span
              className={cx(
                "font-cond mt-2.5 block text-xs transition-colors",
                n === i ? "text-white" : "text-white/50 group-hover:text-white/80",
              )}
            >
              {m.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
