"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createContext, Suspense, useContext, type ComponentProps } from "react";
import { withPartContext, type PartLabel } from "@/lib/partContext";

export const PartLabels = createContext<readonly PartLabel[]>([]);

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

function SelectedPartLink({ href, ...props }: Props) {
  const parts = useContext(PartLabels);
  const selected = useSearchParams().getAll("part");
  return <Link {...props} href={withPartContext(href, parts, selected)} />;
}

export function PartLink(props: Props) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <SelectedPartLink {...props} />
    </Suspense>
  );
}
