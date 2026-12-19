import type { ReactNode } from "react";
import { catalogEngineeringTds, catalogProducts } from "@/data/catalog";
import { getLocalizedHref } from "@/i18n/releaseManifest";
import type { LocalizedUrlSegment } from "@/i18n/config";
import { GradeIndex } from "./GradeLibrary";

export function GradeLibraryProvider({ children, locale }: { children: ReactNode; locale?: LocalizedUrlSegment }) {
  const records = [...catalogProducts, ...catalogEngineeringTds].map(({ grade, slug, tds }) => [
    grade, {
      href: getLocalizedHref("/products/" + slug, locale),
      pdf: tds.status === "pdf" ? tds.pdfPath : undefined,
    },
  ] as const);
  return <GradeIndex value={Object.fromEntries(records)}>{children}</GradeIndex>;
}
