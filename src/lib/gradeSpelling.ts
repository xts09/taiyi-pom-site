export function gradeKey(value: string) {
  return value.normalize("NFKC").toUpperCase().replace(/[\s‐‑‒–—−-]+/gu, "");
}

export function createGradeIndex(grades: readonly string[]) {
  const index = new Map<string, string | null>();
  for (const grade of grades) {
    const key = gradeKey(grade);
    // Never silently select between codes that collapse to the same key.
    index.set(key, index.has(key) ? null : grade);
  }
  return index;
}

// One substitution, adjacent transposition, insertion or deletion.
function isOneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a === b) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) {
    return a.length > b.length
      ? a.slice(i + 1) === b.slice(i)
      : b.slice(i + 1) === a.slice(i);
  }
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

export function suggestGradeNames(key: string, eligible: readonly string[]) {
  if (!/^[A-Z0-9/]{5,32}$/.test(key) || !/[A-Z]/.test(key) || !/\d/.test(key) ||
      /^(?:MFI|(?:PA66?|PPA|POM)?[GC]F\d)/.test(key)) return [];
  return eligible.filter((grade) => isOneEdit(key, gradeKey(grade)))
    .sort((a, b) => Number(gradeKey(b).startsWith(key.slice(0, 3))) -
      Number(gradeKey(a).startsWith(key.slice(0, 3))) || a.localeCompare(b))
    .slice(0, 3);
}
