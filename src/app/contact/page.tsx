import type { Metadata } from "next";
import heroImg from "@/assets/images/v3400-double-cab-coast.jpg";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, PageHero } from "@/components/ui";
import { locations, mapsUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & showrooms",
  description:
    "Visit KAMA at 16-18 Cipero Road San Fernando, 17-19 Tragarete Road Port of Spain, or Jones Motors Plymouth Tobago.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={heroImg}
        imagePosition="60% 50%"
        eyebrow="Contact"
        title={
          <>
            Three showrooms. <span className="text-cyan-accent">One team.</span>
          </>
        }
        lead={`KAMA is distributed in Trinidad & Tobago by ${site.distributor}. Visit, call, or book online.`}
      />
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {locations.map((l, i) => (
            <Reveal key={l.id} delay={i * 0.06} className="card-surface flex flex-col overflow-hidden">
              <iframe
                title={`Map of KAMA ${l.name}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(l.mapsQuery)}&z=15&output=embed`}
                className="h-56 w-full border-0 grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-kama-600 uppercase">{l.label}</p>
                <h2 className="font-headline mt-2 text-2xl text-navy-950">{l.name}</h2>
                <address className="mt-2 text-muted not-italic">{l.address.join(", ")}</address>
                {l.note && <p className="mt-1 text-sm text-muted">{l.note}</p>}
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <a href={`tel:${l.tel}`} className="inline-flex items-center gap-2 rounded-full bg-kama-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-kama-700">
                    <Phone className="size-4" /> {l.phone}
                  </a>
                  <a href={mapsUrl(l.mapsQuery)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold hover:border-kama-600 hover:text-kama-600">
                    <MapPin className="size-4" /> Directions
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="container-x mt-16 grid items-start gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-navy-950 p-8 text-white sm:p-10">
            <h2 className="font-headline text-3xl">Ready when you are.</h2>
            <p className="mt-3 text-white/70">Book a test drive, get a fleet quote or schedule a service online in under two minutes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book?type=test_drive" variant="light">
                Book a test drive <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href="/book?type=service" variant="outline-light">
                Book a service
              </ButtonLink>
            </div>
          </div>
          <div className="card-surface p-8 sm:p-10">
            <h2 className="font-headline text-3xl text-navy-950">Follow KAMA T&T</h2>
            <p className="mt-3 text-muted">New arrivals, offers and KAMAs at work around Trinidad & Tobago.</p>
            <ul className="mt-6 space-y-3">
              {[
                { ...site.socials.instagram, Icon: InstagramIcon, n: "Instagram" },
                { ...site.socials.facebook, Icon: FacebookIcon, n: "Facebook" },
                { ...site.socials.tiktok, Icon: TikTokIcon, n: "TikTok" },
              ].map(({ href, handle, Icon, n }) => (
                <li key={n}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:border-kama-600">
                    <span className="grid size-10 place-items-center rounded-full bg-kama-600 text-white">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs text-muted">{n}</span>
                      <span className="block font-semibold">{handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
