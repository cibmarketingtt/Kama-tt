"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { KamaLogo } from "./logos";
import { ButtonLink, cx } from "./ui";
import { locations, nav } from "@/lib/site";
import { vehicles } from "@/lib/vehicles";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Menu is tied to the path it was opened on, so navigating closes it automatically.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu if Activity hides this tree.
  useLayoutEffect(() => () => setOpenOn(null), []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Frosted layer lives on its own element: backdrop-filter on <header> would trap the fixed mobile panel. */}
      <div
        aria-hidden
        className={cx(
          "absolute inset-x-0 top-0 -z-10 h-[72px] transition-all duration-500 ease-out-expo",
          solid ? "bg-white/85 shadow-[0_1px_0_rgba(11,13,46,0.06)] backdrop-blur-xl" : "bg-transparent",
        )}
      />
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="KAMA Trinidad & Tobago — home" className="relative z-10 shrink-0">
          <KamaLogo className={cx("h-7 w-auto transition-colors duration-500 sm:h-8", solid ? "text-kama-600" : "text-white")} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = item.href !== "/#why-kama" && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cx(
                  "relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                  solid ? "text-ink/80 hover:text-kama-600" : "text-white/85 hover:text-white",
                  active && (solid ? "text-kama-600" : "text-white"),
                )}
              >
                {item.label}
                {active && (
                  <span className={cx("absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full", solid ? "bg-kama-600" : "bg-white")} />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${locations[0].tel}`}
            className={cx(
              "hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors md:inline-flex",
              solid ? "text-ink/80 hover:text-kama-600" : "text-white/85 hover:text-white",
            )}
          >
            <Phone className="size-4" /> {locations[0].phone}
          </a>
          <ButtonLink href="/book?type=test_drive" size="sm" variant={solid ? "primary" : "light"} className="max-[359px]:hidden">
            <span className="sm:hidden">Test drive</span>
            <span className="hidden sm:inline">Book a test drive</span>
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cx(
              "relative z-10 grid size-11 place-items-center rounded-full transition-colors lg:hidden",
              solid ? "text-ink hover:bg-mist" : "text-white hover:bg-white/10",
            )}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-white lg:hidden"
          >
            <div className="container-x py-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">Models</p>
              <ul className="mt-3 grid grid-cols-2 gap-3">
                {vehicles.map((v) => (
                  <li key={v.slug}>
                    <Link
                      href={`/models/${v.slug}`}
                      className="block rounded-2xl border border-line p-4 transition-colors hover:border-kama-500"
                    >
                      <span className="font-badge block text-lg leading-none text-navy-900">{v.name}</span>
                      <span className="mt-1 block text-sm text-muted">{v.body}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center justify-between py-4 text-lg font-medium">
                      {item.label} <ArrowRight className="size-5 text-kama-600" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/book?type=quote" className="flex items-center justify-between py-4 text-lg font-medium">
                    Request a quote <ArrowRight className="size-5 text-kama-600" />
                  </Link>
                </li>
                <li>
                  <Link href="/book?type=service" className="flex items-center justify-between py-4 text-lg font-medium">
                    Book a service <ArrowRight className="size-5 text-kama-600" />
                  </Link>
                </li>
              </ul>
              <ButtonLink href="/book?type=test_drive" size="lg" className="mt-6 w-full">
                Book a test drive
              </ButtonLink>
              <div className="mt-6 grid gap-2">
                {locations.map((l) => (
                  <a key={l.id} href={`tel:${l.tel}`} className="flex items-center justify-between rounded-xl bg-mist px-4 py-3">
                    <span className="font-medium">{l.name}</span>
                    <span className="flex items-center gap-2 text-kama-600">
                      <Phone className="size-4" /> {l.phone}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
