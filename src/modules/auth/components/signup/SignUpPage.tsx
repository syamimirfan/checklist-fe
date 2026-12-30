import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { Alert, Button, Checkbox, Input } from "../../../../shared/components/ui";
import {
  clearAuthError,
  signInWithGoogle,
  signUp,
} from "../../shared/authSlice";
import { AuthDivider } from "../../shared/AuthDivider";
import { AuthLayout } from "../../shared/AuthLayout";
import { GoogleSignInButton } from "../../shared/GoogleSignInButton";
import { PasswordInput } from "../../shared/PasswordInput";
import { PasswordStrength } from "./PasswordStrength";
import { requiredPasswordScore } from "./constants/passwordStrength.const";
import {
  listWithAnd,
  missingPasswordCriteria,
  scorePassword,
} from "./utils/passwordStrength";
import {
  linkClasses,
  roundedControlClasses,
  text,
} from "../../../../shared/styles/theme";
import { publicRoutes } from "../../../../shared/constants/routes";
import { isLoadingStatus } from "../../shared/constants/auth.const";
import type { FieldErrors } from "./models/signUp.model";
import {
  emailPattern,
  passwordMinLength,
  signUpDividerText,
  signUpEmailInvalidError,
  signUpHaveAccountText,
  signUpHintPassword,
  signUpLabelEmail,
  signUpLabelName,
  signUpLabelPassword,
  signUpNameRequiredError,
  signUpPanel,
  signUpPasswordTooShortError,
  signUpPasswordTooWeakError,
  signUpPlaceholderEmail,
  signUpPlaceholderName,
  signUpPlaceholderPassword,
  signUpPrivacyPolicyLink,
  signUpSignInLink,
  signUpSocialButtonGoogle,
  signUpSubmitButton,
  signUpSubtitle,
  signUpTermsAnd,
  signUpTermsOfServiceLink,
  signUpTermsPrefix,
  signUpTermsRequiredError,
  signUpTitle,
} from "./constants/signUp.const";

function validate(
  name: string,
  email: string,
  password: string,
  hasAcceptedTerms: boolean,
): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = signUpNameRequiredError;
  if (!emailPattern.test(email)) errors.email = signUpEmailInvalidError;
  if (password.length < passwordMinLength)
    errors.password = signUpPasswordTooShortError;
  else if (scorePassword(password) < requiredPasswordScore)
    errors.password = signUpPasswordTooWeakError(
      listWithAnd(missingPasswordCriteria(password)),
    );
  if (!hasAcceptedTerms) errors.terms = signUpTermsRequiredError;
  return errors;
}

/** The backend's `{ field: [messages] }` as the form's one message per field. */
function toFieldErrors(fields: Record<string, string[]>): FieldErrors {
  return {
    name: fields.name?.[0],
    email: fields.email?.[0],
    password: fields.password?.[0],
  };
}

export function SignUpPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { status, error } = useAppSelector((state) => state.auth);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<string | null>(null);

  const isLoading = status === isLoadingStatus;

  // An edited field stops showing its old error: it described what was typed before.
  function clearFieldError(field: keyof FieldErrors) {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validate(name, email, password, hasAcceptedTerms);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const result = await dispatch(signUp({ name, email, password }));
    if (signUp.fulfilled.match(result)) {
      navigate("/dashboard");
    } else if (signUp.rejected.match(result) && result.payload) {
      setFieldErrors(toFieldErrors(result.payload.fields));
    }
  }

  // Google signs the person in, and creates the account the first time.
  async function handleGoogleCredential(idToken: string) {
    setNotice(null);
    const result = await dispatch(
      signInWithGoogle({ idToken, rememberMe: false }),
    );
    if (signInWithGoogle.fulfilled.match(result)) {
      navigate("/dashboard");
    }
  }

  return (
    <AuthLayout
      title={signUpTitle}
      subtitle={signUpSubtitle}
      panel={signUpPanel}
    >
      {notice && (
        <div className="mb-4">
          <Alert variant="info">{notice}</Alert>
        </div>
      )}
      <GoogleSignInButton
        text="signup_with"
        fallbackLabel={signUpSocialButtonGoogle}
        onCredential={handleGoogleCredential}
        onError={setNotice}
      />

      <AuthDivider>{signUpDividerText}</AuthDivider>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        {error && <Alert variant="error">{error}</Alert>}

        <Input
          label={signUpLabelName}
          autoComplete="name"
          placeholder={signUpPlaceholderName}
          required
          value={name}
          error={fieldErrors.name}
          onChange={(event) => {
            setName(event.target.value);
            clearFieldError("name");
            if (error) dispatch(clearAuthError());
          }}
        />
        <Input
          label={signUpLabelEmail}
          type="email"
          autoComplete="email"
          placeholder={signUpPlaceholderEmail}
          required
          value={email}
          error={fieldErrors.email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearFieldError("email");
            if (error) dispatch(clearAuthError());
          }}
        />
        <div className="flex flex-col gap-3">
          <PasswordInput
            label={signUpLabelPassword}
            autoComplete="new-password"
            placeholder={signUpPlaceholderPassword}
            required
            value={password}
            error={fieldErrors.password}
            onChange={(event) => {
              setPassword(event.target.value);
              clearFieldError("password");
              if (error) dispatch(clearAuthError());
            }}
          />
          <PasswordStrength password={password} />
          <p className={`text-sm ${text.muted}`}>{signUpHintPassword}</p>
        </div>

        <Checkbox
          label={
            <>
              {/* In a new tab, so reading them doesn't empty the half-filled form. */}
              {signUpTermsPrefix}{" "}
              <Link
                to={publicRoutes.terms}
                target="_blank"
                className={`underline ${linkClasses}`}
              >
                {signUpTermsOfServiceLink}
              </Link>{" "}
              {signUpTermsAnd}{" "}
              <Link
                to={publicRoutes.privacy}
                target="_blank"
                className={`underline ${linkClasses}`}
              >
                {signUpPrivacyPolicyLink}
              </Link>
              .
            </>
          }
          checked={hasAcceptedTerms}
          error={fieldErrors.terms}
          onChange={(event) => {
            setHasAcceptedTerms(event.target.checked);
            clearFieldError("terms");
          }}
        />

        <Button
          type="submit"
          size="lg"
          isLoading={isLoading}
          className={roundedControlClasses}
        >
          {signUpSubmitButton}
        </Button>
      </form>

      <p className={`mt-6 text-center text-sm ${text.body}`}>
        {signUpHaveAccountText}{" "}
        <Link to="/login" className={linkClasses}>
          {signUpSignInLink}
        </Link>
      </p>
    </AuthLayout>
  );
}
