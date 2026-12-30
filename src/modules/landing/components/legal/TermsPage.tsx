import { termsContent } from "./constants/terms.const";
import { LegalPage } from "./LegalPage";

/** `/terms` */
export function TermsPage() {
  return <LegalPage content={termsContent} />;
}
