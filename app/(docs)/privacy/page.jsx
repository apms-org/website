import { getLegalPage } from "../../../lib/legal.js";
import LegalPage from "../../../components/docs/LegalPage.jsx";

export function generateMetadata() {
  const page = getLegalPage("privacy");
  return { title: page.title, description: page.description };
}

export default function PrivacyPage() {
  const page = getLegalPage("privacy");
  return (
    <LegalPage
      page={page}
      prev={{ href: "/docs/security/threat-model", title: "Threat model" }}
      next={{ href: "/terms", title: "Terms of Service" }}
    />
  );
}
