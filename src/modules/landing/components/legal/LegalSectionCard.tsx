import { surface, text } from "../../../../shared/styles/theme";
import type { LegalSectionCardProps } from "./models/legal.model";

/** One numbered part of a legal page. Plain text on the page's one card, so it reads as a document. */
export function LegalSectionCard({ section, number }: LegalSectionCardProps) {
  const headingId = `${section.id}-heading`;

  return (
    // `scroll-mt` keeps the heading clear of the sticky header when jumped to from the contents.
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="scroll-mt-28 py-8 first:pt-0 last:pb-0"
    >
      <h2
        id={headingId}
        className={`flex gap-3 text-xl font-semibold ${text.heading}`}
      >
        <span className={`tabular-nums ${text.muted}`}>{number}.</span>
        {section.title}
      </h2>

      {section.paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className={`mt-3 max-w-[68ch] text-base leading-relaxed ${text.body}`}
        >
          {paragraph}
        </p>
      ))}

      {section.points && (
        <ul className="mt-4 flex max-w-[68ch] flex-col gap-3">
          {section.points.map((point) => (
            <li
              key={point.title}
              className={`border-l-2 pl-4 text-base leading-relaxed ${surface.border} ${text.body}`}
            >
              <strong className={`font-semibold ${text.heading}`}>
                {point.title}
              </strong>{" "}
              {point.description}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
