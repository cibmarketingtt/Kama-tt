import { z } from "zod";

export const LEAD_TYPES = ["test_drive", "quote", "service"] as const;
export type LeadType = (typeof LEAD_TYPES)[number];

export const leadTypeLabels: Record<LeadType, string> = {
  test_drive: "Test drive",
  quote: "Request a quote",
  service: "Book a service",
};

/** Phrasing for customer-facing messages, e.g. "your test drive request". */
export const leadTypeNouns: Record<LeadType, string> = {
  test_drive: "test drive request",
  quote: "quote request",
  service: "service booking request",
};

export const TIME_SLOTS = ["Morning (8am – 12pm)", "Afternoon (12pm – 4pm)", "Any time"] as const;
export const CONTACT_PREFS = ["Phone call", "WhatsApp", "Email"] as const;
export const PURCHASE_PLANS = ["Cash", "Bank / credit union financing", "Not sure yet"] as const;
export const TIMEFRAMES = ["Within 2 weeks", "Within 1 month", "1 – 3 months", "Just researching"] as const;

const phoneRe = /^[+()\d\s.-]{7,20}$/;

export const leadSchema = z
  .object({
    type: z.enum(LEAD_TYPES),
    model: z.string().min(1, "Please choose a model"),
    location: z.enum(["san-fernando", "port-of-spain", "tobago"], { message: "Please choose a location" }),
    firstName: z.string().trim().min(1, "First name is required").max(60),
    lastName: z.string().trim().min(1, "Last name is required").max(60),
    phone: z.string().trim().regex(phoneRe, "Enter a valid phone number"),
    email: z.string().trim().email("Enter a valid email address").max(120),
    company: z.string().trim().max(120).optional().default(""),
    contactPref: z.enum(CONTACT_PREFS).default("Phone call"),
    preferredDate: z.string().trim().max(20).optional().default(""),
    preferredTime: z.string().trim().max(40).optional().default(""),
    quantity: z.coerce.number().int().min(1).max(500).optional(),
    purchasePlan: z.string().max(60).optional().default(""),
    timeframe: z.string().max(60).optional().default(""),
    registration: z.string().trim().max(20).optional().default(""),
    mileage: z.string().trim().max(20).optional().default(""),
    serviceType: z.string().trim().max(80).optional().default(""),
    comments: z.string().trim().max(2000).optional().default(""),
    consent: z.literal(true, { message: "Please agree so we can contact you" }),
    // anti-spam
    website: z.string().max(300).optional().default(""), // honeypot: humans never fill it (checked in the route)
    startedAt: z.coerce.number().optional(),
    sourceUrl: z.string().max(300).optional().default(""),
  })
  .superRefine((v, ctx) => {
    if ((v.type === "test_drive" || v.type === "service") && !v.preferredDate) {
      ctx.addIssue({ code: "custom", path: ["preferredDate"], message: "Please choose a preferred date" });
    }
  });

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;
