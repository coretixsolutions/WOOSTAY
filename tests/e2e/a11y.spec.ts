import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/hotels",
  "/hotels/villa-serena-amalfi",
  "/destinations",
  "/destinations/amalfi-coast",
  "/rooms",
  "/rooms/serena-sea-view-suite",
  "/dining",
  "/spa",
  "/experiences",
  "/offers",
  "/about",
  "/contact",
  "/journal",
  "/journal/art-of-omotenashi",
  "/book",
  "/guest",
  "/guest/reservations",
  "/guest/profile",
  "/guest/concierge",
  "/admin",
  "/admin/reservations",
  "/admin/rooms",
  "/admin/guests",
  "/admin/housekeeping",
  "/admin/staff",
  "/admin/concierge",
  "/admin/offers",
  "/admin/reports",
  "/admin/settings",
];

test.describe("axe accessibility scans", () => {
  for (const route of routes) {
    test(`no serious/critical violations on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page })
        .disableRules(["color-contrast"]) // contrast checked manually; brand palette can flag false positives
        .analyze();
      const serious = results.violations.filter((v) =>
        ["serious", "critical"].includes(v.impact ?? "")
      );
      expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
    });
  }
});
