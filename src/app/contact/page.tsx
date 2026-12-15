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
                className="h-56 w-full border-0 bg-mist grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="flex items-baseline justify-between border-b border-line pb-4">
                  <p className="font-cond text-xs text-kama-600">{l.label}</p>
                  <p className="font-cond text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
                </div>
                <h2 className="font-headline mt-5 text-2xl text-navy-950 sm:text-[1.75rem]">{l.name}</h2>
                <address className="mt-2 text-muted not-italic">{l.address.join(", ")}</address>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
                  <a href={`tel:${l.tel}`} className="font-cond cut-tr inline-flex h-11 items-center gap-2 bg-kama-600 px-4 text-sm text-white hover:bg-kama-700">
                    <Phone className="size-4" /> {l.phone}
                  </a>
                  <a href={mapsUrl(l.mapsQuery)} target="_blank" rel="noopener noreferrer" className="font-cond inline-flex h-11 items-center gap-2 px-1 text-sm text-navy-950 hover:text-kama-600">
                    <MapPin className="size-4" /> Directions
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="container-x mt-16 grid items-start gap-6 md:grid-cols-2">
          <div className="cut relative isolate overflow-hidden bg-navy-950 p-8 text-white sm:p-10">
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
                    <span className="cut-tr grid size-10 place-items-center bg-kama-600 text-white">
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
