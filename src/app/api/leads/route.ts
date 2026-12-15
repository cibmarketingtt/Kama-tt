import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { buildAdfXml } from "@/lib/adf";
import { deliverLead } from "@/lib/lead-delivery";
import { leadSchema } from "@/lib/lead-schema";

// Best-effort in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const channelsConfigured = () =>
  Boolean(
    process.env.CDK_ADF_ENDPOINT ||
      (process.env.SMTP_HOST &&
        (process.env.CDK_ADF_EMAIL ||
          process.env.LEAD_NOTIFY_EMAIL ||
          Object.keys(process.env).some((k) => k.startsWith("CDK_ADF_EMAIL_")))),
  );

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, message: "Too many requests. Please call us instead." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, message: "Please check the highlighted fields.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const lead = parsed.data;

  // Spam traps: silently accept so bots learn nothing.
  const tooFast = lead.startedAt && Date.now() - lead.startedAt < 2500;
  if (lead.website || tooFast) return Response.json({ ok: true, id: randomUUID() });

  const leadId = `KAMA-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${randomUUID().slice(0, 8).toUpperCase()}`;
  const xml = buildAdfXml(lead, leadId);

  if (!channelsConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      // Local development: keep the ADF so you can inspect exactly what CDK will receive.
      const dir = path.join(process.cwd(), ".leads");
      await mkdir(dir, { recursive: true });
      await writeFile(path.join(dir, `${leadId}.xml`), xml);
      console.info(`[leads] No delivery configured — saved .leads/${leadId}.xml`);
      return Response.json({ ok: true, id: leadId, dev: true });
    }
    console.error("[leads] No delivery channel configured; lead not sent", leadId);
    return Response.json(
      { ok: false, message: "Online booking is temporarily unavailable. Please call your nearest branch." },
      { status: 503 },
    );
  }

  const results = await deliverLead(lead, leadId, xml);
  const delivered = results.some((r) => r.ok && r.channel !== "customer-email");
  const failures = results.filter((r) => !r.ok);
  if (failures.length) console.error("[leads] delivery issues", leadId, failures);

  if (!delivered) {
    return Response.json(
      { ok: false, message: "We couldn't send your request just now. Please call your nearest branch." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true, id: leadId });
}
