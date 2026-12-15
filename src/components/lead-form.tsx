"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CalendarDays, CircleCheck, FileText, LoaderCircle, Phone, Wrench } from "lucide-react";
import {
  CONTACT_PREFS,
  leadTypeNouns,
  PURCHASE_PLANS,
  TIMEFRAMES,
  TIME_SLOTS,
  leadSchema,
  leadTypeLabels,
  type LeadType,
} from "@/lib/lead-schema";
import { locations, type Location } from "@/lib/site";
import { vehicles } from "@/lib/vehicles";
import { buttonClass, cx } from "./ui";

type Errors = Partial<Record<string, string>>;

const typeMeta: Record<LeadType, { icon: typeof CalendarDays; blurb: string; cta: string }> = {
  test_drive: { icon: CalendarDays, blurb: "Get behind the wheel", cta: "Request my test drive" },
  quote: { icon: FileText, blurb: "Pricing & fleet offers", cta: "Get my quote" },
  service: { icon: Wrench, blurb: "Maintenance & repairs", cta: "Request a service booking" },
};

function Field({
  label,
  name,
  error,
  children,
  className,
  optional,
}: {
  label: string;
  name: string;
  error?: string;
  children: ReactNode;
  className?: string;
  optional?: boolean;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-[13px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function LeadForm({
  defaultType = "test_drive",
  defaultModel = "",
  lockType = false,
}: {
  defaultType?: LeadType;
  defaultModel?: string;
  lockType?: boolean;
}) {
  const [type, setType] = useState<LeadType>(defaultType);
  const [model, setModel] = useState(defaultModel);
  const [location, setLocation] = useState<Location["id"] | "">("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [result, setResult] = useState<{ id: string; name: string; loc?: Location } | null>(null);
  const startedAt = useRef<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const meta = typeMeta[type];
  const inv = (n: string) => (errors[n] ? { "aria-invalid": true, "aria-describedby": `${n}-error` } : {});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw: Record<string, unknown> = Object.fromEntries(fd.entries());
    const payload = {
      ...raw,
      type,
      model,
      location,
      consent: fd.get("consent") === "on",
      quantity: raw.quantity ? Number(raw.quantity) : undefined,
      startedAt: startedAt.current ?? undefined,
      sourceUrl: window.location.href,
    };
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const fe = parsed.error.flatten().fieldErrors as Record<string, string[] | undefined>;
      const next: Errors = {};
      for (const [k, v] of Object.entries(fe)) if (v?.[0]) next[k] = v[0];
      setErrors(next);
      const first = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"], #${first}-group`)?.focus();
      formRef.current?.querySelector(`#${first}-group, [name="${first}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setErrors({});
    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.issues) {
          const next: Errors = {};
          for (const [k, v] of Object.entries(data.issues as Record<string, string[]>)) if (v?.[0]) next[k] = v[0];
          setErrors(next);
        }
        setServerMsg(data.message || "Something went wrong. Please try again or call us.");
        setStatus("error");
        return;
      }
      setResult({ id: data.id, name: String(raw.firstName ?? ""), loc: locations.find((l) => l.id === location) });
      setStatus("done");
    } catch {
      setServerMsg("Network error — please check your connection or call your nearest branch.");
      setStatus("error");
    }
  }

  if (status === "done" && result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-surface p-8 text-center sm:p-12"
        role="status"
      >
        <CircleCheck className="mx-auto size-14 text-kama-600" strokeWidth={1.5} />
        <h3 className="font-headline mt-5 text-3xl text-navy-950">Thank you, {result.name}!</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Your {leadTypeNouns[type]} has been sent to our {result.loc?.name} team. A KAMA consultant will
          contact you shortly to confirm.
        </p>
        <p className="mt-4 text-sm text-muted">
          Reference: <span className="font-mono font-medium text-ink">{result.id}</span>
        </p>
        {result.loc && (
          <a href={`tel:${result.loc.tel}`} className={buttonClass("outline", "md", "mt-8")}>
            <Phone className="size-4" /> Need us sooner? {result.loc.phone}
          </a>
        )}
        <div>
          <button
            type="button"
            className="mt-4 text-sm font-semibold text-kama-600 hover:underline"
            onClick={() => {
              setStatus("idle");
              setResult(null);
            }}
          >
            Submit another request
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      onFocus={() => {
        startedAt.current ??= Date.now();
      }}
      className="card-surface p-5 sm:p-8"
    >
      {/* 1 — request type */}
      {!lockType && (
        <fieldset>
          <legend className="label">What can we help with?</legend>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {(Object.keys(typeMeta) as LeadType[]).map((t) => {
              const Icon = typeMeta[t].icon;
              const active = t === type;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setType(t)}
                  className={cx(
                    "rounded-2xl border p-3 text-left transition-all duration-300 sm:p-4",
                    active ? "border-kama-600 bg-kama-50 shadow-[inset_0_0_0_1px_var(--color-kama-600)]" : "border-line hover:border-kama-300",
                  )}
                >
                  <Icon className={cx("size-5", active ? "text-kama-600" : "text-muted")} />
                  <span className="mt-2 block text-[13px] leading-tight font-semibold sm:text-[15px]">{leadTypeLabels[t]}</span>
                  <span className="mt-0.5 hidden text-xs text-muted sm:block">{typeMeta[t].blurb}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* 2 — model */}
      <fieldset className={cx(!lockType && "mt-7")} id="model-group" tabIndex={-1}>
        <legend className="label">{type === "service" ? "Your KAMA model" : "Choose a model"}</legend>
        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {vehicles.map((v) => {
            const active = model === v.slug;
            return (
              <label
                key={v.slug}
                className={cx(
                  "group relative cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300",
                  active ? "border-kama-600 shadow-[inset_0_0_0_1px_var(--color-kama-600)]" : "border-line hover:border-kama-300",
                )}
              >
                <input
                  type="radio"
                  name="model"
                  value={v.slug}
                  checked={active}
                  onChange={() => setModel(v.slug)}
                  className="peer sr-only"
                />
                <span className="relative block aspect-[16/10] bg-mist">
                  <Image src={v.card.src} alt="" fill sizes="200px" className="object-cover" />
                </span>
                <span className="block px-3 py-2.5">
                  <span className="font-badge block text-[15px] leading-none text-navy-950">{v.name}</span>
                  <span className="font-cond mt-1 block text-[11px] text-muted">{v.body}</span>
                </span>
                {active && <CircleCheck className="absolute top-2 right-2 size-6 rounded-full bg-white text-kama-600" />}
              </label>
            );
          })}
        </div>
        {errors.model && <p id="model-error" className="mt-1.5 text-[13px] text-red-600">{errors.model}</p>}
      </fieldset>

      {/* 3 — location */}
      <fieldset className="mt-7" id="location-group" tabIndex={-1}>
        <legend className="label">Preferred showroom</legend>
        <div className="grid gap-2 sm:grid-cols-3 sm:gap-3">
          {locations.map((l) => (
            <label
              key={l.id}
              className={cx(
                "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition",
                location === l.id ? "border-kama-600 bg-kama-50" : "border-line hover:border-kama-300",
              )}
            >
              <input
                type="radio"
                name="location"
                value={l.id}
                checked={location === l.id}
                onChange={() => setLocation(l.id)}
                className="size-4 accent-kama-600"
              />
              <span>
                <span className="block text-[15px] font-semibold">{l.name}</span>
                <span className="block text-xs text-muted">{l.address[0]}</span>
              </span>
            </label>
          ))}
        </div>
        {errors.location && <p id="location-error" className="mt-1.5 text-[13px] text-red-600">{errors.location}</p>}
      </fieldset>

      {/* 4 — type-specific */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={type}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-7 grid gap-4 sm:grid-cols-2"
        >
          {(type === "test_drive" || type === "service") && (
            <>
              <Field label="Preferred date" name="preferredDate" error={errors.preferredDate}>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  className="input"
                  onFocus={(e) => {
                    e.currentTarget.min = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
                  }}
                  {...inv("preferredDate")}
                />
              </Field>
              <Field label="Preferred time" name="preferredTime">
                <select id="preferredTime" name="preferredTime" className="input" defaultValue={TIME_SLOTS[0]}>
                  {TIME_SLOTS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
            </>
          )}
          {type === "quote" && (
            <>
              <Field label="How many vehicles?" name="quantity">
                <input id="quantity" name="quantity" type="number" min={1} max={500} defaultValue={1} className="input" />
              </Field>
              <Field label="How will you purchase?" name="purchasePlan">
                <select id="purchasePlan" name="purchasePlan" className="input" defaultValue={PURCHASE_PLANS[2]}>
                  {PURCHASE_PLANS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <Field label="When are you looking to buy?" name="timeframe" className="sm:col-span-2">
                <select id="timeframe" name="timeframe" className="input" defaultValue={TIMEFRAMES[1]}>
                  {TIMEFRAMES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
            </>
          )}
          {type === "service" && (
            <>
              <Field label="Registration number" name="registration" optional>
                <input id="registration" name="registration" className="input" placeholder="e.g. TDJ 1234" />
              </Field>
              <Field label="Current mileage (km)" name="mileage" optional>
                <input id="mileage" name="mileage" inputMode="numeric" className="input" placeholder="e.g. 15,000" />
              </Field>
              <Field label="Service needed" name="serviceType" className="sm:col-span-2">
                <select id="serviceType" name="serviceType" className="input" defaultValue="Scheduled maintenance">
                  {["Scheduled maintenance", "Oil & filter change", "Brakes", "Air conditioning", "Diagnostics / warning light", "Other (describe below)"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 5 — contact */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" error={errors.firstName}>
          <input id="firstName" name="firstName" autoComplete="given-name" className="input" {...inv("firstName")} />
        </Field>
        <Field label="Last name" name="lastName" error={errors.lastName}>
          <input id="lastName" name="lastName" autoComplete="family-name" className="input" {...inv("lastName")} />
        </Field>
        <Field label="Mobile number" name="phone" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(868) 000-0000" className="input" {...inv("phone")} />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" className="input" {...inv("email")} />
        </Field>
        <Field label="Company / business name" name="company" optional>
          <input id="company" name="company" autoComplete="organization" className="input" />
        </Field>
        <Field label="Best way to reach you" name="contactPref">
          <select id="contactPref" name="contactPref" className="input" defaultValue={CONTACT_PREFS[0]}>
            {CONTACT_PREFS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Anything else we should know?" name="comments" optional className="sm:col-span-2">
          <textarea id="comments" name="comments" rows={3} className="input resize-none" />
        </Field>
      </div>

      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-6 flex gap-3 text-sm text-muted">
        <input type="checkbox" name="consent" className="mt-0.5 size-4 shrink-0 accent-kama-600" {...inv("consent")} />
        <span>
          I agree to be contacted by Southern Sales & Service Company Limited about my request. See our{" "}
          <a href="/privacy" className="text-kama-600 underline">privacy notice</a>.
        </span>
      </label>
      {errors.consent && <p id="consent-error" className="mt-1.5 text-[13px] text-red-600">{errors.consent}</p>}

      {status === "error" && serverMsg && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverMsg}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "mt-7 w-full sm:w-auto")}>
        {status === "sending" ? (
          <>
            <LoaderCircle className="size-5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            {meta.cta} <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}
