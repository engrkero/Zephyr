import { useEffect, useRef, useState } from "react";
import { SEASONS, type Season } from "../lib/data";

/* ================= icons ================= */
const Icon = {
  checks: ({ double = false, className = "" }: { double?: boolean; className?: string }) => (
    <svg viewBox="0 0 18 12" className={className} fill="none" aria-hidden>
      <path d="M1 6.5 4.5 10 11 2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      {double && <path d="M7.5 8.5 9 10 15.5 2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  ),
  shield: ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <path d="M8 1.5 13.5 3.6v4.2c0 3.4-2.3 5.6-5.5 6.7-3.2-1.1-5.5-3.3-5.5-6.7V3.6L8 1.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="m5.8 7.9 1.6 1.6 3-3.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  lock: ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 14 14" className={className} fill="none" aria-hidden>
      <rect x="2.5" y="6" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M4.5 6V4.5a2.5 2.5 0 0 1 5 0V6" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  ),
  flag: ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 14 14" className={className} fill="none" aria-hidden>
      <path d="M3 13V1.8M3 2h7.5L8.6 4.9l1.9 2.9H3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

/* ================= countdown ring ================= */
function CountRing({ seconds, onDone }: { seconds: number; onDone: () => void }) {
  const [left, setLeft] = useState(seconds);
  const doneRef = useRef(false);
  useEffect(() => {
    const t = window.setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          window.clearInterval(t);
          if (!doneRef.current) {
            doneRef.current = true;
            window.setTimeout(onDone, 550);
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [onDone, seconds]);
  const C = 2 * Math.PI * 7;
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg viewBox="0 0 18 18" className="h-3.5 w-3.5 -rotate-90">
        <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.4" />
        <circle
          cx="9"
          cy="9"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - left / seconds)}
          style={{ transition: "stroke-dashoffset 1s linear" }}
        />
      </svg>
      <span className="font-mono text-[0.6rem] font-semibold tracking-wider">{left}s</span>
    </span>
  );
}

/* ================= chat demo ================= */
type Msg =
  | { id: number; dir: "in" | "out"; kind: "text"; text: string; status?: "sending" | "sent" | "delivered" }
  | { id: number; kind: "warn" }
  | { id: number; dir: "out"; kind: "vanish"; text: string; gone?: boolean };

export function ChatDemo() {
  const [mode, setMode] = useState<"normal" | "privacy">("normal");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [running, setRunning] = useState(false);
  const [reportState, setReportState] = useState<"" | "reported" | "blocked">("");
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const at = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const run = () => {
    clearTimers();
    setReportState("");
    setRunning(true);
    setMsgs([]);
    at(500, () => setMsgs([{ id: 1, dir: "in", kind: "text", text: "Hey! Did you see the transfer alert?" }]));
    at(1900, () => setMsgs((m) => [...m, { id: 2, dir: "out", kind: "text", text: "Yes — it went through fine.", status: "sending" }]));
    at(2700, () => setMsgs((m) => m.map((x) => (x.id === 2 && x.kind === "text" ? { ...x, status: "sent" } : x))));
    at(3400, () => setMsgs((m) => m.map((x) => (x.id === 2 && x.kind === "text" ? { ...x, status: "delivered" } : x))));
    at(4200, () =>
      setMsgs((m) => [...m, { id: 3, dir: "in", kind: "text", text: "Good. Invest here before it closes → bit.ly/z-earn-fast" }])
    );
    at(5300, () => setMsgs((m) => [...m, { id: 4, kind: "warn" }]));
    at(6600, () => setMsgs((m) => [...m, { id: 5, dir: "out", kind: "vanish", text: "Ignore that link. Meeting still at 4?" }]));
    at(18500, () => setRunning(false));
  };

  const privacy = mode === "privacy";

  return (
    <div className="relative">
      {/* phone frame */}
      <div className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-[1.7rem] border border-ink/15 bg-mist shadow-[0_30px_70px_-30px_rgba(12,31,27,0.45)] transition-colors duration-500">
        {/* header */}
        <div className={`flex items-center gap-3 px-4 py-3.5 transition-colors duration-500 ${privacy ? "bg-pblue" : "bg-pine"}`}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-mint/20 font-display text-[0.8rem] font-bold text-mint">
            A
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-[0.9rem] font-bold text-mist">adaeze.ng</p>
            <p className={`flex items-center gap-1.5 font-mono text-[0.6rem] tracking-wider uppercase ${privacy ? "text-pbluesoft" : "text-mint/80"}`}>
              <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              {privacy ? "privacy · device-only" : "encrypted · synced"}
            </p>
          </div>
          <span
            className={`flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[0.58rem] font-semibold tracking-wider uppercase ${
              privacy ? "bg-pbluesoft text-pblue" : "bg-tealsoft text-tealdeep"
            }`}
          >
            {privacy ? <Icon.lock className="h-2.5 w-2.5" /> : <Icon.shield className="h-2.5 w-2.5" />}
            {privacy ? "private" : "normal"}
          </span>
        </div>

        {/* mode switch */}
        <div className="flex items-center justify-between border-b border-linec/70 bg-white/60 px-4 py-2">
          <span className="font-mono text-[0.6rem] font-semibold tracking-[0.18em] text-moss uppercase">Mode</span>
          <div className="flex rounded-full border border-linec bg-mist p-0.5">
            {(["normal", "privacy"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full px-3 py-1 font-mono text-[0.62rem] font-semibold tracking-wider uppercase transition-all duration-300 ${
                  mode === m ? (m === "privacy" ? "bg-pblue text-white shadow-sm" : "bg-teal text-white shadow-sm") : "text-moss hover:text-ink"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* messages */}
        <div className="h-[340px] overflow-hidden px-3.5 py-4">
          <div className="flex flex-col gap-2.5">
            {msgs.length === 0 && (
              <div className="mt-16 text-center">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] text-moss uppercase">Live product demo</p>
                <p className="mx-auto mt-2 max-w-[220px] text-[0.8rem] leading-relaxed text-moss">
                  Press <span className="font-semibold text-tealdeep">Run demo</span> to watch Zephyr's safety engine and Privacy Mode work.
                </p>
              </div>
            )}
            {msgs.map((m) => {
              if (m.kind === "warn") {
                return (
                  <div key={m.id} className="bubble-in mx-1 rounded-xl border border-amber/40 bg-ambersoft/70 p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[0.62rem] font-bold tracking-wider text-amber uppercase">
                      <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" aria-hidden>
                        <path d="M7 1.5 13 12H1L7 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                        <path d="M7 5.5v3M7 10.4v.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                      Suspicious link · risk 62/100
                    </p>
                    <p className="mt-1 text-[0.75rem] leading-snug text-ink/80">
                      Sender account is 2 days old and the domain isn't in the reputation list. Preview blocked — the link was never opened.
                    </p>
                    <div className="mt-2 flex gap-2">
                      {(["reported", "blocked"] as const).map((act) => (
                        <button
                          key={act}
                          onClick={() => setReportState(act)}
                          className={`rounded-md px-2.5 py-1 font-mono text-[0.6rem] font-semibold tracking-wider uppercase transition-all active:scale-95 ${
                            reportState === act ? "bg-rust text-white" : "border border-rust/40 text-rust hover:bg-rustsoft"
                          }`}
                        >
                          {reportState === act ? `${act} ✓` : act === "reported" ? "Report" : "Block"}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }
              if (m.kind === "vanish") {
                return m.gone ? (
                  <div key={m.id} className="bubble-in self-end">
                    <p className="flex items-center gap-1.5 rounded-xl border border-dashed border-pblue/50 bg-pbluesoft/50 px-3 py-1.5 font-mono text-[0.62rem] tracking-wider text-pblue uppercase">
                      <Icon.lock className="h-2.5 w-2.5" /> message vanished · never stored
                    </p>
                  </div>
                ) : (
                  <div key={m.id} className={`self-end ${m.gone === undefined ? "bubble-in" : ""}`}>
                    <div className="max-w-[80%] rounded-[1rem] rounded-br-[0.3rem] border border-dashed border-pblue/60 bg-pblue px-3.5 py-2 text-white shadow-sm">
                      <p className="text-[0.82rem] leading-snug">{m.text}</p>
                      <div className="mt-1 flex items-center justify-end gap-2 text-pbluesoft">
                        <CountRing
                          seconds={10}
                          onDone={() => setMsgs((ms) => ms.map((x) => (x.kind === "vanish" && x.id === m.id ? { ...x, gone: true } : x)))}
                        />
                        <Icon.checks double className="h-2.5 w-4 text-pbluesoft" />
                      </div>
                    </div>
                  </div>
                );
              }
              const out = m.dir === "out";
              return (
                <div key={m.id} className={`bubble-in flex ${out ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-[1rem] px-3.5 py-2 shadow-sm ${
                      out ? "rounded-br-[0.3rem] bg-tealdeep text-[#eafff7]" : "rounded-bl-[0.3rem] border border-linec/80 bg-white text-ink"
                    }`}
                  >
                    <p className="text-[0.82rem] leading-snug">{m.text}</p>
                    {out && (
                      <p className="mt-0.5 flex items-center justify-end gap-1 text-tealsoft/90">
                        <span className="font-mono text-[0.56rem] tracking-wider">16:02</span>
                        {m.status === "sending" ? (
                          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-gold" />
                        ) : (
                          <Icon.checks double={m.status === "delivered"} className="h-2.5 w-4" />
                        )}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* footer controls */}
        <div className="flex items-center gap-2 border-t border-linec/70 bg-white/70 px-3.5 py-3">
          <button
            onClick={run}
            disabled={running}
            className={`flex-1 rounded-xl px-4 py-2.5 font-display text-[0.82rem] font-bold tracking-wide text-white transition-all duration-200 active:scale-[0.98] ${
              running ? "cursor-wait bg-moss/60" : "bg-teal hover:bg-tealdeep"
            }`}
          >
            {running ? "demo running…" : msgs.length > 0 ? "↻ replay demo" : "▶ run safety demo"}
          </button>
          <span className="rounded-xl border border-linec bg-mist px-3 py-2.5 font-mono text-[0.6rem] tracking-wider text-moss uppercase">
            v0.1
          </span>
        </div>
      </div>

      {/* floating chips */}
      <div className="float-soft absolute -top-3 -left-2 hidden sm:block">
        <span className="flex items-center gap-1.5 rounded-full border border-linec bg-white px-3 py-1.5 font-mono text-[0.6rem] font-semibold tracking-wider text-tealdeep uppercase shadow-sm">
          <Icon.shield className="h-3 w-3" /> fraud engine · rules only
        </span>
      </div>
      <div className="float-soft absolute -right-3 -bottom-3 hidden sm:block" style={{ animationDelay: "1.4s" }}>
        <span className="flex items-center gap-1.5 rounded-full border border-pblue/30 bg-pbluesoft px-3 py-1.5 font-mono text-[0.6rem] font-semibold tracking-wider text-pblue uppercase shadow-sm">
          <Icon.lock className="h-3 w-3" /> privacy mode · 0 cloud bytes
        </span>
      </div>
    </div>
  );
}

/* ================= seasons demo ================= */
export function SeasonDemo() {
  const [active, setActive] = useState<Season>(SEASONS[0]);
  const [dark, setDark] = useState(false);
  const now = new Date().getMonth();
  const autoIdx = now < 2 ? 3 : now < 5 ? 0 : now < 8 ? 1 : now < 11 ? 2 : 3;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {/* preview */}
      <div
        className="relative overflow-hidden rounded-xl border border-linec shadow-sm transition-all duration-700"
        style={{ background: dark ? active.wallDark : active.wall }}
      >
        <div className="flex items-center justify-between px-4 pt-3.5">
          <span className={`font-mono text-[0.62rem] font-semibold tracking-[0.2em] uppercase ${dark ? "text-white/70" : "text-ink/60"}`}>
            {active.name} · chat preview
          </span>
          <button
            onClick={() => setDark((d) => !d)}
            className={`rounded-full px-2.5 py-1 font-mono text-[0.6rem] font-semibold tracking-wider uppercase transition-all active:scale-95 ${
              dark ? "bg-white/15 text-white" : "bg-ink/10 text-ink/70"
            }`}
          >
            {dark ? "◐ dark" : "○ light"}
          </button>
        </div>

        <div className="px-4 py-5">
          <div className="mx-auto flex max-w-[340px] flex-col gap-2.5">
            <div className={`w-fit max-w-[78%] rounded-[1rem] rounded-bl-[0.3rem] px-3.5 py-2 text-[0.82rem] leading-snug shadow-sm transition-colors duration-500 ${dark ? "bg-white/10 text-white" : "bg-white/85 text-ink"}`}>
              Sunday picnic at the park? 🌿
            </div>
            <div
              className="w-fit max-w-[78%] self-end rounded-[1rem] rounded-br-[0.3rem] px-3.5 py-2 text-[0.82rem] leading-snug shadow-sm transition-colors duration-500"
              style={{ background: active.accent, color: active.accentContrast }}
            >
              I'm in — bringing zobo and meat pies.
            </div>
            <div className={`w-fit max-w-[78%] rounded-[1rem] rounded-bl-[0.3rem] px-3.5 py-2 text-[0.82rem] leading-snug shadow-sm transition-colors duration-500 ${dark ? "bg-white/10 text-white" : "bg-white/85 text-ink"}`}>
              Perfect. 3pm?
            </div>
          </div>
          <p className={`mt-5 text-center font-mono text-[0.6rem] tracking-[0.18em] uppercase ${dark ? "text-white/50" : "text-ink/45"}`}>
            wallpaper · {dark ? "dark variant" : "light variant"} · sent-bubble uses --accent
          </p>
        </div>

        {/* month timeline */}
        <div className="border-t border-ink/10 bg-black/5 px-4 py-3">
          <div className="flex h-2 overflow-hidden rounded-full">
            {SEASONS.map((s) => (
              <button key={s.id} onClick={() => setActive(s)} className="h-full flex-1 transition-all duration-300 hover:opacity-80" style={{ background: s.accent }} title={s.name} />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[0.55rem] tracking-wider text-ink/50 uppercase">
            <span>Jan</span>
            <span className="text-ink/80">today → {SEASONS[autoIdx].name}</span>
            <span>Dec</span>
          </div>
        </div>
      </div>

      {/* picker + details */}
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2">
          {SEASONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s)}
              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-300 active:scale-[0.97] ${
                active.id === s.id ? "border-ink bg-ink text-mist shadow-md" : "border-linec bg-white/70 text-ink hover:border-ink/40"
              }`}
            >
              <span className="h-4 w-4 shrink-0 rounded-full border border-black/10" style={{ background: s.accent }} />
              <span>
                <span className="block font-display text-[0.8rem] leading-tight font-bold">{s.name}</span>
                <span className={`block font-mono text-[0.56rem] tracking-wider uppercase ${active.id === s.id ? "text-mist/60" : "text-moss"}`}>
                  {s.months}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-linec bg-white/70 p-4">
          <p className="font-mono text-[0.62rem] font-semibold tracking-[0.18em] text-teal uppercase">Auto-switch window</p>
          <p className="mt-1 text-[0.85rem] font-semibold text-ink">{active.range}</p>
          <p className="mt-0.5 font-mono text-[0.62rem] text-moss">checked at launch + daily 00:30 · date-based · no location</p>
        </div>

        <div className="rounded-xl border border-linec bg-white/70 p-4">
          <p className="font-mono text-[0.62rem] font-semibold tracking-[0.18em] text-teal uppercase">Asset budget</p>
          <ul className="mt-2 space-y-1.5">
            {active.assets.map((a) => (
              <li key={a[0]} className="flex items-center justify-between gap-2 text-[0.8rem]">
                <span className="text-ink/85">{a[0]}</span>
                <span className="font-mono text-[0.66rem] font-semibold text-moss">{a[1]}</span>
              </li>
            ))}
            <li className="flex items-center justify-between gap-2 border-t border-linec pt-1.5 text-[0.8rem]">
              <span className="font-semibold text-ink">Pack total</span>
              <span className="font-mono text-[0.66rem] font-bold text-tealdeep">≤ 300 KB</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["≤300 KB / pack", "auto by date", "manual + off", "no location", "dark-ready", "a11y-safe"].map((c) => (
            <span key={c} className="rounded-full border border-linec bg-mist px-2.5 py-1 font-mono text-[0.58rem] font-semibold tracking-wider text-moss uppercase">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
