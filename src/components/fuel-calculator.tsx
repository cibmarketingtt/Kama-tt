"use client";

import { useId, useState } from "react";
import { Fuel } from "lucide-react";
import { Slashes, cx } from "@/components/ui";
import { fuelPrices } from "@/lib/site";

const WORK_DAYS = 26;
const money = new Intl.NumberFormat("en-TT", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const whole = new Intl.NumberFormat("en-TT", { maximumFractionDigits: 0 });
const tt = (n: number) => `TT$${money.format(n)}`;

export function FuelCalculator({
  name,
  economyKmL,
  tankL,
}: {
  name: string;
  economyKmL: number;
  tankL: number;
}) {
  const id = useId();
  const [grade, setGrade] = useState<string>(fuelPrices.grades[0].id);
  const [priceText, setPriceText] = useState(
    String(fuelPrices.grades[0].price.toFixed(2)),
  );
  const [kmPerDay, setKmPerDay] = useState(120);

  const parsed = Number.parseFloat(priceText);
  const price = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  const litresPer100 = 100 / economyKmL;
  const per100 = litresPer100 * price;
  const perKm = per100 / 100;
  const perDay = perKm * kmPerDay;
  const perMonth = perDay * WORK_DAYS;
  const tank = tankL * price;
  const range = tankL * economyKmL;

  const pickGrade = (g: (typeof fuelPrices.grades)[number]) => {
    setGrade(g.id);
    setPriceText(g.price.toFixed(2));
  };

  const stats = [
    {
      k: "Per kilometre",
      v: tt(perKm),
      sub: `${litresPer100.toFixed(2)} L per 100 km`,
    },
    { k: "Per day", v: tt(perDay), sub: `at ${kmPerDay} km a day` },
    { k: "Per month", v: tt(perMonth), sub: `${WORK_DAYS} working days` },
    {
      k: "Full tank",
      v: tt(tank),
      sub: `${tankL} L · ≈${whole.format(range)} km range`,
    },
  ];

  return (
    <div className="mt-4 grid lg:grid-cols-12">
      <div className="relative isolate overflow-hidden bg-navy-950 p-8 text-white sm:p-10 lg:col-span-4">
        <div className="blueprint absolute inset-0 -z-10" />
        <p className="eyebrow text-cyan-accent">Running costs</p>
        <h3 className="font-headline mt-5 text-2xl leading-tight sm:text-[1.7rem]">
          What the {name} costs to run
        </h3>
        <p className="mt-4 leading-relaxed text-white/70">
          Rated at {economyKmL} km/L on gasoline. Set today&apos;s pump price
          and your daily distance.
        </p>
        <p className="mt-8 border-t border-white/15 pt-6" aria-live="polite">
          <span className="font-cond block text-xs text-cyan-accent">
            Fuel cost per 100 km
          </span>
          <span className="font-headline mt-1 block text-5xl">
            {tt(per100)}
          </span>
        </p>
        <Slashes className="absolute right-8 bottom-8 hidden h-6 text-kama-600 sm:block" />
      </div>

      <div className="flex flex-col border-x border-b border-line bg-white lg:col-span-8 lg:border-t lg:border-l-0">
        <div className="grid gap-8 p-7 sm:grid-cols-2 sm:p-8">
          <fieldset>
            <legend className="label">Gasoline price (TT$ per litre)</legend>
            <div className="flex flex-wrap items-stretch gap-2">
              {fuelPrices.grades.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => pickGrade(g)}
                  aria-pressed={grade === g.id}
                  className={cx(
                    "font-cond border px-3.5 py-2.5 text-xs transition-colors",
                    grade === g.id
                      ? "border-navy-950 bg-navy-950 text-white"
                      : "border-line text-navy-950 hover:border-navy-950",
                  )}
                >
                  {g.label}
                </button>
              ))}
              <label htmlFor={`${id}-price`} className="sr-only">
                Price per litre in TT dollars
              </label>
              <div className="relative min-w-[8.5rem] flex-1">
                <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-muted">
                  TT$
                </span>
                <input
                  id={`${id}-price`}
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  value={priceText}
                  onChange={(e) => {
                    setPriceText(e.target.value);
                    const n = Number.parseFloat(e.target.value);
                    const match = fuelPrices.grades.find((g) => g.price === n);
                    setGrade(match ? match.id : "custom");
                  }}
                  className="input [appearance:textfield] py-2.5 pr-10 pl-12 font-semibold tabular-nums [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-sm text-muted">
                  /L
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs text-muted">
              Pump prices as at {fuelPrices.asOf}. Type in a different price to
              update every figure.
            </p>
          </fieldset>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor={`${id}-km`} className="label">
                Distance per day
              </label>
              <span className="font-headline text-lg text-navy-950 tabular-nums">
                {kmPerDay} km
              </span>
            </div>
            <input
              id={`${id}-km`}
              type="range"
              min={20}
              max={400}
              step={10}
              value={kmPerDay}
              onChange={(e) => setKmPerDay(Number(e.target.value))}
              className="mt-3 w-full accent-kama-600"
            />
            <div className="font-cond mt-1 flex justify-between text-[11px] text-muted">
              <span>20 km</span>
              <span>400 km</span>
            </div>
          </div>
        </div>

        <dl className="grid flex-1 grid-cols-2 gap-px border-t border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.k}
              className="flex flex-col justify-center bg-white p-5 sm:p-7"
            >
              <dt className="font-cond text-[11px] text-muted">{s.k}</dt>
              <dd className="mt-1.5">
                <span className="font-headline block text-xl text-navy-950 tabular-nums sm:text-2xl">
                  {s.v}
                </span>
                <span className="mt-1 block text-xs text-muted">{s.sub}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="flex gap-3 border-t border-line px-7 py-5 text-sm text-muted sm:px-8">
          <Fuel className="mt-0.5 size-4 shrink-0 text-kama-600" />
          <span>
            Estimates use the manufacturer&apos;s rated {economyKmL} km/L.
            Real-world use varies with load, traffic, A/C and driving style.{" "}
            Diesel costs less per litre, but fuel is only part of the picture:{" "}
            <a href="#why-gas" className="font-medium text-kama-600 underline-offset-4 hover:underline">
              see why gas costs less to own
            </a>
            .
          </span>
        </p>
      </div>
    </div>
  );
}
