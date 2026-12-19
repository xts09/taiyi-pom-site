import { expect, test } from "@playwright/test";
import { applicationNavigationEntries } from "../../src/data/applicationNavigation.ts";
import {
  getSitemapLanguageOptions,
  getSitemapReleasedSourcePaths,
} from "../../src/i18n/releaseManifest.ts";

const readFocusStyle = (element: HTMLElement) => {
  const style = window.getComputedStyle(element);

  return {
    boxShadow: style.boxShadow,
    outlineColor: style.outlineColor,
    outlineStyle: style.outlineStyle,
    outlineWidth: Number.parseFloat(style.outlineWidth),
  };
};

test("shared controls expose visible focus in normal and forced-colors modes", async ({
  page,
}) => {
  await page.goto("/contact");

  const company = page.getByLabel("Company");
  await company.focus();
  const fieldFocus = await company.evaluate(readFocusStyle);

  expect(fieldFocus.outlineStyle).not.toBe("none");
  expect(fieldFocus.outlineWidth).toBeGreaterThanOrEqual(2);
  expect(fieldFocus.boxShadow).not.toBe("none");

  await page.emulateMedia({ forcedColors: "active" });
  const submit = page.getByRole("button", {
    name: "Submit Project Requirements",
  });
  await submit.focus();
  const forcedFocus = await submit.evaluate(readFocusStyle);

  expect(forcedFocus.outlineStyle).not.toBe("none");
  expect(forcedFocus.outlineWidth).toBeGreaterThanOrEqual(2);
  expect(forcedFocus.outlineColor).not.toBe("rgba(0, 0, 0, 0)");
});

test("secondary section navigation preserves fragment and focus semantics", async ({
  page,
}) => {
  await page.goto("/products/categories/pom");

  const gradesTab = page
    .locator('[data-slot="secondary-section-tab"]')
    .filter({ hasText: "Grades" })
    .first();
  await gradesTab.focus();
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/#pom-grades$/);
  await expect(page.locator("#pom-grades")).toBeFocused();
  await expect(gradesTab).toHaveAttribute("aria-current", "location");
});

test("Chinese FAQ questions keep independent answers when filtered", async ({ page }) => {
  await page.goto("/zh/resources/faq");
  const first = page.getByRole("button", { name: "什么是改性 POM？" });
  const second = page.getByRole("button", { name: "如何选择 POM 牌号？" });
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(second).toHaveAttribute("aria-expanded", "false");
  const panelId = await second.getAttribute("aria-controls");
  const panel = page.locator(`[id="${panelId}"]`);
  await expect(panel).toHaveCount(1);
  await second.click();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toBeVisible();
  await page.locator("#resource-faq-search").fill("如何选择 POM 牌号");
  await expect(first).toHaveCount(0);
  await expect(second).toHaveAttribute("aria-controls", panelId!);
  await expect(panel).toBeVisible();
  await second.click();
  await expect(panel).toBeHidden();
  await page.locator("#resource-faq-search").clear();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(second).toHaveAttribute("aria-expanded", "false");
});

test("mobile show-more controls a real region and retains keyboard focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zh/applications/electronics");

  const toggle = page.locator("#application-material-directions .application-expandable-toggle");
  const controlledId = await toggle.getAttribute("aria-controls");

  expect(controlledId).toBeTruthy();
  expect(controlledId).toBe("application-material-directions-additional");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  const region = page.locator(`#${controlledId}`);
  const firstAdditionalItem = region.locator(":scope > *").first();
  await expect(firstAdditionalItem).toBeHidden();
  expect(
    await toggle.evaluate((button, id) => {
      const controlled = document.getElementById(String(id));
      return controlled?.parentElement === button.parentElement;
    }, controlledId),
  ).toBe(true);

  await toggle.focus();
  await page.keyboard.press("Enter");

  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(toggle).toContainText("收起候选材料");
  await expect(firstAdditionalItem).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  await page.keyboard.press("Enter");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(firstAdditionalItem).toBeHidden();
});

test("Header application navigation is stable on dark and light surfaces", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  for (const [path, overHero] of [
    ["/", true],
    ["/products", false],
  ] as const) {
    await page.goto(path);

    const header = page.locator("header.site-header");
    if (overHero) {
      await expect(header).toHaveClass(/site-header--over-hero/);
    } else {
      await expect(header).not.toHaveClass(/site-header--over-hero/);
    }

    const trigger = header.getByRole("button", { name: "Applications", exact: true });
    await trigger.focus();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("Enter");
    const applicationMenu = page.locator(".header-menu-grid--applications");
    await expect(applicationMenu).toBeVisible();
    const industryLinks = applicationMenu.locator(".header-menu-group").first().getByRole("link");
    await expect(industryLinks).toHaveCount(applicationNavigationEntries.length);
    for (const entry of applicationNavigationEntries) {
      await expect(applicationMenu.locator(`a[href="/applications/${entry.slug}"]`)).toBeVisible();
    }
    await page.keyboard.press("ArrowDown");
    await expect.poll(() => applicationMenu.evaluate(element => element.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(applicationMenu).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await expect(header.locator(".header-company-tools .nav-data-label")).toHaveText("Find TDS");
  }
});

test("runtime sitemap contains every released locale URL once and no fragments", async ({
  request,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);

  const xml = await response.text();
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, location]) => location,
  );
  const sitemapPaths = locations.map((location) => {
    const url = new URL(location);
    return `${url.pathname}${url.search}${url.hash}`;
  });
  const releasedLocalePaths = getSitemapReleasedSourcePaths().flatMap(
    (sourcePath) =>
      getSitemapLanguageOptions(sourcePath).map(({ href }) => href),
  );

  expect(new Set(locations).size).toBe(locations.length);
  expect(locations.every((location) => new URL(location).hash === "")).toBe(
    true,
  );
  for (const releasedLocalePath of releasedLocalePaths) {
    expect(sitemapPaths.filter((path) => path === releasedLocalePath)).toHaveLength(
      1,
    );
  }
});
