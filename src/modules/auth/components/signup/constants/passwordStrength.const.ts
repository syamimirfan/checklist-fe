import type { ToneName } from "../../../../../shared/styles/theme";

// How many of the four criteria a password must meet to sign up: all four, which fills the bar
// ("Strong") and is what the hint under the field asks for. Lower it to 3 to also accept "Good".
export const requiredPasswordScore = 4;

// What a password that falls short is told to add, worded to follow "Add ..."
export const missingLength = (minLength: number) =>
  `at least ${minLength} characters`;
export const missingBothCases = "upper and lower case letters";
export const missingUppercase = "an uppercase letter";
export const missingLowercase = "a lowercase letter";
export const missingNumber = "a number";
export const missingSymbol = "a symbol";

// Index = number of criteria met (0-4). Filled segments take the tone of the current level.
export const levels: { label: string; tone: ToneName }[] = [
  { label: "", tone: "rose" },
  { label: "Weak", tone: "rose" },
  { label: "Fair", tone: "pink" },
  { label: "Good", tone: "fuchsia" },
  { label: "Strong", tone: "violet" },
];
