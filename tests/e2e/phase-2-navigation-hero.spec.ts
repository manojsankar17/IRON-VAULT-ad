import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const DESKTOP_MIN_WIDTH = 1280;

const upcomingSectionIds = [
  "about",
  "facilities",
  "programs",
  "trainers",
  "membership",
  "gallery",
  "contact",
] as const;

async function pageWidth(page: Page) {
  return page.viewportSize()?.width ?? 0;
}

async function jumpTo(page: Page, top: number) {
  await page.evaluate(
    (targetTop) =>
      window.scrollTo({ top: targetTop, behavior: "instant" as ScrollBehavior }),
    top,
  );
}

async function waitForDrawerSettled(page: Page) {
  const dialog = page.getByRole("dialog", { name: "Site navigation" });
  await expect
    .poll(() =>
      dialog.evaluate((element) => {
        const transform = getComputedStyle(element).transform;
        if (transform === "none") {
          return true;
        }
        return new DOMMatrixReadOnly(transform).m41 === 0;
      }),
    )
    .toBe(true);
  await expect
    .poll(() =>
      dialog
        .getByRole("link")
        .last()
        .evaluate((element) => getComputedStyle(element).opacity),
    )
    .toBe("1");
}

test.describe("Phase 2 hero and navigation", () => {
  test("hero renders exact heading, supporting copy and CTAs", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(message.text());
      }
    });

    await page.goto("/");

    const hero = page.locator("#home");
    await expect(hero).toBeVisible();

    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toHaveText(
      /^BUILT BY DISCIPLINE\.\s+DEFINED BY STRENGTH\.$/,
    );
    await expect(
      hero.getByText(/IRONVAULT is a fictional premium fitness club/i),
    ).toBeVisible();
    await expect(
      hero.getByRole("link", { name: /explore memberships/i }),
    ).toHaveAttribute("href", "#membership");
    await expect(
      hero.getByRole("link", { name: /book a free trial/i }),
    ).toHaveAttribute("href", "#contact");

    const heroImage = hero.locator("img").first();
    await expect(heroImage).toBeVisible();
    await expect
      .poll(() =>
        heroImage.evaluate((image: HTMLImageElement) => image.complete),
      )
      .toBe(true);

    expect(consoleErrors).toEqual([]);
  });

  test("primary navigation has a destination for every link", async ({
    page,
  }) => {
    await page.goto("/");

    const width = await pageWidth(page);
    let nav = page.getByRole("navigation", {
      name: "Primary navigation",
    });

    if (width < DESKTOP_MIN_WIDTH) {
      await page
        .getByRole("button", { name: "Toggle navigation menu" })
        .click();
      nav = page.getByRole("navigation", { name: "Mobile navigation" });
    }

    const links = nav.getByRole("link");
    await expect(links).toHaveCount(8);

    for (const id of upcomingSectionIds) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    const hrefs = await links.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("href")),
    );
    expect(hrefs).toEqual([
      "#home",
      "#about",
      "#facilities",
      "#programs",
      "#trainers",
      "#membership",
      "#gallery",
      "#contact",
    ]);

    if (width < DESKTOP_MIN_WIDTH) {
      await page.keyboard.press("Escape");
    }
  });

  test("sticky header becomes opaque on scroll", async ({ page }) => {
    await page.goto("/");

    const header = page.locator("header").first();
    await expect(header).toHaveCSS("position", "fixed");
    await expect(header).toHaveAttribute("data-scrolled", "false");

    await jumpTo(page, 420);
    await expect
      .poll(() => header.getAttribute("data-scrolled"), { timeout: 4000 })
      .toBe("true");

    await jumpTo(page, 0);
    await expect
      .poll(() => header.getAttribute("data-scrolled"), { timeout: 4000 })
      .toBe("false");
  });

  test("desktop navigation scrolls and tracks the active section", async ({
    page,
  }) => {
    test.skip((await pageWidth(page)) < DESKTOP_MIN_WIDTH, "desktop layout only");

    await page.goto("/");

    const primary = page.getByRole("navigation", {
      name: "Primary navigation",
    });
    await expect(primary).toBeVisible();

    const homeLink = primary.getByRole("link", { name: "Home", exact: true });
    const galleryLink = primary.getByRole("link", {
      name: "Gallery",
      exact: true,
    });
    const membershipLink = primary.getByRole("link", {
      name: "Membership",
      exact: true,
    });
    const contactLink = primary.getByRole("link", {
      name: "Contact",
      exact: true,
    });

    await expect(homeLink).toHaveAttribute("aria-current", "location");

    await page
      .getByRole("banner")
      .getByRole("link", { name: /join now/i })
      .click();
    await expect(membershipLink).toHaveAttribute("aria-current", "location", {
      timeout: 8000,
    });
    await expect(page.locator("#membership")).toBeInViewport();

    await jumpTo(page, 0);
    await expect(homeLink).toHaveAttribute("aria-current", "location");

    await galleryLink.click();
    await expect(galleryLink).toHaveAttribute("aria-current", "location", {
      timeout: 8000,
    });
    await expect(page).toHaveURL(/#gallery$/);
    await expect(page.locator("#gallery")).toBeInViewport();

    await jumpTo(page, 0);
    await page
      .locator("#home")
      .getByRole("link", { name: /explore memberships/i })
      .click();
    await expect(membershipLink).toHaveAttribute("aria-current", "location", {
      timeout: 8000,
    });
    await expect(page).toHaveURL(/#membership$/);

    await jumpTo(page, 0);
    await page
      .locator("#home")
      .getByRole("link", { name: /book a free trial/i })
      .click();
    await expect(contactLink).toHaveAttribute("aria-current", "location", {
      timeout: 8000,
    });
    await expect(page).toHaveURL(/#contact$/);
  });

  test("mobile drawer is keyboard accessible with focus trap and return", async ({
    page,
  }) => {
    test.skip(
      (await pageWidth(page)) >= DESKTOP_MIN_WIDTH,
      "drawer layout only",
    );

    await page.goto("/");

    const trigger = page.getByRole("button", {
      name: "Toggle navigation menu",
    });
    const dialog = page.getByRole("dialog", { name: "Site navigation" });

    await expect(trigger).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(dialog).toBeHidden();

    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(dialog).toBeVisible();

    const closeButton = dialog.getByRole("button", {
      name: "Close navigation menu",
    });
    await expect(closeButton).toBeFocused();
    await expect
      .poll(() => page.evaluate(() => document.body.style.overflow))
      .toBe("hidden");

    await page.keyboard.press("Shift+Tab");
    await expect(
      dialog.getByRole("link", { name: /join now/i }),
    ).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(closeButton).toBeFocused();

    await waitForDrawerSettled(page);

    const axeResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const serious = axeResults.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? ""),
    );
    expect(serious).toEqual([]);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect
      .poll(() => page.evaluate(() => document.body.style.overflow))
      .toBe("");

    await trigger.click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("link", { name: "Membership", exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#membership$/);
    await expect(page.locator("#membership")).toBeInViewport();

    await trigger.click();
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: "Membership", exact: true }),
    ).toHaveAttribute("aria-current", "location");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("keyboard focus stays visible and skip link targets main", async ({
    page,
  }) => {
    await page.goto("/");

    const skipLink = page.getByRole("link", { name: /skip to main content/i });
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(page.locator("#main-content")).toBeInViewport();
  });

  test("respects reduced motion and remains usable", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: /built by discipline/i }),
    ).toBeVisible();

    if ((await pageWidth(page)) < DESKTOP_MIN_WIDTH) {
      const trigger = page.getByRole("button", {
        name: "Toggle navigation menu",
      });
      await trigger.click();
      const dialog = page.getByRole("dialog", { name: "Site navigation" });
      await expect(dialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    }
  });
});
