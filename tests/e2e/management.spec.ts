import { test, expect } from "@playwright/test";

test.describe("Management journey", () => {
  test("admin overview loads", async ({ page }) => {
    await page.goto("/admin");
    await expect(
      page.getByRole("heading", { name: /Overview/i })
    ).toBeVisible();
  });

  test("reservations check-in and check-out", async ({ page, request }) => {
    // Reset a known reservation to a deterministic starting state so the
    // test does not depend on in-memory mutations from earlier tests.
    await request.patch("/api/reservations/res-002", {
      data: { status: "Confirmed" },
    });
    await page.goto("/admin/reservations/res-002");
    await expect(
      page.getByRole("heading", { name: /Reservation res-002/i })
    ).toBeVisible();
    await page.getByRole("button", { name: "Check in" }).click({ force: true });
    await expect(page.getByText("CheckedIn")).toBeVisible();
    await page
      .getByRole("button", { name: "Check out" })
      .click({ force: true });
    await expect(page.getByText("CheckedOut")).toBeVisible();
  });

  test("housekeeping status update", async ({ page }) => {
    await page.goto("/admin/housekeeping");
    await expect(
      page.getByRole("heading", { name: /Housekeeping dashboard/i })
    ).toBeVisible();
    const select = page.locator("select").first();
    const initial = await select.inputValue();
    const next = initial === "Clean" ? "Dirty" : "Clean";
    await select.selectOption(next);
    await expect(select).toHaveValue(next);
    // verify a status pill reflects the new value somewhere on the page
    await expect(page.getByText(next).first()).toBeVisible();
  });

  test("concierge requests visible and updatable", async ({ page }) => {
    await page.goto("/admin/concierge");
    await expect(
      page.getByRole("heading", { name: /Concierge/i })
    ).toBeVisible();
    // may be empty in fresh server; just ensure page loads
    const selects = page.locator("select");
    const count = await selects.count();
    if (count > 0) {
      await selects.first().selectOption("InProgress");
      await expect(page.locator("select").first()).toHaveValue("InProgress");
    }
  });
});
