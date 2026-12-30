import "../../vendor/design-system/tokens.css";
import "../../vendor/design-system/bundle.css";
import "../../vendor/design-system/extension.css";
import "../home-css/base.css";
import "../home-css/nav.css";
import "../home-css/hero.css";
import "../home-css/stage.css";
import "../home-css/sections.css";
import "../home-css/download.css";
import "../home-css/footer.css";
import { THEME_SCRIPT } from "../theme-script.js";

const title = "APM | Password Manager suite for everything";
const description = "The password manager suite for everyone. APM is open source and keeps your secrets in one encrypted file on your computer, used from the desktop app, the terminal, your browser and your AI tools.";

export const metadata = {
  title: { default: title, template: "%s | APM" },
  description,
  openGraph: { title: { default: title, template: "%s | APM" }, description, siteName: "APM", type: "website" }
};

export default function HomeLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
