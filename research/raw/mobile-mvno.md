# Smaller Malaysian MVNOs & digital telco brands — research notes

- **Task:** task-4 / tree-683d2711bdbecfc1 (Sinyal mobile catalog)
- **Researched:** 2026-12-25 (Asia/Singapore)
- **Scope:** redONE, BeONE Mobile, CMLink, TONE WOW, Halo Telco, HelloSIM, Mcalls, speakOUT, LIFE Telco
- **Machine-readable companion:** `research/sinyal/mobile-mvno.json` (9 provider profiles, 25 normalized plans, 26 sources)
- **Method:** official provider sites prioritised, read via Firecrawl scrape / rendered HTML; BeONE and Halo/Tune Talk plan cards were image-only on official pages and were verified visually. Supplied Google export was used only as a lead for which brands are on CelcomDigi vs Maxis. No aggregator prices were used.

## Confidence legend

| Value | Meaning |
| --- | --- |
| `verified-official` | Plan facts or profile facts read from the provider's official page (or, for BeONE/Halo cards, from official plan-card images). |
| `supplied-lead` | Relationship (usually host network or parent) comes from the supplied export or secondary reporting, not confirmed on an official page. |
| `needs-review` | Brand/official site exists but current consumer plans or prices could not be confirmed; do not publish as a confirmed current tariff. |

## Summary

| Provider | Parent / operator | Host network | Brand type | Consumer plans active? | Plans normalized | Confidence |
| --- | --- | --- | --- | --- | --- | --- |
| **redONE** | redONE Network Sdn Bhd | CelcomDigi (official: powered by CelcomDigi) | MVNO, prepaid + postpaid, est. 2012 | Yes — verified | 3 (1 prepaid, 2 postpaid) | verified-official |
| **BeONE Mobile** | Not verified; previously under redONE, independent Maxis MVNO from 30 Jan 2026 per SoyaCincau | Maxis (official) | Community-focused MVNO, prepaid only, agent model | Yes — verified | 3 (prepaid) | verified-official |
| **CMLink** | China Mobile International (CMI) | Maxis 4G/5G (Maxis newsroom + official) | MVNO, prepaid SIM-only, Malaysia–China focus | Yes — verified | 3 (prepaid) | verified-official |
| **TONE WOW** | Not verified on public plan pages | CelcomDigi (official: powered by CelcomDigi) | MVNO, prepaid-only digital brand | Yes — verified | 3 (prepaid) | verified-official |
| **Halo Telco** | Halo Telco community brand; founded 2018 in partnership with Tune Talk | CelcomDigi via Tune Talk (supplied lead + Tune Talk partnership) | Community prepaid MVNO / Tune Talk partner brand | Yes — official Halo EPIK page publishes Tune Talk Epik+ cards | 3 (prepaid) | verified-official with attribution caveat |
| **HelloSIM** | Valyou Sdn Bhd, subsidiary of Merchantrade Asia Sdn Bhd | CelcomDigi (official About page) | ASP-licensed MVNO, prepaid | Yes — verified | 1 (prepaid) | verified-official |
| **Mcalls** | Pavo Communications Sdn Bhd (PAVOCOMMS) | CelcomDigi (mvno-index only) | MVNO / lifestyle prepaid + DSP | **Unclear — needs-review** | 3 (prepaid, flagged needs-review) | needs-review |
| **speakOUT** | Pavo Communications Sdn Bhd per mvno-index (not confirmed officially) | CelcomDigi per mvno-index (not stated officially) | MVNO, prepaid budget/roaming; legacy site | **Unclear — needs-review** | 3 (prepaid, flagged needs-review) | needs-review |
| **LIFE Telco** | Stallion Network Sdn Bhd (official footer © 2026) | CelcomDigi/Digi (supplied lead; official FAQ ties reloads to Digi channels) | MVNO, prepaid lifestyle brand | Yes — verified | 3 (prepaid) | verified-official (network supplied-lead) |

## Provider profiles

### redONE — active, verified

- **Official URL:** https://www.redonemobile.com.my/en/ (plans: `/en/theoneprepaid/`, `/en/hot-selling-postpaid-plans/`)
- **Parent/operator:** redONE Network Sdn Bhd (official footer: 200301016674 / 619094-D). About page: established 2012 as Malaysia's first MVNO providing affordable prepaid and postpaid services; describes itself as Southeast Asia's largest MVNO.
- **Network:** CelcomDigi. Postpaid page: “Powered by CelcomDigi” (sic, CelcomDigi); prepaid page: coverage provided by Celcom Axiata.
- **Plans verified:**
  - **Prepaid The ONE Prepaid (launched 28 Sep 2026, 30-day auto-renewing):** ONE25 RM25/150GB; ONE35 RM35/250GB; ONE45 RM45/350GB (normal numbers). MNP port-in variants: ONE25 180GB, ONE35 300GB, ONE45 450GB at same prices. Unlimited domestic calls (FUP 2,000 min). After quota basic internet at 512kbps. Hotspot allowed. Starter pack RM8 with RM5 credit; MNP port-in also gets RM5 credit monthly for 6 months. Short passes ONEdaily RM3/3GB/24h, ONEweekly RM12/15GB/7 days, ONEyearly RM38/365 days.
  - **Postpaid:** 5G Postpaid18 RM18/mth 10GB fast internet + unlimited calls; postpaidPLUS38 RM38/mth 300GB + unlimited calls + 10GB redSOCIAL + 30GB redVIDEO; postpaidPLUS48 RM48/mth 500GB + same VAS; redplanPLUS38/48 RM38/48 with 6-month contract and free-5G-phone fast track; postpaidFAMILY RM128/mth 1,000GB total, up to 5 lines. Postpaid prices exclude Service Tax. After 4G LTE quota, throttled to 64kbps for unlimited usage.
- **Contract:** Prepaid no contract. Postpaid hot-selling page does not state contract length → JSON `contractMonths: null`. redplanPLUS explicitly 6 months (not normalized).
- **Gaps:** Exact postpaid contract terms for 5G Postpaid18/postpaidPLUS not captured.

### BeONE Mobile — active, verified (official cards read visually)

- **Official URL:** https://www.beonemobile.com.my/ (plans: `/plans`)
- **Parent/operator:** Not stated on official pages. SoyaCincau: launched 2021 as BeONE Prepaid under redONE; effective 30 Jan 2026 became an MVNO powered by Maxis. Lowyat/SoyaCincau report official launch 28 Sep 2026.
- **Network:** Maxis — official site: “premium brand powered by Maxis”; Lowyat: uses Maxis infrastructure for 4G/5G.
- **Plans verified from official plan-card images on /plans (Oct/Nov 2026 material):**
  - **Monthly 30-day passes:** M25 Advance RM25/150GB (maintain number/MNP only); M30 Advance RM30/150GB (new number); M38 Pro RM38/350GB (MNP) or RM38/300GB (new number); M48 Max RM48/550GB (MNP: 500GB domestic + 50GB data roaming in Indonesia, Thailand, Singapore) or RM48/450GB (new number: 400GB + 50GB roaming). All: speeds up to 1000Mbps, data sharing/hotspot capability, unlimited calls to all networks subject to FUP.
  - **Short/long passes:** Daily RM3/3GB/24h (new number); Weekly RM12/15GB/7 days (new number, unlimited calls); Yearly 38 RM38/365 days validity with no data; Yearly 58 RM58/5GB/365 days.
- **Contract:** No contract per Lowyat launch report; passes are prepaid → 0.
- **Discrepancies:** Lowyat launch article says the RM38 monthly plan gives 250GB; official M38 Pro cards show 350GB (MNP) / 300GB (new number). SoyaCincau lists new-number M48 as 450GB (400+50 roaming), matching the official card. Official cards were used. SoyaCincau's MNP M48 “500GB + 50GB” also matches official.
- **Gaps:** Legal operator/parent company not verified. New-number and yearly/short passes not normalized (3-plan cap).

### CMLink — active, verified

- **Official URL:** https://my.cmlink.com/en/ (plans: `/en/plans/`)
- **Parent/operator:** China Mobile International (CMI). Official FAQ: “CMLink Malaysia SIM is a prepaid mobile service by China Mobile International in Malaysia.”
- **Network:** Maxis 4G/5G. Maxis newsroom 18 Aug 2025: Maxis and CMI partner to launch CMLink MVNO in Malaysia, hosted on Maxis network.
- **Plans verified from rendered official plans page:**
  - **40GB** — RM25/mth: 40GB Malaysia local 4G/5G data, hotspot, unlimited Malaysia call mins, 10 local SMS. No China roaming data.
  - **200GB** — RM35/mth: 200GB local data, hotspot, unlimited local call mins, 10 local SMS, 5GB Mainland China roaming data.
  - **350GB (Best Selling)** — RM50/mth: 350GB local data, hotspot, unlimited local call mins, 10GB Mainland China roaming data, 60 mins local→Mainland China, 30 mins Mainland China roaming voice.
  - **Unlimited** — RM100/mth (not normalized): unlimited local data, hotspot, 20GB Mainland China roaming data, 400 mins local→Mainland China, 50 mins Mainland China roaming voice.
- **Contract:** Prepaid SIM-only, no contract; eSIM and number port-in available. Lowyat (2026) confirms prepaid packages without contracts from RM25/month.
- **Gaps:** Official plans page is JS-rendered; figures extracted from rendered HTML rather than a static table. SMS allowance for 350GB/Unlimited tiers not shown in rendered card, so not asserted.

### TONE WOW — active, verified

- **Official URL:** https://tonewow.com/ (plans: https://www.tonewow.com/Prepaid_Plans)
- **Parent/operator:** Not verified in this pass (public pages do not state the legal entity). Needs follow-up if required.
- **Network:** CelcomDigi — official home: “tone wow is Powered by Malaysia's Widest & Fastest Network, CelcomDigi”. 4G/5G.
- **Plans verified from official Prepaid Plans page:**
  - **OG10** RM10: 15GB total (all at 20Mbps), 10 days, auto-renew.
  - **OG20** RM20: 40GB total (20GB high-speed + 20GB at 20Mbps), 20 days, auto-renew.
  - **OG35 (Hot Seller)** RM35: 250GB total (125GB high-speed + 125GB at 20Mbps), 30 days, auto-renew.
  - **OG50 (Best Value)** RM50: 450GB total (225GB high-speed + 225GB at 20Mbps), 30 days, auto-renew.
  - **OG60** RM60: 650GB total (325GB + 325GB at 20Mbps), 30 days, auto-renew.
  - **OG100 (Super Deal)** RM100: 1,200GB total (600GB high-speed + 600GB at 20Mbps), 30 days, auto-renew.
  - All OG plans: unlimited calls FUP 3,000 min to all networks; hotspot shared with high-speed quota; 1GB free basic internet; no carry-forward.
  - Other: LINDUNG DATA PLAN RM38 (120GB; life insurance RM4,000 + PA Takaful RM50,000, 12 months); TBD90 RM90 (250GB/month, 750GB/90 days), TBD165 RM165 (1,500GB/180 days), TBD300 RM300 (3,000GB/360 days); XTRA short passes; Roam Pass TWR39/59/69/149 for 3/3/7/30 days.
- **Contract:** Prepaid auto-renewing; no contract → 0.
- **Gaps:** Parent/operator entity unverified. Only OG35/OG50/OG100 normalized.

### Halo Telco — active official page, but plan attribution caveat

- **Official URL:** https://halotelco.com/ (plan page: https://halotelco.com/plans/halo-epik)
- **Parent/operator:** Official About: community-focused prepaid mobile brand, founded 2018 in partnership with Tune Talk; benefits via Tune Talk and Zurich Takaful; 2 million+ Malaysians served, 700,000+ SIMs sold. Legal entity not verified.
- **Network:** CelcomDigi via Tune Talk partnership (supplied lead lists Halo Telco as a CelcomDigi MVNO; official About confirms Tune Talk partnership).
- **Plans on official Halo EPIK page (Monthly tab) — Tune Talk Epik+ branded cards:**
  - **Epik+Call 20** RM20/mth: 15GB; all-day 5G; uncapped up to 900Mbps; unlimited calls; hotspot shared with base quota.
  - **Epik+ 28** RM28/mth: 100GB; uncapped up to 900Mbps (no FUP); unlimited calls; hotspot shared; Nova worth RM30; PA insurance up to RM10,000; free 1-month Global E-Roaming promo.
  - **Epik+ 35** RM35/mth: 250GB; same core; Nova RM30, Games & Drama Access RM30, PA insurance up to RM100,000; free 1-month Global E-Roaming promo.
  - **Epik+ 50** RM50/mth: 500GB; uncapped up to 900Mbps; unlimited calls; hotspot shared; free Global E-Roaming (Beta) 13 countries; Nova RM30, Games & Drama RM30, PA insurance RM150,000, Foodpanda Pandapro, ShopeeVIP.
  - **Epik+ Family Safe** from RM80/mth: 700GB, 1 parent + 1 child line, shareable data, parental control, unlimited calls, 900Mbps uncapped, free Global E-Roaming (Beta).
  - **Epik+ Family** RM128/mth: 1,200GB, 5 mobile lines, shareable data, unlimited calls, 900Mbps uncapped.
- **Important caveat:** These are Tune Talk Epik+ plan cards displayed on Halo Telco's official page (some say “Available on the Tune Talk App”), not clearly separate Halo-branded tariffs. Halo is a Tune Talk community partner. Normalized plans carry `provider: Halo Telco` because the official Halo page publishes them, with the caveat in `notes`. If the catalog needs strictly Halo-branded tariffs, treat these as Tune Talk plans or mark needs-review.
- **Discrepancy:** Halo EPIK page descriptive copy says “up to 350GB” but the current plan cards list up to 500GB (Epik+ 50). Cards dated 28 Oct / 3 Nov 2026 were treated as current.
- **Contract:** Prepaid monthly passes; no contract stated → 0.

### HelloSIM — active, verified

- **Official URL:** https://www.hellosim.com.my/ (plans: home `/`, `/data`, `/sim-packs`)
- **Parent/operator:** Valyou Sdn Bhd (200701008529 / 766531-U), a subsidiary of Merchantrade Asia Sdn Bhd. Official About: ASP-licensed provider of MVNO services; prepaid mobile plans, high-speed data, local calls, IDD, digital self-care.
- **Network:** CelcomDigi — official About: “powered by the CelcomDigi network”.
- **Plans verified from official homepage ‘Our Plans’:**
  - **BEST 35** — RM35 / 30 days: 1,000GB total internet = 300GB high-speed 5G (uncapped) + 700GB basic internet at 512kbps; 50GB hotspot; FREE local calls.
  - **BEST 10** — RM10 / 10 days: 12GB data for all apps; FREE local calls (short pass, not normalized).
  - **BEST 5** — RM5 / 5 days: 8GB data for all apps; FREE local calls (short pass, not normalized).
  - SIM pack page: prepaid SIM pack RM0.00, 30 days validity; pay-per-use domestic calls 15 sen/30 sec; SMS 10 sen on-net / 20 sen off-net.
- **Contract:** Prepaid → 0.
- **Gaps:** Only one 30-day plan listed; /data page is JS-rendered and showed no additional monthly tariffs in this pass. Whether the 300GB high-speed quota is shared with the 50GB hotspot not stated.

### Mcalls — profile verified, consumer plans NEEDS-REVIEW

- **Official URL:** https://mcalls.asia/ (plans: https://mcalls.asia/getplans)
- **Parent/operator:** Pavo Communications Sdn Bhd (PAVOCOMMS) — official About: “A Product of PAVOCOMMS”; incorporated 2011; MVNO and digital services provider. Footer copyright © 2026 Pavo Communications Sdn. Bhd. (861312-T).
- **Network:** CelcomDigi per mvno-index (lists Mcalls (Pavo Communications) as Live, launched 2017-07-13, Lifestyle model). Official pages do not name the host network; FAQ mentions 4G+ highspeed data.
- **What the official site shows:** The Plans page (`/getplans`) is an image-based slider. Its plan graphic titled “Mcalls Affordable Prepaid Plan” lists:
  - **Basic Surf Plus** — RM8: 1GB non-stop high-speed internet, 30 days.
  - **Surf Plus** — RM20: 3GB non-stop high-speed internet, 30 days.
  - **Hits Comprehensive** — RM38: 10GB non-stop high-speed internet, 30 days.
  - Pay-per-use: local calls to all networks 15 sen/30 seconds; local SMS 15 sen/SMS; international IDD as low as 15 sen/30 seconds.
- **Why needs-review:** The site is live and copyright 2026, but visible notices date from 2017–2021 (2020 notice: plans upgraded to “new Mcalls Affordable plan from as low as RM16/month”), the plan graphic is undated, and no current dated tariff table or app plan list could be verified. The RM8/RM20/RM38 graphic may be legacy. mvno-index lists the brand as Live, but current consumer plan availability/pricing is unconfirmed.
- **Recommendation:** Include Mcalls as an active-looking MVNO profile only; show plan prices with a “needs review/unverified current” flag or omit from price comparisons until confirmed with Mcalls directly or via its app.

### speakOUT — profile legacy, consumer plans NEEDS-REVIEW

- **Official URL:** https://speakout.asia/ (plans: https://speakout.asia/speakout.php)
- **Parent/operator:** mvno-index labels it “speakOUT Wireless Malaysia (Pavo)”, implying Pavo Communications Sdn Bhd, but this was not confirmed on official speakOUT pages.
- **Network:** CelcomDigi per mvno-index; not stated on the official plan page.
- **What the official plan page lists (legacy):**
  - Mobile internet ValueSurf: ValueSurf10 RM10/500MB/14 days; ValueSurf20 RM20/1.0GB/30 days; ValueSurf28 RM28/1.5GB/30 days; ValueSurf38 RM38/2.5GB/30 days; ValueSurf48 RM48/3.5GB/30 days. Plans auto-renew; speed drops to basic internet after quota.
  - Boosters: Mark1 RM5/200MB/3 days; Mark2 RM10/500MB/7 days; Mark3 RM18/1.0GB/15 days.
  - Voice & SMS: VOX10 RM10/50 min + 100 SMS/14 days; VOX20 RM20/100 min + 200 SMS/30 days.
  - Pay-per-use: 8 sen/30 sec local voice; 8 sen/SMS; 25 sen/MMS; 10 sen/MB internet.
- **Why needs-review:** The official page cites SMS rate “Effective 01/12/2016”; promotion pages list 2016-era feature phones (some sold out); no 2025/2026 refresh or announcement was found. mvno-index still lists the brand as Live on CelcomDigi. Treat these as legacy published rates, not confirmed current 2026 tariffs. No normalized price should be shown without a needs-review flag.

### LIFE Telco — active, verified plans

- **Official URL:** https://lifeisshort.my/ (pricing on home page; FAQs at `/faqs`). `lifetelco.com.my` returned Cloudflare Error 525 during research.
- **Parent/operator:** Official footer “© 2026 – LIFE by Stallion Network Sdn. Bhd.”; footer also credits MBits Digital Sdn Bhd. FAQ refers to LifeTelco* Prepaid Mobile and LifeTelco app.
- **Network:** CelcomDigi/Digi. Supplied lead lists LIFE Telco as a CelcomDigi MVNO. Official FAQ: reload via LifeTelco app or “Digi's nationwide channels”; port-in allowed except from Digi or Digi Tone Wow prepaid. NetworkConfidence supplied-lead because official page implies rather than states host network.
- **Plans verified from official pricing section:**
  - **Life*30** — RM30: 100GB internet, 10GB hotspot, 30 days validity, unlimited voice, no SMS, RM50,000 personal accident coverage.
  - **Life*50** — RM50: 200GB internet, 20GB hotspot, 30 days, unlimited voice, no SMS, RM50,000 PA coverage.
  - **Life*70 (POPULAR)** — RM70: 300GB internet, 30GB hotspot, 30 days, unlimited voice, no SMS, RM50,000 PA coverage.
- **Other:** Postpaid plans and eSIM shown as “Coming Soon”. Value-added services: Life Cinema OTT, choose-your-own-number, Life Wallet, rewards. Foreign passport holders pay additional 6% SST. Data boosters available via app.
- **Contract:** Prepaid → 0.
- **Gaps:** lifetelco.com.my DNS/TLS error prevented checking that alternate domain; official pricing was fully available on lifeisshort.my. Host network is supplied-lead rather than explicitly stated on home page.

## Normalized plan inventory (25 plans)

| # | ID | Provider | Category | Plan | RM/mth | Data | Hotspot | Calls | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | redone-one25-prepaid | redONE | prepaid | The ONE Prepaid - ONE25 | 25 | 150GB (180GB MNP) | Allowed | Unlimited, FUP 2,000 min | 0 | verified-official |
| 2 | redone-5g-postpaid18 | redONE | postpaid | 5G Postpaid18 | 18 | 10GB fast + throttled | Not stated | Unlimited | null | verified-official |
| 3 | redone-postpaidplus38 | redONE | postpaid | postpaidPLUS38 | 38 | 300GB | Not stated | Unlimited | null | verified-official |
| 4 | beone-m25-advance-mnp | BeONE Mobile | prepaid | M25 Advance (MNP) | 25 | 150GB | Full data sharing | Unlimited FUP | 0 | verified-official |
| 5 | beone-m38-pro-mnp | BeONE Mobile | prepaid | M38 Pro (MNP) | 38 | 350GB | Full data sharing | Unlimited FUP | 0 | verified-official |
| 6 | beone-m48-max-mnp | BeONE Mobile | prepaid | M48 Max (MNP) | 48 | 550GB (500GB + 50GB ID/TH/SG roaming) | Full data sharing | Unlimited FUP | 0 | verified-official |
| 7 | cmlink-40gb-monthly | CMLink | prepaid | CMLink 40GB Monthly Plan | 25 | 40GB local | Included | Unlimited local + 10 SMS | 0 | verified-official |
| 8 | cmlink-200gb-monthly | CMLink | prepaid | CMLink 200GB Monthly Plan | 35 | 200GB local + 5GB China roaming | Included | Unlimited local + 10 SMS | 0 | verified-official |
| 9 | cmlink-350gb-monthly | CMLink | prepaid | CMLink 350GB Monthly Plan | 50 | 350GB local + 10GB China roaming | Included | Unlimited local + 60 min to China + 30 min China voice | 0 | verified-official |
| 10 | tone-wow-og35 | TONE WOW | prepaid | OG35 | 35 | 250GB total (125GB high-speed + 125GB 20Mbps) | Shared with high-speed | Unlimited, FUP 3,000 min | 0 | verified-official |
| 11 | tone-wow-og50 | TONE WOW | prepaid | OG50 | 50 | 450GB total (225GB high-speed + 225GB 20Mbps) | Shared with high-speed | Unlimited, FUP 3,000 min | 0 | verified-official |
| 12 | tone-wow-og100 | TONE WOW | prepaid | OG100 | 100 | 1,200GB total (600GB high-speed + 600GB 20Mbps) | Shared with high-speed | Unlimited, FUP 3,000 min | 0 | verified-official |
| 13 | halo-telco-epikplus-28 | Halo Telco | prepaid | Epik+ 28 | 28 | 100GB | Shared with base quota | Unlimited | 0 | verified-official (Tune Talk card) |
| 14 | halo-telco-epikplus-35 | Halo Telco | prepaid | Epik+ 35 | 35 | 250GB | Shared with base quota | Unlimited | 0 | verified-official (Tune Talk card) |
| 15 | halo-telco-epikplus-50 | Halo Telco | prepaid | Epik+ 50 | 50 | 500GB | Shared with base quota | Unlimited | 0 | verified-official (Tune Talk card) |
| 16 | hellosim-best-35 | HelloSIM | prepaid | BEST 35 | 35 | 1,000GB total (300GB high-speed + 700GB basic) | 50GB | FREE local calls | 0 | verified-official |
| 17 | mcalls-basic-surf-plus | Mcalls | prepaid | Basic Surf Plus | 8 | 1GB | Not stated | Pay-per-use 15 sen/30 sec | 0 | needs-review |
| 18 | mcalls-surf-plus | Mcalls | prepaid | Surf Plus | 20 | 3GB | Not stated | Pay-per-use 15 sen/30 sec | 0 | needs-review |
| 19 | mcalls-hits-comprehensive | Mcalls | prepaid | Hits Comprehensive | 38 | 10GB | Not stated | Pay-per-use 15 sen/30 sec | 0 | needs-review |
| 20 | speakout-valuesurf20 | speakOUT | prepaid | ValueSurf20 | 20 | 1.0GB | Not stated | Pay-per-use 8 sen/30 sec | 0 | needs-review |
| 21 | speakout-valuesurf38 | speakOUT | prepaid | ValueSurf38 | 38 | 2.5GB | Not stated | Pay-per-use 8 sen/30 sec | 0 | needs-review |
| 22 | speakout-valuesurf48 | speakOUT | prepaid | ValueSurf48 | 48 | 3.5GB | Not stated | Pay-per-use 8 sen/30 sec | 0 | needs-review |
| 23 | life-telco-life30 | LIFE Telco | prepaid | Life*30 | 30 | 100GB | 10GB | Unlimited voice, no SMS | 0 | verified-official |
| 24 | life-telco-life50 | LIFE Telco | prepaid | Life*50 | 50 | 200GB | 20GB | Unlimited voice, no SMS | 0 | verified-official |
| 25 | life-telco-life70 | LIFE Telco | prepaid | Life*70 | 70 | 300GB | 30GB | Unlimited voice, no SMS | 0 | verified-official |

Notes on normalized fields:
- `price` is the standard RM price per month/30-day cycle; `promoPrice` is null for all captured plans (no official promo prices captured).
- `dataGb` is total advertised data. For TONE WOW, HelloSIM and BeONE M48 MNP it includes throttled/roaming portions — see `dataSummary` and provider notes. No fibre/home5g plans were found for these brands, so no `downloadMbps`/`uploadMbps` fields are used.
- `contractMonths` is 0 for no-contract prepaid passes; null for redONE postpaid where contract length is not stated.
- `confidence: needs-review` is used for all Mcalls and speakOUT prices; do not present them as confirmed current tariffs.

## Key findings / caveats for catalog assembly

1. **Six of nine brands have reliable official plan evidence:** redONE, BeONE Mobile, CMLink, TONE WOW, HelloSIM and LIFE Telco (plus Halo Telco only with a Tune Talk attribution caveat).
2. **Halo Telco is effectively promoting Tune Talk Epik+ plans.** The official Halo EPIK monthly cards are Tune Talk Epik+ branded. If the catalog requires strictly Halo-branded tariffs, either label them as Tune Talk plans or move Halo to needs-review for pricing. Do not double-count them alongside Tune Talk in a plan comparison without a note.
3. **Mcalls and speakOUT are the two weak brands.** Both official sites are live but appear legacy/unmaintained for plan pricing. mvno-index lists both as Live on CelcomDigi. They are marked needs-review; no plan from them should be ranked against verified plans.
4. **Network split confirmed:** redONE, TONE WOW, HelloSIM on CelcomDigi; BeONE Mobile and CMLink on Maxis; Halo Telco via Tune Talk (CelcomDigi); LIFE Telco via Digi/CelcomDigi (supplied lead); Mcalls and speakOUT CelcomDigi per mvno-index only.
5. **Parent/operator gaps:** TONE WOW legal entity and BeONE Mobile's current legal operator were not verified on official pages; Halo Telco's legal entity not verified; speakOUT parent only from mvno-index.
6. **News vs official discrepancies for BeONE:** official cards supersede Lowyat's RM38/250GB claim. SoyaCincau's launch table otherwise aligns with official cards.
7. **No promo prices captured.** All prices are standard published rates. redONE postpaid prices exclude Service Tax; other brands' tax treatment not assessed.
8. **lifetelco.com.my returned Cloudflare 525**; LIFE pricing was verified from the live official site lifeisshort.my.

## Sources

| ID | Title | URL | Provider |
| --- | --- | --- | --- |
| s-export | Supplied Google Search export (25 Dec 2026) | local file in Downloads | supplied-lead |
| s-redone-about | redONE Mobile - About Us | https://www.redonemobile.com.my/en/about-us/ | redONE |
| s-redone-postpaid | redONE Mobile - Hot Selling Postpaid Plans | https://www.redonemobile.com.my/en/hot-selling-postpaid-plans/ | redONE |
| s-redone-prepaid | redONE Mobile - The ONE Prepaid | https://www.redonemobile.com.my/en/theoneprepaid/ | redONE |
| s-beone-plans | BeONE Mobile - Plans | https://www.beonemobile.com.my/plans | BeONE Mobile |
| s-beone-home | BeONE Mobile - Home | https://www.beonemobile.com.my/ | BeONE Mobile |
| s-beone-lowyat | Lowyat.NET - BeONE Mobile Officially Launches As Maxis-Powered MVNO | https://www.lowyat.net/2026/405624/beone-mobile-officially-launches/ | BeONE Mobile |
| s-beone-soya | SoyaCincau - BeONE Mobile officially launches as Maxis-powered MVNO | https://soyacincau.com/2026/09/28/beone-mobile-official-launch-mvno-prepaid-plans/ | BeONE Mobile |
| s-cmlink-plans | CMLink Malaysia - SIM Only Plans | https://my.cmlink.com/en/plans/ | CMLink |
| s-maxis-cmlink | Maxis Newsroom - Maxis and CMI partner to launch CMLink MVNO | https://www.maxis.com.my/en/about-maxis/newsroom/2025/august/maxis-and-china-mobile-international-partner-to-launch-cmlink-mvno-in-malaysia/ | CMLink |
| s-cmlink-lowyat | Lowyat.NET - China Mobile's CMLink Now Offers Prepaid Plans In Malaysia | https://www.lowyat.net/2026/388036/china-mobile-cmlink-prepaid-plans/ | CMLink |
| s-tonewow-home | tone wow - Home | https://tonewow.com/ | TONE WOW |
| s-tonewow-plans | tone wow - Prepaid Plans | https://www.tonewow.com/Prepaid_Plans | TONE WOW |
| s-halo-about | Halo Telco - About Us | https://halotelco.com/about-us | Halo Telco |
| s-halo-epik | Halo Telco - Halo EPIK plan page | https://halotelco.com/plans/halo-epik | Halo Telco |
| s-hellosim-home | HelloSIM - Home / Our Plans | https://www.hellosim.com.my/ | HelloSIM |
| s-hellosim-about | HelloSIM - About Us | https://www.hellosim.com.my/about | HelloSIM |
| s-hellosim-simpacks | HelloSIM - Plans: SIM Packs | https://www.hellosim.com.my/sim-packs | HelloSIM |
| s-mcalls-about | Mcalls - About Mcalls | https://mcalls.asia/about-mcalls | Mcalls |
| s-mcalls-plans | Mcalls - Plans page | https://mcalls.asia/getplans | Mcalls |
| s-mcalls-faq | Mcalls - FAQ | https://mcalls.asia/faq | Mcalls |
| s-pavocomms | Pavo Communications - Mcalls brand page | https://pavocomms.com/mcalls.php | Mcalls |
| s-speakout-plans | speakOUT - Prepaid plans and rates | https://speakout.asia/speakout.php | speakOUT |
| s-mvno-index | MVNO Index - MVNO market in Malaysia | https://mvno-index.com/mvno-markets/malaysia/ | secondary |
| s-life-home | LIFE Telco - official site | https://lifeisshort.my/ | LIFE Telco |
| s-life-faqs | LIFE Telco - FAQs | https://lifeisshort.my/faqs | LIFE Telco |
