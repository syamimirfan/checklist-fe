import { Card, Icon } from "../../../../shared/components/ui";
import {
  focusVisibleRingClasses,
  surface,
  text,
  toneClasses,
} from "../../../../shared/styles/theme";
import type { HelpTopicCardProps } from "./models/help.model";

/** One group of questions. Each opens on its own (native `<details>`, so it works from the keyboard). */
export function HelpTopicCard({ topic, isExpanded }: HelpTopicCardProps) {
  const tone = toneClasses[topic.tone];
  const headingId = `${topic.id}-heading`;

  return (
    // `scroll-mt` keeps the heading clear of the sticky header when jumped to from the contents.
    <section id={topic.id} aria-labelledby={headingId} className="scroll-mt-28">
      <Card className="sm:p-8">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tone.bg} ${tone.text}`}
            aria-hidden="true"
          >
            <Icon name={topic.icon} />
          </span>
          <h2 id={headingId} className={`text-xl font-semibold ${text.heading}`}>
            {topic.title}
          </h2>
        </div>

        <div className={`mt-4 divide-y ${surface.divide}`}>
          {topic.questions.map(({ question, answer }) => (
            <details key={question} open={isExpanded} className="group">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 text-base font-medium [&::-webkit-details-marker]:hidden ${text.heading} ${focusVisibleRingClasses}`}
              >
                {question}
                <Icon
                  name="chevron-down"
                  className={`h-5 w-5 shrink-0 transition-transform group-open:rotate-180 ${text.muted}`}
                />
              </summary>
              <p
                className={`max-w-[68ch] pb-5 text-base leading-relaxed ${text.body}`}
              >
                {answer}
              </p>
            </details>
          ))}
        </div>
      </Card>
    </section>
  );
}
