import { test } from "@playwright/test";
import fs from "fs";

const hotels = [
  "villa-serena-amalfi",
  "palazzo-mare",
  "ryokan-kaze",
  "garden-house-kyoto",
  "atoll-bliss",
  "lagoon-villa-maldives",
  "alpine-lodge-graubunden",
  "peak-resort-davos",
  "caldera-house",
  "aegean-retreat",
  "jungle-sanctuary-ubud",
  "rice-terrace-villa",
];

test("capture 3D experience screenshots", async ({ page }) => {
  test.setTimeout(300000);
  fs.mkdirSync("docs/visual-qa/3d-diversity", { recursive: true });
  for (const slug of hotels) {
    await page.goto(`http://localhost:3002/hotels/${slug}`, {
      waitUntil: "domcontentloaded",
    });
    await page.waitForTimeout(1500);
    const enterBtn = page.getByRole("button", { name: "Enter experience" });
    await enterBtn.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await enterBtn.click();
    await page.waitForTimeout(1200);
    await page.screenshot({
      path: `docs/visual-qa/3d-diversity/${slug}-arrival.png`,
      fullPage: false,
    });
    const nextBtn = page.getByRole("button", { name: "Next scene" });
    for (let i = 1; i < 5; i++) {
      await nextBtn.click();
      await page.waitForTimeout(800);
      await page.screenshot({
        path: `docs/visual-qa/3d-diversity/${slug}-scene${i + 1}.png`,
        fullPage: false,
      });
    }
    await page.getByRole("button", { name: "Exit experience" }).click();
    await page.waitForTimeout(300);
  }
});
