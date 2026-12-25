# Sinyal – Mobile / DNB-side telco & MVNO research notes

**Task:** `task-3` (tree `tree-683d2711bdbecfc1`) – Verify and enrich DNB-side mobile plans  
**Researched:** 2026-12-25, ~14:56–15:00 Asia/Singapore (UTC+8)  
**Machine-readable companion:** [`mobile-dnb.json`](./mobile-dnb.json) – same data with full `dataSummary`, `hotspotSummary`, `callsSummary`, `roamingSummary`, `perks`, `promoNote`, per-plan `notes`, source register and provider profiles.  
**Supplied export:** `Supplied Google Search export (research/supplied-google-search-export.md)` (Google Search AI summary; messages dated 17 Dec 2026 and 25 Dec 2026).

---

## 1. Snapshot

| Metric | Count |
| --- | --- |
| Providers profiled | 6 (CelcomDigi, Hotlink, Yes 5G, Tune Talk, ONEXOX, Maxis) |
| Normalized plans | **65** |
| Prepaid | 22 |
| Postpaid | 33 |
| Dedicated 5G home broadband (`home5g`) | 10 |
| Fibre | 0 (out of scope) |
| Confidence `verified-official` | 63 |
| Confidence `needs-review` | 2 (CelcomDigi Prepaid 5G Power+ 65; Maxis 5G Home WiFi 69) |
| Confidence `supplied-lead` | 0 |
| Sources | 19 official pages + supplied export = 20 sources |

| Provider | Prepaid | Postpaid | Home 5G | Total | Verified | Needs review |
| --- | --- | --- | --- | --- | --- | --- |
| CelcomDigi | 6 | 7 | 2 | **15** | 14 | 1 |
| Hotlink | 4 | 3 | 0 | **7** | 7 | 0 |
| Yes 5G | 3 | 11 | 4 | **18** | 18 | 0 |
| Tune Talk | 5 | 0 | 0 | **5** | 5 | 0 |
| ONEXOX | 4 | 7 | 0 | **11** | 11 | 0 |
| Maxis | 0 | 5 | 4 | **9** | 8 | 1 |

**Headline findings**

- Most supplied export rows for the five in-scope DNB-side brands are broadly right on plan names and prices, but several numeric/qualifier details are outdated or incomplete: CelcomDigi Power 45 is **300GB** FUP (not 250GB); CelcomDigi Essential 5G Home WiFi is **RM99 → RM79** (not RM89); Yes 5G Infinite Standard/Premium/Ultra prices of **RM58/RM78/RM98 require a 12-month contract** (no-contract prices are RM88/RM118/RM178); Tune Talk's **RM26/RM46 are 'as low as' longer-term effective rates**, while standard monthly Epik+ prices are RM28/35/50; Hotlink Postpaid 50's free roaming is contradictory on the official page.
- Official pages yielded **extra plans not itemised in the export**: Hotlink Postpaid 30; Yes 5G Prepaid Starter Pack RM10 and the no-contract Infinite variants; Tune Talk Epik+ 35 (250GB) and Epik+ Family Safe / Family; and seven XOX Postpaid 5G plans under ONEXOX.
- **Maxis** was not itemised in the export; five standalone principal-line postpaid plans (89/109/139/169/199, currently RM10/month off for 24 months) and Maxis 5G Home WiFi (99/139/159 plus FAQ-only 69) were added from official pages. Maxis Postpaid Member 50/60 are **supplementary-line plans only** and are deliberately excluded from the comparable `plans` array.
- Only one plan has no verified price: **CelcomDigi Prepaid 5G Power+ 65** (name appears in an official eSIM note, but no plan card/price/quota is shown; export's RM65/400GB left null). One plan is FAQ-only and availability-uncertain: **Maxis 5G Home WiFi 69**.

---

## 2. Method, confidence and normalization

**Method.** The supplied export was read in full and treated as a list of leads only. Official provider pages (celcomdigi.com, hotlink.com.my, yes.my, tunetalk.com, xox.com.my / onlinestore.xox.com.my, maxis.com.my) were fetched live on 2026-12-25 via Firecrawl and the rendered text was inspected. Prices, quotas, hotspot/call/roaming wording and perks in the JSON come from those pages; when a page was silent or ambiguous the field is `null` or explicitly marked 'not stated / unverified'. No price or URL was invented. DNB ownership, spectrum and host-network statements come from the supplied export and are marked as not independently re-verified.

**Confidence values**

- `verified-official` – plan name, price and core data/hotspot/calls facts were read from a live official provider page on 2026-12-25. Non-core fields the page does not state are flagged in the relevant field/notes.
- `supplied-lead` – only from the supplied export, not verified. (No plan ended up in this bucket alone; unverified facts inside partly verified plans are called out in notes.)
- `needs-review` – official page is silent, FAQ-only, ambiguous or contradicts the export on a material field; do not publish numeric values without confirmation.

**Normalization rules used in the JSON**

- Currency: Malaysian Ringgit (RM), monthly price per month unless plan is a fixed-validity prepaid pass (then price is the pass price for its validity, recorded in notes/perks).
- price = standard/list monthly price. promoPrice = advertised discounted or effective monthly price; promoNote explains conditions and duration. Where a prepaid pass is advertised 'as low as' for longer-term passes, the standard monthly price stays in price and the advertised-from effective rate is in promoPrice.
- dataGb = high-speed/advertised data quota in GB; null means unlimited/uncapped (not zero). For FUP-throttled 'unlimited' plans the FUP high-speed cap is recorded in dataGb and the throttle/speed is in dataSummary. For ONEXOX '400GB + 200GB*' / '600GB + 200GB*', dataGb is the advertised base+bonus total (600/800); bonus conditions are flagged. For home broadband with uncapped 5G but a separate 4G quota (Yes Flexi/Gateway), dataGb is null because the 5G component is uncapped, and the 4G quota is stated in dataSummary.
- contractMonths = minimum contract term in months for the advertised plan variant; 0 = no contract/prepaid; null = not stated or multiple options (explained in notes). Device instalment/ financing plans (Easy360, Zerolution) are treated as separate from the rate plan unless the official page ties the advertised price to a device bundle.
- hotspotSummary for dedicated home broadband is 'N/A' because the hotspot concept does not apply; callsSummary/roamingSummary are 'N/A' where no voice/roaming service is part of the product.
- network strings summarise technology/brand and host-network relationship. DNB/U Mobile ownership and 5G rollout statements come from the supplied export and are explicitly marked as not independently re-verified; official pages were used for plan facts.
- sourceUrl is the page the plan data was taken from; officialUrl is the canonical official page. For the one needs-review plan not displayed officially (CelcomDigi Power+ 65), sourceUrl is the supplied export and officialUrl is the official page where only the tier name appears.

> Table notation below: **RM/mth** shows `standard → promo`; `Unlimited/uncapped` in the quota column corresponds to `dataGb: null`; `None (0)` = no contract; `null` in contract means not stated or multiple options — see the plan notes. Tables abbreviate hotspot/calls/roaming for readability; **the JSON strings are authoritative**.

---

## 3. Provider findings and plan tables

### 3.1 CelcomDigi

*Mobile network operator (host telco)* · Website: <https://www.celcomdigi.com/> · Plans: **15** (prepaid 6, postpaid 7, home5g 2)

Main-brand CelcomDigi plans verified on official pages: 6 prepaid entries (5 priced/verified, 1 needs-review), 7 postpaid principal plans, and 2 dedicated 5G Home WiFi plans. All official URLs responded 200 and prices/quotas below were read from live page text on 2026-12-25.

**Network / 5G note:** CelcomDigi 4G/5G network; DNB 5G host telco per supplied export (network ownership not independently re-verified here). Supplied export (Dec 2026) names CelcomDigi as a remaining DNB 5G host telco alongside Maxis and Yes 5G, with 200MHz mid-band after U Mobile's exit; not independently verified from primary regulatory/DNB sources in this pass.

| Plan | Category | RM/mth (std → promo) | Data quota | Hotspot | Calls | Roaming (short) | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Prepaid 5G Hyper 35 | prepaid | RM35 | 150GB | Included | Unlimited calls | Not included / not stated on plan card | None (0) | verified-official |
| Prepaid 5G Hyper 30 | prepaid | RM30 | 50GB | Included | Unlimited calls | Not included / not stated on plan card | None (0) | verified-official |
| Prepaid 5G Power 45 | prepaid | RM45 | 300GB | Included | Unlimited calls | Not included / not stated on plan card | None (0) | verified-official |
| Prepaid 5G Power 35 | prepaid | RM35 | 150GB | Included | Unlimited calls | Not included / not stated on plan card | None (0) | verified-official |
| Prepaid 5G Power+ 55 | prepaid | RM55 | 400GB | Included | Unlimited calls | Roaming included: internet usable in Singapore, Indonesia and … | None (0) | verified-official |
| Prepaid 5G Power+ 65 | prepaid | null (unverified) | Unverified (export lead: 400GB FUP) | Unverified (export lead: included) | Unverified (export lead: unlimited) | Unverified (export lead: SG/ID/TH roaming) | None (0, prepaid; export) | needs-review |
| Postpaid 5G 190 | postpaid | RM190 | Unlimited/uncapped | Not stated | Unlimited calls | Unlimited worldwide roaming included (marked NEW on official p… | Not stated / multiple (null) | verified-official |
| Postpaid 5G 160 | postpaid | RM160 | Unlimited/uncapped | Not stated | Unlimited calls | Not included (paid passes may exist) | Not stated / multiple (null) | verified-official |
| Postpaid 5G 140 | postpaid | RM140 | Unlimited/uncapped | Not stated | Unlimited calls | Not included (paid passes may exist) | Not stated / multiple (null) | verified-official |
| Postpaid 5G 120 | postpaid | RM120 | Unlimited/uncapped | Not stated | Unlimited calls | Not included (paid passes may exist) | Not stated / multiple (null) | verified-official |
| Postpaid 5G 100 | postpaid | RM100 | Unlimited/uncapped | Not stated | Unlimited calls | Not included (paid passes may exist) | Not stated / multiple (null) | verified-official |
| Postpaid 5G 80 | postpaid | RM80 | 600GB | Not stated | Unlimited calls | Not included (paid passes may exist) | Not stated / multiple (null) | verified-official |
| Postpaid 5G 60 SE | postpaid | RM60 → **RM50** | 500GB | Not stated | Unlimited calls | Not included (paid passes may exist) | Not stated / multiple (null) | verified-official |
| Premium 5G Home WiFi | home5g | RM149 → **RM109** | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | Not stated / multiple (null) | verified-official |
| Essential 5G Home WiFi | home5g | RM99 → **RM79** | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | Not stated / multiple (null) | verified-official |

**Key findings**

- Prepaid 5G passes verified: Hyper 30 (RM30/50GB) and Hyper 35 (RM35/150GB) at high speed; Power 35 (RM35/150GB FUP at up to 18Mbps) and Power 45 (RM45/300GB FUP at up to 48Mbps); Power+ 55 (RM55/400GB FUP, unlimited speed, roaming SG/ID/TH). All 30-day passes, no contract, unlimited calls and hotspot included.
- Discrepancy: supplied export says Power 45 has 250GB FUP; official page states 300GB FUP. Use 300GB.
- Power+ 65 appears only in an official eSIM purchase note; no price/quota/perks displayed. Export's RM65/400GB is unverified and left null.
- Postpaid 5G principal range: 60 SE (RM60 standard, promo RM50, 500GB), 80 (RM80, 600GB), 100 (RM100), 120 (RM120), 140 (RM140), 160 (RM160), 190 (RM190) — 100–190 unlimited 5G/4G data at unlimited speed, unlimited calls, RM120 port-in rebate. 190 adds unlimited worldwide roaming; Viu Premium on 100/120/140/190; Prime Video & PremierCARE on 160+; WebSHIELD on 100+.
- Easy360 eligibility nuance: available with Postpaid 5G 60 SE and 100 as SUPPLEMENTARY lines; for PRINCIPAL lines from Postpaid 5G 100 and above. Up to 3 months free with Easy360 requires pairing Postpaid 5G 120+ with a selected device.
- 5G Home WiFi official current prices: Essential RM99 standard → RM79/month (Save RM20); Premium RM149 → RM109/month (Save RM40). Export's Essential RM89 after RM10 rebate is contradicted by the official page.

**Caveats / gaps**

- Postpaid hotspot allowance is not stated on the official postpaid page; export's 'shared from quota' is unverified.
- Postpaid rate-plan contract term not stated officially (null); Easy360 device financing/instalments are separate from the rate plan.
- Home WiFi contract term and FUP not stated on official page; export says 24-month contract and FUP applies — needs confirmation.
- Essential Home WiFi speed card shows both 100Mbps and 200Mbps; 200Mbps used as current (matches export cap claim), but verify.
- Power+ 55 specific OTT perks (sooka/Amazon in export) not named on official page; only 'premium access to top local dramas' is stated.
- Export also names Spark (CelcomDigi digital eSIM brand) and MVNOs on CelcomDigi (Tune Talk, redONE, XOX/ONEXOX, TONE WOW, Halo Telco, HelloSIM, Mcalls, speakOUT, LIFE Telco). Only Tune Talk and ONEXOX are covered in this file; the others are out of scope here.

**Promo details for plans in this group**

- **Postpaid 5G 60 SE** (RM60 → RM50): Limited-time offer: official card shows RM60 crossed out and RM50/month as the current price. RM60 port-in rebate is separate.
- **Premium 5G Home WiFi** (RM149 → RM109): Official card: RM149 crossed out → RM109/month, 'Save RM40/month', displayed as current offer. Supplied export also says RM109 after RM40 rebate.
- **Essential 5G Home WiFi** (RM99 → RM79): Official card: RM99 crossed out → RM79/month, 'Save RM20/month', labelled Limited time offer. Supplied export's RM89 after RM10 rebate is contradicted by the official page.

---

### 3.2 Hotlink

*Maxis budget sub-brand (prepaid and postpaid)* · Website: <https://www.hotlink.com.my/> · Plans: **7** (prepaid 4, postpaid 3)

Hotlink prepaid and postpaid plans verified on official pages: 4 prepaid 30-day passes and 3 postpaid plans. No dedicated home broadband under Hotlink (Maxis Home WiFi is the group's home broadband brand).

**Network / 5G note:** Maxis 4G/5G network (Hotlink is Maxis' budget sub-brand; official FAQ says both run on the same network); DNB 5G host per supplied export. Official Hotlink FAQ says Maxis and Hotlink Postpaid run on the same network. Supplied export lists Hotlink as a Maxis brand and Maxis as a DNB 5G host. Hotlink prepaid/postpaid pages advertise 5G access subject to coverage and 5G device.

| Plan | Category | RM/mth (std → promo) | Data quota | Hotspot | Calls | Roaming (short) | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hotlink Prepaid RM55 Uncapped Plan | prepaid | RM55 | 400GB | Included | Unlimited calls | Data usable in Malaysia, Singapore, Indonesia and Thailand ('F… | None (0) | verified-official |
| Hotlink Prepaid RM40 48Mbps Plan (Best Seller) | prepaid | RM40 | 250GB | Included | Unlimited calls | No roaming data listed on the RM40 plan card. General prepaid … | None (0) | verified-official |
| Hotlink Prepaid RM35 24Mbps Plan (With IDD minutes) | prepaid | RM35 | 150GB | Included | Unlimited calls + 100 IDD mins | No general roaming data listed… | None (0) | verified-official |
| Hotlink Prepaid RM30 18Mbps Plan (Best Value) | prepaid | RM30 | 50GB | Not stated | Unlimited calls | Not listed for this tier | None (0) | verified-official |
| Hotlink Postpaid 50 | postpaid | RM50 → **RM40** | 500GB | Not stated | Unlimited HD calls & SMS | OFFICIAL PAGE INCONSISTENT: marketing blurb says 'Hotlink Post… | None (0) | verified-official |
| Hotlink Postpaid 75 | postpaid | RM75 → **RM65** | 600GB | Not stated | Unlimited HD calls & SMS | FREE international roaming in Singapore, Thailand and Indonesi… | Not stated / multiple (null) | verified-official |
| Hotlink Postpaid 30 | postpaid | RM30 | 5GB | Not stated | Unlimited HD calls & SMS | Not included | Not stated / multiple (null) | verified-official |

**Key findings**

- Prepaid 30-day passes: RM30 18Mbps (50GB FUP), RM35 24Mbps (150GB FUP, +100 IDD minutes), RM40 48Mbps (250GB FUP, best seller), RM55 uncapped speed (400GB FUP, unlimited 5G all day). All unlimited calls; hotspot included on RM35/RM40/RM55; lower tiers get uncapped 5G network speed only 8pm–8am.
- RM40 and RM35 currently show 'EXTRA GB PROMO' with old 200GB/100GB struck through to 250GB/150GB; FUP is the high-speed quota, not a speed cap for those tiers.
- RM55 includes data usable in Malaysia, Singapore, Indonesia and Thailand plus free sooka live sports; export's 'unlimited hotspot' is not official wording — hotspot counts within FUP.
- Postpaid 50: RM50 standard → RM40/mth online (RM10 rebate x 12 months), 500GB at unlimited speed, unlimited calls & SMS, no contract, free sooka until 31 Jan 2027.
- Postpaid 75: RM75 standard → RM65/mth online (RM10 rebate x 12 months), 600GB at unlimited speed, unlimited calls & SMS, free SG/TH/ID roaming, free sooka until 31 Jan 2027; phone bundles have 12- or 24-month contracts.
- Postpaid 30 (RM30, 5GB, unlimited HD calls & SMS, no smartphone bundle, no free roaming) is an additional official plan from the FAQ comparison table, not listed in export.

**Caveats / gaps**

- ROAMING CONTRADICTION on Postpaid 50: marketing blurb says both Postpaid 50 and 75 include free roaming SG/TH/ID, but the Postpaid 50 card omits it and FAQ table says 'Not included'. Treated as not included pending confirmation.
- Official FAQ table says Hotlink postpaid monthly charges are exclusive of 6% SST. Prepaid price tax treatment not stated.
- Postpaid hotspot allowance not specified officially; export's 'shared from quota' unverified.
- Contract term: Postpaid 50 explicitly no contract (0). Postpaid 75 SIM-only and Postpaid 30 contract terms not explicitly stated (null); Postpaid 75 phone bundles are 12- or 24-month contracts.
- Short-term RM12 weekly (7-day) and RM4 daily prepaid passes exist but are excluded from monthly comparison per scope.
- Postpaid 75/30 include unlimited SMS; prepaid passes state unlimited calls but do not explicitly claim unlimited SMS.

**Promo details for plans in this group**

- **Hotlink Postpaid 50** (RM50 → RM40): RM40/mth when signing up online: RM10/month rebate for the first 12 months (limited-time promo). Standard RM50. Official FAQ table states monthly charges are exclusive of 6% SST.
- **Hotlink Postpaid 75** (RM75 → RM65): RM65/mth when signing up online: RM10/month rebate for the first 12 months. Standard RM75. Official FAQ table states monthly charges are exclusive of 6% SST.

---

### 3.3 Yes 5G

*Mobile network operator (host telco)* · Website: <https://www.yes.my/> · Plans: **18** (prepaid 3, postpaid 11, home5g 4)

Yes 5G is the most complex provider: 3 prepaid plans, 11 postpaid entries (contract and no-contract variants of the same plan names), and 4 dedicated 5G home broadband plans. Official pages were scraped live on 2026-12-25.

**Network / 5G note:** Yes 5G (YTL Communications) 4G/5G Advanced on DNB; 5G Advanced rollout per supplied export. Official pages brand the network '5G Advanced' and offer uncapped 5G Advanced data & speed. Supplied export says Yes 5G/YTL is a DNB host telco and the first operator to roll out 5G Advanced (700MHz + 3.5GHz). Network ownership/rollout details are per export, not independently verified here.

| Plan | Category | RM/mth (std → promo) | Data quota | Hotspot | Calls | Roaming (short) | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Yes 5G Prepaid Starter Pack (20GB) | prepaid | RM10 | 20GB | Shared | Unlimited calls | Not included | None (0) | verified-official |
| Yes 5G Prepaid 20 | prepaid | RM20 | 50GB | Shared | Unlimited calls | Not included | None (0) | verified-official |
| Yes 5G Prepaid 30 | prepaid | RM30 → **RM25** | Unlimited/uncapped | 12GB hotspot | Unlimited calls | Not included | None (0) | verified-official |
| Power 35 (3-month contract, 300GB) | postpaid | RM35 | 300GB | Shared | Unlimited calls | Not included (paid passes may exist) | 3 months | verified-official |
| Power 35 (No contract, 150GB) | postpaid | RM35 | 150GB | Shared | Unlimited calls & SMS | Not included (paid passes may exist) | None (0) | verified-official |
| Infinite Basic (12-month contract) | postpaid | RM38 | Unlimited/uncapped | 20GB hotspot | Unlimited calls | Free unlimited roaming in Singapore | 12 months | verified-official |
| Infinite Basic (No contract) | postpaid | RM58 | Unlimited/uncapped | 20GB hotspot | Unlimited calls | Free unlimited roaming in Singapore | None (0) | verified-official |
| Infinite Standard (12-month contract) | postpaid | RM58 | Unlimited/uncapped | 50GB hotspot | Unlimited calls | Free unlimited roaming in Singapore, Thailand and Indonesia | 12 months | verified-official |
| Infinite Standard (No contract) | postpaid | RM88 | Unlimited/uncapped | 50GB hotspot | Unlimited calls | Free unlimited roaming in Singapore, Thailand and Indonesia | None (0) | verified-official |
| Infinite Premium (12-month contract) | postpaid | RM78 | Unlimited/uncapped | 80GB hotspot | Unlimited calls | Free unlimited roaming in Singapore, Thailand and Indonesia + … | 12 months | verified-official |
| Infinite Premium (No contract) | postpaid | RM118 | Unlimited/uncapped | 80GB hotspot | Unlimited calls | Free unlimited roaming in Singapore, Thailand and Indonesia + … | None (0) | verified-official |
| Infinite Ultra (12-month contract) | postpaid | RM98 | Unlimited/uncapped | 110GB hotspot | Unlimited calls | Free unlimited roaming in Singapore, Thailand and Indonesia + … | 12 months | verified-official |
| Infinite Ultra (No contract) | postpaid | RM178 | Unlimited/uncapped | 110GB hotspot | Unlimited calls | Free unlimited roaming in Singapore, Thailand and Indonesia + … | None (0) | verified-official |
| Yes AI 30 | postpaid | RM30 → **RM20** | Unlimited/uncapped | 12GB hotspot | Unlimited calls | Not included | None (0) | verified-official |
| Yes 5G Flexi Broadband (SIM only) | home5g | RM58 | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | None (0) | verified-official |
| Yes 5G Gateway 36M | home5g | RM68 | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | 36 months | verified-official |
| Yes 5G Gateway 24M | home5g | RM99 | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | 24 months | verified-official |
| Yes 5G Gateway 12M | home5g | RM99 | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | 12 months | verified-official |

**Key findings**

- Prepaid: Starter Pack RM10/20GB uncapped speed; Prepaid 20 RM20/50GB uncapped speed with data rollover and shared hotspot; Prepaid 30 RM30 (RM25 with AutoPay)/uncapped 5G Advanced + uncapped 4G up to 7Mbps + 12GB hotspot. All 30 days, unlimited calls, free ILMUchat Pro; official page says no FUP on Yes prepaid.
- Postpaid page shows TWO card sets. Contract set: Power 35 RM35/300GB (3-month contract); Infinite Basic RM38/20GB hotspot; Infinite Standard RM58/50GB hotspot; Infinite Premium RM78/80GB hotspot; Infinite Ultra RM98/110GB hotspot (all 12-month contract).
- No-contract set: Power 35 RM35/150GB; Infinite Basic RM58; Infinite Standard RM88; Infinite Premium RM118; Infinite Ultra RM178. Same uncapped data/speed and hotspot allowances, but materially higher price.
- DISCREPANCY IN EXPORT: export lists Infinite Basic RM38 (notes 12m contract), but lists Infinite Standard RM58, Infinite Premium RM78 and Infinite Ultra RM98 without flagging that those prices also require a 12-month contract. Walk-in/no-contract prices are RM88/RM118/RM178 respectively.
- Yes AI 30: standard RM30/mth, promo RM20/mth for first 6 months (FREE RM20 rebate x 6), no upfront payment, 12GB hotspot, uncapped 5G Advanced, uncapped 4G up to 7Mbps, unlimited calls; no contract label/buy link contractType and export says no contract.
- Home broadband: Flexi RM58 SIM-only uncapped 5G Advanced + 100GB 4G (uncapped speed), no contract; Gateway 36M RM68 with free Infinite Gateway Max router (RRP RM1199); Gateway 24M RM99 (RM75 for Yes Postpaid users) with free router; Gateway 12M RM99 with router at RM299. All Gateway plans: uncapped 5G Advanced + 500GB 4G, 7-day return policy.
- All Yes mobile and broadband plans include free ILMUchat Pro (Malaysia's AI).

**Caveats / gaps**

- No-contract variants are identified from the second card set having no contract label and buy links without contractType; page FAQ says both contract and no-commitment options exist. Confirm at checkout.
- Infinite Basic no-contract RM58 equals Infinite Standard contract RM58 — plan names/variants must be displayed with contract term to avoid confusion.
- Export's Yes AI 30 says 'no contract'; official card omits contract line — consistent but inferred (contractMonths 0).
- Yes Infinite Supplementary Line RM20/mth (20GB 5G+4G, up to 4 supplementary lines, shared hotspot) is an add-on to a principal Infinite plan and is not included as a standalone plan.
- Yes Flexi 4G quota is 100GB, not unlimited; Gateway 4G quota is 500GB while 5G Advanced is uncapped.
- Gateway 24M RM75 is a conditional price for Yes Postpaid users, not a general promo; general RM99 used in price.
- Hotspot for Yes mobile plans is explicitly stated; calls for home broadband are not applicable/not stated.

**Promo details for plans in this group**

- **Yes 5G Prepaid 30** (RM30 → RM25): RM5/month OFF with AutoPay (effective RM25/mth). Standard RM30/mth.
- **Yes AI 30** (RM30 → RM20): RM20/mth for the first 6 months (was RM30/mth); FREE RM20 rebate x 6 months; no upfront payment; RM30/mth standard thereafter.

---

### 3.4 Tune Talk

*MVNO (CelcomDigi host network)* · Website: <https://www.tunetalk.com/> · Plans: **5** (prepaid 5)

Tune Talk offers prepaid Epik+ plans only in this dataset: 3 individual monthly Epik+ tiers plus 2 Epik+ family plans, all verified on official pages. No Tune Talk postpaid or dedicated home broadband was found; export says Tune Talk does not offer dedicated home broadband router bundles.

**Network / 5G note:** Tune Talk MVNO on CelcomDigi host network (official 5G checklist links to CelcomDigi coverage checker; 5G subject to host coverage and device); DNB 5G per supplied export. Official Tune Talk pages advertise 'Cloud AI Powered Ultra Fast 5G', all-day Ultra Fast 5G up to 900Mbps uncapped speed and no FUP on speed; coverage subject to host network coverage and 5G device. Official 5G checklist links to CelcomDigi coverage checker. Supplied export lists Tune Talk as an MVNO on CelcomDigi/DNB.

| Plan | Category | RM/mth (std → promo) | Data quota | Hotspot | Calls | Roaming (short) | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Epik+ 28 | prepaid | RM28 → **RM26** | 100GB | Enabled | Unlimited calls + 10 SMS | No standard roaming allowance stated… | None (0) | verified-official |
| Epik+ 35 | prepaid | RM35 → **RM33** | 250GB | Enabled | Unlimited calls + 10 SMS | No standard roaming allowance stated… | None (0) | verified-official |
| Epik+ 50 | prepaid | RM50 → **RM46** | 500GB | Enabled | Unlimited calls + 10 SMS | FREE Global E-Roaming (Beta): 'Roam As Home' in 13 countries … | None (0) | verified-official |
| Epik+ Family Safe (700GB, 1 Parent + 1 Child) | prepaid | RM80 | 700GB | Shared | Unlimited calls | FREE Global E-Roaming (Beta): 'Roam As Home' in 13 countries f… | None (0) | verified-official |
| Epik+ Family (1200GB, 5 lines) | prepaid | RM128 | 1200GB | Shared | Unlimited calls | FREE Global E-Roaming (Beta): 'Roam As Home' in 13 countries f… | None (0) | verified-official |

**Key findings**

- Standard monthly Epik+ prices from official comparison table: Epik+ 28 = RM28 for 100GB; Epik+ 35 = RM35 for 250GB; Epik+ 50 = RM50 for 500GB. All 30-day prepaid passes, unlimited calls (on-net and off-net), FREE 10 SMS, hotspot-enabled.
- Marketing cards say 'as low as RM26/mth' (100GB), 'RM33/mth' (250GB) and 'RM46/mth' (500GB). These are longer-term pass effective rates: official FAQ table lists EPIK28/35/50 M3, M6 and M12 passes (3-, 6- and 12-month terms). Upfront pass prices are not shown, so promoPrice records the advertised 'as low as' rate, not a computed/verified pass total.
- DISCREPANCY IN EXPORT: export lists 'Epik+ 100GB From RM26' and 'Epik+ 500GB From RM46'. Those are not the standard monthly prices (RM28 and RM50); export omitted the Epik+ 35/250GB tier entirely.
- All Epik+ plans: all-day Ultra Fast 5G, uncapped speed up to 900Mbps (NO FUP on speed); after quota fully used, basic internet at 512kbps. Hotspot usage is deducted from the plan's allocated data; optimised device counts: Epik+ 28 = 1 device, Epik+ 35 = 2, Epik+ 50 = 3.
- Perks are tiered: PA insurance (RM10,000 / RM100,000 / RM150,000), Nova astrology, Games & Dramas (not on Epik+ 28), 1-month free global e-roaming (Umrah/Hajj) on 28/35, full Global E-Roaming Beta in 13 countries on Epik+ 50, foodpanda pandapro and ShopeeVIP only on Epik+ 50, one-off free eSIM, free 10 SMS.
- Additional official family plans not in export: Epik+ Family Safe RM80/month 700GB shareable for 1 parent + 1 child with one-tap parental control (3 safety levels, up to 56 content categories, network-level filtering, pause/resume); Epik+ Family RM128/month 1200GB shareable across 5 lines (1 main + 4 supplementary). Both include free global e-roaming Beta in 13 countries and unlimited calls.

**Caveats / gaps**

- promoPrice 26/33/46 are 'as low as' effective monthly rates for longer-term passes; exact upfront pass prices/totals are not displayed on the scraped pages. Treat as advertised-from prices, not standard monthly prices.
- The official Epik+ 50 card advertises 'FREE Global E-Roaming (Beta)'; it is marked Beta and terms may change. Epik+ 28/35 only get a 1-month free e-roaming promo for Umrah/Hajj, not the 13-country benefit.
- PA insurance eligibility: subscribers aged 12–65, line active >60 days and eligible plan held previous month; coverage active from 3rd month of subscription per FAQ.
- Prepaid passes are not contracts, but 3/6/12-month passes forfeit unused months/data if switching plans.
- Family plan hotspot not explicitly bulleted on family cards, but official FAQ says hotspot is available for all Epik+ plans; noted as available/deducted from quota.
- Tune Talk page shows both family cards on both family URLs; each plan mapped to its dedicated page.

**Promo details for plans in this group**

- **Epik+ 28** (RM28 → RM26): Advertised 'as low as RM26/mth' — achieved via longer-term Epik+ passes (EPIK28M3 / M6 / M12; 3-, 6- or 12-month prepaid terms). The upfront pass price is not displayed on the page, so RM26 is the advertised effective monthly rate for the longer-term pass, not the standard monthly price.
- **Epik+ 35** (RM35 → RM33): Advertised 'as low as RM33/mth' — achieved via longer-term Epik+ passes (EPIK35M3 / M6 / M12; 3-, 6- or 12-month prepaid terms). Upfront pass price not displayed on the page.
- **Epik+ 50** (RM50 → RM46): Advertised 'as low as RM46/mth' — achieved via longer-term Epik+ passes (EPIK50M3 / M6 / M12; 3-, 6- or 12-month prepaid terms). Upfront pass price not displayed on the page.

---

### 3.5 ONEXOX

*MVNO (CelcomDigi host network per export)* · Website: <https://www.xox.com.my/> · Plans: **11** (prepaid 4, postpaid 7)

ONEXOX covers 4 ONE-X 5G prepaid plans from the supplied export (all verified on official store) plus 7 XOX Postpaid 5G plans found on the official store and added as enrichment (not in export). No dedicated ONEXOX home broadband plan included; official store also lists XOX WiFi+ and Travel eSIM, not assessed as dedicated home broadband.

**Network / 5G note:** ONEXOX (XOX Bhd) MVNO on CelcomDigi host network per supplied export; official store says '5G ready nationwide' (host not independently re-verified here). Official ONE-X store says '5G ready nationwide' and plans are 5G/4G; official XOX Postpaid 5G page also offers 5G/4G plans. Supplied export lists ONEXOX/XOX as an MVNO on CelcomDigi and a DNB 5G user via host network; host network relationship not independently re-verified from a primary document here.

| Plan | Category | RM/mth (std → promo) | Data quota | Hotspot | Calls | Roaming (short) | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ONE-X 18 Start (X18) | prepaid | RM18 | 30GB | Enabled | Unlimited calls | Not stated on plan page | None (0) | verified-official |
| ONE-X 22 (1X-22) | prepaid | RM22 | 100GB | Enabled | Unlimited calls | Not stated on plan page | None (0) | verified-official |
| ONE-X 35 Boost (X35) | prepaid | RM35 | 600GB | Enabled | Unlimited calls | Not stated on plan page | None (0) | verified-official |
| ONE-X 48 Max (X48) | prepaid | RM48 | 800GB | Enabled | Unlimited calls | Not stated on plan page | None (0) | verified-official |
| XOX Postpaid B33 | postpaid | RM33 | 150GB | Enabled | Unlimited calls + PYU SMS | Not stated on plan page | Not stated / multiple (null) | verified-official |
| XOX Postpaid Y38 | postpaid | RM38 | 200GB | Enabled | Unlimited calls + PYU SMS | Free China Travel eSIM included (travel connectivity for China… | Not stated / multiple (null) | verified-official |
| XOX Postpaid B50 | postpaid | RM50 → **RM40** | 600GB | Enabled | Unlimited calls + 200 SMS | Not stated on plan page | Not stated / multiple (null) | verified-official |
| XOX Postpaid ETS38 | postpaid | RM38 | 200GB | Enabled | Unlimited calls + PYU SMS | Not stated on plan page | Not stated / multiple (null) | verified-official |
| XOX Postpaid Y48 | postpaid | RM48 | 600GB | Enabled | Unlimited calls + 100 SMS | Free China Travel eSIM included (travel connectivity for China… | Not stated / multiple (null) | verified-official |
| XOX Postpaid B88 | postpaid | RM88 → **RM78** | 600GB | Enabled | Unlimited calls + 200 SMS | 88 countries, 18GB roaming included | Not stated / multiple (null) | verified-official |
| XOX Postpaid B89DB | postpaid | RM89 → **RM79** | 800GB | Enabled | Unlimited calls + 200 SMS | Not stated on plan page | Not stated / multiple (null) | verified-official |

**Key findings**

- ONE-X 5G prepaid: X18 Start RM18/mth 30GB; 1X-22 RM22/mth 100GB; X35 Boost RM35/mth '400GB + 200GB*'; X48 Max RM48/mth '600GB + 200GB*'. All 5G/4G internet, unlimited* calls, hotspot enabled; *Fair Usage Policy applies. Matches export names/quotas (export calls them ONE-X 18/22/35/48).
- The '+200GB*' bonus on X35 Boost and X48 Max is asterisked; the store page only has a general '*Fair Usage Policy applies' footnote and does not explain bonus conditions/validity. dataGb records the advertised total (600GB and 800GB); treat 400GB/600GB as base quotas.
- Additional official XOX Postpaid 5G plans (not in export): B33 RM33 150GB; Y38 RM38 200GB + free China Travel eSIM; B50 RM50 600GB; ETS38 RM38 200GB + free monthly ETS ticket & 7-day VIU voucher; Y48 RM48 600GB + China eSIM; B88 RM88 600GB + 18GB roaming in 88 countries; B89DB RM89 800GB. All unlimited* calls, hotspot enabled, FUP applies; SMS allowances vary (pay-per-use, 100 or 200).
- B50, B88 and B89DB advertise a RM60 bill rebate ('save RM10 x 6 months on bill'); promoPrice records the effective RM40/RM78/RM79 per month during the 6-month rebate, with standard RM50/RM88/RM89 in price.

**Caveats / gaps**

- Export says MVNOs including ONEXOX do not offer dedicated home broadband router bundles; official store's XOX WiFi+ product was not investigated, so this claim is not fully verified.
- Postpaid XOX plans are extra enrichment beyond the supplied export; their contract term is not stated on the store page (contractMonths null).
- Prepaid ONE-X bonus 200GB conditions are not disclosed; dataGb is advertised total, not guaranteed base quota.
- 'Unlimited* calls' is explicitly subject to Fair Usage Policy; no call FUP cap is stated on the page.
- ONEXOX postpaid roaming: only B88 (18GB/88 countries) and Y38/Y48 (China Travel eSIM) state roaming/travel benefits; others say not stated.
- Network host relationship (CelcomDigi) is per supplied export; official store pages do not name the host network.

**Promo details for plans in this group**

- **XOX Postpaid B50** (RM50 → RM40): RM60 bill rebate = RM10 off per month for 6 months (effective RM40/mth for the first 6 months). Standard RM50/mth.
- **XOX Postpaid B88** (RM88 → RM78): RM60 bill rebate = RM10 off per month for 6 months (effective RM78/mth for the first 6 months). Standard RM88/mth.
- **XOX Postpaid B89DB** (RM89 → RM79): RM60 bill rebate = RM10 off per month for 6 months (effective RM79/mth for the first 6 months). Standard RM89/mth.

---

### 3.6 Maxis

*Mobile network operator (host telco)* · Website: <https://www.maxis.com.my/> · Plans: **9** (postpaid 5, home5g 4)

Maxis main-brand consumer plans added as optional official enrichment (export did not list Maxis plans): 5 standalone principal-line postpaid plans (89/109/139/169/199) and 4 Maxis 5G Home WiFi entries (99/139/159 verified; 69 FAQ-only needs-review). Maxis prepaid is sold under Hotlink and Maxis fibre is out of scope.

**Network / 5G note:** Maxis 4G/5G network; DNB 5G host telco per supplied export (network ownership not independently re-verified here). Official Maxis pages market unlimited 5G and 4G data on its 5G network. Supplied export names Maxis as a DNB 5G host telco (with CelcomDigi and Yes 5G) after U Mobile's exit and describes DNB ownership/spectrum changes in Oct 2026; those industry details are per export and not independently verified here.

| Plan | Category | RM/mth (std → promo) | Data quota | Hotspot | Calls | Roaming (short) | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Maxis Postpaid 89 | postpaid | RM89 → **RM79** | Unlimited/uncapped | Not stated | Unlimited calls & SMS | No free roaming bundle stated… | None (0) | verified-official |
| Maxis Postpaid 109 | postpaid | RM109 → **RM99** | Unlimited/uncapped | Not stated | Unlimited calls & SMS | No free roaming bundle stated… | None (0) | verified-official |
| Maxis Postpaid 139 | postpaid | RM139 → **RM129** | Unlimited/uncapped | Not stated | Unlimited calls & SMS | No free roaming bundle stated… | None (0) | verified-official |
| Maxis Postpaid 169 | postpaid | RM169 → **RM159** | Unlimited/uncapped | Not stated | Unlimited calls & SMS | No free roaming bundle stated… | None (0) | verified-official |
| Maxis Postpaid 199 | postpaid | RM199 → **RM189** | Unlimited/uncapped | Not stated | Unlimited calls & SMS | No free roaming bundle stated… | None (0) | verified-official |
| Maxis 5G Home WiFi 99 | home5g | RM99 → **RM79** | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | Not stated / multiple (null) | verified-official |
| Maxis 5G Home WiFi 139 | home5g | RM139 → **RM109** | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | Not stated / multiple (null) | verified-official |
| Maxis 5G Plus Home WiFi 159 | home5g | RM159 → **RM129** | Unlimited/uncapped | N/A (home broadband) | N/A | N/A | 24 months | verified-official |
| Maxis 5G Home WiFi 69 | home5g | RM69 | 300GB | N/A (home broadband) | N/A | N/A | None (0) | needs-review |

**Key findings**

- Maxis Postpaid principal plans: 89 (RM89), 109 (RM109), 139 (RM139), 169 (RM169), 199 (RM199) standard monthly fees. All include unlimited 5G/4G data and unlimited calls & SMS.
- Current promotion: RM10/month off for 24 months (save RM240) for Maxis Postpaid 89 & above → RM79/RM99/RM129/RM159/RM189 per month. Cards show standard price struck through with promo price.
- sooka included until 31 January 2027: sooka Sports and Entertainment (Mobile) on Postpaid 89 and 109; sooka Premium on 139, 169, 199. Supplementary lines: none on 89; up to 2/3/4/5 on 109/139/169/199 respectively, from RM50 each with unlimited 5G/4G data. Yearly Upgrade (latest iPhone) on 139/169/199 with eligible instalment plan.
- FUP: all Maxis Postpaid plans are subject to Fair Usage Policy. Official Member FAQ states that from 26 November 2026 mobile internet speed is reduced when a line reaches its applicable FUP limit, then restored next billing cycle. This qualifies the 'unlimited data at uncapped speeds' marketing language.
- CONTRADICTION on Postpaid 89 promo duration: plan card, page banner and comparison FAQ table say RM10/month off for 24 months (RM79/mth); one FAQ paragraph says 'RM79/month for the first 6 months (normal RM89)'. 24 months used here; flag for Maxis confirmation.
- Maxis Postpaid Member 50 (RM50, 500GB) and Member 60 (RM60, unlimited with FUP) are NOT standalone plans — official FAQ says they are supplementary mobile plans linked to an eligible Maxis Postpaid principal line. Excluded from plans array; see supplementaryPlans.
- Maxis 5G Home WiFi: 99 RM99→RM79/mth (RM20 rebate for 12 or 24 months with router, save up to RM480, speeds up to 100Mbps, free RM20 TNG credit); 139 RM139→RM109/mth (RM30 rebate for 12 or 24 months with router, free RM50 TNG credit); 159 (5G Plus) RM159→RM129/mth for first 24 months with router+mesh, 24-month contract, uncapped speeds, free RM100 TNG credit; 69 RM69/300GB no contract appears only in FAQ table.

**Caveats / gaps**

- Export did not provide Maxis plan details; all Maxis data is from official pages scraped 2026-12-25. Scope is main-brand consumer postpaid + dedicated 5G Home WiFi; Maxis prepaid (Hotlink) and Maxis fibre are not included.
- Maxis Postpaid Member 50/60 are supplementary lines only; including them as standalone comparisons would mislead. Full details in supplementaryPlans.
- Contract: official FAQ says a Maxis Postpaid line can be terminated anytime; only device contracts/Zerolution instalments must be settled. Rate plan treated as no-contract (0); device instalments separate.
- Hotspot allowance for Maxis Postpaid is not stated on official page (needs review).
- Roaming: no free roaming bundle is stated; 'Unlimited 5G data for roaming from RM29/day' appears to be a paid daily pass. Compare table's 'Unlimited 5G' roaming row lacks detail.
- Maxis Home WiFi 99/139: contractMonths null because official page offers 12- or 24-month router contracts and a plan-only option; promo RM79/RM109 is tied to 12/24-month router bundle.
- Export's earlier Maxis Home WiFi details (30GB 4G sub-quota, FUP, '0 or 24 months', 120GB–300GB range for Home WiFi 69) are not confirmed on current official page. Official says unlimited 5G/4G for 99/139/159 and 300GB for 69.
- Maxis 5G Plus Home WiFi 159 'Get This' store link carries contractType=Zerolution36 while the plan card says 24-month contract — confirm term at checkout.
- TNG credit campaigns valid 1 July–31 December 2026 or while vouchers last; prices/tax treatment (SST) not stated on Maxis pages.

**Supplementary plans documented but excluded from `plans`**

- **Maxis Postpaid Member 50** – RM50/month. 500GB 4G/5G data; speed reduced after 500GB until next billing cycle; RM15 10GB add-on available Unlimited domestic calls & SMS to all mobile and fixed networks in Malaysia (fair-use exclusions apply) Eligibility: Requires an active eligible Maxis Postpaid principal line (e.g. Postpaid 69/79/99/109/139/169/199 or listed legacy/unlimited plans); each Member line has its own number and separate data allocation; one-time RM10 SIM/eSIM fee; billed under principal account. _(verified-official; source: <https://www.maxis.com.my/en/faq/products-services/mobile/postpaid-member-50-and-60>)_
- **Maxis Postpaid Member 60** – RM60/month. Unlimited 4G/5G data subject to Fair Usage Policy; speed reduced at applicable FUP threshold; not eligible for internet add-ons Unlimited domestic calls & SMS (fair-use exclusions apply) Eligibility: Requires an active eligible Maxis Postpaid principal line; own number and separate data allocation; one-time RM10 SIM/eSIM fee; billed under principal account. _(verified-official; source: <https://www.maxis.com.my/en/faq/products-services/mobile/postpaid-member-50-and-60>)_

**Promo details for plans in this group**

- **Maxis Postpaid 89** (RM89 → RM79): RM10/month off for 24 months (save RM240) when signing up for Maxis Postpaid 89 & above; standard RM89, card shows RM89 struck through → RM79/mth. CONTRADICTION: one FAQ paragraph on the same page says RM79 is for the first 6 months only, while the banner and plan card say RM10 off for 24 months — 24-month rebate used here.
- **Maxis Postpaid 109** (RM109 → RM99): RM10/month off for 24 months (save RM240) when signing up for Maxis Postpaid 89 & above; standard RM109, card shows RM109 struck through → RM99/mth.
- **Maxis Postpaid 139** (RM139 → RM129): RM10/month off for 24 months (save RM240) when signing up for Maxis Postpaid 89 & above; standard RM139, card shows RM139 struck through → RM129/mth.
- **Maxis Postpaid 169** (RM169 → RM159): RM10/month off for 24 months (save RM240) when signing up for Maxis Postpaid 89 & above; standard RM169, card shows RM169 struck through → RM159/mth.
- **Maxis Postpaid 199** (RM199 → RM189): RM10/month off for 24 months (save RM240) when signing up for Maxis Postpaid 89 & above; standard RM199, card shows RM199 struck through → RM189/mth.
- **Maxis 5G Home WiFi 99** (RM99 → RM79): RM20/month rebate for 12 or 24 months with router: standard RM99 → RM79/mth for 12 or 24 months (save up to RM480). FREE RM20 TNG credit campaign (valid 1 Jul–31 Dec 2026 or while vouchers last).
- **Maxis 5G Home WiFi 139** (RM139 → RM109): RM30/month rebate for 12 or 24 months with router: standard RM139 → RM109/mth for 12 or 24 months (save up to RM720). FREE RM50 TNG credit campaign (valid 1 Jul–31 Dec 2026 or while vouchers last).
- **Maxis 5G Plus Home WiFi 159** (RM159 → RM129): RM30/month rebate for 24 months with router & mesh: standard RM159 → RM129/mth for the first 24 months (save RM720). FREE RM100 TNG credit campaign (valid 1 Jul–31 Dec 2026 or while vouchers last).

---

## 4. Export verification scorecard (supplied lead vs official page)

| Provider / export row | Official verification result |
| --- | --- |
| **CelcomDigi prepaid** Hyper 30/35 – RM30/RM35 – 50GB/150GB – high-speed 5G/4G, hotspot included, unlimited calls | **Verified.** Hyper 30 RM30/50GB; Hyper 35 RM35/150GB; 30 days; unlimited calls; hotspot. |
| CelcomDigi Power 35 – RM35 – 150GB FUP – 18Mbps | **Verified.** Official: unlimited at up to 18Mbps, 150GB 5G/4G FUP. |
| CelcomDigi Power 45 – RM45 – 250GB FUP – 48Mbps | **Contradicted.** Official: 300GB 5G/4G FUP at up to 48Mbps. Use 300GB. |
| CelcomDigi Power+ 55 / 65 – RM55 / RM65 – 400GB FUP – unlimited speed – SG/ID/TH roaming – sooka/Amazon | **Partly verified.** Power+ 55: RM55, 400GB FUP, unlimited speed, hotspot, roaming SG/ID/TH, premium local dramas (sooka/Amazon not named). Power+ 65: tier name only in an eSIM note; RM65/400GB/perks unverified → needs-review. |
| CelcomDigi postpaid 5G 60 SE RM60 (promo RM50); 80 RM80 600GB; 100–190 unlimited; up to 6 supplementary lines | **Verified with nuance.** 60 SE 500GB, RM60→RM50 limited-time, RM60 port-in rebate; 80 RM80/600GB; 100–190 unlimited speed/data. Supplementary lines: up to 6 at 10% off on 100/120, 50% off on 140–190. Easy360 principal eligibility from 100+, not 60 SE. |
| CelcomDigi 5G Home WiFi 99 Essential – RM89 after RM10 rebate – capped 200Mbps – 24-month + FUP | **Contradicted on price.** Official: RM99 → RM79/month (Save RM20), limited-time offer. Speed card shows 100Mbps and 200Mbps; 200Mbps taken as current. Contract and FUP not stated officially (gap). |
| CelcomDigi 5G Home WiFi 149 Premium – RM109 after RM40 rebate – WiFi 7 router + Viu – 24-month + FUP | **Price/features verified.** Official RM149 → RM109/month (Save RM40), Brovi H162-383 WiFi 7 router, 24 months Viu Premium, unlimited 5G speeds. Contract/FUP not stated officially (gap). |
| **Hotlink prepaid** RM40 – 200GB–250GB FUP – 48Mbps, uncapped 5G 8pm–8am – unlimited hotspot – unlimited calls | **Verified, wording adjusted.** Current FUP 250GB (200GB struck through, 'EXTRA GB PROMO'); 48Mbps; unlimited 5G 8pm–8am; unlimited calls; hotspot included and counts against FUP — official does not say 'unlimited hotspot'. |
| Hotlink prepaid RM55 – 400GB FUP – uncapped 5G/4G all day – unlimited calls | **Verified.** RM55/30 days, uncapped speed, unlimited 5G all day, 400GB FUP, unlimited calls, hotspot; adds free sooka and data usable in MY/SG/ID/TH. |
| Hotlink entry prepaid RM30/RM35 | **Verified.** RM30 18Mbps/50GB FUP; RM35 24Mbps/150GB FUP + FREE 100 IDD minutes; unlimited calls; 30 days. |
| Hotlink Postpaid 50 – RM50 (online RM40) – 500GB uncapped – unlimited calls – no contract – free sooka | **Verified** (RM10/month online rebate for 12 months; 500GB; unlimited HD calls & SMS; no contract; free sooka until 31 Jan 2027). **Roaming is contradictory** — see §5. |
| Hotlink Postpaid 75 – RM75 (online RM65) – 600GB uncapped – unlimited calls – free sooka – SG/TH/ID roaming | **Verified.** RM10/month online rebate for 12 months; 600GB; unlimited HD calls & SMS; free sooka until 31 Jan 2027; free roaming SG/TH/ID. Phone bundles carry 12- or 24-month contract. |
| **Yes 5G prepaid** 20 – RM20 – 50GB – no FUP – uncapped 5G Adv & 4G – shared hotspot – unlimited calls – rollover – free ILMUchat Pro | **Verified.** Official adds 30-day validity and says no Fair Usage Policy on Yes prepaid. |
| Yes 5G prepaid 30 – RM30 (RM25 AutoPay) – uncapped 5G Adv – 4G up to 7Mbps – 12GB hotspot – unlimited calls | **Verified.** RM5 OFF with AutoPay; uncapped 5G Advanced data & speed; uncapped 4G up to 7Mbps; 12GB hotspot; free ILMUchat Pro. |
| Yes postpaid Yes AI 30 – RM30 (RM20 for 6m) – uncapped 5G Adv – 12GB hotspot – no contract – free ILMUchat Pro | **Verified.** Official: Was RM30 → RM20/mth for first 6 months; 12GB hotspot; uncapped 5G Advanced; uncapped 4G up to 7Mbps; unlimited calls. No contract label/buy link contractType; export's 'no contract' consistent. |
| Yes postpaid Power 35 – RM35 – 150GB (300GB with 3m contract) – shared hotspot – unlimited calls – uncapped 5G Adv | **Verified as two variants.** 3-month contract: 300GB at uncapped speed RM35/mth; no contract: 150GB RM35/mth, unlimited calls & SMS. |
| Yes postpaid Infinite Basic – RM38 (12m contract) – uncapped 5G Adv – 20GB hotspot – unlimited calls – SG roaming | **Verified.** RM38/mth is the 12-month contract price; official no-contract variant is RM58/mth. |
| Yes postpaid Infinite Standard – RM58 – uncapped 5G Adv – 50GB hotspot – unlimited calls – SG/TH/ID roaming | **Price verified but export omits 12-month contract.** RM58/mth is 12-month contract price; no-contract variant is RM88/mth. |
| Yes postpaid Infinite Premium RM78 / Infinite Ultra RM98 – uncapped – 80GB/110GB hotspot – SG/TH/ID + 5GB/30GB ASEAN Plus roaming | **Prices verified but export omits 12-month contract.** RM78/RM98 are 12-month contract prices; no-contract variants are RM118/RM178. Hotspot 80GB/110GB; ASEAN Plus 5GB/30GB across 14 destinations verified. |
| Yes 5G broadband Flexi – RM58 – uncapped 5G Adv + 100GB 4G – SIM only – no contract | **Verified.** Uncapped 5G Advanced data & speed; 100GB 4G data at uncapped speed; SIM only; no contract label/buy link contractType. |
| Yes Gateway 36M – RM68 – uncapped 5G Adv + 500GB 4G – free Infinite Gateway Max router – 36 months | **Verified.** Labelled limited-time offer; free router RRP RM1199; 7-day return policy. |
| Yes Gateway 24M / 12M – RM99 (RM75 Yes Postpaid) – uncapped 5G Adv + 500GB 4G – router free (24m) or RM299 (12m) | **Verified.** RM75/mth is a conditional price for Yes Postpaid users on 24M (general RM99). 12M router RM299 (RRP RM1199). |
| **Tune Talk** Epik+ 100GB – From RM26 – uncapped up to 900Mbps – no FUP – hotspot – unlimited calls – PA insurance – free eSIM | **Verified with price nuance.** Standard monthly Epik+ 28 = RM28 for 100GB; RM26 is advertised 'as low as' longer-term (3/6/12-month) pass rate. 900Mbps uncapped/no FUP on speed, hotspot (deducted from quota), unlimited calls, PA insurance RM10,000, free eSIM verified. |
| Tune Talk Epik+ 500GB – From RM46 – uncapped 900Mbps – no FUP – 13-country roaming – pandapro & ShopeeVIP | **Verified with price nuance.** Standard monthly Epik+ 50 = RM50 for 500GB; RM46 is 'as low as' longer-term pass rate. 13-country Global E-Roaming (Beta), pandapro and ShopeeVIP verified on Epik+ 50. |
| **ONEXOX** ONE-X 18 / 22 – RM18 / RM22 – 30GB / 100GB – high-speed 5G/4G – hotspot – unlimited calls (FUP) | **Verified.** Official names X18 Start and 1X-22; unlimited* calls subject to FUP; hotspot enabled. |
| ONEXOX ONE-X 35 / 48 – RM35 / RM48 – 400GB+200GB / 600GB+200GB – hotspot – unlimited calls (FUP) | **Verified with bonus caveat.** Official names X35 Boost and X48 Max; advertised '400GB + 200GB*' / '600GB + 200GB*'. Bonus conditions asterisked but unexplained; dataGb set to 600/800 total, base 400/600GB. |
| **Maxis** postpaid & 5G Home WiFi | **Not itemised in export.** Added from official pages: 5 principal-line postpaid plans (89/109/139/169/199) and 4 5G Home WiFi entries. Member 50/60 are supplementary only. |

---

## 5. Contradictions and unverifiable claims (flagged)

- CelcomDigi Prepaid Power 45: export 250GB FUP vs official 300GB FUP (official used).
- CelcomDigi Prepaid Power+ 55: export names sooka/Amazon; official only says premium local drama access (specific apps unverified). Power+ 65 listed in export but no official plan card/price/quota.
- CelcomDigi 5G Home WiFi Essential: export RM89 after RM10 rebate vs official RM99 standard → RM79/month (Save RM20). Official used; export outdated/incorrect.
- CelcomDigi 5G Home WiFi: export says FUP applies and 24-month contract; official markets unlimited/uncapped and states no contract length or FUP (contract null; FUP gap).
- CelcomDigi Postpaid 60 SE: export says Easy360 eligible; official restricts Easy360 for principal lines to Postpaid 5G 100+ (60 SE eligible as supplementary line).
- Hotlink Postpaid 50: official marketing blurb says Postpaid 50 & 75 include free SG/TH/ID roaming, but Postpaid 50 card omits it and FAQ table says 'Not included'. Treated as not included pending confirmation.
- Hotlink prepaid 'unlimited hotspot' (export) vs official 'Hotspot included / Unlimited Calls with Hotspot' within FUP quota.
- Yes 5G Infinite Standard/Premium/Ultra: export presents RM58/RM78/RM98 without the 12-month contract requirement; official shows those as 12-month contract prices, with no-contract prices RM88/RM118/RM178. Yes Infinite Basic export correctly notes 12m contract for RM38 (no-contract RM58).
- Tune Talk Epik+: export 'From RM26' / 'From RM46' are 'as low as' longer-term pass effective rates; standard monthly prices are RM28/RM50 (and Epik+ 35/RM35 was omitted from export).
- Maxis Postpaid 89 promo duration: page banner/card say RM10 off for 24 months (RM79/mth); one FAQ paragraph on same page says RM79 for first 6 months only. 24 months used; flag for confirmation.
- Maxis Postpaid 'unlimited data at uncapped speeds' marketing vs FUP FAQ: all plans subject to FUP; from 26 Nov 2026 speed is reduced at applicable FUP threshold.
- Maxis Home WiFi export details: '30GB 4G' sub-quota, FUP and '0 or 24 months' / '120GB–300GB' not confirmed on current official page (official: unlimited 5G/4G for 99/139/159; 300GB for 69; 12- or 24-month router options plus plan-only option).
- ONEXOX X35/X48 '+200GB*' bonus conditions not explained on official page (dataGb set to advertised total; base 400/600GB).

---

## 6. Gaps / items needing confirmation before publishing

- CelcomDigi Prepaid 5G Power+ 65: price, data, calls, roaming, perks unverified (needs-review, null price/dataGb).
- CelcomDigi postpaid hotspot allowance and rate-plan contract term not stated officially.
- CelcomDigi 5G Home WiFi contract term and FUP not stated officially; Essential current speed cap (100 vs 200Mbps) ambiguous.
- Hotlink postpaid hotspot allowance not stated; Postpaid 50 roaming contradiction; Postpaid 30/75 SIM-only contract term not explicitly stated.
- Maxis Postpaid hotspot allowance not stated; roaming is paid pass; promo duration contradiction on Postpaid 89.
- Maxis 5G Home WiFi 69 is FAQ-only, availability to new customers unconfirmed; Maxis 5G Home WiFi 99/139 contract term depends on plan-only vs 12/24-month router bundle.
- Maxis 5G Plus Home WiFi 159 store link shows contractType=Zerolution36 vs card's 24-month contract — confirm at checkout.
- Tune Talk longer-term pass upfront prices not displayed; promoPrice 26/33/46 are advertised-from effective rates.
- ONEXOX postpaid contract terms not stated (null); ONE-X bonus 200GB conditions not disclosed; host-network relationship only from export.
- Yes 5G no-contract classification of second card set and Yes AI 30 inferred from card/link structure; confirm at checkout.
- DNB ownership/spectrum and U Mobile/Unifi/Eastel/VIBE network claims in the supplied export were not independently verified (out of scope for this file).

### Recommended handling for Sinyal

- **Use official values where they differ from the export:** CelcomDigi Power 45 = 300GB; CelcomDigi Essential 5G Home WiFi = RM99 standard / RM79 promo; Yes Infinite no-contract prices = RM88/RM118/RM178; Tune Talk standard monthly = RM28/RM35/RM50 (show 'as low as RM26/33/46' only as a longer-term-pass footnote).
- **Do not publish a numeric price/quota for CelcomDigi Prepaid 5G Power+ 65** until confirmed with CelcomDigi; keep the row hidden or marked 'check in store'.
- **Treat Maxis 5G Home WiFi 69 as unconfirmed** (FAQ-only); publish only 99/139/159 if the site only shows currently purchasable cards.
- **Always show the contract term next to Yes 5G postpaid names/prices.** The same plan name has a 12-month-contract price and a higher no-contract price; Power 35 differs by quota (300GB vs 150GB).
- **Do not include Maxis Postpaid Member 50/60 as standalone plans**; they require an eligible principal line and are supplementary. The same caution applies to Yes Infinite Supplementary Line RM20 and CelcomDigi/Hotlink supplementary lines.
- **Label Tune Talk promoPrice as an advertised-from longer-term rate**, not a standard monthly discount; standard monthly prices are RM28/35/50.
- **Hotlink Postpaid 50 roaming:** safest display is 'roaming not included' pending Hotlink confirmation; Postpaid 75 includes free SG/TH/ID roaming.
- **Display Hotlink postpaid prices with the SST caveat** (official FAQ table: monthly charge exclusive of 6% SST); other providers do not state tax treatment on the pages reviewed.
- **Maxis postpaid unlimited data is FUP-subject**; avoid 'truly uncapped/unlimited speed' wording without the FUP caveat.
- **Show promo end dates/conditions:** Maxis sooka free until 31 Jan 2027; Maxis postpaid RM10/month off for 24 months; Hotlink online RM10/month rebate for 12 months; Maxis TNG credit campaigns valid 1 Jul–31 Dec 2026; CelcomDigi RM50 60 SE limited-time offer; CelcomDigi Home WiFi promos shown as current offers.

---

## 7. Source register (all fetched 2026-12-25)

| ID | Provider | Title | URL |
| --- | --- | --- | --- |
| export | Supplied source export (secondary / AI-generated summary) | Supplied Google Search AI export: 'Telco and mvno that use 5g umobile' (query trail, messages dated 17 Dec 2026 and 25 Dec 2026) | `Supplied Google Search export (research/supplied-google-search-export.md)` |
| celcomdigi-prepaid | CelcomDigi | CelcomDigi Prepaid 5G plans (Prepaid 5G Hyper / Power / Power+) | <https://www.celcomdigi.com/prepaid> |
| celcomdigi-postpaid | CelcomDigi | CelcomDigi Postpaid 5G plans (principal & supplementary) | <https://www.celcomdigi.com/postpaid> |
| celcomdigi-home-wifi | CelcomDigi | CelcomDigi 5G Home WiFi (Essential & Premium) | <https://www.celcomdigi.com/fibre/home-wifi> |
| hotlink-prepaid | Hotlink | Hotlink Prepaid plans & comparison table | <https://www.hotlink.com.my/en/products/prepaid/> |
| hotlink-postpaid | Hotlink | Hotlink Postpaid 5G plans & FAQ comparison table | <https://www.hotlink.com.my/en/products/postpaid/> |
| yes-prepaid | Yes 5G | Yes 5G Prepaid plans | <https://www.yes.my/yes-prepaid-plans/> |
| yes-postpaid | Yes 5G | Yes 5G Postpaid plans (contract and no-contract card sets) | <https://www.yes.my/yes-postpaid-plans/> |
| yes-broadband | Yes 5G | Yes 5G Advanced Home WiFi / broadband plans | <https://www.yes.my/yes-5g-broadband/> |
| tunetalk-home | Tune Talk | Tune Talk homepage – Epik+ plan cards | <https://www.tunetalk.com/home-new/> |
| tunetalk-epik-plus | Tune Talk | Tune Talk Epik+ 5G prepaid plans, comparison table & FAQ | <https://www.tunetalk.com/prepaid/epik-plans/> |
| tunetalk-family-safe | Tune Talk | Tune Talk Epik+ Family Safe (700GB) | <https://www.tunetalk.com/prepaid/epik-family-safe/> |
| tunetalk-family | Tune Talk | Tune Talk Epik+ Family (1200GB, 5 lines) | <https://www.tunetalk.com/prepaid/epik-family/> |
| onexox-one-x-5g | ONEXOX | ONEXOX ONE-X 5G Prepaid store page | <https://onlinestore.xox.com.my/prepaid/onex5g> |
| onexox-postpaid-5g | ONEXOX | XOX / ONEXOX Postpaid 5G store page (additional enrichment) | <https://onlinestore.xox.com.my/postpaid/postpaid5g> |
| xox-home | ONEXOX | XOX Bhd corporate homepage (brand overview) | <https://www.xox.com.my/> |
| maxis-mobile-plans | Maxis | Maxis Postpaid plans (principal lines) & FAQ | <https://www.maxis.com.my/en/mobile-plans> |
| maxis-home-wifi | Maxis | Maxis 5G Home WiFi plans, router table & FAQ | <https://www.maxis.com.my/en/broadband/maxis-home-wifi/> |
| maxis-compare | Maxis | Maxis Postpaid plan comparison & cancellation/FUP FAQ | <https://www.maxis.com.my/en/mobile-plans/compare.html> |
| maxis-member-faq | Maxis | Maxis FAQ: Maxis Postpaid Member 50 and 60 (supplementary plans) | <https://www.maxis.com.my/en/faq/products-services/mobile/postpaid-member-50-and-60> |

### Pages checked but not usable as plan sources

- `https://www.maxis.com.my/en/personal/postpaid/` returned HTTP 404; Maxis plan data was taken from `https://www.maxis.com.my/en/mobile-plans` and `.../compare.html` instead.
- The official Maxis Home WiFi page contains an internal store link for 5G Plus Home WiFi 159 with `contractType=Zerolution36` while the plan card states a 24-month contract; noted for confirmation.

---

## 8. File map and handoff

- `research/sinyal/mobile-dnb.json` – canonical structured data: `meta`, `sources` (20), `providers` (6 profiles incl. `plansInDataset` counts, `keyFindings`, `caveats`, Maxis `supplementaryPlans`), `plans` (65 normalized plan objects with every field requested plus `promoNote`).
- `research/sinyal/mobile-dnb.md` – this human research note (summary, method, per-provider tables and findings, export scorecard, contradictions, gaps, source register).

**Scope boundaries:** U Mobile, Unifi Mobile, Eastel, VIBE Mobile, other MVNOs named in the export (redONE, TONE WOW, Halo Telco, HelloSIM, Mcalls, speakOUT, LIFE Telco, BeONE, CMLink), CelcomDigi Spark, Maxis fibre and short-term prepaid passes were not researched in this pass. No repo files were modified; only the two files under `research/sinyal/` were written.

_End of notes._