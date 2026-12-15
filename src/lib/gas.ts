import { CalendarCheck, Leaf, PiggyBank, Tag, Wallet, type LucideIcon } from "lucide-react";
import { formatPrice, vehicles } from "./vehicles";

const cheapest = vehicles.reduce((a, b) => (b.price < a.price ? b : a));

export type GasPoint = { icon: LucideIcon; title: string; text: string };

/** Why a gasoline engine suits light commercial work. Edit here; the home and model pages both use it. */
export const gasAdvantages: GasPoint[] = [
  {
    icon: Tag,
    title: "Lower purchase price",
    text: `Gasoline engines are simpler and less costly to build than diesels, which is part of why a KAMA starts from just ${formatPrice(cheapest)}.`,
  },
  {
    icon: Wallet,
    title: "Lower maintenance costs",
    text: "No high-pressure diesel injection system to service. Everyday parts are affordable and easy to find.",
  },
  {
    icon: CalendarCheck,
    title: "Less maintenance",
    text: "A simpler engine needs less attention: fewer workshop visits, less downtime and more days on the road earning.",
  },
  {
    icon: Leaf,
    title: "Cleaner fuel, cleaner burn",
    text: "Gasoline burns cleaner, with far less soot and smoke than diesel. Better for your drivers, your customers and the streets you work on.",
  },
  {
    icon: PiggyBank,
    title: "Lower cost of ownership",
    text: "Add up the purchase price, servicing and time off the road, and gas comes out ahead for light commercial work, even when diesel costs less per litre.",
  },
];

export const rightSized = {
  title: "Light commercial. Right-sized for the job.",
  text: "KAMA vans and trucks are light commercial vehicles, built for the work most businesses do every day: deliveries, trade, crews and passengers, with up to 1,500 kg of payload. That work doesn't call for a big, heavy diesel engine, so you don't have to pay to buy, carry and maintain one.",
};
