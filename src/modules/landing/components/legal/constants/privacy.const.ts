import { publisher } from "../../../../../shared/components/layout/constants/footer.const";
import { publicRoutes } from "../../../../../shared/constants/routes";
import type { LegalContent } from "../models/legal.model";

/**
 * This describes what the app and `checklist-be` really do. Keep it in step with them: the `users`,
 * `sessions` and `social_accounts` tables, `authStorage.ts` (what the browser keeps) and any
 * third-party service that gets added.
 */
export const privacyContent: LegalContent = {
  badge: "Privacy Policy",
  title: "What we store, and why",
  description:
    "Checklist keeps what it needs to sign you in and show your lists. This page explains what that is.",
  sections: [
    {
      id: "what-we-store",
      title: "What we store",
      paragraphs: [
        `Checklist is published by ${publisher} (“we”, “us”). When you use it, we store:`,
      ],
      points: [
        {
          title: "Your account:",
          description:
            "your name, your email address, whether you've confirmed that address, when you joined and when you last signed in.",
        },
        {
          title: "Your password, scrambled.",
          description:
            "We store a one-way hash of it, never the password itself, so nobody here can read it.",
        },
        {
          title: "Your sign-ins:",
          description:
            "for each device you're signed in on, its IP address, the browser it uses, when you signed in and when that sign-in ends.",
        },
        {
          title: "What you add:",
          description:
            "your workspaces, checklists, items, due dates, tags and comments, along with who is a member and who an item is assigned to.",
        },
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      paragraphs: ["We use this information to:"],
      points: [
        {
          title: "Run your account:",
          description:
            "sign you in, keep you signed in and let you reset your password.",
        },
        {
          title: "Show your work",
          description:
            "to you and to the people in your workspaces, with names on items and comments.",
        },
        {
          title: "Send account emails",
          description:
            "to confirm your address and reset your password. We don't send newsletters.",
        },
        {
          title: "Protect the service,",
          description:
            "for example by limiting how often someone can try to sign in.",
        },
      ],
    },
    {
      id: "who-can-see-it",
      title: "Who can see it",
      paragraphs: [
        "The members of a workspace can see everything in it, and each other's names. Other Checklist users can't.",
        "The people who run Checklist can reach the database when they need to fix a problem. An email service delivers our messages, so it handles your email address too.",
        "Checklist has no advertising and no analytics or tracking scripts.",
      ],
    },
    {
      id: "google",
      title: "If you use Google",
      paragraphs: [
        "The log in and sign up pages load Google's own sign-in button, so Google can see that your browser opened them, even if you sign in another way.",
        "When you choose to continue with Google, it tells us your name, your email address and an ID for your Google account. We never see your Google password, and we don't get access to your Gmail, contacts or files.",
      ],
    },
    {
      id: "your-browser",
      title: "What your browser keeps",
      paragraphs: [
        "Checklist saves two things in your browser's storage, and doesn't set cookies of its own:",
      ],
      points: [
        {
          title: "Your sign-in.",
          description:
            "Removed when you close the tab, or kept for up to 30 days if you tick “Keep me signed in for 30 days”. Logging out removes it straight away.",
        },
        {
          title: "Light or dark:",
          description: "the theme you picked, so it's the same next time.",
        },
      ],
    },
    {
      id: "how-long",
      title: "How long we keep it",
      paragraphs: [
        "We keep your account details for as long as you have an account. Logging out deletes the record of that sign-in, and resetting your password deletes all of them.",
        "When an account is deleted, its sign-in records and its link to Google are deleted with it.",
      ],
    },
    {
      id: "your-choices",
      title: "Your choices",
      paragraphs: [
        "You can ask us for a copy of what we store about you, or ask us to correct it or delete your account. Checklist doesn't have buttons for these yet, so we do it by hand.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paragraphs: [
        "If we start storing something new or using it differently, we'll update this page. The date at the top shows when it last changed.",
      ],
    },
  ],
  related: {
    text: "Looking for the rules of using Checklist?",
    label: "Read the Terms of Service",
    to: publicRoutes.terms,
  },
};
