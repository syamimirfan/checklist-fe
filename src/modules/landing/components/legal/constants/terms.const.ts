import { publisher } from "../../../../../shared/components/layout/constants/footer.const";
import { publicRoutes } from "../../../../../shared/constants/routes";
import type { LegalContent } from "../models/legal.model";

export const termsContent: LegalContent = {
  badge: "Terms of Service",
  title: "The rules for using Checklist",
  description:
    "What you can expect from Checklist, and what we expect from you, in plain language.",
  sections: [
    {
      id: "agreement",
      title: "Agreeing to these terms",
      paragraphs: [
        `Checklist is published by ${publisher} (“we”, “us”). By creating an account or using Checklist, you agree to these terms.`,
        "If you use Checklist for a company or a team, you agree on its behalf and confirm that you're allowed to.",
      ],
    },
    {
      id: "your-account",
      title: "Your account",
      paragraphs: [
        "You need an account to use Checklist. You can create one with an email address and a password, or with your Google account.",
      ],
      points: [
        {
          title: "Use your own details.",
          description:
            "Sign up with your real name and an email address you can open, so your team can recognise you and you can reset your password.",
        },
        {
          title: "Keep it safe.",
          description:
            "Don't share your password. You're responsible for what happens under your account.",
        },
        {
          title: "Act if something looks wrong.",
          description:
            "If you think someone else has used your account, reset your password straight away. That signs you out on every device.",
        },
      ],
    },
    {
      id: "your-content",
      title: "Your content",
      paragraphs: [
        "The workspaces, checklists, items, tags and comments you add stay yours. You allow us to store them and show them to the people you share them with, because that's how Checklist works.",
        "Only add content you have the right to use and share.",
      ],
    },
    {
      id: "sharing",
      title: "Workspaces and other people",
      paragraphs: [
        "A workspace is shared as a whole: everyone you invite can see all the checklists in it, not only the one you had open.",
        "The people who run a checklist decide who can change it. Admins can edit or delete it and its items, including items you added.",
      ],
    },
    {
      id: "acceptable-use",
      title: "What isn't allowed",
      paragraphs: ["Please don't use Checklist to:"],
      points: [
        {
          title: "Break the law",
          description:
            "or store and share anything illegal, harmful or abusive.",
        },
        {
          title: "Get into what isn't yours,",
          description:
            "such as other people's accounts or workspaces you weren't invited to.",
        },
        {
          title: "Disrupt the service",
          description:
            "by overloading it, getting around its limits or spreading malware.",
        },
        {
          title: "Bother people",
          description: "with spam or by pretending to be someone else.",
        },
      ],
    },
    {
      id: "availability",
      title: "The service itself",
      paragraphs: [
        "We work to keep Checklist running, but we can't promise that it will always be available or free of mistakes. It's provided as it is.",
        "Keep your own copy of anything you can't afford to lose. Features can change, and some may be removed.",
      ],
    },
    {
      id: "ending",
      title: "Stopping",
      paragraphs: [
        "You can stop using Checklist whenever you like.",
        "We can suspend or close an account that breaks these terms or puts other people at risk.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      paragraphs: [
        "We may update these terms as Checklist changes. The date at the top of this page shows when they last changed. If you keep using Checklist after that, the new terms apply.",
      ],
    },
  ],
  related: {
    text: "Want to know what we store about you?",
    label: "Read the Privacy Policy",
    to: publicRoutes.privacy,
  },
};
