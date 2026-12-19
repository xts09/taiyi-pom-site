import type { ReactNode } from "react";
import { GradeLibraryProvider } from "./GradeLibraryProvider";
import { PartLabels } from "@/components/PartLink";
import { componentSolutions } from "@/data/componentSolutions";
import { getLocalizedComponentSolutions } from "@/i18n/componentMessages";
import type { LocalizedUrlSegment } from "@/i18n/config";

export function ProductPartLabels({
  children,
  locale,
}: { children: ReactNode; locale?: LocalizedUrlSegment }) {
  const parts = locale ? getLocalizedComponentSolutions(locale) : componentSolutions;
  const labels = parts.map(({ slug, title }) => ({ slug, title }));
  return <PartLabels value={labels}><GradeLibraryProvider locale={locale}>{children}</GradeLibraryProvider></PartLabels>;
}
