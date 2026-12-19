import type { ComparisonGrade } from "./gradeComparison.ts";
import { getPublicCoreProperties } from "./productPropertyVisibility.ts";

export const metrics = ["mfi", "tensile", "hdt", "gf"] as const;
export type Metric = (typeof metrics)[number];
export type Thresholds = Record<Metric, string>;
export const emptyThresholds: Thresholds = { mfi: "", tensile: "", hdt: "", gf: "" };

function numeric(value?: string) {
  const text = value?.trim().replace(/%$/, "").trim();
  return text && /^\d+(?:\.\d+)?$/.test(text) ? Number(text) : undefined;
}

export function gradeMetrics(grade: ComparisonGrade) {
  const values: Partial<Record<Metric, number>> = {};
  for (const { label, method, unit, value } of getPublicCoreProperties(grade.properties)) {
    if (label === "Melt Flow Rate (MFI)" && unit === "g/10 min" &&
        method?.replace("degC", "°C") === "ISO 1133, 195 °C/2.16 kg") {
      values.mfi = numeric(value);
    }
    if ((label === "Tensile Strength" || label === "Tensile stress") &&
        unit === "MPa" && method === "ISO 527") values.tensile = numeric(value);
    if (unit === "degC" && (
      (label === "Heat Deflection Temperature" && method === "ISO 75-2, 1.8 MPa") ||
      (label === "Heat deflection temperature (1.8 MPa)" && (method === "ISO 75" || method === "ISO 75-2"))
    )) values.hdt = numeric(value);
  }
  values.gf = grade.glassFiberContent ??
    (grade.category === "Glass Fiber Reinforced" ? numeric(grade.filler) : undefined);
  return values;
}

export function meetsThresholds(values: ReturnType<typeof gradeMetrics>, filters: Thresholds) {
  return metrics.every((key) => {
    if (!filters[key]) return true;
    const limit = numeric(filters[key].replace(",", "."));
    const value = values[key];
    if (limit === undefined || value === undefined) return false;
    return key === "gf" ? value === limit : value >= limit;
  });
}

// A row's failed constraints identify which controls must change to admit it.
// Keep alternatives that touch the fewest controls. Never relax a filter silently.
export function filterSuggestions(rows: ReturnType<typeof gradeMetrics>[], filters: Thresholds) {
  const groups = new Map<string, Metric[]>();
  let minimum = Infinity;
  for (const row of rows) {
    const failed = metrics.filter((key) => filters[key] &&
      !meetsThresholds(row, { ...emptyThresholds, [key]: filters[key] }));
    if (!failed.length) return [];
    if (failed.length < minimum) {
      groups.clear();
      minimum = failed.length;
    }
    if (failed.length === minimum) groups.set(failed.join(","), failed);
  }
  return [...groups.values()].map((keys) => {
    const next = { ...filters };
    for (const key of keys) next[key] = "";
    const candidates = rows.filter((row) => meetsThresholds(row, next));
    // For a single minimum use the closest attainable value, not a reset.
    const key = keys[0];
    if (keys.length === 1 && key !== "gf") {
      const available = candidates.flatMap((row) => row[key] === undefined ? [] : [row[key]]);
      if (available.length) next[key] = String(Math.max(...available));
    }
    return { keys, next, count: candidates.filter((row) => meetsThresholds(row, next)).length };
  });
}
