# Taiyi POM Site PRD

This file is the product, content, design, and acceptance reference for the Taiyi Polymer website. It is not runtime code. Use it to keep future page edits, AI-generated content, component choices, and visual polish aligned with the site's business goal, brand direction, implementation scope, and release quality bar.

## Approved Release Scope (2026-10-17)

The homepage body, precision-gear and engineering-GF compositions, application
part groups, shared reading controls and inquiry diagnostics are approved for
release together. Internal component acceptance pages remain development-only.
The current production Header remains the released navigation owner; the local
navigation revision and its related tokens, messages, examples and tests stay
outside this release. Actual deployment timing and verification evidence belong
under `outputs/site-release-2026-10-17/`.

## Concept / Demo Scope — 2026-10-10

The content-evidence, approved-style, catalog, localization, SEO and release
requirements in this document apply to production adoption. A requested
independent concept/Demo may explore new typography, palette, layouts, copy,
sample figures, placeholders and generated imagery before those checks.
Identify the deliverable as a demo in its title or delivery notes; avoid repeated
warnings inside the page. Do not block visual exploration on a complete document
inventory, certification audit or live form implementation.

Treat the working baseline and historical approvals as context for production
repairs, not as immutable art direction for a new concept or requested redesign.
Preserve the identity/content elements explicitly required by the current user
brief. Validate content, routes, functional contracts and release requirements
when a direction is selected for production; keep experimental assets and data
out of production until that adoption work is requested.

## Current Working Baseline

Release acceptance uses checks tied to the exact commit being released:
catalog/code/build validation plus the production browser regression in
`playwright.release.config.ts`. Keep its SHA-tagged logs, traces and screenshots
as release evidence. See `docs/launch-checklist.md` for the scope and the separate
remote deployment/branch-protection requirements.

Resolve the active branch, commit, and working-tree state from Git at the start
of each task. Branch names and dirty-file lists are intentionally not treated as
product requirements because they become stale between maintenance sessions.
The current homepage and main navigation baseline is:

- Header, mega menu, homepage content, and inner-page modules use the shared
  `92rem` maximum rail with fluid side gutters defined by the runtime site
  variables.
- The local Header adopts the selected single-row layout (2026-10-17).
  Wordmark, Products, Applications, Resources, News, About, Contact, native
  language and Find TDS share one vertical center. Wide desktop includes the
  inline HIGH-PERFORMANCE / ENGINEERING PLASTICS descriptor; compact desktop
  hides the supplementary descriptor. Hero routes retain continuous dark
  frosted glass and inner routes retain white. Products keeps the POM,
  polyamide and conductive/antistatic groups; POM distinguishes performance
  from reinforcement/fillers with Base Resin separate. The change is local;
  it has not been included in the production release above. Existing routes,
  full grade-data descriptions and language destinations remain authoritative.
- Homepage content uses cold white and canvas surfaces, with fine rules for
  support items, catalogue rows and manufacturing facts. Avoid decorative grid
  overlays and unnecessary nested panels.
- The first screen stays restrained and image-led. Below-hero content remains
  visible without entrance or scroll effects; hover/focus feedback serves links.
- The homepage hero copy is a lower-left material statement with a single
  H1 and the existing title column. Headings use IBM Plex Sans with Chinese
  sans fallbacks. Body copy keeps its existing measure. Do not restore the old
  72px upward translation. Mobile reserves the header height plus 32px before
  the copy; existing Hero copy and video ownership remain unchanged.
- The shared language selector exposes one native-name disclosure on desktop.
  Mobile uses a native-language select in the persistent full-screen menu
  footer, retaining equivalent-route and Contact-context destinations.

- The Resources mega menu includes an explicit grade-data/TDS entry to the
  localized `/technical-data-sheets` directory. The desktop TDS action and
  mobile data link lead to that same released directory; this entry does not
  imply a separate site-wide resource search.

### Homepage Hero — Local Implementation, 2026-10-16

The English homepage uses the approved high-performance material statement,
with manufacturer identity and modified POM positioning in the supporting copy:

- English H1: `High-Performance Engineering Plastics`
- English Hero body: `Taiyi Polymer is an engineering plastics manufacturer with modified POM at its core and a portfolio extending to PA6, PA66 and PPA. We develop tailored materials for wear resistance, low friction, reinforcement, conductivity and antistatic performance—helping customers move new ideas toward production.`
- English SEO title: `Engineering Plastics & Modified POM Manufacturer | PLATFORM®`
- English meta description: `Taiyi Polymer is a manufacturer of high-performance engineering plastics, specializing in modified POM and custom PA6, PA66 and PPA compounds for industrial applications.`
- Chinese: `面向精密注塑零部件的工程塑料制造商`

Existing i18n fields own this English copy and metadata, rendered once inside a
single H1 using the existing responsive title column and type scale. Other
languages retain their current copy and metadata. Hero media, eyebrow, CTA links,
canonical/language alternates, Open Graph configuration, structured data and all
homepage body modules retain their existing owners. Open Graph and Twitter text
continue to follow the homepage title and description through the existing
metadata builder. The Organization schema retains the legal company name and
uses Taiyi Polymer as its alternate public name.

The website uses its existing IBM Plex Sans typography and Chinese sans
fallbacks. Homepage H1 copy remains owned by the existing translation fields.

### Navigation Adoption — Local Implementation, 2026-10-15

The reviewed navigation proposal is adopted in the shared Header across
released languages and route families. Product groups reuse the Home material
builder; industry/component destinations and released Resource entries reuse
their registries. Desktop uses company utilities, business navigation and TDS;
tablet/phone uses a full-screen drill-down menu with Back, Close, TDS and
language selection. `/design-system#navigation` now defaults to the actual
Header, with the original concept retained as a reference. The current visual
and ownership contracts live in `DESIGN.md` and `COMPONENTS.md`.

This records local implementation, not a deployment. Verification evidence
is under `outputs/hero-navigation-adoption-20261015/`.

### Homepage Body Adoption — Local Implementation, 2026-10-14

The homepage body uses the existing Hero in English, Chinese, German, French
and Brazilian Portuguese. The local composition revised on 2026-10-17 opens
with the material photograph and POM/PA6/PA66/PPA links, followed by component
images, industry photos, project support, manufacturing and laboratory evidence,
then four inquiry paths. This revision is a local preview; publishing remains
paused. Public routes, metadata and release boundaries retain their owners.

The Products overview uses the three-column material catalogue in place of its
former family list, ahead of requirement-based selection: POM, PA6/PA66/PPA,
and conductive/antistatic compounds. Its compact density reduces row spacing
and padding. Its local Hero pairs a natural-POM material photograph with an
introduction to material properties, typical parts and product families, plus
one TDS action. The directory follows directly, with requirement-based selection
below. The introduction is owned by `Products.hero.body` in all five languages.
Its H1 names the page's task: “Materials & Grades” / “材料与牌号”, with native
equivalents in German, French and Brazilian Portuguese.
Counts are derived from the current catalogue; conductive coverage
is expressed as polymer matrices, separate from individual published grades.
POM subfamily totals do not double-count the ultra-high-flow subset of base
resin. The mobile catalogue expands one group at a time; component and industry
cards use compact two-column layouts. Evidence uses existing Yancheng factory
and laboratory photographs, company figures and original certificate PDFs.

TDS links open the data directory. Sample, grade evaluation and supply links
open the existing localized Contact flow with the corresponding intent.
Localized POM grade data tables' document requests use the `tds` intent and
retain the grade, material and source. Localized TDS browse descriptions derive
their total from the displayed grade groups.

The blue curve is a decorative generated asset, not a manufacturing photograph.
Task evidence is saved in `outputs/home-adoption-20261014/`; this entry records
local implementation rather than a deployment.

### Internal Component Acceptance — 2026-10-10

`/design-system` is a development-only review surface for the shared UI system.
It remains a long-term internal tool, maintained alongside shared components,
approved variants, tokens, and interaction states. `COMPONENTS.md` defines its
maintenance contract and stable section entries; `AGENTS.md` applies that
contract to future production UI tasks.
It uses the existing runtime tokens and production components, plus the initial
shadcn Field composition adapter. It is excluded from public navigation and
sitemaps, marks itself `noindex`, and returns not-found outside development.
It does not add a customer-facing route or change the approved release scope.
Component ownership and migration boundaries remain documented in
`COMPONENTS.md`; rendered task evidence is kept under
`outputs/component-system-20261010/`.

The development-only `/design-system/engineering-gf` companion calls the real
PA66 landing composition for shared-component verification. Its production
release gate remains owned by the release manifest.

The Home acceptance coverage includes material catalogue and image-entry
specimens at `/design-system#home-patterns`, shared photos/figures/documents at
`/design-system#evidence`, and the complete body at `/design-system/home`.
The companion selects existing localized messages with `?lang=zh`, `en`, `de`,
`fr` or `pt-br` and uses the production body components and inquiry destinations.
It follows the same development-only, noindex and public-navigation/sitemap
boundaries. The Home Hero remains on the production homepage.

The gallery and Home companion share a sticky section index and preview-language
selector. The gallery's `?lang=` selects existing Home/evidence messages and
localized destinations; the internal interface stays Chinese. Switching language
preserves the current recognized section. Links to the full composition and
actual homepage retain that language. These are internal acceptance controls
and do not change public navigation, page content or release coverage.

The gallery's `#navigation` specimen loads the actual localized Home or Products
page in one isolated preview, covering the shared Header's dark/white surfaces,
menus, language control and responsive states. Its scene and viewport controls
remain internal. On mobile, the gallery and Home companion use a single-row
native category selector beside the language selector, retaining the stable
anchors and current-section state.

### Approved Release Scope (2026-10-07)

The October 6–7 optimization batches are approved for release together:
engineering-GF filtering and copy, reinforced-grade queries, functional-POM
copy, buyer enquiry copy, and the seven reviewed application-detail group
compositions. Their dated `Local Implementation` entries below describe the
original review state, rather than the current deployment status. The actual
deployment date, exact release commit and acceptance evidence are recorded
under `outputs/release-20261007-site-optimization/`.

### Active Implementation Snapshot (2026-09-22)

This snapshot records durable implementation ownership. Live branch names,
commit hashes, dirty files, sitemap totals, and build counts must be read from
the repository or generated output rather than copied forward as current facts.
Later dated implementation entries supplement this baseline; `COMPONENTS.md`
remains the canonical reference for shared component ownership.

- English route owners live under `src/app/(en)/**`; localized route owners live
  under `src/app/[locale]/**`. Shared components and data remain under
  `src/components/**` and `src/data/**`.
- Inspect `git status --short` before editing and preserve intentional existing
  changes. Do not infer the current worktree from this document.
- Resources are organized by buyer task: Choose a Material, Process & Troubleshoot, and Find Data. `src/data/resourceNavigation.ts` is the shared navigation source used to keep the Resources mega menu and Resources page language aligned.
- The English and Chinese material-selection guide starts its technical
  sections immediately after the introduction and article navigation. The
  representative image follows the first section; duplicate introductory
  comparison callouts and image tags are omitted. Technical sections,
  comparison matrices, validation requirements and related links remain.
- Wear/low-friction POM landing summaries use compact descriptive facts rather
  than a metric rail. Conductive/antistatic POM keeps a small pellet reference
  beside its descriptive facts instead of a second large image panel. Both
  released languages share these layouts without changing catalogue data.
- EMS102 is a separate POM grade record sourced from the supplied property sheet.
  Its detail page is released in English, German, French, Brazilian Portuguese,
  and Chinese. The uncertain `5%` moisture entry from the supplied sheet is
  excluded. A user-approved POM-family processing guidance range of `0.2-0.4%`
  is stored in each POM catalog record and displayed separately from tested
  properties. Unverified wear-test results are excluded. Only a TDS request is indexed for EMS102;
  grade-specific SDS, COA, REACH, and RoHS documents are not established by the
  supplied sheet. ESO102
  is the confirmed name used in place of the former ES0162 references in the
  wear/low-friction selection content; this naming correction does not create
  a separate ESO102 catalog record.
- The English and Chinese wear-test benchmark at
  `/resources/pom-wear-benchmark` is the detailed public owner for six
  report-level test records, grouped by recorded conditions. It shows the
  published measurements, original process curves and available specimen photos.
  Disputed measurements and undefined friction-coefficient values stay in the
  internal review ledger until verified. The
  wear/low-friction selection guide and specialist POM landing link to it
  without duplicating the numeric table. The source workbooks, EPS055
  formulation and internal review files are excluded from public assets.
  German, French and Brazilian Portuguese do not yet have a localized
  benchmark page. This report collection does not assert a controlled
  grade-level wear ranking.
- The wear benchmark presents two approximate load/speed groups with each
  record's run time and end state. Mobile tables keep grade, mass loss and
  run time visible together. Grade records expand in place with working deep
  links, original-image enlargement and grade-specific Contact context.
  The selection guide and specialist landing remain the related-reading paths.
- `/resources` has an image-led technical hero, task navigation, grouped resource lists, and a restrained contact path. Do not turn it back into a collection of unrelated cards.
- Products, Applications, and Resources mega-menu item underlines now share the `mega-nav-label` implementation. Their thickness, color, offset, animation, and text-width behavior should remain visually consistent.
- The dark homepage header and its expanded menu are one frosted-glass material system. Inner pages use the white header and white expanded menu with no gap between them.
- A cross-material Conductive / Antistatic page can support search intent and specialist inquiries without becoming a primary top-navigation branch. Keep the main product architecture focused on established material families.
- Dated release sections below preserve historical milestone counts. They do not
  state the current sitemap size, test count, or deployment status unless the
  section explicitly carries a newer verification date.

### Component Solution Structure (2026-08-08)

- Component-led content belongs to the Applications family. `/components` is the hub, with one detail route per component family; it is not a new top-level navigation branch and it is not part of Resources.
- The initial six families are Precision Plastic Gears, Bushings and Sleeves, Conveyor Chain Components, Valve Spools and Cartridges, Textile Guide Components, and IC Handling Trays.
- Applications, its mega menu, and the Footer expose the component hub without listing every child route in global navigation.
- The hub and six initial detail routes now contain verified engineering content, useful component imagery, and complete internal-link paths. Keep the hub and only detail routes backed by `componentSolutionDetails` indexable and included in `sitemap.xml`; future scaffold routes remain `noindex, follow` and excluded until they pass the same content, imagery, and internal-link gate.

### Historical Localization Rollout (2026-08-13 to 2026-08-14)

The initial phased releases are preserved in the
[historical rollout records](docs/archive/2026-09-30-retired-rules.md#early-localization-rollout).
Use Current Language Release Policy below for current coverage and review requirements.

### Multilingual Product Decision Pilot (2026-08-15)

- Batch 3A extends the public `de`, `fr`, and `pt-br` funnel to `/products/categories/base-pom-resin`, `/products/xt-100-base-pom-resin`, and `/technical-data-sheets` under each locale prefix.
- The localized category, XT-100 evidence page, technical-data entry, and Contact handoff form one reviewed path. Product values, units, methods, and document status continue to come from the shared product source; server-only dictionaries localize interface and evaluation copy without duplicating technical records.
- The English source pages and all three localized versions emit reciprocal `en`, `de`, `fr`, `pt-BR`, and `x-default` alternates, self-canonicals, language-switcher destinations, and unique sitemap entries.
- Unreleased localized product aliases remain unavailable. Localized technical-data query variants are `noindex, follow` and canonicalize to the clean language landing page; dynamic search results are not part of this release.
- Category rows without a reviewed localized grade page route to the localized project-review form instead of exposing English fallback copy on a localized URL.
- The next expansion should follow the same gate for priority POM categories and reviewed cross-reference grades before translating Resources, Applications, and Components linked from those grades.

### Multilingual Product Decision Expansion (2026-08-15)

- Batch 3B first slice adds reviewed ETM450 and ETM750 grade pages under `de`, `fr`, and `pt-br`, creating six additional localized product URLs while retaining the existing unprefixed English source pages.
- The localized Base POM Resin category now links ETM450, ETM750, and XT-100 to released grade pages. The localized technical-data page presents the same three reviewed grades and preserves locale and grade context when handing off to Contact.
- Product values, units, methods, and document status remain sourced from the shared catalog. Localized grade profiles explain selection focus, application fit, processing limits, and validation boundaries without duplicating or overstating technical records.
- Each released grade language group emits self-canonicals and reciprocal `en`, `de`, `fr`, `pt-BR`, and `x-default` alternates. The sitemap contains 196 unique URLs, including all six new localized grade URLs without duplicates.
- Technical-data query variants remain `noindex, follow`. Competitor-grade mappings whose evidence status is still `screening-seed` remain internal and must not be published as static comparison pages or equivalence claims.

### Multilingual Reviewed Grade Expansion (2026-08-16)

- Batch 3C adds reviewed EGB25 and EGH502H grade pages under `de`, `fr`, and `pt-br`, extending the public product-decision funnel with six localized grade URLs.
- EGB25 remains identified as 25% glass-bead-filled POM; EGH502H remains identified as 25% glass-fiber-reinforced POM. Shared catalog records continue to own all values, units, methods, applications, and document status.
- The localized technical-data entry lists the two grades only after their full page copy is reviewed. Their category breadcrumb labels are localized, while unreleased category destinations continue to use the existing English URL instead of exposing an incomplete localized category page.
- Each grade language group uses a self-canonical and reciprocal `en`, `de`, `fr`, `pt-BR`, and `x-default` alternates. Clean grade URLs are indexable and included in sitemap; technical-data query variants remain `noindex, follow`.
- The generated sitemap now contains 202 unique URLs, including the six new localized grade URLs without duplicate `<loc>` entries.
- Public wording describes independent PLATFORM candidates for technical evaluation. It does not expose a competitor matrix or claim equivalence, direct replacement, or automatic application approval.

### Multilingual Reinforced POM Category Expansion (2026-08-16)

- Batch 3D publishes the Glass Bead Filled POM and Glass Fiber Reinforced POM category pages under `de`, `fr`, and `pt-br`, adding six reviewed localized category URLs.
- The glass-bead category links the released EGB25 page in the current language. The glass-fiber category links the released EGH502H page in the current language; unreleased grade rows hand off to the localized Contact route with category and grade context instead of exposing incomplete localized detail pages.
- Category copy explains shrinkage, fiber orientation, stiffness, tooling, processing, documents, and project-validation boundaries without duplicating technical values from the shared catalog or making automatic suitability claims.
- Each category language group uses a self-canonical and reciprocal `en`, `de`, `fr`, `pt-BR`, and `x-default` alternates. All six clean category URLs are indexable and included in sitemap.
- The generated sitemap now contains 208 unique URLs. Dynamic technical-data queries, aliases, and internal preview pages remain outside this localized release.

### Multilingual High-Impact POM Expansion (2026-08-16)

- Batch 3E publishes the High-Impact POM category and the reviewed EHI402T and EDR180 grade pages under `de`, `fr`, and `pt-br`, adding nine localized URLs.
- The category presents all six catalogued high-impact grades. EHI402T and EDR180 link to their reviewed current-language pages; unreleased grade rows hand off to localized Contact with category and grade context instead of exposing incomplete localized detail pages.
- Shared catalog records continue to own values, units, methods, applications, and document status. Localized copy explains impact, low-temperature, elongation, flow, geometry, notch, processing, and part-validation boundaries without claiming automatic suitability.
- Each released category and grade language group uses a self-canonical and reciprocal `en`, `de`, `fr`, `pt-BR`, and `x-default` alternates. The nine clean localized URLs are indexable and included in sitemap.
- The generated sitemap now contains 217 unique URLs. Dynamic technical-data queries, aliases, unreviewed grades, and internal preview pages remain outside this release.

### Simplified Chinese Core Funnel Release (2026-08-21)

- Simplified Chinese is a peer public language at `/zh`, using `zh-CN` for the HTML language and `hreflang`, `zh_CN` for Open Graph, and `ZH` / `简体中文` in the shared language switcher.
- The release is intentionally limited to the same 15 reviewed core-funnel paths already published in German, French, and Brazilian Portuguese: Home, Products, four POM category pages, seven grade pages, Technical Data, and Contact.
- Every released Chinese route has complete reviewed page copy, a self-canonical, reciprocal `en`, `de`, `fr`, `pt-BR`, `zh-CN`, and `x-default` alternates, and a unique sitemap entry. Shared technical values, units, methods, and document status remain catalogue-owned.
- At this initial checkpoint, legal pages, unreleased solution pages, and other unreleased product routes continued to use their existing English destinations with the visible `EN — 英文内容` boundary marker. The later Chinese releases below supersede this statement for every route family admitted by the current release manifest, including all POM, PA6, PA66, and PPA grade details; routes that remain unreleased for a locale still fail closed instead of exposing partial localized pages.
- The internal `/zh/i18n-preview` route remains `noindex` and excluded from public navigation, alternates, and sitemap. Any localized route not admitted by the current release manifest intentionally returns 404.

### Simplified Chinese Applications Release (2026-08-21)

- The Applications directory and all eight reviewed application-detail routes are published as one atomic Simplified Chinese family at `/zh/applications/**`; German, French, and Brazilian Portuguese application URLs remain unavailable.
- Chinese application pages retain the established part-first layout and reuse shared source records for imagery, material links, and technical structure. Localized profiles own visible titles, descriptions, image alternatives, parts, engineering review groups, and cautious candidate-material wording.
- Each English/Chinese application pair emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` language group. All nine Chinese URLs are indexable sitemap entries and appear in the contextual language switcher.
- Links from Chinese application pages to the released Components family retain `/zh`. Unreleased product families continue to use the existing English URL with the visible `EN — 英文内容` boundary marker; Contact, released POM categories, and Technical Data remain in Chinese.

### Automotive Application Narrative Pilot (2026-08-22)

- `/zh/applications/automotive` now follows an explicit part-function-to-material path: establish the component function and operating conditions, compare twelve component-specific concerns, narrow four candidate material directions, and hand the known requirements into a project discussion.
- The four starting inputs name function and failure mode, motion and load, dimensions and assembly, and environment and documentation. The page no longer uses generic audit or review language that leaves the next engineering action undefined.
- IATF 16949:2016 appears as concise manufacturing quality-management evidence with the visible qualifier `For plastic-granule manufacturing`; the linked certificate remains the source for the complete certified scope.
- German, French, and Brazilian Portuguese automotive-path mappings are synchronized with this pilot so the strict locale dictionaries continue to fail closed without Chinese fallback. This later pilot supersedes the earlier availability statement for the automotive detail route only; the other seven application narratives retain their existing content until reviewed separately.

### Application Narrative Rollout (2026-08-22)

- The seven remaining Simplified Chinese application details now follow the automotive pilot's explicit task chain: define the part duty and operating conditions, compare component-specific concerns, narrow candidate material directions, and pass the known requirements into grade-data, sample, or project-validation work. The covered routes are motion components, conveyor automation, textile machinery, water control, washing-machine components, electronics, and outdoor equipment.

- Each route owns four domain-specific starting inputs and a domain-specific next step. Generic `audit`, `review`, and `screening` language has been removed from these seven visible Chinese profiles; source imagery, route URLs, Chinese H1 labels, Hero structure, and application-page layout remain unchanged. IATF 16949:2016 evidence remains automotive-only and was not propagated to unrelated application domains.
- English and Simplified Chinese remain the manually maintained source languages. German, French, and Brazilian Portuguese receive statically generated application-narrative dictionaries, then pass through source-aware engineering terminology corrections and compact human overrides for CTAs and ambiguous terms such as grade, water circuit, motion, and current failure. Next.js owns locale routing and static rendering; it is not treated as a translation engine, and runtime pages do not wait on a third-party translation service.
- Strict locale auditing covers 753 visible strings per generated language across the seven routes. German, French, and Brazilian Portuguese each report zero Chinese fallback, zero known ambiguous machine terms, and zero invalid grade terminology. The shared locale dictionaries still fail closed when a generated or reviewed translation is absent.
- The application-detail Hero action now caps its mobile width without forcing short labels to become full-width. This allows long Portuguese CTAs to wrap inside the Hero card at `390x844` while preserving a single-line desktop action at `1920x1080`.
- Rendered acceptance covered representative Chinese routes for motion, conveyor automation, water control, electronics, and outdoor equipment; German electronics, French water control, Brazilian Portuguese outdoor equipment, and the Chinese automotive regression. Inspected states had four starting inputs, no generic audit wording, no horizontal overflow, no Chinese fallback in generated locales, and no browser warnings or errors. TypeScript and all 27 i18n pilot tests passed.

### Washing Machine Application Label and Page Title Separation (2026-08-26)

- Homepage cards and compact navigation use the short labels `Washing Machine`, `Waschmaschine`, `Machine à laver`, `Máquina de lavar`, and `洗衣机` across the five released languages.
- The formal application-detail title retains component meaning as `Washing Machine Components`, `Waschmaschinenkomponenten`, `Composants de lave-linge`, `Componentes para máquinas de lavar`, and `洗衣机零部件`. H1, metadata, breadcrumbs, WebPage JSON-LD, and other page-title references use this formal title.
- The stable route remains `/applications/washing-machine-components` in every language. No redirect, canonical, hreflang, sitemap, or indexability behavior changes with the label split.

### Simplified Chinese Resources Release (2026-08-21)

- The Resources directory, its three task categories, and all 14 reviewed technical articles are published as one atomic Simplified Chinese family at `/zh/resources/**`; German, French, and Brazilian Portuguese resource-detail URLs remain unavailable.
- Chinese Resources preserve the established directory, category, long-article, guide-explorer, and FAQ-explorer layouts. All visible controls, article navigation, search states, accessibility labels, metadata, and structured-data language signals are localized; Unicode section IDs keep Chinese article and explorer navigation functional.
- Each English/Chinese resource pair emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` language group. All 18 Chinese URLs are indexable sitemap entries and appear in shared Header and Footer navigation only after the family release is complete.
- Links among released Resources, Applications, Components, the three released POM solution pages, Technical Data, Contact, and released product routes retain `/zh`. Links to unreleased solution pages or product families continue to use the existing English URL with the visible `EN — 英文内容` boundary marker.
- Production verification covered the directory, category, long-article, guide search, FAQ search, mobile article navigation, white and dark Header states, and the English Resources regression at `1920x1080` and `390x844`. The production build generated all 17 Chinese resource detail paths; representative Chinese routes returned `200`, while an unreleased German resource detail returned `404`.

### Simplified Chinese About and Components Release (2026-08-21)

- The reviewed About page, Components directory, and all six component-detail routes are published in Simplified Chinese at `/zh/about` and `/zh/components/**`; German, French, and Brazilian Portuguese variants of these families remain unavailable.
- Chinese Components preserve the established part-first engineering structure. Shared component records continue to own images and technical organization, while complete Chinese profiles localize selection logic, review inputs, process steps, technical accordions, related paths, metadata, and structured-data language signals.
- Each English/Chinese page pair emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` language group. All eight Chinese URLs are indexable sitemap entries and appear in the contextual language switcher only after the complete family release.
- Links among released About, Components, Applications, Resources, Products, Technical Data, and Contact routes retain `/zh`. Chinese component material-review CTAs enter the released modified-POM solution map with the relevant requirement anchor.
- Rendered verification covered About, the Components directory, a representative component detail, an expanded technical accordion, and the English component regression at `1920x1080` and `390x844`. All 71 tests and the production build passed; unreleased German About and Components routes returned `404` during runtime verification.

### Simplified Chinese POM Solution Release (2026-08-21)

- The three established POM solution entrances are published in Simplified Chinese at `/zh/modified-pom-compounds`, `/zh/wear-resistant-low-friction-pom`, and `/zh/conductive-antistatic-pom`. The broader cross-material conductive page was still English at this checkpoint and is published by the later Engineering Entry Completion release below.
- The modified-POM page continues to own part-requirement direction selection, while the Products directory owns family and grade browsing. The wear/low-friction and conductive/antistatic pages retain their narrower application-screening intent and route users to released Chinese technical guidance, Applications, Technical Data, and Contact where available.
- All three pages reuse the established `PomLandingPage` structure without CSS or layout changes. Fixed interface labels, FAQ content, project inputs, metadata, JSON-LD language signals, internal paths, and English-destination badges are localized; grade names, MFI values, filler percentages, and electrical ranges remain unchanged.
- Each English/Chinese page pair emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` language group. The three Chinese URLs are indexable sitemap entries; German, French, and Brazilian Portuguese variants remain unavailable.
- Rendered verification covered all three pages at `1920x1080` and `390x844`, plus the three English defaults. The routes had no horizontal overflow, the conductive page retained all four published electrical directions, and non-Chinese localized samples returned `404`.

### Simplified Chinese POM Directory Release (2026-08-21)

- The POM material-family and grade-data hub is published in Simplified Chinese at `/zh/products/categories/pom`. It remains distinct from the modified-POM solution page: the directory owns family and grade browsing, while `/zh/modified-pom-compounds` owns part-requirement direction selection.
- The page presents all nine POM screening families and all 40 catalogued POM grades with reviewed Chinese descriptions. Shared catalog records continue to own grade names, MFI, tensile, HDT, color, and document values.
- All nine released Chinese family pages and all 40 catalogued POM grade pages retain `/zh`. Grade names and technical values remain catalogue-owned while each Chinese destination provides a reviewed, grade-specific screening explanation.
- The English and Chinese POM directory pages emit self-canonicals and reciprocal `en`, `zh-CN`, and `x-default` alternates, and both are included as unique sitemap entries. Other localized variants remain unavailable.
- Rendered verification covered the desktop Hero, family rail, grade directory, fixed secondary navigation, and English source regression at `1920x1080`. The `390x844` mobile layout was verified for content width, internal family-rail scrolling, grade rows, applications, FAQ, final inquiry, and zero document-level horizontal overflow.

### Simplified Chinese POM Family Completion (2026-08-21)

- The five remaining POM family directories are published in Simplified Chinese at `/zh/products/categories/wear-resistant-low-friction-pom-compound`, `/zh/products/categories/uv-resistant-pom-compound`, `/zh/products/categories/carbon-fiber-reinforced-pom-compound`, `/zh/products/categories/conductive-antistatic-pom-compound`, and `/zh/products/categories/ultra-high-flow-pom`.
- Together with the four previously released POM categories, the Chinese POM directory now keeps all nine material-family entrances in the current language. The five new pages provide reviewed Chinese screening logic, FAQ and inquiry copy, plus 17 catalogue-aligned grade summaries; grade names and all published technical values remain source-owned.
- At this release checkpoint, unreleased grade-detail destinations still use the established project-evaluation handoff; the later POM grade-directory completion below replaces that boundary after all 40 full Chinese destinations pass review.
- Each new English/Chinese category pair emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` alternates and is included in the sitemap. German, French, and Brazilian Portuguese variants of these five additions remain unavailable.

### Simplified Chinese Base POM Grade Completion (2026-08-21)

- The five remaining Base POM Resin grade pages are published in Simplified Chinese at `/zh/products/etm090nc-base-pom-resin`, `/zh/products/etm130-base-pom-resin`, `/zh/products/etm270-base-pom-resin`, `/zh/products/etm1500-base-pom-resin`, and `/zh/products/etm1800-base-pom-resin`.
- Together with ETM450, ETM750, and XT-100, all eight grades in the Base POM Resin family now have complete Chinese detail pages. Shared catalogue records remain the source of grade names, MFI, mechanical and thermal values, units, methods, colors, applications, and document status.
- The Chinese category and technical-data routes expose all eight reviewed Base POM destinations. German, French, and Brazilian Portuguese category pages continue to link only to grade destinations released for those languages; the five additions do not create localized fallback pages outside Chinese.
- Each new English/Chinese grade pair emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` alternates and is included in the sitemap. Responsive acceptance covers the unchanged shared grade-detail layout at `1920x1080` and `390x844`.

### Simplified Chinese High-Impact POM Grade Completion (2026-08-21)

- The four remaining High-Impact POM grade pages are published in Simplified Chinese at `/zh/products/edr100-high-impact-pom`, `/zh/products/ehi100st-high-impact-pom`, `/zh/products/ehi202t-high-impact-pom`, and `/zh/products/ehi602t-high-impact-pom`.
- Together with EHI402T and EDR180, all six grades in the High-Impact POM family now have complete Chinese detail pages. The localized profiles distinguish toughness improvement, stiffness/toughness balance, general functional molding, and higher impact/elongation screening directions without claiming automatic suitability.
- Shared catalogue records remain the source of grade names, MFI, mechanical and thermal values, units, methods, colors, applications, and document status. The Chinese category and technical-data routes expose all six reviewed high-impact destinations, while German, French, and Brazilian Portuguese retain only the two grade routes already released for those languages.
- Each new English/Chinese grade pair emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` alternates and is included in the sitemap. Responsive acceptance covers the unchanged shared grade-detail layout at `1920x1080` and `390x844`.
- Rendered verification covered the longest desktop family content and the longest mobile family title at `1920x1080` and `390x844`, including grade-row density, CTA wrapping, zero document-level horizontal overflow, and catalogue-owned black/natural color labels.

### Simplified Chinese POM Grade Directory Completion (2026-08-21)

- The remaining 24 POM grade-detail pages are published in Simplified Chinese across the wear-resistant / low-friction, UV-resistant, glass-fiber-reinforced, carbon-fiber-reinforced, and conductive / antistatic families. Together with the 16 previously reviewed pages, all 40 catalogued POM grades now have complete Chinese detail routes.
- Shared catalogue records remain the sole source of grade names, filler content, properties, units, methods, colors, applications, and document status. Localized profiles explain the grade-specific screening direction and preserve project-validation boundaries for friction pairs, weathering exposure, fiber orientation, dimensional control, and electrical test conditions.
- The Chinese POM directory, all nine family pages, and Technical Data now retain `/zh` for every listed POM grade. German, French, and Brazilian Portuguese continue to expose only the grade destinations reviewed for those languages; the 24 additions do not create fallback localized pages outside Chinese.
- Each new English/Chinese grade pair emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` alternates and is included in the sitemap. Automated coverage verifies 40/40 POM routes, profiles, category owners, Chinese links, and language alternates.

### Simplified Chinese Engineering Grade Completion (2026-08-21)

- The PA6, PA66, and PPA category entrances are published at `/zh/products/categories/pa6-compound`, `/zh/products/categories/pa66-compound`, and `/zh/products/categories/ppa-compound`. They provide complete Chinese material-direction, application, FAQ, inquiry, metadata, and structured-data copy while retaining catalogue-owned grades and technical values.
- The three directories and all 75 engineering-plastic detail routes are published in Chinese: 33 PA6, 37 PA66, and 5 PPA. Together with the completed 40-grade POM family, the Chinese product funnel now exposes 115 complete grade-detail pages. Category rows lead directly to `/zh/products/**`, and every detail page links back to its Chinese family directory and to released Chinese related grades.
- A shared Chinese engineering-grade content model owns the reviewed selection explanation, evaluation steps, application directions, document language, metadata, and structured data. Grade names, all property values, units, test methods, and record availability remain generated-catalogue data, preventing translation work from altering technical source values.
- The broader cross-material conductive directory is published at `/zh/products/conductive-antistatic-compounds`. Its Hero, technology architecture, filters, matrix groups, table labels, result states, contact handoffs, metadata, and structured data are Chinese; grade names, polymer abbreviations, and electrical target bands remain source-owned technical identifiers.
- Privacy is published at `/zh/privacy`, and shared Footer and analytics-consent links retain the active locale. The legacy `/zh/about/manufacturing-capabilities` entrance preserves its original intent by redirecting to `/zh/about#manufacturing`; it is not a separate indexable page.
- Each of the 75 engineering-grade English/Chinese pairs emits a self-canonical and reciprocal `en`, `zh-CN`, and `x-default` group and appears once in sitemap. The generated sitemap contains 389 unique locations without duplicates, including all 75 Chinese engineering-grade URLs.
- Rendered acceptance covered representative PA6, PA66, and PPA grade pages at `1920x1080` and `390x844`. There was no horizontal overflow; mobile property cards wrapped long labels without clipping, Hero CTAs remained full-width and equal, related-grade links retained `/zh`, and a real PA6 directory click entered the Chinese detail route. All 80 automated tests, lint, typecheck, and the production build passed; the build generated 821 static pages.

### Localized Technical Search Parity (2026-09-08, Local Implementation)

- German, French, and Brazilian Portuguese now use the shared localized
  technical-data search template alongside Chinese. Published paths, clean-page
  H1 text, metadata, canonical and language-alternate ownership remain unchanged.
- Local dictionaries own interface copy, material labels, document-state wording
  and curated search aliases. Latin aliases match case-insensitively at word
  boundaries; grade identifiers and the shared catalog remain unchanged.
- Visitors can search, filter and expand all 115 published grade links by
  material family. Grade and inquiry destinations retain the active language.
- Search/filter URLs retain the existing noindex and clean canonical policy.
  Registered-document status and preliminary-candidate boundaries remain explicit.
- German was verified first, followed by French and Brazilian Portuguese, with
  English/Chinese search regression. Evidence is recorded under
  `outputs/multilingual-search-2026-09-08/`. This change has not been deployed.

### German, French, and Brazilian Portuguese Full-Site Parity (2026-08-22)

- German, French, and Brazilian Portuguese now publish the same 172 source paths as English and Simplified Chinese. This supersedes the earlier staged-release notes that described Applications, Resources, About, Components, solution pages, product families, or grade details as unavailable in these three locales.
- The completed families include Home, Products, all product directories, 115 grade-detail pages, Technical Data, Contact, Privacy, Applications, Resources, About, Components, the three POM solution entrances, and the cross-material conductive / antistatic directory. The legacy manufacturing entrance continues to redirect to the localized About anchor and is not counted as a separate indexable source page.
- Shared catalogue records remain the sole owner of product names, polymer abbreviations, property values, units, test methods, colors, applications, and document status. Locale dictionaries and source-aware content factories own visible explanatory language, metadata, structured-data language signals, accessibility labels, and internal-link copy without changing technical source values.
- Each released page group emits a self-canonical and reciprocal `en`, `de`, `fr`, `pt-BR`, `zh-CN`, and `x-default` language group. Language navigation exposes all five destinations, internal links retain the active locale, and the sitemap contains 860 unique locations: 172 per public language.
- Representative desktop and `390x844` mobile rendering covered the POM directory, Applications, Resources, and an engineering-grade detail, including long localized titles, navigation, CTAs, cards, breadcrumbs, technical summaries, and document labels. No content clipping or document-level horizontal overflow was observed in the inspected states.
- Release validation passed the 4,376-key dictionary parity and no-CJK-fallback checks for each of the three languages, 81 automated tests, ESLint, TypeScript, and the production build. The build generated 928 static pages.

### Current Language Release Policy

- Acquisition, selection, directory, and landing pages remain complete five-language releases in English, German, French, Brazilian Portuguese, and Simplified Chinese. This includes the PA6, PA66, and PPA glass-fiber landing pages; `/products/categories/glass-fiber-reinforced-ppa-compound` is a landing page rather than a grade-detail route.
- POM grade-detail pages, both existing and newly added, use the same five-language release group.
- Historical five-language non-POM grade-detail records are identified by the fixed `legacyFiveLocaleNonPomGradeSlugs` registry in `src/i18n/releaseManifest.ts`. Those records retain their five-language URL, sitemap, navigation, canonical, and reciprocal alternate coverage. This registry defines the historical release batch; it is not derived from all currently published catalog records.
- Subsequent non-POM grade-detail additions outside that historical registry, including `SPUN-9200` and `SPUN-4500`, default to English, German, and Simplified Chinese. Publishing a later record does not add it to the historical five-language batch. French or Brazilian Portuguese can be added only through an explicit release-policy change after the corresponding localized page is ready.

- Public localized routes require complete translated copy, factual and
  linguistic review, responsive rendered acceptance, reciprocal SEO signals,
  and explicit release-manifest inclusion. A locale URL must not expose
  incomplete English fallback content.
- Internal previews and unreleased localized pages stay out of public
  navigation, sitemap, and language alternates. Previews remain `noindex` in
  metadata and HTTP policy.
- Codex owns linguistic, technical, factual, SEO, and rendered review. User
  confirmation is required only when the approved source does not establish
  an underlying business fact.

### Simplified Chinese Homepage Task-First Narrative (2026-08-22)

- `/zh` is the first homepage to use the task-first manufacturer narrative. The Hero owns the Chinese modified-POM manufacturer position, then routes visitors by three real starting states: part requirements, a performance problem, or an existing reference grade.
- The body now prioritizes the core modified-POM line, all six reviewed component-solution entrances, a three-step screening flow, compact manufacturing evidence, international project support, and a lower-friction inquiry handoff. The six homepage card titles follow the localized detail-page H1 labels for precision gears, bushings and sleeves, conveyor-chain components, valve spools and cartridges, textile guides, and IC handling trays; specific POM family and grade links remain visible and retain `/zh`.
- The manufacturing proof section retains a compact public certificate band for all four current management-system certificates: IATF 16949, ISO 9001, ISO 14001, and ISO 45001. Each certificate uses its verified preview and direct PDF link; detailed certification scope remains on About and in the certificate document rather than expanding the homepage into a credential wall.
- This checkpoint does not change homepage metadata, product technical data, shared navigation, English, German, French, or Brazilian Portuguese homepage content. The English homepage remains the current legacy-layout regression reference until a separately reviewed rollout.
- Rendered acceptance covered `/zh` at `1920x1080` and `390x844`, including the Hero, task deck, equal desktop POM direction grid, application cards, process, proof, final CTA, localized links, and zero document-level horizontal overflow. All 81 automated tests, targeted ESLint, TypeScript, and the production build passed; the build generated 928 static pages.

### Chinese-Master Homepage And Application Alignment (2026-08-22)

- The reviewed Simplified Chinese homepage is now the content-structure master for English, German, French, and Brazilian Portuguese. All five homepages use the same task-first hierarchy: three visitor starting states, four modified-POM directions, six component entrances, three project steps, compact manufacturing and certificate evidence, international-project support, and the final part-requirement inquiry handoff.
- This alignment changes localized copy and content ownership only. Existing homepage URLs, metadata ownership, layout, imagery, navigation, technical catalogue data, and the four-certificate source remain unchanged. Each non-Chinese homepage has manually maintained engineering copy rather than a runtime translation dependency.
- All eight English application-detail routes now use the same shared part-first page model as the Chinese master: four domain-specific starting inputs, component priorities, candidate material directions, supporting component links, and a defined next action. English application content is built from the reviewed Chinese profiles through a static, checked dictionary plus source-aware engineering overrides; no third-party translation call occurs at runtime.
- German, French, and Brazilian Portuguese application details remain derived from the same Chinese profiles and static locale dictionaries. The shared component-guide links retain the active locale whenever that destination is released, and English-destination markers appear only for a real fallback. The navigation label for `下一步` is explicitly owned as `Nächster Schritt`, `Étape suivante`, and `Próxima etapa` rather than accepting the generated English residue.
- IATF 16949:2016 evidence remains limited to the automotive application profile and is described as quality-management-system evidence for plastic-granule manufacturing. It is not propagated to unrelated application domains and does not imply certification of a material or molded automotive component.
- Validation covered the complete five-language homepage message contract, all eight English application profiles, the seven generated German/French/Portuguese application narratives, English automotive and motion-component rendering, German home, Brazilian Portuguese home, and French water-control rendering. Inspected desktop and mobile states had four application inputs where required, no Chinese fallback, no known ambiguous engineering terms, and no document-level horizontal overflow. Targeted ESLint, TypeScript, the 27-test i18n pilot suite, and the application-narrative locale audit passed.
- The five-language homepage now adds one restrained collaboration section between the three-step project flow and manufacturing proof. It describes direct project communication, sample and pilot-quantity validation, and formulation work only where technical targets, validation conditions, and expected production demand are clear. The section makes no fixed response-time, MOQ, delivery, or development-success promise and does not change homepage metadata or route ownership.

### Homepage Material-Family Entry Simplification (2026-08-25)

- The shared five-language homepage no longer asks visitors to choose among three project-starting states before they have established product fit. The Hero now leads directly to one material-family section with four explicit entries: POM, PA6, PA66, and PPA.
- POM is the dominant core-material entrance and links to the POM family directory. PA6, PA66, and PPA remain visible as supporting engineering-plastic families with direct category links. The former four-direction POM tab explorer is removed from the homepage; detailed POM segmentation remains owned by the POM family pages.
- Part-first discovery remains available as a quieter fallback to `/components` below the four material entrances. Component solutions, project flow, collaboration, manufacturing proof, certificates, international-project support, and the final inquiry handoff retain their existing order and ownership.
- Rendered acceptance covered English at `1920x1080` and `390x844`, Simplified Chinese at `1920x1080`, and Brazilian Portuguese at `390x844`. The four localized family links remained visible without horizontal overflow, the Hero and manufacturing-proof section remained intact, and the browser reported no console errors. Targeted ESLint, TypeScript, the 30-test i18n pilot suite, and the production build passed; the build generated 928 static pages.

### Homepage POM Technical Directory Alignment (2026-08-25)

- The active POM area below the four material-family entrances now exposes the buyer information types used by the current product catalogue flow: grade-specific molding-condition guidance, molding technology and troubleshooting resources, the POM grade-family catalogue, POM-filtered grade/TDS search, and a contact path when the required grade is not listed.
- The homepage does not publish universal temperature, pressure, speed, or timing values. Exact processing conditions remain grade-specific and must be checked against the selected grade TDS and validated on the intended machine and mold.
- English rendered acceptance covered the material directory at `1920x1080` and `390x844`, plus the unchanged Hero and manufacturing-evidence section at `1920x1080`; no horizontal overflow or console errors were found. The five-language message contract, targeted ESLint, TypeScript, and the 31-test i18n pilot suite passed. Simplified Chinese source content is complete, but the already-running local dev server retained the pre-change Chinese message module and requires a controlled restart before Chinese rendered acceptance can be claimed.

### Homepage POM Material Intro Distillation (2026-08-25)

- The homepage material module now follows one simple product-story pattern: the four POM, PA6, PA66, and PPA entrances sit above a single POM feature with real material imagery on the left, a concise material introduction on the right, and one localized CTA that explicitly leads visitors to the modified POM range.
- The black pellet image is identified consistently across all five languages with the complete localized material name for carbon-fiber-reinforced POM; the compact caption sits above the existing large `POM` label.
- Processing guides, troubleshooting resources, grade/TDS search, contact prompts, and part-path guidance are no longer repeated inside this homepage module. They remain available on the product, Resources, Technical Data, Contact, and Components routes that own those tasks.
- At desktop the POM feature is a balanced left-image/right-copy composition. Below 64rem it stacks into one reading column while retaining the four family entrances without horizontal overflow.

### Homepage Application-Led Support Consolidation (2026-08-26)

- The five-language homepage now combines the former standalone project-flow and collaboration sections into one application-led support module between Applications and Manufacturing & Validation. The module explains how part requirements guide cross-functional review, trial evidence, formulation assessment, candidate selection, and production preparation.
- The English module copy follows the approved supplied wording. Simplified Chinese uses the review-refined shorter supporting sentence, final validation step, and CTA label to preserve clean line wrapping; German, French, and Brazilian Portuguese retain the same meaning through manually maintained locale dictionaries. No runtime translation or new performance, timing, MOQ, supply, or development-success claim is introduced.
- Project Collaboration remains the three-point support explanation. The three-step Compact Process is presented as a concise sequence within the same module, followed by the localized general inquiry action to Contact. The previous standalone Working Process section and its separate section spacing are removed.

### Homepage Manufacturing Evidence Density Polish (2026-08-26)

Historical layout snapshot; the 2026-10-14 homepage body adoption supersedes
this composition while retaining its factual sources.

- The Manufacturing & Validation section retains the existing factory image, capacity figures, document availability boundaries, certificates, order, and route position. Its desktop intro now uses the canonical 5/7 evidence split, with the supplied production-and-validation explanation beneath the unchanged section heading.
- The three verified company figures remain unchanged while their panels use a more compact vertical rhythm. Project Documents remains one full-width evidence surface, now pairing the existing availability statement and Contact handoff with semantic TDS, SDS, COA, REACH, and RoHS descriptions; the Contact URL uses the existing source-context helper and adds no route.
- Desktop certificate content, color, and four-column structure remain unchanged. Intermediate and mobile layouts use two certificate columns without horizontal scrolling; the document terminology and supplied explanation are maintained across all five released languages without adding a new performance or compliance claim.

### Homepage First-Two-Screen Brand And Voice Baseline (2026-08-27)

Historical material-opening layout; the restrained Hero voice remains current,
while the 2026-10-14 body adoption owns the below-hero sequence.

- The approved Home Hero and material-family opening module are the messaging baseline for future Home, About, product-introduction, News, and other branded editorial work. Technical data, compliance, and legal content retain the more exact register required by their own page purpose.
- The Hero message architecture is `material position -> credible portfolio range -> relevant performance directions -> customer outcome`. It leads with one clear manufacturer position, establishes modified POM as the core line and PA6, PA66, and PPA as selected extensions, and ends with a concrete production or application outcome. The same performance list must not be repeated in a separate badge row.
- The second screen turns the promise into product credibility: POM remains the dominant material family, PA6, PA66, and PPA remain visible supporting families, real material imagery carries authority, and concise copy leads to a specific product path. It does not become a second slogan-led Hero or a catalogue of every technical feature.
- Taiyi Polymer sounds confident, specific, restrained, and technically fluent. Marketing momentum comes from connecting materials to solutions and customer outcomes, not from unsupported superlatives, stacked adjectives, or generic phrases such as `industry-leading`, `one-stop`, or `empower`.
- Copy should be informative without reading like a specification sheet. Use enough technical language to establish scope and relevance, then move detailed grades, test values, processing conditions, and qualification boundaries to the page that owns them.
- Headings make one memorable claim; supporting paragraphs explain scope and meaning; labels identify real metadata; CTAs name the destination or next task. One element should not repeat another element's job.
- All five released languages preserve the same message priority and proof boundary through natural, manually reviewed local expression. Semantic alignment is required; literal sentence structure and identical line breaks are not.

### Homepage Project Support Simplification (2026-09-24)

- The five-language Home module between Applications and Manufacturing & Validation now explains supplier value from trial to production: responsive communication, order quantities suited to project stages, quality and batch support, and material technical support. It uses one short introduction, four equal-weight points, and one project-discussion action to Contact.
- The three-step process formerly repeated beneath the support points is removed from Home. The 2026-08-26 application-led support snapshot above is historical; its three-point and three-step structure is superseded by this section.
- Copy makes no fixed response-time, MOQ, defect-rate, delivery, or formulation-success promise. Material adjustments are assessed for feasibility by project; document availability remains grade- and project-specific.

### Homepage Manufacturing Narrative Continuity (2026-09-24)

Historical narrative layout; the 2026-10-14 body adoption replaces the long
introduction with separate factory and laboratory evidence rows.

- Manufacturing & Validation now follows the Home Hero and core POM story with a section label, the Chinese title `让材料的表现，经得起量产`, and two narrative paragraphs about the demands that emerge from trial to sustained production and the Yancheng manufacturing foundation behind modified materials. The five released languages preserve that progression without turning the introduction into a facilities list.
- The factory photograph, verified company figures, document types and grade/project availability note, and existing certificates remain the factual evidence. The labels identify technical and batch documents and management-system certificates directly; a separate international-project promotional sentence is removed from this Home module. The shorter intro described in the 2026-08-26 manufacturing snapshot is historical and superseded here.

### Homepage Visual Scope And Copy Preservation (2026-09-29)

- The user-approved project-support heading is `为什么选择台益` / `Why Choose Taiyi Polymer`, with corresponding German, French, and Brazilian Portuguese titles. This title-only change preserves the section eyebrow, introduction, four support points, and action copy.
- The supplied five-language homepage copy is retained, including the original POM introduction, manufacturing paragraphs, and navigation labels. UI-only work must not shorten or rewrite this copy.
- The second screen keeps its original four horizontal material entrances, POM blue treatment, and combined material-image/text frame. The retained visual adjustment is the upward-right link arrow, also visible on mobile.
- At 64rem and below, Manufacturing & Validation places the factory photograph immediately after its heading and before the original narrative paragraphs. Desktop retains text on the left and the photograph on the right. The original company figures, documents, and certificate sources remain unchanged.

### Canonical POM Directory Consolidation (2026-08-29)

- `/products/categories/pom` is the single canonical POM hub in all five released languages. It owns the complete decision sequence: start from the molded-part requirement, choose a relevant POM family, compare listed grades and published data, continue to application guidance, and prepare a project inquiry.
- The former `/modified-pom-compounds` page no longer owns a separate indexable experience. English and localized variants permanently redirect to the requirement-selection section of the matching POM directory and remain outside the sitemap and language-alternate groups.
- Home exposes one localized modified-POM product action instead of asking visitors to distinguish between a requirement page and a portfolio page. About, Resources, component solutions, and the specialist POM landings link directly to the canonical POM hub or to the more specific family that owns the task.
- `/wear-resistant-low-friction-pom` and `/conductive-antistatic-pom` remain independent specialist screening pages because they address narrower operating-condition and validation questions rather than repeating the complete POM catalogue.

### Unified Grade Alternative Search (2026-08-15)

- The English `/technical-data-sheets` search recognizes only curated reference-grade aliases and may place reviewed PLATFORM candidates ahead of ordinary catalogue matches. Unknown reference grades must not produce a guessed recommendation.
- A curated external alias may be recognized as a standalone grade inside a natural-language query, but it must not be extracted from inside another catalogue grade such as `EGH25CN`. Matching preserves punctuation, case, and Unicode normalization.
- Candidate wording remains preliminary screening language and directs users to compare current TDS data, application requirements, documents, and customer validation; it must not claim equivalence or direct replacement.
- Reference matching stays server-side. The former public `/pom-grade-cross-reference` route, workspace component, dedicated styles, sitemap exposure, and internal entry points are removed rather than maintained as a separate tool.
- The retired route was public for only one day and intentionally returns 404 after removal. The unified technical-data search is the sole public entry for current-grade lookup.

### Grade Detail Evaluation Handoff (2026-09-30)

- English grade-detail evaluation notes state the screening and validation boundary. The inquiry panel owns the complete application, mold, performance, reference-grade, document, and volume inputs so the same checklist is not repeated in both sections.

### B2B Grade Structured Data Boundary (2026-08-23)

- All 115 grade-detail routes in each released language retain visible breadcrumbs and valid `BreadcrumbList` JSON-LD. They do not emit Google `Product` rich-result markup while the site has no public price offer, visible product review, or aggregate rating.
- Do not add fabricated `offers`, zero prices, availability, reviews, or ratings to satisfy a rich-result validator. Grade URLs, metadata, sitemap inclusion, technical properties, internal links, and visible page content remain unchanged by this structured-data correction.

### POM Selection And Release Checks (2026-09-06, Local Implementation)

- The English POM directory now starts its introduction with gears, bushings,
  and the grade/document selection task. Its URL, H1 and language-alternate
  ownership remain unchanged.
- The English carbon-fiber POM family has a reference comparison for ECF200,
  ECF300 and ECF400. Flow, flexural modulus, units and test methods are read
  from the existing catalog. Document links, revision and date depend on each
  grade's recorded TDS status; data-only records expose a contextual TDS request.
  Current records have no registered PDF revision, so the pilot displays web
  reference data. Further document evidence requires reviewed source material.
- Base POM now links to the existing Precision Plastic Gears guide in all five
  languages, completing the reverse path of its existing material-direction
  link. This relation does not establish grade-level application approval.
  Base POM application links use one row per item on mobile.
- `vercel.json` routes subsequent Vercel builds through the existing
  `prepublish:check` gate. The production site was verified as a Vercel Git
  deployment from `main`. These changes are local and have not been deployed.

### Anonymous Gear Assembly Evidence (2026-09-07, Local Implementation)

- The English and Simplified Chinese Precision Plastic Gears page links to
  an independent anonymous case at `/case-studies/etm-100p-armrest-gear-endurance`
  (and its `/zh` counterpart). The user confirmed that
  the historical grade corresponds to ETM 100P and authorized anonymous data
  excerpts only. The customer's identity, product model, report identifiers,
  original PDF and photographs are not published.
- On 2026-09-07, the user confirmed that the armrest project addressed gear
  wear. The English and Chinese case now follows that customer problem,
  the ETM 100P gear application, customer-side assembly validation, and the
  observed result. The user subsequently clarified that gear wear performance
  was insufficient and confirmed production adoption and repeat orders.
  These business facts come from the user; the report supports the assembly
  test conditions and result. No previous material, quantified improvement,
  formulation changes, order quantities or supply duration have been established.
- The case records 20 kg applied to each side, the reported sample quantity of
  1 pc, the specified environment, and a pass against the project's 27,500-cycle
  requirement. Subsequent small-gear wear and slipping and the result's sample
  boundary remain visible. This is historical assembly evidence, not a material
  service-life guarantee, material TDS, or certification.
- The existing English and Chinese POM gear selection article explains
  acceptance criteria and failure observations and links to the case. Both
  presentations read `src/data/gearEnduranceEvidence.ts`.
- The POM directory is outside this change, following the user's scope
  correction. No ETM 100P catalog record, route, property data or TDS is created.
  Other languages retain their existing content until this case is localized.
- Existing page URLs, H1s, metadata and language alternates remain unchanged.
  The new case has its own metadata, English/Chinese alternates and sitemap
  entries; unlocalized versions are not published. The gear landing page now
  leads with material directions, a short case entry and project contact.
  Diagnostic and material-selection details remain available in disclosures.
  This implementation is local and has not been deployed.
- The gear landing's initial material comparison shows suitability, while each
  family's validation check is inside the selection disclosure. Its case teaser shows the reported
  requirement, conditions, sample quantity and later wear together. Both
  general inquiry buttons use the canonical application label and pass POM
  plus the localized gear application into the existing contact form.

### Precision Gear Landing Composition (2026-10-09, Local Implementation)

- The English and Chinese Precision Plastic Gears page now follows material
  comparison, grouped customer-case evidence, optional technical topics and
  the final inquiry. The Hero prioritizes material comparison while retaining
  the direct application inquiry.
- Material comparison rows show the family, suitability and product path.
  Validation checks accompany the respective family in the selection-details
  disclosure.
- The ETM 100P case separates the customer problem and production adoption
  from the recorded assembly-test conditions and result. Sample quantity,
  subsequent wear/slipping and the test boundary remain beside the result.
  The page does not publish customer photographs or invent a material-life
  guarantee.
- Supporting cases put the vending-machine drive gear before the wiper-motor
  support housing, with concise issue, material/design and reported-stage
  summaries. Their existing case records and placement mappings remain canonical;
  the local order does not reorder other pages.
- Technical content and document/application links remain available in native
  disclosures and contextual reading groups. The final inquiry pairs a concise
  description with one application inquiry action within the page. The shared
  Footer provides brand, contact channels, navigation, and legal links. This composition is
  local and awaits release.

### Engineering GF Directory And Material Copy (2026-10-06, Local Implementation)

- PA6, PA66 and PPA glass-fiber landing directories support filtering by
  catalogue glass-fiber percentage in all five released languages. The default
  is the full grade range; the selection applies to both the compact cards and
  complete comparison. Grade data and locale-aware TDS request destinations
  retain their existing ownership.
- PA6 copy describes material properties, applications and molding factors
  directly. The shared contact ending uses a short material inquiry and the
  canonical application CTA. Technical test methods and unknown specimen
  conditioning remain explicit in the comparison basis.
- PA66 and PPA now follow the same direct writing standard in all five released
  languages. PA66 describes load response, moisture state and molded geometry;
  PPA describes heat exposure, structural requirements and grade-specific data.
  Material summaries, applications and technical notes use the existing catalog
  and evidence boundaries, with current official material pages as writing references.
- This is a local improvement to existing categories. It creates no new public
  routes, grade records, technical values or document availability claims.

### PA66 GF Landing Simplification (2026-10-08, Local Implementation)

- The five-language PA66 glass-fiber landing now names its GF50 grades in the
  comparison introduction, using the catalog to supply those names. The full
  range remains the default; percentage filtering, grade data and grade-specific
  TDS requests retain their existing behavior.
- The standalone material-tradeoff block is consolidated into the properties
  section. Four topics cover stiffness and strength, moisture, fiber orientation
  and molded dimensions, and temperature and load. Unknown conditioning and
  incomplete shrinkage data remain explicit; processing and part-approval
  requirements remain available in the expandable selection note.
- The PA6 comparison and two selection guides sit beside these technical notes.
  The previous `#engineering-tradeoffs` bookmark still has a target at this
  section. PA6 and PPA retain their separate tradeoff sections.
- The PA66 specimen image now uses an edited glass-fiber material appearance.
  Its five-language caption identifies the image as a material illustration,
  rather than a record of a specific grade test. The equipment composition and
  figure layout are preserved; PA6 and PPA keep the original laboratory photo.
- PA66's five-language copy uses concise material and part descriptions, with
  an unnumbered properties section. Processing, incomplete shrinkage data,
  continuous-temperature limits and project approval remain in an expandable
  molding/selection note. Mechanical-data conditioning remains visible beside
  the grade directory. Data and inquiry labels describe their destinations;
  no grade values, qualification claims or document availability are added.
- This is a local refinement of existing routes. It does not change catalog
  values, ad destinations or publication status.

### Reinforced Material Queries (2026-10-06, Local Implementation)

- Technical-data search recognizes material and reinforcement expressions such
  as `PA6 GF50`, `PA66-GF50`, `PPA GF45` and `PA6 50% glass fiber`.
  `src/lib/reinforcedGradeSearch.ts` matches the requested family, reinforcement
  category and exact catalog percentage. Unknown filler values and combined
  glass/mineral filler are excluded from an exact GF-content match.
- Engineering records use catalog `filler`; POM glass-fiber records use the
  reviewed `glassFiberContent` field. Engineering search results show the
  verified GF/CF percentage in English and localized result rows.
- Search behavior and result ordering remain owned by
  `src/data/technicalDataSearch.ts`; grade names, properties, document states,
  and public language coverage retain their existing owners.

### Functional POM Material Copy (2026-10-06, Local Implementation)

- The existing wear/low-friction POM landing separates PTFE-filled EPTL402,
  silicone-oil-modified ESO102 and high-flow ETM270H into individual entries.
  Published grade names link to their existing locale-aware detail pages;
  source-only formulation references retain text entries. Keep this as a
  compact formulation directory rather than adding a second property table.
- Conductive/antistatic POM copy identifies catalogue formulations and the
  electrical/mechanical selection factors directly. Its grade table labels
  catalogue electrical classifications and includes their measurement-basis
  note. Do not infer surface/volume resistivity, units, test methods or part
  approval from a catalogue electrical band.
- EPTL402 copy describes the PTFE formulation and listed applications. The
  catalogue remains the owner of its properties and document status; the
  localized MFI note names the existing test conditions. Feature lists describe
  the material, while test boundaries belong in evaluation notes.
- These copy changes cover the existing five-language release. Chinese source
  profiles and `src/i18n/functionalPomLocaleOverrides.ts` own localized wording;
  the latter is registered through `expandedLocaleOverrides.ts`. Short localized
  action labels retain the original Contact context and fit the mobile Hero.
- This local batch adds no routes, performance values, certificates or document
  availability claims. Official competitor references and rendered verification
  are recorded under `outputs/functional-pom-optimization-20261006/`.

### Buyer Enquiry Copy (2026-10-06, Local Implementation)

- Contact copy reflects the existing grade-selection, technical-document,
  sample and quote/supply request types. The English and localized heroes use
  the public brand and direct enquiry wording; they do not frame every request
  as a material assessment. Form submission, context, delivery, consent and
  attribution retain their existing owners and behavior.
- Automotive material introductions describe the four existing POM
  formulation needs directly. The final module names grade data and project
  enquiries. Candidate mappings, canonical parts and case stages remain under
  their established source owners.
- About distinguishes company credentials and management-system certificates
  from grade/project-specific material documents. This wording does not assert
  universal availability of TDS, SDS, COA, REACH or RoHS for every grade.
- These copy refinements cover all five released languages, preserve current
  routes and page compositions, and have not been deployed.

### Application Selected-Part Display (2026-10-10, Local Implementation)

- All eight registered application details use single-part details beside the
  selected image: automotive, electronics, washing-machine components, motion
  components, conveyor automation, textile machinery, outdoor equipment and
  water control. Their five language versions share the same behavior.
- Category and thumbnail controls retain every canonical part; the active part
  name, description and existing exact component guide switch with the image.
  The generic requirements label is omitted. The image-free automotive seat
  guide remains available, with details and materials aligned on desktop.
- Existing material conditions, evidence, inquiry context and group/part
  bookmarks retain their owners and meanings. This change remains local.

### Electronics Application Subcategories (2026-10-07, Local Implementation)

- On 2026-10-10, the adjacent part details were narrowed to the selected part.
  Thumbnail controls switch the featured image, part name, description and exact
  guide together on all five electronics locales. The generic requirements
  label is omitted; category-level material directions retain their own conditions.
- The reviewed electronics prototype is implemented on the English, German,
  French, Brazilian Portuguese and Chinese electronics detail routes. Its
  three existing groups use same-page tabs, one main part image with thumbnail
  controls, and adjacent part requirements and material links. No new public
  routes are introduced.
- Canonical part IDs, membership, images and localized descriptions remain
  source-owned. The copier gear and IC tray links come from existing exact
  component relations. Other parts do not acquire inferred component guides.
- Drive material links retain both wear and friction selection conditions;
  the static-control panel retains the conductive and carbon-fiber directions'
  separate conditions. Connector requirements do not imply that POM meets
  unverified flame, temperature or regulatory requirements.
- `electronicsPageDesign.ts` owns the reviewed five-language UI wording.
  The general material section and inquiry behavior remain in their current
  owners. This is a local implementation and has not been deployed.

### Washing-Machine Application Subcategories (2026-10-07, Local Implementation)

- The washing-machine detail routes use the reviewed same-page category tabs,
  main part image with thumbnail controls, and adjacent part/material
  requirements in all five released languages. Drum Drive is the default;
  Fill & Distribution and Drainage retain their existing group bookmarks.
- `ApplicationPartGroups` owns the shared application part-group
  presentation; `washingMachinePageDesign.ts` owns the washing-machine UI copy.
  Canonical part IDs, group membership, images and localized descriptions
  remain source-owned. Existing exact gear-guide relationships are preserved.
- German, French and Brazilian Portuguese drum-drive gear labels are corrected
  through the existing application narrative overrides to match the source
  part's drum-drive function.
- Fill & Distribution presents base POM as a comparison direction. Drum Drive
  and Drainage retain the distinct wear, friction and reinforced-POM selection
  conditions from the current application record. These are candidate-review
  directions, not detergent, water-temperature or sealing guarantees.
- Other application compositions and all public URLs retain their existing
  owners. The general material section, custom-formulation direction and inquiry
  behavior remain available. This is a local implementation and has not been
  deployed.

### Motion And Conveyor Application Subcategories (2026-10-07, Local Implementation)

- Motion and conveyor detail routes use the reviewed same-page part-group
  composition in all five released languages. Their existing three and two
  groups remain in the canonical grouping source. Transmission & Actuation
  and Conveying Surfaces & Chain Path are the defaults; group bookmarks remain
  available. No new public routes are introduced.
- `industrialApplicationPageDesign.ts` owns the two applications' UI wording.
  `ApplicationPartGroups` supports two-category tabs and a multirow thumbnail
  grid for the conveyor surface group. Part IDs, images and requirement
  descriptions remain source-owned; exact guides come from approved part
  relations, without extending industry-context links to individual parts.
- The presentation registry selects existing material paths for each group.
  Motion keeps distinct wear and low-friction destinations; impact and
  reinforced directions remain in the general material section. Conveyor
  charge-control conditions stay with the surface/chain group. Reinforced
  conveyor material retains its application inquiry path and original
  stiffness conditions, rather than implying a confirmed catalog grade.
- Clear terminology errors in the existing application translations are
  corrected through their narrative owners. The full material, related-guide
  and final inquiry sections retain their current roles. This is a local
  implementation and has not been deployed.

### Textile, Outdoor And Water-Control Subcategories (2026-10-07, Local Implementation)

- The remaining textile, outdoor and water-control detail families use the
  reviewed same-page part-group composition in all five released languages.
  Each retains its four source-owned groups and eight canonical parts. Yarn
  Path & Guidance, Irrigation and Valve Internals & Actuation are the defaults;
  existing group bookmarks remain available. No new public routes are added.
- Their dedicated page-design data files own the localized group introductions
  and compact labels. Four-category navigation uses one desktop row and two
  mobile rows. A single-part category presents its image and requirements
  directly, without a redundant image selector. Water's five-part valve group
  retains the multirow gallery. Automotive keeps its separate composition.
- Group material links retain source conditions as well as destinations.
  Textile yarn/linear groups retain wear and friction directions; shedding
  and spindle-support groups retain wear and reinforced directions. Outdoor
  UV candidates are limited to irrigation and housing groups with exposure
  conditions. Water internals/guidance retain wear and friction directions;
  housing and pumping retain the reinforced direction with its dimensional
  conditions. General material sections preserve their broader source lists.
- Part names with clear translation errors are corrected in the existing
  narrative overrides. Canonical images, part requirement descriptions and
  exact component-guide relationships remain source-owned. These changes are
  local and have not been deployed.

### Glass-Fiber POM Comparison Pilot (2026-09-08, Local Implementation)

- English and Chinese glass-fiber POM category pages now share the same grade
  comparison: grade, glass-fiber percentage, flexural modulus, notched Charpy
  impact, HDT at 1.8 MPa, and grade/document actions. On mobile, percentages sit
  beside grade names and the three core properties remain visible below them.
- The ten existing POM records now carry `glassFiberContent` sourced from their
  already published formulation descriptions. Existing numeric properties,
  methods, document statuses, grade identities and URLs remain source-owned.
  The new field does not claim a tested filler percentage or a new test method.
- The POM landing pages retain a test-basis disclosure; full technical data and
  TDS support are accessed from grade detail pages. The complete cross-grade
  table was removed from the landing pages after user review (2026-09-08).
  Unspecified impact temperature and specimen conditioning remain explicit;
  published processing settings are not presented as a validated tooling window.
- The existing Chinese and English Heroes, language alternates, metadata and
  surrounding route structure remain in place. This is the first comparison
  module pilot. The separate PA6/PA66 GF landings now use their own
  five-language renderer and do not reuse this POM comparison module. The pilot
  is local and has not been committed or deployed in this task.

### Multilingual Glass-Fiber PA6 And PA66 Landing Release (2026-09-09, Local Implementation)

- The PA6 and PA66 glass-fiber landing pages are published as one complete
  English, German, French, Brazilian Portuguese and Simplified Chinese group.
  They preserve the catalogue-owned 17-grade PA6 and 15-grade PA66 comparison
  sets and the existing application and validation boundaries.
- Each of the ten URLs emits a self-canonical and reciprocal `en`, `de`, `fr`,
  `pt-BR`, `zh-CN` and `x-default` alternates and is included once in the
  sitemap. Visible labels, metadata, links, contact context and structured-data
  language signals retain the active locale; grade names, technical values,
  units and test methods remain shared catalogue data.
- The release changes SEO ownership only; it does not alter the page layout,
  technical values or published claims. The implementation remains local until
  its branch is merged and deployed through the Vercel production gate.
- Rendered acceptance covers Simplified Chinese PA6, German PA66 and English PA6
  at `1920x1080`, plus French PA6 and Brazilian Portuguese PA66 at `390x844`.
  These representative views have no horizontal page overflow or console
  warnings/errors. The release gate passes 245 tests and generates all 972
  production routes.

### Shared Glass-Fiber Grade Directory Alignment (2026-09-09, Local Implementation)

- The POM, PA6 and PA66 glass-fiber landing pages share the approved compact
  desktop grade row: index and grade identity, four core metrics, then the grade
  data action. Tablet and mobile retain the existing progressive two-row and
  two-column metric layouts. This is a presentation change only; catalogue
  values, ordering, links and document status remain unchanged.

### Shared Grade Directories And Engineering Details (2026-09-30, Local Implementation)

- The POM material directory and PA6/PA66 category directories show ten grades
  per page, preserve continuous numbering, and keep the selected page in the
  URL for refresh and Back/Forward navigation. Shorter engineering-family
  directories retain one list.
- English and localized grade directories share the row presentation, and
  engineering-grade details share the core-property table presentation.
  `COMPONENTS.md` records their canonical owners and migration boundaries;
  catalog values, translated copy, and locale release policy stay with their
  existing data and page owners.
- Engineering related-grade links use the configured order when at least one
  configured candidate is available, up to three links. Otherwise they use
  same-category peers with a same-family fallback. Localized detail pages
  select only from grade routes released and indexable in the active language.
- This entry records local implementation; deployment status requires separate
  release verification.

### SPUN Engineering Grades (2026-09-23, Local Catalog Addition)

- `SPUN-9200` is catalogued as PA66 GF45 and `SPUN-4500` as PPA GF45. Their
  records are owned by `content/catalog/products/engineering/` and feed grade
  details, material-family listings, technical-data search, and the glass-fiber
  comparison pages. The PA66 and PPA glass-fiber comparisons contain 16 and 3
  grades respectively in all five released languages.
- Historical non-POM grade records in `legacyFiveLocaleNonPomGradeSlugs`
  retain five-language detail coverage. Subsequent records outside that fixed
  registry default to English, German and Simplified Chinese. The two SPUN
  records belong to the subsequent batch. By explicit 2026-09-24 direction,
  their EN/DE/ZH detail policy is applied locally; their FR/PT detail
  URLs are withdrawn when this local change is deployed. Five-language material
  directories, technical-data search and glass-fiber comparisons continue
  listing them; FR/PT destinations resolve to English, with localized prompts
  on the glass-fiber comparison cards and table. Both records remain `data-only`
  because the supplied PDFs contain wording and test-condition issues; the
  original files are not public downloads. Values without a reliable matching
  website field or stated test basis are omitted pending confirmation. The
  EN/DE/ZH policy revision is verified locally but has not been deployed.
- Engineering-grade detail pages use the same selected core-property rows in
  every released language. Localization does not expand the public detail table
  from the underlying catalogue property array; fuller technical data remains
  subject to the existing document request and review process.

## Version Goal

The current site version should help an overseas buyer or engineer understand Taiyi Polymer's POM compound direction, identify relevant product or application paths, find technical documents or resources, and contact sales with enough context for a material recommendation.

The experience should feel like a credible B2B engineering plastics manufacturer: clear, technical, calm, and easy to scan. It should not feel like a generic AI landing page, a consumer startup site, or a decorative portfolio.

## In Scope

- Home page structure, visual hierarchy, alignment, and primary inquiry paths.
- Product listing, product categories, grade detail pages, and TDS routes.
- Application overview and application detail pages.
- Resources overview, guide pages, FAQ, and technical-data-sheet entry.
- News articles and editorial wayfinding.
- About page factory proof, capability narrative, and production imagery.
- Contact page inquiry guidance and form path.
- Shared navigation, mega menu, secondary navigation, CTAs, and core responsive behavior.
- Conservative motion and interaction polish when it supports comprehension.

## Out Of Scope For This Version

- Online quoting, account login, cart, payments, real-time inventory, or order tracking.
- User-uploaded part drawing analysis.
- Live chat, CRM automation, or automated email workflows beyond the existing inquiry path.
- CMS authoring, admin dashboards, broad multilingual content management beyond the published Products language group, or customer portals.
- Claims that require unavailable certificates, audited test data, customer approvals, or legal review.
- Decorative animation systems that do not directly improve product selection, scanning, or inquiry flow.

## Product Role

The site is a technical sourcing website for Jiangsu Taiyi Nano Technology Co., Ltd. It should help overseas buyers and engineering teams understand POM compound material directions, compare grade families, review application fit, find TDS/resource paths, and contact sales with enough context for a practical material recommendation.

The site should feel like a credible engineering plastics manufacturer, not a generic marketing landing page.

## Primary Users

- Overseas procurement teams comparing suppliers, material families, and documentation readiness.
- Material engineers screening POM compounds, PA6, PA66, PPA, or PPS options for molded parts.
- Injection molding and mold engineers evaluating shrinkage, warpage, flow, dimensional stability, wear, friction, impact, or document requirements.
- Buyers who need a TDS, grade direction, or inquiry path without reading a dense datasheet first.

## Core Jobs

- Explain what Taiyi Polymer supplies and where POM compounds fit.
- Help users move from application need to material direction.
- Make product families, grade categories, and TDS routes easy to scan.
- Provide resources that answer common technical screening questions before inquiry.
- Make contact and quote actions visible without making the site feel pushy.

## Positioning

Taiyi Polymer should be positioned as a factory-based engineering plastic compound manufacturer with practical POM compound evaluation support, in-house compounding capability, and document support for industrial sourcing.

Use proof points such as factory scale, production lines, testing equipment, available documents, applications, and real production imagery. Avoid claims that require unverified certificates, customer cases, compliance approvals, or performance guarantees.

## Voice

The voice is professional, restrained, technical, and helpful.

Write active engineering guidance. Explain the failure risk, formulation choice,
and a catalogue-backed starting grade. Translate verified differences into
first-trial priorities: compare MFI under the same conditions for flow-sensitive
parts, tensile strength for tensile loading, and modulus for stiffness. Use the
corresponding evidence for impact, fatigue, creep and wear. General polymer
engineering knowledge may explain selection tradeoffs; grade-specific results,
service-life figures and commercial commitments require their own evidence.

Inquiry copy names the deliverable: candidate-grade comparisons, TDS, sample
evaluation support or specific molding-trial checks. Present test conditions and
typical-value notes in compact data annotations. Keep a general engineering
release reminder in one place per page, beside the data or validation checklist.

Application copy is owned by the Chinese application index/detail slices and
the application-specific group data. English details and expanded locales use
the reviewed mappings in `src/i18n/selectionEditorialLocaleOverrides.ts`;
product-directory messages remain native to each locale. Resource article
copy is owned by `src/data/resources.ts` and the Chinese resource slices,
with the same reviewed mapping for expanded locales. Keep section-linked
features, card summaries and the contextual inquiry deliverables aligned when
editing these sources. Published catalog properties and recorded test results
remain the evidence for grade-specific claims.

Chinese and English engineering-plastics terminology is governed by
`docs/content/zh-en-engineering-plastics-terminology.md`. Use that glossary to
separate market-entry aliases from preferred technical terms and from claims
that require grade- or project-specific evidence.

Use:

- Direct engineering language.
- Short explanations that clarify tradeoffs.
- Grade-specific or project-specific framing.
- Use `Taiyi Polymer` as the public company name outside Simplified Chinese. In Simplified Chinese, use `台益` as the public company name and `江苏台益纳米科技有限公司` where the legal entity is required. Use `PLATFORM` as the material brand and `Jiangsu Taiyi Nano Technology Co., Ltd.` where the English legal entity is required.
- Use `Discuss Your Application` for a general inquiry, `Submit Project Requirements` for form submission, and `Find Grade Data & TDS` for technical-data entry points.
- Name the expected result when possible: candidate material families, a grade shortlist, available documents, or a sample-evaluation step.

Avoid:

- Hype words like revolutionary, cutting-edge, world-class, best, unmatched, or guaranteed.
- Consumer-startup friendliness.
- Vague innovation copy.
- Generic `direction`, `review`, or `support` wording when a concrete customer outcome can be named.
- Repeated procedural introductions such as “first define … then compare/request …” in page summaries, cards and section headings. Describe the material, application, selection factors or available information directly. Preserve sequences when they are necessary for real test methods, processing instructions or form interactions. Apply this standard to English, Simplified Chinese, German, French and Brazilian Portuguese; localized introductions should not reintroduce the same formula.
- Generic final-approval reminders repeated across the Hero, material cards and inquiry panel. Put each technical qualification beside the relevant data, in material notes or in the specific test guidance. Keep distinct processing, compliance and project limits where they help the reader make a decision.
- Unsupported claims about potable water, food contact, automotive approval, flammability, outdoor durability, fuel contact, or electrical compliance.

## Content Rules

- Suitability must be framed as grade-specific and project-specific.
- Processing, shrinkage, compliance, and performance details should point to TDS, trials, or project review unless exact verified data exists in the website data.
- Do not invent fixed molding temperatures, drying temperatures, pressure values, shrinkage percentages, certifications, inventory, pricing, delivery times, or customer cases.
- Resource pages should answer buyer-search questions clearly and preserve technical caution.
- Product pages should prioritize material direction, data comparison, application fit, and document routes over decorative storytelling.

## Content And Data Requirements

### Grade And Application Copy Distillation — 2026-10-09, local implementation

- English grade Heroes and localized engineering/POM introductions describe the material, grade or available data directly. Property-data qualifications remain beside the tables; the localized grade owners render the shared data-basis paragraph once below the table.
- Localized engineering introductions retain the catalog family and reinforcement direction. Reviewed grade-summary translation templates are owned by `engineeringGradeMessages.ts` and `expandedLocaleOverrides.ts`; the general translation entry accepts those exact templates. Catalog properties, test methods and project notes retain their existing sources.
- Applications index copy describes the available parts, material information and grade-data paths. The shared application-detail and component-detail messages use concise section labels and inquiry introductions. Bespoke application sections keep their page-specific owners; this change does not replace their technical narratives.
- The English/Chinese gear landing uses a direct POM material heading and grade-data inquiry. Its three material checks, authentic endurance case and detailed technical disclosures retain their evidence and scope.
- The five-language PA66 GF landing now places its material-properties section immediately after the Hero/navigation, before the grade directory. Navigation follows the displayed order: properties, grades, applications. Its molding/selection notes remain in the existing disclosure. PA6/PPA keep their current composition. This refinement remains local and awaits release.

### Gear Component Adoption — 2026-10-13, local implementation

The English/Chinese precision-plastic-gear landing now composes shared
`SectionIntro`, Radix `Accordion`, and the `Card` evidence surface. Material
links, section anchors, recorded customer-case facts and the final grade-data
inquiry retain their owners. Technical panels stay in server-rendered HTML
through opt-in mounting while remaining hidden until opened. Page-local CSS
owns the content grid and spacing; component styles own titles, disclosure
interaction and the evidence surface. This local implementation does not
change the approved release scope.

### Case discovery and inquiry repair — 2026-09-09, local implementation

- Case overview and detail inquiry actions resolve the localized Contact path
  before attaching grade/application context. Chinese actions lead to
  `/zh/contact`; ETM 100P remains an inquiry-only grade.
- Existing case placement mappings now render through `RelatedCaseStudies`
  in POM grade details, mapped application and component pages, and the Chinese
  glass-fiber POM category. The English category retains its existing dedicated
  case directory. Untranslated locales and unmapped pages render no case block.
- Automotive and other application pages share one material-card rendering
  definition while retaining their different image and initial-count rules.
  The reported duplicate automotive imagery was withdrawn by the user after
  clarification; this repair does not replace or remove image assets.
- This repair is local and has not been deployed. Verification records are in
  `outputs/review-fixes-20260909/`.

### Glass-Fiber POM Customer Cases — 2026-09-08

Ten anonymous project accounts supplied by the user are now represented by
`src/data/glassFiberCaseStudies.ts` with English and Chinese copy. They extend
the existing case overview and Resources preview, with independent detail
routes under `/case-studies/<slug>` and `/zh/case-studies/<slug>`. Existing case
and product URLs remain unchanged. The release manifest and sitemap include
only the completed English/Chinese versions.

On 2026-09-08 the user approved application filtering and a more compact
overview, followed by links to exact grades and relevant articles. The overview
now groups cases into automotive, home/commercial equipment, pumps/valves,
conveying and renewable energy. Desktop uses two columns and category buttons;
mobile uses one column and an application select. Filtering is local UI state:
all 11 cases render initially, with no new category URLs. The two case detail
templates link to two relevant existing articles and the exact grade. ETM 100P
has no exact catalog page and retains a clearly labeled inquiry route.

The user confirmed that the draft EGH20T and EGH25T references mean EGH402T and
EGH502T respectively. The seven referenced grade records own GF content and
technical values; EGH502H's quoted MFI includes the catalog test condition.
Project outcomes remain attributed to customer feedback at the supplied stage:
trials, further durability work, candidate selection or small-batch validation.
These accounts do not add certificates, numerical performance gains, public
customer identities, original reports or project imagery. This update is local;
it has not been deployed.

Product and technical content should be treated as structured product data, not freeform marketing copy.

- Each product or grade should have a stable name, slug, category, short description, material direction, application fit, available document path, and inquiry route.
- If exact technical values are unavailable, use qualitative screening language and direct users to TDS or project review.
- TDS, SDS, COA, REACH, RoHS, and similar document mentions must distinguish between generally available support and grade-specific availability.
- Application pages should connect part function to material direction, not claim universal suitability.
- Resource content should be reusable across product and application flows, especially for selection, processing, troubleshooting, and document preparation.
- Images should support the content: product pellets, molded parts, CAD/application context, factory, equipment, or testing. Avoid purely atmospheric images when a buyer needs technical confidence.

## Information Architecture

Top navigation should stay focused:

- Products: material families, grade categories, grade details, TDS path.
- Applications: industry/application fit and recommended material review direction.
- Resources: selection guide, processing guide, application notes, customer case studies, FAQ, and TDS support.
- News: exhibition, factory, product, and company updates.
- About: factory capability, production proof, document support, and company credibility.
- Contact: inquiry preparation and sales contact.

News is a primary navigation item and an independent editorial route family under `/news/**`. Until multiple articles justify a dedicated News index, the navigation entry routes directly to the current article. News must not be nested under Resources or presented inside the Resources directory. The CHINAPLAS 2026 article is released in English, German, French, Brazilian Portuguese, and Simplified Chinese with reciprocal language alternates and localized navigation.

Customer case studies belong under Resources in navigation (approved 2026-09-07). On 2026-09-08 the user confirmed ongoing case accumulation and approved standalone overview routes at `/case-studies` and `/zh/case-studies`, retaining independent detail URLs. Desktop/mobile Resources menus, Footer and case-detail breadcrumbs lead to the overview. Resource pages retain a short preview at `#customer-case-studies` with a View all cases link, preserving old bookmarks. `src/data/caseStudyNavigation.ts` owns the shared entry; `src/data/caseStudies.ts` owns published collection records, consumed by the overview, Resources preview and collection schema. The overview supports the approved application filters; new verified cases extend the list and receive a category and related-reading mapping. Product/application related-case links remain. English and Chinese overview routes are included in the release manifest, reciprocal language alternates and sitemap; other languages do not expose the entry until localized. This implementation is local and has not been deployed.

News articles lead with event-specific facts: who took part, what requirement or product was discussed, where the exchange happened, and what the conversation established. Generic material-selection or validation instruction belongs to Applications and Resources and must not be used to pad a News article. Editorial reconstruction may connect user-supplied facts to established site-owned technical themes, but it must not invent customer identities, orders, numerical results, approvals, or completed project outcomes.

## Page Requirements

### Home

- Establish POM compounds as the core line, with selected engineering plastic compound support, within the first screen.
- Keep the approved Hero's material position, credible portfolio range and
  restrained voice. Use `Homepage Body Adoption` for the current body sequence.
- Show verified capacity, manufacturing roots, production lines and laboratory
  equipment beside real factory/testing photographs.
- Provide clear routes to products, applications, TDS/resources, and contact.
- Keep the shared content frame consistent across header, hero, metrics, product, selection, factory, and CTA sections.
- Use fine rules for support items, material rows and factual lists. Keep the
  cool page surfaces clear; the inquiry panel may use its adopted blue curve.
- Use interaction below the hero to clarify selection or product structure, not to decorate the page.

### Products

- Let users scan product families and grade directions before opening detail pages.
- Product category pages should explain the family, show relevant grade groups, expose document paths, and provide inquiry CTAs.
- Grade pages should prioritize key properties, application fit, document availability, and contact path.
- Do not overstate performance without verified data.

### Applications

- Help users map part function and operating need to a material review direction.
- Application pages should use practical engineering notes, visual context, and restrained CTAs.
- Recommended materials should be framed as starting points for review, not final guarantees.

#### Automotive decision pilot — 2026-09-09, historical implementation

This describes the earlier automotive composition. Its disclosure and part-tab
layout is superseded by the October 8 local implementation below; the source
evidence and technical boundaries remain valid.

- The automotive page uses the standard image-led application-detail Hero,
  followed by a unified part/material/case layout. The former four
  selection-input rows remain removed at the user's request.
- Visibility/window mechanisms lead the page and open initially. The five
  system disclosures form one single-open group. Within an expanded system,
  every multi-part system uses tabs and renders one part panel at a time; the
  four visibility/window parts share one tab set, with the first two retaining
  their adjacent structural cases. Shift control and brake actuation share one
  Control & Actuation display group while preserving separate part copy,
  material paths and inquiry context. All twelve canonical parts remain in the
  rendered document.
- EGH402H carrier-plate and EGH602H gearbox-housing cases retain the source
  summaries and validation stages. They do not establish grade suitability for
  gears or sliding contacts. English/Chinese display native case summaries;
  other released languages explicitly mark the source summary, stage and
  fallback case destination as English.
- Four material directions use the established application-detail card layout.
  All four remain visible and image-free on desktop and mobile. Wear and
  friction explain their common family destination. The related-component
  area retains its full-size solution cards. The final section groups technical resources, inquiry and the
  existing quality-system evidence, preserving its scope wording.
- Automotive-specific copy, candidate mappings and interface labels are owned
  by `src/data/automotiveSelection.ts` and `src/data/automotivePageDesign.ts`;
  the localized application profiles still own existing part descriptions.
  The automotive module omits the mixed
  handle/guide-ring asset until an accurate image is supplied. Fuel parts link
  to evaluation guidance and inquiry without a generic material recommendation.
- The original review status was local; later release history is recorded
  separately. Do not infer the current production version from this entry.

#### Automotive application subcategories — 2026-10-08, local implementation

- Automotive now uses the same category-tab, part-image and adjacent
  requirements composition as the other seven reviewed application details.
  Visibility/window systems remain the initial category; fuel management,
  seat guidance, control/actuation and retention/latching remain peer entries.
- All twelve canonical part records, source descriptions and group memberships
  are retained. Materials and contextual inquiries follow the selected part,
  using `automotivePartMaterials` rather than a category-wide union. Wear and
  friction retain both source conditions at their common material destination.
- EGH402H carrier-plate and EGH602H gearbox-housing evidence follows its
  corresponding part image, with unchanged summaries, validation stages,
  structural-use boundaries and English source markings where required.
  The final resources section retains all three case links and their validation
  stages, including the EGH502H seat-positioning plate case; it does not
  establish guide-ring suitability.
- Fuel parts retain evaluation/inquiry without generic POM recommendations or
  material prefill. The mixed seat-guide/handle image remains omitted; that
  category uses an image-free requirements/material composition.
- Five-language category copy is owned by
  `src/data/automotivePartGroupPageDesign.ts`. Existing category and part
  bookmarks still reveal their target. The follow-up simplification keeps
  material conditions and exact component guides beside each part, omits the
  duplicate standalone material grid and component-card area, and places case
  discovery within the final resources section. Former material-section hashes
  resolve to the part/material area. Shared navigation retains its owner;
  automotive exposes two section links. The final consultation section remains
  within the page; the shared Footer owns contact channels and navigation.
  Quality-evidence scope remains unchanged. These October 8 changes are local
  and await release.

### Resources

- Organize technical guides around buyer and engineer questions: selection, processing, application notes, FAQ, and TDS support.
- Standalone English Application Notes use the Resources article template and appear in a dedicated entry section on `/resources`. Link them to the relevant material families, application pages and existing guides. Only add localized routes after the corresponding article copy is ready.
- Make technical-data-sheet access easy to find from navigation, resources, products, and contact.
- Accordions, filters, and guide explorers are acceptable when they reduce scanning effort.

### Missing-Page Recovery — Local Implementation, 2026-11-13

- `NotFoundContent.tsx` retains the existing five-language recovery copy and
  localized Products / Contact destinations. Its `NotFoundActions` composition
  now uses shared Button primary/secondary controls with form sizing and focus
  states, also represented on the internal acceptance page.
- The global `.cta-primary` / `.cta-secondary` aliases were retired after the
  remaining Home and missing-page consumers were cleared. Home retains its
  existing Hero appearance, layout and actions. Route handling, metadata and
  noindex policy retain their existing owners.

### About

- Build trust through factory capability, production scale, testing/document support, and real imagery.
- Avoid generic corporate storytelling unless it is backed by concrete evidence.
- Presentation ownership was consolidated locally on 2026-11-09: the English
  composition lives in `src/components/about/AboutSections.tsx`, with family
  styling shared by the English and localized routes. Metadata, locale gates
  and the translated content composition retain their existing route/content
  owners.

### Contact

- Help users prepare a useful inquiry: material, part function, application environment, required documents, processing method, and target properties.
- Confirmation and error states should be clear, calm, and professional.
- The shared Contact composition owns its colocated stylesheet. Its direct-email
  draft link uses Button with the family-owned dark secondary color theme;
  query/hash context, explicit context clearing and delivery behavior retain
  their existing owners. This is a local presentation consolidation dated
  2026-11-09, not a change to inquiry or release policy.
- Marketing attribution is optional. Browser storage denial or storage-operation
  errors must not prevent inquiry submission or consent revocation; unavailable
  attribution is represented as `null` in the existing inquiry payload.
- The October 8 local repair keeps hash-based material/grade/reference context
  in the dedicated direct-email draft as well as the form, and clears the draft
  context when the visitor explicitly clears the source context.
- Consent-gated `inquiry_entry`, `inquiry_view`, `inquiry_attempt` and
  `inquiry_error` are diagnostic events, not lead conversions. They carry route,
  fixed form/link context and coarse error categories, without inquiry text,
  email, company, grade context or query/hash values. `generate_lead` and the
  Ads lead action retain the confirmed server-delivery boundary; opening an
  email draft remains a fallback, not a delivered inquiry. The released flow
  was checked on October 27, 2026: a labelled test inquiry reached the inbox
  and the GA4 `generate_lead` collection request returned a successful response.

- Google Ads inquiry tracking reuses the existing global Google tag and
  server-confirmed, non-spam delivery boundary. The default production target
  for `AW-18381447688` is `VBrBCNWr3qEdEIjE-rxE`; an explicit environment label
  overrides it, and an empty label disables that conversion. A different Ads
  account requires its own explicit label. Consent-gated `form_mail` records an
  accepted submit attempt, not a delivered inquiry. Accept All grants website
  analytics and Ads measurement; a prior analytics choice never automatically
  grants Ads permission. Ad personalization remains denied. No email or
  enhanced-conversion user data is sent by the website event. The repair was
  released on October 27, 2026; production consent and destination checks passed.
  A labelled direct-visit test also reached both Google Ads conversion collection
  endpoints. Google Ads reporting attribution and its diagnostic acceptance
  remain unverified; collection responses are not equivalent to those results.
  A same-day CSP repair permits the documented Google tag and Ads connection
  origins, including `ad.doubleclick.net` and `www.googleadservices.com`, without
  adding a wildcard connection permission. The reported production CSP violation
  was reproduced before the repair and absent after release. DoubleClick TLS
  connections still failed from the test machine, so that network limitation
  remains separate from the repaired site policy. Evidence is recorded in
  `outputs/ads-csp-fix-2026-10-27/report.md`.

## Functional Requirements

- Header navigation must expose Products, Applications, Resources, News, About, Contact, and a search/TDS-oriented entry.
- Mega menus should align to the same page frame as the header and homepage content.
- Search entry should lead users toward technical data sheets or material discovery, not a dead-end placeholder.
- Product accordions, filters, or reveal controls must be keyboard accessible and understandable without animation.
- Contact form submission must provide success and failure feedback.
- Internal links should move users between product, application, resource, and inquiry paths without trapping them in isolated pages.
- Reduced-motion users should still receive the same content and interaction affordances.

## Visual DNA v1

Visual DNA v1 describes the current production system. Repairs and extensions preserve it. Concepts may explore alternatives, and an explicit redesign request may revise its visual direction within the requested scope; record the selected production system when it is adopted.

### Brand Character

- The site should feel calm, precise, physical, and industrial rather than generic, decorative, or software-like.
- Material expertise should be communicated through real production context, disciplined typography, useful technical detail, and controlled motion.
- Reference sites may inform pacing, image use, material surfaces, and interaction logic, but their layouts or visual signatures should not be copied literally.

### Image Hierarchy And Authenticity

- Prefer verified real imagery in this order: factory and production, laboratory and testing, certificates and documents, products and molded-part context.
- One decisive, well-cropped image is better than several mediocre images. Do not introduce a carousel merely to compensate for weak or insufficient assets.
- Use a carousel only when there are at least three visually consistent, high-quality images that each add distinct information. Otherwise use one static image or a deliberate image-and-content composition.
- In production, AI-generated imagery may support abstract material textures and non-factual atmosphere; it must not present invented factories, laboratories, certificates, cases or test results as real evidence. Independent concepts may use demonstration imagery and data under the Concept / Demo Scope above without claiming production verification.
- Generated product or document visuals must not introduce unverified grades, compliance claims, performance values, or packaging details. Essential claims and navigation must remain live HTML text rather than being available only inside an image.
- Crop real images intentionally. Avoid empty image containers, visibly stretched photos, inconsistent aspect ratios, and controls that draw attention to low-resolution assets.

### Surface And Background Language

- Avoid long runs of flat, undifferentiated color when a restrained physical surface would improve depth. Use real photography or approved light/dark satin-like textures selectively, not as decoration on every section.
- Dark surfaces should feel like controlled industrial material: deep navy-black, subtly translucent or softly textured when appropriate, with strong text contrast.
- Light surfaces should remain clean and neutral. White satin or technical-paper texture may add depth, but must not reduce legibility or make the page look dirty, cloudy, or over-processed.
- Gradients must describe plausible light, depth, or material response. Do not use arbitrary colorful gradients, blobs, glows, or decorative effects.

### Layout, Density, And Typography

- All primary modules align to the shared site rail. Visible rendered edges are the acceptance standard; matching variables alone is not enough.
- Use space deliberately. Avoid both crowded technical tables and large unearned voids. A section should feel compact enough to scan and open enough to establish hierarchy.
- Keep module titles concise and naturally wrapped. Do not force line breaks for effect, allow narrow columns to create awkward wraps, or use oversized headings that consume the module.
- Preserve clear alignment within each module: title, supporting copy, controls, imagery, and content blocks should share deliberate top or baseline relationships.
- Production repairs and extensions use the established type system. Independent concepts and requested redesigns may explore new typography; adopt a selected system coherently rather than adding stray fonts to a local fix.

### Components And Interaction

- Use Tailwind for layout, responsive behavior, spacing, state styling, and small adjustments. Use shadcn/Radix primitives for interaction-heavy elements such as accordions, dialogs, menus, and carousels when those behaviors are genuinely needed.
- Components should reduce bugs and create consistency; they should not be added merely to make a static section look more designed.
- Comparison or review accordions should keep one meaningful item expanded when closing every item would create an empty or confusing state.
- Remove redundant controls, repeated labels, and duplicate information. Static presentation is preferred when interaction does not improve comprehension.

### Motion

- Motion should clarify hierarchy, establish pacing, or confirm interaction. It must not compensate for weak composition or weak imagery.
- Prefer a small number of coordinated moments: restrained hero entry, purposeful section reveals, and clear state transitions. Avoid constant looping, decorative parallax, or identical reveal effects on every module.
- Never gate essential content behind animation. Respect `prefers-reduced-motion` and preserve the same information and interaction affordances without motion.

### Visual Acceptance

- Judge changes from rendered output, not component reuse, CSS cleanliness, or design intent alone.
- For desktop visual work, compare before and after at `1920x1080` unless another viewport is specified. Responsive changes also require one representative mobile check.
- Verify alignment, crop quality, title wrapping, information density, interaction state, and transition behavior in the affected module and its immediate neighboring sections.
- Do not call a visual change complete when the page still contains obvious empty space, mismatched surfaces, hard wrapping, low-quality imagery, or controls that do not earn their place.

## Visual Direction

The design should be industrial, restrained, and confident.

Use:

- A consistent content reference line across header, mega menu, hero, metrics, product, application, resources, and CTA sections.
- Dark navy surfaces for important CTAs, hero sections, and technical emphasis.
- White or very light blue-gray content surfaces for readable technical sections.
- Real factory, product, application, pellet, CAD, or part imagery.
- Compact but breathable layouts that support scanning.
- Blue accent bars or small technical markers only when they clarify hierarchy.
- Minimal borders; use spacing, surface contrast, shadow, and typography before adding lines. On the homepage, default to no visible section-dividing lines.
- Frosted-glass navigation may be used when it feels like a controlled industrial material: translucent, softly blurred, dark enough for legibility, and visually continuous across the header and its expanded mega menu.

Avoid:

- Generic AI landing page composition.
- Decorative gradient blobs, orbs, bokeh, and purely atmospheric backgrounds.
- Too many nested cards.
- One-note pale blue backgrounds everywhere.
- Heavy grid lines, table-like borders, and visual clutter.
- Treating code-level sameness as visual sameness. Shared variables, reused selectors, or one DOM layer do not satisfy the design unless the rendered surface actually looks consistent.

## Header Glass Quality Bar

The dark frosted-glass material was restored on 2026-10-16 at the user's
request. These criteria apply to the current Hero-route navigation.

When the header uses a dark frosted-glass treatment, the navigation bar and expanded mega menu must read as one intentional material system.

- The header and expanded menu should have matching perceived color, blur, transparency, highlight, and shadow behavior. The user should not see a separate gray layer, hard seam, or obvious change in material quality between them.
- Background content may provide atmosphere through blur, but it must not remain clearly identifiable through the expanded menu. Factory cards, white panels, image edges, and text behind the menu should not compete with menu labels.
- The treatment must remain frosted glass, not a flat black translucent rectangle. It should preserve softness, depth, and subtle light response while keeping menu text readable.
- If `backdrop-filter` creates inconsistent results because the header and menu sit over different page content, add a stable glass material layer or scrim that controls the bleed instead of only changing opacity.
- Implementation is not the acceptance standard. A shared CSS variable, a shared pseudo-element, or a single component structure is only acceptable if the rendered result meets the visual criteria above.
- Playful SaaS animation or consumer portfolio styling.

## Page Patterns

Home should establish the business quickly: POM compounds as the core line, selected engineering plastic compound support, product families, application fit, resources, and inquiry path.

Home alignment is part of the product quality bar. Section content should not wander between unrelated left edges. If a module needs asymmetry, it should still clearly relate to the shared page frame.

Product pages should make comparison easy: family/category context, grade list, key properties, document links, and practical CTAs.

In POM, PA6, PA66 and PPA directories, visitors can compare two or three
grades across series within the same polymer. Selectors group grades by
series and shared links can restore selections outside the starting series. Initial
columns follow directory order and imply no recommendation. Use public core
properties, declared POM glass-fiber percentages and the directory MFI where
a method-specific MFI is missing. Keep that last value separate and identify
the missing conditions. Retain missing cells and avoid automated rankings.
Pass the selection to grade evaluation as candidates, preserving the part
context when present. Cross-material conductive directory rows remain outside
this comparison.

Filter within the current directory using minimum tensile strength, HDT at
1.8 MPa, MFI at 195 °C / 2.16 kg and exact glass fiber content where available.
Exclude missing or incompatible measurements only for active constraints.
With no matches, offer adjustments that change the fewest filters and show
the resulting counts. Apply a change only when the visitor chooses it.
Shared comparison links restore two or three ordered grades and the differences
toggle using a URL fragment. Do not include inquiry fields or part history.
The downloadable A4 comparison reflects the current language, grade order
and differences filter. It contains only public comparison data and the
generation date. Refer visitors to the latest individual TDS for final selection.

My grades keeps saved grade codes and the 12 most recently viewed distinct
grades in browser storage across languages. Clearing recent views keeps
favorites intact. Returning from a filter result restores the selection
and scroll position. Each comparison column links to the grade's public
data and offers a download only for a registered TDS PDF. For data-only
records, offer a TDS request with the individual grade already selected.

Application pages should connect part function to material review direction. Use images and compact engineering notes, not long generic paragraphs.

Resources pages should feel like technical guides. They can use search, topic navigation, accordions, or module lists, but the layout must stay calm and readable.

About should use factory proof: production capacity, production lines, testing/document support, and real workshop imagery. Avoid generic corporate timeline blocks unless there is meaningful content behind them.

## Hero And Secondary Navigation Pattern

Product category pages and application detail/category pages should share the same hero-to-secondary-navigation logic.

- Use a full-width image-led hero with a white information card over the left side of the image.
- The hero card should be large enough to feel intentional and product-grade, not like a small floating label. It may be wider and taller than the text strictly requires when this improves visual weight and first-screen balance.
- The hero card should overlap downward into the secondary navigation support area, similar to the product category pages. This overlap creates the page rhythm: image hero, white technical card, then secondary navigation.
- The transition between the hero image and the secondary navigation must be a clean white or matching surface band. Do not allow image gradients, mesh backgrounds, pale blue strips, shadows, or mismatched background colors to show as a separate "gap" between the hero and nav.
- The secondary navigation should sit on a generous white full-width band. It should feel like it catches and supports the hero card, not like a thin line pasted under the hero.
- Product and application secondary navigation should use the same visual language: white background, clear tab spacing, blue active underline, optional left blue title marker, and restrained CTA buttons.
- Sticky secondary navigation can reveal compact title and action controls, but the pinned state should stay functional and calm. Avoid crowding it with long explanatory text.
- When adapting this pattern to mobile, simplify the layout rather than preserving every desktop overlap. The core content, CTAs, and section tabs must remain visible and usable.

## Motion And Components

Motion is allowed only when it improves hierarchy, feedback, or polish.

- React Bits, GSAP, Motion, or similar effects should be subtle and one-time for content reveal, hover feedback, or section transitions.
- Do not add animation just because a library is available.
- Near-term React Bits candidates are the homepage selection logic path and product portfolio accordion. Do not use decorative background effects such as aurora, blobs, spotlights, or noisy text tricks for this site.
- Avoid elastic, playful, noisy, or repeated animation on technical pages.
- Respect reduced-motion behavior where practical.
- Prefer existing site components and visual language first; use external component libraries only as enhancement, not as replacement for the brand.

## Success Criteria

The site is successful when:

- A first-time buyer can understand what Taiyi Polymer supplies within the first screen and first scroll.
- A material engineer can find a relevant product family, grade direction, application path, or TDS route without guessing.
- The website feels credible for industrial sourcing and does not rely on unsupported claims.
- Contact and document inquiry paths are visible but do not overpower technical content.
- Desktop and mobile layouts stay aligned, readable, and free of incoherent overlap.

## SEO And Performance Requirements

### Application Search Copy And Grade Paths — implemented 2026-10-26, released 2026-10-27

English and Simplified Chinese application-detail search titles and descriptions
are owned by `src/i18n/applicationMetadata.ts`, separately from the body profiles.
They identify the material/application task without appending a repeated
selection-process sentence. German, French and Brazilian Portuguese retain
their existing metadata composition.

Existing POM catalog-grade names in the seven non-automotive application material
conditions link to released grade details in the current language. The text,
candidate conditions and material-category actions remain their factual owners;
exact-name linking does not establish additional suitability or aliases.
Automotive retains its part-specific mappings and fuel-evaluation boundary.

Localized material-category application sections and their section-navigation
items appear when existing related applications or component solutions are
available. An empty component list no longer hides valid application links.
This restores existing published relationships without adding new ones.
The simple localized related-path directories reuse their existing mobile
single-column layout so application labels do not collapse into narrow columns.
ETM 100P remains an inquiry-only historical grade. The October 27 production
release included these changes and the consent repair. Production checks covered
40 application routes, 20 category routes and 50 grade destinations, including
370 exact-grade links. This dated release evidence does not imply improved search
rankings or inquiry volume. See `outputs/combined-release-2026-10-27/report.md`.

- Page titles and metadata should reflect material family, application, or resource intent.
- Product and application pages should use plain technical language that matches buyer search behavior.
- Images should be compressed, intentionally cropped, and given useful alt text when they communicate real content.
- Avoid shipping decorative assets, animation scripts, or component libraries that do not support the current page goal.
- Production builds should pass before a pushed checkpoint or release candidate.

## Tooling Notes

Use GitNexus before broad refactors or pre-commit review to understand affected symbols and flows, especially when touching navigation, shared data, product pages, application pages, Resources pages, or About.

Use design skills or UI libraries to sharpen hierarchy, spacing, and motion decisions, but judge each component against this site's industrial B2B context before applying it.

## Quality Bar

Before considering a UI change complete, check:

- The page explains its purpose within the first screen.
- CTAs are visible but not loud.
- Text lines are readable and do not wrap awkwardly.
- Backgrounds, shadows, and borders feel consistent with the rest of the site.
- Visual materials are judged by the rendered result. For header glass and mega menus, "consistent" means perceived material consistency, not only shared code.
- Real images are cropped intentionally and do not look like placeholders.
- Technical content does not overclaim.
- Mobile may be simpler, but it must not break, overlap, or hide core content.

## Acceptance Checklist

Use this checklist before treating a design or implementation batch as complete.

- Header, mega menu, and primary page content share a clear reference frame.
- Header and mega menu glass, when enabled, render as one coherent frosted material with no obvious seam, gray mismatch, or excessive background bleed.
- Homepage modules do not use unnecessary dividing lines, faint grids, or second-layer background blocks.
- Products, Applications, Resources, About, Contact, and TDS/search routes are reachable from the main navigation.
- Product pages expose category context, grade direction, document path, and inquiry route.
- Application pages frame material suggestions as review directions.
- Resource pages answer practical technical questions and preserve caution where exact data is unavailable.
- Contact path works and provides clear feedback.
- CTAs are visible but do not dominate technical hierarchy.
- No unsupported technical, compliance, customer, pricing, lead-time, or certification claims were added.
- Real images are cropped intentionally and do not look like placeholders.
- Mobile layout has no text overflow, broken controls, or incoherent overlap.
- Keyboard navigation and focus states are usable for menus, buttons, links, accordions, and forms.
- `npm run build` passes before a checkpoint commit unless the change is documentation-only.

## Future Backlog

Potential future work should be evaluated against the PRD before implementation.

- Add a more structured material selection path on the homepage.
- Convert the homepage product portfolio into a controlled, accessible accordion or comparison explorer.
- Improve technical-data-sheet discovery with filtering or search if product data supports it.
- Expand multilingual support beyond the published Products language group only through reviewed, complete locale/page releases.
- Add richer resource content when verified processing, selection, or troubleshooting material exists.
- Add analytics or conversion tracking when privacy, hosting, and business reporting needs are defined.

## Accessibility

Aim for WCAG AA basics:

- Strong text contrast.
- Semantic headings.
- Keyboard-accessible navigation, buttons, links, and accordions.
- Visible focus states.
- Meaningful alt text for real images.
- No text overflow or incoherent overlap across desktop and mobile.


### Shared Footer composition — 2026-10-14, local implementation

The shared Footer retains the white PLATFORM® wordmark and identifies the
manufacturer/material-brand relation in the caption below. Its Resources group includes a direct Grade Data & TDS link
to `/technical-data-sheets`, resolved through the active locale release manifest.
Five-language labels stay complete and wrap within their navigation columns.
Mobile retains labeled disclosures and contact channels. Brand relationship,
public contact channels, localized navigation, and legal links use the same
shared composition on every route. Application consultation and grade-evaluation
actions belong to page content. `Footer.tsx` owns the structure and `FooterMessages`
contains only the copy that this structure consumes. This implementation is local;
publication requires the normal release checks.
