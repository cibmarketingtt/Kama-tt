# KAMA Trinidad & Tobago — website

Marketing and lead-capture site for KAMA commercial vehicles in Trinidad & Tobago, distributed by
**Southern Sales & Service Company Limited**.

**Models:** S7 Panel Van · SP7 Passenger Van · V-Series 3400 Single Cab · V-Series 3400 Double Cab

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4, Motion, Lucide icons
- Self-hosted Archivo variable font, used as one family: regular width for text, expanded italic for model badges and headlines, condensed caps for labels, data and buttons
- Design system (`src/app/globals.css`, `src/components/ui.tsx`): the three diagonal bars of the KAMA mark (`<Slashes />`, `.eyebrow`), chamfered corners on the logo's diagonal (`.cut`, `.cut-tr`), slanted hero panels (`<SlantPanel />`), flat hairline-ruled panels instead of shadowed cards, and a spec-sheet figure strip (`<SpecStrip />`)
- Brand photos were 2× upscaled with Real-ESRGAN for sharper display on high-density screens
- Zod validation shared by the browser and the server; Nodemailer for SMTP

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, range, features, Double Cab story, why KAMA, showrooms |
| `/models` | Vans and trucks |
| `/models/[slug]` | Model page: highlights, dimensions, gallery and lightbox, specs (ft/metric), features, test-drive form |
| `/compare` | All four models side by side |
| `/book?type=test_drive\|quote\|service&model=<slug>` | Bookings (deep-linkable, pre-filled) |
| `/contact` | Three showrooms, maps, socials |
| `/privacy` | Privacy notice (**have legal review before launch**) |

## Editing content

- **Vehicles, specs, photos, copy:** `src/lib/vehicles.ts`
- **Showrooms, phones, socials, domain:** `src/lib/site.ts`
- **Brand colours and type:** `src/app/globals.css` (`@theme`)
- **Photos:** `src/assets/images/` (imported statically, so Next.js generates AVIF/WebP and blur placeholders)
- **Spec-sheet PDFs:** `public/brochures/`

## Leads → CDK (ADF/XML)

Every form submission goes to `POST /api/leads`. The route validates it, rejects spam (honeypot, timing
check, rate limit) and builds an **ADF 1.0 XML** lead (`src/lib/adf.ts`), the standard format CDK
ingests. Delivery is configured entirely with environment variables (see `.env.example`):

1. **CDK ADF email:** set `CDK_ADF_EMAIL` and the SMTP settings. Per-branch overrides are supported.
2. **CDK HTTP endpoint:** set `CDK_ADF_ENDPOINT` (and `CDK_ADF_AUTH` if needed).
3. **Sales inbox copy:** `LEAD_NOTIFY_EMAIL` (formatted HTML with the XML attached).
4. **Service bookings:** route them to `SERVICE_LEADS_EMAIL` instead of CDK sales.
5. **Customer acknowledgement:** `SEND_CUSTOMER_CONFIRMATION=true`.

ADF mapping: `interest="test-drive"` for test drives and `"buy"` for quotes. The model goes in
`<model>` and the factory code in `<trim>`. The customer's date, company, quantity, branch and
comments go in `<customer><comments>`. The branch also goes in `<vendor>`, with an optional CDK store ID.

In `npm run dev` with nothing configured, leads are saved to `.leads/<id>.xml` so you can see exactly
what CDK will receive. In production with nothing configured, the API returns 503 and the form asks
the customer to call.

## Deploying

Works on any Node host. Vercel is the simplest: import the repo, add the environment variables and
deploy. Point `kamamotors.co.tt` at it. Cache Components needs the Node.js runtime (the default).
