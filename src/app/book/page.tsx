import type { Metadata } from "next";
import heroImg from "@/assets/images/s7-rear-doors-open.jpg";
import { Suspense } from "react";
import { Clock, Phone } from "lucide-react";
import { BookingForm } from "./booking-form";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/ui";
import { locations } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a test drive, quote or service",
  description:
    "Book a KAMA test drive, request a quote or schedule a service at San Fernando, Port of Spain or Tobago.",
};

export default function BookPage() {
  return (
    <>
      <PageHero
        image={heroImg}
        imagePosition="50% 60%"
        eyebrow="Bookings"
        title={
          <>
            Test drives, quotes <span className="text-cyan-accent">& service.</span>
          </>
        }
        lead="Tell us what you need and where. Your request goes straight to the Southern Sales team at your chosen showroom."
      />
      <section className="bg-mist py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_320px]">
          <Suspense fallback={<LeadForm />}>
            <BookingForm />
          </Suspense>
          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="card-surface p-6">
              <h2 className="font-headline text-lg text-navy-950">Prefer to call?</h2>
              <ul className="mt-4 space-y-3">
                {locations.map((l) => (
                  <li key={l.id}>
                    <a href={`tel:${l.tel}`} className="flex items-center justify-between rounded-xl bg-mist px-4 py-3 transition hover:bg-kama-50">
                      <span className="text-[15px] font-medium">{l.name}</span>
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-kama-600">
                        <Phone className="size-3.5" /> {l.phone}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-navy-950 p-6 text-white">
              <Clock className="size-6 text-cyan-accent" />
              <p className="mt-3 font-semibold">What happens next?</p>
              <ol className="mt-3 space-y-2 text-sm text-white/70">
                <li>1. Your request reaches the showroom instantly.</li>
                <li>2. A consultant calls or messages you to confirm.</li>
                <li>3. Arrive, drive, and get your personalised quote.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
