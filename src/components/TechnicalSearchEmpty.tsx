import Link from "next/link";
import { createContactHref } from "@/lib/contactContext";

type EmptySearchCopy = {
  suggestionLabel: string;
  noResultsTitle: string;
  noResultsBody: string;
  referenceHint: string;
  reviewReference: string;
  selectionHelp: string;
  reset: string;
};

const english: EmptySearchCopy = {
  suggestionLabel: "Did you mean one of these grades?",
  noResultsTitle: "No matching resources found",
  noResultsBody: "Try a broader search or clear the filters.",
  referenceHint: "Looking for a specific grade? You can edit the reference in the inquiry form before sending.",
  reviewReference: "Ask us to check this grade",
  selectionHelp: "Get help selecting a material",
  reset: "Reset search",
};

export function TechnicalSearchEmpty({
  query,
  suggestions,
  copy = english,
  resetHref = "/technical-data-sheets",
  contactPath = "/contact",
  source = "Technical data search",
}: {
  query: string;
  suggestions: { grade: string; href: string }[];
  copy?: EmptySearchCopy;
  resetHref?: string;
  contactPath?: string;
  source?: string;
}) {
  // Never present a truncated search term as a grade identifier.
  const reference = query.trim().length <= 160 ? query.trim() : "";
  const reviewHref = createContactHref(
    { source, intent: "grade-evaluation", reference },
    contactPath,
  );

  return (
    <div className="resource-search-empty">
      <h2>{copy.noResultsTitle}</h2>
      {suggestions.length > 0 && (
        <div>
          <p>{copy.suggestionLabel}</p>
          <div className="flex flex-wrap gap-x-6">
            {suggestions.map(({ grade, href }) => (
              <Link key={grade} href={href}>{grade}</Link>
            ))}
          </div>
        </div>
      )}
      <p>{copy.noResultsBody}{reference && ` ${copy.referenceHint}`}</p>
      <div className="flex flex-wrap gap-x-6">
        <Link href={reviewHref} prefetch={false}>
          {reference ? copy.reviewReference : copy.selectionHelp}
        </Link>
        <Link href={resetHref} scroll={false}>{copy.reset}</Link>
      </div>
    </div>
  );
}
