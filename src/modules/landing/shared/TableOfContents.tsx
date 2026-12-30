import {
  focusVisibleRingClasses,
  surface,
  text,
  toneClasses,
} from "../../../shared/styles/theme";
import { onThisPage } from "./constants/publicPage.const";
import { useActiveSection } from "./hooks/useActiveSection";
import type { TableOfContentsProps } from "./models/publicPage.model";

/** Links to the page's sections, with the one being read lit. Sticks beside them on wide screens. */
export function TableOfContents({ sections }: TableOfContentsProps) {
  const activeId = useActiveSection(sections.map((section) => section.id));

  return (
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
  );
}
