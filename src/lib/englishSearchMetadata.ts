// Keep search snippets separate from navigation labels and translated hero copy.
const snippets = new Map([
  [
    "/resources/data-validation",
    {
      title: "Engineering Plastics Data Sheets & Wear Tests | Taiyi Polymer",
      description:
        "Find technical data sheets (TDS) by grade and review POM wear tests with specimen photos, test conditions and measured results.",
    },
  ],
  [
    "/resources/alternative-pom-grade-validation",
    {
      title: "Alternative POM Grade Validation Checklist | Taiyi Polymer",
      description:
        "Compare a replacement POM grade with your current resin. Check molding conditions, part dimensions and functional performance before production approval.",
    },
  ],
  [
    "/products/categories/ppa-compound",
    {
      title: "PPA Compounds for High Heat – GF30 & GF50 | Taiyi Polymer",
      description:
        "Compare EAG630H (30% glass fiber), EAG650H (50% glass fiber) and low-friction PPA grades for high-temperature parts. Request a TDS or sample.",
    },
  ],
]);

export const getEnglishSearchMetadata = (path: string) => snippets.get(path);
