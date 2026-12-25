# Mobile research notes — U Mobile, Unifi Mobile, Eastel and VIBE Mobile

- **Researched:** 25 December 2026 (Asia/Singapore)
- **Task:** task-2 / tree-683d2711bdbecfc1 — verify and enrich U Mobile, Unifi Mobile, Eastel and VIBE Mobile plans for the Sinyal Malaysian telco comparison site.
- **Supplied source export:** Supplied Google Search export (research/supplied-google-search-export.md) (Google Search AI summary, message times 17 Dec 2026).
- **Machine-readable dataset:** research/sinyal/mobile-umobile.json (40 normalized monthly plans, 31 sources, 4 provider profiles).
- **Confidence legend:** verified-official = confirmed on an official provider page/T&C/FAQ/press release; supplied-lead = only in the supplied export; needs-review = unresolved caveat recorded in notes.
- **Scope:** all monthly prepaid, postpaid and dedicated 5G home broadband plans in the supplied export, plus additional monthly plans discovered on the same official pages. Short-validity passes, annual passes and add-ons are listed separately below and are not in the normalized monthly plans array. Prices are RM per month and exclude applicable taxes unless stated.

## 1. Executive summary

- **40 monthly plans normalized:** U Mobile 14 (4 prepaid, 6 postpaid, 4 home 5G); Unifi Mobile 14 mobile plans (3 prepaid, 11 postpaid) plus 4 Unifi Air 5G home broadband plans; Eastel 4 prepaid; VIBE Mobile 4 prepaid. By category: 15 prepaid, 17 postpaid, 8 home 5G. No fibre plans were in scope.
- **All four brands ride U Mobile's 5G network, but in different roles.** U Mobile is the host MNO operating its own ULTRA5G network (completed migration off DNB on 1 July 2026). Unifi Mobile uses TM's core/native 4G plus U Mobile's 5G RAN through a 5G MOCN arrangement (TM fully vacated DNB capacity by 31 July 2026) and Maxis 2G/4G domestic roaming and 4G MOCN until 30 September 2029. Eastel and VIBE Mobile are MVNOs on U Mobile's 4G/5G network; VIBE officially launched with U Mobile on 11 May 2026.
- **U Mobile headline prices:** ULTRA Prepaid 28/38/50 = RM28/RM38/RM50 (50GB/250GB/500GB, unlimited local calls; 28 has 5GB hotspot, 38/50 share hotspot from base quota; 50 gets 2x 3-hour ULTRA5G Priority passes). ULTRA Postpaid 45/68/Global 98 = RM45/RM68/RM98 (500GB/1,000GB/1,000GB; 1x/2x/3x Priority passes; 15GB SG/ID/TH roaming on 68; 15GB roaming in 60+ destinations on Global 98). ULTRA Family 128 = RM128 (1,000GB shareable, principal + up to 3 lines included, 12x Priority passes, 15GB global roaming). ULTRA Prepaid Borneo 20 = RM20 (2,000GB 5G + 200GB 4G = 2,200GB total, East Malaysia).
- **U Mobile home 5G:** ULTRA Home 5G SIM-only and 5G-router bundle both show standard RM78, current promo RM68 (RM10 rebate); bundle carries a 24-month contract and a free Wi-Fi 6 / Game-Grade 5G router (RRP RM799, 2-year warranty). ULTRA Home 5G Pro = RM98, 2,000GB, 24-month contract, Wi-Fi 7 5G-A router, 8x8 MIMO, AI Game Turbo, up to 2Gbps, Peninsular Malaysia. ULTRA Home 5G Borneo = standard RM78, promo RM58, unlimited data with no FUP, East Malaysia only, contract-free SIM-only (optional router bundle on 24 months).
- **Unifi Mobile headline prices:** UNI5G WOW PADU 25/35/50 = RM25/RM35/RM50 (100GB / 1,000GB / 1,000GB; unlimited calls; 4G speeds 5Mbps / 5Mbps / 7Mbps; 5G Best Effort). UNI5G Postpaid 39/69/99 = RM39/RM69/RM99 (50GB + 250GB free upgrade / 500GB + 500GB free upgrade / Unlimited 5G/4G + 100GB free upgrade; no contract; unlimited calls; hotspot up to 50GB / 500GB / 100GB). Netflix variants RM79/RM100, Family 129/159/189 and Family Netflix 130/160/190. Unifi Air 5G: 120GB RM69 (24 months), Unlimited RM99 with device (24 months), Unlimited RM99 SIM-only (no contract), and an extra RM149 Unlimited family/home-office tier the supplied export missed.
- **Eastel:** EZ35/EZ50/EZ68/EZ98 = RM35/RM50/RM68/RM98 for 200GB/500GB/700GB/999GB, unlimited calls subject to a 1,000-minute fair usage policy, 10 SMS, data rollover, 30 days; EZ35 has 100GB hotspot while EZ50/68/98 have full hotspot; free SG/ID/TH roaming 3GB/5GB/10GB on EZ50/68/98.
- **VIBE Mobile:** Vibe17/Vibe27/Vibe37/Vibe47 = RM17/RM27/RM37/RM47 for 20GB/50GB/300GB/600GB with unlimited calls, data rollover up to 100GB and free roaming (1GB/month in 3 countries on 17/27; 3GB/month up to 22 countries on 37/47). Vibe37 currently totals 300GB (200GB mobile-only + 100GB mobile & hotspot); Vibe47 totals 600GB all mobile & hotspot with data sharing.

## 2. Method and limitations

- Official provider pages were prioritised. U Mobile's marketing plan pages are JavaScript-rendered and Firecrawl's scraper was blocked on u.com.my, so full official HTML was fetched directly and parsed locally. Plan figures for U Mobile were verified from its official Terms & Conditions, FAQs, press releases and plan-card JSON embedded in the official marketing/device pages. Firecrawl search was used to locate official T&C/FAQ URLs and to corroborate current prices.
- Unifi's official pages are static and contain full plan cards; all Unifi figures come directly from unifi.com.my. Eastel and VIBE pages are static WordPress/HTML and were read directly.
- Network facts for Unifi Mobile rely on Malaysian Wireless trade reports (2 Sep 2026 and 5 May 2026) because unifi.com.my does not publish the wholesale architecture on its plan pages.
- Promo convention in the JSON: price = standard price; promoPrice = promotional/current discounted price; promoNote explains. The supplied export sometimes quoted the promo price as the price; this is normalized and flagged.

## 3. Provider profiles

### U Mobile

- **Legal name / type:** U Mobile Sdn Bhd — Host mobile network operator (MNO)
- **Website:** https://www.u.com.my
- **Network:** Own ULTRA5G 4G/5G network (5G Standalone capable); completed transition off DNB to its own nationwide network on 1 July 2026.
- **Availability:** prepaid yes; postpaid yes; dedicated 5G home broadband yes.
- **Confidence:** verified-official
- **Notes:** Host telco of the ULTRA5G network used by Unifi Mobile, Eastel and VIBE Mobile. Standard mobile prepaid/postpaid T&Cs prohibit use in routers, MiFi and USB dongles; dedicated ULTRA Home 5G plans exist for router use. 5G SA: official self-help page says 5G SA is available on iPhone 15 or newer with an eSIM or SUCI SIM; ULTRA5G Priority passes require a compatible 5G SIM and 5G SA device. Plan-level SA eligibility exclusions (e.g. Hero P99) in the supplied export were not verified. Marketing plan pages are JS-rendered; figures were verified from official T&Cs, FAQs, press releases and embedded plan-card data.

### Unifi Mobile

- **Legal name / type:** TM Technology Services Sdn Bhd (Telekom Malaysia group) — Mobile operator / wholesale access
- **Website:** https://unifi.com.my/mobile
- **Network:** TM core and native 4G; 5G radio access via U Mobile 5G MOCN (TM completed migration of Unifi Mobile 5G MOCN sites to U Mobile; fully vacated DNB capacity by 31 Jul 2026); Maxis 2G/4G domestic roaming and 4G MOCN until 30 Sep 2029.
- **Availability:** prepaid yes; postpaid yes; dedicated 5G home broadband yes.
- **Confidence:** verified-official
- **Notes:** Plan prices/quotas verified on official unifi.com.my pages. Network architecture verified via Malaysian Wireless trade reports (secondary, consistent with TM/U Mobile announcements). Supplied export's claim that Unifi Mobile is 'mostly 5G NSA / limited SA' was NOT confirmed by any official source and is flagged needs-review. Unifi Air 5G wireless broadband is data-only.

### Eastel

- **Legal name / type:** Anchor Communications Sdn Bhd — MVNO (thick MVNO)
- **Website:** https://eastel.com.my
- **Network:** MVNO riding on U Mobile's 4G/5G network infrastructure (U Mobile 5G & 4G wholesale access agreement).
- **Availability:** prepaid yes; postpaid no; dedicated 5G home broadband no.
- **Confidence:** verified-official
- **Notes:** Official mobile-plan page publishes only monthly prepaid-style plans (EZ35/50/68/98), a 15-day EZ15 pass, boosters and one-time plans. No postpaid plan or dedicated home broadband router bundle is published. The official FAQ says the company provides 'prepaid, postpaid, family plans, IoT...' as a capability statement, so the supplied claim that Eastel is 'prepaid-only' is accurate for published plans but the corporate blurb mentions postpaid. Supplied claims that Eastel 'explicitly permits router usage' and that its SIMs are '5G NSA only' were NOT found on official pages — needs-review.

### VIBE Mobile

- **Legal name / type:** Elite Links (M) Sdn Bhd — MVNO
- **Website:** https://www.vibemobile.com.my
- **Network:** MVNO backed by U Mobile's 4G and 5G (ULTRA5G) network; partnership officially announced 11 May 2026.
- **Availability:** prepaid yes; postpaid no; dedicated 5G home broadband no.
- **Confidence:** verified-official
- **Notes:** Official site navigation lists 'Postpaid Plan (Coming soon)' — prepaid only at research date; no dedicated home broadband router bundle. Supplied export's claim that VIBE SIMs are 5G NSA only (based on forum reports) was not confirmed officially — needs-review.

## 4. U Mobile plans (14)

| Plan | Category | Price (RM/mth) | Data | Hotspot | Calls | Roaming | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ULTRA Prepaid 28 | prepaid | RM28 | 50GB high-speed data with unlimited speed (no speed cap); 30-day validity, auto-renews when credit balance is at least RM28. | 5GB high-speed hotspot (extra allocation); hotspot is disabled once the 5GB is fully used. | Unlimited local calls to all networks (domestic standard calls; normal personal use only). | No bundled roaming data (domestic plan). | No contract | verified-official |
| ULTRA Prepaid 38 | prepaid | RM38 | 250GB high-speed data with unlimited speed (no speed cap); 30-day validity, auto-renews when credit balance is at least RM38. | Shared from base quota (mobile hotspot usage is subject to the plan's available internet). | Unlimited local calls to all networks. | No bundled roaming data (domestic plan). | No contract | verified-official |
| ULTRA Prepaid 50 | prepaid | RM50 | 500GB high-speed data with unlimited speed (no speed cap); 30-day validity, auto-renews when credit balance is at least RM50. | Shared from base quota. | Unlimited local calls to all networks. | No bundled roaming data (domestic plan). | No contract | verified-official |
| ULTRA Prepaid Borneo 20 | prepaid | RM20 | 2,000GB (5G) + 200GB (4G) high-speed data in Sabah, Sarawak & Labuan (data clause splits 4G as 190GB in Sabah/Sarawak/Labuan + 10GB nationwide 4G/5G FUP); unlimited speed; 30-day validity. | Unlimited hotspot, drawn from the high-speed data quota; for non-mobile hotspot use, smartphones only (no MiFi/USB dongle). | Unlimited local calls (Malaysian domestic calls). | No bundled roaming data; regional plan for Sabah, Sarawak & Labuan. | No contract | verified-official |
| ULTRA Postpaid 45 | postpaid | RM45 | 500GB high-speed data; upon reaching quota speed reduced to 512kbps (no quota limit at reduced speed). P2P not available. | T&C summary table lists 'Unlimited' hotspot, BUT clause 3(e) states hotspot usage is drawn from the main data bucket — effectively capped by the plan's main data quota. | Unlimited local calls (domestic mobile/fixed on-net and off-net; excludes video calls, IDD, special/premium numbers). | No bundled roaming data (N/A). | Not stated | verified-official |
| ULTRA Postpaid 68 | postpaid | RM68 | 1,000GB high-speed data; upon reaching quota speed reduced to 512kbps (no quota limit at reduced speed). P2P not available. | T&C summary table lists 'Unlimited' hotspot, BUT clause 3(e) states hotspot usage is drawn from the main data bucket — effectively capped by the plan's main data quota. | Unlimited local calls (domestic mobile/fixed on-net and off-net; excludes video calls, IDD, special/premium numbers). | 15GB free data roaming in Singapore, Indonesia and Thailand (hotspot allowed; network allowed 2/3/4/5G per T&C). | Not stated | verified-official |
| ULTRA Global 98 | postpaid | RM98 | 1,000GB high-speed data; upon reaching quota speed reduced to 512kbps (no quota limit at reduced speed). P2P not available. | T&C summary table lists 'Unlimited' hotspot, BUT clause 3(e) states hotspot usage is drawn from the main data bucket — effectively capped by the plan's main data quota. | Unlimited local calls (domestic mobile/fixed on-net and off-net; excludes video calls, IDD, special/premium numbers). | 15GB free global roaming in over 60 destinations (hotspot allowed; network allowed 2/3/4/5G per T&C). | Not stated | verified-official |
| ULTRA Family 128 | postpaid | RM128 | 1,000GB shareable across the principal and up to 3 ULTRA Family Share lines included in the RM128 bundle (up to 4 lines total); up to 3 more lines at RM38/line. After 1,000GB speed reduced to 512kbps. | Sharing from data — hotspot usage of the principal and share lines is drawn from the principal's main data bucket. | Unlimited local calls for the principal and ULTRA Family Share lines. | 15GB free roaming data in over 60 destinations plus unlimited incoming roaming calls; shareable with Family Share lines (drawn from principal's 15GB bucket). | Not stated | verified-official |
| ULTRA Postpaid Borneo 38 | postpaid | RM38 | Unlimited 4G/5G data when used in Sabah, Sarawak & Labuan; when in Peninsular Malaysia a 10GB monthly data allocation applies (refreshed monthly). | Unlimited (T&C Table A); hotspot usage allowed. | Unlimited local calls. | 5GB free data roaming in Singapore, Indonesia and Thailand. | Not stated | verified-official |
| ULTRA Postpaid Borneo 68 | postpaid | RM68 | Unlimited 4G/5G data when used in Sabah, Sarawak & Labuan; when in Peninsular Malaysia a 10GB monthly data allocation applies (refreshed monthly). | Unlimited (T&C Table A); hotspot usage allowed. | Unlimited local calls. | 15GB free data roaming in Singapore, Indonesia and Thailand. | Not stated | verified-official |
| ULTRA Home 5G (SIM Only) | home5g | RM78 (promo RM68) | 1,000GB high-speed 4G/5G data per month; upon reaching FUP limit speed reduced to 512kbps with no quota limit at reduced speed. Unused data does not roll over. | Whole-home Wi-Fi via customer's own compatible 5G router/modem (SIM-only, bring your own router). | Data-only service; voice calls and SMS not available. | Domestic only; not available while roaming overseas. | No contract | verified-official |
| ULTRA Home 5G (5G Router Bundle) | home5g | RM78 (promo RM68) | 1,000GB high-speed 4G/5G data per month; upon reaching FUP limit speed reduced to 512kbps with no quota limit at reduced speed. Unused data does not roll over. | Whole-home Wi-Fi via included Wi-Fi 6 / Game-Grade 5G router. | Data-only service; voice calls and SMS not available. | Domestic only; not available while roaming overseas. | 24 months | verified-official |
| ULTRA Home 5G Pro | home5g | RM98 | 2,000GB high-speed data per billing cycle; once fully used speed reduced to 512Kbps until next billing cycle. Add-on 1,000GB available. | Whole-home Wi-Fi via included Wi-Fi 7 5G-A router; T&C states bundle is applicable for hotspot and non-hotspot usage. | Data-only; non-data use (voice, SMS/MMS, video calls) not available. | Domestic only; not available while roaming overseas. | 24 months | verified-official |
| ULTRA Home 5G Borneo (U Home 5G Borneo) | home5g | RM78 (promo RM58) | Unlimited 4G/5G data with no Fair Usage Policy (per U Mobile launch press release). | Whole-home Wi-Fi via SIM in customer's own compatible router (SIM-only, plug-and-play). | Data-only broadband; no voice/SMS bundle stated. | Domestic only; available exclusively for customers in East Malaysia (Sabah, Sarawak & Labuan). | No contract | verified-official |

### U Mobile notes and flags

- **ULTRA Prepaid 28/38/50** — verified from the official ULTRA Prepaid Data Plans T&C (Version 12 May 2026). These are data plans for subscribers on the ULTRA Prepaid Rate Plan: 30-day validity, auto-renewal with sufficient credit, unlimited local calls to all networks, P2P up to 64kbps. ULTRA Prepaid 28's hotspot is a separate extra 5GB high-speed allocation and hotspot is disabled once used up; 38 and 50 share hotspot from the base quota. ULTRA Prepaid 50 includes ULTRA5G Priority 3 hours x 2. Supplied export matches.
- **ULTRA Prepaid Borneo 20** — added from official T&C (supplied export mentions it only in a note). T&C table: RM20, 2,000GB (5G) + 200GB (4G), unlimited speed, unlimited local calls, unlimited hotspot, 30-day validity. The Data clause splits this as Sabah/Sarawak/Labuan high-speed quota 2,000GB (5G) + 190GB (4G) plus a 10GB nationwide 4G/5G FUP; after quota speed drops to 512kbps. Smartphones only for non-mobile hotspot (no MiFi/USB dongle). Supplied 'RM20/month with 2,200GB data for Sabah/Sarawak' is correct as a total; Labuan is also covered.
- **ULTRA Postpaid 45/68/Global 98** — verified from official T&C Table A and clause 3: RM45/RM68/RM98; 500GB/1,000GB/1,000GB; unlimited local calls; after quota 512kbps; P2P not available; not for routers, MiFi or USB dongles. Priority passes 1x/2x/3x. Roaming: none on 45; 15GB SG/ID/TH on 68; 15GB in over 60 destinations on Global 98.
- **FLAG — postpaid hotspot wording.** The official T&C summary table lists Hotspot as 'Unlimited' for ULTRA Postpaid 45/68/Global 98, while clause 3(e) says hotspot usage is drawn from the main data bucket. The supplied export says 'Shared from quota'. Both are partly right: the table markets unlimited hotspot but it is effectively bounded by the 500GB/1,000GB main quota. The JSON hotspotSummary records both statements. Same pattern for ULTRA Family 128, whose table says 'Sharing from Data' and clause 3(e) confirms drawn from the main data bucket.
- **ULTRA Family 128** — RM128, 1,000GB shareable, up to 3 ULTRA Family Share lines included (4 lines total), up to 3 more lines at RM38/line; 12x Priority passes (3 per activated line); 15GB free roaming in 60+ destinations plus unlimited incoming roaming calls; hotspot from principal's data bucket. Supplied export's '4 lines total, 15GB global roaming, 12x Priority Passes' confirmed; T&C adds the unlimited incoming roaming calls and extra-line price. Minimum contract not stated for the stand-alone plan (contractMonths null).
- **ULTRA Postpaid Borneo 38/68** — added from official T&C. RM38/RM68; unlimited data only in Sabah, Sarawak and Labuan; 10GB/month when used in Peninsular Malaysia; unlimited local calls; hotspot unlimited per table; roaming 5GB (38) / 15GB (68) SG/ID/TH; 1x/2x Priority passes. Supplied export only names these plans in a note without prices; T&C fills the gap.
- **PROMO LEAD — ULTRA Postpaid Borneo 68 port-in RM58.** An official BM 'Switch to U' page search snippet advertises RM58/month (RM10 off for 12 months) on port-in. It was not captured as promoPrice because the page was not fully re-fetched before wrap-up; needs-review at signup.
- **ULTRA Home 5G (SIM Only)** — T&C confirms data-only service with 1,000GB base data and FUP throttle to 512kbps, no rollover. The official wireless page's embedded plan card 'u-home-5g-sim-only' shows RM78 struck through and current RM68/month; the page FAQ says RM10 rebate off normal RM78 during the promo period. The 2023 launch press release describes normal RM78 and promotional RM68/month for life for promo sign-ups, contract-free SIM-only. JSON: price 78, promoPrice 68, contractMonths 0.
- **ULTRA Home 5G (5G Router Bundle)** — official WiFi 6 router device page's embedded card: planName 'U Home 5G + 5G Router - 24 months contract', current RM68, original RM78 struck, free Game-Grade 5G Router with 2-year warranty (RRP RM799), upfront RM68. March 2024 CPE bundle press release: free WiFi-6 5G CPE on 24-month bundle at RM68/month. JSON: price 78, promoPrice 68, contractMonths 24. The supplied export's 'Free Wi-Fi 6 5G Router (RRP RM799), 24 months' is confirmed.
- **ULTRA Home 5G Pro** — official FAQ: RM98/month excluding taxes, 24-month contract, cannot subscribe without the designated router package, 2,000GB high-speed data, 512Kbps after quota, 1,000GB add-on available, H168 router supports up to 192 devices, Game Turbo included. Launch PR (28 Aug 2026): up to 2Gbps, 8x8 MIMO 5G-A, AI Game Turbo, Wi-Fi 7 5G-A router, Peninsular Malaysia only (East Malaysia availability to be announced). T&C: early termination fees apply; usable in East Malaysia with 2,000GB base but 8x8 MIMO and Game Turbo not applicable there. Matches supplied export.
- **ULTRA Home 5G Borneo** — official 'Promo Discount Launch Campaign' T&C: campaign commenced 10 October 2025 and continues until further notice; standard RM78/month, discounted RM58/month from service activation. Launch PR (10 Oct 2025): RM58 promotional fee, SIM-only contract-free, unlimited data with no Fair Usage Policy, East Malaysia (Sabah, Sarawak, Labuan) only; optional free game-grade router with 24-month contract; optional sooka Premium bundle RM88/month; Samsung Smart TV bundle from RM64/month via U PayLater. JSON: price 78, promoPrice 58, contractMonths 0 (SIM-only). Supplied export's RM58 is correct as a promo price; standard is RM78.
- **URL correction.** The supplied export links U Mobile's 5G broadband plans to /en/personal/broadband/fibre. That is the U Home Fibre page; the ULTRA Home 5G wireless broadband plans live at https://www.u.com.my/en/personal/broadband/wireless (page title 'ULTRA Home 5G Pro | Unlimited Wireless 5G Broadband').
- **5G SA notes.** Official U Mobile 5G SA self-help page: 5G SA runs on a dedicated 5G core and supports VoNR; available on iPhone 15 or newer with an eSIM or SUCI SIM; instructions to enable 5G Standalone and Voice over 5G Standalone. The supplied export's extra specifics — iOS 26.4 or later, eSIM activated after March 2025, and SA eligibility excluding Hero P99 — were not found on the official page and are needs-review. ULTRA5G Priority T&C requires a compatible 5G SIM and 5G SA supported device.

## 5. Unifi Mobile and Unifi Air 5G plans (18)

| Plan | Category | Price (RM/mth) | Data | Hotspot | Calls | Roaming | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UNI5G WOW PADU 25 | prepaid | RM25 | 100GB per 30 days: 70GB 5G + 30GB 5G/4G. 5G: Best Effort; 4G: 5Mbps. 30-day validity. | Hotspot enabled, shared from the plan quota. | Unlimited calls. | No bundled roaming data. | No contract | verified-official |
| UNI5G WOW PADU 35 | prepaid | RM35 | 1,000GB per 30 days: 800GB 5G + 200GB 4G/5G. 5G: Best Effort; 4G: 5Mbps. 30-day validity. | 10GB hotspot (5G/4G) + free 50GB 5G hotspot (online exclusive offer, T&Cs apply). | Unlimited calls. | No bundled roaming data. | No contract | verified-official |
| UNI5G WOW PADU 50 | prepaid | RM50 | 1,000GB per 30 days: 10GB 4G/5G + 990GB 5G; plus 100GB for Mobile Legends & PUBG. 5G: Best Effort; 4G: 7Mbps. 30-day validity. | Hotspot enabled, shared from plan quota; plus free 50GB 5G hotspot (online exclusive offer, T&Cs apply). | Unlimited calls. | No bundled roaming data. | No contract | verified-official |
| UNI5G Postpaid 39 | postpaid | RM39 | 50GB (5G/4G) base data + free upgrade 250GB (4G+5G) data = 300GB effective. No contract. | Hotspot available up to 50GB. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid 69 | postpaid | RM69 | 500GB (5G/4G) base data + free upgrade 500GB (5G/4G) data = 1,000GB effective. No contract. | Hotspot available up to 500GB. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid Netflix 79 | postpaid | RM79 | 500GB (5G/4G) base data + free upgrade 500GB (5G/4G) data = 1,000GB effective; includes Netflix bundle. No contract. | Hotspot available up to 500GB. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid 99 | postpaid | RM99 | Unlimited 5G/4G data (limited-time offer; T&C/FUP apply) + free upgrade 100GB (4G+5G) data. No contract. | Hotspot available up to 100GB. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid Netflix 100 | postpaid | RM100 | Unlimited 5G/4G data (limited-time offer; T&C/FUP apply) + free upgrade 100GB (4G+5G) data; includes Netflix bundle. No contract. | Hotspot available up to 100GB. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid Family 129 | postpaid | RM129 | Unlimited 5G/4G data (limited-time offer; T&C/FUP apply) + free upgrade 150GB (4G+5G) data. Bundle includes 1 principal + 1 family line (1+1 SIMs). No contract. | Hotspot available with 150GB limit for the Principal and 30GB for each supplementary line. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid Family Netflix 130 | postpaid | RM130 | Unlimited 5G/4G data (limited-time offer; T&C/FUP apply) + free upgrade 150GB (4G+5G) data; includes Netflix bundle. Bundle includes 1 principal + 1 family line (1+1 SIMs). No contract. | Hotspot available with 150GB limit for the Principal and 30GB for each supplementary line. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid Family 159 | postpaid | RM159 | Unlimited 5G/4G data (limited-time offer; T&C/FUP apply) + free upgrade 200GB (4G+5G) data. Bundle includes 1 principal + 2 family lines (1+2 SIMs). No contract. | Hotspot available with 200GB limit for the Principal and 30GB for each supplementary line. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid Family Netflix 160 | postpaid | RM160 | Unlimited 5G/4G data (limited-time offer; T&C/FUP apply) + free upgrade 200GB (4G+5G) data; includes Netflix bundle. Bundle includes 1 principal + 2 family lines (1+2 SIMs). No contract. | Hotspot available with 200GB limit for the Principal and 30GB for each supplementary line. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid Family 189 | postpaid | RM189 | Unlimited 5G/4G data (limited-time offer; T&C/FUP apply) + free upgrade 250GB (4G+5G) data. Bundle includes 1 principal + 3 family lines (1+3 SIMs). No contract. | Hotspot available with 250GB limit for the Principal and 30GB for each supplementary line. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| UNI5G Postpaid Family Netflix 190 | postpaid | RM190 | Unlimited 5G/4G data (limited-time offer; T&C/FUP apply) + free upgrade 250GB (4G+5G) data; includes Netflix bundle. Bundle includes 1 principal + 3 family lines (1+3 SIMs). No contract. | Hotspot available with 250GB limit for the Principal and 30GB for each supplementary line. | Unlimited calls; SMS RM0.15 per SMS. | No bundled roaming data on plan card. | No contract | verified-official |
| Unifi Air 120GB 5G (SIM + Device) | home5g | RM69 | 120GB 5G high-speed data per month. | Whole-home Wi-Fi via included ZTE MC8810 Wi-Fi 6 5G router or ZTE U30 5G MiFi (choose one). | Data-only; voice calls and SMS not supported. | Not applicable (home wireless broadband). | 24 months | verified-official |
| Unifi Air Unlimited 5G (SIM + Device) | home5g | RM99 | Unlimited 5G data (Fair Usage Policy applies). | Whole-home Wi-Fi via included ZTE MC8810 Wi-Fi 6 5G router or ZTE U30 5G MiFi (choose one). | Data-only; voice calls and SMS not supported. | Not applicable (home wireless broadband). | 24 months | verified-official |
| Unifi Air Unlimited 5G (SIM Only) | home5g | RM99 | Unlimited 5G data (Fair Usage Policy applies). | Use your own compatible 5G router/modem (SIM-only). | Data-only; voice calls and SMS not supported. | Not applicable (home wireless broadband). | No contract | verified-official |
| Unifi Air Unlimited 5G (RM149 Family & Home Office) | home5g | RM149 | Unlimited 5G data (plan card lists Unlimited (5G)). | Whole-home Wi-Fi via included ZTE MC8810 Wi-Fi 6 5G router. | Data-only; voice calls and SMS not supported. | Not applicable (home wireless broadband). | 24 months | verified-official |

### Unifi notes and flags

- **UNI5G WOW PADU 25/35/50 (prepaid, 30 days, unlimited calls).** Official page: PADU 25 RM25, 100GB (70GB 5G + 30GB 5G/4G), 5G Best Effort, 4G 5Mbps, hotspot enabled shared quota, free Tealive vouchers worth RM120. PADU 35 RM35, 1,000GB (800GB 5G + 200GB 4G/5G), 5G Best Effort, 4G 5Mbps, 10GB hotspot (5G/4G), free 50GB 5G hotspot online exclusive. PADU 50 RM50, 1,000GB (10GB 4G/5G + 990GB 5G), 100GB for Mobile Legends & PUBG, 5G Best Effort, 4G 7Mbps, hotspot shared quota, free 50GB 5G hotspot online exclusive. Unused data can be rolled over (#DataTakMati).
- **FLAG — PADU 25 4G speed.** Supplied export says PADU 25 is '4G capped at 7Mbps; 5G uncapped'. Official page states 4G: 5Mbps for PADU 25 (and PADU 35); 7Mbps applies to PADU 50. Official 5G wording for all three PADU plans is '5G: Best Effort', not 'uncapped'. Data splits and unlimited calls in the supplied export are correct.
- **FLAG — PADU 50 hotspot promo.** Supplied export mentions the free 50GB 5G hotspot only for PADU 35; official page shows the same online-exclusive free 50GB 5G hotspot on PADU 50 too. PADU 35's hotspot is a separate 10GB plus the 50GB promo, whereas PADU 25/50 share hotspot from quota.
- **UNI5G Postpaid 39/69/99.** Official page: 39 = RM39, 50GB base + free upgrade 250GB (4G+5G), hotspot up to 50GB, no contract, unlimited calls, RM0.15/SMS; limited-time free RM30 Touch 'n Go voucher for online signup (code UNIFI30), free 500GB 5G/4G data with a 6-month contract via MyUnifi App, RM1 200GB add-on, add-on 10GB RM10 / 50GB RM45. 69 = RM69, 500GB base + free upgrade 500GB, hotspot up to 500GB, no contract, online exclusive. 99 = RM99, Unlimited 5G/4G + free upgrade 100GB (4G+5G), hotspot up to 100GB, no contract. All list free data to stream 70+ channels on Unifi TV App 2.0.
- **FLAG — 'Unifi TV App streaming'.** The supplied export lists 'Unifi TV App streaming' as a perk of Postpaid 39. Official wording is 'Free data to stream 70+ channels on Unifi TV App 2.0' — i.e. free data for the app, not a stated free content subscription.
- **FLAG — free upgrades and hotspot.** The JSON dataGb is the base quota (50GB for Postpaid 39, 500GB for Postpaid 69) and dataSummary states the effective total after the free upgrade (300GB and 1,000GB). Hotspot remains 'up to 50GB' for 39 and 'up to 500GB' for 69 on the official cards.
- **Netflix and Family variants.** Official page lists side-by-side Netflix-bundled variants: UNI5G Postpaid Netflix 79 (RM79, 500GB + 500GB upgrade), Netflix 100 (RM100, Unlimited 5G/4G + 100GB upgrade), Family Netflix 130, 160, 190. Official FAQ describes the Netflix bundle as unlimited data plus a Netflix Basic subscription; the 79 card still shows 500GB + 500GB upgrade, so the JSON follows the card for that plan. Family plans: 129 = RM129, 1+1 SIMs, unlimited 5G/4G + 150GB upgrade, hotspot 150GB principal / 30GB per supplementary; 159 = RM159, 1+2 SIMs, 200GB upgrade, hotspot 200GB principal / 30GB per supplementary; 189 = RM189, 1+3 SIMs, 250GB upgrade, hotspot 250GB principal / 30GB per supplementary. Max 5 family lines; extra family line RM39/mth with 30GB/SIM. All no contract, unlimited calls.
- **Unifi Air 5G.** Official page has two tabs. SIM + Device (24-month contract): 120GB 5G at RM69/mth (up to 3 users); Unlimited 5G at RM99/mth (up to 5 users, FUP applies); Unlimited 5G at RM149/mth (families and home offices up to 10 users; plan card says supports up to 30 devices; includes ZTE MC8810 Wi-Fi 6 5G router; one buy button showed 'Stock coming soon'). SIM only (no contract): Unlimited 5G at RM99/mth, FUP applies. The RM69 and both RM99 variants include a free ZTE MC8810 Wi-Fi 6 5G router or ZTE U30 5G MiFi (choose one). Unifi Air 5G is data-only — no voice calls or SMS; device is locked to Unifi Air SIM; up to 3 lines per NRIC/passport; 30GB 5G add-on RM30 for 30 days.
- **FLAG — Unifi Air contract.** The supplied export says Unifi Air Unlimited 5G RM99 is available SIM-only with no contract or with free router/MiFi on 24 months. Both variants exist officially. Caveat: the page's generic FAQ says Unifi Air 5G comes with a 24-month contract commitment, which conflicts with the explicit 'SIM only — No contract' card. JSON records 0 months for SIM-only and 24 for device bundles; verify at signup.
- **ADDED — Unifi Air Unlimited 5G RM149.** Not in the supplied export; added from the official page as a separate monthly home 5G plan.
- **Network notes.** TM completed migration of Unifi Mobile 5G MOCN sites to U Mobile; TM fully vacated DNB capacity by 31 July 2026 and had no traffic with DNB after that date; the 5G MOCN contract with U Mobile is for three years (Malaysian Wireless, 2 Sep 2026). TM awarded Maxis 2G/4G domestic roaming and 4G MOCN until 30 September 2029 (Malaysian Wireless, 5 May 2026). The supplied export's 'mostly 5G NSA / limited SA' claim for Unifi Mobile was not confirmed by any official source and is needs-review.

## 6. Eastel plans (4 monthly)

| Plan | Category | Price (RM/mth) | Data | Hotspot | Calls | Roaming | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EZ35 | prepaid | RM35 | 200GB high-speed internet; unused high-speed data can be carried forward (rollover). 30-day validity. | 100GB hotspot. | Unlimited calls (Fair Usage Policy @ 1,000 mins). | No bundled roaming data. | No contract | verified-official |
| EZ50 | prepaid | RM50 | 500GB high-speed internet; unused high-speed data can be carried forward (rollover). 30-day validity. | Full hotspot (drawn from the plan's 500GB quota). | Unlimited calls (Fair Usage Policy @ 1,000 mins). | 3GB free data roaming in Indonesia, Singapore and Thailand. | No contract | verified-official |
| EZ68 | prepaid | RM68 | 700GB high-speed internet; unused high-speed data can be carried forward (rollover). 30-day validity. | Full hotspot (drawn from the plan's 700GB quota). | Unlimited calls (Fair Usage Policy @ 1,000 mins). | 5GB free data roaming in Indonesia, Singapore and Thailand. | No contract | verified-official |
| EZ98 | prepaid | RM98 | 999GB high-speed internet; unused high-speed data can be carried forward (rollover). 30-day validity. | Full hotspot (drawn from the plan's 999GB quota). | Unlimited calls (Fair Usage Policy @ 1,000 mins). | 10GB free data roaming in Indonesia, Singapore and Thailand. | No contract | verified-official |

### Eastel notes and flags

- Official mobile-plan page lists EZ35/EZ50/EZ68/EZ98 as 30-day plans with the footnotes 'High Speed Internet can be carried forward', 'Fair Usage Policy @ 1000 Mins' and 'Only can subscribe to one (1) monthly plan at one time'. All four include unlimited calls subject to the 1,000-minute FUP and 10 SMS. EZ35: 200GB, 100GB hotspot, no roaming data. EZ50: 500GB, full hotspot, 3GB SG/ID/TH roaming. EZ68: 700GB, full hotspot, 5GB SG/ID/TH roaming. EZ98: 999GB, full hotspot, 10GB SG/ID/TH roaming. Supplied export matches all four.
- **FLAG — 'Unlimited calls (1,000-min FUP)':** this is internally contradictory but both words are official: the plan card says 'Unlimited calls' and the footnote says 'Fair Usage Policy @ 1000 Mins'. The JSON callsSummary keeps both.
- **FLAG — prepaid-only / no postpaid.** Official mobile-plan page publishes only these monthly prepaid-style plans plus passes and boosters; there is no postpaid plan or dedicated home broadband router bundle. However, Eastel's official FAQ says 'As a thick MVNO, Eastel provides prepaid, postpaid, family plans, IoT and co-branding solutions...' — a capability statement with no published postpaid plan. Treat as 'no postpaid plan currently published', not a definitive 'no postpaid offering'.
- **FLAG — router use unverified.** The supplied export says Eastel explicitly permits standard mobile SIMs in a router and that EZ35/EZ50 allow router usage. No such statement was found on eastel.com.my's mobile-plan page, homepage or FAQ. 'Full Hotspot' describes hotspot allowance, not router permission. Marked needs-review.
- **FLAG — 5G SA unverified.** Official pages say Eastel is an MVNO using U Mobile's network infrastructure and markets 'Fast 5G Internet'; no statement about 5G NSA-only or absence of 5G SA was found. Supplied 'No / 5G NSA' claim is needs-review.
- **Network/ownership.** Official FAQ: Eastel is managed by Anchor Communications Sdn. Bhd., a licensed Network Service Provider/Application Service Provider and MVNO using U Mobile's network infrastructure. Light Reading reports U Mobile signed a five-year wholesale access agreement with Eastel, owned by Anchor Communications (secondary source).

## 7. VIBE Mobile plans (4 monthly)

| Plan | Category | Price (RM/mth) | Data | Hotspot | Calls | Roaming | Contract | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Vibe17 | prepaid | RM17 | 20GB total high-speed data per 30 days: 10GB mobile-only + 10GB mobile & hotspot. | 10GB hotspot (the 'Mobile & Hotspot' 10GB portion); the other 10GB is mobile-only. | Unlimited calls (all networks). | Free roaming in 3 countries (Singapore, Indonesia, Thailand): 1GB roaming per month (SIT Roaming). | No contract | verified-official |
| Vibe27 | prepaid | RM27 | 50GB total high-speed data per 30 days: 25GB mobile-only + 25GB mobile & hotspot. | 25GB hotspot (the 'Mobile & Hotspot' 25GB portion); the other 25GB is mobile-only. | Unlimited calls (all networks). | Free roaming in 3 countries (Singapore, Indonesia, Thailand): 1GB roaming per month (SIT Roaming). | No contract | verified-official |
| Vibe37 | prepaid | RM37 | 300GB total high-speed data per 30 days: 200GB mobile-only + 100GB mobile & hotspot. Official page shows previous 200GB total struck through; current total is 300GB. | 100GB hotspot (the 'Mobile & Hotspot' 100GB portion); 200GB is mobile-only. | Unlimited calls (all networks). | Free roaming: 3GB/month in Singapore, Indonesia & Thailand (SIT Roaming); also Greater Asia (GA) roaming in 22 countries at 3GB/month. | No contract | verified-official |
| Vibe47 | prepaid | RM47 | 600GB total high-speed data per 30 days: all 600GB usable for mobile & hotspot. Official page shows previous 300GB total struck through; current total is 600GB. | 600GB hotspot (all data is Mobile & Hotspot); data sharing supported. | Unlimited calls (all networks). | Free roaming: 3GB/month in Singapore, Indonesia & Thailand (SIT Roaming); also Greater Asia (GA) roaming in 22 countries at 3GB/month. | No contract | verified-official |

### VIBE Mobile notes and flags

- Official plans page: Vibe17 RM17 = 20GB total (10GB mobile-only + 10GB mobile & hotspot), 30 days, unlimited calls, free roaming in 3 countries. Vibe27 RM27 = 50GB total (25GB mobile-only + 25GB mobile & hotspot). Vibe37 RM37 = 300GB total (200GB mobile-only + 100GB mobile & hotspot; the page shows the previous 200GB total struck through). Vibe47 RM47 = 600GB total, all mobile & hotspot, data sharing YES (previous 300GB total struck through). All unlimited calls to all networks, uncapped speed subject to FUP/network, max 1 monthly plan active, SMS RM0.15 pay-per-use.
- **Data rollover and perks:** carry forward up to 100GB of unused data to the next month; Data-to-Points conversion limited to 100GB per plan (1GB = 1 point). Supplied export's rollover up to 100GB for Vibe17/27 is a general VIBE feature and applies across the series.
- **Roaming detail (official page):** SIT Roaming — Singapore, Indonesia, Thailand: VIBE17 1GB roaming/month, VIBE27 1GB/month, VIBE37 3GB/month, VIBE47 3GB/month. Greater Asia (GA) Roaming — 22 countries: 3GB/month for Vibe37 and Vibe47 (Laos, Myanmar, India, China, South Korea, Bahrain, Thailand, Hong Kong, Cambodia, Bangladesh, Japan, Australia, Macau, Sri Lanka, Indonesia, Philippines, Brunei, Pakistan, Nepal, Taiwan, Vietnam, Singapore). The page displays '3 MONTHS' and '6 MONTHS' tabs above the roaming detail with no explanatory text; the exact promotional tenure/conditions are needs-review. Supplied export's '3-country roaming' for 17/27 and 'up to 22 countries' for 37/47 is correct; the per-month GB allowances were missing from the export.
- **FLAG — VIBE 5G SA.** Official pages say the network is powered by U Mobile ULTRA5G / backed by U Mobile's 4G and 5G network. No official statement that SIMs are 5G NSA-only was found. Supplied export's NSA-only claim is based on Lowyat Forum user reports — needs-review.
- **Postpaid and broadband.** Official site navigation lists 'Postpaid Plan (Coming soon)'; no postpaid plan is purchasable and no dedicated home broadband router bundle exists. Supplied export's 'prepaid-only, postpaid scheduled for later' is consistent for VIBE.
- **Launch.** Official announcement dated 11 May 2026: VIBE Mobile officially partnered with U Mobile as the newest MVNO backed by U Mobile's 4G and 5G network. Site copyright: Elite Links (M) Sdn Bhd. Supplied export's 'added in May 2026' is confirmed.

## 8. Supplied-export claim verification matrix

| # | Supplied claim | Finding | Status |
| --- | --- | --- | --- |
| 1 | U Mobile is host telco operating its own ULTRA5G network for eligible prepaid/postpaid | Official T&Cs and 1 Jul 2026 press release: own nationwide ULTRA5G network after exiting DNB wholesale agreement. | Confirmed official |
| 2 | Unifi Mobile signed 5G wholesale access with U Mobile and migrated 5G MOCN sites away from DNB | Malaysian Wireless 2 Sep 2026: TM completed migration of Unifi Mobile 5G MOCN sites to U Mobile; fully vacated DNB by 31 Jul 2026; three-year 5G MOCN award. | Confirmed (secondary trade source) |
| 3 | Eastel operated by Anchor Communications under five-year 5G/4G wholesale agreement with U Mobile | Eastel official FAQ confirms Anchor Communications and MVNO on U Mobile network. Light Reading reports five-year wholesale agreement. | Confirmed (ownership official; five-year term secondary) |
| 4 | VIBE Mobile operated by Elite Links, added to U Mobile MVNO lineup May 2026 | Official announcement 11 May 2026; copyright Elite Links (M) Sdn Bhd. | Confirmed official |
| 5 | U Mobile ULTRA Prepaid 28/38/50: RM28/38/50, 50GB/250GB/500GB, 5GB/shared/shared hotspot, unlimited calls, 2x 3-hr passes on 50 | Official ULTRA Prepaid Data Plans T&C v12 May 2026. | Confirmed official |
| 6 | U Mobile ULTRA Postpaid 45/68/Global 98/Family 128: RM45/68/98/128, 500/1000/1000/1000GB, unlimited calls, roaming, passes | Official T&C Table A. Hotspot table says Unlimited but clause 3(e) draws from main data bucket; supplied 'shared from quota' is effectively right. | Confirmed with hotspot wording flag |
| 7 | U Mobile ULTRA Prepaid Borneo RM20/month with 2,200GB for Sabah/Sarawak | Official T&C: RM20, 2,000GB 5G + 200GB 4G = 2,200GB; Sabah/Sarawak/Labuan; 10GB nationwide FUP component. | Confirmed (Labuan also covered) |
| 8 | U Mobile ULTRA Home 5G SIM-only RM68, 1,000GB FUP 512kbps, BYO router, no contract | Official T&C 1,000GB/FUP 512kbps; contract-free SIM-only per 2023 PR. Official page shows standard RM78 struck to current RM68 promo. | Confirmed; normalized price 78 / promo 68 |
| 9 | U Mobile ULTRA Home 5G Bundle RM68, free Wi-Fi 6 5G router RRP RM799, 24 months | Official device page embedded card: RM68 (was RM78), free Game-Grade 5G router RRP RM799 with 2-year warranty, 24-month contract. 2024 PR: free WiFi-6 5G CPE on 24-month bundle at RM68/mth. | Confirmed; normalized price 78 / promo 68 |
| 10 | U Mobile ULTRA Home 5G Pro RM98, 2,000GB FUP 512kbps, up to 2Gbps, free Wi-Fi 7 5G-A router, 24 months | Official FAQ, T&C and 28 Aug 2026 PR. | Confirmed official |
| 11 | U Home 5G Borneo RM58/month Sabah/Sarawak | Official campaign T&C: standard RM78, discounted RM58. PR: unlimited data no FUP, contract-free SIM-only, East Malaysia. | Confirmed as promo; standard RM78 |
| 12 | Unifi UNI5G WOW PADU 25 RM25, 100GB (30GB 4G/5G + 70GB 5G), shared hotspot, unlimited calls, 4G capped 7Mbps | Official page: 100GB (70GB 5G + 30GB 5G/4G), shared hotspot, unlimited calls, 5G Best Effort, 4G 5Mbps. | CORRECTED: 4G is 5Mbps, not 7Mbps |
| 13 | Unifi UNI5G WOW PADU 35 RM35, 1,000GB (200GB 4G/5G + 800GB 5G), 10GB hotspot (+50GB 5G promo), unlimited calls, 4G capped 5Mbps | Official page matches; 5G Best Effort; free 50GB 5G hotspot online exclusive. | Confirmed official |
| 14 | Unifi UNI5G WOW PADU 50 RM50, 1,000GB (10GB 4G/5G + 990GB 5G), shared hotspot, unlimited calls, 100GB Mobile Legends & PUBG | Official page matches; 4G 7Mbps; also gets free 50GB 5G hotspot online exclusive. | Confirmed with added promo |
| 15 | Unifi Mobile and VIBE Mobile offer RM150–RM180 annual validity passes | Unifi official: UNI5G WOW 12 Months RM180, 120GB, 365 days. No RM150 Unifi annual pass found. VIBE official: Vibe Yearly RM150, 10GB/month + 60 min/month. Range is across the two brands, not each offering both. | Partially corrected |
| 16 | Unifi UNI5G Postpaid 39 RM39, 50GB (+250GB upgrade promo), hotspot up to 50GB, unlimited calls, no contract, Unifi TV App streaming | Official page: 50GB + free upgrade 250GB, hotspot up to 50GB, unlimited calls, no contract, free data to stream 70+ channels on Unifi TV App 2.0. Extra limited-time offers. | Confirmed; 'streaming' = free data |
| 17 | Unifi UNI5G Postpaid 69 RM69, 500GB (+500GB upgrade promo), shared hotspot, unlimited calls, no contract, device bundle eligible | Official page: 500GB + free upgrade 500GB, hotspot up to 500GB, unlimited calls, no contract, online exclusive; device offers available. | Confirmed official |
| 18 | Unifi UNI5G Postpaid 99 RM99, unlimited 5G/4G, hotspot 100GB, unlimited calls, no contract, device bundle eligible | Official page: Unlimited 5G/4G (limited-time offer) + free upgrade 100GB, hotspot up to 100GB, unlimited calls, no contract; free-phone offers online. | Confirmed official |
| 19 | Unifi Family plans start RM129/month; Netflix-bundled plans RM79/RM100 | Official page: Family 129/159/189, Family Netflix 130/160/190, Postpaid Netflix 79/100. | Confirmed and expanded |
| 20 | Unifi Air 120GB 5G RM69, uncapped 5G, free ZTE MC8810 router or ZTE U30 MiFi, 24 months | Official Unifi Air page: RM69/mth, 120GB 5G, free Wi-Fi 6 5G router ZTE MC8810 or 5G MiFi ZTE U30, 24-month contract, up to 3 users. | Confirmed official |
| 21 | Unifi Air Unlimited 5G RM99, unlimited 5G (FUP applies), SIM-only no contract or free router/MiFi, 0 or 24 months | Official page has both variants. Generic FAQ says 24-month contract for Unifi Air 5G, conflicting with SIM-only no-contract card. Also an RM149 Unlimited tier exists (not in export). | Confirmed with contract caveat; RM149 added |
| 22 | Eastel EZ35/50/68/98: RM35/50/68/98, 200/500/700/999GB, hotspot 100GB/full/full/full, unlimited calls (1,000-min FUP), 10 SMS, 3/5/10GB SG/ID/TH roaming on 50/68/98, rollover | Official mobile-plan page matches all figures and footnotes. | Confirmed official |
| 23 | Eastel EZ15 15-day pass RM15 for 30GB | Official page: RM15, 30GB, full hotspot, unlimited calls (FUP 1,000 mins), 5 SMS, 15 days. | Confirmed official |
| 24 | Eastel and VIBE are prepaid-only; postpaid not offered yet | VIBE official nav: 'Postpaid Plan (Coming soon)'. Eastel: no postpaid plan published, but corporate FAQ says it provides postpaid/family plans as a capability. | VIBE confirmed; Eastel 'none published' with caveat |
| 25 | Eastel and VIBE do not offer dedicated home broadband router bundles | No such plans on official Eastel or VIBE sites. | Confirmed (none published) |
| 26 | Eastel explicitly permits standard mobile SIMs in a router; EZ35/EZ50 allow router usage | Not found on official Eastel pages or FAQ. | UNVERIFIED — needs-review |
| 27 | Eastel 5G is NSA only, no 5G SA | Official pages do not state SA/NSA; only 'Fast 5G' on U Mobile network. | UNVERIFIED — needs-review |
| 28 | VIBE Mobile 5G is NSA only; no 5G SA (Lowyat forum reports) | Official pages say powered by U Mobile 4G/5G network; no SA/NSA detail. | UNVERIFIED — needs-review |
| 29 | U Mobile 5G SA on eligible postpaid except Hero P99 and ULTRA Prepaid; iPhone 15+ on iOS 26.4+ with eSIM activated after March 2025 or physical 5G SUCI SIM | Official 5G SA page confirms iPhone 15 or newer with eSIM or SUCI SIM, VoNR, and enabling 5G Standalone/VoNR. iOS 26.4, March 2025 eSIM cut-off and plan exclusions not found. | Partially confirmed; specifics needs-review |
| 30 | U Mobile standard mobile plans prohibit routers/MiFi/USB dongles | Official T&Cs for ULTRA Postpaid, ULTRA Family, Borneo postpaid and ULTRA Prepaid Data Plans restrict to smartphones/tablets and exclude routers, MiFi and USB dongles. | Confirmed official |
| 31 | Unifi Mobile primarily 5G NSA / limited SA because MOCN routes to TM core | No official source confirms SA/NSA status; architecture reporting confirms TM core + U Mobile 5G RAN. | UNVERIFIED — needs-review |
| 32 | Unifi Mobile combines TM own infrastructure + U Mobile 5G RAN + Maxis 4G/2G | Malaysian Wireless reports confirm U Mobile 5G MOCN and Maxis 2G/4G domestic roaming + 4G MOCN until 2029; TM core/native 4G is TM's own infrastructure. | Confirmed (secondary for wholesale details) |

## 9. Passes, add-ons and boosters (not in normalized monthly plans array)

### U Mobile (from ULTRA Prepaid Data Plans T&C v12 May 2026)

| Product | Price | Validity | Data | Notes |
| --- | --- | --- | --- | --- |
| ULTRA Weekly 20GB | RM15 | 7 days | 20GB | Unlimited speed; hotspot shared from base quota; no auto-renewal; P2P up to 64kbps |
| ULTRA Weekly 10GB | RM12 | 7 days | 10GB | Unlimited speed; hotspot shared from base quota; no auto-renewal |
| ULTRA Daily 10GB | RM6 | 24 hours | 10GB | Unlimited speed; hotspot shared from base quota |
| ULTRA Daily 1GB | RM3 | 24 hours | 1GB | Unlimited speed; hotspot shared from base quota |

### Unifi Mobile (from unifi.com.my/mobile/prepaid)

| Product | Price | Validity | Data | Notes |
| --- | --- | --- | --- | --- |
| UNI5G WOW 12 Months | RM180 | 365 days | 120GB (100GB 5G + 20GB 5G/4G) | Uncapped 5G speed all-day; hotspot enabled shared quota; unlimited calls |
| UNI5G WOW 3 Months | RM50 | 90 days | 15GB (12GB 5G + 3GB 5G/4G) | Uncapped 5G speed; hotspot enabled shared quota; unlimited calls |
| UNI5G WOW PADU 10 | RM10 | 7 days | 20GB (20GB 4G/5G) | 5G Best Effort; 4G 5Mbps; hotspot shared quota; unlimited calls; free Tealive vouchers worth RM120 |
| UNI5G WOW Prepaid Starter Pack | RM10 | 30 days | 10GB (5G+4G) | Starter pack; port-in free of charge online, delivery RM10.60 optional |
| UNI5G WOW 55GB Hotspot add-on | RM55 | 30 days | 55GB hotspot | Add-on |
| UNI5G WOW UL 5G Hotspot | RM2 | 2 hours | Unlimited 5G (FUP) | Add-on |
| UNI5G WOW UL Larut Malam | RM3 | 1AM–7AM | Unlimited 5G/4G (FUP) | Add-on |
| UNI5G WOW Weekend | RM7 | Fri–Sun | 11GB | Add-on |
| Pakej Rahmah Siswa (students) | not captured | 180 days | 30GB high-speed | IPTA/ILKA student offer; view details on Unifi page |

### Eastel (from eastel.com.my/mobile-plan/)

| Product | Price | Validity | Data | Notes |
| --- | --- | --- | --- | --- |
| EZ15 | RM15 | 15 days | 30GB | Full hotspot; unlimited calls (FUP 1,000 mins); 5 SMS |
| Booster (hotspot) | RM10 | Follows mobile plan end date | Full hotspot | Only for monthly plan subscribers |
| Roaming add-on | RM35 | Follows roaming end date | 10GB data, shared hotspot | Only works with Roaming Pass |
| One-time 5GB | RM3 | 1 day | 5GB | Full hotspot; 30 minutes call |
| One-time 10GB | RM7 | 7 days | 10GB | Full hotspot; 30 minutes call |
| One-time 240GB | RM240 | 365 days | 240GB | Full hotspot; 30 minutes call |
| One-time 12GB | Coming Soon | 365 days | 12GB | Listed as coming soon |

### VIBE Mobile (from vibemobile.com.my/prepaid/prepaid-plans/)

| Product | Price | Validity | Data / allowance | Notes |
| --- | --- | --- | --- | --- |
| Vibe Yearly | RM150 | 12 months | 10GB/month + 60 min/month | Add RM15 for unlimited calls; no roaming detail captured |
| Vibe Weekly | RM10 | Weekly | 15GB | Unlimited call; uncapped speed |
| Vibe Daily | RM3 | Daily | 3GB | Uncapped speed |
| Starter Pack | RM5 | 5 days | 1GB starter internet | 100 reward points; pay-per-use voice RM0.30/min, SMS RM0.15 |
| 10GB Booster | RM10 | not stated | 10GB | Instant data injection |
| 30GB Booster | RM25 | not stated | 30GB | High-demand streaming pack |
| Reload denominations | RM5 / RM10 / RM30 / RM50 | RM1 = 1 day, max 365 days | — | Electronic and physical top-up |

## 10. Gaps and items needing review

- **U Mobile postpaid hotspot:** official T&C table says 'Unlimited' while clause 3(e) draws hotspot from the main data bucket; decide which wording the website displays and show the quota caveat.
- **U Mobile postpaid contract length:** not stated for stand-alone ULTRA Postpaid 45/68/Global 98, Family 128 or Borneo 38/68 (JSON null). Device bundle options may carry contracts; confirm with U Mobile if the comparison site needs a contract filter.
- **U Mobile 5G SA specifics:** official page confirms iPhone 15 or newer + eSIM/SUCI; the supplied export's iOS 26.4 requirement, March 2025 eSIM activation cut-off and plan exclusions (Hero P99, ULTRA Prepaid) were not verified.
- **U Mobile ULTRA Postpaid Borneo 68 RM58 port-in promo:** official BM Switch to U search snippet only; confirm current promo mechanics before publishing.
- **U Mobile taxes:** Pro FAQ states RM98 excluding applicable taxes; other prices generally exclude taxes per T&C. Confirm SST-inclusive display for Malaysia if required.
- **Unifi unlimited plans:** FUP thresholds for UNI5G Postpaid 99 / Family and Unifi Air unlimited plans were not extracted; the cards say FUP applies. The asterisk on 'Limited Time Offer UNLIMITED 5G/4G' should be checked in Unifi T&Cs.
- **Unifi Air contract conflict:** generic FAQ says 24-month commitment; SIM-only card says No contract. JSON uses card-specific values.
- **Unifi Air RM149:** one buy button showed 'Stock coming soon'; user/device counts differ (10 users vs 30 devices).
- **Unifi Netflix plans:** generic FAQ calls it unlimited data + Netflix Basic, but the Netflix 79 card shows 500GB + 500GB upgrade; JSON follows the card.
- **Eastel:** no published postpaid plan despite corporate FAQ mentioning postpaid/family capabilities; router-use permission and 5G NSA-only claims unverified; rollover duration/cap and FUP beyond 1,000 call minutes not stated; five-year wholesale term from secondary source only.
- **VIBE Mobile:** free roaming tenure shown only as '3 MONTHS' / '6 MONTHS' tabs without explanation; 5G SA status not stated; Vibe Yearly roaming/perks not fully captured; taxes not stated on plan page.
- **Dynamic U Mobile pages:** prices on marketing pages are rendered client-side; figures here come from official T&Cs, FAQs, press releases and embedded plan-card JSON retrieved on 25 Dec 2026. Re-verify at signup because promos are 'until further notice'.

## 11. Sources

- **u-prepaid-tc** — ULTRA Prepaid Data Plans – Terms & Conditions (Version 12 May 2026) — U Mobile — https://www.u.com.my/en/personal/support/terms-conditions/prepaid/ultra-prepaid-data-plans
- **u-postpaid-tc** — ULTRA Postpaid – Terms & Conditions — U Mobile — https://www.u.com.my/en/personal/support/terms-conditions/postpaid/ultra-postpaid
- **u-family-tc** — ULTRA Family – Terms & Conditions — U Mobile — https://www.u.com.my/en/personal/support/terms-conditions/postpaid/ultra-family
- **u-borneo-postpaid-tc** — ULTRA Postpaid Borneo – Terms & Conditions — U Mobile — https://www.u.com.my/en/personal/support/terms-conditions/postpaid/ultra-postpaid-borneo
- **u-borneo-prepaid-tc** — ULTRA Prepaid Borneo – Terms & Conditions — U Mobile — https://www.u.com.my/en/personal/support/terms-conditions/prepaid/ultra-prepaid-borneo
- **u-home5g-tc** — ULTRA Home 5G Plan – Terms & Conditions — U Mobile — https://www.u.com.my/en/personal/support/terms-conditions/broadband/ultra-home-5g
- **u-pro-tc** — ULTRA Home 5G Pro Bundle Plan – Terms & Conditions — U Mobile — https://www.u.com.my/en/personal/support/terms-conditions/broadband/ultra-home-5g-pro
- **u-pro-pr** — Press release: U Mobile launches Malaysia-first next-gen broadband ULTRA Home 5G Pro (28 Aug 2026) — U Mobile — https://www.u.com.my/en/about-us/newsroom/press-releases/u-mobile-launches-malaysia-first-next-gen-broadband-ultra-home-5g-pro
- **u-pro-faq** — ULTRA Home 5G Pro – FAQs — U Mobile — https://www.u.com.my/en/personal/support/faqs/broadband/ultra-home-5g-pro
- **u-wireless-page** — ULTRA Home 5G Pro | Unlimited Wireless 5G Broadband (marketing page with embedded plan cards) — U Mobile — https://www.u.com.my/en/personal/broadband/wireless
- **u-borneo-bb-tc** — ULTRA Home 5G Borneo Promo Discount Launch Campaign – T&C — U Mobile — https://www.u.com.my/en/personal/support/terms-conditions/broadband/ultra-home-5g-borneo
- **u-borneo-bb-pr** — Press release: U Mobile Launches U Home 5G Borneo at Just RM58 Monthly (10 Oct 2025) — U Mobile — https://www.u.com.my/en/about-us/newsroom/press-releases/u-mobile-launches-u-home-5g-borneo--making-high-speed-broadband-
- **u-home5g-pr** — Press release: U Mobile's U Home 5G Brings Broadband with Fibre-Like Speeds (23 Jun 2023) — U Mobile — https://www.u.com.my/en/about-us/newsroom/press-releases/u-mobile-u-home-5g-brings-broadband-with-fibre
- **u-cpe-pr** — Press release: U Mobile Marks Success of U Home 5G by Introducing a CPE Bundle (15 Mar 2024) — U Mobile — https://www.u.com.my/en/about-us/newsroom/press-releases/u-mobile-marks-success-of-u-home-5g-by-introducing-a-cpe-bundle-
- **u-wifi6-page** — WiFi 6 5G Router – Devices (embedded plan card: U Home 5G + 5G Router, 24 months contract) — U Mobile — https://www.u.com.my/en/personal/devices/broadband/wifi-6-5g-router.html
- **u-5g-sa** — 5G SA – Support / Self Help — U Mobile — https://www.u.com.my/en/personal/support/self-help/5g-sa
- **u-prepaid-page** — ULTRA Prepaid Data Plan (marketing page) — U Mobile — https://www.u.com.my/en/personal/mobile-plans/prepaid/data-plans
- **u-postpaid-page** — Postpaid Plans (marketing page) — U Mobile — https://www.u.com.my/en/personal/mobile-plans/postpaid/postpaid-plans
- **u-own-network-pr** — Press release: U Mobile Completes Transition to Its Own Nationwide 5G Network (1 Jul 2026) — U Mobile — https://www.u.com.my/en/about-us/newsroom/press-releases/u-mobile-completes-its-transition-to-its-own-nationwide-5g-network
- **unifi-prepaid-page** — UNI5G WOW Prepaid – plans, passes and add-ons — Unifi Mobile — https://unifi.com.my/mobile/prepaid
- **unifi-postpaid-page** — UNI5G Postpaid – plans, Family and Netflix bundles — Unifi Mobile — https://unifi.com.my/mobile/postpaid
- **unifi-wireless-page** — Unifi Air 5G – wireless home broadband plans — Unifi — https://unifi.com.my/broadband/wireless
- **mw-unifi-migration** — TM Completes Unifi Mobile 5G Migration to U Mobile (Malaysian Wireless, 2 Sep 2026) — Unifi Mobile — https://www.malaysianwireless.com/2026/09/unifi-mobile-5g-u-mobile/
- **mw-tm-maxis** — TM awards Maxis 4G MOCN deal until 2029 (Malaysian Wireless, 5 May 2026) — Unifi Mobile — https://www.malaysianwireless.com/2026/05/tm-awards-maxis-4g-mocn-deal-2029/
- **eastel-mobile-plan** — Eastel Mobile Plan – monthly plans, boosters and one-time plans — Eastel — https://eastel.com.my/mobile-plan/
- **eastel-home** — Eastel HQ – homepage and FAQ — Eastel — https://eastel.com.my/
- **lightreading-eastel** — U Mobile secures first 5G wholesale customer (Light Reading) — Eastel — https://www.lightreading.com/5g/u-mobile-secures-first-5g-wholesale-customer
- **vibe-plans** — VIBE Mobile Prepaid Plans – Vibe series, passes, roaming detail and reload info — VIBE Mobile — https://www.vibemobile.com.my/prepaid/prepaid-plans/
- **vibe-home** — VIBE Mobile Malaysia – homepage — VIBE Mobile — https://www.vibemobile.com.my/
- **vibe-announcement** — The VIBE is Official: VIBE Mobile Launches with U Mobile's Next-Gen 5G Network! (11 May 2026) — VIBE Mobile — https://www.vibemobile.com.my/announcement/the-vibe-is-official-vibe-mobile-launches-with-u-mobiles-next-gen-5g-network/
- **u-borneo-page** — ULTRA Borneo Plan (marketing page) — U Mobile — https://www.u.com.my/en/personal/mobile-plans/borneo

