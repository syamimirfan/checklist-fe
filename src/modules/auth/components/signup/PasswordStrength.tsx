import { surface, toneClasses } from "../../../../shared/styles/theme";
import { levels } from "./constants/passwordStrength.const";
import { scorePassword } from "./utils/passwordStrength";

/** Four-segment strength bar under the password field. */
export function PasswordStrength({ password }: { password: string }) {
  const score = password ? scorePassword(password) : 0;
  const { label, tone } = levels[score];

  return (
    <div className="flex gap-2" aria-live="polite">
      {[0, 1, 2, 3].map((segment) => (
        <span
          key={segment}
          className={`h-1 flex-1 rounded-full transition-colors ${
            segment < score ? toneClasses[tone].solid : surface.track
          }`}
          aria-hidden="true"
        />
      ))}
      {label && <span className="sr-only">Password strength: {label}</span>}
    </div>
  );
}
