"use client";

import { GradeComparison } from "@/components/GradeComparison";
import Link from "next/link";
import { getEngineeringDirectionHref } from "@/data/engineeringDirectionNavigation";
import { useEffect } from "react";
import {
  createEngineeringTdsSlug,
  getEngineeringTdsByProductCategory,
  type EngineeringTdsDocument,
} from "@/data/engineeringTds";
import type { Product } from "@/data/products";
import { PomFamilyMap } from "@/components/PomFamilyMap";
import { GradeDirectory, GradeDirectoryRow, type GradeDirectorySpec } from "@/components/GradeDirectory";
import { ValueWithUnit } from "@/components/UnitText";
import {
  getProductListDescriptor,
  getProductListTitle,
} from "@/lib/productDisplay";
import {
  createCategorySlug,
  getCategoryPath,
  getProductCategoryOrderIndex,
  getProductsByCategory,
  pomProductCategoryData,
  productCategoryGroups,
  productCategoryOrder,
} from "@/lib/productCategories";
import { pomFamilyMasterVisuals } from "@/data/pomFamilyVisuals";

type ProductGridProps = {
  products: Product[];
  selectedCategory?: string;
  showFamilies?: boolean;
  hideGrades?: boolean;
};

const engineeringDirectionSummary: Record<string, string> = {
  "Carbon Fiber Reinforced": "High stiffness and dimensional stability.",
  "Flame Retardant": "Electrical parts requiring flame rating review.",
  "GF Mineral Reinforced": "Stiffness, heat resistance and lower warpage.",
  "Glass Bead Filled": "Dimensional stability with lower anisotropy.",
  "Glass Fiber Reinforced": "Higher stiffness, strength and heat resistance.",
  "Impact Modified": "Improved toughness for impact-sensitive molded parts.",
  "Mineral Filled": "Dimensional control and reduced warpage.",
  "Mold Release": "Smoother demolding for complex molded parts.",
  "V0 Flame Retardant": "V-0 review for electrical and structural parts.",
  "Wear Low Friction": "Sliding parts needing wear and friction review.",
};

const pomFamilyGroupCopy = [
  {
    id: "movement-durability",
    title: "Movement & Durability",
    description: "Friction, impact, and environmental exposure",
  },
  {
    id: "stiffness-dimensions",
    title: "Stiffness & Dimensional Control",
    description: "Reinforcement, shrinkage, and molding stability",
  },
  {
    id: "function-processing",
    title: "Function & Processing Baseline",
    description: "Electrical behavior, base resin, and flow window",
  },
] as const;

const conductiveAntistaticPomCategorySlug =
  "conductive-antistatic-pom-compound";

const getPomFamilyCardTitle = (category: string, label: string) =>
  createCategorySlug(category) === conductiveAntistaticPomCategorySlug
    ? "Conductive / Antistatic POM Grades"
    : label;

export function ProductGrid({
  products,
  selectedCategory = "POM",
  showFamilies = true,
  hideGrades = false,
}: ProductGridProps) {
  useEffect(() => {
    if (selectedCategory !== "POM") {
      return;
    }

    const categoryParam = new URLSearchParams(window.location.search).get(
      "type",
    );
    const matchingCategory = productCategoryOrder.find(
      (category) => createCategorySlug(category) === categoryParam,
    );

    if (matchingCategory && matchingCategory !== "POM") {
      window.location.replace(getCategoryPath(matchingCategory));
    }
  }, [selectedCategory]);

  const effectiveCategory = selectedCategory;
  const selectedCategoryGroup = productCategoryGroups[effectiveCategory];
  const isPomSubcategory = productCategoryOrder.includes(selectedCategory);
  const showPomSubcategories =
    showFamilies && (selectedCategory === "POM" || isPomSubcategory);

  const sourceProducts =
    effectiveCategory === "POM"
      ? getProductsByCategory(products, "POM")
      : getProductsByCategory(products, effectiveCategory);

  const sortedProducts = [...sourceProducts].sort((first, second) => {
    const firstIndex = getProductCategoryOrderIndex(first.category);
    const secondIndex = getProductCategoryOrderIndex(second.category);
    const firstRank =
      firstIndex === -1 ? productCategoryOrder.length : firstIndex;
    const secondRank =
      secondIndex === -1 ? productCategoryOrder.length : secondIndex;

    return firstRank - secondRank;
  });
  const filteredProducts = sortedProducts;
  const engineeringGrades =
    getEngineeringTdsByProductCategory(effectiveCategory);
  const isCategoryFiltered = effectiveCategory !== "POM";
  const isGroupedCategory = Boolean(selectedCategoryGroup);
  const isEngineeringCategory = engineeringGrades.length > 0;
  const visibleGradeCount = isEngineeringCategory
    ? engineeringGrades.length
    : filteredProducts.length;
  const isProjectBasedCategory =
    isCategoryFiltered &&
    filteredProducts.length === 0 &&
    !isEngineeringCategory;
  const gradeCountLabel = `${visibleGradeCount} Grade${
    visibleGradeCount === 1 ? "" : "s"
  }`;
  const directoryCountLabel = isProjectBasedCategory
    ? "Project-Based"
    : gradeCountLabel;

  const readProperty = (product: Product, label: string) =>
    product.properties.find((item) => item.label === label);

  const familyItems = pomProductCategoryData.map((item) => ({
    ...item,
    count: getProductsByCategory(products, item.category).length,
  }));
  const pomFamilyGroups = pomFamilyGroupCopy.map((group, index) => ({
    ...group,
    items: familyItems.slice(index * 3, index * 3 + 3).map((item) => ({
      id: item.category,
      href: getCategoryPath(item.category),
      title: getPomFamilyCardTitle(item.category, item.label),
      description: item.applications[0],
      countLabel: `${item.count} Grade${item.count === 1 ? "" : "s"}`,
      image: pomFamilyMasterVisuals[item.category],
      imageAlt: `${item.label} material family visual`,
      active: selectedCategory === item.category,
    })),
  }));
  const engineeringDirectionItems = engineeringGrades
    .map((document) => document.category)
    .filter((category, index, list) => list.indexOf(category) === index)
    .map((category, index) => {
      const matchingGrades = engineeringGrades.filter(
        (document) => document.category === category,
      );
      const exampleGrade = matchingGrades[0];

      return {
        category,
        count: matchingGrades.length,
        description:
          engineeringDirectionSummary[category] ??
          "A distinct balance of processing behavior and target performance.",
        family: exampleGrade?.family ?? engineeringGrades[0]?.family,
        number: String(index + 1).padStart(2, "0"),
      };
    });

  const getEngineeringSpecs = (document: EngineeringTdsDocument): GradeDirectorySpec[] => [
    ["Specific gravity", document.density],
    ["Tensile stress", document.tensile ? `${document.tensile} MPa` : "-"],
    ["HDT 1.8 MPa", document.hdt ? `${document.hdt} degC` : "-"],
    ["Flammability", document.flammability || "-"],
  ];

  return (
    <div className="product-grade-section">
      {showPomSubcategories ? (
        <PomFamilyMap
          title="Choose a POM Family by Part Need"
          description="PLATFORM POM families address different molded-part requirements. Compare listed grades and published data within each family."
          groups={pomFamilyGroups}
        />
      ) : null}

      {!showPomSubcategories && engineeringDirectionItems.length > 0 ? (
        <div
          id="material-families"
          className="product-filter-bar products-motion-filter"
        >
          <div className="product-filter-intro">
            <span className="product-filter-label">
              {engineeringDirectionItems[0]?.family} Options
            </span>
            <p>
              The portfolio spans reinforcement, toughness, flame retardancy,
              wear, dimensional control, and processing-focused formulations.
            </p>
          </div>

          <div className="product-filter-rail">
            {engineeringDirectionItems.map((item) => {
              const directionHref = getEngineeringDirectionHref(item.family, item.category);

              return (
                <Link
                  key={item.category}
                  href={directionHref}
                  className="product-filter-link"
                >
                  <span className="product-filter-number">{item.number}</span>
                  <span className="product-filter-name">{item.category}</span>
                  <span className="product-filter-use">{item.description}</span>
                  <span className="product-filter-count">
                    {item.count} Listed Grade{item.count === 1 ? "" : "s"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}

      {hideGrades ? null : (
        <>
          <div
            id="pom-grades"
            className="product-directory-head products-motion-head"
          >
            <div>
              <h2>
                {isProjectBasedCategory
                  ? "Project-Based Material Review"
                  : isEngineeringCategory
                    ? `${engineeringGrades[0]?.family} Grades`
                    : selectedCategory === "POM"
                      ? "All POM Grade Data"
                      : "Grade Directory"}
              </h2>
              <p>
                {isProjectBasedCategory
                  ? "Share the part requirement, working condition, target property, and document needs so relevant material families can be shortlisted."
                  : isEngineeringCategory
                    ? "Published grade data and material directions are presented together for a clear view of the available portfolio."
                    : selectedCategory === "POM"
                      ? "Compare all listed POM grades here, or open a material family above for a focused category view."
                      : "Each listed grade combines its application focus with published property data and available detail pages."}
              </p>
              {selectedCategory === "POM" ? (
                <p className="product-directory-guidance">
                  <Link href="/contact">
                    Share project inputs to shortlist a material family.
                  </Link>
                </p>
              ) : null}
            </div>

            <GradeComparison grades={isEngineeringCategory ? engineeringGrades : filteredProducts}
              additional={isEngineeringCategory ? undefined : products}>
              <span className="product-directory-count">
                {directoryCountLabel}
              </span>
            </GradeComparison>
          </div>

          {isEngineeringCategory ? (
            <GradeDirectory
              enabled={engineeringGrades.length > 10}
              labels={["Grade", "Key Data", "Details"]}
            >
              {engineeringGrades.map((document, index) => (
                <GradeDirectoryRow
                  key={`${document.family}-${document.grade}`}
                  action="Grade Details"
                  description={document.description}
                  eyebrow={`${document.family} ${document.category}`}
                  href={`/products/${createEngineeringTdsSlug(document)}`}
                  index={index}
                  specs={getEngineeringSpecs(document)}
                  title={document.grade}
                />
              ))}
            </GradeDirectory>
          ) : filteredProducts.length === 0 ? (
            <div className="product-empty products-motion-row">
              This project-based material family is evaluated through the
              application, mold stage, cavity count, shrinkage target, and
              performance requirements. Share these inputs to shortlist
              relevant options.
            </div>
          ) : (
            <GradeDirectory
              enabled={selectedCategory === "POM"}
              labels={["Grade", "Key Data", "Details"]}
            >
              {filteredProducts.map((product, index) => {
                const tensile = readProperty(product, "Tensile Strength");
                const hdt = readProperty(
                  product,
                  "Heat Deflection Temperature",
                );
                const specs: GradeDirectorySpec[] = [
                  ["MFI", product.mfi],
                  [
                    "Tensile",
                    tensile ? (
                      <ValueWithUnit value={tensile.value} unit="MPa" />
                    ) : (
                      product.color
                    ),
                  ],
                  [
                    "HDT",
                    hdt ? (
                      <ValueWithUnit value={hdt.value} unit="degC" />
                    ) : (
                      "Project-Based"
                    ),
                  ],
                  ["Color", product.color],
                ];
                const eyebrow =
                  isCategoryFiltered && !isGroupedCategory
                    ? getProductListDescriptor(product)
                    : product.category;

                return (
                  <GradeDirectoryRow
                    key={product.slug}
                    action="Grade Details"
                    description={product.description}
                    eyebrow={eyebrow}
                    href={`/products/${product.slug}`}
                    index={index}
                    specs={specs}
                    title={getProductListTitle(product)}
                  />
                );
              })}
            </GradeDirectory>
          )}
        </>
      )}
    </div>
  );
}
