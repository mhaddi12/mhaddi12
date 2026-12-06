const { test, expect } = require("@playwright/test");

for (const [name, viewport, isMobile] of [
  ["small-phone", { width: 320, height: 700 }, true],
  ["iphone-size", { width: 390, height: 844 }, true],
  ["large-phone", { width: 430, height: 932 }, true],
  ["tablet", { width: 768, height: 1024 }, false],
  ["desktop", { width: 1440, height: 900 }, false],
]) {
  test.describe(name, () => {
    test.use({ viewport, hasTouch: isMobile, isMobile });
    test("homepage has no horizontal overflow and core interactions work", async ({ page }) => {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "Decline", exact: true }).click();
      await expect(page.locator(".px-hero h1")).toBeVisible();
      await expect(page.locator(".px-film-image[data-shot=portrait] img")).toBeVisible();
      await expect(page.getByRole("link", { name: "Intro", exact: true })).toHaveAttribute("aria-current", "location");
      await page.evaluate(() => {
        const work = document.querySelector("#film-work").getBoundingClientRect();
        const stage = document.querySelector(".px-film-stage");
        window.scrollTo({ top: scrollY + work.top - stage.clientHeight * .46, behavior: "instant" });
      });
      await expect.poll(async () => {
        const opacity = await page.locator(".px-film-image[data-shot=desk]").evaluate((layer) => Number(getComputedStyle(layer).opacity));
        return opacity > .05 && opacity < .95;
      }).toBe(true);
      await page.getByRole("link", { name: "Work", exact: true }).click();
      await expect(page.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "location");
      await expect(page.locator(".px-film")).toHaveAttribute("data-scene", "film-work");
      await expect(page.locator(".px-film-image[data-shot=desk]")).toHaveCSS("opacity", "1");
      const chapters = page.getByRole("navigation", { name: "Portfolio chapters" });
      await chapters.getByRole("link", { name: "Experience", exact: true }).click();
      await expect(page.locator(".px-film")).toHaveAttribute("data-scene", "film-experience");
      await chapters.getByRole("link", { name: "Contact", exact: true }).click();
      await expect(page.locator(".px-film")).toHaveAttribute("data-scene", "film-contact");
      await expect(page.locator("#film-contact a[href^='mailto:']")).toBeVisible();
      await page.locator(".px-film-next").click();
      await page.getByRole("button", { name: "Next project", exact: true }).click();
      await expect.poll(() => page.locator(".px-projects").evaluate((rail) => rail.scrollLeft)).toBeGreaterThan(0);
      await expect(page.getByRole("button", { name: "Backend", exact: true })).toBeVisible();
      await page.getByRole("button", { name: "Backend", exact: true }).click();
      await expect(page.getByRole("button", { name: "Backend", exact: true })).toHaveAttribute("aria-pressed", "true");
      await page.getByRole("button", { name: "All", exact: false }).click();
      await page.locator("#services").scrollIntoViewIfNeeded();
      await expect(page.locator(".px-service")).toHaveCount(3);
      await page.locator("#contact").scrollIntoViewIfNeeded();
      const dimensions = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client + 1);
      await page.screenshot({ path: `test-results/${name}.png`, fullPage: true });
    });
    test("navigation remains usable", async ({ page }) => {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      const burger = page.locator(".px-nav .burger");
      if (viewport.width <= 820) {
        await expect(burger).toBeVisible();
        await burger.click();
        await expect(page.locator(".px-nav .nav-links")).toHaveClass(/open/);
        await page.locator(".px-nav .nav-links a[href='/#projects']").click();
        await expect(page.locator(".px-nav .nav-links")).not.toHaveClass(/open/);
      } else {
        await expect(page.locator(".px-nav .nav-links")).toBeVisible();
      }
    });
  });
}
