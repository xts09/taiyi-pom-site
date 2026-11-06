import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tokenSource = readFileSync(resolve(projectRoot, "tokens.css"), "utf8");
const buttonSource = readFileSync(
  resolve(projectRoot, "src/components/ui/button.module.css"),
  "utf8",
);
const fieldSource = readFileSync(
  resolve(projectRoot, "src/components/ui/field-control.module.css"),
  "utf8",
);

function readConsumerStyles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return readConsumerStyles(path);
    if (!entry.name.endsWith(".css")) return [];
    return [{ path, source: readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "") }];
  });
}

test("runtime design-token references resolve within the token registry", () => {
  const definitions = new Set(
    [...tokenSource.matchAll(/--(ds-[\w-]+)\s*:/g)].map(
      ([, token]) => token,
    ),
  );
  const references = [
    ...tokenSource.matchAll(/var\(--(ds-[\w-]+)/g),
  ].map(([, token]) => token);
  const unresolvedTokens = [
    ...new Set(references.filter((token) => !definitions.has(token))),
  ].sort();

  assert.deepEqual(unresolvedTokens, []);
});

test("CSS consumers reference registered design tokens", () => {
  const consumers = readConsumerStyles(resolve(projectRoot, "src"));
  const definitions = new Set(
    [...tokenSource.matchAll(/(--ds-[\w-]+)\s*:/g)].map(([, token]) => token),
  );
  const unresolved = consumers.flatMap(({ path, source }) =>
    [...new Set([...source.matchAll(/var\(\s*(--ds-[\w-]+)\s*[,)]/g)].map(([, token]) => token))]
      .filter((token) => !definitions.has(token))
      .map((token) => `${path}: ${token}`),
  );

  assert.deepEqual(unresolved.sort(), [], "Register design tokens or use the canonical role in each CSS consumer.");
});

test("shared controls retain dual-surface and forced-colors focus indicators", () => {
  assert.match(tokenSource, /--ds-focus-ring-contrast:/);

  for (const source of [buttonSource, fieldSource]) {
    assert.match(source, /:focus-visible/);
    assert.match(source, /var\(--ds-focus-ring-contrast\)/);
    assert.match(source, /@media \(forced-colors: active\)/);
    assert.match(source, /outline-color: Highlight/);
  }
});
