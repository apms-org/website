import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { renderMDX } from "../../lib/mdx.js";
import Toc from "./Toc.jsx";
import AskAI from "./AskAI.jsx";

export default async function LegalPage({ page, prev, next }) {
  const content = await renderMDX(page.body);

  return (
    <main id="dx-main">
      <div className="dx-page">
        <article className="dx-article">
          <nav className="dx-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li aria-current="page"><ChevronRight size={14} aria-hidden="true" /><span>{page.title}</span></li>
            </ol>
          </nav>
          <header className="dx-title">
            <h1>{page.title}</h1>
            {page.description && <p className="dx-lede">{page.description}</p>}
            {(page.effective || page.updated) && (
              <p className="dx-meta">
                {page.effective && <span>Effective {page.effective}</span>}
                {page.effective && page.updated && <span aria-hidden="true">·</span>}
                {page.updated && <span>Last updated {page.updated}</span>}
              </p>
            )}
          </header>
          <div className="dx-prose">{content}</div>
          {(prev || next) && (
            <nav className="dx-pager" aria-label="Pages">
              {prev ? (
                <Link href={prev.href} className="dx-pager-link is-prev">
                  <span className="dx-pager-dir"><ChevronLeft size={14} /> Previous</span>
                  <span className="dx-pager-title">{prev.title}</span>
                </Link>
              ) : <span />}
              {next ? (
                <Link href={next.href} className="dx-pager-link is-next">
                  <span className="dx-pager-dir">Next <ChevronRight size={14} /></span>
                  <span className="dx-pager-title">{next.title}</span>
                </Link>
              ) : <span />}
            </nav>
          )}
        </article>
        <aside className="dx-rail">
          <div className="dx-rail-in">
            <Toc items={page.toc} />
            <AskAI title={page.title} markdown={page.body} />
          </div>
        </aside>
      </div>
    </main>
  );
}
