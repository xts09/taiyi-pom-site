import assert from "node:assert/strict";
import test from "node:test";
import { componentSolutionDetails } from "../src/data/componentSolutionDetails.ts";
import { getEnglishComponentDetail } from "../src/data/englishComponentDetails.ts";

const candidates = new Map([
  ["precision-plastic-gears", "/products/enm1040-high-wear-resistant-pom"],
  ["textile-guide-components", "/products/enm1040-high-wear-resistant-pom"],
  ["ic-handling-trays", "/products/ecn1003b-conductive-pom"],
]);

for (const original of componentSolutionDetails) {
  test(`English trial links and source copy for ${original.slug}`, () => {
    const before = structuredClone(original);
    const detail = getEnglishComponentDetail(original.slug);
    const href = candidates.get(original.slug);
    assert.deepEqual(original, before);
    if (!href) return assert.equal(detail, original);
    assert.deepEqual(detail.hero, original.hero);
    assert.deepEqual(detail.materialDirections, original.materialDirections);
    assert.equal(detail.related.length, 3);
    assert.deepEqual(detail.related.map(item => item.href),
      before.related.map(item => item.href === "/resources/processing-guide" ? href : item.href));
    assert.ok(detail.related.some(item => item.href === href));
    assert.match(detail.seo.title, /Taiyi Polymer$/);
    if (original.slug !== "precision-plastic-gears") {
      assert.match(detail.copy.materialSummary, /ECN1003B|ENM1040/);
      assert.match(detail.finalCta.body, /sample/);
    }
  });
}

test("unknown component slugs still use the route fallback", () => {
  assert.equal(getEnglishComponentDetail("unknown"), undefined);
});
