import { useEffect } from "./lib.jsx";
import { Nav, useTheme } from "./nav.jsx";
import { Hero } from "./hero.jsx";
import { Compat, OpenSource, Faq, Footer } from "./closing.jsx";
import { Surfaces } from "./surfaces.jsx";
import { Features } from "./features.jsx";
import { Security } from "./security.jsx";
import { Agents } from "./agents.jsx";
import { Cli } from "./cli.jsx";
import { Move } from "./move.jsx";
import { Download } from "./download.jsx";

function Page() {
  const theme = useTheme();
  // The sections mount after the browser has already looked for the link's target, so links like /#download need this.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div className="page">
      <Nav theme={theme} />
      <main>
        <Hero />
        <Compat />
        <Surfaces />
        <Features />
        <Security />
        <Agents />
        <Cli />
        <Move />
        <OpenSource />
        <Faq />
        <Download />
      </main>
      <Footer theme={theme} />
    </div>
  );
}

export default Page;
