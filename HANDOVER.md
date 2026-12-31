# VTK Citroën — Website Handover

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · fully static.

---

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Deploy: push to GitHub → import in Vercel. No environment variables, no backend.

---

## Everything you edit lives in `src/lib/`

| File | What's in it |
|---|---|
| `site.ts` | Domain, phone, WhatsApp, email, social links, price disclaimer |
| `showrooms.ts` | Both showroom addresses, phones, hours, map links, areas served |
| `models.ts` | All 5 models — prices, variants, specs, colours, FAQs |
| `comparisons.ts` | The 4 comparison pages |

Change a price in `models.ts` and it updates on the model page, the price table, the
homepage cards, the comparison tables and the structured data — all at once.

---

## Before going live — 6 things

1. **Set the domain.** `src/lib/site.ts` → `url`. This feeds canonical tags, the sitemap
   and all structured data. Wrong domain = broken SEO.
2. **Confirm the WhatsApp numbers.** Currently using the two Google Business numbers.
   Every enquiry form routes there.
3. **Add the logo.** `src/components/Header.tsx` has a placeholder chevron mark —
   swap in the official Citroën dealer logo. Same for the footer.
4. **Add images.** See `public/images/README.txt` for filenames and sizes.
5. **Check the brand red.** `src/app/globals.css` → `--color-brand` is `#da291c`.
   If Citroën's dealer brand kit specifies a different value, change that one line.
6. **Verify the data below.**

---

## Brand assets

### Locations currently on the site

| Location | Type | Page |
|---|---|---|
| Nungambakkam | Showroom (sales) | `/showroom/nungambakkam` |
| Chitlapakkam | Sales, Service & Spares | `/showroom/chitlapakkam` |
| Kattupakkam | Service Centre | `/showroom/kattupakkam` |

---

## Brand assets

| Path | What |
|---|---|
| `public/brand/citroen-white.png` / `-black.png` | Citroën logo, extracted from the brochure as vector — clean at any size |
| `public/brand/vtk.png` / `vtk-white.png` | VTK Automobiles logo |
| `public/brand/models/*.png` | The five model nameplates, white, plus `-dark` variants for light backgrounds |
| `public/images/models/*.jpg` | 25 photos pulled from the official brochures at full resolution |
| `public/images/hero-lineup.jpg` | The range shot used on hero slide 1 |

The brand teal `#00828f` is sampled from the VTK logo and lives in one place:
`src/app/globals.css` → `--color-brand`. Change that line and the whole site re-skins.

---

## Data to verify with the client

These came from public sources (CarWale, CarDekho, Autocar India, ZigWheels, Dec 2026).
Prices move and sources disagree — confirm against the official dealer price list before launch.

All specifications now come from the official Citroën India brochures the client supplied,
not from the web. Remaining items to confirm:

- **All ex-showroom prices** in `models.ts`. The brochures carry specs but not prices, so
  these came from public sources. The site labels every price "indicative" and pushes
  people toward an on-road enquiry — safer, and better for lead capture.
- **Kattupakkam street address and workshop phone.** The location is in `showrooms.ts`
  with `// TODO` markers on both — they are placeholders. The page will not be accurate
  until these are filled in.
- **The OMR / Sholinganallur site.** Stellantis press material lists VTK as operating a
  Citroën showroom and workshop on OMR alongside Nungambakkam, Kattupakkam and
  Chitlapakkam. It is NOT on the site. Add it if it is still trading.
- **C5 Aircross.** The brochure is dated August 2022 and lists Feel + Shine variants.
  Current India spec is Shine only at ₹39.99 L — that is what the site shows. Specs and
  photography from that brochure are still accurate.
- **Aircross X crash rating.** The brochure states the 5-star Bharat NCAP result is for the
  five-seat Aircross (tested 2025) and that the Aircross X "has not yet been tested." The
  site says exactly that. Do not let anyone shorten it to "5-star Aircross X."
- **Basalt X is 4-star Bharat NCAP** for both adult and child occupants, per the brochure
  rating badge. Public sources disagreed; the brochure settles it.
- **Brochure imagery.** Confirm with Stellantis that dealer use of brochure photography is
  cleared. It normally is, but worth a line in writing.

---

## SEO — what's already built

**Structured data (JSON-LD)**
- `AutoDealer` for the parent business + one per showroom, with geo coordinates,
  opening hours and Google review ratings
- `Car` + `Offer` on every model page
- `FAQPage` on home, every model, every comparison, service, both showrooms
- `BreadcrumbList` sitewide
- `Article` on comparison pages

**Pages targeting**
- `/showroom/nungambakkam`, `/showroom/chitlapakkam` → "citroen showroom nungambakkam",
  "citroen dealer tambaram", "citroen showroom near me", plus the areas-served lists.
  These two pages are the main ranking engine for a dealer — they are what Google's
  local pack draws on.
- `/models/[slug]` → "citroen c3 x price in chennai", "basalt x on road price chennai",
  "citroen aircross x 7 seater price"
- `/service` → "citroen service centre chennai", "citroen service cost"
- `/book-test-drive` → "citroen test drive chennai"

**Technical**
- Every route pre-rendered as static HTML — fast LCP, which is a ranking factor
- Self-hosted fonts (no Google Fonts request)
- `sitemap.xml` and `robots.txt` generated automatically from the data files
- Canonical URLs, OpenGraph, Twitter cards

---

## After launch

1. Google Search Console — verify the domain, submit `/sitemap.xml`
2. Link the website field on both Google Business Profiles to the matching
   `/showroom/...` page, not the homepage. This is the single highest-impact local SEO step.
3. Add Google Analytics / Tag Manager if wanted
4. Ask the client for 2–3 customer photos per showroom — real photos outrank stock

---

## No competitor comparisons — deliberate

An earlier version of this site had "Citroën vs Tata / Maruti / Hyundai" comparison pages.
They have been removed in full, at the client's instruction, because this is the official
authorised dealer site. OEM dealer agreements generally prohibit publishing comparative or
disparaging content about other manufacturers, and the brand risk outweighs the SEO upside.

If anyone proposes adding them back, check the Stellantis dealer agreement first.

What carries the SEO instead: the two showroom pages with full `AutoDealer` structured data,
the five model pages targeting "price in Chennai" searches, and the service page. For a
dealer, local search is where the volume is anyway.


## Showroom photos

| Location | Status |
|---|---|
| Nungambakkam | Supplied — `public/images/showrooms/nungambakkam.jpg` (16:9 card) and `nungambakkam-tall.jpg` (4:3 location page). Both derived from one client photo, upscaled 2x. |
| Chitlapakkam | Supplied — `chitlapakkam.jpg` (16:9) and `chitlapakkam-tall.jpg` (4:3), from the opening-day photo. |
| Kattupakkam | Supplied — `kattupakkam.jpg` (16:9 card) and `kattupakkam-tall.jpg` (full facade, shown 16:9 via `photoAspect`). |

A location with no `photo` set in `src/lib/showrooms.ts` falls back to a
labelled placeholder block automatically. To add one, drop the file in
`public/images/showrooms/` and set `photo` / `photoTall` on that entry.


A location with no `photo` set falls back to `LocationPanel` — a branded dark
block, not a broken image. All three currently have photos.


## Changes — 30 December 2026

**Contacts**

| Use | Number |
|---|---|
| Sales phone (site-wide, Nungambakkam, Chitlapakkam) | +91 95000 22916 |
| Sales WhatsApp (site-wide, all enquiry forms) | +91 95000 99578 |
| Service phone + WhatsApp (service page, Kattupakkam) | +91 93840 05520 |

Email removed from the site. `SITE.email` is now an empty string, and the
contact page and schema both skip it while it is blank — set it and both
come back by themselves.

**Sales-only enquiry form.** "Service Booking" is gone from the enquiry type
dropdown; the form now offers Test Drive, Price Quote and General Enquiry. The
service page no longer carries a form — it shows the service number with
WhatsApp and Call buttons, and the two service locations with their hours.

**Offers page** at `/offers`. `src/lib/offers.ts` holds an empty `OFFERS` array
with a worked example in the comment. While it is empty the Offers link stays
out of the menu, the page stays out of the sitemap, and `/offers` shows a
"nothing running right now" block. Add an entry and all three reverse
themselves. Offers past their `validTo` hide automatically.

**Brochures.** The five official Citroën PDFs are in `public/brochures/`, with a
Download button on each model page. Compressed from 42MB to 23MB by
downsampling the embedded images to 1500px at quality 76 — every page was
re-rendered afterwards to confirm nothing broke.

**Privacy policy** at `/privacy`, linked from the footer. Needed because the
forms collect name and phone, and Google Ads will not approve a site without
one. Review the wording before launch.

**Why VTK** block on the home page. The rating shown is computed from the real
per-location review counts in `showrooms.ts`, weighted by volume — 4.4 across
601 reviews. It updates by itself when those numbers are updated.

**Logos.** VTK now matches Citroën's height in the header.

**SEO for the brand term.** Site title now leads with "VTK Citroën"; added
VTK Automobiles, the three locality variants and "La Maison Citroën Chennai"
to the keyword set; the dealer schema now carries `sameAs` pointing at the
Google Maps listings, which is what ties the site to the map profile for a
brand search.

### Still outstanding

| Item | Note |
|---|---|
| Google Search Console | Client to set up once the domain is live |
| Analytics | No GA4 or Pixel installed yet |
| Email address | Site-wide email is blank until the client supplies one |
| Lead capture | Forms open WhatsApp; nothing is recorded if the customer does not press send |
| OMR / Sholinganallur | Still unconfirmed whether it is a VTK site |
| Social URLs | `SITE.social` still points at bare instagram.com / facebook.com / youtube.com |
| Kattupakkam photo | Supplied file was named `Modern_Multi-Brand_Dealership_Facade.png` — confirm it is the real building |


## Hero banners — 31 December 2026

The hero now runs on 2.5:1 banners (1920x768) in `public/images/banners/`,
one per model plus `lineup.jpg`. Each model's is set as `banner` in
`src/lib/models.ts`. Matching the banners' own ratio means nothing is cropped
on desktop; on phones the band goes portrait and crops to the car.

The C5 Aircross banner is Citroën's own and carries its headline inside the
image, so that slide is flagged `bakedText` in `src/app/page.tsx` — the overlay
copy is suppressed and only the two buttons show, moved to the foot of the
banner so they clear the car.

### Image provenance — needs the client's attention

The C5 Aircross banner is a genuine Citroën asset. The other four
(Basalt X, Aircross X, C3 X, e-C3 X) were supplied as AI-generated images and
carry visible errors:

- **Basalt X**: the CITROEN wordmark on the boot is malformed, the double-chevron
  logo is distorted, "BASALT X" appears both on the boot lid and as the number
  plate, and the tail lights do not match the production car.
- **Aircross X**: the chevron on the grille is warped and the grille slats are
  irregular.

This was raised with the client, who chose to proceed. For an authorised
dealer these carry brand-compliance risk with Citroen/Stellantis and
misrepresent the product. Replacing them is a one-line change per model —
swap the file in `public/images/banners/` or repoint `banner` in models.ts.
28 genuine photographs extracted from the official brochures are already in
`public/images/models/` if real imagery is wanted instead.


## Locations — 31 December 2026

Kattupakkam is a service workshop, not a showroom, so it no longer appears in
any showroom listing. `SALES_LOCATIONS` (Nungambakkam, Chitlapakkam) drives the
home page, /showrooms, /contact, /about, /book-test-drive and the footer's
Showrooms column. `SERVICE_LOCATIONS` (Chitlapakkam, Kattupakkam) drives the
service page and a new Service block in the footer.

`/showroom/kattupakkam` stays live and is still listed in the sitemap and the
AutoDealer schema, so Google continues to index the workshop as a location —
it is simply no longer presented to customers as a place to buy a car.

Header: the dark utility strip above the nav was removed and the header
reduced to 64px (72px on desktop). The phone number moved into the header row.

Hero: now runs on 2.5:1 banners. On phones the banner shows whole with the
nameplate, copy and buttons on a dark panel underneath, rather than cropping
the banner to a portrait slice.
