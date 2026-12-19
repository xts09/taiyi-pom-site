import type { ResourceArticleSection, ResourcePage } from "./resources.ts";

const xt100Path = "/products/xt-100-base-pom-resin";
const example: ResourceArticleSection = {
  title: "Screening an Alternative to M90-44 or K300",
  navLabel: "M90-44 and K300",
  paragraphs: [
    "Can you trial PLATFORM XT-100 in a mold that runs DURACON® M90-44? Both grades list a melt flow rate of 9 g/10 min, but Polyplastics reports M90-44 at 190 °C and 2.16 kg. Taiyi Polymer reports XT-100 at 195 °C and 2.16 kg. Request results at the same temperature and load before comparing flow.",
    "For a molded gear, keep an accepted gear from each cavity as a reference. Mold trial parts in the same tool, record any process changes and measure the bore after equal conditioning times. Check backlash with the same mating gear at operating temperature. A gear can pass the bore check and still run too tight.",
  ],
  points: [
    "If your drawing says K300, confirm the manufacturer and full grade code on the bag. For KOCETAL® K300, check whether the sheet reports mass flow (g/10 min) or volume flow (cm³/10 min). Compare like units.",
    "If you use KEPITAL® F20-03, send the current data sheet, color code and part drawing for a separate material review. A similar flow value alone cannot establish a match.",
    "For an XT-100 sample request, include the incumbent grade, critical tolerances, number of cavities and planned trial quantity. Agree on the acceptance limits before molding.",
  ],
};

// Apply only on the English article route. Localized articles use the base records.
export function withPomTrialExample(page: ResourcePage): ResourcePage {
  if (page.slug !== "alternative-pom-grade-validation" || !page.articleSections) return page;
  const sections = page.articleSections;
  const index = sections.findIndex(section => section.title === "Compare Documents on the Same Basis");
  if (index < 0 || sections.some(section => section.title === example.title)) return page;
  return {
    ...page,
    articleSections: [...sections.slice(0, index + 1), example, ...sections.slice(index + 1)],
    relatedLinks: page.relatedLinks.some(link => link.href === xt100Path)
      ? page.relatedLinks
      : [{ label: "Evaluate XT-100 for K300 or M90-44 Applications", href: xt100Path }, ...page.relatedLinks],
  };
}
