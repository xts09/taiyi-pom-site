export function conductiveGradeHref(grade: string) {
  const params = new URLSearchParams({ grade });
  return `/products/conductive-antistatic-compounds?${params}#grade-results`;
}
