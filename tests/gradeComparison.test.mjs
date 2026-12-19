import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { comparisonRows } from "../src/lib/gradeComparison.ts";
import { getPublicCoreProperties } from "../src/lib/productPropertyVisibility.ts";

const records = JSON.parse(readFileSync(new URL("../src/generated/catalog.json", import.meta.url)))
  .filter(({ kind }) => kind === "product" || kind === "engineering-tds")
  .map((item) => ({ ...item, mfi: item.mfi?.display }));
const findGrade = (grade) => records.find((item) => item.grade === grade);

test("comparison exposes only public core properties and approved directory fields", () => {
  for (const item of records) {
    const rows = comparisonRows([item]);
    const allowed = getPublicCoreProperties(item.properties).map((p) => p.label);
    if (item.glassFiberContent !== undefined) allowed.push("Glass fiber content");
    if (item.mfi) allowed.push("Melt Flow Rate (MFI)");
    assert.ok(rows.length, item.grade);
    for (const row of rows) assert.ok(allowed.includes(row.label), item.grade + row.label);
  }
  assert.equal(comparisonRows([findGrade("SPUN-9200")]).length, 5);
  const [glass] = comparisonRows(["EGH202H", "EGH402H"].map(findGrade));
  assert.deepEqual(glass.values, ["10", "20"]);
});

test("directory MFI and MFI with a stated test condition occupy distinct rows", () => {
  const rows = comparisonRows(["ETM270H", "EPAF100A", "EMS162"].map(findGrade))
    .filter(({ label }) => label === "Melt Flow Rate (MFI)");
  assert.equal(rows.length, 2);
  assert.deepEqual(rows[0].values, ["27 g/10 min", null, null]);
  assert.deepEqual(rows[1].values, [null, "3.7", "7"]);
  assert.match(rows[1].method, /ISO 1133/);
});

test("EAX645 comparison withholds the disputed modulus without changing its source", () => {
  const grade = { grade: "EAX645", properties: [
    { label: "Flexural modulus", unit: "MPa", method: "ISO 178", value: "5.5" },
  ] };
  assert.deepEqual(comparisonRows([grade])[0].values, [null]);
  assert.equal(grade.properties[0].value, "5.5");
});

test("different methods and units never share a cell, zero remains a value", () => {
  const grade = (method, unit, value) => ({
    grade: method + unit, properties: [{ label: "Tensile Strength", method, unit, value }],
  });
  const rows = comparisonRows([grade("A", "MPa", "0"), grade("B", "MPa", "1"), grade("B", "Pa", "2")]);
  assert.deepEqual(rows.map((row) => row.values), [
    ["0", null, null], [null, "1", null], [null, null, "2"],
  ]);
});
