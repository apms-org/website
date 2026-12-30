"use client";

import dynamic from "next/dynamic";
import { Download } from "../../components/home/download.jsx";

// What the server sends. It stays hidden for two seconds (.early in base.css), so it only shows when the
// page's JavaScript is slow or never arrives, and the downloads still work.
function Early() {
  return (
    <main className="page early">
      <h1 className="web-sr">APM, the open source password manager</h1>
      <Download />
    </main>
  );
}

// The homepage reads window at module load (scroll hooks, the design-system bundle), so it renders on the client only.
const Page = dynamic(() => import("../../components/home/main.jsx"), { ssr: false, loading: Early });

export default function Home() {
  return <Page />;
}
