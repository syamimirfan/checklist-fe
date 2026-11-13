import type { IconName } from "../../../../../shared/components/ui/models/icon.model";
import type { ToneName } from "../../../../../shared/styles/theme";

/** Where the load of the documentation stands; `useDocumentation` returns this. */
export type DocumentationState =
  | { status: "loading" }
  | { status: "success"; sections: DocSection[] }
  | { status: "error"; message: string };

/** The whole `GET /api/documentation/` response. */
export interface DocumentationDto {
  sections: DocSectionDto[];
}

export interface DocSectionDto {
  slug: string;
  title: string;
  icon: string;
  tone: string;
  intro: string;
  steps: string[];
  points: DocPointDto[];
}

export interface DocPointDto {
  title: string;
  description: string;
}

/** One titled point inside a documentation section, e.g. a role and what it can do. */
export interface DocPoint {
  title: string;
  description: string;
}

/** One block of the documentation: it gets a card, a table-of-contents entry and an anchor. */
export interface DocSection {
  id: string;
  title: string;
  icon: IconName;
  tone: ToneName;
  intro: string;
  steps?: string[];
  points?: DocPoint[];
}

export interface DocumentationSectionProps {
  section: DocSection;
}
