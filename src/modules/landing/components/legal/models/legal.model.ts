/** One numbered part of a legal page: a heading, then paragraphs, then an optional bullet list. */
export interface LegalSection {
  /** The anchor (`/terms#your-content`) and the table-of-contents key. */
  id: string;
  title: string;
  paragraphs: string[];
  points?: LegalPoint[];
}

export interface LegalPoint {
  /** Bold lead-in that `description` continues, so it carries its own punctuation, e.g. "Keep it safe." */
  title: string;
  description: string;
}

/** Everything one legal page shows. */
export interface LegalContent {
  badge: string;
  title: string;
  description: string;
  sections: LegalSection[];
  /** The other legal page, linked at the end. */
  related: { text: string; label: string; to: string };
}

export interface LegalPageProps {
  content: LegalContent;
}

export interface LegalSectionCardProps {
  section: LegalSection;
  /** Position in the page, starting at 1. */
  number: number;
}
