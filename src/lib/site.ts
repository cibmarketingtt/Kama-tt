// Dealer / brand facts for KAMA Trinidad & Tobago.
// Source: Southern Sales spec sheets (Dec 2026). Edit here and the whole site updates.

export const site = {
  name: "KAMA Trinidad & Tobago",
  shortName: "KAMA T&T",
  url: "https://kamacaribbean.com",
  distributor: "Southern Sales & Service Company Limited",
  tagline: "Reliable & affordable light commercial vehicles for every need.",
  description:
    "KAMA light commercial vans and trucks in Trinidad & Tobago — S7 Panel Van, SP7 12-seat Passenger Van and V-Series 3400 Single & Double Cab, all with an economical 1.6L gasoline engine. Distributed by Southern Sales & Service Company Limited. Book a test drive today.",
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

/**
 * Pump prices used as the starting point of the fuel-cost calculator (TT$ per litre).
 * T&T prices are set by government: update these whenever they change.
 */
export const fuelPrices = {
  asOf: "December 2026",
  grades: [
    { id: "super", label: "Super", price: 5.97 },
    { id: "premium", label: "Premium", price: 7.75 },
  ],
} as const;

export type Location = {
  id: "san-fernando" | "port-of-spain" | "tobago";
  name: string;
  label: string;
  address: string[];
  phone: string;
  tel: string;
  mapsQuery: string;
};

export const locations: Location[] = [
  {
    id: "san-fernando",
    name: "San Fernando",
    label: "Head office & showroom",
    address: ["16-18 Cipero Road", "San Fernando"],
    phone: "(868) 657-8541",
    tel: "+18686578541",
    mapsQuery: "16-18 Cipero Road, San Fernando, Trinidad and Tobago",
  },
  {
    id: "port-of-spain",
    name: "Port of Spain",
    label: "Showroom",
    address: ["17-19 Tragarete Road", "Port of Spain"],
    phone: "(868) 625-2461",
    tel: "+18686252461",
    mapsQuery: "17-19 Tragarete Road, Port of Spain, Trinidad and Tobago",
  },
  {
    id: "tobago",
    name: "Tobago",
    label: "Authorised dealer partner",
    address: ["Jones Motors", "Plymouth, Tobago"],
    phone: "(868) 639-3511",
    tel: "+18686393511",
    mapsQuery: "Jones Motors, Plymouth, Tobago",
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
