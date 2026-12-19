import type { Metadata } from "next";
import { getEnglishSearchMetadata } from "@/lib/englishSearchMetadata";
import Link from "next/link";
import { PartLink } from "@/components/PartLink";
import { notFound, permanentRedirect } from "next/navigation";
import { serializeJsonLd } from "@/lib/jsonLd";
import { createContactHref } from "@/lib/contactContext";
import { getApplicationNoteLinks } from "@/data/applicationNotes";
import { ActionPanel } from "@/components/ActionPanel";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CarbonFiberPomComparison } from "@/components/CarbonFiberPomComparison";
import { GlassFiberPomDecisionPaths } from "@/components/GlassFiberPomDecisionPaths";
import { PomGlassFiberComparison } from "@/components/PomGlassFiberComparison";
import relatedPathStyles from "@/components/BasePomRelatedPaths.module.css";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductPageMotion } from "@/components/ProductPageMotion";
import { SecondarySectionNav } from "@/components/SecondarySectionNav";
import { TechnicalDataQueryLink } from "@/components/TechnicalDataQueryLink";
import { Button } from "@/components/ui/button";
import { applications } from "@/data/applications";
import { availableDocuments } from "@/data/company";
import {
  createEngineeringTdsSlug,
  getEngineeringTdsByProductCategory,
} from "@/data/engineeringTds";
import { products } from "@/data/products";
import {
  getProductFamilyComponentRelations,
} from "@/data/productFamilyComponentRelations";
import { getComponentSolutionBySlug } from "@/data/componentSolutions";
import { getLanguageAlternatesForPath } from "@/i18n/releaseManifest";
import {
  findCategoryBySlug,
  getCategoryApplicationSlugs,
  getCategoryDescription,
  getCategoryFaqs,
  getCategoryMetadataTitle,
  getCategoryNavSubtitle,
  getCategoryOverview,
  getCategorySelectionLinks,
  getCategoryTitle,
  getLegacyCategoryRedirect,
  getProductsByCategory,
  legacyProductCategorySlugs,
  productCategoryOrder,
  productCategoryEntries,
} from "@/lib/productCategories";
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  siteUrl,
} from "@/lib/seo";

type ProductCategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

const categorySocialMedia = {
  "carbon-fiber-reinforced-pom-compound": {
    image: "/generated/pom-carbon-fiber-reinforced-hero-material-v5.png",
    imageAlt:
      "Carbon fiber reinforced POM short-cut black compound pellets from Taiyi Polymer",
  },
  "pa6-compound": {
    image: "/generated/landing/home-dark-satin-wave-v1.webp",
    imageAlt: "Dark satin texture background for PA6 compounds",
  },
  "pa66-compound": {
    image: "/generated/landing/home-dark-satin-wave-v1.webp",
    imageAlt: "Dark satin texture background for PA66 compounds",
  },
  "ppa-compound": {
    image: "/generated/landing/home-dark-satin-wave-v1.webp",
    imageAlt: "Dark satin texture background for PPA compounds",
  },
} as const;

export function generateStaticParams() {
  return [
    ...productCategoryEntries.map((entry) => ({ category: entry.slug })),
    ...legacyProductCategorySlugs.map((category) => ({ category })),
  ];
}

export async function generateMetadata({
  params,
}: ProductCategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const legacyRedirect = getLegacyCategoryRedirect(categorySlug);

  if (legacyRedirect) {
    return createPageMetadata({
      title: "Wear-Resistant & Low-Friction POM | Taiyi Polymer",
      description:
        "Browse Taiyi Polymer wear-resistant and low-friction POM options for sliding parts, gears, bushings, rollers, and motion components.",
      path: `/products/categories/${legacyRedirect}`,
    });
  }

  const entry = findCategoryBySlug(categorySlug);

  if (!entry) {
    return {
      title: "Product Category Not Found | Taiyi Polymer",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const socialMedia = categorySocialMedia[
    entry.slug as keyof typeof categorySocialMedia
  ];

  return createPageMetadata({
    title:
      entry.category === "POM"
        ? "Modified POM Compounds & Grades | Taiyi Polymer"
        : `${getCategoryMetadataTitle(entry.category)} | Taiyi Polymer`,
    description:
      entry.category === "POM"
        ? "Compare PLATFORM modified POM compounds for wear, impact, reinforcement and electrical control. Explore grade data and request documents for your project."
        : getCategoryDescription(entry.category),
    ...getEnglishSearchMetadata(entry.path),
    path: entry.path,
    languageAlternates: getLanguageAlternatesForPath(entry.path),
    ...socialMedia,
  });
}

export default async function ProductCategoryPage({
  params,
}: ProductCategoryPageProps) {
  const { category: categorySlug } = await params;
  const legacyRedirect = getLegacyCategoryRedirect(categorySlug);

  if (legacyRedirect) {
    permanentRedirect(`/products/categories/${legacyRedirect}`);
  }

  const entry = findCategoryBySlug(categorySlug);

  if (!entry) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(products, entry.category);
  const engineeringGrades = getEngineeringTdsByProductCategory(entry.category);
  const categoryFaqs = getCategoryFaqs(entry.category);
  const relevantApplications = getCategoryApplicationSlugs(entry.category)
    .map((slug) => applications.find((application) => application.slug === slug))
    .filter(
      (application): application is (typeof applications)[number] =>
        Boolean(application),
    );
  const categorySelectionLinks = [
    ...getCategorySelectionLinks(entry.category),
    ...getApplicationNoteLinks(entry.path),
  ];
  const relatedComponentSolutions = getProductFamilyComponentRelations(
    entry.slug,
  )
    .map((relation) => getComponentSolutionBySlug(relation.componentSlug))
    .filter(
      (solution): solution is NonNullable<typeof solution> => Boolean(solution),
    );
  const isPomCategory = entry.category === "POM";
  const isGlassFiberPomCategory =
    entry.slug === "glass-fiber-reinforced-pom-compound";
  const isPomSubcategory = productCategoryOrder.includes(entry.category);
  const hasEngineeringGrades = engineeringGrades.length > 0;
  const pageTitle =
    isPomCategory
      ? "Modified POM Directory"
      : entry.label;
  const heroTitle = isPomCategory
    ? "Modified POM Compounds by Material Family"
    : entry.label;
  const heroEyebrow = isPomCategory
    ? "POM Material Portfolio"
    : isPomSubcategory
      ? "Modified POM Family"
      : "Engineering Plastic Family";
  const primaryActionLabel = "Discuss Your Application";
  const heroPrimaryActionLabel = isPomCategory
    ? "Choose by Part Requirements"
    : primaryActionLabel;
  const contactHref = createContactHref({
    intent: isPomCategory ? "grade-evaluation" : undefined,
    material: isPomCategory ? "Modified POM Compounds" : entry.label,
    source: "Product category",
  });
  const pageDescription =
    isPomCategory
      ? "PLATFORM modified POM compounds cover gears, bushings and other precision molded parts with different wear, friction, impact, UV stability, reinforcement and electrical requirements. This directory provides material-family comparisons, listed grades and available technical documents."
      : getCategoryDescription(entry.category);
  const inquirySupportCopy = ["POM", "PA6 Compound", "PA66 Compound"].includes(
    entry.category,
  )
    ? "Share the part function, operating conditions, and molding constraints to compare relevant grades and confirm available data, documents, and samples."
    : "Share the application, operating conditions, and processing constraints to compare relevant grades and confirm available data, documents, and samples.";
  const itemListElement =
    categoryProducts.length > 0
      ? categoryProducts.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/products/${product.slug}`,
          name: product.title,
        }))
      : engineeringGrades.map((document, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/products/${createEngineeringTdsSlug(document)}`,
          name: `${document.grade} ${document.family} ${document.category}`,
        }));
  const heroClassName = [
    "product-index-hero",
    "product-category-hero",
    "products-motion-hero",
    `product-category-hero-${entry.slug}`,
  ].join(" ");
  const jsonLd = [
    createBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: entry.label, path: entry.path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: getCategoryTitle(entry.category),
      description: getCategoryDescription(entry.category),
      url: `${siteUrl}${entry.path}`,
      numberOfItems: itemListElement.length,
      itemListElement,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: categoryFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];
  const sectionTabs = [
    ...(isPomCategory || hasEngineeringGrades
      ? [
          {
            href: "#material-families",
            label: isPomCategory ? "Choose by Need" : "Directions",
          },
        ]
      : []),
    ...(!isPomCategory ? [{ href: "#pom-grades", label: "Grades" }] : []),
    ...(isPomCategory ? [{ href: "#pom-grades", label: "Grades" }] : []),
    { href: "#category-applications", label: "Applications" },
    { href: "#category-faq", label: "FAQ" },
  ];

  return (
    <main className="min-h-screen text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLd),
        }}
      />

      <ProductPageMotion>
      <section className="product-category-shell mesh-surface">
        <div className={heroClassName}>
          <Breadcrumbs
            items={[
              { href: "/products", label: "Products" },
              ...(isPomSubcategory
                ? [
                    {
                      href: "/products/categories/pom",
                      label: "POM Materials",
                    },
                  ]
                : []),
              { label: heroTitle },
            ]}
            variant="hero"
          />

          <div className="product-hero-card">
            <p className="product-hero-eyebrow">{heroEyebrow}</p>

            <h1 className="text-4xl font-black tracking-tight">{heroTitle}</h1>

            <p className="mt-4 max-w-3xl text-lg leading-8">
              {pageDescription}
            </p>

            {!isPomCategory && !isGlassFiberPomCategory ? (
              <div className="products-motion-data product-hero-data">
                <div className="product-hero-summary">
                  <p className="section-kicker mb-2">Portfolio Overview</p>
                  <p>{getCategoryOverview(entry.category)}</p>
                </div>
                <p className="product-hero-documents">
                  <strong>Technical &amp; compliance documents</strong>
                  <span>
                    {availableDocuments.map((document) => (
                      <b key={document}>{document}</b>
                    ))}
                  </span>
                </p>
              </div>
            ) : null}

            <div className="product-hero-cta">
              <Button asChild size="productHero" variant="productHeroPrimary">
                <PartLink href={isPomCategory ? "#material-families" : contactHref}>
                  {heroPrimaryActionLabel}
                </PartLink>
              </Button>
              <Button asChild size="productHero" variant="productHeroSecondary">
                {isPomCategory ? (
                  <TechnicalDataQueryLink
                    cleanHref="/technical-data-sheets"
                    queryHref="/technical-data-sheets?family=POM"
                  >
                    Find Grade Data & TDS
                  </TechnicalDataQueryLink>
                ) : (
                  <Link href="/technical-data-sheets">Find Grade Data & TDS</Link>
                )}
              </Button>
            </div>
          </div>
        </div>

        <SecondarySectionNav
          actions={[
            { href: contactHref, label: primaryActionLabel },
            {
              href: "/technical-data-sheets",
              label: "Find Grade Data & TDS",
              queryHref: isPomCategory
                ? "/technical-data-sheets?family=POM"
                : undefined,
            },
          ]}
          ariaLabel="Product section navigation"
          subtitle={getCategoryNavSubtitle(entry.category)}
          tabs={sectionTabs}
          title={pageTitle}
          variant="product"
        />

        {entry.slug === "glass-fiber-reinforced-pom-compound" ? (
          <PomGlassFiberComparison />
        ) : (
          <ProductGrid
            products={products}
            selectedCategory={entry.category}
            showFamilies={entry.category === "POM"}
          />
        )}

        {entry.category === "Carbon Fiber Reinforced POM Compound" ? (
          <CarbonFiberPomComparison />
        ) : null}

        {isGlassFiberPomCategory ? (
          <GlassFiberPomDecisionPaths applications={relevantApplications} />
        ) : isPomCategory ? (
          <section
            id="category-applications"
            className="product-application-directory product-application-directory-rich products-motion-secondary mt-12"
          >
            <div className="product-application-directory-head">
              <div className="product-application-directory-heading">
                <p className="section-kicker mb-3">Applications</p>
                <h2>Typical part families</h2>
              </div>
              <div className="product-application-directory-intro">
                <p>
                  Explore the application areas represented in the current
                  material range.
                </p>
                <Button
                  asChild
                  variant="link"
                  className="product-application-all-action h-auto justify-start p-0 text-left font-bold"
                >
                  <Link href="/applications">View all applications &rarr;</Link>
                </Button>
              </div>
            </div>

            <div className="product-application-list">
              {relevantApplications.map((application, index) => (
                <Link
                  key={application.slug}
                  href={`/applications/${application.slug}`}
                  className="product-application-list-item"
                >
                  <span className="product-application-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="product-application-list-copy">
                    <strong>{application.title}</strong>
                    <span>{application.description}</span>
                  </span>
                  <span
                    className="product-application-entry-arrow"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </Link>
              ))}
            </div>

            <nav
              className="product-application-support-links"
              aria-label="Related material paths"
            >
              {categorySelectionLinks.map((link) => (
                <Button
                  key={link.href}
                  asChild
                  variant="link"
                  className="h-auto justify-start p-0 text-left font-bold whitespace-normal"
                >
                  <Link href={link.href}>{link.label} &rarr;</Link>
                </Button>
              ))}
            </nav>
          </section>
        ) : (
          <section
            id="category-applications"
            className={`product-application-directory products-motion-secondary mt-12 ${entry.slug === "base-pom-resin" ? relatedPathStyles.section : ""}`}
          >
            <div className="product-application-directory-head">
              <p className="section-kicker mb-3">Applications</p>
              <h2>Typical part families</h2>
              <p>
                Explore the application areas represented in the current
                material range.
              </p>
              <div className="mt-5 flex flex-col items-start gap-3">
                {categorySelectionLinks.map((link) => (
                  <Button
                    key={link.href}
                    asChild
                    variant="link"
                    className="h-auto justify-start p-0 text-left font-bold whitespace-normal"
                  >
                    <Link href={link.href}>{link.label} &rarr;</Link>
                  </Button>
                ))}
                <Button
                  asChild
                  variant="link"
                  className="h-auto justify-start p-0 text-left font-bold"
                >
                  <Link href="/applications">View all applications &rarr;</Link>
                </Button>
              </div>
            </div>

            <div className="product-application-list">
              {relevantApplications.map((application, index) => (
                <Link
                  key={application.slug}
                  href={`/applications/${application.slug}`}
                  className="product-application-list-item"
                >
                  <span className="product-application-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{application.title}</strong>
                </Link>
              ))}
              {relatedComponentSolutions.map((solution, index) => (
                <Link
                  key={solution.slug}
                  href={`/components/${solution.slug}`}
                  className="product-application-list-item"
                >
                  <span className="product-application-number">
                    {String(relevantApplications.length + index + 1).padStart(
                      2,
                      "0",
                    )}
                  </span>
                  <strong>{solution.title}</strong>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="products-motion-secondary mt-12">
          <div id="category-faq" className="evaluation-note">
            <p className="section-kicker mb-3">FAQ</p>
            <h2 className="mb-4 text-xl font-black text-slate-950">
              Buyer Questions
            </h2>
            <div className="space-y-5">
              {categoryFaqs.map((item) => (
                <section key={item.question}>
                  <h3 className="text-sm font-black text-slate-950">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {item.answer}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </section>

        <ActionPanel
          variant="recommendation"
          title="Compare Grades, Data & Samples"
          className="selection-support-band products-motion-support mt-12"
          eyebrow="Project Inquiry"
          eyebrowClassName="section-kicker mb-3"
          aside={
            <div className="support-line-steps">
              {["Part & Duty", "Mold & Process", "Data & Samples"].map(
                (item, index) => (
                  <p key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item}
                  </p>
                )
              )}
            </div>
          }
          action={
            <Button
              asChild
              variant="inverse"
              className="h-auto px-7 py-3 text-sm"
            >
              <PartLink href={contactHref}>Discuss Your Application</PartLink>
            </Button>
          }
        >
          <p>{inquirySupportCopy}</p>
        </ActionPanel>
      </section>
      </ProductPageMotion>
    </main>
  );
}
