"use client";

import { createContext, useContext, useEffect, useId, useRef, useSyncExternalStore } from "react";
import { Bookmark, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PartLink } from "./PartLink";
import { gradeLibraryCopy } from "@/i18n/gradeLibraryCopy";
import { gradeComparisonCopy } from "@/i18n/gradeComparisonCopy";
import styles from "./GradeComparison.module.css";

export const GradeIndex = createContext<Record<string, { href: string; pdf?: string }>>({});
type Locale = keyof typeof gradeLibraryCopy;
type List = "saved" | "recent";
const changed = "taiyi-grade-change";
const key = (list: List) => "taiyi.grades." + list;
const memory = new Map<List, string>();

function read(list: List) {
  if (memory.has(list)) return memory.get(list)!;
  try { return localStorage.getItem(key(list)) ?? "[]"; }
  catch { return "[]"; }
}

function names(raw: string) {
  try {
    const items: unknown = JSON.parse(raw);
    return Array.isArray(items) ? items.filter((item): item is string => typeof item === "string") : [];
  } catch { return []; }
}

function write(list: List, items: string[]) {
  const raw = JSON.stringify(items);
  try { localStorage.setItem(key(list), raw); memory.delete(list); }
  catch { memory.set(list, raw); }
  window.dispatchEvent(new Event(changed));
}

function subscribe(callback: () => void) {
  window.addEventListener(changed, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(changed, callback);
    window.removeEventListener("storage", callback);
  };
}

function useList(list: List) {
  const index = useContext(GradeIndex);
  const raw = useSyncExternalStore(subscribe, () => read(list), () => "[]");
  return names(raw).filter((name) => Object.hasOwn(index, name));
}

type GradeProps = { grade: string; locale: Locale };

export function SaveGrade({ grade, locale, compact }: GradeProps & { compact?: boolean }) {
  const copy = gradeLibraryCopy[locale];
  const saved = useList("saved");
  const active = saved.includes(grade);
  const action = active ? copy.remove : copy.save;
  return <Button type="button" size="sm" variant="secondary" data-save-grade={grade}
    aria-label={action + " " + grade} title={action} aria-pressed={active}
    onClick={() => write("saved", active ? saved.filter((name) => name !== grade) : [grade, ...saved])}>
    <Bookmark aria-hidden="true" fill={active ? "currentColor" : "none"} />
    {!compact && (active ? copy.saved : copy.save)}
  </Button>;
}

export function GradeVisit({ grade, locale }: GradeProps) {
  useEffect(() => {
    const recent = names(read("recent")).filter((name) => name !== grade);
    write("recent", [grade, ...recent].slice(0, 12));
  }, [grade]);
  return <div className="flex flex-wrap items-center gap-2">
    <SaveGrade grade={grade} locale={locale} />
    <GradeLibrary locale={locale} small />
  </div>;
}

export function GradeLibrary({ locale, small }: { locale: Locale; small?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const index = useContext(GradeIndex);
  const copy = gradeLibraryCopy[locale];
  const saved = useList("saved");
  const recent = useList("recent");
  return <>
    <Button type="button" data-grade-library="" variant="secondary" size={small ? "sm" : "default"}
      aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <Bookmark aria-hidden="true" />{copy.title}{saved.length > 0 && " (" + saved.length + ")"}
    </Button>
    <dialog ref={dialog} aria-labelledby={id} className={styles.dialog}>
      <div className={styles.top}>
        <h2 id={id}>{copy.title}</h2>
        <Button type="button" variant="secondary" size="icon" aria-label={gradeComparisonCopy[locale].close}
          onClick={() => dialog.current?.close()}><X aria-hidden="true" /></Button>
      </div>
      <div className={styles.data}>
        {(["saved", "recent"] as const).map((list) => {
          const items = list === "saved" ? saved : recent;
          return <section key={list} data-grade-list={list} className={styles.library}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3>{copy[list]} ({items.length})</h3>
              {list === "recent" && items.length > 0 &&
                <Button type="button" variant="secondary" size="sm" onClick={() => write("recent", [])}>{copy.clear}</Button>}
            </div>
            {!items.length && <p>{list === "saved" ? copy.empty : copy.unseen}</p>}
            {items.map((grade) => <div key={grade} className={styles.entry}>
              <PartLink href={index[grade].href} onClick={() => dialog.current?.close()}>{grade}</PartLink>
              <SaveGrade grade={grade} locale={locale} compact />
            </div>)}
          </section>;
        })}
      </div>
    </dialog>
  </>;
}
