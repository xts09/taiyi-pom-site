import type { ReactNode } from "react";
import { ProductPartLabels } from "@/components/ProductPartLabels";
import { getLocalizedLocale } from "@/i18n/config";
import "../../(en)/styles/products.css";

export default async function LocalizedProductsLayout({
  children,
  params,
}: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const locale = getLocalizedLocale((await params).locale);
  return <ProductPartLabels locale={locale?.urlSegment}>{children}</ProductPartLabels>;
}
