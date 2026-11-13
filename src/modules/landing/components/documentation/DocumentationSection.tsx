import { Card, Icon } from "../../../../shared/components/ui";
import { surface, text, toneClasses } from "../../../../shared/styles/theme";
import { stepsLabel } from "./constants/documentation.const";
import type { DocumentationSectionProps } from "./models/documentation.model";

/** One topic of the documentation: icon + title, a short intro, numbered steps, then titled notes. */
export function DocumentationSection({ section }: DocumentationSectionProps) {
  const tone = toneClasses[section.tone];
  const headingId = `${section.id}-heading`;

  return (
    // `scroll-mt` keeps the heading clear of the sticky header when jumped to from the contents.
    <section id={section.id} aria-labelledby={headingId} className="scroll-mt-28">
      <Card className="sm:p-8">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tone.bg} ${tone.text}`}
            aria-hidden="true"
          >
            <Icon name={section.icon} />
          </span>
          <h2 id={headingId} className={`text-xl font-semibold ${text.heading}`}>
            {section.title}
          </h2>
        </div>

        <p className={`mt-4 text-sm leading-relaxed sm:text-base ${text.body}`}>
          {section.intro}
        </p>

        {section.steps && (
          <div className="mt-6">
            <h3
              className={`mb-3 text-xs font-semibold uppercase tracking-wide ${text.muted}`}
            >
              {stepsLabel}
            </h3>
            <ol className="flex flex-col gap-3">
              {section.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${tone.bg} ${tone.text}`}
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span className={`text-sm leading-relaxed ${text.body}`}>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {section.points && (
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            {section.points.map((point) => (
              <div
                key={point.title}
                className={`rounded-xl border p-4 ${surface.border} ${surface.pageMuted}`}
              >
                <dt className={`text-sm font-semibold ${text.heading}`}>
                  {point.title}
                </dt>
                <dd className={`mt-1 text-sm leading-relaxed ${text.body}`}>
                  {point.description}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Card>
    </section>
  );
}
