"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { CLAUDE, CURSOR, OPENAI } from "./brands.js";

const ASSISTANTS = [
  { name: "ChatGPT", mark: OPENAI, url: "https://chatgpt.com/?q=" },
  { name: "Claude", mark: CLAUDE, url: "https://claude.ai/new?q=" },
  { name: "Cursor", mark: CURSOR, url: "https://cursor.com/link/prompt?text=" }
];

export default function AskAI({ title, markdown }) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("# " + title + "\n\n" + markdown.trim() + "\n");
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {}
  };

  const ask = (url) => {
    const prompt = "Read " + window.location.origin + window.location.pathname + " so I can ask you about it.";
    window.open(url + encodeURIComponent(prompt), "_blank", "noopener");
  };

  return (
    <div className="dx-ask">
      <p className="dx-ask-title">Ask AI about this page</p>
      <button type="button" onClick={copy}>
        {done ? <Check size={15} /> : <Copy size={15} />}
        {done ? "Copied" : "Copy page"}
      </button>
      {ASSISTANTS.map(({ name, mark, url }) => (
        <button key={name} type="button" onClick={() => ask(url)}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={mark} /></svg>
          Open in {name}
          <ArrowUpRight size={12} className="dx-ask-out" />
        </button>
      ))}
    </div>
  );
}
