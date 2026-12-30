import { useMemo, useState } from "react";
import type { HelpSearch, HelpTopic } from "../models/help.model";

/** Curly and straight apostrophes count as the same character, so "can't" finds both. */
function normalize(value: string): string {
  return value.toLowerCase().replace(/[‘’]/g, "'");
}

/** Filters the topics as the reader types. A question matches when it contains every word, in any order. */
export function useHelpSearch(allTopics: HelpTopic[]): HelpSearch {
  const [query, setQuery] = useState("");
  const search = normalize(query).trim();

  const topics = useMemo(() => {
    if (!search) return allTopics;
    const words = search.split(/\s+/);
    return allTopics
      .map((topic) => ({
        ...topic,
        questions: topic.questions.filter(({ question, answer }) => {
          const haystack = normalize(`${topic.title} ${question} ${answer}`);
          return words.every((word) => haystack.includes(word));
        }),
      }))
      .filter((topic) => topic.questions.length > 0);
  }, [allTopics, search]);

  return { query, setQuery, isSearching: search.length > 0, topics };
}
