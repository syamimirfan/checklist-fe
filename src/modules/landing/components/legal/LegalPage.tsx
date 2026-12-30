import { Link } from "react-router-dom";
import { Card } from "../../../../shared/components/ui";
import { linkClasses, surface, text } from "../../../../shared/styles/theme";
import {
  contactText,
  supportEmail,
} from "../../shared/constants/publicPage.const";
import { useScrollOnArrival } from "../../shared/hooks/useScrollOnArrival";
import { PublicPageLayout } from "../../shared/PublicPageLayout";
import { TableOfContents } from "../../shared/TableOfContents";
import { legalLastUpdated } from "./constants/legal.const";
import { LegalSectionCard } from "./LegalSectionCard";
import type { LegalPageProps } from "./models/legal.model";

/** Layout shared by the Terms of Service and the Privacy Policy; only the content differs. */
export function LegalPage({ content }: LegalPageProps) {
  useScrollOnArrival();

  return (
    <PublicPageLayout
      badge={content.badge}
      title={content.title}
      description={content.description}
      heroExtra={
        <p className={`mt-4 text-sm ${text.muted}`}>{legalLastUpdated}</p>
      }
    >
      <div className={`${surface.pageMuted} py-10 sm:py-14`}>
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[14rem_1fr] lg:gap-12">
          <TableOfContents sections={content.sections} />

          <div className="min-w-0">
            <Card className="sm:p-10">
              <div className={`divide-y ${surface.divide}`}>
                {content.sections.map((section, index) => (
                  <LegalSectionCard
                    key={section.id}
                    section={section}
                    number={index + 1}
                  />
                ))}
              </div>
            </Card>

            <p className={`mt-6 text-sm ${text.body}`}>
              {content.related.text}{" "}
              <Link to={content.related.to} className={linkClasses}>
                {content.related.label}
              </Link>
            </p>
            {supportEmail && (
              <p className={`mt-2 text-sm ${text.body}`}>
                {contactText}{" "}
                <a href={`mailto:${supportEmail}`} className={linkClasses}>
                  {supportEmail}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </PublicPageLayout>
  );
}
