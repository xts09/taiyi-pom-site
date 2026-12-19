import type { ComparisonGrade } from "@/lib/gradeComparison";
import type { ReactNode } from "react";
import type { EngineeringTdsDocument } from "@/data/engineeringTds";
import { products, type Product } from "@/data/products";
import { getTechnicalSearchLocale } from "@/i18n/technicalDataSearchLocale";
import { localizeEngineeringProperty } from "@/i18n/chineseEngineeringGradeMessages";
import { getLocalizedLocale, type LocalizedUrlSegment } from "@/i18n/config";
import { translateExpandedText } from "@/i18n/expandedLocaleContent";
import { loadProductFunnelMessages } from "@/i18n/productFunnelMessages";
import { GradeComparison } from "./GradeComparison";

import { getPublicCoreProperties } from "@/lib/productPropertyVisibility";

const supplementalLabels = {
  zh: ["内部方法", "未列出测试条件", "相对密度", "拉伸模量", "玻纤含量"],
  de: ["Interne Methode", "Prüfbedingungen nicht angegeben", "Relative Dichte", "Zugmodul", "Glasfasergehalt"],
  fr: ["Méthode interne", "Conditions non précisées", "Densité relative", "Module de traction", "Taux de fibres de verre"],
  "pt-br": ["Método interno", "Condições não informadas", "Densidade relativa", "Módulo de tração", "Teor de fibra de vidro"],
};

export async function LocalizedGradeComparison({ grades, locale, children }: {
  grades: readonly (Product | EngineeringTdsDocument)[];
  locale: LocalizedUrlSegment;
  children?: ReactNode;
}) {
  if (!grades.length) return children;
  const [internal, conditions, density, modulus, glass] = supplementalLabels[locale];
  const labels: Record<string, string> = {
    "Internal method": internal,
    "Internal Method": internal,
    "Conditions not listed": conditions,
    "Specific gravity": density,
    "Tensile Modulus": modulus,
    "Glass fiber content": glass,
  };
  if ("family" in grades[0]) {
    for (const item of grades) {
      if (!("family" in item)) continue;
      for (const property of getPublicCoreProperties(item.properties)) {
        labels[property.label] ??= translateExpandedText(localizeEngineeringProperty(property).label, locale);
      }
    }
  } else {
    const messages = await loadProductFunnelMessages(getLocalizedLocale(locale)!.locale);
    Object.assign(labels, messages.grade.properties.labels);
  }

  const pool = "family" in grades[0] ? grades : [...grades, ...products.filter((p) => !grades.some((g) => g.grade === p.grade))];
  const { categoryLabel } = getTechnicalSearchLocale(locale);
  const categories = Object.fromEntries(pool.map(({ category }) => [category, categoryLabel(category)]));
  const records = pool.map((item) => ({
    grade: item.grade,
    category: item.category,
    filler: "filler" in item ? item.filler : undefined,
    family: "family" in item ? item.family : "POM",
    mfi: "mfi" in item ? item.mfi : undefined,
    glassFiberContent: "glassFiberContent" in item ? item.glassFiberContent : undefined,
    properties: getPublicCoreProperties<ComparisonGrade["properties"][number]>(item.properties),
  }));
  return <GradeComparison grades={records.slice(0, grades.length)} additional={records.slice(grades.length)}
    categories={categories} locale={locale} labels={labels}>{children}</GradeComparison>;
}
