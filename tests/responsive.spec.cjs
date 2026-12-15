const { test, expect } = require("@playwright/test");

for (const [name, width, height] of [
  ["small-phone", 320, 700],
  ["phone", 390, 844],
  ["large-phone", 430, 932],
  ["tablet", 768, 1024],
  ["desktop", 1440, 900],
]) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, hasTouch: width < 600, isMobile: width < 600 });

    test("portfolio navigation, employment and case studies work", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Decline", exact: true }).click();
      await expect(page.getByRole("heading", { name: "Muhammad Haddi", level: 1 })).toBeVisible();
      await expect(page.getByRole("img", { name: /Portrait of Muhammad Haddi/ })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      const navigation = page.getByRole("navigation", { name: "Main navigation" });
      const companyTiles = page.locator(".pf-employment-cards .pf-tile");
      const logos = companyTiles.locator(".pf-company-logo img");
      await expect(companyTiles).toHaveCount(6);
      await expect(logos).toHaveCount(6);
      await companyTiles.getByText("DD Teck Ltd", { exact: true }).click();
      await expect(page).toHaveURL(/\/employment#dd-teck-ltd$/);
      await expect(page.getByRole("heading", { name: "DD Teck Ltd" })).toBeVisible();
      await expect(page.getByText(/DD Teck seller portal/)).toBeVisible();
      await expect(page.locator(".pf-employment-list .pf-company-logo img")).toHaveCount(6);
      await expect(navigation.getByRole("link", { name: "Employment" })).toHaveAttribute("aria-current", "page");
      await expect(page.getByRole("heading", { name: "Omnisoft" })).toBeVisible();
      await navigation.getByRole("link", { name: "Projects" }).click();
      await expect(page).toHaveURL(/\/projects$/);
      await expect(page.locator(".pf-project-tile")).toHaveCount(7);
      await page.getByRole("link", { name: /DD Teck Sellers/ }).click();
      await expect(page).toHaveURL(/\/projects\/dd-teck-sellers$/);
      await expect(page.getByRole("heading", { name: "DD Teck Sellers" })).toBeVisible();
      await expect(page.getByRole("img", { name: "DD Teck logo" })).toBeVisible();
      await expect(page.getByText(/The Shopify CSV import previews changes/)).toBeVisible();
      await navigation.getByRole("link", { name: "Projects" }).click();
      await page.getByRole("link", { name: /Optima CRM Mobile/ }).click();
      await expect(page).toHaveURL(/\/projects\/optima-crm-mobile$/);
      await expect(page.getByRole("heading", { name: "Outcome" })).toBeVisible();
      await expect(page.getByRole("img", { name: /Illustrated interface/ })).toBeVisible();
      await navigation.getByRole("link", { name: "About" }).click();
      await expect(page.getByRole("heading", { name: "Skills" })).toBeVisible();
      await expect(page.locator("footer a[href^='mailto:']").first()).toHaveAttribute("href", /^mailto:/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    });

    test("the résumé stays readable and printable", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Decline", exact: true }).click();
      await page.getByRole("link", { name: "View résumé" }).click();
      await expect(page).toHaveURL(/\/resume$/);
      await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Technical skills" })).toBeVisible();
      await expect(page.getByText("DD Teck Sellers", { exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.evaluate(() => { window.print = () => document.body.setAttribute("data-print-requested", "true"); });
      await page.getByRole("button", { name: "Print or save PDF" }).click();
      await expect(page.locator("body")).toHaveAttribute("data-print-requested", "true");
      await page.getByRole("link", { name: "Portfolio" }).click();
      await expect(page).toHaveURL(/\/$/);
    });
  });
}
