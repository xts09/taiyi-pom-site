import type { Metadata } from "next";
import Link from "next/link";
import { GradeVisit } from "@/components/GradeLibrary";
import { PartLink } from "@/components/PartLink";
import { notFound, permanentRedirect } from "next/navigation";
import type { CSSProperties } from "react";
import { serializeJsonLd } from "@/lib/jsonLd";
import { createContactHref } from "@/lib/contactContext";
import { ActionPanel } from "@/components/ActionPanel";
import { RelatedCaseStudies } from "@/components/RelatedCaseStudies";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EngineeringPropertyTable } from "@/components/EngineeringPropertyTable";
import { UnitText, ValueText } from "@/components/UnitText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { CatalogSeo } from "@/data/catalog";
import {
  createEngineeringTdsSlug,
  engineeringTdsDocuments,
  type EngineeringTdsDocument,
} from "@/data/engineeringTds";
import { products, type ProductProperty } from "@/data/products";
import { getGradeDocuments } from "@/data/company";
import { getLanguageAlternatesForPath } from "@/i18n/releaseManifest";
import {
  getProductListDescriptor,
  getProductListTitle,
  toDisplayTitle,
} from "@/lib/productDisplay";
import {
  getCanonicalProductCategory,
  getCategoryPath,
  pomSubcategoryLabels,
} from "@/lib/productCategories";
import { getPublicCoreProperties } from "@/lib/productPropertyVisibility";
import { selectRelatedGrades } from "@/lib/relatedGrades";
import {
  createBreadcrumbJsonLd,
  createEngineeringTdsPageMetadata,
  createProductPageMetadata,
  siteName,
} from "@/lib/seo";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const createGradePath = (grade: string) =>
  grade
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const getProductPathAliases = (product: (typeof products)[number]) =>
  Array.from(
    new Set([
      product.slug,
      createGradePath(product.grade),
      ...(product.aliases ?? []),
    ])
  );

export function generateStaticParams() {
  const productParams = products.flatMap((product) =>
    getProductPathAliases(product).map((slug) => ({
      slug,
    }))
  );

  const engineeringParams = engineeringTdsDocuments.map((document) => ({
    slug: createEngineeringTdsSlug(document),
  }));

  return [...productParams, ...engineeringParams];
}

const findProductBySlug = (slug: string) =>
  products.find((item) => getProductPathAliases(item).includes(slug));

const findEngineeringDocumentBySlug = (slug: string) =>
  engineeringTdsDocuments.find(
    (document) => createEngineeringTdsSlug(document) === slug
  );

const getEngineeringCategory = (document: EngineeringTdsDocument) =>
  `${document.family} Compound`;

const hasReferenceValue = (value?: string) =>
  Boolean(value && value !== "-" && value.toUpperCase() !== "N/A");

const formatReferenceFacts = (facts: string[]) => {
  if (facts.length <= 1) return facts[0] ?? "grade-specific property data";
  return `${facts.slice(0, -1).join(", ")}, and ${facts.at(-1)}`;
};

const gradeLandingMaterials: Partial<Record<string, string>> = {
  EAG250: "PA66 GF50",
  EAG150U: "PA6 GF50",
  EAG650H: "PPA GF50",
  "SPUN-4500": "PPA GF45",
  EGH502H: "POM GF25",
  EGH602H: "POM GF30",
  ECF300: "30% Carbon Fiber POM",
  EPTL402: "PTFE-Filled POM",
  EGH25CN: "Conductive and Antistatic POM",
};

const getGradeLandingSeo = (
  grade: string,
  description: string,
  seo?: CatalogSeo,
): CatalogSeo | undefined => {
  const material = gradeLandingMaterials[grade];
  return material
    ? {
        ...seo,
        title: `${grade} ${material} | ${siteName}`,
        description: `${description} Request the full TDS or a sample.`,
      }
    : seo;
};

type GradeCampaignProfile = {
  eyebrow: string;
  mfiNote: string;
  trialCheck?: string;
};

const gradeEvaluationPrompt =
  "Tell us what the part does and which properties matter most. If available, include the current grade or mold details.";

type GradeDecisionLink = {
  href: string;
  label: string;
};

const gradeDecisionLinks: Partial<
  Record<string, GradeDecisionLink[]>
> = {
  "ems102-high-wear-resistant-pom": [
    {
      href: "/resources/wear-resistant-low-friction-pom-selection-guide",
      label: "MoS2 and wear-resistant POM selection guide",
    },
    {
      href: "/products/categories/wear-resistant-low-friction-pom-compound",
      label: "wear-resistant and low-friction POM grades",
    },
    {
      href: "/wear-resistant-low-friction-pom",
      label: "wear-resistant POM compound options",
    },
  ],
  "ems162-high-wear-resistant-pom": [
    {
      href: "/resources/wear-resistant-low-friction-pom-selection-guide",
      label: "MoS2 and wear-resistant POM selection guide",
    },
    {
      href: "/products/categories/wear-resistant-low-friction-pom-compound",
      label: "wear-resistant and low-friction POM grades",
    },
    {
      href: "/wear-resistant-low-friction-pom",
      label: "wear-resistant POM compound options",
    },
  ],
  "eptl402-high-wear-resistant-pom": [
    {
      href: "/resources/wear-resistant-low-friction-pom-selection-guide",
      label: "PTFE and low-friction POM selection guide",
    },
    {
      href: "/products/categories/wear-resistant-low-friction-pom-compound",
      label: "wear-resistant and low-friction POM grades",
    },
    {
      href: "/wear-resistant-low-friction-pom",
      label: "low-friction POM solution options",
    },
  ],
  "ecn1003b-conductive-pom": [
    {
      href: "/conductive-antistatic-pom",
      label: "conductive and antistatic POM selection overview",
    },
    {
      href: "/products/conductive-antistatic-compounds",
      label: "cross-material conductive compound directory",
    },
  ],
  "egh25cn-conductive-antistatic-pom": [
    {
      href: "/conductive-antistatic-pom",
      label: "conductive and antistatic POM selection overview",
    },
    {
      href: "/products/conductive-antistatic-compounds",
      label: "cross-material conductive compound directory",
    },
  ],
};

const gradeCampaignProfiles: Record<string, GradeCampaignProfile> = {
  "etm750-base-pom-resin": {
    eyebrow: "Very High-Flow POM · Injection Molding",
    mfiNote: "Very high-flow profile",
  },
  "xt-100-base-pom-resin": {
    eyebrow: "Low-Density High-Impact POM · Injection Molding",
    mfiNote: "Low-density high-impact profile",
  },
  "egb25-glass-bead-pom": {
    eyebrow: "25% Glass Bead Filled POM · Injection Molding",
    mfiNote: "Glass-bead-filled profile",
    trialCheck:
      "Measure shrinkage along and across the flow direction, then check part dimensions in your mold.",
  },
  "egh502h-glass-fiber-pom": {
    eyebrow: "25% Glass Fiber Reinforced POM · Injection Molding",
    mfiNote: "Reinforced flow profile",
  },
  "ehi402t-high-impact-pom": {
    eyebrow: "High-Impact POM · Injection Molding",
    mfiNote: "Toughness-focused flow profile",
  },
  "edr180-high-impact-pom": {
    eyebrow: "High-Impact POM · Injection Molding",
    mfiNote: "High-impact flow profile",
  },
  "ecn1003b-conductive-pom": {
    eyebrow: "Conductive POM · Injection Molding",
    mfiNote: "Conductive flow profile",
  },
  "etm450-base-pom-resin": {
    eyebrow: "High-Flow POM · Injection Molding",
    mfiNote: "High-flow profile",
  },
  "epaf100a-high-wear-resistant-pom": {
    eyebrow: "Wear-Resistant POM · Injection Molding",
    mfiNote: "Wear-focused flow profile",
  },
  "etm090u-uv-resistant-pom": {
    eyebrow: "UV-Resistant POM · Injection Molding",
    mfiNote: "UV-resistant flow profile",
  },
};

const toEngineeringProperties = (
  document: EngineeringTdsDocument
): ProductProperty[] =>
  document.properties.map((property) => ({
    label: property.label,
    value: property.value,
    unit: property.unit,
    method: property.method,
  }));

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProductBySlug(slug);
  const engineeringDocument = product
    ? undefined
    : findEngineeringDocumentBySlug(slug);

  if (!product && !engineeringDocument) {
    return {
      title: "Page Not Found | Taiyi Polymer",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  if (engineeringDocument) {
    const sourcePath = `/products/${createEngineeringTdsSlug(engineeringDocument)}`;
    const languageAlternates = getLanguageAlternatesForPath(sourcePath);

    return createEngineeringTdsPageMetadata(
      {
        ...engineeringDocument,
        seo: getGradeLandingSeo(
          engineeringDocument.grade,
          engineeringDocument.description,
          engineeringDocument.seo,
        ),
      },
      Object.keys(languageAlternates).length > 0
        ? languageAlternates
        : undefined,
    );
  }

  if (!product) {
    return {
      title: "Page Not Found | Taiyi Polymer",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return createProductPageMetadata(
    {
      ...product,
      seo: getGradeLandingSeo(product.grade, product.description, product.seo),
    },
    getLanguageAlternatesForPath(`/products/${product.slug}`),
  );
}

function EngineeringProductDetailPage({
  document,
}: {
  document: EngineeringTdsDocument;
}) {
  const category = getEngineeringCategory(document);
  const categoryUrl = getCategoryPath(category);
  const slug = createEngineeringTdsSlug(document);
  const landingMaterial = gradeLandingMaterials[document.grade];
  const tdsRequestHref = createContactHref({
    grade: document.grade,
    intent: "tds",
    material: `${document.family} Compounds`,
    source: "Product grade",
  });
  const sampleRequestHref = createContactHref({
    grade: document.grade,
    intent: "sample",
    material: `${document.family} Compounds`,
    source: "Product grade",
  });
  const gradeEvaluationHref = createContactHref({
    grade: document.grade,
    intent: "grade-evaluation",
    material: `${document.family} Compounds`,
    source: "Product grade",
  });
  const properties = toEngineeringProperties(document);
  const coreProperties = getPublicCoreProperties(properties);
  const applicationItems = document.applications
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const featureItems = [
    document.screening?.comparison ??
      `${document.family} ${document.category} formulation`,
    document.filler && document.filler !== "-"
      ? `${document.filler}% filler or reinforcement reference`
      : "Modified formulation for the listed part requirements",
    document.flammability && document.flammability !== "-"
      ? `${document.flammability} flammability reference`
      : "Grade-specific document support for review",
  ];
  const documentsToShow = selectRelatedGrades({
    items: engineeringTdsDocuments,
    current: document,
    getId: createEngineeringTdsSlug,
    preferredIds: document.screening?.relatedGradeSlugs,
    isPrimaryPeer: (item, current) =>
      item.family === current.family && item.category === current.category,
    isFallbackPeer: (item, current) => item.family === current.family,
  });
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: category, path: categoryUrl },
    { name: document.grade, path: `/products/${slug}` },
  ]);
  const snapshotItems = [
    {
      label: "Specific gravity",
      value: document.density,
      note: "ISO 1183",
    },
    {
      label: "Tensile stress",
      value: document.tensile,
      unit: "MPa",
      note: "ISO 527",
    },
    {
      label: "HDT 1.8 MPa",
      value: document.hdt,
      unit: "degC",
      note: "ISO 75",
    },
    {
      label: "Flammability",
      value: document.flammability,
      unit: "Class",
      note: "UL 94, 0.8 mm",
    },
  ].filter((item) => item.value);
  const gradeProfile = formatReferenceFacts(
    [
      hasReferenceValue(document.density)
        ? `specific gravity ${document.density}`
        : "",
      hasReferenceValue(document.tensile)
        ? `tensile stress ${document.tensile} MPa`
        : "",
      hasReferenceValue(document.hdt)
        ? `HDT ${document.hdt} degrees C`
        : "",
    ].filter(Boolean),
  );
  const inquiryActions = (
    <div className="product-detail-hero-side stagger-list">
      <div className="product-detail-hero-actions stagger-list">
        <Button asChild size="productDetailHero" variant="productDetailPrimary">
          <Link href={tdsRequestHref}>Request Full TDS</Link>
        </Button>
        <Button asChild size="productDetailHero" variant="productDetailSecondary">
          <Link href={sampleRequestHref}>Request Sample</Link>
        </Button>
      </div>
    </div>
  );

  return (
    <main
      className={`product-detail-page min-h-screen text-slate-900${landingMaterial ? " product-detail-page--inquiry-first" : ""}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <section className="product-detail-shell">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: category, href: categoryUrl },
            { label: document.grade },
          ]}
        />
        <div className="product-detail-hero">
          <div className="product-detail-hero-card reveal-up">
            <div className="product-detail-heading-row">
              <div className="product-detail-main-copy stagger-list">
                <p className="product-detail-eyebrow">
                  {landingMaterial ?? `${document.family} ${document.category}`}
                </p>

                <h1>{document.grade}</h1>
                <GradeVisit grade={document.grade} locale="en" />

                <p className="product-detail-summary">
                  {document.screening?.positioning ??
                    (landingMaterial
                      ? document.description
                      : `${document.description} The recorded profile for this grade lists ${gradeProfile}.`)}
                </p>

                <div className="product-detail-hero-bottom-row stagger-list">
                  {landingMaterial ? inquiryActions : null}
                  <div
                    className="product-detail-document-strip stagger-list"
                    aria-label="Material document support"
                  >
                    <span>Document Support</span>
                    <div>
                      {/* Engineering records are data-only: no confirmed document list. */}
                      {getGradeDocuments({}).map((availableDocument) => (
                        <span key={availableDocument}>{availableDocument}</span>
                      ))}
                    </div>
                    <p>
                      SDS, COA, REACH and RoHS documents are available on
                      request, confirmed by grade and project.
                    </p>
                  </div>

                  {landingMaterial ? null : inquiryActions}
                </div>
              </div>
            </div>

          </div>
        </div>

        <Card asChild variant="evidence">
          <section
            className="product-detail-resource-panel reveal-up"
            aria-label="Grade snapshot"
          >
            <div className="product-detail-resource-copy stagger-list">
              <strong>Grade Snapshot</strong>
              <p>
                Catalog values and test methods for this grade.
              </p>
            </div>

            <dl className="product-detail-snapshot-grid stagger-list">
              {snapshotItems.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    <ValueText value={item.value ?? ""} />
                    {item.unit ? (
                      <>
                        {" "}
                        <UnitText unit={item.unit} />
                      </>
                    ) : null}
                  </dd>
                  <dd className="product-detail-snapshot-note">{item.note}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Card>

        <nav
          className="product-detail-topic-list product-detail-section-nav"
          aria-label="Product detail sections"
        >
          <a href="#typical-properties">Property Data</a>
          <a href="#material-fit">Material Fit</a>
          <a href="#evaluation-notes">Evaluation Notes</a>
        </nav>

        <article className="product-detail-sheet">
          <EngineeringPropertyTable
            kicker="Core Selection Data"
            heading="Reference Values for Early Screening"
            labels={["Property", "Value", "Unit", "Test Method"]}
            note="Core comparison values are shown here. Full property, processing, impact, electrical, and project-specific data are provided through TDS or project review."
            properties={coreProperties}
            requestHref={tdsRequestHref}
            requestLabel="Request Full TDS"
          />

          <section
            id="material-fit"
            className="detail-columns product-detail-support-section"
          >
            <div>
              <h2 className="mb-4 text-xl font-black text-slate-950">
                Grade Characteristics
              </h2>

              <ul className="space-y-3 text-slate-700">
                {featureItems.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="signal-dot mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-xl font-black text-slate-950">
                Typical Applications
              </h2>

              <ul className="space-y-3 text-slate-700">
                {applicationItems.map((application) => (
                  <li key={application} className="flex gap-3">
                    <span className="signal-dot mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{application}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="evaluation-notes"
            className="evaluation-note reveal-up reveal-delay-1 mt-10"
          >
            <h2 className="mb-3 text-xl font-black text-slate-950">
              Material Evaluation Notes
            </h2>

            <p className="text-sm leading-6 text-slate-700">
              {document.screening?.validation ??
                "Use the latest TDS to plan a molding trial. Check dimensions, appearance and performance under the intended processing and service conditions."}
            </p>
          </section>

          <ActionPanel
            variant="recommendation"
            title="Prepare a Grade Evaluation"
            className="detail-cta reveal-up reveal-delay-2 mt-10"
            eyebrow="Inquiry Preparation"
            eyebrowClassName="section-kicker mb-3"
            action={
              <Button
                asChild
                variant="inverse"
                className="h-auto px-5 py-3 text-sm"
              >
                <Link href={gradeEvaluationHref}>
                  Request Grade Evaluation
                </Link>
              </Button>
            }
          >
            <p>{gradeEvaluationPrompt}</p>
          </ActionPanel>
        </article>

        <section className="product-detail-related mt-12">
          <div className="mb-6 flex items-end justify-between gap-6">
            <div>
              <p className="section-kicker mb-2">Grade Comparison</p>
              <h2 className="text-2xl font-black tracking-tight text-slate-950">
                Compare Related {document.family} Grades
              </h2>
            </div>

            <Link
              href={categoryUrl}
              className="hidden text-sm font-extrabold text-blue-700 hover:text-blue-800 md:block"
            >
              View Category{" "}
              &rarr;
            </Link>
          </div>

          <div className="related-product-list stagger-list">
            {documentsToShow.map((item, index) => (
              <Link
                key={`${item.family}-${item.grade}`}
                href={`/products/${createEngineeringTdsSlug(item)}`}
                className="related-product-row"
                style={{ "--item-index": index } as CSSProperties}
              >
                <span className="related-product-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="related-product-main">
                  <p className="section-kicker mb-2">
                    {item.family} {item.category}
                  </p>
                  <h3>{item.grade}</h3>
                </div>

                <dl>
                  <div>
                    <dt>Tensile</dt>
                    <dd>
                      <ValueText value={`${item.tensile} MPa`} />
                    </dd>
                  </div>
                  <div>
                    <dt>HDT</dt>
                    <dd>
                      <ValueText value={`${item.hdt} degC`} />
                    </dd>
                  </div>
                </dl>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = findProductBySlug(slug);
  const engineeringDocument = product
    ? undefined
    : findEngineeringDocumentBySlug(slug);

  if (product && slug !== product.slug) {
    permanentRedirect(`/products/${product.slug}`);
  }

  if (engineeringDocument) {
    return <EngineeringProductDetailPage document={engineeringDocument} />;
  }

  if (!product) {
    notFound();
  }

  const campaignProfile = gradeCampaignProfiles[product.slug];
  const landingMaterial = gradeLandingMaterials[product.grade];
  const sampleFirst = campaignProfile && !landingMaterial;
  const decisionLinks = gradeDecisionLinks[product.slug] ?? [];
  const categoryUrl = getCategoryPath(product.category);
  const contactMaterial =
    pomSubcategoryLabels[getCanonicalProductCategory(product.category)] ??
    product.category;
  const tdsRequestHref = createContactHref({
    grade: product.grade,
    intent: "tds",
    material: contactMaterial,
    source: "Product grade",
  });
  const sampleRequestHref = createContactHref({
    grade: product.grade,
    intent: "sample",
    material: contactMaterial,
    source: "Product grade",
  });
  const gradeEvaluationHref = createContactHref({
    grade: product.grade,
    intent: "grade-evaluation",
    material: contactMaterial,
    source: "Product grade",
  });

  const productsToShow = selectRelatedGrades({
    items: products,
    current: product,
    getId: (item) => item.slug,
    isPrimaryPeer: (item, current) => item.category === current.category,
    isFallbackPeer: () => true,
  });

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.category, path: categoryUrl },
    { name: product.grade, path: `/products/${product.slug}` },
  ]);
  const getProperty = (label: string) =>
    product.properties.find((property) => property.label === label);
  const electricalProperties =
    product.grade === "EGH25CN"
      ? product.properties.filter((property) =>
          ["Surface Resistivity", "Volume Resistivity"].includes(property.label),
        )
      : [];
  const coreProperties = getPublicCoreProperties(product.properties);
  const moistureProperty = getProperty("Suggested Max Moisture");
  const tensileProperty = getProperty("Tensile Strength");
  const hdtProperty = getProperty("Heat Deflection Temperature");
  const snapshotItems = [
    {
      label: "MFI",
      value: product.mfi,
      note: campaignProfile?.mfiNote ?? "Flow index",
    },
    {
      label: "Tensile",
      value: tensileProperty?.value,
      unit: tensileProperty?.unit,
      note: tensileProperty?.method ?? "ISO 527",
    },
    {
      label: "HDT",
      value: hdtProperty?.value,
      unit: hdtProperty?.unit,
      note: hdtProperty?.method ?? "ISO 75",
    },
    { label: "Color", value: product.color, note: "Available color" },
  ].filter((item) => item.value);
  const gradeProfile = formatReferenceFacts(
    [
      product.mfi ? `MFI ${product.mfi}` : "",
      tensileProperty
        ? `tensile strength ${tensileProperty.value} ${tensileProperty.unit}`
        : "",
      hdtProperty
        ? `HDT ${hdtProperty.value} ${
            hdtProperty.unit === "degC" ? "degrees C" : hdtProperty.unit
          }`
        : "",
    ].filter(Boolean),
  );
  const inquiryActions = (
    <div className="product-detail-hero-side stagger-list">
      {sampleFirst ? (
        <p className="product-detail-hero-action-note">
          Independent Taiyi grade · Sample testing recommended
        </p>
      ) : null}
      <div className="product-detail-hero-actions stagger-list">
        <Button asChild size="productDetailHero" variant="productDetailPrimary">
          <PartLink href={sampleFirst ? sampleRequestHref : tdsRequestHref}>
            {sampleFirst ? `Request an ${product.grade} Sample` : "Request Full TDS"}
          </PartLink>
        </Button>
        <Button asChild size="productDetailHero" variant="productDetailSecondary">
          <PartLink href={sampleFirst ? gradeEvaluationHref : sampleRequestHref}>
            {sampleFirst ? "Ask for Grade Evaluation" : "Request Sample"}
          </PartLink>
        </Button>
      </div>
    </div>
  );

  return (
    <main
      className={`product-detail-page min-h-screen text-slate-900${
        campaignProfile ? " product-detail-page--campaign-grade" : ""
      }${landingMaterial ? " product-detail-page--inquiry-first" : ""}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <section className="product-detail-shell">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: product.category, href: categoryUrl },
            { label: product.grade },
          ]}
        />
        <div className="product-detail-hero">
          <div className="product-detail-hero-card reveal-up">
            <div className="product-detail-heading-row">
              <div className="product-detail-main-copy stagger-list">
                <p className="product-detail-eyebrow">
                  {landingMaterial ?? campaignProfile?.eyebrow ?? product.category}
                </p>

                <h1>{product.grade}</h1>
                <GradeVisit grade={product.grade} locale="en" />

                {electricalProperties.length > 0 ? (
                  <dl
                    className="product-detail-hero-resistivity"
                    aria-label="Published resistivity"
                  >
                    {electricalProperties.map((property) => (
                      <div key={property.label}>
                        <dt>{property.label}</dt>
                        <dd>
                          <strong>
                            <ValueText value={property.value} />{" "}
                            <UnitText unit={property.unit} />
                          </strong>
                          {property.method}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="product-detail-summary">
                    {product.description}
                    {landingMaterial
                      ? null
                      : campaignProfile
                        ? ` Published screening values include ${gradeProfile}.`
                        : ` The recorded profile for this grade lists ${gradeProfile}.`}
                  </p>
                )}

                <div className="product-detail-hero-bottom-row stagger-list">
                  {landingMaterial ? inquiryActions : null}
                  {landingMaterial && campaignProfile ? (
                    <p className="product-detail-hero-action-note">
                      Independent Taiyi grade · Sample testing recommended
                    </p>
                  ) : null}
                  <div
                    className="product-detail-document-strip stagger-list"
                    aria-label="Material document support"
                  >
                    <span>Document Support</span>
                    <div>
                      {getGradeDocuments(product).map((document) => (
                        <span key={document}>{document}</span>
                      ))}
                    </div>
                    <p>
                      SDS, COA, REACH and RoHS documents are available on
                      request, confirmed by grade and project.
                    </p>
                  </div>

                  {landingMaterial ? null : inquiryActions}
                </div>
              </div>
            </div>

          </div>
        </div>

        <Card asChild variant="evidence">
          <section
            className="product-detail-resource-panel reveal-up"
            aria-label="Grade snapshot"
          >
            <div className="product-detail-resource-copy stagger-list">
              <strong>
                {campaignProfile
                  ? `${product.grade} Screening Profile`
                  : "Grade Snapshot"}
              </strong>
              <p>
                {campaignProfile
                  ? "Published reference values and test methods for initial grade comparison."
                  :
                  "Check the core values and review sections before confirming this material for a molded part."}
              </p>
            </div>

            <dl className="product-detail-snapshot-grid stagger-list">
              {snapshotItems.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    <ValueText value={item.value ?? ""} />
                    {item.unit ? (
                      <>
                        {" "}
                        <UnitText unit={item.unit} />
                      </>
                    ) : null}
                  </dd>
                  <dd className="product-detail-snapshot-note">{item.note}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Card>

        <nav
          className="product-detail-topic-list product-detail-section-nav"
          aria-label="Product detail sections"
        >
          <a href="#typical-properties">Property Data</a>
          <a href="#material-fit">Material Fit</a>
          {campaignProfile ? <a href="#evaluation-path">Evaluation Path</a> : null}
          <a href="#evaluation-notes">Evaluation Notes</a>
        </nav>

        <article className="product-detail-sheet">
          {coreProperties.length > 0 ? (
            <section
              id="typical-properties"
              className="property-table-section product-detail-table-section"
            >
              <div className="property-table-head">
                <p className="section-kicker mb-2">Core Selection Data</p>
                <h2 className="text-xl font-black text-slate-950">
                  Reference Values for Early Screening
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="product-detail-core-property-table w-full text-left text-sm">
                  <thead className="bg-slate-950 text-white">
                    <tr>
                      {["Property", "Value", "Unit", "Test Method"].map(
                        (label) => (
                          <th key={label} className="px-5 py-3 font-black">
                            {label}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {coreProperties.map((property) => (
                      <tr key={property.label} className="hover:bg-cyan-50/60">
                        <td
                          className="px-5 py-3 font-bold text-slate-950"
                          data-label="Property"
                        >
                          {property.label}
                        </td>
                        <td
                          className="px-5 py-3 font-black text-blue-700"
                          data-label="Value"
                        >
                          <ValueText value={property.value} />
                        </td>
                        <td
                          className="px-5 py-3 text-slate-700"
                          data-label="Unit"
                        >
                          <UnitText unit={property.unit} />
                        </td>
                        <td
                          className="px-5 py-3 text-slate-600"
                          data-label="Test Method"
                        >
                          {property.method}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="product-detail-core-data-note">
                {moistureProperty ? (
                  <p>
                    Suggested maximum moisture for POM processing: <strong><ValueText value={moistureProperty.value} /> <UnitText unit={moistureProperty.unit} /></strong>
                  </p>
                ) : null}
                <p>
                  Core comparison values are shown here. Full property,
                  processing, impact, electrical, and project-specific data are
                  provided through TDS or project review.
                </p>
                <PartLink href={tdsRequestHref}>Request Full TDS</PartLink>
              </div>
            </section>
          ) : (
            <section className="evaluation-note reveal-up reveal-delay-1 mt-10">
              <p className="section-kicker mb-2">Project-Based Property Review</p>
              <h2 className="mb-3 text-xl font-black text-slate-950">
                Property Data Confirmed by Requirement
              </h2>

              <p className="text-sm leading-6 text-slate-700">
                This material direction is prepared as a project-based compound.
                Typical property targets, friction requirements, shrinkage or
                warpage targets, color, and document support should be confirmed
                against the molded part, tooling plan, working condition, and
                current reference material.
              </p>
            </section>
          )}

          <section
            id="material-fit"
            className="detail-columns product-detail-support-section"
          >
            <div>
              <h2 className="mb-4 text-xl font-black text-slate-950">
                Key Features
              </h2>

              <ul className="space-y-3 text-slate-700">
                {product.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="signal-dot mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{toDisplayTitle(feature)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-xl font-black text-slate-950">
                Typical Applications
              </h2>

              <ul className="space-y-3 text-slate-700">
                {product.applications.map((application) => (
                  <li key={application} className="flex gap-3">
                    <span className="signal-dot mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{toDisplayTitle(application)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {campaignProfile ? (
            <section
              id="evaluation-path"
              className="product-detail-evaluation-path"
              aria-labelledby="evaluation-path-title"
            >
              <div className="product-detail-evaluation-path-intro">
                <p className="section-kicker">Grade Evaluation Path</p>
                <h2 id="evaluation-path-title">
                  Grade Comparison and Molding Trials
                </h2>
              </div>

              <ol className="product-detail-evaluation-steps">
                <li>
                  <span>01</span>
                  <strong>Share the application</strong>
                  <p>Part geometry, process, current material, and key targets.</p>
                </li>
                <li>
                  <span>02</span>
                  <strong>Review data and sample</strong>
                  <p>Confirm documents, grade direction, color, and sample needs.</p>
                </li>
                <li>
                  <span>03</span>
                  <strong>Validate in your process</strong>
                  <p>{campaignProfile.trialCheck ?? "Check filling, dimensions, appearance and end-use performance in your mold."}</p>
                </li>
              </ol>
            </section>
          ) : null}

          <section
            id="evaluation-notes"
            className="evaluation-note reveal-up reveal-delay-1 mt-10"
          >
            <h2 className="mb-3 text-xl font-black text-slate-950">
              Material Evaluation Notes
            </h2>

            <p className="text-sm leading-6 text-slate-700">
              {campaignProfile
                ? "Record wall thickness, gate location and molding conditions when comparing samples. Check the latest TDS for the grade you plan to trial."
                : "Use the latest TDS to plan a molding trial. Check dimensions, appearance and performance under the intended processing and service conditions."}
            </p>

            {decisionLinks.length > 0 ? (
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Continue the comparison with the{" "}
                {decisionLinks.map((link, index) => (
                  <span key={link.href}>
                    {index > 0 ? " or the " : ""}
                    <Link
                      href={link.href}
                      className="font-bold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-800"
                    >
                      {link.label}
                    </Link>
                  </span>
                ))}
                .
              </p>
            ) : null}
          </section>

          <RelatedCaseStudies grade={product.grade} />

          <ActionPanel
            variant="recommendation"
            eyebrow={
              campaignProfile
                ? `${product.grade} Project Review`
                : "Inquiry Preparation"
            }
            title={
              campaignProfile
                ? `Ready to screen ${product.grade} for your molded part?`
                : "Prepare a Grade Evaluation"
            }
            className="detail-cta reveal-up reveal-delay-2 mt-10"
            eyebrowClassName="section-kicker mb-3"
            action={
              <Button
                asChild
                variant="inverse"
                className="h-auto px-5 py-3 text-sm"
              >
                <PartLink
                  href={gradeEvaluationHref}
                >
                  {campaignProfile
                    ? `Ask for ${product.grade} Evaluation`
                    : "Request Grade Evaluation"}
                </PartLink>
              </Button>
            }
          >
            <p>{gradeEvaluationPrompt}</p>
          </ActionPanel>
        </article>

        <section className="product-detail-related mt-12">
          <div className="mb-6 flex items-end justify-between gap-6">
            <div>
              <p className="section-kicker mb-2">Grade Comparison</p>
              <h2 className="text-2xl font-black tracking-tight text-slate-950">
                Compare Related POM Grades
              </h2>
            </div>

            <Link
              href={categoryUrl}
              className="hidden text-sm font-extrabold text-blue-700 hover:text-blue-800 md:block"
            >
              View Category{" "}
              &rarr;
            </Link>
          </div>

          <div className="related-product-list stagger-list">
            {productsToShow.map((item, index) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="related-product-row"
                style={{ "--item-index": index } as CSSProperties}
              >
                <span className="related-product-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="related-product-main">
                  <p className="section-kicker mb-2">
                    {getProductListDescriptor(item)}
                  </p>
                  <h3>{getProductListTitle(item)}</h3>
                </div>

                <dl>
                  <div>
                    <dt>MFI</dt>
                    <dd>
                      <ValueText value={item.mfi} />
                    </dd>
                  </div>
                  <div>
                    <dt>Color</dt>
                    <dd>{item.color}</dd>
                  </div>
                </dl>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
