import { publicRoutes } from "../../../../shared/constants/routes";
import type { AuthPanelContent, LegalLink } from "../models/authLayout.model";

export const defaultPanel: AuthPanelContent = {
  headline: "Your lists are right where you left them.",
  description:
    "Check off today's tasks, keep routines on track and stay on top of every list.",
  illustration: "progress",
};

export const legalLinks: LegalLink[] = [
  { label: "Terms", to: publicRoutes.terms },
  { label: "Privacy", to: publicRoutes.privacy },
  { label: "Help", to: publicRoutes.help },
];
