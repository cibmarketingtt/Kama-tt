"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import { equipment, specGroups, type Units, type Vehicle } from "@/lib/vehicles";
import { cx } from "./ui";

export function UnitToggle({ units, onChange }: { units: Units; onChange: (u: Units) => void }) {
  return (
    <div role="radiogroup" aria-label="Units" className="inline-flex rounded-full bg-mist p-1 text-sm font-medium">
      {(["imperial", "metric"] as Units[]).map((u) => (
        <button
          key={u}
          type="button"
          role="radio"
          aria-checked={units === u}
          onClick={() => onChange(u)}
          className={cx(
            "rounded-full px-4 py-2 transition-all duration-300",
            units === u ? "bg-white text-navy-950 shadow-sm" : "text-muted hover:text-ink",
          )}
        >
          {u === "imperial" ? "Feet / lb" : "Metric"}
        </button>
      ))}
    </div>
  );
}

export function SpecTable({ v }: { v: Vehicle }) {
  const [units, setUnits] = useState<Units>("imperial");
  const [tab, setTab] = useState<"specs" | "features">("specs");
  const groups = specGroups(v, units);
  const featureGroups = v.extraFeatures
    ? equipment.map((g) => (g.group === "Safety" ? { ...g, items: [...v.extraFeatures!, ...g.items] } : g))
    : equipment;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Specification view" className="flex gap-2">
          {(
            [
              ["specs", "Technical specs"],
              ["features", "Standard features"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={cx(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition",
                tab === k ? "bg-navy-950 text-white" : "bg-mist text-ink/70 hover:text-ink",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {tab === "specs" && <UnitToggle units={units} onChange={setUnits} />}
          <a
            href={v.brochure}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink hover:border-kama-600 hover:text-kama-600"
          >
            <Download className="size-4" /> Spec sheet PDF
          </a>
        </div>
      </div>

      {tab === "specs" ? (
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          {groups.map((g, gi) => (
            <section key={g.title} className={cx("card-surface overflow-hidden", gi === 0 && "lg:row-span-2")}>
              <h3 className="border-b border-line bg-navy-950 px-6 py-4 text-sm font-semibold tracking-wider text-white uppercase">
                {g.title}
              </h3>
              <dl className="divide-y divide-line">
                {g.rows.map(([k, val]) => (
                  <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 px-6 py-3.5 text-[15px]">
                    <dt className="text-muted">{k}</dt>
                    <dd className="font-medium text-navy-950 tabular-nums">{val}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          {featureGroups.map((g) => (
            <section key={g.group} className="card-surface p-6">
              <h3 className="text-sm font-semibold tracking-wider text-kama-600 uppercase">{g.group}</h3>
              <ul className="mt-4 space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[15px]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-kama-600 text-white">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      <p className="mt-6 text-sm text-muted">
        Specifications from the official KAMA Trinidad & Tobago spec sheet. *Features shown may vary — confirm with your sales consultant.
      </p>
    </div>
  );
}
