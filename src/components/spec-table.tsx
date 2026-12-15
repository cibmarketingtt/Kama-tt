"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import {
  equipment,
  specGroups,
  type Units,
  type Vehicle,
} from "@/lib/vehicles";
import { cx } from "./ui";

export function UnitToggle({
  units,
  onChange,
}: {
  units: Units;
  onChange: (u: Units) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Units"
      className="font-cond inline-flex border border-line bg-white p-1 text-xs"
    >
      {(["imperial", "metric"] as Units[]).map((u) => (
        <button
          key={u}
          type="button"
          role="radio"
          aria-checked={units === u}
          onClick={() => onChange(u)}
          className={cx(
            "px-4 py-2 transition-all duration-300",
            units === u
              ? "bg-navy-950 text-white"
              : "text-muted hover:text-ink",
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
    ? equipment.map((g) =>
        g.group === "Safety"
          ? { ...g, items: [...v.extraFeatures!, ...g.items] }
          : g,
      )
    : equipment;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Specification view"
          className="flex gap-6 border-b border-line"
        >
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
                "font-cond -mb-px border-b-2 py-3 text-sm transition",
                tab === k
                  ? "border-kama-600 text-navy-950"
                  : "border-transparent text-ink/50 hover:text-ink",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-6">
          {tab === "specs" && <UnitToggle units={units} onChange={setUnits} />}
          <a
            href={v.brochure}
            target="_blank"
            className="font-cond inline-flex items-center gap-2 border-b-[1.5px] border-current pb-1 text-xs text-ink hover:text-kama-600"
          >
            <Download className="size-4" /> Spec sheet PDF
          </a>
        </div>
      </div>

      {tab === "specs" ? (
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
          {groups.map((g, gi) => {
            // The last group runs full width with its rows in two columns, so the two upper tables stay level.
            const wide = gi === groups.length - 1 && groups.length % 2 === 1;
            return (
              <section
                key={g.title}
                className={cx("bg-white", wide && "lg:col-span-2")}
              >
                <h3 className="font-cond flex items-center justify-between border-t-[3px] border-navy-950 px-6 pt-5 pb-4 text-sm text-navy-950">
                  {g.title}
                </h3>
                <dl
                  className={cx(
                    "border-t border-line",
                    wide && "lg:grid lg:grid-cols-2 lg:gap-x-6",
                  )}
                >
                  {g.rows.map(([k, val]) => (
                    <div
                      key={k}
                      className={cx("grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 border-b border-line px-6 py-3.5 text-[15px] last:border-b-0", wide && g.rows.length % 2 === 0 && "lg:[&:nth-last-child(2)]:border-b-0")}
                    >
                      <dt className="text-muted">{k}</dt>
                      <dd className="font-medium text-navy-950 tabular-nums">
                        {val}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          {featureGroups.map((g) => (
            <section
              key={g.group}
              className="border-t-[3px] border-navy-950 bg-white p-6"
            >
              <h3 className="font-cond text-sm text-navy-950">{g.group}</h3>
              <ul className="mt-4 space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[15px]">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-kama-600"
                      strokeWidth={2.5}
                    />
                    {it}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      <p className="mt-6 text-sm text-muted">
        Specifications from the official KAMA Trinidad & Tobago spec sheet.
        *Features shown may vary — confirm with your sales consultant.
      </p>
    </div>
  );
}
