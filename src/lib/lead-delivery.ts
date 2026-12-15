import "server-only";

import nodemailer, { type Transporter } from "nodemailer";
import { buildLeadSummary } from "./adf";
import { leadTypeLabels, leadTypeNouns, type Lead } from "./lead-schema";
import { locations, site } from "./site";
import { getVehicle } from "./vehicles";

/*
  Delivery channels (configure any combination in .env — see .env.example):

  1. CDK ADF email  — CDK_ADF_EMAIL (or per-branch CDK_ADF_EMAIL_SAN_FERNANDO, …)
                      The ADF XML is the plain-text body *and* attached as lead.xml.
  2. CDK ADF HTTP   — CDK_ADF_ENDPOINT (+ optional CDK_ADF_AUTH header value)
                      The ADF XML is POSTed with Content-Type: application/xml.
  3. Dealer inbox   — LEAD_NOTIFY_EMAIL: a readable HTML copy for the sales team.
  4. Customer       — SEND_CUSTOMER_CONFIRMATION=true sends an acknowledgement.

  Email channels need SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS / SMTP_FROM.
*/

type Result = { channel: string; ok: boolean; error?: string };

const envKey = (id: string) => id.toUpperCase().replace(/-/g, "_");

function adfRecipientFor(lead: Lead) {
  if (lead.type === "service" && process.env.SERVICE_LEADS_EMAIL) return null; // routed to service desk instead
  return process.env[`CDK_ADF_EMAIL_${envKey(lead.location)}`] || process.env.CDK_ADF_EMAIL || null;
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
  <div style="padding:14px 24px;color:#8a8db0;font:12px Arial;border-top:1px solid #e3e5f2">Lead ID ${escHtml(leadId)} · ADF/XML attached · ${escHtml(site.url)}</div></div>`;
}

export async function deliverLead(lead: Lead, leadId: string, xml: string): Promise<Result[]> {
  const results: Result[] = [];
  const mail = getTransport();
  const from = process.env.SMTP_FROM || `KAMA Website <no-reply@kamamotors.co.tt>`;
  const v = getVehicle(lead.model);
  const loc = locations.find((l) => l.id === lead.location);
  const subject = `${leadTypeLabels[lead.type]} — ${v?.fullName ?? lead.model} — ${lead.firstName} ${lead.lastName} (${loc?.name})`;
  const attachment = { filename: `lead-${leadId}.xml`, content: xml, contentType: "application/xml" };

  // 1. CDK via ADF email
  const adfTo = adfRecipientFor(lead);
  if (adfTo) {
    if (!mail) results.push({ channel: "cdk-email", ok: false, error: "SMTP not configured" });
    else
      try {
        await mail.sendMail({ from, to: adfTo, subject: `ADF Lead: ${subject}`, text: xml, attachments: [attachment] });
        results.push({ channel: "cdk-email", ok: true });
      } catch (e) {
        results.push({ channel: "cdk-email", ok: false, error: String(e) });
      }
  }

  // 2. CDK via HTTP POST
  if (process.env.CDK_ADF_ENDPOINT && !(lead.type === "service" && process.env.SERVICE_LEADS_EMAIL)) {
    try {
      const res = await fetch(process.env.CDK_ADF_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/xml; charset=utf-8",
          ...(process.env.CDK_ADF_AUTH ? { Authorization: process.env.CDK_ADF_AUTH } : {}),
        },
        body: xml,
        signal: AbortSignal.timeout(15000),
      });
      results.push({ channel: "cdk-http", ok: res.ok, error: res.ok ? undefined : `HTTP ${res.status}` });
    } catch (e) {
      results.push({ channel: "cdk-http", ok: false, error: String(e) });
    }
  }

  // 3. Readable copy for the dealership (and service desk)
  const notify = [
    process.env.LEAD_NOTIFY_EMAIL,
    lead.type === "service" ? process.env.SERVICE_LEADS_EMAIL : undefined,
  ]
    .filter(Boolean)
    .join(",");
  if (notify && mail) {
    try {
      await mail.sendMail({
        from,
        to: notify,
        replyTo: lead.email,
        subject,
        html: summaryHtml(lead, leadId),
        text: buildLeadSummary(lead).map(([k, val]) => `${k}: ${val}`).join("\n"),
        attachments: [attachment],
      });
      results.push({ channel: "notify-email", ok: true });
    } catch (e) {
      results.push({ channel: "notify-email", ok: false, error: String(e) });
    }
  }

  // 4. Customer acknowledgement
  if (process.env.SEND_CUSTOMER_CONFIRMATION === "true" && mail) {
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
