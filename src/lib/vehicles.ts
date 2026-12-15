import type { StaticImageData } from "next/image";

import s7Studio from "@/assets/images/s7-studio.jpg";
import s7Highway from "@/assets/images/s7-trinidad-highway.jpg";
import s7RearOpen from "@/assets/images/s7-rear-doors-open.jpg";
import s7Sliding from "@/assets/images/s7-sliding-door.jpg";
import s7Cargo from "@/assets/images/s7-cargo-bay.jpg";
import vanFront from "@/assets/images/van-front.jpg";
import vanRear from "@/assets/images/van-rear.jpg";
import vansLineup from "@/assets/images/vans-lineup.jpg";
import sp7Studio from "@/assets/images/sp7-studio.jpg";
import sp7Seating from "@/assets/images/sp7-seating.jpg";
import sp7SideDoor from "@/assets/images/sp7-side-door.jpg";
import sp7Rear34 from "@/assets/images/sp7-rear-34.jpg";
import trucksLineup from "@/assets/images/trucks-lineup.jpg";
import scStudio from "@/assets/images/v3400-single-studio.jpg";
import sc34 from "@/assets/images/v3400-single-34.jpg";
import scSide from "@/assets/images/v3400-single-side.jpg";
import truckRear from "@/assets/images/v3400-rear.jpg";
import truckCabin from "@/assets/images/v3400-cabin.jpg";
import dcStudio from "@/assets/images/v3400-double-studio.jpg";
import dcSide from "@/assets/images/v3400-double-side.jpg";
import dcCoast from "@/assets/images/v3400-double-cab-coast.jpg";
import shifter from "@/assets/images/gear-shifter.jpg";
import steering from "@/assets/images/steering-wheel.jpg";

export type Family = "van" | "truck";

export type Photo = { src: StaticImageData; alt: string; caption?: string };

export type Dim = { l: number; w: number; h: number }; // millimetres

export type IconName =
  | "box"
  | "doors"
  | "engine"
  | "phone"
  | "camera"
  | "snow"
  | "users"
  | "license"
  | "shield"
  | "weight"
  | "ruler"
  | "fuel"
  | "sensor"
  | "seat";

export type Highlight = { icon: IconName; title: string; text: string };

export type Vehicle = {
  slug: string;
  name: string; // badge, e.g. "S7"
  body: string; // e.g. "Panel Van"
  fullName: string;
  code: string; // factory variant code
  family: Family;
  tagline: string;
  intro: string;
  hero: Photo;
  /** object-position for the hero photo when it sits on the right half (desktop) */
  heroPosition: string;
  card: Photo;
  lifestyle?: Photo;
  gallery: Photo[];
  seats: number;
  seatLayout: string;
  payloadKg: number;
  gvwKg: number;
  curbKg: number;
  heavyT: boolean;
  /** Trinidad & Tobago price in TT dollars */
  price: number;
  /** true when the price is the entry point of several configurations */
  priceFrom?: boolean;
  priceNote?: string;
  dims: Dim;
  dimsFt: string; // as printed on the official spec sheet
  cargo?: Dim;
  cargoFt?: string;
  wheelbaseMm: number;
  wheelbaseFt: number;
  rearAxle?: string;
  highlights: Highlight[];
  brochure: string;
  extraFeatures?: string[];
};

/* ------------------------------------------------------------------ */
/* Shared drivetrain & equipment (identical across the T&T range)       */
/* ------------------------------------------------------------------ */

export const powertrain = {
  engine: "1.6L petrol, 4-cylinder",
  engineModel: "DAM16KR (DAE)",
  displacementCc: 1597,
  powerKw: 90,
  powerRpm: 6000,
  powerHp: 120,
  torqueNm: 158,
  torqueRpm: 4800,
  topSpeedKmh: 100,
  transmission: "5-speed manual (5MT)",
  finalRatio: "10.5",
  fuelTankL: 60,
  fuel: "Gasoline (petrol)",
  economyKmL: 12.1,
  emissions: "Euro 3",
  drive: "FR 4×2 (rear-wheel drive)",
  brakes: "Drum, air power double-circuit brake system",
  suspensionFront: "Leaf spring dependent suspension, dual-acting tube damper",
  suspensionRear: "Leaf spring dependent suspension, dual-acting tube damper",
  tyres: "185R14LT",
  spare: "Full-size spare tyre",
  groundClearanceMm: 195,
} as const;

export const equipment: { group: string; items: string[] }[] = [
  {
    group: "Safety",
    items: [
      "ABS anti-lock braking",
      "Front 3-point seatbelts with reminder",
      "High-strength door anti-collision bars",
      "Adjustable collapsible energy-absorbing steering column",
      "Steering column lock",
      "Front & rear fog lamps",
      "All-metal enclosed body",
      "Body-colour front bumper",
    ],
  },
  {
    group: "Comfort & convenience",
    items: [
      "Factory-installed manual air conditioning",
      "Heater",
      "Power windows",
      "Central door locking",
      "Hydraulic power steering (HPS)",
      "Manually adjustable exterior mirrors",
      "Front room lamp",
    ],
  },
  {
    group: "Technology & audio",
    items: [
      "Apple CarPlay & Android Auto",
      "MP5 multimedia with reversing camera",
      "Radio with 2 speakers",
    ],
  },
  {
    group: "Seats & interior",
    items: [
      "Durable fabric seats (black/grey)",
      "2-way manually adjustable driver's seat",
      "Front seats with removable head-rests",
      "Easy-clean PVC floor covering",
      "Driver & passenger sun visors",
      "Interior grab handle & rear-view mirror",
    ],
  },
];

const S7_BROCHURE = "/brochures/KAMA-S7-SP7-Spec-Sheet.pdf";
const V_BROCHURE = "/brochures/KAMA-V-Series-3400-Spec-Sheet.pdf";

export const vehicles: Vehicle[] = [
  {
    slug: "s7-panel-van",
    name: "S7",
    body: "Panel Van",
    fullName: "S7 Panel Van",
    code: "S7-G16LW",
    family: "van",
    tagline: "The Cargo Commander.",
    intro:
      "Maximum volume for real-world deliveries. A 9.5-foot cargo floor, 1,500 kg payload and wide-opening doors — with the cabin comfort and tech that keep your drivers focused all day.",
    hero: { src: s7Highway, alt: "White KAMA S7 Panel Van driving on a Trinidad highway" },
    heroPosition: "35% 50%",
    card: { src: s7Studio, alt: "KAMA S7 Panel Van, front three-quarter view" },
    lifestyle: { src: s7RearOpen, alt: "KAMA S7 Panel Van with 50/50 rear doors open showing the empty cargo bay" },
    gallery: [
      { src: s7Highway, alt: "KAMA S7 Panel Van on the highway in Trinidad", caption: "On the road in Trinidad" },
      { src: s7RearOpen, alt: "S7 rear doors open to the cargo bay", caption: "Vertical 50/50 split rear doors" },
      { src: s7Studio, alt: "S7 Panel Van front three-quarter", caption: "Bold, modern front end" },
      { src: s7Sliding, alt: "S7 sliding side door open", caption: "Sliding side door for kerbside loading" },
      { src: s7Cargo, alt: "S7 cargo bay interior", caption: "2.9 m long cargo bay" },
      { src: vanFront, alt: "KAMA van front view", caption: "Modern front-end design" },
      { src: vanRear, alt: "KAMA van rear doors closed", caption: "Wide rear opening" },
      { src: steering, alt: "KAMA steering wheel and instrument cluster", caption: "Driver-focused cockpit" },
      { src: shifter, alt: "5-speed manual gear shifter", caption: "5-speed manual" },
    ],
    seats: 2,
    seatLayout: "2",
    payloadKg: 1500,
    gvwKg: 3150,
    curbKg: 1660,
    heavyT: true,
    price: 180_000,
    dims: { l: 5265, w: 1715, h: 1995 },
    dimsFt: "17.27 × 5.63 × 6.55",
    cargo: { l: 2900, w: 1550, h: 1350 },
    cargoFt: "9.51 × 5.09 × 4.43",
    wheelbaseMm: 3450,
    wheelbaseFt: 11.32,
    highlights: [
      { icon: "box", title: "9.51 × 5.09 × 4.43 ft cargo box", text: "A flat, square load floor sized for pallets, appliances and multi-drop parcels." },
      { icon: "weight", title: "1,500 kg payload", text: "Carry a full working load with leaf-spring suspension front and rear." },
      { icon: "doors", title: "50/50 split rear doors", text: "Vertical split doors plus a sliding side door for fast loading from any side." },
      { icon: "snow", title: "Factory air conditioning", text: "Cool, comfortable two-seat cabin for long days in Caribbean heat." },
      { icon: "phone", title: "Apple CarPlay & Android Auto", text: "Navigation, calls and music on the multimedia screen." },
      { icon: "camera", title: "Reverse camera", text: "Safer manoeuvring in tight yards, lanes and loading bays." },
    ],
    brochure: S7_BROCHURE,
  },
  {
    slug: "sp7-passenger-van",
    name: "SP7",
    body: "Passenger Van",
    fullName: "SP7 Passenger Van",
    code: "SP7-G1614",
    family: "van",
    tagline: "Move your people. In comfort.",
    intro:
      "Fourteen seats, 3-point seatbelts and air conditioning — and no Heavy-T licence required. The SP7 is built for staff transport, tours, schools and maxi-taxi style routes.",
    hero: { src: vansLineup, alt: "KAMA S7 Panel Van and SP7 Passenger Van parked by the sea" },
    heroPosition: "88% 50%",
    card: { src: sp7Studio, alt: "KAMA SP7 Passenger Van, front three-quarter view" },
    lifestyle: { src: sp7Seating, alt: "SP7 passenger cabin with rows of fabric seats" },
    gallery: [
      { src: sp7Studio, alt: "SP7 Passenger Van front three-quarter", caption: "SP7 Passenger Van" },
      { src: sp7SideDoor, alt: "SP7 with sliding door and front door open", caption: "Wide sliding door for easy boarding" },
      { src: sp7Seating, alt: "SP7 passenger seating rows", caption: "2+3+3+3+3 seating for 14" },
      { src: sp7Rear34, alt: "SP7 rear three-quarter view", caption: "Full-length windows" },
      { src: vanFront, alt: "KAMA van front", caption: "Modern front design" },
      { src: vanRear, alt: "KAMA van rear doors", caption: "Rear doors" },
      { src: vansLineup, alt: "KAMA S7 and SP7 together", caption: "The KAMA van family" },
      { src: steering, alt: "KAMA steering wheel", caption: "Driver-focused cockpit" },
    ],
    seats: 14,
    seatLayout: "2+3+3+3+3",
    payloadKg: 1120,
    gvwKg: 2810,
    curbKg: 1690,
    heavyT: false,
    price: 205_000,
    priceFrom: true,
    priceNote: "12-seat configuration",
    dims: { l: 5265, w: 1715, h: 1995 },
    dimsFt: "17.27 × 5.63 × 6.55",
    wheelbaseMm: 3450,
    wheelbaseFt: 11.32,
    highlights: [
      { icon: "users", title: "14 seats", text: "2+3+3+3+3 layout with 3-point seatbelts for every passenger." },
      { icon: "license", title: "No Heavy-T licence needed", text: "2,810 kg GVW — more of your drivers can get behind the wheel." },
      { icon: "snow", title: "Air conditioning", text: "Factory A/C and heater keep passengers comfortable." },
      { icon: "sensor", title: "Front & rear sensors", text: "Parking sensors and a reversing camera for confident manoeuvring." },
      { icon: "phone", title: "Apple CarPlay & Android Auto", text: "Stay connected with smartphone mirroring." },
      { icon: "shield", title: "ABS & anti-collision bars", text: "Built on an all-metal body with high-strength door beams." },
    ],
    brochure: S7_BROCHURE,
    extraFeatures: ["Front & rear parking sensors", "3-point seatbelts for all seats"],
  },
  {
    slug: "v-series-3400-single-cab",
    name: "V-Series 3400",
    body: "Single Cab",
    fullName: "V-Series 3400 Single Cab",
    code: "V16H-SC15",
    family: "truck",
    tagline: "Maximum bed. Maximum business.",
    intro:
      "An 11.5-foot drop-side cargo bed and a 1,500 kg payload make the Single Cab a serious workhorse — for hardware, produce, construction and delivery.",
    hero: { src: trucksLineup, alt: "KAMA V-Series 3400 Single Cab and Double Cab in front of a warehouse" },
    heroPosition: "12% 50%",
    card: { src: scStudio, alt: "KAMA V-Series 3400 Single Cab, front three-quarter view" },
    lifestyle: { src: scSide, alt: "V-Series 3400 Single Cab side profile showing long cargo bed" },
    gallery: [
      { src: scStudio, alt: "V-Series 3400 Single Cab front three-quarter", caption: "V-Series 3400 Single Cab" },
      { src: scSide, alt: "Single Cab side profile", caption: "11.48 ft drop-side bed" },
      { src: sc34, alt: "Single Cab front three-quarter on the street", caption: "Built for daily work" },
      { src: truckRear, alt: "Single Cab rear with KAMA mud flap", caption: "Rear view" },
      { src: truckCabin, alt: "Truck cabin seats", caption: "Practical fabric-trimmed cabin" },
      { src: steering, alt: "KAMA steering wheel and dashboard", caption: "Multimedia with CarPlay & Android Auto" },
      { src: shifter, alt: "5-speed manual gear shifter", caption: "5-speed manual" },
      { src: trucksLineup, alt: "Single and Double Cab side by side", caption: "The V-Series family" },
    ],
    seats: 3,
    seatLayout: "3",
    payloadKg: 1500,
    gvwKg: 3275,
    curbKg: 1775,
    heavyT: true,
    price: 140_000,
    dims: { l: 5795, w: 1910, h: 2120 },
    dimsFt: "19.01 × 6.27 × 6.96",
    cargo: { l: 3500, w: 1820, h: 360 },
    cargoFt: "11.48 × 5.97 × 1.18",
    wheelbaseMm: 3400,
    wheelbaseFt: 11.15,
    rearAxle: "Double",
    highlights: [
      { icon: "ruler", title: "11.48 ft cargo bed", text: "3.5 m × 1.82 m drop-side bed with cab-guard rack." },
      { icon: "weight", title: "1,500 kg payload", text: "Rated to carry a tonne and a half, every day." },
      { icon: "users", title: "Seats 3", text: "Room for the driver and two crew." },
      { icon: "engine", title: "120 hp 1.6L petrol", text: "90 kW and 158 Nm through a 5-speed manual." },
      { icon: "snow", title: "A/C & power windows", text: "Car-like comfort in a working truck." },
      { icon: "camera", title: "Reverse camera", text: "MP5 multimedia with reversing camera, CarPlay & Android Auto." },
    ],
    brochure: V_BROCHURE,
  },
  {
    slug: "v-series-3400-double-cab",
    name: "V-Series 3400",
    body: "Double Cab",
    fullName: "V-Series 3400 Double Cab",
    code: "V16H-DC15",
    family: "truck",
    tagline: "Carries the crew. Hauls the load.",
    intro:
      "Designed to haul heavy equipment in the bed while comfortably accommodating the crew inside. Six seats, four doors and a 1,500 kg payload — a double cab layout that works for people and payload.",
    hero: { src: dcCoast, alt: "KAMA V-Series 3400 Double Cab loaded with equipment on a coastal road" },
    heroPosition: "62% 50%",
    card: { src: dcStudio, alt: "KAMA V-Series 3400 Double Cab, front three-quarter view" },
    lifestyle: { src: dcCoast, alt: "Double Cab hauling generators and tool cases along the coast" },
    gallery: [
      { src: dcCoast, alt: "Double Cab hauling equipment on a coastal road", caption: "Built to carry heavy equipment" },
      { src: dcStudio, alt: "Double Cab front three-quarter", caption: "V-Series 3400 Double Cab" },
      { src: dcSide, alt: "Double Cab side profile", caption: "Four doors, six seats" },
      { src: truckRear, alt: "Truck rear with KAMA mud flap", caption: "Rear view" },
      { src: truckCabin, alt: "Truck cabin seats", caption: "Fabric-trimmed cabin" },
      { src: steering, alt: "KAMA steering wheel and dashboard", caption: "Driver-focused cockpit" },
      { src: shifter, alt: "5-speed manual gear shifter", caption: "5-speed manual" },
      { src: trucksLineup, alt: "Single and Double Cab side by side", caption: "The V-Series family" },
    ],
    seats: 6,
    seatLayout: "3+3",
    payloadKg: 1500,
    gvwKg: 3275,
    curbKg: 1775,
    heavyT: true,
    price: 170_000,
    dims: { l: 5560, w: 1715, h: 2100 },
    dimsFt: "18.24 × 5.63 × 6.89",
    cargo: { l: 2350, w: 1625, h: 360 },
    cargoFt: "9.84 × 5.33 × 1.18",
    wheelbaseMm: 3400,
    wheelbaseFt: 11.15,
    rearAxle: "Double",
    highlights: [
      { icon: "users", title: "Seats 6", text: "3+3 seating across four doors — the whole crew, one trip." },
      { icon: "weight", title: "1,500 kg payload", text: "Generators, tools and materials in the bed." },
      { icon: "ruler", title: "9.84 ft cargo bed", text: "2.35 m × 1.63 m drop-side bed with cab-guard rack." },
      { icon: "engine", title: "120 hp 1.6L petrol", text: "Powerful performance under full load." },
      { icon: "shield", title: "Stable & safe", text: "ABS, fog lamps and a collapsible steering column." },
      { icon: "snow", title: "A/C, CarPlay & Android Auto", text: "Comfort and connectivity for every shift." },
    ],
    brochure: V_BROCHURE,
  },
];

const ttd = new Intl.NumberFormat("en-TT", { maximumFractionDigits: 0 });

/** e.g. "TT$180,000" */
export const formatPrice = (v: Pick<Vehicle, "price">) => `TT$${ttd.format(v.price)}`;

export const getVehicle = (slug: string) => vehicles.find((v) => v.slug === slug);

/* ------------------------------------------------------------------ */
/* Unit helpers                                                         */
/* ------------------------------------------------------------------ */

export type Units = "metric" | "imperial";

const nf = new Intl.NumberFormat("en-TT");
export const fmt = (n: number) => nf.format(n);
export const mmToFt = (mm: number) => mm / 304.8;

export function formatDims(d: Dim, units: Units, printedFt?: string) {
  if (units === "imperial")
    return printedFt
      ? `${printedFt} ft`
      : `${[d.l, d.w, d.h].map((v) => mmToFt(v).toFixed(2)).join(" × ")} ft`;
  return `${[d.l, d.w, d.h].map(fmt).join(" × ")} mm`;
}

export function formatKg(kg: number, units: Units) {
  return units === "imperial" ? `${fmt(Math.round(kg * 2.20462))} lb` : `${fmt(kg)} kg`;
}

export function formatLength(mm: number, units: Units, printedFt?: number) {
  if (units === "metric") return `${fmt(mm)} mm`;
  if (!printedFt && mm < 1000) return `${(mm / 25.4).toFixed(1)} in`;
  return `${(printedFt ?? mmToFt(mm)).toFixed(2)} ft`;
}

/** Spec rows for the full spec table on each model page. */
export function specGroups(v: Vehicle, units: Units) {
  const p = powertrain;
  return [
    {
      title: "Dimensions & weights",
      rows: [
        ["Length × width × height", formatDims(v.dims, units, v.dimsFt)],
        ["Cargo box (inside)", v.cargo ? formatDims(v.cargo, units, v.cargoFt) : "N/A — passenger configuration"],
        ["Wheelbase", formatLength(v.wheelbaseMm, units, v.wheelbaseFt)],
        ["Minimum ground clearance", formatLength(p.groundClearanceMm, units)],
        ["Curb weight", formatKg(v.curbKg, units)],
        ["Gross vehicle weight (GVW)", formatKg(v.gvwKg, units)],
        ["Payload", formatKg(v.payloadKg, units)],
        ["Seating capacity", `${v.seats}`],
        ["Seat layout", v.seatLayout],
        ...(v.rearAxle ? [["Rear axle", v.rearAxle]] : []),
        ["Heavy-T licence required", v.heavyT ? "Yes" : "No"],
      ],
    },
    {
      title: "Engine & performance",
      rows: [
        ...(v.family === "truck" ? [["Engine model", p.engineModel]] : []),
        ["Engine", p.engine],
        ["Displacement", `${fmt(p.displacementCc)} cc`],
        ["Maximum power", `${p.powerHp} hp (${p.powerKw} kW) @ ${fmt(p.powerRpm)} rpm`],
        ["Maximum torque", `${p.torqueNm} N·m @ ${fmt(p.torqueRpm)} rpm`],
        ["Maximum speed", units === "imperial" ? "62 mph" : `${p.topSpeedKmh} km/h`],
        ["Transmission", p.transmission],
        ["Final drive ratio", p.finalRatio],
        ["Fuel", p.fuel],
        ["Fuel tank", `${p.fuelTankL} L`],
        ["Fuel economy", units === "imperial" ? "28.5 mpg (US)" : `${p.economyKmL} km/L`],
        ["Emissions", p.emissions],
      ],
    },
    {
      title: "Chassis",
      rows: [
        ["Drive type", p.drive],
        ["Brakes", p.brakes],
        ["Front suspension", p.suspensionFront],
        ["Rear suspension", p.suspensionRear],
        ["Tyres", p.tyres],
        ["Spare", p.spare],
      ],
    },
  ] as { title: string; rows: [string, string][] }[];
}
