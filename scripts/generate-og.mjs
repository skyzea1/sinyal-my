import { chromium } from "@playwright/test";
import fs from "node:fs";

const mark = `<svg width="54" height="54" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="13" fill="#0070D5"/><circle cx="20" cy="20" r="3.8" fill="#fff"/><path d="M13.4 13.8a8.8 8.8 0 0 0 0 12.4" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><path d="M26.6 13.8a8.8 8.8 0 0 1 0 12.4" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><path d="M8.7 9.2a14.9 14.9 0 0 0 0 21.6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/><path d="M31.3 9.2a14.9 14.9 0 0 1 0 21.6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/></svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{font-family:'DejaVu Sans','Liberation Sans',Arial,sans-serif;background:#161616;color:#fff;position:relative}
.glow{position:absolute;width:720px;height:720px;border-radius:50%;right:-220px;top:-260px;background:radial-gradient(circle,rgba(0,112,213,.42),rgba(0,112,213,0) 68%)}
.dots{position:absolute;inset:0;opacity:.22;background-image:radial-gradient(rgba(255,255,255,.55) .8px,transparent .8px);background-size:24px 24px;-webkit-mask-image:linear-gradient(100deg,transparent 35%,#000);mask-image:linear-gradient(100deg,transparent 35%,#000)}
.bar{position:absolute;top:0;left:0;right:0;height:10px;background:linear-gradient(90deg,#0057b8,#0070d5 50%,#2291f8)}
.wrap{position:relative;z-index:2;height:100%;padding:54px 60px 44px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:13px;font-size:33px;font-weight:800;letter-spacing:-1.6px}.brand .dot{width:8px;height:8px;border-radius:50%;background:#38bdf8;display:inline-block;margin-left:3px;vertical-align:middle}
.pill{margin-left:auto;font-size:13px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#9cc8ff;border:1px solid rgba(112,179,247,.35);border-radius:999px;padding:10px 17px;background:rgba(0,112,213,.12)}
h1{font-size:70px;line-height:1.04;letter-spacing:-3.8px;margin:47px 0 0;max-width:790px;font-weight:800;color:#fff}
h1 span{color:#3b9eff}
p{font-size:23px;line-height:1.5;color:#b5b5c0;max-width:700px;margin:22px 0 0;letter-spacing:-.1px}
.bottom{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:20px;font-size:17px;color:#9f9fa9;font-weight:600}
.bottom b{color:#fff;font-weight:700}.chips{display:flex;gap:8px}.chip{font-size:14px;font-weight:700;padding:8px 14px;border-radius:999px;background:#1c1c20;border:1px solid rgba(255,255,255,.12);color:#d4d4d8}
.card{position:absolute;right:58px;top:150px;width:292px;border-radius:26px;background:#c94a0a;padding:0 8px 8px;box-shadow:0 40px 70px -28px rgba(0,0,0,.85);transform:rotate(3deg);z-index:3}
.card .band{height:48px;display:flex;align-items:center;gap:8px;padding:0 8px;font-size:13px;font-weight:800;color:#fff}.mark{width:25px;height:25px;border-radius:7px;display:grid;place-items:center;color:#111;font-size:11px;font-weight:800;background:rgba(255,255,255,.95)}.cat{margin-left:auto;font-size:9px;letter-spacing:.07em;background:rgba(0,0,0,.25);border-radius:99px;padding:4px 7px}
.inner{background:#161616;border:2px solid #c94a0a;border-radius:17px;padding:15px 14px 13px}
.inner .meta{font-size:10px;color:#9f9fa9;font-weight:600;display:flex;justify-content:space-between;margin-bottom:6px}.inner .flag{color:#9cc8ff;background:rgba(0,112,213,.16);border:1px solid rgba(112,179,247,.25);border-radius:99px;padding:2px 6px;font-size:8px;letter-spacing:.06em;text-transform:uppercase}
.inner h2{font-size:22px;line-height:1.2;letter-spacing:-.6px;margin:0 0 7px;font-weight:800}
.price{font-size:43px;line-height:1;font-weight:800;letter-spacing:-2.3px}.price span{font-size:13px;color:#9f9fa9;font-weight:500;margin-left:3px;letter-spacing:0}
.promo{display:inline-block;margin-top:8px;background:#0d2a1d;border:1px solid #1e6b48;color:#6fe7a7;border-radius:6px;padding:4px 8px;font-size:10px;font-weight:700}
.data{font-size:28px;font-weight:800;letter-spacing:-.8px;margin-top:13px}.sub{font-size:10px;color:#9f9fa9;margin-top:2px}
.lines{margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;gap:6px;font-size:11px;color:#d4d4d8}.lines b{color:#6fe7a7;margin-right:5px}
.btn{margin-top:13px;background:linear-gradient(135deg,#2291f8,#0070d5);color:#fff;border-radius:999px;padding:11px;text-align:center;font-size:12px;font-weight:700}.cmp{margin-top:8px;text-align:center;color:#6bb6ff;font-size:11px;font-weight:600;background:rgba(0,120,230,.12);border:1px solid rgba(77,163,255,.24);border-radius:999px;padding:8px}
</style></head><body><div class="bar"></div><div class="glow"></div><div class="dots"></div>
<div class="wrap"><div class="brand">${mark}<span>sinyal<span class="dot"></span></span><span class="pill">Independent Malaysian plan comparison</span></div>
<h1>Compare Mobile, <span>5G Home &amp; Fibre Plans</span></h1><p>146 plans from 21 providers — side by side, with the network behind every brand and every price linked to its source.</p>
<div class="chips" style="margin-top:19px;justify-content:flex-start"><span class="chip">Prepaid</span><span class="chip">Postpaid</span><span class="chip">5G Home</span><span class="chip">Fibre</span></div><div class="bottom"><span><b>skyzea1.github.io/sinyal-my</b></span></div></div>
<div class="card"><div class="band"><span class="mark">U</span> U Mobile <span class="cat">PREPAID</span></div><div class="inner"><div class="meta"><span>ULTRA5G · 5G</span><span class="flag">Top pick</span></div><h2>ULTRA Prepaid 28</h2><div class="price">RM28<span>/mo</span></div><div class="promo">50GB high-speed data</div><div class="data">50GB</div><div class="sub">High-speed data allowance</div><div class="lines"><div><b>✓</b>Hotspot: 5GB hotspot</div><div><b>✓</b>Calls: Unlimited calls</div><div><b>✓</b>Contract: No lock-in</div><div><b>✓</b>5G network included</div></div><div class="btn">View at U Mobile ↗</div><div class="cmp">+ Add to Comparison</div></div></div></body></html>`;

fs.mkdirSync("public", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.screenshot({ path: "public/og.png", type: "png" });
await browser.close();
console.log("Wrote public/og.png");
