import type { HelpTopic } from "../models/help.model";

// Page chrome
export const helpBadge = "Help";
export const helpTitle = "How can we help?";
export const helpDescription =
  "Quick answers about signing in, sharing and running your checklists.";

// Search
export const helpSearchLabel = "Search the help page";
export const helpSearchPlaceholder = "Search, e.g. reset password";
export const helpSearchClearLabel = "Clear search";
export const helpNoResultsTitle = (query: string) => `No answers for “${query}”`;
export const helpNoResultsText =
  "Try fewer or different words, or look through the full guide.";
export const helpResultCount = (count: number) =>
  count === 1 ? "1 answer found" : `${count} answers found`;

// Closing block
export const helpMoreTitle = "Didn't find it?";
export const helpMoreText =
  "The documentation walks through every part of Checklist, step by step.";
export const helpMoreButton = "Read the documentation";
export const helpContactText = "Still stuck? Write to";

/**
 * Questions people have when something isn't working. The full guide lives in the backend's
 * documentation (`/docs`); keep these answers in step with it and with `roleDescriptions`.
 */
export const helpTopics: HelpTopic[] = [
  {
    id: "signing-in",
    title: "Signing in",
    icon: "user-check",
    tone: "violet",
    questions: [
      {
        question: "I forgot my password. How do I reset it?",
        answer:
          "On the log in page, choose “Forgot password?” and enter your email address. We'll email you a link to set a new one. Setting it signs you out on every device.",
      },
      {
        question: "My password reset link says it's invalid",
        answer:
          "Reset links work once and only for a few minutes; the email says how long. Asking for a new link also turns off the one before it. Request another and open the newest email.",
      },
      {
        question: "The password reset email hasn't arrived",
        answer:
          "Check your spam folder, and that you typed the address you signed up with. For your privacy, the page shows the same message whether or not an account exists for that address.",
      },
      {
        question: "I signed up with Google. Do I have a password?",
        answer:
          "No, just keep using the Google button. If you'd like a password as well, use “Forgot password?” with the same email address to set one.",
      },
      {
        question: "What does “Keep me signed in for 30 days” do?",
        answer:
          "With it ticked, you stay signed in on that browser for 30 days, even after you close it. Without it, you're signed out when you close the tab, or after a day. Leave it off on a shared computer.",
      },
    ],
  },
  {
    id: "sharing",
    title: "Sharing with your team",
    icon: "share",
    tone: "fuchsia",
    questions: [
      {
        question: "How do I invite someone?",
        answer:
          "Open a checklist in the workspace, go to the Members tab and press “Invite people”. They join the whole workspace, so they'll see every checklist in it.",
      },
      {
        question: "It says there's no account with that email",
        answer:
          "Invites only work for people who already have a Checklist account. Ask them to sign up first, then invite the address they used.",
      },
      {
        question: "Why can't I edit a checklist?",
        answer:
          "Editing a checklist takes the admin role. Everyone starts as a user, who can tick items off and comment. Ask one of the checklist's admins to change your role on the Members tab.",
      },
      {
        question: "What can each role do?",
        answer:
          "Users tick items off and comment. Superusers can also add, edit and delete items. Admins can do all of that, and edit or delete the checklist itself. Whoever created a checklist is always one of its admins.",
      },
    ],
  },
  {
    id: "checklists",
    title: "Checklists and items",
    icon: "check",
    tone: "purple",
    questions: [
      {
        question: "Why can't I delete a checklist?",
        answer:
          "Every item on it has to be completed first, or it has to be empty. You also need to be one of its admins.",
      },
      {
        question: "Why can't I delete an item?",
        answer:
          "Tick it off first: only completed items show the trash icon. You also need to be an admin or a superuser on that checklist.",
      },
      {
        question: "Why are some due dates greyed out?",
        answer:
          "An item has to be due before its checklist is. To pick a later day, move the checklist's own due date first.",
      },
      {
        question: "How do I add a new tag?",
        answer:
          "Edit the checklist and type the tag there. Its items can then use it. Tags belong to the workspace, so other checklists can use it too.",
      },
      {
        question: "How do I reuse a checklist?",
        answer:
          "Tick “Save as a template” when you create or edit it. You'll find it under Templates in the sidebar.",
      },
    ],
  },
  {
    id: "display",
    title: "Display",
    icon: "info",
    tone: "pink",
    questions: [
      {
        question: "How do I switch between light and dark?",
        answer:
          "Use the sun and moon button at the top of the page, or in the sidebar once you're signed in. Until you choose, Checklist follows your device.",
      },
    ],
  },
];
