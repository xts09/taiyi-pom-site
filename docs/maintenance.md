# Site Maintenance

## Products

Edit one JSON file under `content/catalog/products/<source>/`. Keep `id`, `slug`,
and `grade` stable after publishing. Run `npm run catalog:generate`; never edit
`src/generated/catalog.json` or
`src/generated/engineering-grade-release-slugs.json` directly. The latter is
the small release index used by shared language navigation; generation includes
only indexable `engineering-tds` records. This generated index lists catalog
routes; it does not approve their language coverage. In
`src/i18n/releaseManifest.ts`, the fixed `legacyFiveLocaleNonPomGradeSlugs`
registry identifies the historical five-language engineering-grade batch.
Subsequent records outside it default to English, German, and Simplified
Chinese, even after they are published. Never rebuild the historical registry
from the generated index; add French or Brazilian Portuguese only through an
explicit release-policy change.

The three record kinds are:

- `product`: POM product page data.
- `engineering-tds`: PA6, PA66, and PPA grade data shown as web TDS pages.
- `conductive-entry`: cross-material conductive and antistatic directory rows.

For POM glass-fiber records, maintain `glassFiberContent` as the numeric percentage
supported by the grade's reviewed formulation description. The comparison module
reads this field, not translated copy. Keep the percentage consistent with the
record's existing descriptions; do not infer it from a grade suffix. New POM
comparison property labels also need a Chinese label in
`src/lib/pomGlassFiberComparison.ts` before inclusion in the pilot.

## Grade directories and engineering details

Use `COMPONENTS.md` for canonical presentation ownership. Shared grade rows
live in `src/components/GradeDirectory.tsx`; page selection and URL/focus
behavior live in `src/components/GradeDirectoryPagination.tsx`. Engineering
core-property tables live in `src/components/EngineeringPropertyTable.tsx`.
Keep catalog values and localized copy in their existing data and page owners.
POM-specific processing notes remain in the POM detail templates.

`src/lib/relatedGrades.ts` owns configured related-grade order and peer
fallback. Call it with the page's available candidate set; localized detail
pages must filter candidates through the active language's release policy.
When these owners or boundaries change, update `COMPONENTS.md` and the relevant
implementation entry in `PRODUCT.md` in the same task, as required by
`AGENTS.md`.

## Technical-data material queries

`src/data/technicalDataSearch.ts` owns selection and result ordering;
`src/lib/reinforcedGradeSearch.ts` interprets explicit GF/CF content queries.
Engineering records use their catalog `filler` field, and POM glass-fiber
records use reviewed `glassFiberContent`. Keep these values numeric and
source-supported. Combined glass/mineral filler does not establish an exact
glass-fiber percentage. Engineering result labels use the same catalog fields.
Grade-only, free-text and MFI queries keep their existing matching behavior.

For grade names, `src/lib/gradeSpelling.ts` indexes formatted catalogue codes
without spaces or hyphens, preserving slashes. A collision disables that
normalized match. Only offer spelling suggestions for an empty search after
applying active filters. Keep the original reference for inquiries.

## Functional POM copy

The specialist POM landings use `src/data/pomLandingPages.ts` for English and
`src/i18n/messages/zh-CN-pom-landings.ts` for Chinese. Published grade names may
link through `labelParts`; use only existing, released grade destinations.
Electrical catalogue bands need the measurement-basis note and must not be
expanded into test results without reviewed grade data.

When changing these Chinese strings or the EPTL402 profile in
`zh-CN-pom-grade-expansion-c.ts`, update the matching German, French and Brazilian
Portuguese entries in `src/i18n/functionalPomLocaleOverrides.ts`. The shared
expanded-content translator registers this source through
`expandedLocaleOverrides.ts`; do not edit generated dictionaries to bypass
missing translations. Check rendered button and copy boundaries as well as
page width, since an overflow-hidden Hero can conceal a stretched child.

## TDS PDFs

Store PDFs at:

`public/documents/tds/<polymer>/taiyi-<grade>-tds-en-r<revision>.pdf`

Example: `public/documents/tds/pom/taiyi-etm100pu-tds-en-r01.pdf`.
Set `tds.status` to `pdf`, then add `revision`, `pdfPath`, and `updatedAt` to the
product JSON. Until a PDF exists, keep `tds.status` as `data-only`.

## POM wear-test benchmark

The English and Chinese benchmark pages read `src/data/wearTestEvidence.ts`.
Update a report record there once, then check the benchmark table, its
detail section and the two entry links. Keep original workbooks and internal
review notes under `outputs/`; copy only individually reviewed curves and
specimen photos to `public/images/wear-benchmark/`. Do not copy formulas,
personnel details or whole report screenshots into public files. Preserve
the report's stated units and precision. Keep source discrepancies in the
internal ledger and withhold disputed public fields until verified.

Store run duration as seconds in the public record; `formatWearDuration`
provides the readable table value, while the full-data disclosure preserves
seconds. Approximate load/speed group headings are browsing aids; keep exact
conditions and end state in each record. Preserve `record-*` anchors when
editing disclosures. Image previews may crop via CSS; the enlargement dialog
must display the unchanged original image. Verify keyboard closure, focus
return and grade/source context in the existing Contact form.

Counts in the wear evidence copy are derived from the records. Entry metadata
uses count-free descriptions. The source disclosure distinguishes a page
locator (grade + date) from an original report number. Method and source
fields without technical confirmation remain null and display only inside
the record's source/method disclosure. Never infer repeat counts from the
number of reports received. A dash means a value is not published on this
page; do not describe it as zero or as proof that the original report lacks it.

## SEO

Application-detail search copy in English and Simplified Chinese lives in
`src/i18n/applicationMetadata.ts`, separate from the longer body profiles.
Other languages retain their route's existing metadata composition. Application
grade links use exact indexable POM catalog names and the release manifest; do not
add alias guesses or change technical conditions merely to create a link.

Titles, descriptions, canonical URLs, social metadata, structured data, and the
sitemap are generated from catalog data. Only add a product-level `seo` object
when the default wording needs an intentional override:

```json
{
  "seo": {
    "title": "Custom title | Taiyi Polymer",
    "description": "Custom search description.",
    "image": "/custom-og-image.jpg",
    "indexable": true
  }
}
```

Grade pages are indexable by default. Use `"indexable": false` only when a
real grade must remain accessible but should stay out of search results and the
sitemap. Product aliases redirect permanently to the canonical `slug`.

## Customer case studies

The English `/case-studies` and Chinese `/zh/case-studies` pages are the permanent case overviews. Add verified case records in `src/data/caseStudies.ts`; the overview, Resources preview (first three cases), and overview structured data consume that collection. Keep existing detail URLs stable. Each new detail page also needs its own route, metadata, release-manifest entry and sitemap entry, with only completed languages released. Confirm customer facts and permission for identities, images and test excerpts before publishing. Do not add placeholders or filters merely to fill the overview.

## Before Publishing

Run `npm run prepublish:check`. It regenerates and validates the catalog, runs
the catalog SEO quality gate, checks route collisions and TDS files, runs lint,
type checking and tests, and creates a production build. Resolve failures
before deployment.

For visual changes, follow `docs/site-visual-rules.md` and the rendered-check
requirements in `AGENTS.md`. Data-only edits should not include CSS changes.
