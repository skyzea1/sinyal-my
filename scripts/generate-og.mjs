import { chromium } from "@playwright/test";
import fs from "node:fs";

const svg = `<svg width="54" height="54" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="13" fill="#CBF264"/><circle cx="20" cy="20" r="3.8" fill="#071521"/><path d="M13.4 13.8a8.8 8.8 0 0 0 0 12.4" stroke="#071521" stroke-width="2.8" stroke-linecap="round"/><path d="M26.6 13.8a8.8 8.8 0 0 1 0 12.4" stroke="#071521" stroke-width="2.8" stroke-linecap="round"/><path d="M8.7 9.2a14.9 14.9 0 0 0 0 21.6" stroke="#071521" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/><path d="M31.3 9.2a14.9 14.9 0 0 1 0 21.6" stroke="#071521" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/></svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{font-family:'DejaVu Sans','Liberation Sans',Arial,sans-serif;background:#071521;color:#fff;position:relative}
.glow1{position:absolute;width:720px;height:720px;border-radius:50%;right:-170px;top:-250px;background:radial-gradient(circle,rgba(203,242,100,.34),rgba(203,242,100,0) 68%)}
.glow2{position:absolute;width:560px;height:560px;border-radius:50%;left:-240px;bottom:-350px;background:radial-gradient(circle,rgba(72,103,232,.42),rgba(72,103,232,0) 68%)}
.dots{position:absolute;inset:0;opacity:.28;background-image:radial-gradient(rgba(255,255,255,.55) .8px,transparent .8px);background-size:25px 25px;-webkit-mask-image:linear-gradient(100deg,transparent 35%,#000);mask-image:linear-gradient(100deg,transparent 35%,#000)}
.wrap{position:relative;z-index:2;height:100%;padding:52px 64px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:13px;font-size:34px;font-weight:800;letter-spacing:-1.9px}.brand .dot{width:9px;height:9px;border-radius:50%;background:#ff6b45;display:inline-block;margin-left:2px;vertical-align:middle}
.pill{margin-left:auto;font-size:14px;letter-spacing:.09em;text-transform:uppercase;font-weight:700;color:#cbf264;border:1px solid rgba(203,242,100,.35);border-radius:999px;padding:10px 17px;background:rgba(203,242,100,.07)}
h1{font-size:86px;line-height:.98;letter-spacing:-5.1px;margin:56px 0 0;max-width:780px;font-weight:800}
h1 em{font-family:'Liberation Serif',Georgia,serif;font-style:italic;font-weight:500;color:#cbf264;letter-spacing:-2.5px}
p{font-size:25px;line-height:1.5;color:#c5d6e1;max-width:700px;margin:25px 0 0;letter-spacing:-.2px}
.bottom{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:20px;font-size:18px;color:#9bb3c4;font-weight:600}
.bottom b{color:#fff;font-weight:700}.chips{display:flex;gap:8px}.chip{font-size:15px;font-weight:700;padding:8px 13px;border-radius:999px;background:rgba(255,255,255,.085);color:#e7f1f7}
.card{position:absolute;right:64px;top:156px;width:290px;border-radius:29px;background:#f7f4ec;color:#0b1b2a;padding:24px;box-shadow:0 38px 70px -26px rgba(0,0,0,.72);transform:rotate(4deg);z-index:3}
.card .top{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:800;margin-bottom:19px}.card .tag{font-size:10px;letter-spacing:.06em;background:#e5f3c1;border-radius:99px;padding:5px 8px;color:#314b0e}
.card .provider{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;color:#425a6b;margin-bottom:9px}.mark{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;color:#fff;font-size:11px;font-weight:800;background:#ff6a2d}
.card h2{font-size:28px;line-height:1.08;letter-spacing:-1.2px;margin:0 0 10px;font-weight:800}.card .price{font-size:46px;line-height:1;font-weight:800;letter-spacing:-2.7px}.card .per{font-size:13px;color:#73838f;font-weight:600;margin-left:5px}
.specs{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:18px}.spec{background:#fff;border:1px solid #e8e2d6;border-radius:12px;padding:10px 8px}.spec b{display:block;font-size:14px;font-weight:800;letter-spacing:-.3px}.spec span{display:block;font-size:9px;color:#72828d;text-transform:uppercase;letter-spacing:.06em;font-weight:700;margin-top:3px}
.card .line{margin-top:16px;background:#0b1b2a;color:#fff;border-radius:999px;padding:11px;text-align:center;font-size:12px;font-weight:700}
.float{position:absolute;right:300px;top:458px;z-index:4;background:#cbf264;color:#0b1b2a;border-radius:16px;padding:12px 17px;font-size:15px;font-weight:800;transform:rotate(-3deg);box-shadow:0 20px 38px -18px rgba(0,0,0,.65)}
</style></head><body><div class="glow1"></div><div class="glow2"></div><div class="dots"></div>
<div class="wrap"><div class="brand">${svg}<span>sinyal<span class="dot"></span></span><span class="pill">Independent Malaysian plan comparison</span></div>
<h1>Find the plan that actually <em>fits.</em></h1><p>Mobile, 5G home internet and fibre — compared side by side, with the fine print in plain sight.</p>
<div class="bottom"><span><b>skyzea1.github.io/sinyal-my</b></span><div class="chips"><span class="chip">Prepaid</span><span class="chip">Postpaid</span><span class="chip">5G Home</span><span class="chip">Fibre</span></div></div></div>
<div class="card"><div class="top"><span>sinyal / smart pick</span><span class="tag">PREPAID</span></div><div class="provider"><span class="mark">U</span> U Mobile</div><h2>ULTRA Prepaid 28</h2><div><span class="price">RM28</span><span class="per">/month</span></div><div class="specs"><div class="spec"><b>50GB</b><span>Data</span></div><div class="spec"><b>5GB</b><span>Hotspot</span></div><div class="spec"><b>Unlimited</b><span>Calls</span></div></div><div class="line">View plan →</div></div>
<div class="float">Every plan source-linked</div></body></html>`;

fs.mkdirSync("public", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.screenshot({ path: "public/og.png", type: "png" });
await browser.close();
console.log("Wrote public/og.png");
