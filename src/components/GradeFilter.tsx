"use client";

import { useContext, useEffect, useId, useRef, useState } from "react";
import { GradeIndex } from "./GradeLibrary";
import { gradeLibraryCopy } from "@/i18n/gradeLibraryCopy";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PartLink } from "@/components/PartLink";
import { gradeComparisonCopy } from "@/i18n/gradeComparisonCopy";
import { gradeFilterCopy } from "@/i18n/gradeFilterCopy";
import { createContactHref } from "@/lib/contactContext";
import type { ComparisonGrade } from "@/lib/gradeComparison";
import { emptyThresholds, filterSuggestions, gradeMetrics, meetsThresholds, metrics, type Thresholds } from "@/lib/gradeFilters";
import styles from "./GradeComparison.module.css";

export function GradeFilter({ grades, locale, onCompare }: {
  grades: readonly ComparisonGrade[];
  locale: keyof typeof gradeFilterCopy;
  onCompare: (indices: number[]) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const records = useContext(GradeIndex);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState(emptyThresholds);
  const [picked, setPicked] = useState<number[]>([]);
  const directory = grades.map(({ grade }) => grade).join("|");
  function remember() {
    const gradeFilter = { directory, filters, picked, top: results.current?.scrollTop, page: window.scrollY };
    history.replaceState({ ...history.state, gradeFilter }, "");
  }
  useEffect(() => {
    const saved = history.state?.gradeFilter;
    if (saved?.directory !== directory || location.hash.startsWith("#compare=")) return;
    const frame = requestAnimationFrame(() => {
      history.replaceState({ ...history.state, gradeFilter: null }, "");
      setFilters(saved.filters);
      setPicked(saved.picked);
      setOpen(true);
      ref.current?.showModal();
      requestAnimationFrame(() => {
        window.scrollTo({ top: saved.page, behavior: "instant" });
        if (results.current) results.current.scrollTop = saved.top;
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [directory]);
  const copy = gradeFilterCopy[locale];
  const compare = gradeComparisonCopy[locale];
  const family = grades[0].family ?? "POM";
  const rows = open ? grades.map((grade, index) => ({ index, grade: grade.grade, values: gradeMetrics(grade) })) : [];
  const fields = metrics.filter((key) => rows.some(({ values }) => values[key] !== undefined));
  const names = { mfi: "MFI", tensile: copy.tensile, hdt: "HDT", gf: copy.gf };
  const units = { mfi: "g/10 min", tensile: "MPa", hdt: "°C", gf: "%" };
  const conditions = { mfi: "195 °C / 2.16 kg", tensile: "ISO 527", hdt: "1.8 MPa", gf: "%" };
  const matches = rows.filter(({ values }) => meetsThresholds(values, filters));
  const suggestions = matches.length ? [] : filterSuggestions(rows.map(({ values }) => values), filters);
  const update = (next: Thresholds) => {
    setFilters(next);
    setPicked(picked.filter((i) => meetsThresholds(rows[i].values, next)));
  };
  return (
    <>
      <Button type="button" variant="secondary" aria-haspopup="dialog" data-filter-open=""
        onClick={() => { setOpen(true); ref.current?.showModal(); }}>
        <SlidersHorizontal aria-hidden="true" />{copy.open}
      </Button>
      <dialog ref={ref} aria-labelledby={id} className={styles.dialog} onClose={() => setOpen(false)}>
        <div className={styles.top}>
          <h2 id={id}>{copy.open} · {family}</h2>
          <Button type="button" variant="secondary" size="icon" aria-label={compare.close}
            onClick={() => ref.current?.close()}><X aria-hidden="true" /></Button>
        </div>
        {open && <>
          <div className={styles.thresholds}>
            {fields.map((key) => (
              <label key={key}>
                <span>{names[key]} {key === "gf" ? "(%)" : "≥"}</span>
                {key === "gf" ? (
                  <Select name={key} value={filters.gf} onChange={(e) => update({ ...filters, gf: e.target.value })}>
                    <option value="">{copy.all}</option>
                    {[...new Set(rows.flatMap(({ values }) => values.gf === undefined ? [] : [values.gf]))]
                      .sort((a, b) => a - b).map((n) => <option value={n} key={n}>{n}%</option>)}
                  </Select>
                ) : (
                  <Input name={key} type="text" inputMode="decimal" placeholder={units[key]}
                    value={filters[key]} onChange={(event) => {
                      const value = event.target.value.trim();
                      if (/^\d*(?:[.,]\d*)?$/.test(value)) update({ ...filters, [key]: value });
                    }} />
                )}
                {key !== "gf" && <small>{units[key]} · {conditions[key]}</small>}
              </label>
            ))}
          </div>
          <div className={styles.filter}>
            <span aria-live="polite">{copy.matches} · {matches.length}</span>
            <Button type="button" variant="secondary" size="sm" onClick={() => {
              setFilters(emptyThresholds); setPicked([]);
            }}>{copy.clear}</Button>
          </div>
          <div ref={results} className={styles.data} role="region" aria-label={copy.matches} tabIndex={0}>
            {!matches.length && <div className={styles.suggestions}>
              <p>{copy.none}</p>
              {suggestions.map(({ keys, next, count }) => (
                <Button key={keys.join(",")} type="button" data-adjust={keys.join(",")} variant="secondary"
                  onClick={() => update(next)}>
                  {keys.map((key) => names[key] + (next[key] ? " ≥ " + next[key] + " " + units[key] : " · " + copy.all)).join(" + ")}
                  {" → " + copy.matches + " " + count}
                </Button>
              ))}
            </div>}
            {!!matches.length && <table className={styles.table + " " + styles.results}>
              <thead><tr><th scope="col">{compare.grade}</th>
                {fields.map((key) => <th scope="col" key={key}>{names[key]}<br/>{units[key]}</th>)}
              </tr></thead>
              <tbody>
                {matches.map(({ index, grade, values }) => {
                  const checked = picked.includes(index);
                  return (
                    <tr key={grade}>
                      <th scope="row"><label>
                        <input type="checkbox" checked={checked} disabled={!checked && picked.length === 3}
                          onChange={() => setPicked(checked ? picked.filter((i) => i !== index) : [...picked, index])}/>
                        {grade}
                      </label>
                      {records[grade] && <PartLink className={styles.detail} onNavigate={remember}
                        href={records[grade].href} data-filter-detail={grade}>
                        {gradeLibraryCopy[locale].view}
                      </PartLink>}</th>
                      {fields.map((key) => <td key={key}>{values[key] ?? "—"}</td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>}
          </div>
          <div className={styles.bottom}>
            <small aria-live="polite">{picked.length ? copy.selected + " · " + picked.map((i) => grades[i].grade).join(", ") : copy.guide}</small>
            {picked.length === 1 ? (
              <Button asChild variant="primary"><PartLink onClick={() => ref.current?.close()}
                href={createContactHref({ grade: grades[picked[0]].grade, material: family,
                  source: copy.open, intent: "grade-evaluation" }, locale === "en" ? "/contact" : "/" + locale + "/contact")}>
                {copy.ask}
              </PartLink></Button>
            ) : (
              <Button type="button" data-show-selected="" disabled={picked.length < 2} variant="primary"
                onClick={() => { ref.current?.close(); onCompare(picked); }}>{compare.open} ({picked.length}/3)</Button>
            )}
          </div>
        </>}
      </dialog>
    </>
  );
}
