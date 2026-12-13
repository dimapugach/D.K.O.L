/* eslint-disable @typescript-eslint/no-require-imports -- plain Node script */
// Generates public/og.png (1200x630) and src/app/apple-icon.png (180x180).
// Run: node scripts/generate-images.cjs   (requires Playwright + Chromium)
const { chromium } = require("playwright");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

const og = `<!doctype html><html><head><style>
body{margin:0;width:1200px;height:630px;background:#080B14;font-family:Manrope,Inter,Arial,sans-serif;color:#fff;overflow:hidden;position:relative}
.b{position:absolute;border-radius:50%;filter:blur(110px)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse at 30% 50%,#000 20%,transparent 75%)}
.wrap{position:absolute;left:84px;top:110px;right:84px}
.logo{font-weight:800;font-size:56px;letter-spacing:-1px;display:flex;align-items:flex-end}
.logo i{display:inline-block;width:12px;height:12px;border-radius:50%;margin:0 7px 11px}
h1{font-size:72px;line-height:1.05;margin:56px 0 0;font-weight:800;letter-spacing:-2px;max-width:900px}
h1 span{background:linear-gradient(100deg,#5b8cff,#a78bfa 45%,#22d3ee);-webkit-background-clip:text;color:transparent}
p{margin-top:28px;font-size:26px;color:#A1A1AA}
.bar{position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,#2563FF,#8B5CF6,#00D4FF)}
</style></head><body>
<div class="b" style="width:520px;height:520px;background:rgba(37,99,255,.45);left:-120px;top:-160px"></div>
<div class="b" style="width:460px;height:460px;background:rgba(139,92,246,.38);right:-80px;top:120px"></div>
<div class="grid"></div>
<div class="wrap">
 <div class="logo">D<i style="background:#2563FF;box-shadow:0 0 16px #2563FF"></i>K<i style="background:#8B5CF6;box-shadow:0 0 16px #8B5CF6"></i>O<i style="background:#00D4FF;box-shadow:0 0 16px #00D4FF"></i>L</div>
 <h1>We Build Websites That <span>Grow Your Business.</span></h1>
 <p>Web Design &amp; Development · Canada · EN · FR · RU · HE</p>
</div><div class="bar"></div></body></html>`;

const icon = `<!doctype html><html><body style="margin:0;width:180px;height:180px;background:#080B14;display:grid;place-items:center;font-family:Manrope,Arial,sans-serif">
<div style="position:relative;width:180px;height:180px;background:radial-gradient(circle at 30% 20%,rgba(37,99,255,.55),transparent 60%),radial-gradient(circle at 80% 90%,rgba(139,92,246,.5),transparent 60%),#080B14;display:grid;place-items:center">
<span style="font-size:112px;font-weight:800;color:#fff;line-height:1">D</span>
<i style="position:absolute;right:34px;bottom:44px;width:20px;height:20px;border-radius:50%;background:#00D4FF;box-shadow:0 0 18px #00D4FF"></i></div></body></html>`;

(async () => {
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og);
const raw = await page.screenshot();
// Palette PNG: ~75 KB instead of ~330 KB, visually identical for this design.
await require("sharp")(raw).png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toFile(path.join(root, "public/og.png"));
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon);
await page.screenshot({ path: path.join(root, "src/app/apple-icon.png") });
await browser.close();
console.log("Generated public/og.png and src/app/apple-icon.png");
})();
