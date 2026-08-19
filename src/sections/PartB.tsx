import { useState } from "react";
import {
  SCREENS,
  DS_COLORS,
  DS_TYPE,
  DS_COMPONENTS,
  PLAN,
  REPO_TREE,
  SCAFFOLD,
  TESTS,
  RISKS,
  NOT_TO_DO,
  NEXT_STEPS,
  CODEGEN_PROMPT,
} from "../lib/data";
import { Reveal, SectionHead, SectionShell, DataTable, Callout, CopyBlock, Checklist } from "../components/ui";

/* ---------- 10 · screens ---------- */
export function S10() {
  return (
    <SectionShell id="s10">
      <SectionHead
        num="10"
        kicker="17 screens · no more"
        title="Mobile App Screens"
        lede="The complete screen inventory for v0.1. If a screen isn't on this list, it doesn't get built this month."
      />
      <DataTable spec={SCREENS} monoCols={[0]} />
    </SectionShell>
  );
}

/* ---------- 11 · design system ---------- */
export function S11() {
  return (
    <SectionShell id="s11" className="border-y border-linec bg-fog/60">
      <SectionHead
        num="11"
        kicker="Tokens the seasons can safely override"
        title="UI/UX Design System"
        lede="Zephyr reads like a security tool and feels like a breeze: Plex body text, mono for anything machine-generated, teal for trust, blue for privacy, amber and rust strictly for warnings."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="font-display mb-3 text-[1.05rem] font-bold text-ink">Color tokens</h3>
          <Reveal>
            <div className="overflow-hidden rounded-xl border border-linec bg-white/70">
              {DS_COLORS.rows.map((r) => (
                <div key={r[0]} className="flex items-center gap-3 border-b border-linec/70 px-4 py-2.5 transition-colors last:border-b-0 hover:bg-tealsoft/30">
                  <span
                    className="h-8 w-8 shrink-0 rounded-lg border border-ink/10 shadow-inner"
                    style={{ background: r[1].includes("#") ? r[1] : `linear-gradient(120deg,#4e8f4b,#d9962b,#b05a2a,#5e8fbf)` }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[0.74rem] font-bold text-ink">{r[0]}</p>
                    <p className="truncate text-[0.75rem] text-moss">{r[2]}</p>
                  </div>
                  <span className="font-mono text-[0.66rem] font-semibold text-tealdeep">{r[1].includes("#") ? r[1] : "4 tokens"}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="font-display mb-3 text-[1.05rem] font-bold text-ink">Typography</h3>
            <DataTable spec={DS_TYPE} />
          </div>
          <Reveal>
            <div className="rounded-xl border border-linec bg-white/70 p-5">
              <p className="font-mono text-[0.62rem] font-semibold tracking-[0.18em] text-teal uppercase">Type specimen</p>
              <p className="font-display mt-2 text-[1.6rem] leading-tight font-extrabold text-ink">Privacy is the product.</p>
              <p className="mt-1 text-[0.9rem] text-ink/80">Body — IBM Plex Sans carries every conversation and setting.</p>
              <p className="mt-1 font-mono text-[0.7rem] tracking-wider text-moss uppercase">mono · 16:02 · delivered · risk 12/100</p>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-8">
        <h3 className="font-display mb-3 text-[1.05rem] font-bold text-ink">Component rules</h3>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {DS_COMPONENTS.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 80}>
              <div className="h-full rounded-xl border border-linec bg-white/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/50">
                <p className="font-mono text-[0.64rem] font-bold tracking-[0.16em] text-tealdeep uppercase">{c.name}</p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/85">{c.spec}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ---------- 12 · 30-day plan ---------- */
export function S12() {
  const [week, setWeek] = useState(0);
  const w = PLAN[week];
  return (
    <SectionShell id="s12" dark>
      <SectionHead
        dark
        num="12"
        kicker="90 hours · one buffer day per week"
        title="The 30-Day Build Plan"
        lede="Every task is sized for one person and one evening. “Done means” is the contract — a day isn't over when the code is written, it's over when the proof exists."
      />
      <Reveal className="mb-6 flex flex-wrap gap-2">
        {PLAN.map((p, i) => (
          <button
            key={p.label}
            onClick={() => setWeek(i)}
            className={`rounded-lg px-4 py-2 font-mono text-[0.7rem] font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 ${
              i === week ? "bg-mint text-pine shadow-lg shadow-mint/20" : "border border-mint/25 text-mint/80 hover:border-mint/60 hover:text-mint"
            }`}
          >
            {p.label}
          </button>
        ))}
      </Reveal>
      <Reveal key={w.label}>
        <div className="rounded-xl border border-mint/20 bg-pine2/60 p-5">
          <p className="font-display text-[1.15rem] font-bold text-mist">{w.focus}</p>
          <div className="mt-5 space-y-0">
            {w.days.map((d, i) => (
              <div key={d[0]} className="group relative flex gap-4 pb-5 last:pb-0">
                {i < w.days.length - 1 && <span className="absolute top-6 left-[7px] h-full w-px bg-mint/20" />}
                <span className={`relative mt-1.5 h-[15px] w-[15px] shrink-0 rounded-full border-2 ${i === 6 ? "border-gold bg-gold/20" : "border-mint bg-pine group-hover:bg-mint/30"} transition-colors`} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className={`font-mono text-[0.68rem] font-bold tracking-wider uppercase ${i === 6 ? "text-gold" : "text-mint"}`}>{d[0]}</span>
                    {i === 6 && <span className="rounded-full bg-gold/15 px-2 py-0.5 font-mono text-[0.56rem] font-semibold tracking-wider text-gold uppercase">buffer</span>}
                  </div>
                  <p className="mt-1 text-[0.88rem] leading-snug text-[#dcece4]">{d[1]}</p>
                  <p className="mt-1 font-mono text-[0.66rem] text-[#8fb3a5]">
                    <span className="text-gold/80">done means →</span> {d[2]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

/* ---------- 13 · repo ---------- */
export function S13() {
  return (
    <SectionShell id="s13" className="border-y border-linec bg-fog/60">
      <SectionHead
        num="13"
        kicker="Monorepo · two apps · shared truth"
        title="Repository Structure"
        lede="One repo, clear borders. docs/ holds this blueprint; security/ holds the threat model you write on Day 1 and update whenever you touch crypto."
      />
      <CopyBlock code={REPO_TREE} label="zephyr/ · monorepo" />
    </SectionShell>
  );
}

/* ---------- 14 · scaffold ---------- */
export function S14() {
  return (
    <SectionShell id="s14">
      <SectionHead
        num="14"
        kicker="Copy, paste, verify — in order"
        title="First Code Scaffold"
        lede="Eight steps from zero to a phone talking to your own Postgres. Run them in order and verify each output before moving on."
      />
      <div className="space-y-5">
        {SCAFFOLD.map((s) => (
          <div key={s.title}>
            <Reveal className="mb-2">
              <h3 className="font-display text-[0.98rem] font-bold text-ink">{s.title}</h3>
              {s.note && <p className="mt-1 max-w-3xl text-[0.8rem] leading-relaxed text-moss">{s.note}</p>}
            </Reveal>
            <CopyBlock code={s.cmd} label={s.title.split("·")[1]?.trim() ?? "terminal"} />
          </div>
        ))}
      </div>
      <Reveal className="mt-6">
        <Callout tone="amber" title="Verification gate">
          After step 6, open the Neon SQL editor and confirm: one row in <span className="font-mono text-[0.78rem]">users</span>, one in{" "}
          <span className="font-mono text-[0.78rem]">audit_logs</span> whose <span className="font-mono text-[0.78rem]">row_hash</span> verifies, and{" "}
          <span className="font-mono text-[0.78rem]">password_hash</span> starting with <span className="font-mono text-[0.78rem]">$argon2id$</span>. That is your Day 1–3 done.
        </Callout>
      </Reveal>
    </SectionShell>
  );
}

/* ---------- 15 · testing ---------- */
export function S15() {
  return (
    <SectionShell id="s15" className="border-y border-linec bg-fog/60">
      <SectionHead
        num="15"
        kicker="Tick as you go — progress is saved locally"
        title="Testing Plan"
        lede="The Day-27 gate: every box below, on a real phone, on a real Nigerian network. This checklist remembers your progress in your browser."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {TESTS.map((t, i) => (
          <Reveal key={t.group} delay={(i % 4) * 70}>
            <Checklist group={t.group} items={t.items} storageKey={`zephyr-test-${t.group.toLowerCase().replace(/[^a-z]+/g, "-")}`} />
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- 16 · risks ---------- */
export function S16() {
  return (
    <SectionShell id="s16">
      <SectionHead
        num="16"
        kicker="Pessimism, scheduled"
        title="Risks & Warnings"
        lede="Ten things most likely to kill Zephyr — ranked honestly, each with a mitigation that fits a solo builder's budget."
      />
      <DataTable spec={RISKS} monoCols={[1, 2]} />
    </SectionShell>
  );
}

/* ---------- 17 · what not to do ---------- */
export function S17() {
  return (
    <SectionShell id="s17" dark>
      <SectionHead
        dark
        num="17"
        kicker="Print this · tape it to the monitor"
        title="What Not To Do"
        lede="Solo projects rarely die from lack of skill. They die from eleven very specific mistakes — all of them preventable."
      />
      <div className="grid gap-2.5 md:grid-cols-2">
        {NOT_TO_DO.map((x, i) => (
          <Reveal key={x} delay={(i % 2) * 70}>
            <div className="flex h-full items-start gap-3 rounded-xl border border-rust/25 bg-pine2/70 p-4 transition-colors duration-300 hover:border-rust/60">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rust/20 font-mono text-[0.62rem] font-bold text-[#e79a92]">✕</span>
              <p className="text-[0.85rem] leading-snug text-[#d8e7df]">{x}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- 18 · next action ---------- */
export function S18() {
  return (
    <SectionShell id="s18" className="border-t border-linec bg-fog/60">
      <SectionHead
        num="18"
        kicker="Stop reading · start typing"
        title="Next Action"
        lede="The plan is complete. The only thing that matters now is the next 90 minutes — and the prompt that makes your AI pair-programmer build the exact backend this blueprint specifies."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {NEXT_STEPS.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <div className="h-full rounded-xl border border-linec bg-white/80 p-5">
              <p className="font-mono text-[0.66rem] font-bold tracking-[0.2em] text-teal uppercase">{s.title}</p>
              <ol className="mt-3 space-y-2.5">
                {s.items.map((it, j) => (
                  <li key={it} className="flex gap-3 text-[0.86rem] leading-snug text-ink/85">
                    <span className="font-mono text-[0.72rem] font-bold text-tealdeep">{j + 1}.</span>
                    {it}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-8">
        <Reveal className="mb-2">
          <h3 className="font-display text-[1.05rem] font-bold text-ink">The code-generation prompt</h3>
          <p className="mt-1 max-w-3xl text-[0.83rem] leading-relaxed text-moss">
            Paste this into your AI coding assistant. It encodes every hard constraint from this blueprint — crypto choices, rate limits, the fraud
            formula, and the things it must never do. Review every file it writes before running anything.
          </p>
        </Reveal>
        <CopyBlock code={CODEGEN_PROMPT} label="prompt · zephyr backend v0.1" />
      </div>
      <Reveal className="mt-10">
        <div className="rounded-xl border border-teal/30 bg-tealsoft/50 p-6 text-center">
          <p className="font-display text-[1.3rem] font-extrabold text-tealdeep">Day 1 starts now. See you at Day 30, Ada. 🇳🇬</p>
          <p className="mt-1.5 font-mono text-[0.68rem] tracking-[0.2em] text-tealdeep/70 uppercase">zephyr · private by design · built in nigeria</p>
        </div>
      </Reveal>
    </SectionShell>
  );
}
