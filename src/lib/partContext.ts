export function componentCategoryHref(path: string, slug: string) {
  if (!path.startsWith("/products/categories/")) return path;
  return `${path}?part=${encodeURIComponent(slug)}`;
}

export type PartLabel = { slug: string; title: string };

export function withPartContext(
  href: string,
  parts: readonly PartLabel[],
  selected: string[],
) {
  if (selected.length !== 1) return href;
  const part = parts.find(({ slug }) => slug === selected[0]);
  if (!part) return href;

  const [path, hash] = href.split("#");
  if (path.endsWith("/contact") && hash?.startsWith("inquiry?")) {
    const context = new URLSearchParams(hash.slice("inquiry?".length));
    if (context.has("application")) return href;
    context.set("application", part.title);
    return `${path}#inquiry?${context}`;
  }
  if (!/^\/(?:[a-z-]+\/)?products\/[a-z0-9-]+$/.test(path) || hash) return href;
  return `${path}?part=${encodeURIComponent(part.slug)}`;
}
