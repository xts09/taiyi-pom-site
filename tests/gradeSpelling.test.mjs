import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createGradeIndex, gradeKey, suggestGradeNames } from "../src/lib/gradeSpelling.ts";

const grades = JSON.parse(readFileSync(new URL("../src/generated/catalog.json", import.meta.url)))
  .map(({ grade }) => grade);

test("catalogue names round-trip through formatting variants and ambiguous keys fail closed", () => {
  const index = createGradeIndex(grades);
  for (const grade of grades) {
    const variant = grade.toLowerCase().replace(/[ -]/g, "—");
    assert.equal(index.get(gradeKey(variant)), grade);
  }
  assert.equal(index.get(gradeKey("ＥＴＭ ２７０－Ｈ")), "ETM270H");
  assert.equal(createGradeIndex(["AB-123", "AB123"]).get("AB123"), null);
  assert.notEqual(gradeKey("PC/ABS GP3"), gradeKey("ABS GP3"));
});

test("one edit only, including adjacent swaps, never overrides the eligible set", () => {
  for (const query of ["ETM27OH", "ETM20H", "ETM2770H", "ETM720H"]) {
    assert.ok(suggestGradeNames(query, grades).includes("ETM270H"), query);
  }
  for (const query of ["ETM270H", "ETM27", "ETM2XXH", "ETM", "MFI20", "PA6GF30"]) {
    assert.deepEqual(suggestGradeNames(query, ["ETM270H"]), []);
  }
  assert.deepEqual(suggestGradeNames("ETM27OH", ["EAG108U"]), []);
  assert.equal(suggestGradeNames("ABCDE1", ["ABCDE2","ABCDE3","ABCDE4","ABCDE5"]).length, 3);
});
