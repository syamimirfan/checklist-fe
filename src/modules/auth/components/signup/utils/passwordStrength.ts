import {
  missingBothCases,
  missingLength,
  missingLowercase,
  missingNumber,
  missingSymbol,
  missingUppercase,
} from "../constants/passwordStrength.const";
import { passwordMinLength } from "../constants/signUp.const";

interface Criterion {
  isMet: (password: string) => boolean;
  /** What to tell the user to add, when `isMet` is false. */
  missing: (password: string) => string;
}

/** The four things a strong password has. A space doesn't count as a symbol. */
const criteria: Criterion[] = [
  {
    isMet: (password) => password.length >= passwordMinLength,
    missing: () => missingLength(passwordMinLength),
  },
  {
    isMet: (password) => /[a-z]/.test(password) && /[A-Z]/.test(password),
    missing: (password) => {
      if (/[a-z]/.test(password)) return missingUppercase;
      if (/[A-Z]/.test(password)) return missingLowercase;
      return missingBothCases;
    },
  },
  { isMet: (password) => /\d/.test(password), missing: () => missingNumber },
  {
    isMet: (password) => /[^A-Za-z0-9\s]/.test(password),
    missing: () => missingSymbol,
  },
];

/**
 * How many of the four password criteria are met (0-4). The strength bar shows this score, and
 * sign-up requires `requiredPasswordScore` of them.
 */
export function scorePassword(password: string): number {
  return criteria.filter((criterion) => criterion.isMet(password)).length;
}

/** What the password still needs, such as `["an uppercase letter", "a symbol"]`. Empty when it meets all four. */
export function missingPasswordCriteria(password: string): string[] {
  return criteria
    .filter((criterion) => !criterion.isMet(password))
    .map((criterion) => criterion.missing(password));
}

/** `["a", "b", "c"]` as "a, b and c". */
export function listWithAnd(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
