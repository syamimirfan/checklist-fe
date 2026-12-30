import type { ReactNode } from "react";

export interface PublicPageLayoutProps {
  /** Small pill above the title. */
  badge: string;
  title: string;
  description: string;
  /** Extra content under the description, inside the hero (a search box, a date). */
  heroExtra?: ReactNode;
  children: ReactNode;
}

export interface TableOfContentsProps {
  sections: TableOfContentsEntry[];
}

/** `id` is the section's anchor on the page. */
export interface TableOfContentsEntry {
  id: string;
  title: string;
}
