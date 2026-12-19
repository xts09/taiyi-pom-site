import { expect, test } from "@playwright/test";

test("a scoped adjustment can lead to a comparison across POM series", async ({ page }) => {
  const path = "/products/categories/wear-resistant-low-friction-pom-compound";
  await page.goto(path);
  await page.locator("[data-filter-open]").click();
  const modal = page.locator("dialog[open]");
  await modal.locator('[name="hdt"]').fill("100");
  await modal.locator('[name="tensile"]').fill("100");
  const suggestion = modal.locator('[data-adjust="tensile"]');
  await expect(suggestion).toContainText("80 MPa");
  await suggestion.click();
  await expect(modal.locator('[name="hdt"]')).toHaveValue("100");
  await expect(modal.locator("tbody tr")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await page.locator("[data-compare-open]").click();
  const third = modal.locator("select").nth(2);
  await expect(third.locator('option', { hasText: "EAG130" })).toHaveCount(0);
  await third.selectOption({ label: "EGH402H" });
  await expect(modal.locator("tbody tr").filter({ hasText: "Glass fiber content" })).toContainText("20");
  await expect(modal.locator("[data-grade-review]")).toHaveAttribute("href", /EGH402H/);
  await page.goto("about:blank");
  await page.goto(path + "#compare=EGH402H&compare=ETM270H");
  await expect(modal.locator("thead th").nth(1)).toHaveText("EGH402H");
});

test("restore a filtered list and maintain independent local favorites and history", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zh/products/categories/pa6-compound");
  await page.locator("[data-filter-open]").click();
  const modal = page.locator("dialog[open]");
  const tensile = modal.locator('[name="tensile"]');
  await tensile.fill("100");
  const row = modal.locator("tbody tr").last();
  await row.locator("input").check();
  const detail = row.locator("[data-filter-detail]");
  const grade = await detail.getAttribute("data-filter-detail");
  const offset = () => modal.getByRole("region").evaluate((node) => node.scrollTop);
  const position = await offset();
  expect(position).toBeGreaterThan(0);
  await detail.click();
  await page.locator(`[data-save-grade="${grade}"]`).first().click();
  await page.goBack();
  await expect(tensile).toHaveValue("100");
  await expect(row.locator("input")).toBeChecked();
  await expect.poll(offset).toBe(position);
  await page.keyboard.press("Escape");
  await page.reload();
  await page.locator("[data-grade-library]").click();
  const saved = modal.locator('[data-grade-list="saved"]');
  const recent = modal.locator('[data-grade-list="recent"]');
  await expect(recent.locator("a")).toHaveText(grade!);
  await recent.getByText("清空记录").click();
  await expect(recent.locator("a")).toHaveCount(0);
  await expect(saved.locator("a")).toHaveText(grade!);
  await saved.locator("button").click();
  await expect(saved.locator("a")).toHaveCount(0);
});

test("request the individual TDS for the second comparison column", async ({ page }) => {
  await page.goto("/products/categories/wear-resistant-low-friction-pom-compound#compare=EPAF100A&compare=ETM270H");
  const cell = page.locator("dialog[open] tfoot td").nth(1);
  await expect(cell.getByText("View data")).toHaveAttribute("href", "/products/etm270h-wear-resistant-pom#typical-properties");
  await cell.getByText("Request TDS").click();
  await expect(page.locator('input[name="grade"]')).toHaveValue("ETM270H");
});

test("download a differences-only comparison in the selected grade order", async ({ page }) => {
  await page.goto("/products/categories/wear-resistant-low-friction-pom-compound#compare=EPAF100A&compare=ETM270H&diff=1");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("dialog[open] [data-export-pdf]").click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^PLATFORM_POM_EPAF100A_ETM270H_diff_\d{4}-\d{2}-\d{2}\.pdf$/);
  expect(await download.failure()).toBeNull();
});

test("filter by tensile strength, compare and restore a public shortlist", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => sessionStorage.setItem("test-link", text) },
    });
  });
  const path = "/products/categories/wear-resistant-low-friction-pom-compound";
  await page.goto(path + "?part=precision-plastic-gears");
  await page.locator("[data-filter-open]").click();
  const modal = page.locator("dialog[open]");
  await modal.locator('[name="tensile"]').fill("70");
  await expect(modal.locator("tbody input")).toHaveCount(2);
  await modal.getByLabel("EPAF100A").check();
  await modal.getByLabel("ETM270H").check();
  await modal.locator("[data-show-selected]").click();
  await modal.getByRole("checkbox").check();
  await modal.locator("[data-share-comparison]").click();
  const link = await page.evaluate(() => sessionStorage.getItem("test-link"));
  expect(link).toBe(new URL(path + "#compare=EPAF100A&compare=ETM270H&diff=1", page.url()).href);
  await page.goto("about:blank");
  await page.goto(link!);
  await expect(modal.getByRole("checkbox")).toBeChecked();
  await expect(modal.locator("thead th").nth(1)).toHaveText("EPAF100A");
  await expect(modal.locator("[data-grade-review]")).not.toHaveAttribute("href", /application=/);
});

for (const width of [390, 1920]) {
  test(`grade comparison retains the part and all three candidates at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1080 });
    await page.goto("/products/categories/wear-resistant-low-friction-pom-compound?part=precision-plastic-gears");
    const trigger = page.locator("[data-compare-open]");
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: /Compare grades/ });
    const selectors = dialog.locator("select");
    await selectors.nth(0).selectOption({ label: "ETM270H" });
    await selectors.nth(1).selectOption({ label: "EPAF100A" });
    await expect(selectors.nth(2).locator('option:has-text("ETM270H")')).toHaveJSProperty("disabled", true);
    await expect(dialog.locator("tbody tr").filter({ hasText: "Density" })).toBeVisible();
    await dialog.getByRole("checkbox").check();
    await expect(dialog.locator("tbody tr").filter({ hasText: "Density" })).toHaveCount(0);
    await selectors.nth(2).selectOption({ label: "EMS162" });
    await expect(dialog.locator("tbody tr").filter({ hasText: "Density" })).toContainText("1.43");
    expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await trigger.click();
    await dialog.locator("[data-grade-review]").click();
    await expect(page.locator('[name="application"]')).toHaveValue("Precision Plastic Gears");
    await expect(page.locator('textarea[name="message"]')).toHaveValue(/ETM270H, EPAF100A, EMS162/);
    await expect(page.locator('input[name="grade"]')).toHaveValue("");
  });
}

test("PPA comparison uses the missing value dash for EAX645 modulus", async ({ page }) => {
  await page.goto("/de/products/categories/ppa-compound");
  await page.locator("[data-compare-open]").click();
  await expect(page.locator("dialog[open] tbody tr").filter({ hasText: "Biegemodul" }).locator("td").first()).toHaveText("—");
});
