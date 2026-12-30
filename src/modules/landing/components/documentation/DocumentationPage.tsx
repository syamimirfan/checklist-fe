import { Link } from "react-router-dom";
import { Alert, Button } from "../../../../shared/components/ui";
import {
  cursorPointer,
  linkClasses,
  surface,
  text,
} from "../../../../shared/styles/theme";
import {
  documentationBadge,
  documentationCtaButton,
  documentationCtaDescription,
  documentationCtaTitle,
  documentationDescription,
  documentationEmpty,
  documentationLoading,
  documentationLoginPrompt,
  documentationTitle,
} from "./constants/documentation.const";
import { login } from "../../constants/landingPage.const";
import { useScrollOnArrival } from "../../shared/hooks/useScrollOnArrival";
import { PublicPageLayout } from "../../shared/PublicPageLayout";
import { TableOfContents } from "../../shared/TableOfContents";
import { DocumentationSection } from "./DocumentationSection";
import { useDocumentation } from "./hooks/useDocumentation";

/**
 * The page behind "Read the Documentation": a guide to the app in plain language, laid out as a
 * sticky table of contents beside one card per topic. The topics come only from
 * `GET /api/documentation/`: while they load, if the request fails, or if none are published, a
 * message stands in their place. The page chrome (title, description, call to action) is static.
 */
export function DocumentationPage() {
  const documentation = useDocumentation();
  const sections = documentation.status === "success" ? documentation.sections : [];
  // Arriving from the landing page starts at the top; arriving on `/docs#roles` jumps to that topic.
  // That has to wait for the topics, since the anchor doesn't exist until they've loaded.
  useScrollOnArrival(documentation.status !== "loading");

  return (
    <PublicPageLayout
      badge={documentationBadge}
      title={documentationTitle}
      description={documentationDescription}
    >
      <div className={`${surface.pageMuted} py-10 sm:py-14`}>
        {sections.length === 0 ? (
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {documentation.status === "error" ? (
              <Alert variant="error">{documentation.message}</Alert>
            ) : (
              <p role="status" className={`text-center text-sm ${text.muted}`}>
                {documentation.status === "loading"
                  ? documentationLoading
                  : documentationEmpty}
              </p>
            )}
          </div>
        ) : (
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[14rem_1fr] lg:gap-12">
            <TableOfContents sections={sections} />

            <div className="flex min-w-0 flex-col gap-6">
              {sections.map((section) => (
                <DocumentationSection key={section.id} section={section} />
              ))}
            </div>
          </div>
        )}
      </div>

      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-20">
        <h2 className={`text-2xl font-bold sm:text-3xl ${text.heading}`}>
          {documentationCtaTitle}
        </h2>
        <p className={`mt-3 ${text.body}`}>{documentationCtaDescription}</p>
        <Link to="/signup" className="mt-6 inline-block w-full sm:w-auto">
          <Button size="lg" className={`w-full sm:w-auto ${cursorPointer}`}>
            {documentationCtaButton}
          </Button>
        </Link>
        <p className={`mt-4 text-sm ${text.muted}`}>
          {documentationLoginPrompt}{" "}
          <Link to="/login" className={linkClasses}>
            {login}
          </Link>
        </p>
      </section>
    </PublicPageLayout>
  );
}
