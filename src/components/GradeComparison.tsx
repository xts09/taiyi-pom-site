"use client";

import { useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { GradeIndex, GradeLibrary, SaveGrade } from "./GradeLibrary";
import { gradeLibraryCopy } from "@/i18n/gradeLibraryCopy";
import { Columns2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { PartLink } from "@/components/PartLink";
import { GradeFilter } from "./GradeFilter";
import { UnitText, ValueText } from "@/components/UnitText";
import type { LocalizedUrlSegment } from "@/i18n/config";
import { gradeComparisonCopy } from "@/i18n/gradeComparisonCopy";
import { createContactHref } from "@/lib/contactContext";
import { comparisonHash, comparisonPool, comparisonRows, readComparison, type ComparisonGrade } from "@/lib/gradeComparison";
import styles from "./GradeComparison.module.css";

type Props = {
  grades: readonly ComparisonGrade[];
  additional?: readonly ComparisonGrade[];
  categories?: Record<string, string>;
  children?: ReactNode;
  locale?: LocalizedUrlSegment;
  labels?: Record<string, string>;
};

export function GradeComparison({ grades: directory, additional, categories = {}, children, locale, labels = {} }: Props) {
  const grades = useMemo(() => comparisonPool(directory, additional ?? []), [directory, additional]);
  const series = (item: ComparisonGrade) => categories[item.category ?? ""] ?? item.category ?? item.family ?? "POM";
  const groups = new Map<string, number[]>();
  grades.forEach((grade, i) => {
    const label = series(grade);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label)!.push(i);
  });
  const copy = gradeComparisonCopy[locale ?? "en"];
  const library = gradeLibraryCopy[locale ?? "en"];
  const index = useContext(GradeIndex);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const [slots, setSlots] = useState([0, 1, -1]);
  const [differences, setDifferences] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState("");
  const [exportState, setExportState] = useState<"idle" | "busy" | "failed">("idle");
  useEffect(() => {
    const restore = () => {
      const saved = readComparison(window.location.hash, grades);
      if (!saved || !dialog.current) return;
      setSlots(saved.slots);
      setDifferences(saved.differences);
      setOpened(true);
      dialog.current.showModal();
    };
    const frame = requestAnimationFrame(restore);
    window.addEventListener("hashchange", restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", restore);
    };
  }, [grades]);
  if (grades.length < 2) return <div className={styles.tools}>{children}<GradeLibrary locale={locale ?? "en"} /></div>;

  const selected = slots.filter((index) => index >= 0).map((index) => grades[index]);
  const rows = opened ? comparisonRows(selected).filter(
    (row) => !differences || new Set(row.values).size > 1,
  ) : [];
  const family = grades[0].family ?? "POM";
  const hash = comparisonHash(selected.map((item) => item.grade), differences);
  async function download() {
    setExportState("busy");
    try {
      const { exportGradePdf } = await import("@/lib/exportGradePdf");
      await exportGradePdf({ family, grades: selected.map((item) => item.grade), rows, labels, copy, differences });
      setExportState("idle");
    } catch {
      setExportState("failed");
    }
  }
  async function share() {
    const url = window.location.origin + window.location.pathname + hash;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(hash);
    } catch {
      window.prompt(copy.share, url);
    }
  }
  const inquiry = createContactHref({
    source: copy.open,
    material: family,
    intent: "grade-evaluation",
    candidates: selected.map((item) => item.grade).join(", "),
  }, locale ? "/" + locale + "/contact" : "/contact");

  return (
    <div className={styles.tools}>
      {children}
      <GradeLibrary locale={locale ?? "en"} />
      <GradeFilter grades={directory} locale={locale ?? "en"} onCompare={(indices) => {
        setSlots([indices[0], indices[1], indices[2] ?? -1]);
        setDifferences(false);
        setOpened(true);
        dialog.current?.showModal();
      }} />
      <Button type="button" variant="secondary" data-compare-open="" aria-haspopup="dialog"
        onClick={() => { setOpened(true); dialog.current?.showModal(); }}>
        <Columns2 aria-hidden="true" />{copy.open}
      </Button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={title}
        onClose={() => { setOpened(false); setCopied(""); }}>
        <div className={styles.top}>
          <h2 id={title}>{copy.open} · {family}</h2>
          <Button type="button" variant="secondary" size="icon" aria-label={copy.close}
            onClick={() => dialog.current?.close()}><X aria-hidden="true" /></Button>
        </div>
        {opened && <div className={styles.pickers}>
          {slots.map((value, i) => i === 2 && grades.length < 3 ? null : (
            <label key={i}>{copy.grade} {i + 1}
              <Select value={value < 0 ? "" : value} onChange={(event) => {
                const index = event.target.value === "" ? -1 : Number(event.target.value);
                setSlots(slots.map((slot, position) => position === i ? index : slot));
              }}>
                {i === 2 && <option value="">{copy.optional}</option>}
                {[...groups].map(([label, indices]) => (
                  <optgroup key={label} label={label}>
                    {indices.map((index) => (
                      <option key={index} disabled={index !== value && slots.includes(index)} value={index}>
                        {grades[index].grade}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </Select>
              {value >= 0 && <small>{series(grades[value])}</small>}
            </label>
          ))}
        </div>}
        <div className={styles.filter}>
          <label><input type="checkbox" checked={differences}
            onChange={(event) => setDifferences(event.target.checked)} />{copy.differences}</label>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" size="sm" onClick={share} data-share-comparison="">
              {copied === hash ? copy.copied : copy.share}
            </Button>
            <Button type="button" variant="secondary" size="sm" data-export-pdf=""
              disabled={exportState === "busy"} onClick={download}>
              {copy.pdf}{exportState === "busy" && "…"}
            </Button>
          </div>
          {exportState === "failed" && <small role="alert">{copy.error}</small>}
        </div>
        <div className={styles.data} tabIndex={0} role="region" aria-label={copy.property}>
          <table className={styles.table} aria-labelledby={title}>
            <thead><tr><th scope="col">{copy.property}</th>
              {selected.map(({ grade }) => <th scope="col" key={grade}>{grade}</th>)}
            </tr></thead>
            <tbody>
              {rows.map(({ key, label, unit, method, values }) => (
                <tr key={key}>
                  <th scope="row">{labels[label] ?? label}
                    <small>{unit && <UnitText unit={unit} />}{unit && method && " · "}{labels[method] ?? method}</small>
                  </th>
                  {values.map((value, index) => (
                    <td key={selected[index].grade}>
                      <ValueText value={value ?? "—"} />
                    </td>
                  ))}
                </tr>
              ))}
              {opened && !rows.length && <tr><td colSpan={selected.length + 1}>{copy.same}</td></tr>}
            </tbody>
            <tfoot><tr>
              <th scope="row">TDS</th>
              {selected.map(({ grade }) => {
                const record = index[grade];
                return <td key={grade}>{record && <div className={styles.documents}>
                  <PartLink href={record.href + "#typical-properties"}>{library.view}</PartLink>
                  {record.pdf ? <a href={record.pdf} download>{library.pdf}</a> :
                    <PartLink href={createContactHref({ grade, material: family, intent: "tds", source: copy.open },
                      locale ? "/" + locale + "/contact" : "/contact")}>{library.ask}</PartLink>}
                  <SaveGrade grade={grade} locale={locale ?? "en"} compact />
                </div>}</td>;
              })}
            </tr></tfoot>
          </table>
        </div>
        <div className={styles.bottom}>
          <small>{copy.note}</small>
          <Button asChild variant="primary"><PartLink href={inquiry} data-grade-review=""
            onClick={() => dialog.current?.close()}>{copy.review}</PartLink></Button>
        </div>
      </dialog>
    </div>
  );
}
