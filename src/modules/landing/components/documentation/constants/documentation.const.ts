import type { IconName } from "../../../../../shared/components/ui/models/icon.model";

/** The path only (the base URL comes from `shared/config/env.ts`). Django needs the trailing slash. */
export const documentationEndpoint = "/documentation/";

/** Shown as a toast's fallback text if loading fails with something that isn't an `Error`. */
export const documentationLoadError =
  "Something went wrong loading the documentation.";

/** Every icon the page can draw. A `Record` so TypeScript fails here when `IconName` gains a member. */
const iconRegistry: Record<IconName, true> = {
  grid: true,
  clock: true,
  star: true,
  "user-check": true,
  share: true,
  plus: true,
  check: true,
  trash: true,
  edit: true,
  info: true,
  comment: true,
  menu: true,
  close: true,
  logout: true,
  calendar: true,
  "chevron-down": true,
};
export const docIconNames = Object.keys(iconRegistry) as IconName[];

/** Drawn when the backend names an icon the frontend doesn't have. */
export const fallbackDocIcon: IconName = "info";

// Page chrome
export const documentationBadge = "Documentation";
export const documentationTitle = "Everything you need to run your checklists";
export const documentationDescription =
  "A short guide to workspaces, checklists, items and the roles that keep them in order. Pick a topic to jump straight to it.";
export const backToHome = "Back to home";
export const onThisPage = "On this page";

// Footer call to action
export const documentationCtaTitle = "Ready to try it?";
export const documentationCtaDescription =
  "Create a free account and follow along with your first workspace.";
export const documentationCtaButton = "Create your workspace";
export const documentationLoginPrompt = "Already have an account?";

export const stepsLabel = "Steps";

// What shows where the topics go when there are none to show. The topics themselves only come
// from the backend; an error's own text comes from the backend's error response.
export const documentationLoading = "Loading the documentation…";
export const documentationEmpty = "The documentation isn't available yet.";
