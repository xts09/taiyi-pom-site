import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { emptyThresholds, filterSuggestions, gradeMetrics, meetsThresholds } from "../src/lib/gradeFilters.ts";
import { comparisonHash, comparisonPool, readComparison } from "../src/lib/gradeComparison.ts";

const catalog = JSON.parse(readFileSync(new URL("../src/generated/catalog.json", import.meta.url)));
const metric = (name) => gradeMetrics(catalog.find((x) => x.grade === name));

test("filter suggestions preserve other limits and predict the exact result count", () => {
  const rows = [{ tensile: 70, hdt: 145 }, { tensile: 80, hdt: 130 }, { tensile: 70, hdt: 151 }, { hdt: 155 }];
  const active = { ...emptyThresholds, tensile: "75", hdt: "140" };
  const options = filterSuggestions(rows, active);
  assert.deepEqual(options.map(({ next, count }) => [next.tensile, next.hdt, count]),
    [["70", "140", 2], ["75", "130", 1]]);
  for (const option of options) {
    assert.equal(filterSuggestions(rows, option.next).length, 0);
    assert.equal(rows.filter((row) => meetsThresholds(row, option.next)).length, option.count);
  }
});

test("suggestions can clear exact glass content and missing measurements together", () => {
  const [option] = filterSuggestions([{ gf: 20, hdt: 200 }], { ...emptyThresholds, gf: "30", tensile: "70", hdt: "180" });
  assert.deepEqual(option.next, { ...emptyThresholds, hdt: "180" });
  assert.equal(option.count, 1);
  assert.deepEqual(filterSuggestions([], emptyThresholds), []);
});

test("comparison keeps local indices first and restores only unique same-polymer grades", () => {
  const local = [{ grade: "ETM270H" }, { grade: "EPAF100A" }];
  const pool = comparisonPool(local, [{ grade: "EGH402H", family: "POM" }, ...local, { grade: "EAG130", family: "PA6" }]);
  assert.deepEqual(pool.map((row) => row.grade), ["ETM270H", "EPAF100A", "EGH402H"]);
  assert.deepEqual(readComparison("#compare=EGH402H&compare=ETM270H", pool).slots, [2, 0, -1]);
  assert.equal(readComparison("#compare=ETM270H&compare=EAG130", pool), undefined);
});

test("thresholds are inclusive, use stated conditions and keep missing values distinct", () => {
  const grade = metric("EPAF100A");
  assert.ok(meetsThresholds(grade, { ...emptyThresholds, mfi: "3,7", tensile: "80", hdt: "136" }));
  assert.equal(meetsThresholds(grade, { ...emptyThresholds, mfi: "3.71" }), false);
  assert.equal(metric("ETM270H").mfi, undefined);
  assert.equal(meetsThresholds(metric("ETM270H"), { ...emptyThresholds, mfi: "0" }), false);
  assert.equal(gradeMetrics({ properties: [{ label: "Heat deflection temperature (0.45 MPa)", unit: "degC", method: "ISO 75", value: "190" }] }).hdt, undefined);
});

test("only reviewed GF content or a dedicated glass fiber category qualifies", () => {
  assert.equal(metric("EAG108U").gf, 8);
  assert.equal(metric("EGH402H").gf, 20);
  assert.equal(metric("EAX645").gf, undefined);
  assert.equal(meetsThresholds(metric("EGH402H"), { ...emptyThresholds, gf: "10" }), false);
});

test("shared state resolves exact unique names within this directory", () => {
  const grades = ["ETM270H", "EPAF100A", "EMS162"].map((grade) => ({ grade }));
  const hash = comparisonHash(["EMS162", "ETM270H"], true);
  assert.deepEqual(readComparison(hash, grades), { slots: [2, 0, -1], differences: true });
  for (const names of [["ETM270H"], ["ETM270H", "ETM270H"], ["unknown", "EMS162"]]) {
    assert.equal(readComparison(comparisonHash(names, false), grades), undefined);
  }
});
