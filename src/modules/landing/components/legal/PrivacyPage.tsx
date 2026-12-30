import { privacyContent } from "./constants/privacy.const";
import { LegalPage } from "./LegalPage";

/** `/privacy` */
export function PrivacyPage() {
  return <LegalPage content={privacyContent} />;
}
