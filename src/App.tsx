import { useEffect, useState } from "react";
import { SECTIONS, buildMarkdown } from "./lib/data";
import { ChatDemo } from "./components/demos";
import { Reveal, Stat, Pill } from "./components/ui";
import { S1, S2, S3, S4, S5, S6, S7, S8, S9 } from "./sections/PartA";
import { S10, S11, S12, S13, S14, S15, S16, S17, S18 } from "./sections/PartB";

/* ---------- ambient background ---------- */
function Ambient() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <div className="absolute inset-0" style={{ background: "radial-gradient(900px 500px at 85% -5%, rgba(14,124,102,0.10), transparent 60%), radial-gradient(700px 420px at -10% 30%, rgba(35,87,126,0.08), transparent 60%), radial-gradient(800px 600px at 60% 110%, rgba(183,121,31,0.06), transparent 60%)" }} />
        <svg className="absolute inset-0 h-full w-full opacity-[0.16]" preserveAspectRatio="none" viewBox="0 0 1440 900" fill="none">
          <path className="wind-line" d="M-40 130 C 260 90, 420 200, 720 150 S 1200 60, 1500 140" stroke="#0e7c66" strokeWidth="1.3" />
          <path className="wind-line slow" d="M-40 320 C 300 260, 500 380, 820 320 S 1260 240, 1500 330" stroke="#23577e" strokeWidth="1.1" />
          <path className="wind-line" d="M-40 560 C 240 520, 520 640, 860 570 S 1240 480, 1500 580" stroke="#0e7c66" strokeWidth="1.2" style={{ animationDelay: "-8s" }} />
          <path className="wind-line slow" d="M-40 780 C 320 720, 560 850, 900 780 S 1280 700, 1500 800" stroke="#b7791f" strokeWidth="1" style={{ animationDelay: "-15s" }} />
        </svg>
      </div>
      <div className="grain" aria-hidden />
    </>
  );
}

/* ---------- wordmark ---------- */
function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden>
        <rect x="1" y="1" width="26" height="26" rx="7" fill="#0c1f1b" />
        <path d="M7 10.5h11M7 14h14M7 17.5h8" stroke="#7fd6bf" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M19.5 16.5c1.8 0 2.6-1 2.6-2.5S21.3 11.5 19.5 11.5" stroke="#e4b45b" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[1.05rem] font-extrabold tracking-[0.08em] text-ink">ZEPHYR</span>
    </span>
  );
}

/* ---------- scroll spy ---------- */
function useScrollSpy() {
  const [active, setActive] = useState<string>("s1");
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

/* ---------- markdown export ---------- */
function useMarkdownCopy() {
  const [state, setState] = useState<"idle" | "copied">("idle");
  const copy = async () => {
    const md = buildMarkdown();
    try {
      await navigator.clipboard.writeText(md);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = md;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setState("copied");
    window.setTimeout(() => setState("idle"), 2000);
  };
  return { state, copy };
}

/* ---------- cover ---------- */
function Cover() {
  return (
    <header className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 sm:pt-14">
      {/* dossier meta strip */}
      <Reveal>
        <div className="flex flex-wrap items-center gap-2 border-y border-ink/15 py-2.5">
          {["Founding blueprint", "Rev 0.1", "Solo builder", "₦0 budget", "Android-first", "Privacy by design"].map((m, i) => (
            <span key={m} className="flex items-center gap-2 font-mono text-[0.62rem] font-semibold tracking-[0.18em] text-moss uppercase">
              {m}
              {i < 5 && <span className="h-1 w-1 rounded-full bg-teal/60" />}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div>
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[0.68rem] font-semibold tracking-[0.24em] text-teal uppercase">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-teal" />
              Hybrid privacy-preserving communication framework
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display mt-4 text-[3.4rem] leading-[0.92] font-extrabold tracking-tight text-ink sm:text-[4.8rem]">
              ZEPH<span className="text-teal">Y</span>R
              <span className="mt-2 block text-[1.05rem] font-bold tracking-[0.3em] text-moss uppercase sm:text-[1.2rem]">
                Plan · Design · Build
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ink/80">
              The complete founding blueprint for a private, anti-scam messenger with seasonal soul — scoped ruthlessly for{" "}
              <strong className="font-semibold text-ink">one developer, zero budget, and Nigerian network reality</strong>. Eighteen sections,
              one 30-day contract, and the exact commands to start today.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-6 flex flex-wrap gap-2">
              <Pill tone="pblue">MVP ≠ E2EE — labeled honestly</Pill>
              <Pill tone="teal">TLS 1.3 + AES-256 at rest</Pill>
              <Pill tone="amber">Fraud engine reads metadata only</Pill>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              <Stat value="18" label="sections" />
              <Stat value="30" label="day contract" accent />
              <Stat value="$0" label="infra cost" />
              <Stat value="12" label="db tables" accent />
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#s2"
                className="rounded-xl bg-teal px-5 py-2.5 font-display text-[0.85rem] font-bold text-white shadow-lg shadow-teal/20 transition-all duration-200 hover:bg-tealdeep hover:shadow-teal/30 active:scale-[0.97]"
              >
                Start with the scope ↓
              </a>
              <a
                href="#s14"
                className="rounded-xl border border-ink/20 bg-white/60 px-5 py-2.5 font-display text-[0.85rem] font-bold text-ink transition-all duration-200 hover:border-ink/50 active:scale-[0.97]"
              >
                Jump to code →
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <ChatDemo />
        </Reveal>
      </div>
    </header>
  );
}

/* ---------- shell ---------- */
export default function App() {
  const active = useScrollSpy();
  const { state, copy } = useMarkdownCopy();

  return (
    <div className="relative min-h-screen">
      <Ambient />

      {/* top bar */}
      <div className="sticky top-0 z-30 border-b border-ink/10 bg-mist/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Wordmark />
          <p className="hidden font-mono text-[0.62rem] font-semibold tracking-[0.2em] text-moss uppercase md:block">
            Founding blueprint · rev 0.1
          </p>
          <button
            onClick={copy}
            className={`rounded-lg px-3.5 py-2 font-mono text-[0.64rem] font-bold tracking-wider uppercase transition-all duration-200 active:scale-95 ${
              state === "copied" ? "bg-teal text-white" : "border border-ink/20 bg-white/70 text-ink hover:border-teal hover:text-tealdeep"
            }`}
          >
            {state === "copied" ? "markdown copied ✓" : "⤓ copy full markdown"}
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl gap-10 px-5 sm:px-8">
        {/* sidebar */}
        <aside className="thin-scroll sticky top-[76px] hidden max-h-[calc(100vh-100px)] w-44 shrink-0 self-start overflow-y-auto py-10 lg:block">
          <p className="mb-3 font-mono text-[0.6rem] font-semibold tracking-[0.22em] text-moss uppercase">Index</p>
          <nav className="space-y-0.5 border-l border-ink/10">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`-ml-px flex items-baseline gap-2 border-l-2 py-[5px] pl-3 transition-all duration-200 ${
                  active === s.id ? "border-teal text-tealdeep" : "border-transparent text-moss hover:border-linec hover:text-ink"
                }`}
              >
                <span className="font-mono text-[0.58rem] font-semibold tracking-wider opacity-70">{s.num}</span>
                <span className={`text-[0.76rem] leading-tight ${active === s.id ? "font-bold" : "font-medium"}`}>{s.label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-6 rounded-xl border border-linec bg-white/60 p-3">
            <p className="font-mono text-[0.58rem] font-semibold tracking-[0.18em] text-tealdeep uppercase">Status</p>
            <p className="mt-1 flex items-center gap-1.5 text-[0.72rem] font-semibold text-ink">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-teal" />
              Plan ready · Day 1 pending
            </p>
          </div>
        </aside>

        {/* main */}
        <main className="min-w-0 flex-1">
          {/* mobile section chips */}
          <div className="thin-scroll sticky top-[57px] z-20 -mx-5 flex gap-1.5 overflow-x-auto border-b border-ink/10 bg-mist/90 px-5 py-2 backdrop-blur-md lg:hidden">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`shrink-0 rounded-full px-3 py-1 font-mono text-[0.6rem] font-semibold tracking-wider uppercase transition-colors ${
                  active === s.id ? "bg-ink text-mist" : "border border-linec bg-white/70 text-moss"
                }`}
              >
                {s.num} {s.label}
              </a>
            ))}
          </div>

          <Cover />

          <div className="relative">
            <S1 />
            <S2 />
            <S3 />
            <S4 />
            <S5 />
            <S6 />
            <S7 />
            <S8 />
            <S9 />
            <S10 />
            <S11 />
            <S12 />
            <S13 />
            <S14 />
            <S15 />
            <S16 />
            <S17 />
            <S18 />
          </div>

          {/* footer */}
          <footer className="relative z-10 border-t border-ink/10 py-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <Wordmark />
                <p className="mt-2 max-w-sm text-[0.78rem] leading-relaxed text-moss">
                  A hybrid privacy-preserving communication framework — adaptive steganography and ML are on the roadmap; honesty about today's
                  crypto is the foundation.
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-[0.62rem] font-semibold tracking-[0.2em] text-moss uppercase">Roadmap anchors</p>
                <div className="mt-2 flex flex-wrap gap-1.5 sm:justify-end">
                  {["v0.2 · WebSocket realtime", "v0.3 · libsignal E2EE", "v0.4 · Python ML fraud", "v0.5 · Go media + mesh"].map((r) => (
                    <span key={r} className="rounded-full border border-linec bg-white/60 px-2.5 py-1 font-mono text-[0.58rem] font-semibold tracking-wider text-moss">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-8 border-t border-ink/10 pt-5 font-mono text-[0.6rem] tracking-[0.18em] text-moss/80 uppercase">
              Zephyr founding blueprint · drafted for a solo builder in Nigeria · free & open-source stack · privacy is the product
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
