import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const OUT = "docs/visual-qa";

const routes = [
  { name: "home", path: "/" },
  { name: "hotels", path: "/hotels" },
  { name: "hotel-detail", path: "/hotels/villa-serena-amalfi" },
  { name: "destinations", path: "/destinations" },
  { name: "destination-detail", path: "/destinations/amalfi-coast" },
  { name: "rooms", path: "/rooms" },
  { name: "room-detail", path: "/rooms/serena-sea-view-suite" },
  { name: "dining", path: "/dining" },
  { name: "spa", path: "/spa" },
  { name: "experiences", path: "/experiences" },
  { name: "offers", path: "/offers" },
  { name: "about", path: "/about" },
  { name: "contact", path: "/contact" },
  { name: "journal", path: "/journal" },
  { name: "journal-detail", path: "/journal/art-of-omotenashi" },
  { name: "book", path: "/book" },
  { name: "guest-dashboard", path: "/guest" },
  { name: "guest-reservations", path: "/guest/reservations" },
  { name: "guest-profile", path: "/guest/profile" },
  { name: "guest-concierge", path: "/guest/concierge" },
  { name: "admin-overview", path: "/admin" },
  { name: "admin-reservations", path: "/admin/reservations" },
  { name: "admin-rooms", path: "/admin/rooms" },
  { name: "admin-guests", path: "/admin/guests" },
  { name: "admin-housekeeping", path: "/admin/housekeeping" },
  { name: "admin-staff", path: "/admin/staff" },
  { name: "admin-concierge", path: "/admin/concierge" },
  { name: "admin-offers", path: "/admin/offers" },
  { name: "admin-reports", path: "/admin/reports" },
  { name: "admin-settings", path: "/admin/settings" },
];

const viewports = [
  { label: "desktop", width: 1440, height: 900 },
  { label: "mobile", width: 390, height: 844 },
];

(async () => {
  const browser = await chromium.launch();
  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();
    for (const r of routes) {
      try {
        await page.goto(BASE + r.path, {
          waitUntil: "networkidle",
          timeout: 30000,
        });
        await page.waitForTimeout(800);
        const file = `${OUT}/${r.name}-${vp.label}.png`;
        await page.screenshot({ path: file, fullPage: true });
        console.log("saved", file);
      } catch (e) {
        console.log("FAIL", r.path, e.message);
      }
    }
    await context.close();
  }
  await browser.close();
  console.log("DONE");
})();
