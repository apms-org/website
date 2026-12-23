"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";

// One tree for the whole docs: sections and their groups open in place.
export default function Sidebar({ nav, onNavigate }) {
  const path = usePathname();
  const [open, setOpen] = useState(() => trail(nav, path));

  useEffect(() => setOpen((o) => ({ ...o, ...trail(nav, path) })), [nav, path]);

  const toggle = (key) => setOpen((o) => ({ ...o, [key]: !o[key] }));

  const link = (href, title) => (
    <li key={href}>
      <Link href={href} className={"dx-tree-link" + (path === href ? " is-on" : "")} aria-current={path === href ? "page" : undefined} onClick={onNavigate}>
        {title}
      </Link>
    </li>
  );

  const folder = (key, title, inside, children) => (
    <li key={key}>
      <button type="button" className={"dx-tree-link dx-tree-folder" + (inside ? " is-trail" : "")} aria-expanded={!!open[key]} onClick={() => toggle(key)}>
        {title}
        <ChevronRight size={15} strokeWidth={1.75} />
      </button>
      <div className="dx-fold" data-open={!!open[key]} inert={!open[key]}>
        <ul className="dx-tree-branch">{children}</ul>
      </div>
    </li>
  );

  return (
    <nav className="dx-side" aria-label="Documentation">
      <ul className="dx-side-top">{link("/docs", "Documentation")}</ul>
      <ul>
        {nav.map((s) =>
          folder(s.slug, s.title, s.pages.some((p) => p.href === path), groups(s.pages).map((g) =>
            g.label
              ? folder(s.slug + "/" + g.label, g.label, g.pages.some((p) => p.href === path), g.pages.map((p) => link(p.href, p.title)))
              : g.pages.map((p) => link(p.href, p.title))
          ))
        )}
      </ul>
    </nav>
  );
}

// The folders that lead to the current page.
function trail(nav, path) {
  for (const s of nav) {
    const page = s.pages.find((p) => p.href === path);
    if (page) return { [s.slug]: true, ...(page.group && { [s.slug + "/" + page.group]: true }) };
  }
  return {};
}

// Consecutive pages that share a frontmatter `group` sit in one folder.
function groups(pages) {
  const out = [];
  for (const p of pages) {
    const last = out[out.length - 1];
    if (last && last.label === (p.group || null)) last.pages.push(p);
    else out.push({ label: p.group || null, pages: [p] });
  }
  return out;
}
