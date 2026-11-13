import { useEffect, useState } from "react";

/**
 * Which of the page's sections is being read, for highlighting its table-of-contents entry.
 * A section counts as current once it crosses the band a little below the sticky header, and
 * stays current until the next one does. Starts on the first id so something is always lit.
 */
export function useActiveSection(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  // `ids` is a module-level list in practice; joining it keeps the effect from re-running on a new array each render.
  const key = ids.join("|");

  useEffect(() => {
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      // The top 20% is hidden behind the sticky header; only the next 30% counts as "being read".
      { rootMargin: "-20% 0px -50% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [key]);

  // The ids can arrive after the first render (loaded from the backend), when `activeId` started out
  // empty or on a topic that's no longer there; until the reader scrolls, light the first one.
  return ids.includes(activeId) ? activeId : (ids[0] ?? "");
}
