import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const routes = [
  "/",
  "/hotels",
  "/hotels/villa-serena-amalfi",
  "/destinations",
  "/rooms",
  "/book",
  "/guest",
  "/admin",
  "/admin/housekeeping",
];

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
  const brokenImages = [];
  for (const r of routes) {
    errors.length = 0;
    await page.goto(BASE + r, { waitUntil: "networkidle", timeout: 30000 });
    await page.waitForTimeout(1500);
    const imgs = await page.evaluate(() =>
      Array.from(document.images).map((i) => ({
        src: i.src,
        ok: i.complete && i.naturalWidth > 0,
      }))
    );
    const broken = imgs.filter((i) => !i.ok);
    if (broken.length) brokenImages.push({ route: r, broken });
    if (errors.length) console.log("CONSOLE ERRORS", r, errors);
  }
  console.log("BROKEN IMAGES:", JSON.stringify(brokenImages, null, 2));
  await browser.close();
})();
