# Sinyal MY — Malaysian Mobile, 5G Home, Fibre & Satellite Plan Comparison

[![CI](https://github.com/skyzea1/sinyal-my/actions/workflows/ci.yml/badge.svg)](https://github.com/skyzea1/sinyal-my/actions/workflows/ci.yml) [![Deploy to GitHub Pages](https://github.com/skyzea1/sinyal-my/actions/workflows/deploy.yml/badge.svg)](https://github.com/skyzea1/sinyal-my/actions/workflows/deploy.yml) [![Live smoke check](https://github.com/skyzea1/sinyal-my/actions/workflows/live-smoke.yml/badge.svg)](https://github.com/skyzea1/sinyal-my/actions/workflows/live-smoke.yml)

**Live site:** https://skyzea1.github.io/sinyal-my/  
**Cloud sandbox:** [open `sinyal-cloud` in Codespaces](https://sinyal-cloud-v6pgp6x6p6jx2pw97.github.dev) · **Roadmap:** [ROADMAP.md](ROADMAP.md)

![Sinyal v2 redesigned home page](docs/screenshots/home-desktop.png)

## What is Sinyal?

Sinyal is an independent, open-source Malaysian telco and broadband comparison platform modelled directly on [bestphoneplans.net](https://www.bestphoneplans.net/) and built specifically for Malaysia’s **late-2026 dual-5G, FTTH fibre, and satellite landscape**.

- **174 verified plans** across **25 provider profiles** (22 active consumer brands, 1 community partner, 2 dormant legacy brands) plus a dedicated **Closed & Discontinued Malaysian Telcos Registry** (Yoodo, Altel Consumer Prepaid, webe, FRiENDi Mobile, Tron).
- **Zero unresolved contract terms** (`nullContracts = 0`) and **zero missing fibre upload speeds** (`nullFibreUploads = 0`).
- **Custom SVG brand logos** for every single Malaysian telco & fibre ISP, plus an upgraded **Sinyal MY** geometric signal-prism logo.
- **Faithful `bestphoneplans.net` UI + Dark/Light Mode:** sleek 1px brand-bordered plan cards, category-aware spec groups, `⌘K` instant search, interactive **Cost & Contract Breakdown Calculator** (12/24/36m + 6% SST + multi-line), and **4-plan side-by-side comparison** with difference highlighting.

| Category | Plans | Highlights |
| --- | ---: | --- |
| **Prepaid** | 65 | U Mobile, Unifi, CelcomDigi, **CelcomDigi Spark (eSIM)**, Hotlink, Yes 5G, Tune Talk, ONEXOX, Eastel, VIBE Mobile, redONE, BeONE, CMLink, TONE WOW, HelloSIM, LIFE Telco — including **6 × 365-Day Annual Backup SIMs** |
| **Postpaid** | 54 | Contract-free SIM-only & contract tiers across U Mobile, Unifi, CelcomDigi, Maxis, Hotlink, Yes 5G, ONEXOX, redONE (incl. family plans) |
| **5G & Wireless Home** | 20 | U Mobile ULTRA Home 5G (incl. Wi-Fi 7 Pro & Borneo), Unifi Air, CelcomDigi 5G Home WiFi (1TB FUP), Maxis 5G Home WiFi, Yes 5G Flexi/Gateway, and **Starlink Malaysia** LEO Satellite |
| **Fibre Broadband** | 34 | Unifi, TIME, Maxis, CelcomDigi, U Mobile, **Astro Fibre**, **Allo City Broadband**, and ViewQwest (50Mbps–2Gbps with verified upload speeds) |
| **Total** | **173** | **25 providers + 5 closed telcos tracked · Reviewed 27 Dec 2026** |

## Screenshots (Captured in Cloud Codespace)

| | |
| --- | --- |
| ![Fibre explorer](docs/screenshots/plans-fibre-desktop.png) **Plan Explorer — Fibre + 6% SST & Filters** | ![Plan detail](docs/screenshots/plan-detail-desktop.png) **Plan Detail — Grouped Specs & Cost Calculator** |
| ![Side-by-side comparison](docs/screenshots/compare-desktop.png) **Side-by-Side Comparison (up to 4 plans)** | ![Providers directory](docs/screenshots/providers-desktop.png) **Providers, Brand Logos & Closed Telcos** |
| ![Mobile home](docs/screenshots/home-mobile.png) **Mobile Home** | ![MNP Port-Out Guide](docs/screenshots/guide-desktop.png) **MNP Port-Out Guide** |

## Late-December 2026 Data Highlights

- **Dual-5G Network Reality:** Reflects U Mobile’s independent **ULTRA5G** network (>85% CoPA, 190+ IBC sites, native 5G SA on n28 + n78 after exiting DNB on 1 Jul 2026), **Unifi Mobile’s** 31 Jul 2026 5G MOCN cutover to U Mobile (with TM + Maxis 4G fallback), and **DNB’s** Oct 2026 ownership transition (CelcomDigi, Maxis, YTL Power) + **200 MHz contiguous 3.5 GHz** spectrum assignment.
- **New Providers Added:** CelcomDigi Spark (eSIM-only from RM12), Astro Fibre (50M–800M), Allo / City Broadband (symmetrical 100M–1Gbps from RM69), and Starlink Malaysia (Residential 100 RM135 & Standard RM235).
- **Closed & Dormant Telco Tracker:** Clearly flags closed brands (**Yoodo** shut down 29 Aug 2024; **Altel Consumer Prepaid** closed 31 Dec 2022; **webe**, **FRiENDi**, **Tron**) and dormant Pavo MVNOs (**Mcalls**, **speakOUT**) with active alternatives.

## Cloud-Only Development & CI/CD

All builds, scripts, Chromium/Playwright tests, screenshots and deployments run strictly in the cloud (**GitHub Codespaces** + **GitHub Actions**) — never on a local PC.

```bash
gh codespace ssh -c sinyal-cloud-v6pgp6x6p6jx2pw97
cd /workspaces/sinyal-my
npm run build:catalog
npm run verify          # lint, typecheck, validate:data, unit tests, static build, Playwright + axe
npm run generate:og
npm run screenshots
```

See [ROADMAP.md](ROADMAP.md) for completed v2.0 milestones, brand-name candidates (`PlanMY`, `TelcoRadar MY`, `JimatPlan`, `PelanKita`, `SinyalMY`), and upcoming v2.1–v2.2 plans.

## License

Code released under the [MIT License](LICENSE). Independent project; all telco trademarks belong to their respective owners.
