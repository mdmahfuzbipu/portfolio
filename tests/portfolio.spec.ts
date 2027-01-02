
import { test, expect } from "@playwright/test";

test.describe("Portfolio homepage", () => {
  test("loads successfully with the correct title", async ({
    page,
  }) => {
    const response = await page.goto("/");

    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(
      /Md\. Mahfuz Hossain/
    );

    await expect(
      page.getByRole("main")
    ).toBeVisible();
  });

  test("contains all major portfolio sections", async ({
    page,
  }) => {
    await page.goto("/");

    const sectionIds = [
      "hero",
      "about",
      "education",
      "experience",
      "projects",
      "research",
      "skills",
      "achievements",
      "leadership",
      "contact",
    ];

    for (const id of sectionIds) {
      await expect(
        page.locator(`#${id}`)
      ).toBeAttached();
    }
  });

  test("has no horizontal page overflow", async ({
    page,
  }) => {
    await page.goto("/");

    const hasOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth + 1
      );
    });

    expect(hasOverflow).toBe(false);
  });

  test("provides keyboard skip navigation", async ({
    page,
  }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");

    const skipLink = page.getByRole("link", {
      name: "Skip to main content",
    });

    await expect(skipLink).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/#main-content$/);

    await expect(
      page.locator("#main-content")
    ).toBeFocused();
  });

  test("renders essential content without JavaScript", async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      baseURL,
    });

    try {
      const page = await context.newPage();

      await page.goto("/");

      await expect(
        page.locator("#skills")
      ).toBeVisible();

      await expect(
        page.locator("#research h2")
      ).toBeVisible();

      await expect(
        page.locator("#skills h3").first()
      ).toBeVisible();
    } finally {
      await context.close();
    }
  });
});

test.describe("Portfolio detail pages", () => {
  test("loads the UniVerse project", async ({ page }) => {
    const response = await page.goto(
      "/projects/universe"
    );

    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "UniVerse",
      })
    ).toBeVisible();
  });

  test("loads the cross-dataset research page", async ({
    page,
  }) => {
    const response = await page.goto(
      "/research/cross-dataset-otoscopy"
    );

    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", { level: 1 })
    ).toBeVisible();

    await expect(page).toHaveTitle(
      /Cross-dataset/i
    );
  });

  test("returns 404 for an invalid project", async ({
    page,
  }) => {
    const response = await page.goto(
      "/projects/invalid-project"
    );

    expect(response?.status()).toBe(404);
  });

  test("returns 404 for an invalid research page", async ({
    page,
  }) => {
    const response = await page.goto(
      "/research/invalid-research"
    );

    expect(response?.status()).toBe(404);
  });
});

test.describe("SEO infrastructure", () => {
  test("serves robots.txt", async ({ request }) => {
    const response = await request.get("/robots.txt");

    expect(response.ok()).toBeTruthy();

    expect(await response.text()).toContain(
      "User-Agent"
    );
  });

  test("serves the sitemap", async ({ request }) => {
    const response = await request.get("/sitemap.xml");

    expect(response.ok()).toBeTruthy();
  });

  test("generates an Open Graph image", async ({
    request,
  }) => {
    const response = await request.get(
      "/opengraph-image"
    );

    expect(response.ok()).toBeTruthy();

    expect(
      response.headers()["content-type"]
    ).toContain("image/png");
  });

  test("generates a Twitter image", async ({
    request,
  }) => {
    const response = await request.get(
      "/twitter-image"
    );

    expect(response.ok()).toBeTruthy();

    expect(
      response.headers()["content-type"]
    ).toContain("image/png");
  });
});
