import type { LucideIcon } from "lucide-react";
import {
  BrickWall,
  BriefcaseBusiness,
  Droplets,
  Fish,
  HardHat,
  Package,
  PartyPopper,
  Plane,
  School,
  ShieldCheck,
  Shovel,
  Sofa,
  Sprout,
  Store,
  TreePalm,
  UtensilsCrossed,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

export type UseCase = {
  icon: LucideIcon;
  title: string;
  text: string;
  /** who typically buys for this job */
  who: string[];
};

export type LoadItem = {
  qty: string;
  item: string;
  each: string;
};

export type LoadGuide = {
  /** roughly what is left for cargo once people are aboard */
  budgetKg: number;
  heading: string;
  note: string;
  items: LoadItem[];
};

export type UseCaseContent = {
  title: string;
  lead: string;
  cases: UseCase[];
  load: LoadGuide;
};

/** Average adult (with a little gear) used for the load maths below. */
export const PERSON_KG = 80;

export const useCases: Record<string, UseCaseContent> = {
  "s7-panel-van": {
    title: "Who the S7 works for.",
    lead: "A 9.5-foot, lockable cargo box with a 1,500 kg payload. Load it from the back or the side and keep the stock dry, secure and out of sight.",
    cases: [
      {
        icon: Package,
        title: "Couriers & parcel delivery",
        text: "Multi-drop routes are quicker with a sliding side door at the kerb and 50/50 rear doors at the depot.",
        who: ["Courier services", "Online stores", "Pharmacies"],
      },
      {
        icon: Store,
        title: "Wholesale & distribution",
        text: "Restock mini-marts, parlours and bars with drinks, snacks and groceries in one closed, weatherproof run.",
        who: ["Beverage distributors", "Grocery wholesalers", "Snack suppliers"],
      },
      {
        icon: Wrench,
        title: "Trades & technicians",
        text: "A rolling workshop: tools, parts and stock locked inside overnight, not loose on a tray.",
        who: ["A/C technicians", "Electricians", "Plumbers"],
      },
      {
        icon: Sofa,
        title: "Furniture & appliances",
        text: "Fridges, stoves, mattresses and flat-pack furniture travel upright and out of the rain to the customer's door.",
        who: ["Appliance stores", "Furniture stores", "Movers"],
      },
      {
        icon: UtensilsCrossed,
        title: "Catering & food service",
        text: "Chafing dishes, coolers, tables and supplies for the function, in a clean enclosed box.",
        who: ["Caterers", "Bakeries", "Restaurants"],
      },
      {
        icon: PartyPopper,
        title: "Events & rentals",
        text: "Tents, chairs, sound systems and décor for weddings, fetes and corporate events.",
        who: ["Party rentals", "Sound & lighting", "Event planners"],
      },
    ],
    load: {
      budgetKg: 1500 - PERSON_KG,
      heading: "What about 1,400 kg looks like",
      note: "With the driver aboard, roughly 1,400 kg of the 1,500 kg payload is left for cargo.",
      items: [
        { qty: "≈145", item: "cases of canned drinks", each: "24 × 355 ml, ≈9.5 kg each" },
        { qty: "≈70", item: "5-gallon water bottles", each: "≈19 kg each, full" },
        { qty: "≈60", item: "50 lb bags of flour or rice", each: "≈22.7 kg each" },
        { qty: "≈32", item: "bags of cement", each: "42.5 kg each" },
      ],
    },
  },

  "sp7-passenger-van": {
    title: "Who the SP7 works for.",
    lead: "Twelve seats with 3-point seatbelts, factory air conditioning and no Heavy-T licence. Built for moving people every day.",
    cases: [
      {
        icon: Plane,
        title: "Shuttle & airport transfers",
        text: "Hotel guests, conference delegates and airport runs, with room for the whole group in one trip.",
        who: ["Hotels & guesthouses", "Transfer services", "Car rentals"],
      },
      {
        icon: BriefcaseBusiness,
        title: "Staff transport",
        text: "Get shift workers to the plant, the estate or the office on time, every day.",
        who: ["Manufacturers", "Call centres", "Energy contractors"],
      },
      {
        icon: TreePalm,
        title: "Tours & excursions",
        text: "Island tours, beach days and Tobago excursions in a cool, comfortable cabin.",
        who: ["Tour operators", "Dive & eco tours", "Travel agents"],
      },
      {
        icon: School,
        title: "Schools & churches",
        text: "School runs, sports teams, youth groups and Sunday service, with a seatbelt for every passenger.",
        who: ["Schools", "Churches", "Sports clubs"],
      },
      {
        icon: ShieldCheck,
        title: "Security & field teams",
        text: "Move guards, cleaners or field staff between sites on a set route.",
        who: ["Security firms", "Cleaning companies", "Facilities teams"],
      },
      {
        icon: Users,
        title: "Private hire & charters",
        text: "Weddings, funerals, fetes and family events: one van instead of a convoy of cars.",
        who: ["Private hire operators", "Large families", "Community groups"],
      },
    ],
    load: {
      budgetKg: 1120 - 12 * PERSON_KG,
      heading: "With every seat filled",
      note: "The SP7's 1,120 kg payload covers everyone aboard as well as their bags.",
      items: [
        { qty: "12", item: "people aboard", each: "driver included" },
        { qty: "≈960 kg", item: "for passengers", each: "at ≈80 kg per person" },
        { qty: "≈160 kg", item: "left for bags & luggage", each: "with a full van" },
      ],
    },
  },

  "v-series-3400-single-cab": {
    title: "Who the Single Cab works for.",
    lead: "The longest bed in the range, 11.48 feet with drop sides, plus a 1,500 kg payload and dual rear tyres for heavy, awkward and long loads.",
    cases: [
      {
        icon: BrickWall,
        title: "Hardware & building supplies",
        text: "Blocks, cement, steel and lumber from the yard to the site. Long lengths lie flat in the 11.48 ft bed.",
        who: ["Hardware stores", "Block yards", "Contractors"],
      },
      {
        icon: Sprout,
        title: "Farming & agriculture",
        text: "Produce from the garden to the market, and feed, fertiliser and tools back again.",
        who: ["Farmers", "Agro-shops", "Market vendors"],
      },
      {
        icon: Droplets,
        title: "Water & gas delivery",
        text: "Full 5-gallon bottles or gas cylinders on a fixed delivery round, loaded from the side or the back.",
        who: ["Water companies", "Gas distributors", "Ice suppliers"],
      },
      {
        icon: Shovel,
        title: "Landscaping & yard work",
        text: "Mowers, soil, mulch, plants and green waste, with drop sides for easy loading.",
        who: ["Landscapers", "Garden centres", "Grounds maintenance"],
      },
      {
        icon: Store,
        title: "Market & produce vendors",
        text: "Coconuts, bananas, ground provision and crates of fruit to the market or the roadside stall.",
        who: ["Coconut vendors", "Produce traders", "Fruit stalls"],
      },
      {
        icon: Wrench,
        title: "Fabrication & repairs",
        text: "Welding sets, generators, pipe and sheet metal for jobs on site.",
        who: ["Welders", "Plumbers", "Equipment hire"],
      },
    ],
    load: {
      budgetKg: 1500 - PERSON_KG,
      heading: "What about 1,400 kg looks like",
      note: "With the driver aboard, roughly 1,400 kg of the 1,500 kg payload is left for the bed.",
      items: [
        { qty: "≈32", item: "bags of cement", each: "42.5 kg each" },
        { qty: "≈85", item: "6-inch concrete blocks", each: "≈16 kg each" },
        { qty: "≈50", item: "sheets of ¾-inch plywood", each: "4 × 8 ft, ≈28 kg each" },
        { qty: "≈70", item: "5-gallon water bottles", each: "≈19 kg each, full" },
        { qty: "≈900", item: "green coconuts", each: "≈1.5 kg each" },
        { qty: "≈1 yd³", item: "of sand", each: "≈1,200 kg" },
      ],
    },
  },

  "v-series-3400-double-cab": {
    title: "Who the Double Cab works for.",
    lead: "Six seats across four doors, plus a 9.84-foot bed with dual rear tyres. The whole crew and its gear arrive together.",
    cases: [
      {
        icon: HardHat,
        title: "Construction crews",
        text: "Six workers, their tools and the day's materials in one vehicle instead of two.",
        who: ["Building contractors", "Road crews", "Masons"],
      },
      {
        icon: Zap,
        title: "Utilities & maintenance",
        text: "Line, pipe and maintenance teams with ladders, cable and spares in the bed.",
        who: ["Electrical contractors", "Water & sewer works", "Telecom installers"],
      },
      {
        icon: Shovel,
        title: "Landscaping & grounds crews",
        text: "A full cutting crew up front; mowers, trimmers and green waste in the back.",
        who: ["Landscapers", "Grounds maintenance", "Municipal contractors"],
      },
      {
        icon: Sprout,
        title: "Estates & agriculture",
        text: "Field workers to the estate, with the harvest, feed or fertiliser in the bed.",
        who: ["Farms & estates", "Agro-processors", "Nurseries"],
      },
      {
        icon: Fish,
        title: "Fishing & marine",
        text: "Crew, outboard engines, nets and ice coolers from the depot to the jetty.",
        who: ["Fishermen", "Fish vendors", "Boat repair"],
      },
      {
        icon: PartyPopper,
        title: "Event & production crews",
        text: "Stage hands up front; staging, cables and sound gear in the bed.",
        who: ["Sound & lighting", "Stage builders", "Mas camps"],
      },
    ],
    load: {
      budgetKg: 1500 - 6 * PERSON_KG,
      heading: "With a full crew of six",
      note: "The 1,500 kg payload covers the crew as well as the bed. With six aboard, roughly 1,000 kg is left for cargo (about 1,400 kg with the driver alone).",
      items: [
        { qty: "≈23", item: "bags of cement", each: "42.5 kg each" },
        { qty: "≈60", item: "6-inch concrete blocks", each: "≈16 kg each" },
        { qty: "≈50", item: "5-gallon water bottles", each: "≈19 kg each, full" },
        { qty: "≈650", item: "green coconuts", each: "≈1.5 kg each" },
        { qty: "≈¾ yd³", item: "of sand", each: "≈900 kg" },
        { qty: "≈44", item: "50 lb bags of animal feed", each: "≈22.7 kg each" },
      ],
    },
  },
};
