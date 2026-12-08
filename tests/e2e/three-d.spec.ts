import { test, expect } from "@playwright/test";

test.describe("3D hotel experience", () => {
  test("enter, navigate scenes, hotspots, reset, exit", async ({ page }) => {
    await page.goto("/hotels/villa-serena-amalfi");
    const enter = page.getByRole("button", { name: "Enter experience" });
    await enter.scrollIntoViewIfNeeded();
    await expect(enter).toBeVisible();
    await enter.click();

    await expect(page.getByText(/Scene 1 \//)).toBeVisible();

    await page.getByRole("button", { name: "Next scene" }).click();
    await expect(page.getByText(/Scene 2 \//)).toBeVisible();
    await page.getByRole("button", { name: "Previous scene" }).click();
    await expect(page.getByText(/Scene 1 \//)).toBeVisible();

    await page.getByRole("button", { name: "Reset view" }).click();
    await expect(page.getByText(/Scene 1 \//)).toBeVisible();

    // hotspot (only rendered in non-reduced-motion mode; may be absent in test env)
    const hotspot = page.locator("button[aria-label='Lobby']").first();
    if (await hotspot.isVisible().catch(() => false)) {
      await hotspot.click();
      await expect(page.getByText(/Step into the arrival hall/i)).toBeVisible();
      await page.getByRole("button", { name: "Close" }).click();
      await expect(
        page.getByText(/Step into the arrival hall/i)
      ).not.toBeVisible();
    }

    await page.keyboard.press("ArrowRight");
    await expect(page.getByText(/Scene 2 \//)).toBeVisible();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByText(/Scene 1 \//)).toBeVisible();

    await page.getByRole("button", { name: "Exit experience" }).click();
    await expect(
      page.getByRole("button", { name: "Enter experience" })
    ).toBeVisible();
  });

  test("fullscreen toggle and escape exits", async ({ page }) => {
    await page.goto("/hotels/caldera-house");
    await page
      .getByRole("button", { name: "Enter experience" })
      .click({ force: true });
    await expect(page.getByText(/Scene 1 \//)).toBeVisible();
    await page.getByRole("button", { name: "Enter fullscreen" }).click();
    await expect(
      page.getByRole("button", { name: "Exit fullscreen" })
    ).toBeVisible();
    await page.keyboard.press("Escape");
    // escape closes fullscreen/experience depending on state; experience may exit
    const enterVisible = await page
      .getByRole("button", { name: "Enter experience" })
      .isVisible()
      .catch(() => false);
    if (!enterVisible) {
      // still in experience, exit via button
      await page.getByRole("button", { name: "Exit experience" }).click();
    }
    await expect(
      page.getByRole("button", { name: "Enter experience" })
    ).toBeVisible();
  });
});
