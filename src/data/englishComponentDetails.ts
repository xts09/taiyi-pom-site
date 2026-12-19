import {
  getComponentSolutionDetailBySlug,
  type ComponentSolutionDetail,
} from "./componentSolutionDetails.ts";

// The localized routes translate the original detail records. Keep these
// English trial prompts and grade links out of the translation lookup keys.
export function getEnglishComponentDetail(slug: string): ComponentSolutionDetail | undefined {
  const detail = getComponentSolutionDetailBySlug(slug);
  if (!detail) return undefined;

  const conductive = slug === "ic-handling-trays";
  const gear = slug === "precision-plastic-gears";
  if (!conductive && !gear && slug !== "textile-guide-components") return detail;

  const grade = conductive
    ? {
        label: "ECN1003B conductive POM",
        href: "/products/ecn1003b-conductive-pom",
        description: "Check the resistance test method and limits before requesting a tray trial.",
      }
    : {
        label: "ENM1040 wear-resistant POM",
        href: "/products/enm1040-high-wear-resistant-pom",
        description: gear
          ? "Compare tooth wear with the same mating gear and lubricant."
          : "Review grade data before testing wear and filament damage with your production yarn.",
      };
  const related = detail.related.map(item =>
    item.href === "/resources/processing-guide" ? grade : item,
  );

  if (gear) {
    return {
      ...detail,
      related,
      seo: {
        ...detail.seo,
        description: "Compare POM grades for precision plastic gears. Check tooth wear, backlash and deformation under load, and review an ETM 100P armrest gear trial.",
      },
    };
  }

  return {
    ...detail,
    related,
    seo: {
      ...detail.seo,
      title: conductive
        ? "IC Tray Materials for ESD Control | Taiyi Polymer"
        : "Yarn Guide Materials for Textile Machinery | Taiyi Polymer",
      description: conductive
        ? "Compare conductive and static-dissipative materials for IC handling trays. Check ESD limits, pocket fit and flatness after thermal cycling."
        : "Compare POM yarn guides and ceramic inserts for textile machinery. Check groove wear, yarn tension and filament damage at production speed.",
    },
    copy: {
      ...detail.copy,
      materialSummary: conductive
        ? "Start with the specified resistance range and test method. If conductive POM fits the thermal cycle, screen ECN1003B on molded trays. Check resistance at several pockets, then recheck flatness and device fit after heating and cooling."
        : "If the yarn starts to fray, check the guide for flash or a sharp edge first. For a worn groove, compare ENM1040 with the current guide at the same wrap angle, speed and tension. Record groove depth and broken filaments after equal running times.",
    },
    finalCta: {
      ...detail.finalCta,
      title: conductive ? "Request an IC tray material review" : "Request a yarn guide trial",
      body: conductive
        ? "Share the package drawing, resistance limits and test method, peak temperature and dwell time. Include the allowable tray bow so we can shortlist materials and discuss sample quantities."
        : "Send the yarn type, line speed, tension and a photo of the worn guide. Include your current material and hours to failure so we can suggest a comparison grade and discuss samples.",
    },
  };
}
