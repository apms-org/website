import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download as DownloadIcon, Globe, Monitor, Plus, Terminal } from "lucide-react";
import { DOWNLOADS, LINKS, VERSION } from "./seed.js";

// Radio buttons and CSS (home-css/download.css) pick the plan to show, so this also works as plain HTML before any
// JavaScript has loaded. Keep it free of window.APM: app/(home)/Home.jsx renders it on the server.

const WHAT = [
  { id: "desktop", icon: Monitor, title: "Desktop app", body: "Your whole vault" },
  { id: "pm", icon: Terminal, title: "Terminal", body: "The pm command" },
  { id: "extension", icon: Globe, title: "Browser extension", body: "Fills your logins" }
];
const SYSTEMS = [["macos", "macOS"], ["windows", "Windows"], ["linux", "Linux"]];
const BROWSERS = [["firefox", "Firefox"], ["chromium", "Chrome, Edge, Brave"]];

function detectSystem() {
  const p = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
  if (p.includes("win")) return "windows";
  if (p.includes("linux")) return "linux";
  return "macos";
}

function Switch({ name, label, options }) {
  return (
    <fieldset className="get-switch" data-switch={name}>
      <legend className="web-sr">{label}</legend>
      <div className="apm-seg">
        {options.map(([value, text], i) => (
          <label key={value} className="apm-seg-opt">
            <input className="web-sr" type="radio" name={name} value={value} defaultChecked={i === 0} />
            {text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Command({ text, main }) {
  const [state, setState] = useState("");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("Copied");
    } catch {
      setState("Copy failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState(""), 1600);
  };
  const Icon = state === "Copied" ? Check : Copy;
  return (
    <div className={"get-cmd" + (main ? " is-main" : "")}>
      <code>{text}</code>
      <button type="button" className={main ? "apm-btn apm-btn-primary" : "get-copy"} onClick={copy} aria-label={"Copy the command " + text}>
        <Icon size={main ? 16 : 14} strokeWidth={1.75} aria-hidden="true" />
        {main ? <span className="apm-btn-label">{state || "Copy"}</span> : null}
      </button>
      <span className="web-sr" role="status">{state}</span>
    </div>
  );
}

function Link({ href, children, className = "link" }) {
  const page = href.startsWith("http") && !href.includes("/releases/download/");
  return <a className={className} href={href} target={page ? "_blank" : undefined} rel={page ? "noreferrer" : undefined}>{children}</a>;
}

function Plan({ p }) {
  const Icon = p.href === LINKS.firefox ? Plus : DownloadIcon;
  return (
    <div className="get-plan" data-what={p.what} data-on={p.on}>
      {p.cmd ? <Command text={p.cmd} main /> : (
        <Link className="apm-btn apm-btn-primary apm-btn-lg get-btn" href={p.href}>
          <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="apm-btn-label">{p.button}</span>
        </Link>
      )}
      <p className="get-fits">{p.fits}</p>
      {p.steps ? <ol className="get-steps">{p.steps.map((s) => <li key={s}>{s}</li>)}</ol> : null}
      {p.other.length ? (
        <dl className="get-other">
          {p.other.map((o) => (
            <div key={o.label}>
              <dt>{o.label}</dt>
              <dd>{o.cmd ? <Command text={o.cmd} /> : o.links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <p className="get-help">{p.help} <Link href={p.guide.href}>{p.guide.label}</Link></p>
    </div>
  );
}

export function Download() {
  const form = useRef(null);
  useEffect(() => {
    const { what, system, browser } = form.current.elements;
    system.value = detectSystem();
    browser.value = navigator.userAgent.includes("Firefox/") ? "firefox" : "chromium";
    // #download-pm and #download-extension open the section on that choice.
    const pick = () => {
      const id = window.location.hash.slice("#download-".length);
      if (WHAT.some((w) => "#download-" + w.id === window.location.hash)) what.value = id;
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);
  return (
    <section className="sec" id="download" aria-labelledby="download-title">
      <div className="frame sec-in split">
        <span className="tick tick-l" aria-hidden="true" />
        <span className="tick tick-r" aria-hidden="true" />
        <div className="split-side">
          <h2 className="sh-title" id="download-title">Download APM</h2>
          <p className="sh-body">Free and open source, with no account to create. Everything here opens the same vault.</p>
          <p className="get-version">Version {VERSION} · <a className="link" href={LINKS.changelog}>Release notes</a></p>
        </div>
        <form ref={form} className="get" onSubmit={(e) => e.preventDefault()}>
          <fieldset className="get-what">
            <legend>What do you want to install?</legend>
            <div className="get-choices">
              {WHAT.map(({ id, icon: Icon, title, body }, i) => (
                <label key={id} id={"download-" + id} className="get-choice">
                  <input className="web-sr" type="radio" name="what" value={id} defaultChecked={i === 0} />
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span className="get-choice-title">{title}</span>
                  <span className="get-choice-body">{body}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="get-body">
            <Switch name="system" label="Your system" options={SYSTEMS} />
            <Switch name="browser" label="Your browser" options={BROWSERS} />
            {DOWNLOADS.map((p) => <Plan key={p.what + p.on} p={p} />)}
          </div>
        </form>
      </div>
    </section>
  );
}
