import { useEffect, useState, type SubmitEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { Alert, Button } from "../../../../shared/components/ui";
import {
  confirmPasswordReset,
  resetPasswordResetStatus,
} from "../../shared/authSlice";
import { AuthLayout } from "../../shared/AuthLayout";
import { PasswordInput } from "../../shared/PasswordInput";
import {
  linkClasses,
  roundedControlClasses,
  text,
} from "../../../../shared/styles/theme";
import {
  isLoadingStatus,
  isSucceededStatus,
} from "../../shared/constants/auth.const";
import {
  invalidResetLinkCode,
  passwordsNotMatchError,
  resetPasswordCheckingSubtitle,
  resetPasswordCheckingText,
  resetPasswordCheckingTitle,
  resetPasswordErrorAlert,
  resetPasswordErrorRequestNewLink,
  resetPasswordErrorSubtitle,
  resetPasswordErrorTitle,
  resetPasswordExpiredSubtitle,
  resetPasswordFormSubtitle,
  resetPasswordHintNewPassword,
  resetPasswordSubmitButton,
  resetPasswordSuccessAlert,
  resetPasswordSuccessLoginLink,
  resetPasswordSuccessSubtitle,
  resetPasswordSuccessTitle,
  resetPasswordTitle,
} from "./constants/resetPassword.const";
import { useResetLink } from "./hooks/useResetLink";

export function ResetPasswordPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";

  const { passwordResetStatus, passwordResetError } = useAppSelector(
    (state) => state.auth,
  );
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [mismatchError, setMismatchError] = useState<string | null>(null);
  const [isLinkInvalid, setIsLinkInvalid] = useState(false);

  const isLoading = passwordResetStatus === isLoadingStatus;
  const isDone = passwordResetStatus === isSucceededStatus;

  // Whether the link is still good: checked when the page opens, and flips by itself when the link runs out.
  const link = useResetLink(token);
  // A password that was just reset stays reported as done, even if the link's time ran out a moment later.
  const isExpired = isLinkInvalid || (link.status === "expired" && !isDone);

  // This page shares its status with the forgot-password page, so leaving a "succeeded" or an old error behind
  // would show the wrong screen there.
  useEffect(() => {
    return () => {
      dispatch(resetPasswordResetStatus());
    };
  }, [dispatch]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      setMismatchError(passwordsNotMatchError);
      return;
    }
    setMismatchError(null);
    const result = await dispatch(confirmPasswordReset({ token, newPassword }));
    // A link the backend refuses can never work, so offer a new one instead of the form.
    if (
      confirmPasswordReset.rejected.match(result) &&
      result.payload?.code === invalidResetLinkCode
    ) {
      setIsLinkInvalid(true);
    }
  }

  if (!token || isExpired) {
    return (
      <AuthLayout
        title={resetPasswordErrorTitle}
        subtitle={
          token ? resetPasswordExpiredSubtitle : resetPasswordErrorSubtitle
        }
      >
        <Alert variant="error">{resetPasswordErrorAlert}</Alert>
        <Link
          to="/forgot-password"
          className={`mt-6 inline-block text-sm ${linkClasses}`}
        >
          {resetPasswordErrorRequestNewLink}
        </Link>
      </AuthLayout>
    );
  }

  if (link.status === "checking" && !isDone) {
    return (
      <AuthLayout
        title={resetPasswordCheckingTitle}
        subtitle={resetPasswordCheckingSubtitle}
      >
        <p className={`text-sm ${text.muted}`} role="status">
          {resetPasswordCheckingText}
        </p>
      </AuthLayout>
    );
  }

  if (isDone) {
    return (
      <AuthLayout
        title={resetPasswordSuccessTitle}
        subtitle={resetPasswordSuccessSubtitle}
      >
        <Alert variant="success">{resetPasswordSuccessAlert}</Alert>
        <Button
          size="lg"
          className={`mt-6 ${roundedControlClasses}`}
          onClick={() => navigate("/login")}
        >
          {resetPasswordSuccessLoginLink}
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title={resetPasswordTitle} subtitle={resetPasswordFormSubtitle}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        {(mismatchError || passwordResetError) && (
          <Alert variant="error">{mismatchError ?? passwordResetError}</Alert>
        )}

        <PasswordInput
          label="New password"
          autoComplete="new-password"
          required
          value={newPassword}
          hint={resetPasswordHintNewPassword}
          onChange={(event) => setNewPassword(event.target.value)}
        />
        <PasswordInput
          label="Confirm new password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />

        <Button
          type="submit"
          size="lg"
          isLoading={isLoading}
          className={`mt-2 ${roundedControlClasses}`}
        >
          {resetPasswordSubmitButton}
        </Button>
      </form>
    </AuthLayout>
  );
}
