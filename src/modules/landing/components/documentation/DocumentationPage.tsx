import { Link } from "react-router-dom";
import { Alert, Button } from "../../../../shared/components/ui";
import { Footer, Header } from "../../../../shared/components/layout";
import {
  badgeSoftClasses,
  cursorPointer,
  focusVisibleRingClasses,
  linkClasses,
  surface,
  text,
  toneClasses,
} from "../../../../shared/styles/theme";
import {
  backToHome,
  documentationBadge,
  documentationCtaButton,
  documentationCtaDescription,
  documentationCtaTitle,
  documentationDescription,
  documentationEmpty,
  documentationLoading,
  documentationLoginPrompt,
  documentationTitle,
  onThisPage,
} from "./constants/documentation.const";
import { login, signup } from "../../constants/landingPage.const";
import { DocumentationSection } from "./DocumentationSection";
import { useActiveSection } from "./hooks/useActiveSection";
import { useDocumentation } from "./hooks/useDocumentation";
import { useScrollOnArrival } from "./hooks/useScrollOnArrival";

/**
 * The page behind "Read the Documentation": a guide to the app in plain language, laid out as a
 * sticky table of contents beside one card per topic. The topics come only from
 * `GET /api/documentation/`: while they load, if the request fails, or if none are published, a
 * message stands in their place. The page chrome (title, description, call to action) is static.
 */
export function DocumentationPage() {
  const documentation = useDocumentation();
  const sections = documentation.status === "success" ? documentation.sections : [];
  const activeId = useActiveSection(sections.map((section) => section.id));
  // Arriving from the landing page starts at the top; arriving on `/docs#roles` jumps to that topic.
  // That has to wait for the topics, since the anchor doesn't exist until they've loaded.
  useScrollOnArrival(documentation.status !== "loading");

  return (
    <div className={`min-h-screen ${surface.page}`}>
      <Header>
        <Link to="/">
          <Button
            variant="ghost"
            size="sm"
            className={`sm:h-11 sm:px-5 sm:text-sm ${cursorPointer}`}
          >
            {backToHome}
          </Button>
        </Link>
        <Link to="/login" className="hidden sm:block">
          <Button
            variant="ghost"
            size="sm"
            className={`sm:h-11 sm:px-5 sm:text-sm ${cursorPointer}`}
          >
            {login}
          </Button>
        </Link>
        <Link to="/signup">
          <Button
            variant="primary"
            size="sm"
            className={`sm:h-11 sm:px-5 sm:text-sm ${cursorPointer}`}
          >
            {signup}
          </Button>
        </Link>
      </Header>

      <main>
        <section className="mx-auto flex max-w-6xl flex-col items-center px-4 py-12 text-center sm:px-6 sm:py-16">
          <span className={badgeSoftClasses}>{documentationBadge}</span>
          <h1
            className={`mt-6 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl ${text.heading}`}
          >
            {documentationTitle}
          </h1>
          <p className={`mt-5 max-w-xl text-base sm:text-lg ${text.body}`}>
            {documentationDescription}
          </p>
        </section>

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
              <nav aria-label={onThisPage} className="lg:sticky lg:top-28 lg:self-start">
                <p
                  className={`mb-3 text-xs font-semibold uppercase tracking-wide ${text.muted}`}
                >
                  {onThisPage}
                </p>
                <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                  {sections.map((section) => {
                    const isActive = section.id === activeId;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          aria-current={isActive ? "location" : undefined}
                          className={`block rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${focusVisibleRingClasses} ${
                            isActive
                              ? `${toneClasses.violet.bg} ${toneClasses.violet.text}`
                              : `${text.body} ${surface.hoverSubtle}`
                          }`}
                        >
                          {section.title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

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
      </main>
      <Footer />
    </div>
  );
}
