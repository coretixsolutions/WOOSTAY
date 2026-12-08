import { chromium } from "playwright";

const BASE = "http://localhost:3000";

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 375, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(500);
  const offenders = await page.evaluate(() => {
    const docW = document.documentElement.scrollWidth;
    const vw = window.innerWidth;
    const els = Array.from(document.querySelectorAll("*"));
    const bad = [];
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 || r.left < -1) {
        bad.push({
          tag: el.tagName,
          cls: (el.className?.toString?.() || "").slice(0, 80),
          right: Math.round(r.right),
          width: Math.round(r.width),
        });
      }
    }
    return { docW, vw, bad: bad.slice(0, 15) };
  });
  console.log(JSON.stringify(offenders, null, 2));
  await browser.close();
})();
