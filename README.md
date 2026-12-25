# Sinyal

**Malaysian plans, made clear.** An independent comparison site for Malaysian mobile, 5G home internet and fibre broadband plans — inspired by the depth and clarity of [bestphoneplans.net](https://bestphoneplans.net), rebuilt for Malaysia.

[![CI](https://github.com/skyzea1/sinyal-my/actions/workflows/ci.yml/badge.svg)](https://github.com/skyzea1/sinyal-my/actions/workflows/ci.yml) [![Deploy to GitHub Pages](https://github.com/skyzea1/sinyal-my/actions/workflows/deploy.yml/badge.svg)](https://github.com/skyzea1/sinyal-my/actions/workflows/deploy.yml) [![Live smoke check](https://github.com/skyzea1/sinyal-my/actions/workflows/live-smoke.yml/badge.svg)](https://github.com/skyzea1/sinyal-my/actions/workflows/live-smoke.yml)

**Live site:** https://skyzea1.github.io/sinyal-my/
**Cloud sandbox:** [open `sinyal-cloud` in Codespaces](https://sinyal-cloud-v6pgp6x6p6jx2pw97.github.dev) · **Repository:** https://github.com/skyzea1/sinyal-my

![Sinyal home page — desktop](docs/screenshots/home-desktop.png)

## What is Sinyal?

Sinyal turns scattered Malaysian telco plan pages into one clear, like-for-like comparison. It covers **146 plans from 21 provider profiles** across four categories, with a dedicated fibre broadband line-up and a provider network map that explains which brands actually ride on which 5G network.

| Category | Plans | What it covers |
| --- | ---: | --- |
| Prepaid | 50 | 30-day and monthly prepaid passes from U Mobile, Unifi Mobile, CelcomDigi, Hotlink, Yes 5G, Tune Talk, ONEXOX, Eastel, VIBE Mobile, redONE, BeONE Mobile, CMLink, TONE WOW, HelloSIM and LIFE Telco |
| Postpaid | 52 | U Mobile, Unifi Mobile, CelcomDigi, Maxis, Hotlink, Yes 5G, ONEXOX and redONE, including contract and no-contract variants where offered |
| 5G home broadband | 18 | U Mobile ULTRA Home 5G, Unifi Air, CelcomDigi 5G Home WiFi, Maxis 5G Home WiFi and Yes 5G Flexi/Gateway |
| Fibre broadband | 26 | Unifi, Maxis, CelcomDigi, TIME, U Mobile and ViewQwest, from 100Mbps to 2Gbps |
| **Total** | **146** | **21 provider profiles; 64 source links (42 distinct plan source pages plus provider pages)** |

### Product highlights

- **Reference-style dark UI** — centered blue-heading hero, search, quick links, five-card deal strip, category-tab plan showcase, browse tiles, gradient editors’ picks, network map, guides, author panel and a dark plan-detail page modeled on bestphoneplans.net.
- **Plan explorer** — search bar, category pills, filter pills for provider, budget, contract, must-have feature and sort, active filter chips, 12-per-page pagination, shareable URL state and a persistent comparison tray.
- **Compare up to three plans** — a persistent shortlist stored in the browser, a floating comparison tray, a shareable comparison link and a side-by-side table covering price, contract, data, hotspot, 5G access, calls, roaming, perks and source links.
- **Provider profiles** — host network, brand type, consumer-friendly description, coverage note, highlights, official links and every catalogued plan grouped by category. The network map explains U Mobile ULTRA5G vs DNB 5G, plus MVNOs and fibre.
- **Five editorial guides** — choosing a mobile plan, U Mobile ULTRA5G vs DNB, fibre vs 5G home internet, the real cost of a ‘free’ router, and a plain-English broadband glossary.
- **Trust by design** — every plan links to its source, confidence is labelled, promo prices are shown next to standard prices, unconfirmed terms are flagged, and the methodology page explains normalisation and independence.
- **Fast static site** — Next.js static export, self-hosted Inter variable font, no remote images, no tracking cookies, responsive from 320px upward, reduced-motion support, keyboard-accessible controls and WCAG-focused automated checks.
- **SEO & sharing** — per-page metadata, canonical URLs, Open Graph/Twitter cards, generated OG image, sitemap, robots rules, JSON-LD for plans, guides and providers.

## Design

Sinyal follows the dark-mode design language of [bestphoneplans.net](https://www.bestphoneplans.net/): a charcoal `#161616` canvas, `#18181b` panels, bright blue `#3b9eff` / `#0070d5` headings and CTAs, Inter typography, a centered search hero, a five-card deal strip, category tabs, dense four-column brand-bordered plan cards, pagination, gradient editorial pick and guide artwork, and reference-style plan detail pages with tabs and spec rows. Branding, copy, icons and compiled data are Sinyal’s own; no BestPhonePlans assets or copy are used.

## Screenshots (captured in the cloud Codespace)

| | |
| --- | --- |
| ![Plan explorer filtered to fibre](docs/screenshots/plans-fibre-desktop.png) **Plan explorer — fibre** | ![Side-by-side comparison](docs/screenshots/compare-desktop.png) **Three-plan comparison** |
| ![Plan detail page](docs/screenshots/plan-detail-desktop.png) **Plan detail — tabs, spec rows & buy box** | ![U Mobile provider profile](docs/screenshots/provider-desktop.png) **Provider profile & network context** |
| ![Mobile home page](docs/screenshots/home-mobile.png) **Mobile home** | ![Guide article](docs/screenshots/guide-desktop.png) **Guide article** |

More: [full desktop home](docs/screenshots/home-full-desktop.png) · [full mobile home](docs/screenshots/home-mobile-full.png) · [mobile explorer](docs/screenshots/plans-mobile.png) · [about](docs/screenshots/about-desktop.png) · [social preview](public/og.png)

## Data and research

The supplied Google Search export was treated as a lead list, not ground truth. Four research passes checked official provider pages live on **25 December 2026**, recorded contradictions with the export, and produced the raw research in [`research/raw/`](research/raw/):

- [`fiber-research.md`](research/raw/fiber-research.md) / [`.json`](research/raw/fiber-research.json) — 26 FTTH plans from six providers. **Allo was excluded** because its official site returned an ‘Under Construction’ placeholder on the review date. TIME 12-month/no-contract variants and add-on bundles were excluded from the like-for-like fibre dataset; Maxis upload speeds and some Maxis contract terms are genuinely unpublished and shown as unknown.
- [`mobile-dnb.md`](research/raw/mobile-dnb.md) / [`.json`](research/raw/mobile-dnb.json) — 65 rows covering CelcomDigi, Hotlink, Yes 5G, Tune Talk, ONEXOX and Maxis. Notable corrections: CelcomDigi Prepaid Power 45 is **300GB FUP** (not 250GB); CelcomDigi 5G Home WiFi Essential is **RM99 → RM79** (not RM89); Yes 5G Infinite Standard/Premium/Ultra prices require a **12-month contract** (no-contract prices are RM88/RM118/RM178); Tune Talk’s ‘from RM26/RM46’ are longer-term pass rates, not standard monthly prices; Maxis Postpaid and Home WiFi plans were added from official pages.
- [`mobile-umobile.md`](research/raw/mobile-umobile.md) / [`.json`](research/raw/mobile-umobile.json) — 40 plans for U Mobile, Unifi Mobile, Eastel and VIBE Mobile. Notable corrections: Unifi PADU 25 4G is capped at **5Mbps** (7Mbps is PADU 50); U Mobile’s 5G wireless broadband lives on a different page from U Home Fibre; ULTRA Home 5G SIM-only and router bundle are both RM78 standard → RM68 promotional; Eastel has no published postpaid plan and VIBE marks postpaid as coming soon.
- [`mobile-mvno.md`](research/raw/mobile-mvno.md) / [`.json`](research/raw/mobile-mvno.json) — nine smaller MVNO profiles and 25 rows. Six brands are included in the comparison (redONE, BeONE Mobile, CMLink, TONE WOW, HelloSIM, LIFE Telco). **Halo Telco’s** monthly cards are Tune Talk Epik+ branded so its plans are listed under Tune Talk instead of duplicated; **Mcalls** and **speakOUT** publish legacy/undated tariffs, so they have provider profiles but no current prices in the catalog. Mcalls and speakOUT legacy rows are marked needs-review in the raw research and intentionally excluded from the consumer comparison.

The supplied export is preserved at [`research/supplied-google-search-export.md`](research/supplied-google-search-export.md). The canonical, validated dataset is [`src/data/catalog.json`](src/data/catalog.json), generated by [`scripts/build-catalog.mjs`](scripts/build-catalog.mjs) from the raw research plus editorial configuration in [`scripts/catalog-config.mjs`](scripts/catalog-config.mjs).

### Current confidence and known gaps

- **145 of 146** catalogued plans are marked `verified-official`; one plan — **Maxis 5G Home WiFi 69** — is `needs-review` because it appears only in a Maxis FAQ table, not as a live plan card.
- **Unconfirmed fields are shown as unknown, not guessed:** Maxis Home Fibre 1Gbps/2Gbps contract length, Maxis Home Fibre upload speeds, U Home Fibre 300Mbps upload speed, and several mobile rate-plan contract lengths or hotspot allowances where the official page is silent.
- **CelcomDigi Prepaid 5G Power+ 65** is not catalogued because no official price or quota could be verified. **Halo Telco, Mcalls and speakOUT** have provider profiles only; no current prices are presented for them.
- Prices, quotas, promotions and network arrangements change. Sinyal is not affiliated with any provider; always confirm final pricing, coverage and terms on the provider’s official page. See the live [methodology](https://skyzea1.github.io/sinyal-my/methodology/) page for normalisation rules and confidence labels.

## Cloud-first development

All project setup, dependency installation, builds, Playwright browser runs, screenshots and tests are executed inside the **GitHub Codespace** — never on the local PC. During the redesign, the local project and research copies were removed and all remaining edits were made directly in the Codespace. GitHub Actions repeats the checks and deploys the site.

### The persistent sandbox

| Setting | Value |
| --- | --- |
| Codespace | `sinyal-cloud-v6pgp6x6p6jx2pw97` (`sinyal-cloud`) |
| Repository / branch | `skyzea1/sinyal-my` · `main` |
| Machine | `basicLinux32gb` — 2 cores, 8 GB RAM, 32 GB storage |
| Base | Ubuntu 22.04 devcontainer with Node 22, GitHub CLI and the official `sshd` feature |
| Idle timeout | 240 minutes |
| Retention | 43,200 minutes (30 days — GitHub’s maximum retention setting) |
| Web URL | https://sinyal-cloud-v6pgp6x6p6jx2pw97.github.dev |
| Installed for QA | npm dependencies, Playwright 1.55, Chromium headless shell + system libraries |

Codespaces persist their filesystem across stops; this one auto-stops after four hours idle to conserve quota and is retained for up to 30 days. Reopen it from GitHub or with `gh codespace ssh -c sinyal-cloud-v6pgp6x6p6jx2pw97`.

```bash
# From any machine with GitHub CLI authenticated:
gh codespace ssh -c sinyal-cloud-v6pgp6x6p6jx2pw97
cd /workspaces/sinyal-my
npm ci
npx playwright install --with-deps chromium   # already installed in sinyal-cloud
npm run dev -- --host 0.0.0.0                 # preview on forwarded port 3000
npm run verify                                # lint, typecheck, data, unit, build, Playwright
```

### No local runtime

Do not install dependencies, build, run scripts or launch browsers on the local PC for this project. Use the Codespace for development and GitHub Actions for CI and deployment; the Codespace is the persistent cloud sandbox and all commands above run there.

## GitHub Actions and merge flow

| Workflow | Trigger | What it does |
| --- | --- | --- |
| [`ci.yml`](.github/workflows/ci.yml) | Every pull request, push to `main`, manual | **Quality & unit tests:** `npm ci`, lint, typecheck, data validation, 26 unit tests, non-blocking source-health snapshot. **Playwright E2E & accessibility:** Chromium install, root-path build, 20 browser tests including home showcase tabs, pagination, hydration-error and axe checks. **Production build:** base-path build, export assertions, uploads `site-dist` artifact. |
| [`deploy.yml`](.github/workflows/deploy.yml) | CI completed successfully on `main`, manual dispatch | Downloads the CI `site-dist` artifact (or builds on manual dispatch), configures Pages, uploads the Pages artifact and deploys to the `github-pages` environment. |
| [`live-smoke.yml`](.github/workflows/live-smoke.yml) | After a successful Pages deployment, weekly schedule, manual | Waits for the Pages CDN, then runs Chromium against the live URL: home/assets, mobile menu, fibre filter, add-to-compare, comparison persistence, sitemap, robots, favicon and OG image. |
| [`source-health.yml`](.github/workflows/source-health.yml) | Monthly schedule and manual | Visits every official source URL in the catalog, distinguishes reachable / blocked-by-site / needs-review, uploads JSON + Markdown reports and opens or comments on a `source-health` issue. Reachability is not price verification. |
| [`dependabot-auto-merge.yml`](.github/workflows/dependabot-auto-merge.yml) | CI completed on a pull request, manual | For open Dependabot PRs whose CI passed, enables squash auto-merge and deletes the branch after merge. Major updates are ignored by Dependabot config, and the workflow uses only the runner’s GitHub CLI (no third-party action). |
| [`dependabot.yml`](.github/dependabot.yml) | Weekly, Mondays Asia/Singapore | Grouped npm and GitHub Actions patch/minor PRs; semver-major updates are ignored. |

**Merge workflow:** create a branch → open a PR using the template → CI must pass → squash merge → `main` triggers the Pages deployment → live smoke check runs against the deployed URL. Branch rules require the CI checks on `main`; repository auto-merge, squash-only merges and delete-branch-on-merge are enabled. Dependabot patch/minor PRs are auto-merged only after the required checks are green. For data corrections, use the **Data correction** issue template or a PR that includes official source URLs.

## Project structure

```text
├── .devcontainer/          # Ubuntu + Node 22 + sshd cloud sandbox definition
├── .github/                # CI, Pages deploy, live smoke, source health, Dependabot
├── docs/screenshots/       # Screenshots captured in the Codespace
├── public/                 # favicon, OG image, .nojekyll
├── research/
│   ├── raw/                # Normalized research JSON + human notes for every batch
│   └── supplied-google-search-export.md
├── scripts/
│   ├── build-catalog.mjs   # Research + editorial config → canonical catalog
│   ├── catalog-config.mjs  # Networks, provider profiles, overrides, editorial labels
│   ├── validate-data.ts    # Schema, source and relationship validation
│   ├── generate-og.mjs     # Playwright-rendered 1200×630 social image
│   ├── capture-screenshots.mjs
│   ├── check-sources.mjs   # Source-health report
│   ├── audit-catalog.mjs   # Quick label audit helper
│   └── pw-summary.mjs      # Concise Playwright JSON failure summary
├── src/
│   ├── app/                # App Router pages, metadata routes, CSS
│   ├── components/         # Header, footer, home showcase, explorer, plan cards, compare tray/table, guides
│   ├── data/               # catalog.json, guides.ts, picks.ts
│   └── lib/                # Types, catalog queries, filtering, compare, format, validation, guides
├── tests/
│   ├── unit/               # Vitest — 26 tests
│   ├── e2e/                # Playwright — 20 tests (desktop, mobile, accessibility)
│   └── live/               # Live GitHub Pages smoke tests
├── package.json / package-lock.json
└── next.config.ts          # output: export, basePath /sinyal-my, trailingSlash
```

## Updating the data

1. Edit the relevant research JSON in `research/raw/` (or add a new research bundle) with official source URLs and a review date. Put consumer-facing caveats and concise promo notes in `scripts/catalog-config.mjs`.
2. Rebuild the canonical catalog: `npm run build:catalog`.
3. Run `npm run validate:data` and `npm run test:unit`. Fix any schema, source or editorial errors.
4. Run `npm run verify` in the Codespace for the full browser/accessibility suite.
5. Open a PR with the official source link. After CI passes and it is squashed into `main`, the site redeploys automatically.

## Quality evidence

- **Cloud build:** Next.js static export generated **185 static pages** in the Codespace (home, explorer, compare, 146 plan detail pages, 21 provider profiles, 5 guides, 5 static info pages, metadata routes).
- **Data validation:** 146 plans, 21 providers, 3 networks, 42 distinct plan source pages, 5 guides, 4 editors’ picks; zero errors; five intentional warnings (two fibre contract terms needing confirmation, three profile-only providers).
- **Unit tests:** 26 passed.
- **Playwright E2E:** 20 passed, 0 failed in the Codespace — home showcase tabs, hero search, browse tiles, filter pills and URL state, 12-per-page pagination, comparison workflow, plan detail tabs/specs, guides, provider directory, mobile layout, overflow checks and axe accessibility checks on home, explorer, compare, guide and provider pages.
- **Visual review:** redesigned desktop home, full home, fibre explorer, plan detail, three-plan comparison, provider profile, guide, OG image and mobile home screenshots captured from the built export in the Codespace and inspected against the reference design.
- **Cloud CI/CD:** see the badge links above and the [Actions runs](https://github.com/skyzea1/sinyal-my/actions). The live smoke workflow verifies the deployed GitHub Pages URL after each successful deployment.

## Independence and disclaimer

Sinyal is an independent comparison project. It is not affiliated with, endorsed by, or acting as an agent for any telecommunications provider. Brand names and illustrative colours belong to their respective owners. Prices, promotions, coverage and plan terms are point-in-time research and can change; verify with the provider before buying. No affiliate links or sponsored placements are present in this edition.

## License

Code released under the [MIT License](LICENSE). Editorial content and compiled data are provided for information only; official provider content remains the property of its respective owner.
