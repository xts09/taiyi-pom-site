import { getPublicCoreProperties } from "./productPropertyVisibility.ts";

export type ComparisonGrade = {
  grade: string;
  family?: string;
  category?: string;
  filler?: string;
  mfi?: string;
  glassFiberContent?: number;
  properties: readonly {
    label: string;
    unit: string;
    method?: string;
    value: string;
  }[];
};

export function comparisonPool(directory: readonly ComparisonGrade[], additional: readonly ComparisonGrade[]) {
  if (!directory.length) return [];
  const family = directory[0].family ?? "POM";
  const seen = new Set<string>();
  return [...directory, ...additional].filter((item) => {
    if (seen.has(item.grade) || (item.family ?? "POM") !== family) return false;
    seen.add(item.grade);
    return true;
  });
}

export function comparisonHash(names: string[], differences: boolean) {
  const params = new URLSearchParams();
  for (const name of names) params.append("compare", name);
  if (differences) params.set("diff", "1");
  return "#" + params;
}

export function readComparison(hash: string, grades: readonly ComparisonGrade[]) {
  if (!hash.startsWith("#compare=")) return;
  const params = new URLSearchParams(hash.slice(1));
  const names = params.getAll("compare");
  if (names.length < 2 || names.length > 3 || new Set(names).size !== names.length) return;
  const indices = names.map((name) => grades.findIndex((grade) => grade.grade === name));
  if (indices.includes(-1)) return;
  return { slots: [indices[0], indices[1], indices[2] ?? -1], differences: params.get("diff") === "1" };
}

export function comparisonRows(grades: readonly ComparisonGrade[]) {
  const rows = new Map<string, {
    key: string;
    label: string;
    unit: string;
    method: string;
    values: (string | null)[];
  }>();
  grades.forEach(({ grade, properties, mfi, glassFiberContent }, index) => {
    const visible = getPublicCoreProperties(properties);
    if (glassFiberContent !== undefined) {
      visible.unshift({ label: "Glass fiber content", unit: "%", value: String(glassFiberContent) });
    }
    if (mfi && !visible.some(({ label }) => label === "Melt Flow Rate (MFI)")) {
      visible.splice(1, 0, { label: "Melt Flow Rate (MFI)", value: mfi, unit: "", method: "Conditions not listed" });
    }
    for (const property of visible) {
      const { label, unit } = property;
      const method = (property.method ?? "").replaceAll("degC", "°C");
      const key = JSON.stringify([label, unit, method]);
      const value = property.value.trim();
      if (!value || /^(?:-|—|n\/a)$/i.test(value)) continue;
      const row = rows.get(key) ?? {
        key, label, unit, method, values: Array<string | null>(grades.length).fill(null),
      };
      // The EAX645 source pairs 5.5 MPa modulus with 14100 MPa strength.
      // Withhold only this disputed value until the source sheet is checked.
      const pending = grade === "EAX645" && label === "Flexural modulus"
        && unit === "MPa" && value === "5.5";
      row.values[index] = pending ? null : value;
      rows.set(key, row);
    }
  });
  // Keep different methods for one property together, regardless of grade order.
  const labels = [...new Set([...rows.values()].map((row) => row.label))];
  return [...rows.values()].sort((a, b) => labels.indexOf(a.label) - labels.indexOf(b.label));
}
