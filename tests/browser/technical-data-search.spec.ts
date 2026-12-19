import { expect, test } from "@playwright/test";

test("spelling suggestions preserve filters, reference intent and exact grade identity", async ({ page }) => {
  const path = "/technical-data-sheets?q=ETM27OH&resource=grade-data";
  await page.goto(path + "&family=POM&direction=wear-low-friction");
  const empty = page.locator(".resource-search-empty");
  await expect(empty.locator('a[href*="inquiry?"]')).toHaveAttribute("href", /reference=ETM27OH/);
  await empty.getByRole("link", { name: "ETM270H", exact: true }).click();
  await expect(page).toHaveURL((url) => url.searchParams.get("q") === "ETM270H" &&
    url.searchParams.get("family") === "POM" && url.searchParams.get("resource") === "grade-data" &&
    url.searchParams.get("direction") === "wear-low-friction");
  await expect(page.locator('main a[href="/products/etm270h-wear-resistant-pom"]').first()).toBeVisible();
  await page.goto(path + "&family=PA66");
  await expect(empty).toBeVisible();
  await expect(empty.getByText("ETM270H")).toHaveCount(0);
  await page.goto("/technical-data-sheets?q=abs+cnt+r610");
  await expect(page.locator('main a[href*="grade=ABS-CNT-R610"]').first()).toBeVisible();
  await expect(page.locator('main a[href*="grade=PC%2FABS"]')).toHaveCount(0);
});

for (const prefix of ["", "/zh", "/de", "/fr", "/pt-br"]) {
  test(`${prefix || "en"}: an unmatched grade is an editable reference only`, async ({ page }) => {
    const query = "ZX-987654 + A&B";
    const path = `${prefix}/technical-data-sheets`;
    await page.goto(`${path}?q=${encodeURIComponent(query)}`);
    const empty = page.locator(".resource-search-empty");
    await expect(empty.locator(`a[href="${path}"]`)).toBeVisible();
    await empty.locator('a[href*="#inquiry?"]').click();
    await expect(page).toHaveURL((url) => url.pathname === `${prefix}/contact`);
    const message = page.locator('textarea[name="message"]');
    await expect(message).toHaveValue(/ZX-987654 \+ A&B/);
    await expect(page.locator('input[name="grade"]')).toHaveValue("");
    await expect(page.locator('select[name="intent"]')).toHaveValue("grade-evaluation");
    await message.clear();
    await expect(message).toHaveValue("");
  });
}

test("filter-only and oversized searches offer help without a partial reference", async ({ page }) => {
  for (const params of ["family=PA66&direction=conductive-antistatic&resource=faq", "q=" + "x".repeat(161)]) {
    await page.goto(`/technical-data-sheets?${params}`);
    const link = page.locator('.resource-search-empty a[href*="#inquiry?"]');
    await expect(link).toHaveAttribute("href", /intent=grade-evaluation/);
    await expect(link).not.toHaveAttribute("href", /reference=|grade=/);
  }
});

for (const locale of ["zh", "en"] as const) {
  test(`${locale}: filter links preserve their destination in a new tab`, async ({ page, context, baseURL }) => {
    const origin = new URL(baseURL ?? "http://127.0.0.1:3000").origin;
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin
        ? route.continue()
        : route.abort(),
    );
    const path = `${locale === "zh" ? "/zh" : ""}/technical-data-sheets`;
    await page.goto(`${path}?q=ETM270H&resource=grade-data`);
    const link = page.locator(".resource-site-filter-options a").filter({ hasText: /^POM$/ });
    const href = await link.getAttribute("href");
    const destination = new URL(href!, origin);
    expect(destination.searchParams.get("q")).toBe("ETM270H");
    expect(destination.searchParams.get("resource")).toBe("grade-data");
    expect(destination.searchParams.get("family")).toBe("POM");
    await expect(link).toHaveAttribute("rel", /\bnofollow\b/);
    const popupPromise = context.waitForEvent("page");
    await link.click({ button: "middle" });
    const popup = await popupPromise;
    await expect(popup).toHaveURL(destination.href);
    await expect(popup.locator('input[type="search"]')).toHaveValue("ETM270H");
    await expect(popup.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
    await expect(popup.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.taiyipolymer.com${path}`);
    await popup.close();
    await link.click();
    await expect(page).toHaveURL(destination.href);
    await page.goBack();
    await expect(page).toHaveURL(`${origin}${path}?q=ETM270H&resource=grade-data`);
  });

  test(`${locale}: changing the search keeps selected filters and reset clears them`, async ({
    page,
    baseURL,
  }) => {
    const origin = new URL(baseURL ?? "http://127.0.0.1:3000").origin;
    await page.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin
        ? route.continue()
        : route.abort(),
    );

    const path = `${locale === "zh" ? "/zh" : ""}/technical-data-sheets`;
    const filters = new URLSearchParams({
      resource: "grade-data",
      family: "POM",
      direction: "wear-low-friction",
    });
    await page.goto(`${path}?${filters}`);
    const search = page.locator('input[type="search"]');
    await search.fill("ETM270H");
    await search.press("Enter");

    await expect(page).toHaveURL((url) =>
      url.searchParams.get("q") === "ETM270H",
    );
    const resultUrl = new URL(page.url());
    for (const [key, value] of filters) {
      expect(resultUrl.searchParams.get(key)).toBe(value);
    }
    await expect(
      page.locator(`main a[href="${locale === "zh" ? "/zh" : ""}/products/etm270h-wear-resistant-pom"]`),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, follow",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.taiyipolymer.com${path}`,
    );

    await search.fill("");
    await search.press("Enter");
    await expect(page).toHaveURL((url) => !url.searchParams.get("q"));
    for (const [key, value] of filters) {
      expect(new URL(page.url()).searchParams.get(key)).toBe(value);
    }

    await page.goBack();
    await expect(search).toHaveValue("ETM270H");
    await page.locator(".resource-site-filter-head a").click();
    await expect(page).toHaveURL(`${origin}${path}`);
    await expect(search).toHaveValue("");
  });
}
