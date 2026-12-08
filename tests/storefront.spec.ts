import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("search, categories and sorting produce real results", async ({
  page,
}) => {
  await page.goto("/shop");
  await expect(page.locator(".shop-grid .product-card")).toHaveCount(9);
  await page
    .getByRole("button", { name: "Signature coffee", exact: true })
    .click();
  await expect(page.locator(".shop-grid .product-card")).toHaveCount(3);
  await page.getByLabel("Sort products").selectOption("low");
  await expect(page.locator(".shop-grid h3").first()).toHaveText(
    "Signature Espresso",
  );
  await page.getByLabel("Search products").fill("vanilla");
  await expect(page.locator(".shop-grid .product-card")).toHaveCount(1);
  await page.getByLabel("Search products").fill("not-a-product");
  await expect(
    page.getByRole("heading", { name: "Not on the menu. Yet." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear all filters" }).click();
  await expect(page.locator(".shop-grid .product-card")).toHaveCount(9);
});
test("favorites persist and language switches into full RTL", async ({
  page,
}) => {
  await page.goto("/shop");
  await page.getByRole("button", { name: "Save to favorites" }).first().click();
  await page.goto("/favorites");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.reload();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Switch to Arabic" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(
    page.getByRole("heading", { name: "لاتيه إسباني مثلج" }),
  ).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await page.getByRole("button", { name: "إزالة من المفضلة" }).click();
  await expect(
    page.getByRole("heading", { name: "احتفظ بما تحب هنا." }),
  ).toBeVisible();
});
test("customized product, cart persistence, quantities, discount and demo checkout", async ({
  page,
}) => {
  await page.goto("/shop");
  await page.getByRole("button", { name: "A closer look" }).first().click();
  const modal = page.getByRole("dialog");
  await expect(modal).toBeVisible();
  await modal.getByLabel("Large").check();
  await modal.getByLabel("Oat milk").check();
  await modal.getByRole("button", { name: "Increase quantity" }).click();
  await modal.getByRole("button", { name: /Add to bag/ }).click();
  await page.keyboard.press("Escape");
  await expect(modal).not.toBeVisible();
  await page.getByRole("button", { name: "Shopping bag, 2 items" }).click();
  await expect(page.locator(".summary-row.total")).toContainText("72");
  await page.getByLabel("A little perk?").fill("invalid");
  await page.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByLabel("A little perk?").fill("MOMENTS10");
  await page.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(page.locator(".summary-row.total")).toContainText("64.8");
  await page.keyboard.press("Escape");
  await page.reload();
  await page.goto("/cart");
  await expect(page.locator(".cart-line")).toHaveCount(1);
  await expect(page.locator(".summary-row.total")).toContainText("64.8");
  await page.getByRole("button", { name: "Decrease quantity" }).click();
  await expect(page.locator(".summary-row.total")).toContainText("32.4");
  await page.getByRole("link", { name: "Continue to demo checkout" }).click();
  await page.getByLabel("First name (a nickname is fine)").fill("Alex");
  await page.getByRole("button", { name: "Complete demo checkout" }).click();
  await expect(
    page.getByText("No order was sent. No payment was taken."),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Shopping bag, 0 items" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Room for something lovely." }),
  ).toBeVisible();
});
test("offers, contact confirmation, recent products and custom 404", async ({
  page,
}) => {
  await page.goto("/offers");
  await page.getByRole("button", { name: "Make it mine" }).click();
  await expect(
    page.getByRole("button", { name: "Perk applied" }),
  ).toBeVisible();
  await page.goto("/product/butter-croissant");
  await expect(
    page.getByRole("heading", { name: "Butter Croissant", exact: true }),
  ).toBeVisible();
  await page.goto("/shop");
  await expect(page.locator(".recent-section .product-card")).toHaveCount(1);
  await page.goto("/contact");
  await page.getByLabel("Your name or nickname").fill("Friend");
  await page
    .getByLabel("Your sample message")
    .fill("A sample hello to the cafe.");
  await page
    .getByRole("button", { name: "Preview message confirmation" })
    .click();
  await expect(
    page.getByText(
      "Your demo message is complete. Nothing was sent or stored.",
    ),
  ).toBeVisible();
  await page.goto("/not-a-real-route");
  await expect(
    page.getByRole("heading", { name: "This cup is empty." }),
  ).toBeVisible();
  await page.goto("/product/unknown");
  await expect(
    page.getByRole("heading", { name: "This cup is empty." }),
  ).toBeVisible();
});
test("mobile navigation and cart keyboard dismissal work", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /The Menu/ })
    .click();
  await expect(page).toHaveURL(/\/shop/);
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(
    page.getByRole("heading", { name: "What’s your little craving?" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Add Iced Spanish Latte to bag", exact: true })
    .click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("button", { name: /Bag/ })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
for (const width of [320, 390, 768, 1440])
  for (const lang of ["en", "ar"])
    test(`all routes fit ${width}px ${lang}`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
      await page.addInitScript((lang) => {
        localStorage.setItem("mada-lang", JSON.stringify(lang));
      }, lang);
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      for (const path of [
        "/",
        "/shop",
        "/product/iced-spanish-latte",
        "/chocolate",
        "/offers",
        "/favorites",
        "/cart",
        "/checkout",
        "/about",
        "/contact",
        "/404",
      ]) {
        await page.goto(path);
        await page.locator("main h1,main h2").first().waitFor();
        await page.evaluate(() => document.fonts.ready);
        const dimensions = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          client: document.documentElement.clientWidth,
        }));
        expect(dimensions.scroll, `${path} overflows`).toBeLessThanOrEqual(
          dimensions.client + 1,
        );
        if (path === "/")
          await page.screenshot({
            path: `test-results/home-${width}-${lang}.png`,
            fullPage: true,
          });
      }
      expect(errors).toEqual([]);
    });
test("core pages and dialogs meet accessibility checks", async ({ page }) => {
  for (const path of [
    "/",
    "/shop",
    "/product/iced-spanish-latte",
    "/contact",
    "/offers",
    "/about",
  ]) {
    await page.goto(path);
    await page.locator("main h1").waitFor();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
      path,
    ).toEqual([]);
  }
  await page.goto("/shop");
  await page.getByRole("button", { name: "A closer look" }).first().click();
  const quick = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    quick.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
});

test("normal motion reveals cards and modal focus stays contained", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator("#favourites").scrollIntoViewIfNeeded();
  await expect(page.locator("#favourites .product-card").first()).toHaveCSS(
    "opacity",
    "1",
  );
  await page
    .locator("#favourites")
    .getByRole("button", { name: "A closer look" })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press("Tab");
    expect(
      await dialog.evaluate((el) => el.contains(document.activeElement)),
    ).toBeTruthy();
  }
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});
test("invalid persisted data is ignored without breaking the app", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "mada-cart",
      JSON.stringify([{ id: "unknown", quantity: -1 }]),
    );
    localStorage.setItem("mada-favorites", "not json");
    localStorage.setItem("mada-recent", JSON.stringify({ bad: true }));
  });
  await page.goto("/cart");
  await expect(
    page.getByRole("heading", { name: "Room for something lovely." }),
  ).toBeVisible();
  await page.goto("/favorites");
  await expect(
    page.getByRole("heading", { name: "Keep a little love here." }),
  ).toBeVisible();
});

test("mobile shopping drawer, cart and checkout meet accessibility checks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/shop");
  await page
    .locator(".shop-grid")
    .getByRole("button", { name: "Add Iced Spanish Latte to bag", exact: true })
    .click();
  await page.getByRole("button", { name: "Shopping bag, 1 items" }).click();
  const drawer = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(drawer.violations).toEqual([]);
  await page.keyboard.press("Escape");
  for (const path of ["/cart", "/checkout"]) {
    await page.goto(path);
    await page.locator("main h1").waitFor();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations, path).toEqual([]);
  }
});
