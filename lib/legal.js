import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { headings } from "./docs.js";

const ROOT = path.join(process.cwd(), "content", "legal");

export function getLegalPage(slug) {
  const file = path.join(ROOT, slug + ".mdx");
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title || slug,
    description: data.description || "",
    effective: data.effective || "",
    updated: data.updated || "",
    body: content,
    toc: headings(content)
  };
}
