import Image from "next/image";
import { ResourceArticleFeature } from "@/components/ResourceArticleFeature";
import type { ReactNode } from "react";
import styles from "@/components/ResourceArticle.module.css";
import type {
  ResourceArticleFeature as ResourceArticleFeatureData,
  ResourceArticleSection,
  ResourcePage,
} from "@/data/resources";
import { toResourceSectionId } from "@/lib/resource-page";

type ResourceArticleContentProps = {
  title: string;
  intro: string;
  sections: ResourceArticleSection[];
  cover?: ResourcePage["cover"];
  breadcrumbs?: ReactNode;
  features?: ResourceArticleFeatureData[];
  children?: ReactNode;
  articleKicker?: string;
  featureAriaLabels?: {
    mediaLabels: string;
    comparison: string;
  };
  mobileNavigation?: ReactNode;
};

export function ResourceArticleContent({
  title,
  intro,
  sections,
  cover,
  breadcrumbs,
  features = [],
  children,
  articleKicker = "Technical guide",
  featureAriaLabels,
  mobileNavigation,
}: ResourceArticleContentProps) {
  const introFeatures = features.filter(
    (feature) => feature.position === "after-intro",
  );

  const sectionFeatures = (sectionTitle: string) =>
    features.filter(
      (feature) =>
        feature.position === "after-section" &&
        feature.sectionTitle === sectionTitle,
    );

  return (
    <>
      <header className="stagger-list pb-1">
        {breadcrumbs}
        <p className="resource-article-kicker">{articleKicker}</p>
        <h1 className="resource-article-title mt-4 w-full">
          {title}
        </h1>
        <p className="resource-article-intro mt-6 text-pretty">
          {intro}
        </p>
      </header>

      {mobileNavigation}

      {cover ? (
        <figure className={styles.cover}>
          <Image
            src={cover.src}
            alt={cover.alt}
            width={960}
            height={480}
            sizes="(max-width: 1024px) calc(100vw - 2.5rem), 60rem"
          />
          <figcaption>{cover.caption}</figcaption>
        </figure>
      ) : null}

      {introFeatures.map((feature) => (
        <ResourceArticleFeature
          feature={feature}
          ariaLabels={featureAriaLabels}
          key={`${feature.type}-${feature.position}`}
        />
      ))}

      <article className={`${styles.article} stagger-list`}>
        {sections.map((section) => (
          <section
            id={toResourceSectionId(section.title)}
            key={section.title}
            className={styles.section}
          >
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.points ? (
              <ul>
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
            {section.subsections?.map((subsection) => (
              <div key={subsection.title} className={styles.subsection}>
                <h3>{subsection.title}</h3>
                {subsection.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
            {sectionFeatures(section.title).map((feature) => (
              <ResourceArticleFeature
                feature={feature}
                ariaLabels={featureAriaLabels}
                key={`${feature.type}-${feature.position}-${section.title}`}
              />
            ))}
          </section>
        ))}
        {children}
      </article>
    </>
  );
}
