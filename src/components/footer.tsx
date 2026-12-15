import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { KamaLogo, SouthernSalesLogo } from "./logos";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./icons";
import { Slashes } from "./ui";
import { locations, mapsUrl, site } from "@/lib/site";
import { vehicles } from "@/lib/vehicles";

export function Footer() {
  const socials = [
    { ...site.socials.instagram, Icon: InstagramIcon, name: "Instagram" },
    { ...site.socials.facebook, Icon: FacebookIcon, name: "Facebook" },
    { ...site.socials.tiktok, Icon: TikTokIcon, name: "TikTok" },
  ];
  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="blueprint absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(58,75,214,0.3),transparent_60%)]" />
      <div className="h-2 bg-[linear-gradient(to_right,var(--color-kama-600)_0%,var(--color-kama-600)_70%,var(--color-cyan-accent)_70%)]" />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <KamaLogo className="h-9 w-auto text-white" />
          <p className="mt-5 max-w-sm text-white/65">
            Your customers depend on you. You can depend on KAMA<span className="text-cyan-accent">.</span>
          </p>
          <div className="mt-8 flex gap-3">
            {socials.map(({ href, Icon, name, handle }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}: ${handle}`}
                className="grid size-11 place-items-center border border-white/15 text-white/80 transition hover:border-white hover:bg-white hover:text-navy-950"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
          <p className="mt-3 text-sm text-white/50">@kamamotorstt</p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h3 className="font-cond text-xs text-cyan-accent">Models</h3>
            <ul className="mt-4 space-y-3">
              {vehicles.map((v) => (
                <li key={v.slug}>
                  <Link href={`/models/${v.slug}`} className="text-white/85 transition hover:text-white">
                    {v.fullName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/compare" className="text-white/85 transition hover:text-white">
                  Compare models
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-cond text-xs text-cyan-accent">Owners & buyers</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="/book?type=test_drive" className="text-white/85 hover:text-white">Book a test drive</Link></li>
              <li><Link href="/book?type=quote" className="text-white/85 hover:text-white">Request a quote</Link></li>
              <li><Link href="/book?type=service" className="text-white/85 hover:text-white">Book a service</Link></li>
              <li><a href="/brochures/KAMA-S7-SP7-Spec-Sheet.pdf" className="text-white/85 hover:text-white">Van spec sheet (PDF)</a></li>
              <li><a href="/brochures/KAMA-V-Series-3400-Spec-Sheet.pdf" className="text-white/85 hover:text-white">Truck spec sheet (PDF)</a></li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h3 className="font-cond text-xs text-cyan-accent">Showrooms</h3>
            <ul className="mt-4 space-y-5">
              {locations.map((l) => (
                <li key={l.id} className="text-sm">
                  <p className="font-semibold text-white">{l.name}</p>
                  <a href={mapsUrl(l.mapsQuery)} target="_blank" rel="noopener noreferrer" className="mt-1 flex gap-2 text-white/65 hover:text-white">
                    <MapPin className="mt-0.5 size-4 shrink-0" /> {l.address.join(", ")}
                  </a>
                  <a href={`tel:${l.tel}`} className="mt-1 flex items-center gap-2 text-white/65 hover:text-white">
                    <Phone className="size-4 shrink-0" /> {l.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div aria-hidden className="container-x flex items-end justify-between gap-6 overflow-hidden">
        <KamaLogo className="-mb-[2.2%] h-auto w-[78%] text-white/[0.06]" />
        <Slashes className="mb-3 h-[min(7vw,96px)] w-auto text-kama-600" />
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="font-cond text-xs text-white/45">Distributed by</span>
            <SouthernSalesLogo className="h-8 w-auto text-white" />
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/45">
            <span>© <CopyrightYear /> {site.distributor}</span>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <span>*Prices in TT dollars and subject to change. Specifications & features may vary.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
