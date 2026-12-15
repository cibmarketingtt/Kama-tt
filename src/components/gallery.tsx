"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Photo } from "@/lib/vehicles";
import { cx } from "./ui";

export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback((d: number) => setIndex((i) => (i + d + photos.length) % photos.length), [photos.length]);

  // Close the lightbox if Activity hides this page.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  // Bento: first image large (2×2), the rest single cells; stretch the last one to close the final row.
  const cells = 4 + photos.length - 1;
  const lastSpan = cells % 4 === 3 ? "md:col-span-2" : cells % 4 === 2 ? "md:col-span-3" : "";
  const lastSpanSm = cells % 2 === 1 ? "col-span-2" : "";
  return (
    <>
      <div className="grid grid-flow-row-dense auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4">
        {photos.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => open(i)}
            className={cx(
              "group relative overflow-hidden rounded-2xl bg-mist text-left focus-visible:outline-4",
              i === 0 && "col-span-2 row-span-2",
              i > 0 && i === photos.length - 1 && cx(lastSpanSm, lastSpan),
            )}
            aria-label={`Open photo: ${p.caption ?? p.alt}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              placeholder="blur"
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
              className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
            {p.caption && (
              <span className="absolute bottom-3 left-4 right-12 text-sm font-medium text-white">{p.caption}</span>
            )}
            <span className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
              <Expand className="size-4" />
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`${title} photo gallery`}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-navy-950/95 p-0 text-white backdrop:bg-black/60"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-4">
            <p className="text-sm text-white/70">
              {title} · {index + 1} / {photos.length}
            </p>
            <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="Close gallery">
              <X className="size-6" />
            </button>
          </div>
          <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image
              key={index}
              src={photos[index].src}
              alt={photos[index].alt}
              fill
              sizes="100vw"
              quality={90}
              className="animate-[fadein_.4s_ease-out] object-contain px-4 sm:px-20"
            />
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur hover:bg-white/20"
              aria-label="Previous photo"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur hover:bg-white/20"
              aria-label="Next photo"
            >
              <ChevronRight className="size-6" />
            </button>
          </div>
          <p className="px-5 py-4 text-center text-white/80">{photos[index].caption ?? photos[index].alt}</p>
          <div className="flex justify-center gap-2 overflow-x-auto px-5 pb-6">
            {photos.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                className={cx(
                  "relative h-14 w-20 shrink-0 overflow-hidden rounded-lg ring-2 transition",
                  i === index ? "ring-cyan-accent" : "opacity-50 ring-transparent hover:opacity-100",
                )}
              >
                <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
