import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const sourceRoot = fileURLToPath(new URL("../src/", import.meta.url));
const appRoot = resolve(sourceRoot, "app");

// These page-specific styles still serve their localized page wrappers. Migrate
// them with their own visual acceptance before removing the exceptions.
const existingPageStyles = new Map([
  [
    resolve(sourceRoot, "components/localized/LocalizedAboutPage.tsx"),
    resolve(appRoot, "(en)/about/AboutPage.module.css"),
  ],
  [
    resolve(sourceRoot, "components/ContactPage.tsx"),
    resolve(appRoot, "(en)/contact/ContactPage.module.css"),
  ],
]);

function componentFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return componentFiles(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

test("shared components do not depend on route-owned implementations", () => {
  const violations = [];
  for (const file of componentFiles(resolve(sourceRoot, "components"))) {
    const source = readFileSync(file, "utf8");
    const { importedFiles } = ts.preProcessFile(source, true, true);
    for (const { fileName: specifier } of importedFiles) {
      let target;
      if (specifier.startsWith("@/")) {
        target = resolve(sourceRoot, specifier.slice(2));
      } else if (specifier.startsWith(".")) {
        target = resolve(dirname(file), specifier);
      }
      if (!target) continue;
      const routePath = relative(appRoot, target);
      if (routePath.startsWith("..") || isAbsolute(routePath)) continue;
      if (existingPageStyles.get(file) === target) continue;
      violations.push(`${relative(sourceRoot, file)} -> ${specifier}`);
    }
  }
  assert.deepEqual(violations, [], "Move reusable implementations into src/components; page-specific style exceptions are explicit above.");
});
