import { chromium } from "@playwright/test";
import fs from "node:fs";

const catalog = JSON.parse(fs.readFileSync("src/data/catalog.json", "utf8"));
const activeProviders = catalog.providers.filter((p) => (p.status ?? "active") === "active").length;

const mark = `<svg width="54" height="54" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38BDF8"/><stop offset="55%" stop-color="#0070D5"/><stop offset="100%" stop-color="#1D4ED8"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#sg)"/><path d="M20.5 22.5a16.5 16.5 0 0 0 0 19M43.5 22.5a16.5 16.5 0 0 1 0 19" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".68"/><path d="M25.5 26.5a10 10 0 0 0 0 11M38.5 26.5a10 10 0 0 1 0 11" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/><circle cx="32" cy="32" r="4.8" fill="#fff"/><path d="M32 38v10" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/></svg>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{font-family:'DejaVu Sans','Liberation Sans',Arial,sans-serif;background:#121214;color:#fafafa;position:relative}
.glow{position:absolute;width:720px;height:720px;border-radius:50%;right:-200px;top:-240px;background:radial-gradient(circle,rgba(59,158,255,.35),rgba(0,112,213,0) 68%)}
.bar{position:absolute;top:0;left:0;right:0;height:8px;background:linear-gradient(90deg,#0066cc,#3b9eff 50%,#38bdf8)}
.wrap{position:relative;z-index:2;height:100%;padding:54px 60px 44px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:14px;font-size:34px;font-weight:800;letter-spacing:-1px}
.tld{font-size:16px;padding:4px 10px;border-radius:8px;background:rgba(59,158,255,.16);color:#3b9eff;letter-spacing:1px}
.pill{margin-left:auto;font-size:13px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#9cc8ff;border:1px solid rgba(59,158,255,.35);border-radius:999px;padding:10px 18px;background:rgba(59,158,255,.1)}
h1{font-size:66px;line-height:1.05;letter-spacing:-3px;margin:46px 0 0;max-width:780px;font-weight:800;color:#fff}
h1 span{color:#3b9eff}
p{font-size:22px;line-height:1.5;color:#a1a1aa;max-width:680px;margin:20px 0 0}
.bottom{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:20px;font-size:17px;color:#9ca3af;font-weight:600}
.bottom b{color:#fff}.chips{display:flex;gap:8px}.chip{font-size:14px;font-weight:700;padding:8px 14px;border-radius:999px;background:#181920;border:1px solid rgba(255,255,255,.12);color:#e4e4e7}
.card{position:absolute;right:56px;top:148px;width:296px;border-radius:18px;background:#181920;border:2px solid #ff6a00;overflow:hidden;box-shadow:0 36px 64px -20px rgba(0,0,0,.85);transform:rotate(2deg);z-index:3}
.card-top{background:linear-gradient(135deg,#ff6a00,#c2410c);padding:12px 16px;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:16px;color:#fff}
.card-body{padding:16px}
.price{font-size:40px;font-weight:800;letter-spacing:-2px;margin:8px 0 6px}.price span{font-size:14px;color:#9ca3af;font-weight:500;letter-spacing:0}
.data{font-size:24px;font-weight:800;margin:10px 0 4px}.sub{font-size:12px;color:#9ca3af;margin-bottom:12px}
.row{font-size:13px;color:#d4d4d8;padding:4px 0}
.btn{margin-top:14px;background:#0070d5;color:#fff;text-align:center;padding:10px;border-radius:999px;font-size:13px;font-weight:700}
</style></head><body>
<div class="bar"></div><div class="glow"></div>
<div class="wrap">
  <div class="brand">${mark} Sinyal <span class="tld">MY</span><div class="pill">Updated ${catalog.meta.updateLabel}</div></div>
  <h1>Compare Malaysian <span>Phone &amp; Fibre</span> Plans.</h1>
  <p>Independent side-by-side comparison across U Mobile ULTRA5G, DNB 5G-Advanced, FTTH Fibre &amp; Starlink — with 5G SA, router rules and SST calculators.</p>
  <div class="bottom">
    <div><b>${catalog.plans.length}</b> plans · <b>${activeProviders}</b> active providers · <b>${(catalog.closedProviders ?? []).length}</b> closed tracked</div>
    <div class="chips"><span class="chip">Prepaid</span><span class="chip">Postpaid</span><span class="chip">5G Home</span><span class="chip">Fibre</span><span class="chip">365-Day</span></div>
  </div>
</div>
<div class="card">
  <div class="card-top"><span>U Mobile</span><span style="font-size:11px;background:rgba(0,0,0,.28);padding:3px 8px;border-radius:99px">5G SA</span></div>
  <div class="card-body">
    <div style="font-weight:700;font-size:16px">ULTRA Prepaid 28</div>
    <div class="price">RM28 <span>/mo · incl. tax</span></div>
    <div class="data">50GB Uncapped</div>
    <div class="sub">U Mobile ULTRA5G coverage</div>
    <div class="row">✓ Native 5G SA (n28 + n78)</div>
    <div class="row">✓ Unlimited local calls</div>
    <div class="row">✓ No contract lock-in</div>
    <div class="btn">Visit U Mobile →</div>
  </div>
</div>
</body></html>`;

fs.mkdirSync("public", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.screenshot({ path: "public/og.png", type: "png" });
await browser.close();
console.log("Wrote public/og.png");
