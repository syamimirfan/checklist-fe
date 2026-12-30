import { Link } from "react-router-dom";
import { Footer, Header } from "../../../shared/components/layout";
import { Button } from "../../../shared/components/ui";
import {
  badgeSoftClasses,
  cursorPointer,
  surface,
  text,
} from "../../../shared/styles/theme";
import { login, signup } from "../constants/landingPage.const";
import { backToHome } from "./constants/publicPage.const";
import type { PublicPageLayoutProps } from "./models/publicPage.model";

/** Frame of the public reading pages (documentation, terms, privacy, help): header, title block, footer. */
export function PublicPageLayout({
  badge,
  title,
  description,
  heroExtra,
  children,
}: PublicPageLayoutProps) {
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
          <span className={badgeSoftClasses}>{badge}</span>
          <h1
            className={`mt-6 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl ${text.heading}`}
          >
            {title}
          </h1>
          <p className={`mt-5 max-w-xl text-base sm:text-lg ${text.body}`}>
            {description}
          </p>
          {heroExtra}
        </section>

        {children}
      </main>
      <Footer />
    </div>
  );
}
