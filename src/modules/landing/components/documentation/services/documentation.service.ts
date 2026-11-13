import { http } from "../../../../../shared/api";
import { documentationEndpoint } from "../constants/documentation.const";
import type {
  DocSection,
  DocumentationDto,
} from "../models/documentation.model";
import { toDocSections } from "../utils/documentationMapper";

/**
 * The request being made right now, if any. Asking again while it's in flight joins it instead of
 * sending a second one (React StrictMode mounts the page's effect twice in dev, and without this
 * the API is called twice). Once it settles, the next call is a fresh request.
 */
let inFlight: Promise<DocSection[]> | null = null;

export function fetchDocumentation(): Promise<DocSection[]> {
  inFlight ??= http
    .get<DocumentationDto>(documentationEndpoint)
    .then(toDocSections)
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}
