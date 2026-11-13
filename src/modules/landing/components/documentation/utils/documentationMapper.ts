import type { IconName } from "../../../../../shared/components/ui/models/icon.model";
import { toTone } from "../../../utils/landingPageMapper";
import { docIconNames, fallbackDocIcon } from "../constants/documentation.const";
import type {
  DocPoint,
  DocPointDto,
  DocSection,
  DocSectionDto,
  DocumentationDto,
} from "../models/documentation.model";

/** An icon the frontend can't draw (the backend added one first) falls back to a neutral one instead of an empty box. */
function toIcon(value: string): IconName {
  return (docIconNames as string[]).includes(value)
    ? (value as IconName)
    : fallbackDocIcon;
}

export function toDocPoint(dto: DocPointDto): DocPoint {
  return { title: dto.title, description: dto.description };
}

export function toDocSection(dto: DocSectionDto): DocSection {
  return {
    id: dto.slug,
    title: dto.title,
    icon: toIcon(dto.icon),
    tone: toTone(dto.tone),
    intro: dto.intro,
    // The backend sends `[]` for "none"; the page treats a missing list as "show nothing", whereas
    // an empty one would still draw the "Steps" heading and an empty list.
    steps: dto.steps.length > 0 ? dto.steps : undefined,
    points: dto.points.length > 0 ? dto.points.map(toDocPoint) : undefined,
  };
}

export function toDocSections(dto: DocumentationDto): DocSection[] {
  return dto.sections.map(toDocSection);
}
