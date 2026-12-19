import assert from "node:assert/strict";
import test from "node:test";
import { getResourcePage, resourcePages } from "../src/data/resources.ts";
import { findGradeCrossReference } from "../src/data/gradeCrossReferences.ts";
import { withPomTrialExample } from "../src/data/pomTrialExample.ts";

const page = getResourcePage("alternative-pom-grade-validation");
const href = "/products/xt-100-base-pom-resin";

test("keeps original sections, comparison matrix and translation inputs intact", () => {
  const before = structuredClone(page);
  const result = withPomTrialExample(page);
  assert.deepEqual(page, before);
  assert.equal(result.articleSections.length, page.articleSections.length + 1);
  assert.deepEqual(result.articleSections.filter(section => page.articleSections.includes(section)), page.articleSections);
  assert.equal(result.articleFeatures, page.articleFeatures);
  const position = result.articleSections.findIndex(section => section.navLabel === "M90-44 and K300");
  assert.equal(result.articleSections[position - 1].title, "Compare Documents on the Same Basis");
  assert.match(result.articleSections[position].paragraphs[0], /M90-44 at 190 °C and 2.16 kg.*XT-100 at 195 °C and 2.16 kg/);
  for (const other of resourcePages) {
    if (other !== page) assert.equal(withPomTrialExample(other), other);
  }
});

test("preserves an existing XT-100 link and never creates a duplicate", () => {
  const liveLink = { href, label: "Evaluate XT-100 for K300 or M90-44 Applications" };
  for (const links of [page.relatedLinks.filter(link => link.href !== href),
    [liveLink, ...page.relatedLinks.filter(link => link.href !== href)]]) {
    const result = withPomTrialExample({ ...page, relatedLinks: links });
    assert.equal(result.relatedLinks.filter(link => link.href === href).length, 1);
    assert.ok(links.every(link => result.relatedLinks.includes(link)));
    assert.equal(withPomTrialExample(result), result);
  }
});

test("keeps F20-03 outside the reviewed XT-100 candidate mappings", () => {
  for (const grade of ["M90-44", "K300"]) {
    assert.deepEqual(findGradeCrossReference(grade).record.candidateGrades, ["XT-100"]);
  }
  assert.equal(findGradeCrossReference("F20-03"), undefined);
});
