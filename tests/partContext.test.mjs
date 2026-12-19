import assert from "node:assert/strict";
import test from "node:test";
import { componentCategoryHref, withPartContext } from "../src/lib/partContext.ts";
import { createContactHref, parseContactContextHash } from "../src/lib/contactContext.ts";

const slug = "precision-plastic-gears";
const parts = [{ slug, title: "精密塑料齿轮" }];
const category = "/products/categories/wear-resistant-low-friction-pom-compound";
const grade = "/zh/products/etm270h-wear-resistant-pom";

test("part links carry only a public slug until the inquiry", () => {
  assert.equal(componentCategoryHref(category, slug), category + "?part=" + slug);
  assert.equal(withPartContext(grade, parts, [slug]), grade + "?part=" + slug);
  for (const intent of ["tds", "sample", "grade-evaluation"]) {
    const context = { grade: "ETM270H", material: "POM", intent, source: "Product grade" };
    const href = withPartContext(createContactHref(context, "/zh/contact"), parts, [slug]);
    assert.ok(href.startsWith("/zh/contact#inquiry?"));
    assert.deepEqual(parseContactContextHash(new URL(href, "https://example.org").hash), {
      ...context,
      application: parts[0].title,
    });
  }
});

test("unrelated routes, explicit applications and invalid selections stay unchanged", () => {
  const inquiry = createContactHref({ source: "Product category" });
  for (const values of [[], ["private text"], ["constructor"], [slug, slug]]) {
    assert.equal(withPartContext(grade, parts, values), grade);
    assert.equal(withPartContext(inquiry, parts, values), inquiry);
  }
  const explicit = createContactHref({ application: "Bushings" });
  assert.equal(withPartContext(explicit, parts, [slug]), explicit);
  assert.equal(componentCategoryHref("/products/conductive-antistatic-compounds", slug),
    "/products/conductive-antistatic-compounds");
  assert.equal(withPartContext("/resources", parts, [slug]), "/resources");
});
