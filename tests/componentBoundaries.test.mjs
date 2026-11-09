import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const sourceRoot = fileURLToPath(new URL("../src/", import.meta.url));
const appRoot = resolve(sourceRoot, "app");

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
      violations.push(`${relative(sourceRoot, file)} -> ${specifier}`);
    }
  }
  assert.deepEqual(violations, [], "Move reusable implementations and their styles into src/components.");
});
