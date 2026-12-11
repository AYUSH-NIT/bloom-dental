# Bloom Dental Multi-Speciality Clinic — Project Status

**Last Updated:** 2026-12-09  
**Current Stage:** Stage 6 — Netlify Blank Screen Root Cause Identified & Local Fixes Ready (Awaiting Redeploy Approval)  
**Tech Stack:** Next.js 16 (App Router), React, TypeScript, Tailwind CSS v4 (GitHub + Netlify Free Starter Plan)

---

## Stage Roadmap

- [x] **Stage 1a:** Research clinic online and inspect the Google Maps listing
- [ ] **Stage 1b:** Confirm missing / unverified clinic details with owner *(Optional anytime before launch)*
- [x] **Stage 2:** Finalize website structure, design system, and SEO plan
- [x] **Stage 3:** Build homepage and centralized `src/data/` architecture
- [x] **Stage 4:** Build remaining 5 dedicated pages (`/about`, `/services`, `/gallery`, `/reviews`, `/contact`)
- [x] **Stage 5a:** Complete code, security, SEO, accessibility, TypeScript & production build QA + bug fixes
- [ ] **Stage 5b:** Live interactive browser QA across all 6 pages at `390px`, `768px`, `1280px+` *(Blocked on `flash` browser subagent due to `RESOURCE_EXHAUSTED 429`; awaiting user choice on retrying with another model or verifying in local browser)*
- [x] **Stage 6a:** Push `main` branch and `netlify.toml` (`7a68354`) to GitHub (`AYUSH-NIT/bloom-dental`)
- [x] **Stage 6b:** Investigate `bloom-dental-website.netlify.app` blank page, update `siteUrl` & `.gitignore`, verify production build
- [ ] **Stage 6c (Pending Separate Investigation):** Resolve `bloom-dental-website.netlify.app` blank-screen issue (reconnect Netlify to `AYUSH-NIT/bloom-dental` `main`, set Project Visibility to Public) and verify live URL when approved

---

## Deployment Links

- **GitHub Repository (Correct Project):** `https://github.com/AYUSH-NIT/bloom-dental.git` *(Pushed `7a68354` on `main`; local SEO/gitignore fix ready to push)*
- **Live Hosting Target:** Netlify (`bloom-dental-website` — `https://bloom-dental-website.netlify.app/`)
- **Deployment Status:** Investigated blank screen on `bloom-dental-website.netlify.app` — currently linked to wrong GitHub repo/branch (`AYUSH-NIT/Bloom-Dental-website`, `master`) and gated by Private visibility (`HTTP 401`). Ready to reconnect & redeploy on your confirmation.

---

## Verified Details (Provided by Clinic Owner)

- **Clinic Name:** Bloom Dental Multi-Speciality Clinic
- **Lead Doctor:** Dr. Mudit Sekhani (BDS, RUHS Jaipur)
- **Address:** Bhagat Singh Sarani, Punjabi Para, Siliguri, West Bengal
- **Phone Numbers:** `+91 6291161658` / `+91 9242206665`
- **Email:** `bloomdental12@gmail.com`
- **Languages Spoken:** English, Hindi, Bengali
- **Google Maps Short Link:** `https://share.google/jONA9NMOI3ugnQP3J`

---

## Findings from Google Maps & Web Research *(Verify Before Publishing)*

- **Google Maps Rating:** 4.9 / 5 from 350 reviews (as observed on 2026-12-08)
- **Extended Address & Landmark (Google Maps):** Bhagat Singh Sarani, near Nava Jyoti Sangha, Ward 13, Punjabi Para, Siliguri, West Bengal 734001
- **Google Maps Coordinates & Plus Code:** `26.7235071, 88.4306774` (`PCFJ+C7 Siliguri, West Bengal`)
- **Timings Listed on Google Maps:**
  - Monday – Saturday: 10:30 AM – 9:00 PM
  - Sunday: 10:30 AM – 2:00 PM
- **Services Listed on Google Business Profile / Directories:**
  - Root Canal Treatment (RCT) *(₹3,500 listed on Google Profile)*
  - Dental Implants *(₹25,000 listed on Google Profile)*
  - Braces & Aligners *(₹30,000 listed on Google Profile)*
  - Teeth Cleaning / Ultrasonic Scaling & Whitening *(₹1,000 listed on Google Profile)*
  - Smile Designing / Cosmetic Dentistry
  - Crowns, Bridges & Dentures *(listed in directories)*
  - Pediatric Dentistry *(listed in directories)*
  - Tooth Extractions & Minor Dental Surgeries *(listed in directories)*
- **Accessibility & Amenities (Google Maps):** Wheelchair-accessible seating and toilet; LGBTQ+ friendly
- **Other Mentions Found in Reviews/Profiles:**
  - Google reviews mention **Dr. Priyanka** alongside **Dr. Mudit Sekhani**
  - Google reviews mention **free dental check-up camps**
  - Existing website listed on Maps: `bloom-dental.grexa.site`
  - Social profiles linked on Google Profile: Facebook, Instagram, YouTube

---

## Pending Questions / Missing Information

1. Confirm exact **clinic timings** before publishing hours on the website.
2. Confirm whether to include extended landmark/PIN (`near Nava Jyoti Sangha, Ward 13, 734001`) or keep `Bhagat Singh Sarani, Punjabi Para, Siliguri, West Bengal`.
3. Confirm **Dr. Mudit Sekhani's** additional bio details (optional: years of experience, registration number, or short care philosophy).
4. Confirm whether any **other doctors/specialists** should be listed.
5. Confirm the exact **list of Dental Services** to publish (no unverified service claims or prices will be published).
6. Confirm the **primary WhatsApp number** (`+91 6291161658` vs `+91 9242206665`) — configurable in `src/data/clinic.ts`.
7. Share **social media URLs** (Instagram, Facebook, YouTube) if desired.
8. Share **real clinic photos & logo** when ready (temporary placeholders will be used initially).
9. Confirm **genuine Google reviews** to display (or keep the Reviews page optional / linked to Google Maps).

---

## Decisions Log

- **2026-12-08 (Stage 1):** Project initialized. Google Maps listing inspected and online directories checked.
- **2026-12-08 (Stage 2 Revisions):**
  1. Exclude all unverified ratings, review counts, timings, prices, and service claims from the website.
  2. Keep the 6-page structure (`Home`, `About`, `Services`, `Gallery`, `Reviews`, `Contact`), making the `Reviews` page optional/config-driven if genuine approved review content is not yet provided.
  3. Keep the appointment enquiry form minimal (**Name**, **Phone Number**, **Preferred Time**) and send enquiries directly through **WhatsApp**.
  4. Make the **WhatsApp number** centrally configurable (`src/data/clinic.ts`) for easy confirmation/updates later.
  5. Keep all clinic details, services, reviews, and images centralized in `src/data/` for simple maintenance.
  6. Avoid unnecessary dependencies, paid APIs, databases, and complex features.
  7. Use temporary image placeholders until real clinic photos are provided.
  8. Prioritize speed, accessibility, mobile-first layout, and local Siliguri SEO.
- **2026-12-08 (Stage 3a — Homepage Built & Verified):**
  - Scaffolded Next.js App Router + TypeScript + Tailwind CSS v4 with zero unnecessary dependencies.
  - Created centralized data files (`src/data/clinic.ts`, `src/data/images.ts`, `src/data/services.ts`, `src/data/reviews.ts`) and 5 Sage/Ivory SVG placeholders in `public/images/placeholders/`.
  - Built the homepage with Header, Hero, Clinic Highlights, Dental Services Overview, About Dr. Mudit Sekhani, Gallery Preview, Google Reviews Fallback Card, 3-field WhatsApp Appointment Form + Google Maps Embed, Footer, Floating WhatsApp button, and Mobile Sticky Action Bar.
  - Verified `npm run typecheck`, `npm run build`, and desktop (`1280x800`) + mobile (`390x844`) layouts in browser with zero console errors or horizontal overflow.
- **2026-12-09 (Stage 4 — All Five Dedicated Pages Built & Compiled):**
  - Updated `NAV_LINKS`, `Header.tsx`, `Footer.tsx`, and `sitemap.ts` to wire Next.js App Router links (`/`, `/about`, `/services`, `/gallery`, `/reviews`, `/contact`) with active-page highlighting.
  - Created reusable `PageBanner.tsx`, `GalleryFilterGrid.tsx`, and 3 additional temporary Sage/Ivory SVG placeholders (`gallery-chair.svg`, `gallery-diagnostics.svg`, `gallery-exterior.svg`).
  - Built `/about`, `/services`, `/gallery`, `/reviews`, and `/contact`, each with unique SEO metadata, verified-only clinic details, phone/WhatsApp links, and Google Maps directions.
  - Verified `npm run typecheck` (`tsc --noEmit`) and `npm run build` (`next build`) passed with exit code 0, generating static routes for all 6 pages plus `/robots.txt` and `/sitemap.xml`.
  - Note: Automated browser subagent testing of the 5 new pages could not run due to a `flash` model quota error (`RESOURCE_EXHAUSTED 429`).
- **2026-12-09 (Stage 5 — QA Audit & Bug Fixes):**
  - Audited all files in `src/` for unverified claims (`4.9`, `350`, `10:30`, `₹`, `Priyanka`, `grexa`) and exposed secrets (`0` matches found).
  - Fixed 4 issues:
    1. Added `src/app/icon.svg` so browser icon requests do not 404.
    2. Added direct clickable `"Open WhatsApp Message ->"` fallback link in `AppointmentForm.tsx` after submit in case a mobile browser blocks `window.open`.
    3. Improved `Header.tsx` tablet (`768px`) layout (hid `Languages:` divider until `lg:` and hid duplicate drawer CTAs at `md:`) + added `Escape` key handler to close mobile menu.
    4. Added `alternates.canonical` metadata on all 6 pages and `loading="lazy"` + `decoding="async"` on below-the-fold images.
  - Re-ran `npm run typecheck` and `npm run build` after all edits: `0` errors, `11/11` static routes built cleanly.
- **2026-12-09 (Stage 6 — Local Git Setup):**
  - Updated `.gitignore` to exclude `.vercel`, `/node_modules`, `/.next/`, `.env*`, and `*.tsbuildinfo`.
  - Initialized Git repository on `main` (`git init -b main`) and created initial commit (`49` files, zero secrets or build artifacts).
  - Checked system tools: `git` (`2.53.0`) is installed (`user.name`: `AYUSH-NIT`); `gh` and `vercel` CLIs are not installed. Waiting for owner approval/choice on GitHub repo creation and Vercel connection.
- **2026-12-09 (Stage 6 — GitHub Backup Verified & Netlify Config Prepared):**
  - Verified remote repository `https://github.com/AYUSH-NIT/bloom-dental.git` via `git ls-remote origin` (`HEAD` and `refs/heads/main` both match `e8698bd`).
  - Prepared `netlify.toml` for Next.js 16 (`command = "npm run build"`, `publish = ".next"`, `NODE_VERSION = "22"`).
  - Updated `PROJECT_STATUS.md` and pushed commit `7a68354` to `origin/main`.
- **2026-12-09 (Stage 6 — Investigated `bloom-dental-website.netlify.app` Blank Screen):**
  - **Root Causes Found:**
    1. Netlify project `bloom-dental-website` (`cb32b0c4-707a-4c7e-9e97-821591bfe32b`) was imported from the wrong GitHub repository/branch (`AYUSH-NIT/Bloom-Dental-website`, `master`, commit `a19a8c0...`) instead of `AYUSH-NIT/bloom-dental` (`main`), resulting in `framework: "unknown"`, `plugin_state: "none"`, and `0` Next.js functions.
    2. Project Visibility is set to **Private** (`requiresSSOTeamLogin: true`), returning `HTTP 401 Unauthorized` with a `Login Redirect` (`edge-access`) page instead of serving the site.
  - **Local Fixes Applied:**
    - Updated `CLINIC.seo.siteUrl` in `src/data/clinic.ts` to `https://bloom-dental-website.netlify.app` (for accurate `sitemap.xml`, `robots.txt`, canonicals, and JSON-LD).
    - Added `.netlify` to `.gitignore`.
    - Verified `npm run typecheck` and `npm run build` pass locally with zero errors.
- **2026-12-09 (Manual QA Pass — Code, Content & Production Build):**
  - Audited all 32 files in `src/` across all 6 routes (`/`, `/about`, `/services`, `/gallery`, `/reviews`, `/contact`).
  - Confirmed zero unverified clinic claims, ratings, review counts, timings, prices, or fake reviews (`Select-String` across `src/` returned 0 matches).
  - Verified route links (`Header.tsx`, `Footer.tsx`, homepage section CTAs), phone links (`tel:+916291161658`, `tel:+919242206665`), configurable WhatsApp links (`buildWhatsAppUrl`), Google Maps embed & directions (`https://share.google/jONA9NMOI3ugnQP3J`), 3-field `AppointmentForm.tsx` validation + WhatsApp fallback link, and `GalleryFilterGrid.tsx` category filters.
  - Re-ran `npm run typecheck` (`tsc --noEmit`) and `npm run build` (`next build`): passed with exit code `0`, building `11/11` static routes (`/`, `/_not-found`, `/about`, `/contact`, `/gallery`, `/icon.svg`, `/reviews`, `/robots.txt`, `/services`, `/sitemap.xml`).
  - Local dev server confirmed running on `http://localhost:3000` (`GET / 200`).
  - Automated browser QA across the 5 subpages remains blocked on `flash` (`RESOURCE_EXHAUSTED 429`); existing Netlify blank-screen issue remains on the pending list for separate investigation. No changes committed, pushed, or deployed.
