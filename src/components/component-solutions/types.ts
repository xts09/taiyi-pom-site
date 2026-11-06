import type { ComponentApplicationReference } from "@/data/applicationComponentRelations";
import type { ComponentSolutionDetail } from "@/data/componentSolutionDetails";
import type { ComponentSolution } from "@/data/componentSolutions";
import type { LocalizedUrlSegment } from "@/i18n/config";

export type DetailedComponentSolutionProps = {
  detail: ComponentSolutionDetail;
  solution: ComponentSolution;
  localeSegment?: LocalizedUrlSegment;
  ui?: ComponentDetailUi;
  applicationReferences: readonly ComponentApplicationReference[];
  materialOwnerLabels?: Readonly<Record<string, string>>;
};

export type ComponentDetailUi = {
  breadcrumbs: {
    applications: string;
    components: string;
  };
  primaryAction: string;
  familyAction: string;
  problemEyebrow: string;
  observedProblemLabel: string;
  checkFirstLabel: string;
  materialResponseLabel: string;
  materialsEyebrow: string;
  materialsTitle: string;
  cautionLabel: string;
  validationBoundaryLabel: string;
  pomBoundaryLabel: string;
  materialGuideAction: string;
  inquiryEyebrow: string;
  inquiryTitle: string;
  inquiryDescription: string;
  processEyebrow: string;
  processTitle: string;
  expectedOutputLabel: string;
  gradeDataAction: string;
  technicalEyebrow: string;
  technicalTitle: string;
  technicalDescription: string;
  relatedEyebrow: string;
  relatedTitle: string;
  applicationContextTitle: string;
  applicationContextDescription: string;
  partExampleLabel: string;
  finalAction: string;
  contactSource: string;
};
