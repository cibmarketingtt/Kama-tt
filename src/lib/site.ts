// Dealer / brand facts for KAMA Trinidad & Tobago.
// Source: Southern Sales spec sheets (Dec 2026). Edit here and the whole site updates.

export const site = {
  name: "KAMA Trinidad & Tobago",
  shortName: "KAMA T&T",
  url: "https://kamamotors.co.tt",
  distributor: "Southern Sales & Service Company Limited",
  tagline: "Reliable & affordable commercial vehicles for every need.",
  description:
    "KAMA commercial vans and trucks in Trinidad & Tobago — S7 Panel Van, SP7 14-seat Passenger Van and V-Series 3400 Single & Double Cab. Distributed by Southern Sales & Service Company Limited. Book a test drive today.",
  socials: {
    instagram: { handle: "@kamamotorstt", href: "https://www.instagram.com/kamamotorstt" },
    tiktok: { handle: "@kamamotorstt", href: "https://www.tiktok.com/@kamamotorstt" },
    facebook: {
      handle: "Kama Commercial Trinidad & Tobago",
      // TODO(confirm): exact Facebook page URL
      href: "https://www.facebook.com/search/top?q=Kama%20Commercial%20Trinidad%20%26%20Tobago",
    },
  },
} as const;

export type Location = {
  id: "san-fernando" | "port-of-spain" | "tobago";
  name: string;
  label: string;
  address: string[];
  phone: string;
  tel: string;
  mapsQuery: string;
  note?: string;
};

export const locations: Location[] = [
  {
    id: "san-fernando",
    name: "San Fernando",
    label: "Location 1 · Head Office",
    address: ["16-18 Cipero Road", "San Fernando"],
    phone: "(868) 657-8541",
    tel: "+18686578541",
    mapsQuery: "16-18 Cipero Road, San Fernando, Trinidad and Tobago",
  },
  {
    id: "port-of-spain",
    name: "Port of Spain",
    label: "Location 2",
    address: ["17-19 Tragarete Road", "Port of Spain"],
    phone: "(868) 625-2461",
    tel: "+18686252461",
    mapsQuery: "17-19 Tragarete Road, Port of Spain, Trinidad and Tobago",
  },
  {
    id: "tobago",
    name: "Tobago",
    label: "Location 3",
    address: ["Jones Motors", "Plymouth, Tobago"],
    phone: "(868) 639-3511",
    tel: "+18686393511",
    mapsQuery: "Jones Motors, Plymouth, Tobago",
    note: "Authorised dealer partner",
  },
];

export const mapsUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const nav = [
  { href: "/models", label: "Models" },
  { href: "/compare", label: "Compare" },
  { href: "/#why-kama", label: "Why KAMA" },
  { href: "/contact", label: "Contact" },
] as const;
