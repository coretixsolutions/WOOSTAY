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
  "/contact",
];
const widths = [320, 375, 768, 1440, 1920];

(async () => {
  const browser = await chromium.launch();
  const issues = [];
  for (const w of widths) {
    const context = await browser.newContext({
      viewport: { width: w, height: 900 },
    });
    const page = await context.newPage();
    for (const r of routes) {
      await page.goto(BASE + r, { waitUntil: "networkidle", timeout: 30000 });
      await page.waitForTimeout(500);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      if (overflow) {
        const sw = await page.evaluate(
          () => document.documentElement.scrollWidth
        );
        issues.push({ route: r, width: w, scrollWidth: sw, viewport: w });
      }
    }
    await context.close();
  }
  await browser.close();
  console.log("OVERFLOW ISSUES:", JSON.stringify(issues, null, 2));
  if (issues.length === 0) console.log("NO OVERFLOW DETECTED");
})();
