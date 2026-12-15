import "server-only";

import nodemailer, { type Transporter } from "nodemailer";
import { leadTypeLabels, leadTypeNouns, type Lead } from "./lead-schema";
import { locations, site } from "./site";
import { getVehicle } from "./vehicles";

/*
  Test drive and quote requests are emailed to the Southern Sales team.

  - LEADS_EMAIL   Who receives the requests (comma-separate for more than one).
                  Defaults to the sales inbox below.
  - SEND_CUSTOMER_CONFIRMATION=true also emails the customer an acknowledgement.

  Sending needs an SMTP account: SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS / SMTP_FROM.
*/
const DEFAULT_LEADS_EMAIL = "R.dabideen@southernsalestt.com";

export const leadsRecipient = () => process.env.LEADS_EMAIL || DEFAULT_LEADS_EMAIL;
export const emailConfigured = () => Boolean(process.env.SMTP_HOST);

type Result = { channel: "sales-email" | "customer-email"; ok: boolean; error?: string };

/** Time in Trinidad & Tobago (AST, UTC-4, no daylight saving). */
function ttTime(d = new Date()) {
  return new Intl.DateTimeFormat("en-TT", {
    timeZone: "America/Port_of_Spain",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(d);
}

export function buildLeadSummary(lead: Lead) {
  const v = getVehicle(lead.model);
  const loc = locations.find((l) => l.id === lead.location);
  const lines: [string, string | number | undefined][] = [
    ["Request", leadTypeLabels[lead.type]],
    ["Model", v?.fullName ?? lead.model],
    ["Showroom", loc?.name],
    ["Name", `${lead.firstName} ${lead.lastName}`],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Preferred contact", lead.contactPref],
    ["Company", lead.company],
    ["Preferred date", lead.preferredDate],
    ["Preferred time", lead.preferredTime],
    ["Quantity", lead.quantity],
    ["Purchase plan", lead.purchasePlan],
    ["Timeframe", lead.timeframe],
    ["Comments", lead.comments],
    ["Received", ttTime()],
    ["Submitted from", lead.sourceUrl],
  ];
  return lines.filter(([, val]) => val !== undefined && val !== "") as [string, string | number][];
}

let transporter: Transporter | null = null;
function getTransport() {
  if (!process.env.SMTP_HOST) return null;
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  return transporter;
}

const escHtml = (s: string | number) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function summaryHtml(lead: Lead, leadId: string) {
  const rows = buildLeadSummary(lead)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#5b5f86;font:13px Arial;white-space:nowrap;vertical-align:top">${escHtml(k)}</td><td style="padding:8px 12px;font:14px Arial;color:#0b0d2e">${escHtml(v)}</td></tr>`,
    )
    .join("");
  return `<div style="max-width:620px;margin:auto;border:1px solid #e3e5f2;border-radius:12px;overflow:hidden">
  <div style="background:#1d1e87;color:#fff;padding:20px 24px;font:bold 18px Arial">New ${escHtml(leadTypeLabels[lead.type])} request</div>
  <table style="width:100%;border-collapse:collapse">${rows}</table>
  <div style="padding:14px 24px;color:#8a8db0;font:12px Arial;border-top:1px solid #e3e5f2">Reply to this email to answer the customer directly · Ref ${escHtml(leadId)} · ${escHtml(site.url)}</div></div>`;
}

export async function deliverLead(lead: Lead, leadId: string): Promise<Result[]> {
  const mail = getTransport();
  if (!mail) return [{ channel: "sales-email", ok: false, error: "SMTP not configured" }];

  const results: Result[] = [];
  const from = process.env.SMTP_FROM || `KAMA Website <no-reply@kamamotors.co.tt>`;
  const v = getVehicle(lead.model);
  const loc = locations.find((l) => l.id === lead.location);
  const subject = `${leadTypeLabels[lead.type]} — ${v?.fullName ?? lead.model} — ${lead.firstName} ${lead.lastName} (${loc?.name})`;

  try {
    await mail.sendMail({
      from,
      to: leadsRecipient(),
      replyTo: lead.email,
      subject,
      html: summaryHtml(lead, leadId),
      text: buildLeadSummary(lead)
        .map(([k, val]) => `${k}: ${val}`)
        .join("\n"),
    });
    results.push({ channel: "sales-email", ok: true });
  } catch (e) {
    results.push({ channel: "sales-email", ok: false, error: String(e) });
  }

  if (process.env.SEND_CUSTOMER_CONFIRMATION === "true") {
    try {
      await mail.sendMail({
        from,
        to: lead.email,
        subject: `We've received your ${leadTypeNouns[lead.type]} — KAMA ${loc?.name ?? ""}`,
        text: `Hi ${lead.firstName},\n\nThank you for your interest in the KAMA ${v?.fullName ?? ""}. Our ${loc?.name} team will contact you shortly${lead.preferredDate ? ` to confirm ${lead.preferredDate}` : ""}.\n\nNeed us sooner? Call ${loc?.phone}.\n\n${site.distributor}\n${site.url}`,
      });
      results.push({ channel: "customer-email", ok: true });
    } catch (e) {
      results.push({ channel: "customer-email", ok: false, error: String(e) });
    }
  }

  return results;
}
