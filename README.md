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
- Zod validation shared by the browser and the server; Resend for email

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
| `/book?type=test_drive\|quote&model=<slug>` | Bookings (deep-linkable, pre-filled) |
| `/contact` | Three showrooms, maps, socials |
| `/privacy` | Privacy notice (**have legal review before launch**) |

## Editing content

- **Vehicles, specs, photos, copy:** `src/lib/vehicles.ts`
- **Showrooms, phones, socials, domain:** `src/lib/site.ts`
- **Brand colours and type:** `src/app/globals.css` (`@theme`)
- **Photos:** `src/assets/images/` (imported statically, so Next.js generates AVIF/WebP and blur placeholders)
- **Spec-sheet PDFs:** `public/brochures/`

## Test drive & quote requests

Every form submission goes to `POST /api/leads`. The route validates it and rejects spam (honeypot,
timing check, rate limit), then `src/lib/lead-delivery.ts` emails a formatted summary to the sales
team at **R.dabideen@southernsalestt.com**. The customer's email is set as Reply-To, so sales can
answer with one click.

Email is sent with [Resend](https://resend.com). Configure it with environment variables (see
`.env.example`):

- **`RESEND_API_KEY` (required to send):** create one in Resend → API Keys.
- **`RESEND_FROM`:** the sender. Its domain must be verified in Resend → Domains (add the DNS records
  Resend shows). Defaults to `KAMA Website <website@kamacaribbean.com>`.
- **Recipient:** `LEADS_EMAIL` overrides the default address (comma-separate for more than one).
- **Customer acknowledgement:** `SEND_CUSTOMER_CONFIRMATION=true`.

In `npm run dev` without a Resend key, requests are saved to `.leads/<id>.txt`. In production without
one, the API returns 503 and the form asks the customer to call.

## Deploying

Works on any Node host. Vercel is the simplest: import the repo, add the environment variables and
deploy. The live domain is `kamacaribbean.com` (`www` redirects to it). Cache Components needs the Node.js runtime (the default).
