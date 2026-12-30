import { Link } from "react-router-dom";
import { Button, ClearableInput } from "../../../../shared/components/ui";
import {
  cursorPointer,
  linkClasses,
  roomyFieldClasses,
  surface,
  text,
} from "../../../../shared/styles/theme";
import { supportEmail } from "../../shared/constants/publicPage.const";
import { useScrollOnArrival } from "../../shared/hooks/useScrollOnArrival";
import { PublicPageLayout } from "../../shared/PublicPageLayout";
import { TableOfContents } from "../../shared/TableOfContents";
import {
  helpBadge,
  helpContactText,
  helpDescription,
  helpMoreButton,
  helpMoreText,
  helpMoreTitle,
  helpNoResultsText,
  helpNoResultsTitle,
  helpResultCount,
  helpSearchClearLabel,
  helpSearchLabel,
  helpSearchPlaceholder,
  helpTitle,
  helpTopics,
} from "./constants/help.const";
import { HelpTopicCard } from "./HelpTopicCard";
import { useHelpSearch } from "./hooks/useHelpSearch";

/** `/help`: common questions with a search box. The step-by-step guide is the documentation page. */
export function HelpPage() {
  const { query, setQuery, isSearching, topics } = useHelpSearch(helpTopics);
  useScrollOnArrival();

  const resultCount = topics.reduce(
    (total, topic) => total + topic.questions.length,
    0,
  );

  return (
    <PublicPageLayout
      badge={helpBadge}
      title={helpTitle}
      description={helpDescription}
      heroExtra={
        <div role="search" className="mt-8 w-full max-w-xl">
          <ClearableInput
            aria-label={helpSearchLabel}
            placeholder={helpSearchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            clearLabel={helpSearchClearLabel}
            wrapperClassName=""
            className={roomyFieldClasses}
          />
          {/* Always in the page, so screen readers announce it when the text changes. */}
          <p role="status" className={`mt-2 min-h-5 text-sm ${text.muted}`}>
            {isSearching && resultCount > 0 && helpResultCount(resultCount)}
          </p>
        </div>
      }
    >
      <div className={`${surface.pageMuted} py-10 sm:py-14`}>
        {topics.length === 0 ? (
          <div role="status" className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <p className={`text-lg font-semibold break-words ${text.heading}`}>
              {helpNoResultsTitle(query.trim())}
            </p>
            <p className={`mt-2 ${text.body}`}>{helpNoResultsText}</p>
          </div>
        ) : (
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[14rem_1fr] lg:gap-12">
            <TableOfContents sections={topics} />

            <div className="flex min-w-0 flex-col gap-6">
              {topics.map((topic) => (
                <HelpTopicCard
                  key={topic.id}
                  topic={topic}
                  isExpanded={isSearching}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-20">
        <h2 className={`text-2xl font-bold sm:text-3xl ${text.heading}`}>
          {helpMoreTitle}
        </h2>
        <p className={`mt-3 ${text.body}`}>{helpMoreText}</p>
        <Link to="/docs" className="mt-6 inline-block w-full sm:w-auto">
          <Button size="lg" className={`w-full sm:w-auto ${cursorPointer}`}>
            {helpMoreButton}
          </Button>
        </Link>
        {supportEmail && (
          <p className={`mt-4 text-sm ${text.muted}`}>
            {helpContactText}{" "}
            <a href={`mailto:${supportEmail}`} className={linkClasses}>
              {supportEmail}
            </a>
          </p>
        )}
      </section>
    </PublicPageLayout>
  );
}
