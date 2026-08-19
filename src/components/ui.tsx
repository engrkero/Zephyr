import { useEffect, useRef, useState, type ReactNode } from "react";
import type { TableSpec } from "../lib/data";

/* ---------- scroll reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- section header ---------- */
export function SectionHead({
  num,
  kicker,
  title,
  lede,
  dark = false,
}: {
  num: string;
  kicker: string;
  title: string;
  lede?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="mb-8">
      <div className={`flex items-center gap-3 font-mono text-[0.68rem] font-semibold tracking-[0.22em] uppercase ${dark ? "text-mint" : "text-teal"}`}>
        <span className={`inline-block h-px w-10 ${dark ? "bg-mint/60" : "bg-teal/60"}`} />
        <span>
          Section {num} · {kicker}
        </span>
      </div>
      <h2 className={`font-display mt-3 text-[1.75rem] leading-[1.05] font-extrabold tracking-tight sm:text-[2.3rem] ${dark ? "text-mist" : "text-ink"}`}>
        {title}
      </h2>
      {lede && (
        <p className={`mt-4 max-w-2xl text-[0.95rem] leading-relaxed ${dark ? "text-[#a8c3b8]" : "text-moss"}`}>
          {lede}
        </p>
      )}
    </Reveal>
  );
}

export function SectionShell({
  id,
  dark = false,
  children,
  className = "",
}: {
  id: string;
  dark?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${dark ? "bg-pine text-mist" : ""} ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">{children}</div>
    </section>
  );
}

/* ---------- data table ---------- */
export function DataTable({ spec, dark = false, monoCols = [] }: { spec: TableSpec; dark?: boolean; monoCols?: number[] }) {
  return (
    <Reveal>
      <div className={`thin-scroll overflow-x-auto rounded-xl border ${dark ? "border-mint/20 bg-pine2/60" : "border-linec bg-white/70"}`}>
        <table className={`tbl ${dark ? "tbl-dark" : ""}`}>
          <thead>
            <tr>
              {spec.head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spec.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j} className={monoCols.includes(j) ? "font-mono text-[0.78rem]" : j === 0 ? "font-semibold" : ""}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

/* ---------- pills & callouts ---------- */
export function Pill({ tone = "teal", children }: { tone?: "teal" | "amber" | "rust" | "pblue" | "ink"; children: ReactNode }) {
  const map = {
    teal: "bg-tealsoft text-tealdeep",
    amber: "bg-ambersoft text-amber",
    rust: "bg-rustsoft text-rust",
    pblue: "bg-pbluesoft text-pblue",
    ink: "bg-ink/10 text-ink",
  } as const;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.66rem] font-semibold tracking-wider uppercase ${map[tone]}`}>
      {children}
    </span>
  );
}

export function Callout({
  tone = "amber",
  title,
  children,
}: {
  tone?: "amber" | "teal" | "pblue" | "rust";
  title: string;
  children: ReactNode;
}) {
  const map = {
    amber: { bar: "bg-amber", text: "text-amber", bg: "bg-ambersoft/50" },
    teal: { bar: "bg-teal", text: "text-tealdeep", bg: "bg-tealsoft/50" },
    pblue: { bar: "bg-pblue", text: "text-pblue", bg: "bg-pbluesoft/50" },
    rust: { bar: "bg-rust", text: "text-rust", bg: "bg-rustsoft/50" },
  } as const;
  const m = map[tone];
  return (
    <div className={`relative overflow-hidden rounded-xl border border-linec ${m.bg} p-4 pl-5`}>
      <span className={`absolute top-0 left-0 h-full w-1 ${m.bar}`} />
      <p className={`font-mono text-[0.68rem] font-semibold tracking-[0.18em] uppercase ${m.text}`}>{title}</p>
      <div className="mt-1.5 text-[0.88rem] leading-relaxed text-ink/85">{children}</div>
    </div>
  );
}

/* ---------- copy block ---------- */
export function CopyBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <Reveal>
      <div className="overflow-hidden rounded-xl border border-mint/20 bg-pine">
        <div className="flex items-center justify-between border-b border-mint/15 px-4 py-2">
          <span className="font-mono text-[0.66rem] font-medium tracking-[0.18em] text-mint/70 uppercase">{label ?? "terminal"}</span>
          <button
            onClick={copy}
            className={`rounded-md px-2.5 py-1 font-mono text-[0.66rem] font-semibold tracking-wider uppercase transition-all duration-200 ${
              copied ? "bg-mint text-pine" : "bg-mint/10 text-mint hover:bg-mint/20 active:scale-95"
            }`}
          >
            {copied ? "copied ✓" : "copy"}
          </button>
        </div>
        <pre className="codeblock thin-scroll px-4 py-3.5 text-[#cde6db]">{code}</pre>
      </div>
    </Reveal>
  );
}

/* ---------- interactive checklist ---------- */
export function Checklist({ group, items, storageKey }: { group: string; items: string[]; storageKey: string }) {
  const [checked, setChecked] = useState<boolean[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) return JSON.parse(raw) as boolean[];
    } catch {
      /* ignore */
    }
    return items.map(() => false);
  });
  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = prev.map((v, j) => (j === i ? !v : v));
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };
  const done = checked.filter(Boolean).length;
  return (
    <div className="rounded-xl border border-linec bg-white/70 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h4 className="font-display text-[0.95rem] font-bold text-ink">{group}</h4>
        <span className={`font-mono text-[0.66rem] font-semibold tracking-wider ${done === items.length ? "text-teal" : "text-moss"}`}>
          {done}/{items.length}
        </span>
      </div>
      <div className="mb-3 h-1 overflow-hidden rounded-full bg-fog">
        <div
          className={`h-full rounded-full transition-all duration-500 ${done === items.length ? "bg-teal" : "bg-amber"}`}
          style={{ width: `${(done / items.length) * 100}%` }}
        />
      </div>
      <ul className="space-y-1.5">
        {items.map((it, i) => (
          <li key={i}>
            <button
              onClick={() => toggle(i)}
              className="group flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-tealsoft/40"
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-200 ${
                  checked[i] ? "border-teal bg-teal" : "border-linec bg-white group-hover:border-teal/50"
                }`}
              >
                {checked[i] && (
                  <svg viewBox="0 0 10 8" className="h-2 w-2.5" fill="none">
                    <path d="M1 4l2.5 2.5L9 1" stroke="#eafff7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className={`text-[0.82rem] leading-snug transition-colors ${checked[i] ? "text-moss line-through decoration-teal/40" : "text-ink/85"}`}>
                {it}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- stat ---------- */
export function Stat({ value, label, accent = false }: { value: string; label: string; accent?: boolean }) {
  return (
    <div className="min-w-0">
      <p className={`font-display text-[1.6rem] leading-none font-extrabold tracking-tight sm:text-[2rem] ${accent ? "text-teal" : "text-ink"}`}>
        {value}
      </p>
      <p className="mt-1.5 font-mono text-[0.62rem] font-medium tracking-[0.16em] text-moss uppercase">{label}</p>
    </div>
  );
}
