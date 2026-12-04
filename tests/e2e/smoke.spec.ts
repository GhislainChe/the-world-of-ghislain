import { expect, test } from "@playwright/test";

function contrastRatio(foreground: string, background: string) {
  const luminance = (color: string) => {
    const channels = color.match(/\d+/g)?.slice(0, 3).map(Number);
    if (!channels || channels.length !== 3)
      throw new Error(`Invalid color: ${color}`);
    const [red, green, blue] = channels.map((channel) => {
      const value = channel / 255;
      return value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const values = [luminance(foreground), luminance(background)].sort(
    (first, second) => second - first,
  );
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("home renders responsively without overflow or browser errors", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  const fontRequests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (request.resourceType() === "font") fontRequests.push(request.url());
  });
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  const viewports = [
    { width: 1440, height: 900 },
    { width: 1366, height: 768 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 },
  ];
  await page.setViewportSize(viewports[0]);
  await page.goto("/");
  await expect(page).toHaveTitle("The World of Ghislain");
  await expect(page.getByRole("heading", { name: "ghislain" })).toBeVisible();
  await expect(
    page.getByText("I build what people use and feel.").first(),
  ).toBeVisible();
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await skipLink.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await page.evaluate(() => document.fonts.ready);
  const fontStatus = await page.evaluate(() => ({
    heading: getComputedStyle(document.querySelector("h1")!).fontFamily,
    tagline: getComputedStyle(document.querySelector(".home-tagline")!)
      .fontFamily,
    body: getComputedStyle(document.body).fontFamily,
    mono: getComputedStyle(document.querySelector(".home-eyebrow")!).fontFamily,
    loaded: [...document.fonts].filter((font) => font.status === "loaded")
      .length,
  }));
  expect(fontStatus.heading).toContain("spaceGrotesk");
  expect(fontStatus.tagline).toContain("instrumentSerif");
  expect(fontStatus.body).toContain("inter");
  expect(fontStatus.mono).toContain("jetBrainsMono");
  expect(fontStatus.loaded).toBeGreaterThanOrEqual(4);
  expect(fontRequests).toHaveLength(4);
  expect(
    fontRequests.every(
      (url) => new URL(url).origin === "http://127.0.0.1:3100",
    ),
  ).toBe(true);
  await page.screenshot({ path: testInfo.outputPath("desktop.png") });

  const themes = await page.evaluate(() => {
    const section = document.querySelector(".home-card")!;
    section.setAttribute("data-theme", "dark");
    const dark = getComputedStyle(section).backgroundColor;
    section.setAttribute("data-theme", "light");
    const light = getComputedStyle(section).backgroundColor;
    section.removeAttribute("data-theme");
    return { dark, light };
  });
  expect(themes.dark).toBe("rgb(25, 25, 29)");
  expect(themes.light).toBe("rgb(255, 255, 255)");
  const darkSection = await page.evaluate(() => {
    const section = document.createElement("section");
    section.className = "layout-section";
    section.dataset.theme = "dark";
    document.body.append(section);
    const styles = getComputedStyle(section);
    const result = {
      background: styles.backgroundColor,
      foreground: styles.color,
    };
    section.remove();
    return result;
  });
  expect(darkSection).toEqual({
    background: "rgb(11, 11, 15)",
    foreground: "rgb(245, 243, 238)",
  });

  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    const tokens = await page.evaluate(() => {
      const resolvePair = (foreground: string, background: string) => {
        const probe = document.createElement("span");
        probe.style.color = `var(${foreground})`;
        probe.style.backgroundColor = `var(${background})`;
        document.body.append(probe);
        const styles = getComputedStyle(probe);
        const pair = {
          foreground: styles.color,
          background: styles.backgroundColor,
        };
        probe.remove();
        return pair;
      };
      return {
        primary: resolvePair("--foreground", "--background"),
        muted: resolvePair("--text-muted", "--background"),
        action: resolvePair("--action-foreground", "--action"),
      };
    });
    expect(
      contrastRatio(tokens.primary.foreground, tokens.primary.background),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(tokens.muted.foreground, tokens.muted.background),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(tokens.action.foreground, tokens.action.background),
    ).toBeGreaterThanOrEqual(4.5);
  }

  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  expect(
    await page
      .locator("h1")
      .evaluate((heading) => getComputedStyle(heading).animationDuration),
  ).toBe("1e-05s");

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    const container = await page.evaluate(() => {
      const probe = document.createElement("div");
      probe.className = "layout-container";
      probe.dataset.width = "wide";
      document.body.append(probe);
      const styles = getComputedStyle(probe);
      const result = {
        width: probe.getBoundingClientRect().width,
        gutter: Number.parseFloat(styles.paddingInlineStart),
      };
      probe.remove();
      return result;
    });
    expect(container.width).toBeLessThanOrEqual(viewport.width);
    expect(container.gutter).toBeGreaterThan(0);
    const dimensions = await page.evaluate(() => ({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth,
      overflowing: [...document.querySelectorAll("body *")]
        .map((element) => ({
          tag: element.tagName,
          className: (element as HTMLElement).className,
          right: Math.round(element.getBoundingClientRect().right),
          width: Math.round(element.getBoundingClientRect().width),
        }))
        .filter((element) => element.right > innerWidth),
    }));
    expect(
      dimensions.document <= dimensions.viewport,
      `horizontal overflow at ${viewport.width}x${viewport.height}: ${JSON.stringify(dimensions)}`,
    ).toBe(true);
  }
  await page.screenshot({ path: testInfo.outputPath("small-mobile.png") });
  expect(errors).toEqual([]);
});

test("unknown route displays not found", async ({ page }) => {
  await page.goto("/missing-stage-page");
  await expect(page.getByText("This page isn’t here yet.")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Back to the beginning" }),
  ).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Back to the beginning" }),
  ).toBeFocused();
});
