import type { IconName } from "../../../../../shared/components/ui/models/icon.model";
import type { ToneName } from "../../../../../shared/styles/theme";

export interface HelpQuestion {
  question: string;
  answer: string;
}

/** A group of related questions: one card, one table-of-contents entry, one anchor. */
export interface HelpTopic {
  id: string;
  title: string;
  icon: IconName;
  tone: ToneName;
  questions: HelpQuestion[];
}

export interface HelpTopicCardProps {
  topic: HelpTopic;
  /** Opens every answer, so a search shows why each question matched. */
  isExpanded: boolean;
}

/** What `useHelpSearch` returns. */
export interface HelpSearch {
  query: string;
  setQuery: (query: string) => void;
  isSearching: boolean;
  /** The topics with only their matching questions; topics without any are left out. */
  topics: HelpTopic[];
}
