# Sinyal — Malaysian Consumer Fibre Broadband Research (FTTH)

**Researched:** 2026-12-25 (Asia/Singapore) · **Currency:** RM per month · **Scope:** consumer fibre-to-the-home (FTTH) broadband in Malaysia

**Companion data:** `research/sinyal/fiber-research.json` (normalized plans, provider profiles, source registry).

## 1. Executive summary

- **26 current consumer fibre plans across 6 providers:** Unifi (5), Maxis (5), CelcomDigi (5), TIME (4), U Mobile (4), ViewQwest (3).
- **Source export reviewed:** `Google-Search_Telco-and-mvno-that-use-5g-umobile_20261225-1443.md` contains only mobile prepaid/postpaid material (U Mobile, Unifi Mobile, Eastel, Vibe Mobile). It has **no fibre plans or prices**; no fibre figure in this research comes from it.
- **Allo excluded:** `allo.com.my` returned an **“Under Construction”** placeholder on 2026-12-25, so no consumer plan or price was verifiable.
- **Method:** live official provider pages only (Firecrawl scrape and/or direct HTTP), plus official FAQs, T&Cs and help-centre articles for terms that the plan pages omit. No third-party price aggregators were used.
- **Confidence:** all 26 plans are `verified-official` for the fields recorded; unverified fields are left `null` and flagged below.

### Key findings

1. **Entry-level 100Mbps** is advertised around **RM79–RM99/month** effective across Unifi, Maxis, CelcomDigi and U Mobile. **2Gbps** costs **RM319–RM379/month** (Unifi RM319, Maxis RM319, CelcomDigi RM319, TIME RM379). ViewQwest's top consumer tier on its page is 1Gbps.
2. **Promotions work differently:** Unifi's RM89/129/149 are framed as ongoing “forever” discounts off RRP; Maxis gives RM10/month off for the first 24 months; CelcomDigi's monthly discount is tied to an existing eligible Postpaid line and it adds a limited-time **3 months free**; TIME's 600Mbps is RM99 for the first 6 months then RRP RM139; U Mobile shows limited-time promo prices against struck-through normal prices; ViewQwest discounts the first 9 months of a 36-month contract.
3. **Contracts:** most plans are **24 months**. ViewQwest requires **36 months**. Maxis says plans come with a **24- or 36-month** contract; its 100/300/500Mbps rebate plans are explicitly 24 months, while the 1Gbps/2Gbps plan cards do not state which.
4. **Upload speeds are often much lower than download:** Unifi 100/300Mbps upload only **50Mbps** and 500Mbps uploads **100Mbps**; CelcomDigi 100/300 upload **50Mbps** and 500 uploads **100Mbps**; TIME uploads **200/500/500/500Mbps** on its 200M/600M/1G/2G tiers. ViewQwest markets symmetrical speeds on-net but warns off-net partner speeds may be asymmetrical. **Maxis does not publish upload speeds** for its current plans on the pages reviewed.
5. **Installation:** standard installation is free/waived at Maxis, CelcomDigi, TIME, ViewQwest and is advertised free by U Mobile. Unifi's plan page did not state an installation fee or waiver.
6. **Official-page inconsistencies found and flagged:** CelcomDigi's help FAQ lists extra Campaign Rebates beyond what the main page tab shows; U Mobile's T&C lists older prices and omits the 300Mbps tier; Maxis's store comparison table lists older WiFi generations for 1G/2G than its plan cards/FAQ. Each is documented in the provider notes below.

## 2. Master comparison table (26 plans)

`Standard` is the normal/RRP monthly price; `Promo` is the lower promotional or conditional price shown. “—” = no separate promo price shown. Upload “not published/not stated” means the provider page reviewed did not give it (see caveats).

| Provider | Plan | Standard (RM/mth) | Promo (RM/mth) | Down / Up (Mbps) | Contract (mths) | Pricing basis / promo |
|---|---|---:|---:|---:|---:|---|
| Unifi | Unifi Home Fibre 100Mbps | 99 | 89 | 100 / 50 | 24 | RRP RM99 → RM89 ongoing ('forever'); 3 months free |
| Unifi | Unifi Home Fibre 300Mbps | 139 | 129 | 300 / 50 | 24 | RRP RM139 → RM129 ongoing ('forever'); 3 months free |
| Unifi | Unifi Home Fibre 500Mbps | 159 | 149 | 500 / 100 | 24 | RRP RM159 → RM149 ongoing ('forever'); 3 months free |
| Unifi | Unifi Home Fibre 1Gbps | 289 | 249 | 1000 / 500 | 24 | RRP RM289 → RM249 ('save RM40') |
| Unifi | Unifi Home Fibre 2Gbps | 319 | — | 2000 / 1000 | 24 | Only RM319/month shown |
| Maxis | Maxis Home Fibre 100Mbps | 99 | 89 | 100 / not published | 24 | RRP RM99 → RM89 for first 24 months (RM10×24 rebate) |
| Maxis | Maxis Home Fibre 300Mbps | 139 | 129 | 300 / not published | 24 | RRP RM139 → RM129 for first 24 months; store +RM50 TNG |
| Maxis | Maxis Home Fibre 500Mbps | 159 | 149 | 500 / not published | 24 | RRP RM159 → RM149 for first 24 months; store +RM100 TNG |
| Maxis | Maxis Home Fibre 1Gbps | 249 | — | 1000 / not published | Not stated (24 or 36) | RM249/month standard; store +RM100 TNG |
| Maxis | Maxis Home Fibre 2Gbps | 319 | — | 2000 / not published | Not stated (24 or 36) | RM319/month standard; store +RM200 TNG |
| CelcomDigi | CelcomDigi Fibre 100Mbps | 99 | — | 100 / 50 | 24 | RRP RM99; no monthly discount shown; 3 months free |
| CelcomDigi | CelcomDigi Fibre 300Mbps | 139 | 129 | 300 / 50 | 24 | RRP RM139; RM129 with eligible existing Postpaid; 3 months free |
| CelcomDigi | CelcomDigi Fibre 500Mbps | 159 | 149 | 500 / 100 | 24 | RRP RM159; RM149 with eligible existing Postpaid; 3 months free |
| CelcomDigi | CelcomDigi Fibre 1Gbps | 249 | 239 | 1000 / 500 | 24 | RRP RM249; RM239 with eligible existing Postpaid; 3 months free |
| CelcomDigi | CelcomDigi Fibre 2Gbps | 319 | 309 | 2000 / 1000 | 24 | RRP RM319; RM309 with eligible existing Postpaid; 3 months free |
| TIME | TIME Fibre Home 200Mbps | 99 | — | 200 / 200 | 24 | RM99/month standard |
| TIME | TIME Fibre Home 600Mbps | 139 | 99 | 600 / 500 | 24 | RRP RM139 → RM99 for first 6 months |
| TIME | TIME Fibre Home 1Gbps | 199 | — | 1000 / 500 | 24 | RM199/month standard |
| TIME | TIME Fibre Home 2Gbps | 379 | — | 2000 / 500 | 24 | RM379/month standard |
| U Mobile | U Home Fibre 100Mbps | 99 | 79 | 100 / 100 | 24 | Normal RM99 → limited-time RM79 |
| U Mobile | U Home Fibre 300Mbps | 139 | 119 | 300 / not stated | 24 | Normal RM139 → limited-time RM119 |
| U Mobile | U Home Fibre 500Mbps | 159 | 139 | 500 / 500 | 24 | Normal RM159 → limited-time RM139 |
| U Mobile | U Home Fibre 1Gbps | 289 | 269 | 1000 / 1000 | 24 | Normal RM289 → limited-time RM269 |
| ViewQwest | ViewQwest Home Fibre Broadband 300Mbps | 108 | 88 | 300 / 300 | 36 | RM108 after first 9 months; RM88 first 9 months; excl SST |
| ViewQwest | ViewQwest Home Fibre Broadband 500Mbps | 148 | 98 | 500 / 500 | 36 | RM148 after first 9 months; RM98 first 9 months; excl SST |
| ViewQwest | ViewQwest Home Fibre Broadband 1Gbps | 198 | 118 | 1000 / 1000 | 36 | RM198 after first 9 months; RM118 first 9 months; excl SST |

## 3. Provider detail

### 3.1 Unifi — 5 plans

- **Official source:** [Unifi Fibre Broadband](https://unifi.com.my/fibre-broadband) — “Get Unifi Unlimited Fibre Broadband & Home Internet Plans”.
- **Coverage:** subject to Unifi fibre coverage at the address; check [Unifi coverage](https://unifi.com.my/check-coverage). Same-day installation only for eligible customers in selected Klang Valley areas.
- **Contract:** page states “24-month contract. All plans include a 30-day Unifi TV trial for new subscribers.”
- **Installation fee/waiver:** **not stated** on the plan page reviewed (recorded as `null`).
- **Data:** unlimited fibre broadband. Voice calls not mentioned on the plan page.

| Plan | Standard / promo | Down / Up | Router & perks |
|---|---:|---|---|
| Unifi Home Fibre 100Mbps | RM99 RRP → **RM89/mth** ongoing | 100 / 50 Mbps | WiFi 6 Combo Box; 3 months free for new subscribers; 30-day Unifi TV trial; 24-hour service restoration. Best for 2–4 devices. |
| Unifi Home Fibre 300Mbps | RM139 RRP → **RM129/mth** ongoing | 300 / 50 Mbps | WiFi 6 Combo Box; 3 months free; 30-day Unifi TV trial; 24-hour restoration. Best for 4–6 devices. |
| Unifi Home Fibre 500Mbps | RM159 RRP → **RM149/mth** ongoing | 500 / 100 Mbps | WiFi 6 Combo Box; 3 months free; 30-day Unifi TV trial; 24-hour restoration. Best for 6–8 devices. |
| Unifi Home Fibre 1Gbps | RM289 RRP → **RM249/mth** | 1000 / 500 Mbps | WiFi 7 Combo Box; 30-day Unifi TV trial with 70+ channels; 12 business hours restoration; remote monitoring (Premium Service). No “3 Months Free” badge. Best for 8–10 devices. |
| Unifi Home Fibre 2Gbps | **RM319/mth** (no RRP shown) | 2000 / 1000 Mbps | WiFi 7 Combo Box; 30-day Unifi TV trial with 70+ channels; 12 business hours restoration; remote monitoring. No “3 Months Free” badge. Best for 10+ devices. |

**Notes / caveats:**
- For 100/300/500Mbps the page shows both RRP (RM99/RM139/RM159) and a lower RM89/RM129/RM149 price with “Save RM10 every month, forever”. The JSON stores RRP in `price` and RM89/129/149 in `promoPrice`, with `promoNote` clarifying it is an ongoing discount rather than a limited-time rate.
- “3 Months Free” badges and “30 Days of Unifi TV trial” appear on 100/300/500Mbps for new subscribers. 1Gbps/2Gbps show only the 30-day Unifi TV trial with 70+ channels.
- 1Gbps/2Gbps get WiFi 7 Combo Box, 12-business-hour restoration and remote monitoring; 100–500Mbps get WiFi 6 Combo Box and 24-hour restoration.
- Add-ons shown on the page (not part of the fibre price): TV packs, Netflix bundles from RM122.90/month, Smart Home from RM15/month.

### 3.2 Maxis — 5 plans

- **Official sources:** [Maxis Home Fibre](https://www.maxis.com.my/en/broadband/maxis-fibre/) (plan cards, RRP/promo prices) and [Maxis online store fibre listing](https://store.maxis.com.my/broadband/fibre) (online-store TNG credits). Supporting: [Home Fibre plans FAQ](https://www.maxis.com.my/en/faq/products-services/home-internet/fibre/home-fibre-plans), [general Fibre FAQ](https://www.maxis.com.my/en/faq/products-services/home-internet/fibre/general), [installation FAQ](https://www.maxis.com.my/en/faq/products-services/home-internet/fibre/installation), [Limited Time Offer T&C](https://www.maxis.com.my/en/terms-conditions/promotions/home-internet/home-fibre-limited-time-offer), [Home Fibre SSTC](https://www.maxis.com.my/terms-conditions/personal/broadband/maxis-fibre/).
- **Coverage:** subject to Maxis Home Fibre coverage at the service address; coverage checker on the store page. Register interest where not yet available.
- **Installation:** standard installation **free of charge**; non-standard work (hidden cabling, over ceiling, etc.) is chargeable. Cabling beyond the first 100m from the nearest Fibre Distribution Panel is RM35 per 5m. (Installation FAQ.)
- **Voice:** available for all plans — local voice calls pay-per-use; add RM10/month for unlimited calls; free DECT phone for new customers on unlimited voice calls.
- **Data:** unlimited data for all plans.

| Plan | Standard / promo | Down / Up | Router & perks |
|---|---:|---|---|
| Maxis Home Fibre 100Mbps | RM99 RRP → **RM89/mth** first 24 months | 100 / not published | WiFi 6 certified router (free for new installations); RM10/month rebate × 24 months; free standard installation. Store listing: REBATE RM10×24 (no TNG credit shown). Best for 2–3 devices. |
| Maxis Home Fibre 300Mbps | RM139 RRP → **RM129/mth** first 24 months | 300 / not published | WiFi 6 router; RM10/month rebate × 24 months; store listing adds **RM50 TNG eWallet credit** (“SAVE RM240 + RM50 TNG”). Best for 4–5 devices. |
| Maxis Home Fibre 500Mbps | RM159 RRP → **RM149/mth** first 24 months | 500 / not published | WiFi 6 router; RM10/month rebate × 24 months; store listing adds **RM100 TNG eWallet credit** (“SAVE RM240 + RM100 TNG”). Best for 6–8 devices. |
| Maxis Home Fibre 1Gbps | **RM249/mth** (no monthly discount shown) | 1000 / not published | Premium WiFi 7 certified router; free standard installation; store listing: **FREE RM100 TNG eWallet credit**. Best for 8–10 devices. |
| Maxis Home Fibre 2Gbps | **RM319/mth** (no monthly discount shown) | 2000 / not published | Premium WiFi 7 certified router (FAQ: 2Gbps includes WiFi 7 router); free standard installation; store listing: **FREE RM200 TNG eWallet credit**. Best for 10+ devices. |

**Notes / caveats:**
- **Promo:** Maxis Home Fibre Limited Time Offer T&C (version 17 Jan 2024, “until further notice”) gives RM10/month rebate for 24 months on the 100/300/500Mbps plans; rebate starts within the first or second month after installation and is spread over 24 months. After the rebate period the full monthly charge applies. The T&C confirms a **24-month commitment period (inclusive of rebate duration)** for those plans.
- **1Gbps/2Gbps contract:** the general Maxis Fibre FAQ says “all plans come with a 24-month or 36-month contract”; the 1Gbps/2Gbps cards do not state which. `contractMonths` is therefore `null` for those two plans. The Home Fibre SSTC also describes a minimum commitment of 24 or 36 months.
- **Upload speeds not published:** Maxis plan pages, store listing and FAQs reviewed do not state upload speeds for the current plans. The SSTC appendix lists legacy plans/prices (30/100/300/500/800Mbps) and was not applied to the current lineup. `uploadMbps` is `null` for all Maxis plans.
- **Router discrepancy:** main plan cards and FAQ say WiFi 7 routers are exclusive to 1Gbps/2Gbps, and WiFi 6 for the rest. The store page's text comparison table still lists WiFi 6/6E for 1Gbps/2Gbps. This dataset follows the plan cards/FAQ (WiFi 7 for 1Gbps/2Gbps).
- **TNG credits** come from the online store listing (`store.maxis.com.my`); they are one-off eWallet credits, not monthly discounts, and may be online-store/period-specific.
- Maxis T&C says charges exclude applicable taxes.

### 3.3 CelcomDigi — 5 plans

- **Official sources:** [CelcomDigi Home Fibre](https://www.celcomdigi.com/fibre/home-fibre) (plan cards, existing-postpaid vs new-customer tabs) and [CelcomDigi Fibre plans, installation and billing FAQs](https://help.celcomdigi.com/en/support/solutions/articles/70000657275-celcomdigi-fibre-plans-installation-and-billing-faqs) (RRP, upload speeds, devices, rebates, contract).
- **Coverage:** subject to CelcomDigi Fibre coverage check at the address. Where fibre is unavailable, CelcomDigi suggests Home WiFi as an alternative.
- **Contract:** help FAQ: “Yes, all new CelcomDigi Fibre plans come with a 24-month contract.” Early termination penalty is remaining contract months × monthly fee or RM500, whichever is higher.
- **Installation:** free per plan cards (“Free WiFi router + installation”). First bill includes a pro-rated monthly fee and a one-time RM10 processing fee; rebates may take up to 60 days to be reflected. Foreigners: RM300 deposit.
- **Data:** unlimited Internet on all plans. Voice calls not mentioned.

| Plan | Standard (RRP) / promo | Down / Up | Router & perks |
|---|---:|---|---|
| CelcomDigi Fibre 100Mbps | **RM99/mth**; no monthly discount shown | 100 / 50 Mbps | Free WiFi 6 router + installation; unlimited Internet; limited-time FREE first 3 months; Home Mesh add-on from RM15/mth; Home Backup RM9/mth. |
| CelcomDigi Fibre 300Mbps | RM139 RRP → **RM129/mth** for existing eligible Postpaid | 300 / 50 Mbps | Free WiFi 7 router + installation; unlimited high-speed Internet; FREE first 3 months; RM10/mth rebate for 24 months with eligible Postpaid; Home Mesh from RM15/mth; Home Backup RM9/mth. |
| CelcomDigi Fibre 500Mbps | RM159 RRP → **RM149/mth** for existing eligible Postpaid | 500 / 100 Mbps | Free WiFi 7 router **+ 1 mesh node** (new sign-ups after 28 May 2026 per help FAQ); free installation; unlimited high-speed Internet; FREE first 3 months; RM10/mth rebate (24 months) with eligible Postpaid; Home Mesh from RM15/mth; Home Backup RM9/mth. |
| CelcomDigi Fibre 1Gbps | RM249 RRP → **RM239/mth** for existing eligible Postpaid | 1000 / 500 Mbps | Free Premium WiFi 7 router **+ 1 mesh node** (new sign-ups after 28 May 2026); free installation; unlimited ultra-fast Internet; FREE first 3 months; RM10/mth rebate (24 months) with eligible Postpaid; Home Mesh RM20/mth; Home Backup RM9/mth. |
| CelcomDigi Fibre 2Gbps | RM319 RRP → **RM309/mth** for existing eligible Postpaid | 2000 / 1000 Mbps | Free Premium WiFi 7 router **+ 1 mesh node** (new sign-ups after 28 May 2026); free installation; unlimited ultra-fast Internet; fastest available connectivity; FREE first 3 months; RM10/mth rebate (24 months) with eligible Postpaid; Home Mesh RM20/mth; Home Backup RM9/mth. |

**Notes / caveats:**
- **Two price views on the main page:** “Existing Postpaid customer” tab shows RM309/239/129/149 for 2Gbps/1Gbps/300/500 (RM10/month below the new-customer prices); “New customer” tab shows RM319/249/139/159; 100Mbps is RM99 on both. The RM10 monthly rebate applies to CelcomDigi Postpaid plans with monthly fee RM60 and above and lasts 24 months. `promoPrice` in the JSON uses the existing-postpaid price for the four eligible tiers; `price` is the RRP/new-customer monthly commitment.
- **Help FAQ lists larger conditional rebates than the main page:** for eligible CelcomDigi Postpaid customers it tabulates Monthly Rebate + Campaign Rebate giving net fibre commitment of **RM89 (100Mbps), RM99 (300Mbps), RM139 (500Mbps), RM189 (1Gbps), RM259 (2Gbps)**. The main page tab only reflects the RM10 rebate. These campaign figures are recorded as conditional notes in each plan's `notes`, not as `promoPrice`, because the main page did not display them and they depend on postpaid eligibility/active line. Confirm at sign-up.
- **Limited-time FREE 3 months:** headline “Enjoy FREE Home Fibre for 3 months — Limited time offer” and a “Free 3 months” badge on each plan card. Help FAQ confirms the free-months offer runs concurrently with monthly/campaign rebates. Recorded in `promoNote`/`perks`, not as a numeric `promoPrice`.
- **Upload speeds** from the help FAQ table: 100Mbps→50, 300Mbps→50, 500Mbps→100, 1Gbps→500, 2Gbps→1Gbps.
- **Taxes:** help FAQ worked example states “Total amount due RM99 (exclude 6% service tax)”; prices should be treated as excluding 6% service tax unless stated otherwise.
- **Devices:** help FAQ lists 100Mbps: 1× WiFi 6 router; 300Mbps: 1× WiFi 7 router (new sign-ups after 28 May 2026); 500Mbps: 1× WiFi 7 router + 1× mesh node; 1Gbps: 1× Premium WiFi 7 router + 1× mesh node; 2Gbps: 1× Premium WiFi 7 router + 1× mesh node (mesh-node bundles for new sign-ups after 28 May 2026).

### 3.4 TIME — 4 plans (24-month tab)

- **Official source:** [TIME Internet homepage](https://www.time.com.my/) — “Home WiFi 600Mbps from RM99 | Time Internet”; plan section has 24 Months / 12 Months / No Contract tabs. Supporting: [TIME No Contract page](https://www.time.com.my/product-no-contract).
- **Coverage:** TIME fibre-covered areas only; check [TIME coverage](https://www.time.com.my/check-coverage). **2Gbps only in selected locations** (page T&C note). FTTR also selected locations. Contract is tied to the service address; relocation subject to coverage.
- **Contract:** 24 months for the plans included. Page T&C note: “All promotions displayed are applicable to 24-month contract plans and available for a limited time only.”
- **Installation:** **FREE** on all four 24-month plan cards.
- **Network:** TIME says it fully owns its fibre network (“100% Fibre, 100% Ours”).
- **Data:** plan cards reviewed do not explicitly state “unlimited” or publish a data cap; `dataGb` is left `null` and `dataSummary` records “data cap not stated on plan card” rather than asserting unlimited.
- **Voice:** not included; to use voice services a fixed-line phone is required and sold separately (page T&C note 6).
- **Taxes:** prices subject to 6% Service Tax where applicable (page note 1).

| Plan | Standard / promo | Down / Up | Router & perks |
|---|---:|---|---|
| TIME Fibre Home 200Mbps | **RM99/mth** | 200 / 200 Mbps | WiFi 6 router; FREE installation; 24/7 support; mesh add-on from RM15/mth. |
| TIME Fibre Home 600Mbps | RRP RM139 → **RM99/mth for first 6 months** | 600 / 500 Mbps | WiFi 7 router; FREE installation; limited-time offer RM99 first 6 months then RRP RM139; 24/7 support; mesh from RM15/mth; FTTR from RM27.50/mth. |
| TIME Fibre Home 1Gbps | **RM199/mth** | 1000 / 500 Mbps | WiFi 7 router; FREE installation; 24/7 support; mesh from RM15/mth; FTTR from RM27.50/mth. Homepage also shows a 24-month 1Gbps card that bundles WiFi 7 router + WiFi 7 mesh at RM199/mth — see caveat. |
| TIME Fibre Home 2Gbps | **RM379/mth** | 2000 / 500 Mbps | “High-performance WiFi router” included (WiFi generation not specified on card); FREE installation; 24/7 support; mesh from RM15/mth. Selected locations only. |

**Notes / caveats:**
- **Only the 24-month plans are in the JSON.** TIME's homepage also lists 12-month variants (200Mbps RM119 with WiFi 6; 600Mbps RM159 with WiFi 6; 1Gbps RM219 with WiFi 6) and no-contract plans (200Mbps RM99 with RM400 one-time installation/activation charge; 600Mbps RM139 with RM650 one-time charge; etc.). They were excluded to keep a like-for-like 24-month comparison. The [No Contract page](https://www.time.com.my/product-no-contract) states “Our No Contract promo has ended.”
- **1Gbps duplicate cards:** in the 24-month tab the homepage renders two 1Gbps cards at RM199/month: one with WiFi 7 router + WiFi 7 mesh, one with WiFi 7 router + free installation and mesh as a paid add-on from RM15/month. Both show download/upload 1Gbps/500Mbps. They are treated as one plan; mesh inclusion may depend on location/offer and should be confirmed at sign-up.
- 600Mbps RRP is RM139/month after the first 6 months; the RM99 first-6-months rate is flagged LIMITED TIME OFFER.
- FAQ mentions RM2/month rebate when registering for Auto Debit. Prices exclude 6% service tax where applicable.

### 3.5 U Mobile — 4 plans

- **Official sources:** [U Home Fibre](https://www.u.com.my/en/personal/broadband/fibre) (plan cards, hero banner), [Ultra Unlimited Home Fibre Broadband T&C](https://www.u.com.my/en/personal/support/terms-conditions/broadband/ultra-unlimited-home-fibre-broadband) (upload speed table, 24-month minimum contract, deposits), [U Home Fibre FAQs](https://www.u.com.my/en/personal/support/faqs/broadband/u-home-fibre).
- **Fetch note:** the page was bot-protected for some scraper modes; content was retrieved by direct HTTP fetch of the official page in full. Only the official page content was used.
- **Coverage:** selected U Home Fibre coverage areas only; coverage checker on the official page (FAQ cites `u.com.my/fbb`). Register interest if the address is not yet covered.
- **Contract:** FAQ: service begins on completion of physical installation and is bound by a **24-month Minimum Contract Period**. T&C: same 24-month minimum from service activation date; early termination fee applies. Non-Malaysians: **RM500 deposit**.
- **Installation:** hero banner advertises “free Wi-Fi 6 & installation”; service includes an ONU and WiFi router (CPE). T&C lists rescheduling/cancellation charges; check current promo terms for any one-time fees.
- **Data:** unlimited home broadband data (hero and plan cards: “Unlimited Home Broadband Plan for Everyone”).

| Plan | Normal / promo | Down / Up | Perks & positioning |
|---|---:|---|---|
| U Home Fibre 100Mbps | RM99 → **RM79/mth** limited-time promo | 100 / 100 Mbps | Best seller; free Wi-Fi 6 router & installation; unlimited data; ONU + router; entry-level, homes up to 5 devices. |
| U Home Fibre 300Mbps | RM139 → **RM119/mth** limited-time promo | 300 / not stated | Free Wi-Fi 6 router & installation; unlimited data; ONU + router; busy families and professionals; crystal-clear streaming. |
| U Home Fibre 500Mbps | RM159 → **RM139/mth** limited-time promo | 500 / 500 Mbps | Free Wi-Fi 6 router & installation; unlimited data; ONU + router; work, learn, game and stream; homes up to 10 devices. |
| U Home Fibre 1Gbps | RM289 → **RM269/mth** limited-time promo | 1000 / 1000 Mbps | Free Wi-Fi 6 router & installation; unlimited data; ONU + router; fastest connectivity; best for 10+ devices. |

**Notes / caveats:**
- Current page shows struck-through normal prices and lower limited-time promo prices: 100Mbps RM99→RM79; 300Mbps RM139→RM119; 500Mbps RM159→RM139; 1Gbps RM289→RM269. Hero: “Limited time promo at RM79/mth”. The **promo end date is not stated** on the current page.
- **Upload speeds:** the official T&C speed table lists Home Fibre 100Mbps/500Mbps/1Gbps with download = upload = 100/500/1Gbps and says speeds are measured up to the CPE. However, that T&C still shows older monthly fees (RM129/RM199/RM299) and omits the 300Mbps tier now on sale. Upload values for 100/500/1Gbps are therefore included but flagged as needing confirmation; **300Mbps upload is left `null`** because no current official figure was found.
- **Stale FAQ entries:** FAQ text about an “RM20 rebate” and a “Launch Promo valid 19 August 2024 until 31 December 2024 or first 1,000 customers” appears outdated and was not used. The current page shows direct promo prices without mentioning that rebate.
- Plan includes ONU + WiFi router (CPE); 1Gbps CPE is a different model per T&C repair charges. Prices shown do not state tax treatment on the page reviewed.

### 3.6 ViewQwest — 3 plans

- **Official source:** [ViewQwest Malaysia — Home Fibre Broadband Plans & Promotions](https://viewqwest.com/my/residential/broadband/) — clearly a consumer residential fibre offer in Malaysia (RM pricing, home routers, Klang Valley/Johor Bahru coverage FAQ).
- **Coverage:** ViewQwest says it currently covers most areas in Klang Valley and Johor Bahru and is expanding; it also uses the nationwide partner high-speed broadband network off-net. Some plans/services available at selected locations only; prices may vary by location.
- **Contract:** **36 months** on all three plans (“36 months contract | T&Cs apply”).
- **Installation:** free standard installation (worth RM150); free modem rental (worth RM250).
- **Promotion validity:** “The promotion period is applicable from 15 September 2026 and shall continue to be applicable until further notice. Price displayed herein is exclusive of SST.”
- **Data:** page does not explicitly state unlimited or publish a cap; `dataGb` left `null` and `dataSummary` records “data cap not stated on plan page”.

| Plan | Standard / promo | Down / Up | Router & perks |
|---|---:|---|---|
| ViewQwest Home Fibre Broadband 300Mbps | RM108/mth thereafter → **RM88/mth first 9 months** | 300 / 300 Mbps* | Huawei OptiX WiFi 7 Router FG736 ×1; free modem rental; free standard installation; free 3 months Freedom DNS (worth RM84); 24/7 support. Small families (2–3 pax); HD streaming, light gaming. |
| ViewQwest Home Fibre Broadband 500Mbps | RM148/mth thereafter → **RM98/mth first 9 months** | 500 / 500 Mbps* | Huawei OptiX WiFi 7 Router FG736 ×2 (worth RM999); free modem rental; free standard installation; free 3 months Freedom DNS; 24/7 support. Large families (5 pax onwards); 4K streaming & gaming. |
| ViewQwest Home Fibre Broadband 1Gbps | RM198/mth thereafter → **RM118/mth first 9 months** | 1000 / 1000 Mbps* | Huawei OptiX WiFi 7 Router FG736 ×2 (worth RM999); free modem rental; free standard installation; free 3 months Freedom DNS; 24/7 support. Tech-intensive households; 4K/8K streaming & pro-gaming. |

**Notes / caveats:**
- `price` is the ongoing monthly rate after the first 9 months (RM108/RM148/RM198); `promoPrice` is the first-9-months rate (RM88/RM98/RM118). Prices are **exclusive of SST**.
- **Upload symmetry:** the page markets “symmetrical* fibre performance”. The asterisk footnote says: “300Mbps and Freedom DNS available for ViewQwest on-net sites ONLY. At off-net locations using partner networks, upload and download speeds may be asymmetrical.” `uploadMbps` is set equal to download assuming on-net; off-net may be lower/asymmetric. The 300Mbps plan itself is on-net only.
- Free 3 months Freedom DNS is worth RM84; Freedom DNS is on-net only. 300Mbps gets one WiFi 7 router; 500Mbps and 1Gbps get two units (worth RM999).
- Page also lists a refundable RM300 deposit for foreigners.

## 4. Exclusions and scope boundaries

- **Allo:** excluded — [allo.com.my](https://www.allo.com.my/) returned an “Under Construction” placeholder on 2026-12-25. No plans/prices verified.
- **TIME 12-month and No Contract variants:** excluded from the normalized dataset (see TIME notes). Only 24-month plans are included for like-for-like comparison.
- **Maxis 5G Home WiFi, CelcomDigi Home WiFi, Unifi Mobile and other wireless/mobile products:** out of scope (not FTTH).
- **Add-ons and bundles:** Unifi TV packs/Netflix/Smart Home, Maxis MaxWiFi/home devices, CelcomDigi Home Mesh/Home Backup, TIME mesh/FTTR, ViewQwest add-ons are excluded from plan prices.
- **Business/SME plans:** TIME's business/SME offers shown lower on its homepage (RM128 etc.) were excluded; only consumer home plans are included.

## 5. Caveats and open items for verification

- Maxis upload speeds: not published on the Maxis plan pages, store listing or FAQ reviewed; uploadMbps is null for all five Maxis plans. Maxis's online store comparison table also disagrees with plan cards/FAQ on WiFi generation for 1Gbps/2Gbps; this dataset follows plan cards/FAQ (WiFi 7).
- Maxis contract: Limited Time Offer T&C gives 24-month commitment for the RM10 rebate plans (100/300/500Mbps). General FAQ says all plans come with a 24- or 36-month contract; 1Gbps/2Gbps plan cards do not state which, so contractMonths is null for those two.
- CelcomDigi promoPrice uses the main page 'Existing Postpaid customer' tab (RM10/month lower than RRP for 300/500/1G/2G; requires eligible CelcomDigi Postpaid plan RM60+/month, rebate for 24 months). The help FAQ additionally tabulates Campaign Rebates giving net RM89/99/139/189/259/month for eligible postpaid customers; the main page does not show those extra campaign rebates, so they are recorded only as conditional notes. Main page headline offer is FREE Home Fibre for 3 months (limited time). Help FAQ example excludes 6% service tax and notes a one-time RM10 processing fee in the first bill; rebates may take up to 60 days to appear.
- U Mobile: current page shows normal prices struck through and limited-time promo prices; end date not stated. Upload speeds for 100/500/1Gbps are taken from the official T&C speed table, which still lists older monthly fees (RM129/RM199/RM299) and omits 300Mbps; upload for 300Mbps is null. Older FAQ entries about a RM20 rebate/2024 Launch Promo appear stale and were ignored.
- TIME: only 24-month plans included. Homepage plan cards do not explicitly say unlimited or state a data cap, so dataGb is null and dataSummary records 'not stated'. The 1Gbps tier appears twice in the 24-month tab at RM199/month, once bundling WiFi 7 router + WiFi 7 mesh and once router + free installation with mesh as a paid add-on; treated as one plan with the discrepancy noted. Prices subject to 6% Service Tax where applicable.
- ViewQwest: uploadMbps is set equal to downloadMbps on the strength of the page's 'symmetrical* fibre performance' wording; footnote says off-net partner-network speeds may be asymmetrical and 300Mbps is on-net only. Prices displayed exclude SST. Coverage is concentrated in Klang Valley and Johor Bahru. Promotion from 15 September 2026 until further notice.
- Unifi: installation fee/waiver not stated on the plan page reviewed (null). RM89/RM129/RM149 (100/300/500Mbps) are described as ongoing 'Save RM10 every month, forever' prices versus RRP; 1Gbps RM249 is 'Save RM40' vs RRP RM289. '3 Months Free' badges appear only on 100/300/500Mbps.
- Tax treatment varies and is recorded only where official pages state it (Maxis: charges exclude applicable taxes; CelcomDigi help FAQ example excludes 6% service tax; TIME: subject to 6% Service Tax where applicable; ViewQwest: exclusive of SST). Do not assume displayed prices are tax-inclusive.
- All data is point-in-time as of 2026-12-25 and plan availability/prices can change. No third-party price aggregators were used. No secrets or credentials are contained in this research.

## 6. Sources (all accessed 2026-12-25)

- **Unifi** — [Get Unifi Unlimited Fibre Broadband & Home Internet Plans](https://unifi.com.my/fibre-broadband) (official-plan-page)
- **Maxis** — [Home Fibre Plan: Better Home Internet Experience | Maxis Malaysia](https://www.maxis.com.my/en/broadband/maxis-fibre/) (official-plan-page)
- **Maxis** — [Internet Coverage Check for Fibre & 5G Network | Maxis Malaysia](https://store.maxis.com.my/broadband/fibre) (official-store-plan-listing)
- **Maxis** — [FAQ: Maxis Home Fibre | Maxis](https://www.maxis.com.my/en/faq/products-services/home-internet/fibre/home-fibre-plans) (official-faq)
- **Maxis** — [FAQ: Maxis Fibre | Maxis](https://www.maxis.com.my/en/faq/products-services/home-internet/fibre/general) (official-faq)
- **Maxis** — [Installation - FAQs | Maxis](https://www.maxis.com.my/en/faq/products-services/home-internet/fibre/installation) (official-faq)
- **Maxis** — [T&C: Maxis Home Fibre Limited Time Offer](https://www.maxis.com.my/en/terms-conditions/promotions/home-internet/home-fibre-limited-time-offer) (official-terms)
- **Maxis** — [Maxis Home Fibre Service Specific Terms & Conditions](https://www.maxis.com.my/terms-conditions/personal/broadband/maxis-fibre/) (official-terms)
- **CelcomDigi** — [CelcomDigi | Unlimited Home Fibre, now with Premium WiFi 7](https://www.celcomdigi.com/fibre/home-fibre) (official-plan-page)
- **CelcomDigi** — [CelcomDigi Fibre plans, installation and billing FAQs](https://help.celcomdigi.com/en/support/solutions/articles/70000657275-celcomdigi-fibre-plans-installation-and-billing-faqs) (official-help-faq)
- **TIME** — [Home WiFi 600Mbps from RM99 | Time Internet](https://www.time.com.my/) (official-plan-page)
- **TIME** — [Home WiFi with No Contract | Time Internet](https://www.time.com.my/product-no-contract) (official-promo-page) — used for context: no-contract promo ended
- **U Mobile** — [U Home Fibre | Unlimited 5G Broadband | U Mobile](https://www.u.com.my/en/personal/broadband/fibre) (official-plan-page)
- **U Mobile** — [Ultra Unlimited Home Fibre Broadband – Terms & Conditions](https://www.u.com.my/en/personal/support/terms-conditions/broadband/ultra-unlimited-home-fibre-broadband) (official-terms)
- **U Mobile** — [U Home Fibre – FAQs](https://www.u.com.my/en/personal/support/faqs/broadband/u-home-fibre) (official-faq)
- **ViewQwest** — [Home Fibre Broadband Plans & Promotions | ViewQwest Malaysia](https://viewqwest.com/my/residential/broadband/) (official-plan-page)
- **Allo** — [Under Construction](https://www.allo.com.my/) (official-site-placeholder) — excluded; under-construction placeholder

## 7. Data dictionary for `fiber-research.json`

- `meta`: researchedAt, notes, conventions, exclusions, keyFindings, caveats, counts.
- `sources[]`: `{id,title,url,provider,type,accessed}`.
- `providers[]`: `{id,name,legalName,officialUrl,fibrePageUrl,planCount,planTiers,coverageNotes,notes,sourceIds}`.
- `plans[]`: normalized fields `id, provider, category, name, price, promoPrice, promoNote, downloadMbps, uploadMbps, dataSummary, dataGb, hotspotSummary, callsSummary, roamingSummary, perks[], contractMonths, installationFee, installationNote, network, coverageNotes, sourceUrl, officialUrl, supportingUrls[], confidence, notes`, plus `currency` and `billingPeriod`.
- `price` = standard/RRP monthly price in RM; `promoPrice` = promotional/conditional monthly price or `null`; `promoNote` explains conditions. `dataGb` = `null` for all fibre plans. `uploadMbps` = `null` where unverified. `installationFee` = `0` where standard installation is free/waived, `null` where not stated.
