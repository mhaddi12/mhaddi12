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

    test("portfolio sections, project details, and contact work", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Decline", exact: true }).click();
      await expect(page.getByRole("heading", { name: "Muhammad Haddi", level: 1 })).toBeVisible();
      await expect(page.getByRole("img", { name: /Portrait of Muhammad Haddi/ })).toBeVisible();
      const navigation = page.getByRole("navigation", { name: "Main navigation" });
      await navigation.getByRole("link", { name: "Experience" }).click();
      await expect(page).toHaveURL(/#experience$/);
      await expect(page.getByRole("heading", { name: "Omnisoft" })).toBeVisible();
      await navigation.getByRole("link", { name: "Projects" }).click();
      const project = page.locator(".cv-project").filter({ has: page.getByRole("heading", { name: "Optima CRM Mobile" }) });
      await project.getByText("Case study", { exact: true }).click();
      await expect(project.getByText("Outcome", { exact: true })).toBeVisible();
      await navigation.getByRole("link", { name: "Contact" }).click();
      await expect(page.getByRole("link", { name: "Email Muhammad" })).toHaveAttribute("href", /^mailto:/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    });

    test("the résumé is readable and printable", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Decline", exact: true }).click();
      await page.getByRole("link", { name: "View résumé" }).click();
      await expect(page).toHaveURL(/\/resume$/);
      await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Technical skills" })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.evaluate(() => { window.print = () => document.body.setAttribute("data-print-requested", "true"); });
      await page.getByRole("button", { name: "Print or save PDF" }).click();
      await expect(page.locator("body")).toHaveAttribute("data-print-requested", "true");
      await page.getByRole("link", { name: "Portfolio" }).click();
      await expect(page).toHaveURL(/\/$/);
    });
  });
}
