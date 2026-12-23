import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getDocs, getNav, getPage } from "../../../../lib/docs.js";
import { renderMDX } from "../../../../lib/mdx.js";
import Sidebar from "../../../../components/docs/Sidebar.jsx";
import Toc from "../../../../components/docs/Toc.jsx";
import AskAI from "../../../../components/docs/AskAI.jsx";

export const dynamicParams = false;

export function generateStaticParams() {
  return getDocs().flatMap((s) => s.pages.map((p) => ({ slug: p.index ? [s.slug] : [s.slug, p.slug] })));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = getPage(slug);
  if (!doc || doc.redirect) return {};
  return { title: doc.page.index ? doc.section.title : doc.page.title, description: doc.page.description };
}

export default async function DocPage({ params }) {
  const { slug } = await params;
  const doc = getPage(slug);
  if (!doc) notFound();
  if (doc.redirect) redirect(doc.redirect);
  const { section, page, prev, next, toc } = doc;
  const content = await renderMDX(page.body);

  return (
    <div className="dx-shell">
      <aside className="dx-aside">
        <div className="dx-aside-scroll">
          <Sidebar nav={getNav()} />
        </div>
      </aside>
      <main id="dx-main" className="dx-main">
        <div className="dx-page">
          <article className="dx-article">
            <nav className="dx-crumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/docs">Home</Link></li>
                {!page.index && <li><ChevronRight size={14} aria-hidden="true" /><Link href={section.href}>{section.title}</Link></li>}
                {page.group && <li><ChevronRight size={14} aria-hidden="true" /><span>{page.group}</span></li>}
                <li aria-current="page"><ChevronRight size={14} aria-hidden="true" /><span>{page.index ? section.title : page.title}</span></li>
              </ol>
            </nav>
            <header className="dx-title">
              <h1>{page.title}</h1>
              {page.description && <p className="dx-lede">{page.description}</p>}
            </header>
            <div className="dx-prose">{content}</div>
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
          </article>
          <aside className="dx-rail">
            <div className="dx-rail-in">
              <Toc items={toc} />
              <AskAI title={page.title} markdown={page.body} />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
