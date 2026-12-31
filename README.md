# Frigga Makeup Studio and Academy — Website (frigga.in)

Official website of **Frigga Makeup Studio and Academy**, a makeup studio and
makeup academy in Jankipuram, Lucknow. Bridal, reception, engagement, sangeet,
haldi-mehendi, party and airbrush makeup, salon offers, and professional
makeup courses.

| | |
|---|---|
| **Studio** | Frigga Makeup Studio and Academy |
| **Address** | LGF 3 Shivalayam Complex, Nahar Road, in front of JP Hospital, Jankipuram, Lucknow |
| **Call / WhatsApp** | [8840997965](https://wa.me/918840997965) |
| **Instagram (makeup)** | [@frigga_makeupstudio](https://www.instagram.com/frigga_makeupstudio) |
| **Instagram (academy)** | [@frigga_makeupstudioandacademy_](https://www.instagram.com/frigga_makeupstudioandacademy_) |
| **Website** | frigga.in |

> **Status:** **frigga.in is live on Render** (service
> `frigga-makeup.onrender.com`, custom domains frigga.in and
> www.frigga.in verified with HTTPS certificates). The service
> auto-deploys from the `main` branch — merge/push to `main` and the
> new version appears on frigga.in automatically
> (see [Deployment](#deployment)).

---

## What's on the website

- **Hero** — the studio's signature orange bride look, with the
  **FRIGGA — Makeup Studio and Academy** brand lockup and booking buttons.
- **From Our Instagram** — a collage of recent real-work looks.
- **Services** — makeup services with starting prices (table below).
- **New Year Glow Offer** — ₹499 / ₹999 / ₹1,499 facial & waxing packages
  (details below), each with a WhatsApp booking button.
- **Gallery / Portfolio** — 10 real-work photos (bridal, haldi, engagement,
  reception, party, hairstyle, mature-skin makeup) with category filters.
- **Academy** — makeup courses with fees.
- **About** — founder and lead makeup artist **Komal Singh**, certified by Glam Studios.
- **Booking form** — the client fills in name, service, date and details;
  submitting opens WhatsApp to 8840997965 with everything pre-filled.
  No backend is involved.
- **Rate Chart PDF** — a downloadable one-page rate chart
  (`app/rate-chart.pdf`), linked from the menu, hero, services, academy
  section and footer.
- **Contact / footer** — full address, tap-to-call / WhatsApp, and both
  Instagram accounts (makeup account first, academy account second).

## Starting prices

Final price depends on the look, venue and number of makeups.

| Service | Starting price |
|---|---|
| Bridal Makeup | ₹10,000 onwards |
| Reception Makeup | ₹8,000 onwards |
| Engagement Makeup | ₹6,000 onwards |
| Sangeet Makeup | ₹5,000 onwards |
| Haldi & Mehendi Makeup | ₹5,000 onwards |
| Party Makeup | ₹2,000 onwards |
| Birthday Glam | ₹2,000 onwards |
| Airbrush Party Makeup | ₹8,000 onwards |
| Pre-Bridal Package | ₹15,000 / package |

### Academy course fees

| Course | Fee |
|---|---|
| Basic Makeup Course | ₹12,000 |
| Professional Artist Course | ₹28,000 |
| Bridal Specialist Masterclass | ₹18,000 |
| Airbrush Makeup Workshop | ₹8,500 |

## New Year Glow Offer

Valid **till 15 January 2027**, for the **first 20 women** only.

| Package | Includes |
|---|---|
| **₹499** | Glow Cleanup / Mini Facial · Full Arms Waxing · Eyebrows + Upper Lip · FREE Head Massage |
| **₹999** | Full Glow Facial · Full Arms Waxing · Full Legs Waxing · Eyebrows + Upper Lip + Forehead · FREE Hair Spa |
| **₹1,499 (Best Value)** | Full Glow Facial · D-Tan · Full Arms Waxing · Full Legs Waxing · Manicure · Hair Cut · Eyebrows + Upper Lip + Forehead · FREE Hair Spa |

The offer does **not** remove itself after 15 January. It is switched on/off
from one line in the data file — see
[Updating prices and the offer](#updating-prices-and-the-offer).

## Design

- Dark green, white and gold palette; studio name in bold dark green.
- Premium serif headers (Playfair Display) with gold eyebrow labels and
  dividers; **FRIGGA** brand lockup with "Makeup Studio and Academy" beneath
  it in the navigation, hero and footer.
- Mobile-first, fully responsive layout.

## Tech and project structure

The site is **fully static** — plain HTML, CSS and JavaScript. There is no
backend, no database and no environment variables. (The old AI skin-analyzer
feature and its Express/Gemini backend in `src/` were removed; `src/` is no
longer used and can be deleted once the static site is live.)

```
.
├── app/                        The website (deploy this folder)
│   ├── index.html              Main page
│   ├── style.css               All styles
│   ├── script.js               Frontend JS: prices/offer rendering,
│   │                           gallery filters, WhatsApp booking form
│   ├── rate-chart-data.js      SINGLE SOURCE OF TRUTH: studio details,
│   │                           all prices, course fees and the offer
│   ├── rate-chart.pdf          Downloadable rate chart (generated, see below)
│   └── Images/                 Photos (orange bride hero, gallery, collage,
│                               founder photo in About)
├── scripts/
│   └── generate-rate-chart.py  Regenerates app/rate-chart.pdf from the data file
├── OFFER-UPDATE-GUIDE.md       Step-by-step guide (Hinglish) for changing
│                               prices, removing/adding offers, regenerating
│                               the PDF and redeploying
├── .github/workflows/ci.yml    CI checks (Render auto-deploys to frigga.in)
├── render.yaml                 Render Blueprint: frigga-makeup service,
│                               auto-deploy from main to frigga.in
├── vercel.json                 Vercel config (serves app/, alternative host)
└── README.md                   This file
```

**One data file controls everything:** the website reads its prices, course
fees and offer from `app/rate-chart-data.js`, and the rate chart PDF is
generated from the same file — so the site and the PDF can never disagree.

## Run locally

```bash
cd app
python3 -m http.server 8000
# open http://localhost:8000
```

## Updating prices and the offer

Edit **only** `app/rate-chart-data.js`:

- **Change a price** — change its number in the data file. The website picks
  it up automatically; then regenerate the PDF (below).
- **Remove the New Year offer** — in the offer section of the data file,
  change `"active": true` to `"active": false`, then regenerate the PDF.
  The offer section, its menu/footer links, the booking-form offer option
  and the offer block in the PDF all disappear. Set it back to `true` to
  bring the offer back, or edit the packages/dates there for a new offer.

### Regenerate the rate chart PDF

First time only (creates a local Python environment with ReportLab):

```bash
python3 -m venv .venv
.venv/bin/pip install reportlab
```

Then, whenever prices or the offer change:

```bash
.venv/bin/python scripts/generate-rate-chart.py
```

This rebuilds `app/rate-chart.pdf` from `app/rate-chart-data.js` in the same
dark green / white / gold design.

Full step-by-step instructions: **[OFFER-UPDATE-GUIDE.md](OFFER-UPDATE-GUIDE.md)**

## Deployment

**frigga.in is live on Render** and deploys automatically:

- Render web service **`frigga-makeup`** (`frigga-makeup.onrender.com`),
  Python runtime, root directory `app`, build command `echo ok`,
  start command `python -m http.server $PORT --bind 0.0.0.0`.
  The site is fully static — no backend, no environment variables.
- Custom domains **frigga.in** and **www.frigga.in** are attached and
  verified, with HTTPS certificates issued by Render. DNS (GoDaddy):
  `A @ → 216.24.57.1` (Render load balancer) and
  `CNAME www → frigga-makeup.onrender.com`.
- **Auto-deploy (CD):** `render.yaml` in the repo root is the Render
  Blueprint describing this service with `autoDeploy: true` on the
  `main` branch. So in future, any code change merged/pushed to
  `main` is automatically deployed by Render and the new version
  shows on frigga.in — no manual deploy step.
  ⚠️ For this to work, **Auto-Deploy must stay ON** in the Render
  dashboard (service → Settings → Build & Deploy → Auto-Deploy).
- The old AWS EC2 hosting/deploy workflow has been removed.

### CI (GitHub Actions)

`.github/workflows/ci.yml` runs checks on push/PR to `main` and
`frigga-website-updates`: required files exist, JavaScript syntax is
valid, the rate chart PDF is a valid PDF, and every local asset
referenced in `app/index.html` exists. Deployment itself is done by
Render's GitHub auto-deploy (above), so no deploy secrets are stored
in GitHub.

## Changelog — `frigga-website-updates` branch

Everything below was done on this branch, on top of the original website code:

- **Contact details fixed** — WhatsApp dummy number replaced with
  8840997965 everywhere, phone number corrected and made tap-to-call,
  address corrected to LGF 3 Shivalayam Complex, **Nahar Road**, in front of
  JP Hospital, Jankipuram, Lucknow, and both Instagram accounts linked in
  the right order (@frigga_makeupstudio first,
  @frigga_makeupstudioandacademy_ second) in contact section and footer.
- **Correct starting prices** — Bridal ₹10,000, Reception ₹8,000,
  Engagement ₹6,000, Sangeet ₹5,000, Haldi & Mehendi ₹5,000, Party ₹2,000,
  Birthday Glam ₹2,000, Airbrush Party Makeup ₹8,000 (replacing the old
  HD & Airbrush ₹4,500), with new service cards for reception, sangeet,
  haldi-mehendi and birthday glam.
- **New Year Glow Offer section added** — ₹499 / ₹999 / ₹1,499 packages,
  valid till 15 January 2027 for the first 20 women, with per-package
  WhatsApp booking buttons.
- **AI feature removed** — the AI Skin Analyzer and AI Look Generator
  (sections, JS, CSS, menu/footer links) are gone; the site is now fully
  static and needs no backend or API keys.
- **Booking form now opens WhatsApp** — client details are sent to
  8840997965 pre-filled instead of posting to a server.
- **Rate chart PDF implemented and code-generated** — the old
  "Download Full Brochure" button downloaded nothing; now a real one-page
  A4 rate chart PDF is generated from `app/rate-chart-data.js` (single
  source of truth for site + PDF) and linked from five places, with an
  offer on/off toggle and `OFFER-UPDATE-GUIDE.md`.
- **Front page photos** — orange bride signature look as the hero image
  (also page icon / social preview image), an Instagram looks collage below
  the hero, and the founder's photo kept in the About section.
- **Gallery refreshed** — 10 new real-work photos (bridal, haldi, engagement,
  reception, party, hairstyles, mature-skin makeup) replace the old gallery
  and collage photos.
- **Premium headers and brand name** — Playfair Display serif headings in
  dark green with gold accents, and the FRIGGA — Makeup Studio and Academy
  lockup in the navigation, hero and footer.
- **Mobile and polish fixes** — responsive navigation and layout, gallery
  image alt text and lazy loading, real social links in the footer,
  correct page title/meta description, and `vercel.json` for direct
  Vercel deployment.
- **CI/CD updated** — old AWS EC2 deploy workflow removed; replaced with a
  checks workflow (`.github/workflows/ci.yml`) plus Render auto-deploy:
  `render.yaml` Blueprint, frigga.in live on Render, and every merge/push
  to `main` automatically deploys the new version to frigga.in.
- **Certification corrected** — About section now says Certified by
  **Glam Studios**.
