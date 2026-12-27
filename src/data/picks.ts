export interface EditorPick {
  label: string;
  kicker: string;
  planId: string;
  reason: string;
}

export const editorPicks: EditorPick[] = [
  {
    label: "Best Value Prepaid",
    kicker: "See ULTRA Prepaid 28",
    planId: "umobile-ultra-prepaid-28",
    reason: "RM28 gets 50GB uncapped on U Mobile’s native 5G SA network (n28 + n78) with unlimited calls and zero contract. For digital eSIM fans on DNB 5G, Spark Standard at RM25/80GB is a close runner-up.",
  },
  {
    label: "Best Postpaid Value",
    kicker: "See Yes Infinite Basic",
    planId: "yes-5g-infinite-basic-12m",
    reason: "RM38/mo (12m contract) delivers truly uncapped 5G-Advanced data with zero FUP on 5G, 20GB hotspot and Singapore roaming. Prefer no lock-in? Hotlink Postpaid 50 is RM40/mo online with 500GB.",
  },
  {
    label: "Best Flexible 5G Home",
    kicker: "See Yes 5G Flexi",
    planId: "yes-5g-flexi-broadband",
    reason: "RM58/mo SIM-only gives uncapped 5G-Advanced data plus 100GB 4G with zero contract — bring your own 5G router. Want a free Wi-Fi 7 router? Compare CelcomDigi 5G Home WiFi Premium (RM109) or U Mobile Pro (RM98).",
  },
  {
    label: "Best High-Speed Fibre",
    kicker: "See TIME Fibre 600Mbps",
    planId: "time-fibre-home-600mbps",
    reason: "RM99/mo for the first 6 months (then RM139) gets 600Mbps down / 500Mbps up with a Wi-Fi 7 router. In landed or Allo areas, Allo 100Mbps symmetrical (RM69) and Unifi 500Mbps (RM149) lead.",
  },
];
