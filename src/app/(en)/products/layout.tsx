import type { ReactNode } from "react";
import { ProductPartLabels } from "@/components/ProductPartLabels";
import "../styles/products.css";

export default function ProductsLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <ProductPartLabels>{children}</ProductPartLabels>;
}
