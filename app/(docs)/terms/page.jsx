import { getLegalPage } from "../../../lib/legal.js";
import LegalPage from "../../../components/docs/LegalPage.jsx";

export function generateMetadata() {
  const page = getLegalPage("terms");
  return { title: page.title, description: page.description };
}

export default function TermsPage() {
  const page = getLegalPage("terms");
  return (
    <LegalPage
      page={page}
      prev={{ href: "/privacy", title: "Privacy Policy" }}
      next={{ href: "/docs", title: "Documentation" }}
    />
  );
}
