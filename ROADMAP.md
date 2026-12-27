# Product Roadmap — Sinyal (Malaysia Telco & Fibre Comparison)

Last updated: **27 December 2026**

## Completed — v2.0 BestPhonePlans Redesign & Late-2026 Data Refresh

- [x] **100% Cloud-Only Engineering Workflow:** All builds, data scripts, Playwright tests, Chrome DevTools inspections and screenshot captures run strictly inside GitHub Codespaces (`sinyal-cloud`) and GitHub Actions — zero local runtime on PC.
- [x] **Complete Ground-Up UI Redesign (Faithful to `bestphoneplans.net`):**
  - [x] Exact dark `#121214` / `#181920` design language with `#3b9eff` / `#0070d5` accents + working **Dark / Light Mode Toggle**.
  - [x] Slim disclosure bar, clean sticky navbar with **instant `⌘K` Quick Search modal**, and blue announcement ribbon below the header.
  - [x] Custom **brand SVG wordmarks for all 25 Malaysian providers** + upgraded geometric signal-prism site logo & favicon.
  - [x] Sleek 1px brand-bordered 4-column plan cards with category-aware spec rows (no `Calls: N/A` clutter on Fibre or 5G Home cards).
  - [x] Upgraded Explorer with 5G SA/NSA, Router/MiFi policy, No FUP, eSIM, Borneo, 365-Day Annual, and live **Include 6% SST** filters + Value (`GB/RM` or `Mbps/RM`) sorting.
  - [x] Rebuilt Plan Detail pages with grouped spec tables, **Interactive Cost & Contract Breakdown Calculator** (12/24/36m, promo expiry, 6% SST, multi-line), Network & Coverage metrics, and sticky bottom bar.
  - [x] Upgraded Side-by-Side Compare (up to **4 plans**, difference highlighter, best-price highlight, shareable links).
- [x] **Late-December 2026 Malaysian Market Data Overhaul (173 Plans, 25 Providers):**
  - [x] Added **CelcomDigi Spark** (4 eSIM-only plans), **Astro Fibre** (4 FTTH plans), **Allo / City Broadband** (4 symmetrical FTTH plans), and **Starlink Malaysia** (2 LEO satellite residential plans).
  - [x] Added missing active MVNO tiers (`redONE` ONE35/ONE45/postpaidPLUS48/postpaidFAMILY 128, `TONE WOW` OG60, `CMLink` Unlimited RM100, `BeONE` M30 Advance).
  - [x] Added **6 Malaysian 365-Day / Annual Validity Passes** (Hotlink Pantas RM30, Tune Talk RM38, redONE ONEyearly RM38, Unifi ACTIVE 365 RM50, Unifi WOW 12M RM180, VIBE Yearly RM150).
  - [x] Resolved all **30 null `contractMonths`**, all **6 null Fibre `uploadMbps`**, and CelcomDigi/Maxis postpaid hotspot policies + CelcomDigi 5G Home WiFi 1TB FUP.
  - [x] Added **Closed & Discontinued Malaysian Telcos Registry** (`Yoodo`, `Altel Consumer Prepaid`, `webe`, `FRiENDi Mobile`, `Tron`) + clear `Dormant` badges for `Mcalls` & `speakOUT`.
  - [x] Updated Dual-5G network facts (U Mobile >85% CoPA / 190+ IBC / Jul 2026 DNB exit; Unifi 5G MOCN Jul 31 2026 cutover; DNB CelcomDigi–Maxis–YTL ownership & Oct 2026 200 MHz contiguous 3.5 GHz spectrum).
  - [x] Added **MNP Port-Out / Switching Guide** for Malaysian telcos.
- [x] **Hardened Cloud Source-Health Checker:** Added realistic browser headers + Playwright headless Chromium retry fallback for WAF-protected (403) telco sites.

## Brand Name & Logo Candidates (Pending Owner Selection)

The current repo stays on `sinyal-my` so `https://skyzea1.github.io/sinyal-my/` never breaks, while an upgraded **Sinyal MY** geometric signal-prism logo is live. Candidate names if rebranding:

| Candidate Name | Positioning | Domain / Handle Idea | Visual Identity Concept |
| --- | --- | --- | --- |
| **PlanMY** *(Top Pick)* | Direct Malaysian counterpart to BestPhonePlans.net — instantly clear for mobile + fibre | `planmy.net` / `myplans.my` | Bold electric-blue `MY` signal-grid monogram + clean Inter wordmark |
| **TelcoRadar MY** | Emphasises live tracking, coverage & closed-telco monitoring | `telcoradar.my` | Concentric 5G radar sweep arc over deep obsidian canvas |
| **JimatPlan** | Authentic Bahasa Malaysia + English hybrid meaning “save on plans” | `jimatplan.my` | Emerald-to-blue dual-wave ringgit/signal emblem |
| **PelanKita** | Friendly consumer-first Malaysian identity (“Our Plans”) | `pelankita.my` | Interlocking dual-network (ULTRA5G + DNB) rings |
| **SinyalMY** *(Current Upgraded)* | Short, memorable, tech-forward (“Signal” in BM) | `sinyal.my` | Upgraded blue gradient signal-prism mark (live now) |

## Upcoming Milestones

### v2.1 — Automated Price-Diff & Coverage Tools
- [ ] Weekly cloud Playwright price-diff scraper that opens PRs when official telco plan cards change price or quota.
- [ ] Interactive **Postcode Fibre & 5G Availability Helper** linking directly to Unifi, TIME, Allo, Maxis, CelcomDigi, U Mobile & MCMC JENDELA checkers.
- [ ] Dedicated **Phone Device Bundle** comparison view (Easy360, Zerolution, U PayLater).

### v2.2 — Multi-Language & Deeper Community Data
- [ ] Bilingual toggle (**English / Bahasa Malaysia**, optional 中文) for guides, filters, and spec labels.
- [ ] Community-verified **5G SA / VoNR / Router Compatibility Matrix** (iPhone 15+/iOS 26.4, Samsung S24–S26, ZTE/Huawei/Oppo 5G CPE routers).
- [ ] Historical price-change sparklines per plan.
