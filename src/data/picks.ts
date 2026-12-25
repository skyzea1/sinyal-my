export interface EditorPick {
  label: string;
  kicker: string;
  planId: string;
  reason: string;
}

// Editorial shortlist for the home page. Kept deliberately small; every planId is validated by tests.
export const editorPicks: EditorPick[] = [
  {
    label: "Best value prepaid",
    kicker: "See the ULTRA Prepaid 28",
    planId: "umobile-ultra-prepaid-28",
    reason: "RM28 gets you 50GB at uncapped speed, 5GB of dedicated hotspot and unlimited calls on U Mobile’s own ULTRA5G network. A straightforward low-cost entry point.",
  },
  {
    label: "Best flexible 5G home",
    kicker: "See the Yes 5G Flexi plan",
    planId: "yes-5g-flexi-broadband",
    reason: "Uncapped 5G Advanced data and 100GB of 4G for RM58 a month, with no contract and no router lock-in. Bring your own compatible 5G router.",
  },
  {
    label: "Best fibre for families",
    kicker: "See Unifi Home Fibre 500Mbps",
    planId: "unifi-home-fibre-500mbps",
    reason: "RM149 a month ongoing for 500Mbps down and 100Mbps up, with a WiFi 6 Combo Box and 24-hour restoration guarantee. A balanced pick for busy households in Unifi’s fibre footprint.",
  },
  {
    label: "Best postpaid value",
    kicker: "See Yes Infinite Basic",
    planId: "yes-5g-infinite-basic-12m",
    reason: "RM38 a month on a 12-month term buys uncapped 5G Advanced data, 20GB hotspot and free Singapore roaming. The no-contract version is RM58 if you value flexibility.",
  },
];
