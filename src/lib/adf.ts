// Builds an ADF 1.0 (Auto-lead Data Format) XML document — the industry-standard
// lead format that CDK Global (and most dealer CRMs) ingest by email or HTTP POST.
// Spec reference: ADF 1.0 / "ADF Usage Guide".

import { leadTypeLabels, type Lead } from "./lead-schema";
import { locations, site } from "./site";
import { getVehicle } from "./vehicles";

const esc = (s: string | number | undefined | null) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/** ISO-8601 timestamp in Trinidad & Tobago time (AST, UTC-4, no DST). */
export function ttTimestamp(d = new Date()) {
  const t = new Date(d.getTime() - 4 * 3600 * 1000);
  return t.toISOString().replace(/\.\d{3}Z$/, "-04:00");
}

const interestFor: Record<Lead["type"], string> = {
  test_drive: "test-drive",
  quote: "buy",
  service: "buy", // ADF has no service interest — flagged in comments & provider service
};

const envKey = (id: string) => id.toUpperCase().replace(/-/g, "_");

export function vendorIdFor(locationId: string) {
  return process.env[`CDK_VENDOR_ID_${envKey(locationId)}`] || process.env.CDK_VENDOR_ID || "";
}

export function buildLeadSummary(lead: Lead) {
  const v = getVehicle(lead.model);
  const loc = locations.find((l) => l.id === lead.location);
  const lines: [string, string | number | undefined][] = [
    ["Request", leadTypeLabels[lead.type]],
    ["Model", v?.fullName ?? lead.model],
    ["Location", loc?.name],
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
    ["Registration", lead.registration],
    ["Mileage", lead.mileage],
    ["Service type", lead.serviceType],
    ["Comments", lead.comments],
    ["Submitted from", lead.sourceUrl],
  ];
  return lines.filter(([, val]) => val !== undefined && val !== "") as [string, string | number][];
}

export function buildAdfXml(lead: Lead, leadId: string, now = new Date()) {
  const v = getVehicle(lead.model);
  const loc = locations.find((l) => l.id === lead.location)!;
  const year = process.env.ADF_MODEL_YEAR || String(now.getUTCFullYear());
  const typeLabel = leadTypeLabels[lead.type];
  const vendorId = vendorIdFor(loc.id);
  const phoneDigits = lead.phone.replace(/[^\d+]/g, "");
  const prefersEmail = lead.contactPref === "Email";

  const commentParts = [
    `${typeLabel.toUpperCase()} — ${v?.fullName ?? lead.model}`,
    lead.type === "service" ? "*** SERVICE BOOKING (not a sales lead) ***" : "",
    lead.preferredDate ? `Preferred date: ${lead.preferredDate}${lead.preferredTime ? `, ${lead.preferredTime}` : ""}` : "",
    lead.company ? `Company: ${lead.company}` : "",
    lead.quantity ? `Quantity: ${lead.quantity}` : "",
    lead.purchasePlan ? `Purchase plan: ${lead.purchasePlan}` : "",
    lead.registration ? `Registration: ${lead.registration}` : "",
    lead.mileage ? `Mileage: ${lead.mileage}` : "",
    lead.serviceType ? `Service type: ${lead.serviceType}` : "",
    `Preferred contact: ${lead.contactPref}`,
    `Branch: ${loc.name}`,
    lead.comments ? `Customer comments: ${lead.comments}` : "",
  ].filter(Boolean);

  const timeframe =
    lead.timeframe || lead.preferredDate
      ? `
      <timeframe>
        <description>${esc(lead.timeframe || typeLabel)}</description>${
          lead.preferredDate ? `\n        <earliestdate>${esc(lead.preferredDate)}</earliestdate>` : ""
        }
      </timeframe>`
      : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<?ADF VERSION="1.0"?>
<adf>
  <prospect status="new">
    <id sequence="1" source="${esc(site.url)}">${esc(leadId)}</id>
    <requestdate>${ttTimestamp(now)}</requestdate>
    <vehicle interest="${interestFor[lead.type]}" status="new">
      <year>${esc(year)}</year>
      <make>KAMA</make>
      <model>${esc(v ? `${v.name} ${v.body}` : lead.model)}</model>
      <trim>${esc(v?.code ?? "")}</trim>${lead.registration ? `\n      <comments>Registration: ${esc(lead.registration)}${lead.mileage ? `; Mileage: ${esc(lead.mileage)}` : ""}</comments>` : ""}
    </vehicle>
    <customer>
      <contact primarycontact="1">
        <name part="first" type="individual">${esc(lead.firstName)}</name>
        <name part="last" type="individual">${esc(lead.lastName)}</name>
        <email preferredcontact="${prefersEmail ? 1 : 0}">${esc(lead.email)}</email>
        <phone type="voice" time="day" preferredcontact="${prefersEmail ? 0 : 1}">${esc(phoneDigits)}</phone>
        <address type="home">
          <country>TT</country>
        </address>
      </contact>${timeframe}
      <comments>${esc(commentParts.join(" | "))}</comments>
    </customer>
    <vendor>${vendorId ? `\n      <id source="CDK">${esc(vendorId)}</id>` : ""}
      <vendorname>${esc(`${site.distributor} — ${loc.name}`)}</vendorname>
      <contact primarycontact="1">
        <name part="full">${esc(`KAMA ${loc.name}`)}</name>
        <phone type="voice">${esc(loc.phone)}</phone>
        <address type="work">
          <street line="1">${esc(loc.address[0])}</street>
          <city>${esc(loc.address[1])}</city>
          <country>TT</country>
        </address>
      </contact>
    </vendor>
    <provider>
      <name part="full">${esc(site.name)} Website</name>
      <service>${esc(typeLabel)}</service>
      <url>${esc(site.url)}</url>
    </provider>
  </prospect>
</adf>
`;
}
