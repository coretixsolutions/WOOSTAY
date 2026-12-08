import { test, expect } from "@playwright/test";

test.describe("Hotel search", () => {
  test("homepage destination search navigates to results", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Beyond the ordinary/i })
    ).toBeVisible();
    await page.locator("#search-destination").fill("Maldives");
    await page.getByRole("button", { name: "Search stays" }).click();
    await expect(page).toHaveURL(/\/search\?destination=Maldives/);
    await expect(page.getByText("Atoll Bliss")).toBeVisible();
    await expect(page.getByText("Lagoon Villa")).toBeVisible();
    await expect(page.getByText(/2 stays found/i)).toBeVisible();
  });

  test("autocomplete selection fills destination", async ({ page }) => {
    await page.goto("/search");
    const input = page.locator("#search-destination");
    await input.fill("Mald");
    await expect(page.getByRole("option", { name: /Maldives/i })).toBeVisible();
    await page.getByRole("option", { name: /Maldives/i }).click();
    await expect(input).toHaveValue("Maldives");
    await expect(page).toHaveURL(/destination=Maldives/);
    await expect(page.getByText("Atoll Bliss")).toBeVisible();
  });

  test("search by city returns matching hotel", async ({ page }) => {
    await page.goto("/search?destination=Positano");
    await expect(page.getByText("Villa Serena")).toBeVisible();
    await expect(page.getByText("Palazzo Mare")).not.toBeVisible();
    await expect(page.getByText(/1 stay found/i)).toBeVisible();
  });

  test("search by region returns matching hotels", async ({ page }) => {
    await page.goto("/search?destination=Campania");
    await expect(page.getByText("Villa Serena")).toBeVisible();
    await expect(page.getByText("Palazzo Mare")).toBeVisible();
  });

  test("destination with multiple hotels shows all", async ({ page }) => {
    await page.goto("/search?destination=Bali");
    await expect(page.getByText("Jungle Sanctuary Ubud")).toBeVisible();
    await expect(page.getByText("Rice Terrace Villa")).toBeVisible();
    await expect(page.getByText(/2 stays found/i)).toBeVisible();
  });

  test("modify existing search updates results and URL", async ({ page }) => {
    await page.goto("/search?destination=Maldives");
    await expect(page.getByText("Atoll Bliss")).toBeVisible();
    const input = page.locator("#search-destination");
    await input.fill("Kyoto");
    await input.press("Escape");
    await page.getByRole("button", { name: "Search stays" }).click();
    await expect(page).toHaveURL(/destination=Kyoto/);
    await expect(page.getByText("Ryokan Kaze")).toBeVisible();
    await expect(page.getByText("Atoll Bliss")).not.toBeVisible();
  });

  test("apply and clear filters", async ({ page }) => {
    await page.goto("/search?destination=Switzerland");
    await expect(page.getByText(/2 stays found/i)).toBeVisible();
    await page.getByRole("button", { name: /Filters/i }).click();
    await page.locator("#filter-amenity").selectOption("Heli-skiing");
    await expect(page).toHaveURL(/amenity=Heli-skiing/);
    await expect(page.getByText("Peak Resort Davos")).toBeVisible();
    await expect(page.getByText("Alpine Lodge")).not.toBeVisible();
    await page.getByRole("button", { name: "Clear all" }).first().click();
    await expect(page.getByText(/2 stays found/i)).toBeVisible();
  });

  test("open hotel from search results", async ({ page }) => {
    await page.goto("/search?destination=Santorini");
    await page.getByRole("link", { name: /Caldera House/i }).click();
    await expect(page).toHaveURL(/\/hotels\/caldera-house/);
    await expect(
      page.getByRole("heading", { name: "Caldera House", level: 1 })
    ).toBeVisible();
  });

  test("navigate from destination page to its hotels", async ({ page }) => {
    await page.goto("/destinations/kyoto");
    await expect(
      page.getByRole("heading", { name: "Kyoto", exact: true, level: 1 })
    ).toBeVisible();
    await page.getByRole("link", { name: "Explore stays in Kyoto" }).click();
    await expect(page).toHaveURL(/\/search\?destination=Kyoto/);
    await expect(page.getByText("Ryokan Kaze")).toBeVisible();
    await expect(page.getByText("Garden House Kyoto")).toBeVisible();
  });

  test("mobile search interaction", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    // open mobile nav and use Find a stay
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("link", { name: "Find a stay" }).click();
    await expect(page).toHaveURL(/\/search/);
    const input = page.locator("#search-destination");
    await input.fill("Bali");
    await page.getByRole("button", { name: "Search stays" }).click();
    await expect(page).toHaveURL(/destination=Bali/);
    await expect(page.getByText("Jungle Sanctuary Ubud")).toBeVisible();
  });
});
