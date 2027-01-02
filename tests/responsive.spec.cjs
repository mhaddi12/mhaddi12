const { test, expect } = require("@playwright/test");

for (const [name, width, height] of [
  ["small-phone", 320, 700], ["phone", 390, 844], ["large-phone", 430, 932],
  ["tablet", 768, 1024], ["desktop", 1440, 900],
]) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, hasTouch: width < 600, isMobile: width < 600 });

    async function navigate(page, name) {
      const navigation = page.getByRole("navigation", { name: "Main navigation" });
      if (width <= 620) await page.getByRole("button", { name: "Menu", exact: false }).click();
      await navigation.getByRole("link", { name, exact: true }).click();
    }

    test("work, filtering, case studies, and employment remain usable", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Decline", exact: true }).click();
      await expect(page.getByRole("heading", { name: "Muhammad Haddi.", level: 1 })).toBeVisible();
      await expect(page.getByRole("img", { name: /Portrait of Muhammad Haddi/ })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await navigate(page, "Work");
      await expect(page).toHaveURL(/\/projects$/);
      await expect(page.locator(".project-card")).toHaveCount(8);
      await page.getByRole("button", { name: "Backend & commerce 3" }).click();
      await expect(page.locator(".project-card")).toHaveCount(3);
      await expect(page.getByRole("status").first()).toHaveText("3 projects shown.");
      await page.getByRole("button", { name: "Mobile apps 5" }).click();
      await expect(page.locator(".project-card")).toHaveCount(5);
      await page.getByRole("button", { name: "All projects 8" }).click();
      await page.getByRole("heading", { name: "BasketJot", exact: true }).getByRole("link").click();
      await expect(page).toHaveURL(/\/projects\/basketjot$/);
      await expect(page.getByRole("link", { name: "Open BasketJot" })).toHaveAttribute("href", "https://basketjot.haddidev.xyz/");
      await expect(page.getByRole("link", { name: "BasketJot on Ignlab Launch" })).toHaveAttribute("href", "https://launch.ignlab.net/t/basketjot");
      await expect(page.getByRole("img", { name: "BasketJot on Ignlab Launch" })).toHaveAttribute("src", "https://launch.ignlab.net/badge.php?slug=basketjot");
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", "https://haddidev.xyz/projects/basketjot");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.goBack();
      await page.getByRole("heading", { name: "DD Teck Sellers", exact: true }).getByRole("link").click();
      await expect(page).toHaveURL(/\/projects\/dd-teck-sellers$/);
      await expect(page.getByRole("heading", { name: "My contribution" })).toBeVisible();
      await expect(page.getByText(/matches product variants by SKU/)).toBeVisible();
      await navigate(page, "Experience");
      await expect(page.locator(".full-experience .experience-item")).toHaveCount(6);
      await expect(page.getByRole("heading", { name: "DD Teck Ltd", exact: true })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Main navigation", includeHidden: true }).getByRole("link", { name: "Experience", exact: true, includeHidden: true })).toHaveAttribute("aria-current", "page");
      await navigate(page, "About");
      await expect(page.getByRole("heading", { name: "What I work with" })).toBeVisible();
      await expect(page.locator("a[href='mailto:se.haddi1@gmail.com']").first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      expect(await page.locator("script[src*='adsbygoogle']").count()).toBe(0);
      // Preserve the page width if a creative retains its desktop dimensions.
      await page.locator(".about-intro").evaluate(element => {
        const layout = document.createElement("div");
        layout.className = "article-layout";
        const article = document.createElement("article");
        article.className = "prose";
        const slot = document.createElement("div");
        slot.className = "blog-ad-slot";
        const creative = document.createElement("iframe");
        creative.width = "730";
        creative.height = "90";
        creative.title = "Advertisement size fixture";
        slot.append(creative);
        article.append(slot);
        layout.append(article);
        element.after(layout);
      });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    });

    test("résumé remains readable and printable", async ({ page }) => {
      await page.goto("/");
      await page.getByRole("button", { name: "Decline", exact: true }).click();
      await page.getByRole("link", { name: "View résumé", exact: true }).click();
      await expect(page).toHaveURL(/\/resume$/);
      await expect(page.getByRole("heading", { name: "Education", exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Technical skills", exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "DD Teck Sellers", exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.evaluate(() => { window.print = () => document.body.setAttribute("data-print-requested", "true"); });
      await page.getByRole("button", { name: "Print / save as PDF", exact: true }).click();
      await expect(page.locator("body")).toHaveAttribute("data-print-requested", "true");
      await page.getByRole("link", { name: "Back to portfolio", exact: false }).click();
      await expect(page).toHaveURL(/\/$/);
    });
  });
}

test("the portrait clears the name and introduction at phone widths", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#work .project-card")).toHaveCount(4);
  for (const width of [320, 390, 430, 620, 700]) {
    await page.setViewportSize({width, height: 850});
    const gaps = await page.locator(".hero").evaluate(hero => {
      const name = document.createRange();
      name.selectNodeContents(hero.querySelector("h1").firstChild);
      const photo = hero.querySelector(".print").getBoundingClientRect();
      return [
        photo.top - name.getBoundingClientRect().bottom,
        hero.querySelector(".intro").getBoundingClientRect().top - photo.bottom,
      ];
    });
    expect(Math.min(...gaps), `Name and portrait clearance at ${width}px`).toBeGreaterThan(0);
  }
});

test("mobile navigation returns keyboard focus to the menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Decline", exact: true }).click();
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("Git-published articles appear in the archive, article page, and API", async ({ page, request }) => {
  const slug = "sku-matching-shopify-csv-imports";
  const title = "How to Validate SKU Matches Before a Shopify CSV Import";
  await page.goto("/blog");
  const link = page.getByRole("link", { name: title, exact: true });
  await expect(link).toHaveAttribute("href", "/blog/" + slug);
  await page.goto("/blog/" + slug);
  await expect(page.getByRole("heading", { name: title, level: 1 })).toBeVisible();
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", "https://haddidev.xyz/blog/" + slug);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const index = await request.get("/api/posts");
  expect(index.ok()).toBe(true);
  expect(await index.json()).toEqual(expect.arrayContaining([expect.objectContaining({ slug, title })]));
  const article = await request.get("/api/posts/" + slug);
  expect(article.ok()).toBe(true);
  expect(await article.json()).toMatchObject({ slug, title, published: true });
});
