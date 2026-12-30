import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppSelector } from "../../../../app/hooks";
import { Alert, Button } from "../../../../shared/components/ui";
import { routes } from "../../../../shared/constants/routes";
import { roundedControlClasses, text } from "../../../../shared/styles/theme";
import { AuthLayout } from "../../shared/AuthLayout";
import {
  verifyEmailContinueToApp,
  verifyEmailContinueToLogin,
  verifyEmailErrorSubtitle,
  verifyEmailErrorTitle,
  verifyEmailLoadingSubtitle,
  verifyEmailLoadingText,
  verifyEmailLoadingTitle,
  verifyEmailMissingTokenAlert,
  verifyEmailMissingTokenSubtitle,
  verifyEmailSuccessAlert,
  verifyEmailSuccessSubtitle,
  verifyEmailSuccessTitle,
} from "./constants/verifyEmail.const";
import { useVerifyEmail } from "./hooks/useVerifyEmail";

export function VerifyEmailPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);
  const state = useVerifyEmail(token);

  // Whoever opens the link may or may not be signed in on this device.
  const continueButton = (
    <Button
      size="lg"
      className={`mt-6 ${roundedControlClasses}`}
      onClick={() => navigate(isSignedIn ? routes.dashboard : "/login")}
    >
      {isSignedIn ? verifyEmailContinueToApp : verifyEmailContinueToLogin}
    </Button>
  );

  if (!token) {
    return (
      <AuthLayout
        title={verifyEmailErrorTitle}
        subtitle={verifyEmailMissingTokenSubtitle}
      >
        <Alert variant="error">{verifyEmailMissingTokenAlert}</Alert>
        {continueButton}
      </AuthLayout>
    );
  }

  if (state.status === "loading") {
    return (
      <AuthLayout
        title={verifyEmailLoadingTitle}
        subtitle={verifyEmailLoadingSubtitle}
      >
        <p className={`text-sm ${text.muted}`} role="status">
          {verifyEmailLoadingText}
        </p>
      </AuthLayout>
    );
  }

  if (state.status === "error") {
    return (
      <AuthLayout
        title={verifyEmailErrorTitle}
        subtitle={verifyEmailErrorSubtitle}
      >
        <Alert variant="error">{state.message}</Alert>
        {continueButton}
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={verifyEmailSuccessTitle}
      subtitle={verifyEmailSuccessSubtitle}
    >
      <Alert variant="success">{verifyEmailSuccessAlert}</Alert>
      {continueButton}
    </AuthLayout>
  );
}
