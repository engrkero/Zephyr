import { useState } from "react";
import {
  ASSUMPTIONS,
  MVP_IN,
  MVP_OUT,
  V01,
  STACK,
  STACK_VERDICT,
  ARCH_DIAGRAM,
  ARCH_NOW,
  ARCH_LATER,
  DB_TABLES,
  API_GROUPS,
  API_NOTES,
  SECURITY,
  FRAUD_SIGNALS,
  FRAUD_FORMULA,
  FRAUD_BANDS,
  FRAUD_APPEAL,
  FRAUD_SAFEGUARDS,
  SEASON_RULES,
} from "../lib/data";
import { Reveal, SectionHead, SectionShell, DataTable, Pill, Callout, CopyBlock } from "../components/ui";
import { SeasonDemo } from "../components/demos";

/* ---------- 01 · assumptions ---------- */
export function S1() {
  return (
    <SectionShell id="s1">
      <SectionHead
        num="01"
        kicker="Reality check"
        title="Assumptions"
        lede="Ten things this plan assumes because you are one person with no budget. Each one has an escape hatch, so a wrong assumption costs days — never the project."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {ASSUMPTIONS.map((a, i) => (
          <Reveal key={a.tag} delay={(i % 2) * 90}>
            <div className="group h-full rounded-xl border border-linec bg-white/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/50 hover:shadow-lg hover:shadow-teal/5">
              <div className="flex items-center justify-between gap-2">
                <Pill tone={a.tag === "E2EE HONESTY" ? "pblue" : "teal"}>{a.tag}</Pill>
                <span className="font-mono text-[0.62rem] text-linec transition-colors group-hover:text-teal">A-{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-3 text-[0.86rem] leading-relaxed text-ink/85">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- 02 · mvp scope ---------- */
export function S2() {
  return (
    <SectionShell id="s2" className="border-y border-linec bg-fog/60">
      <SectionHead
        num="02"
        kicker="The contract"
        title="MVP Scope — Version 0.1"
        lede="This section is a contract with yourself. The IN list ships in 30 days. The OUT list is law until Day 30, no matter how tempting."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-xl border border-teal/30 bg-white/80 p-5">
            <p className="flex items-center gap-2 font-mono text-[0.68rem] font-bold tracking-[0.18em] text-tealdeep uppercase">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-teal text-[0.6rem] text-white">✓</span>
              In scope — ships in v0.1
            </p>
            <ul className="mt-4 space-y-2.5">
              {MVP_IN.map((x) => (
                <li key={x} className="flex gap-2.5 text-[0.85rem] leading-snug text-ink/85">
                  <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="h-full rounded-xl border border-rust/25 bg-white/80 p-5">
            <p className="flex items-center gap-2 font-mono text-[0.68rem] font-bold tracking-[0.18em] text-rust uppercase">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rust text-[0.6rem] text-white">✕</span>
              Out of scope — deferred on purpose
            </p>
            <ul className="mt-4 space-y-2.5">
              {MVP_OUT.map((x) => (
                <li key={x} className="flex gap-2.5 text-[0.85rem] leading-snug text-ink/70">
                  <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-rust/70" />
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-lg bg-rustsoft/60 px-3 py-2 text-[0.75rem] text-rust">
              Each deferred feature has a one-line hook in the schema — nothing here needs a rewrite later.
            </p>
          </div>
        </Reveal>
      </div>
      <div className="mt-8">
        <h3 className="font-display mb-3 text-[1.05rem] font-bold text-ink">Version 0.1 feature list</h3>
        <DataTable spec={V01} />
      </div>
    </SectionShell>
  );
}

/* ---------- 03 · tech stack ---------- */
export function S3() {
  return (
    <SectionShell id="s3">
      <SectionHead
        num="03"
        kicker="Free & open-source"
        title="The One Recommended Stack"
        lede="No menu of options — one verdict you can execute today. Difficulty is rated for a solo CS grad, 1 = trivial, 10 = research project."
      />
      <Reveal className="mb-6">
        <Callout tone="teal" title="The verdict">{STACK_VERDICT}</Callout>
      </Reveal>
      <DataTable spec={STACK} monoCols={[3, 4]} />
      <Reveal className="mt-5">
        <p className="text-[0.8rem] leading-relaxed text-moss">
          <span className="font-mono text-[0.66rem] font-semibold tracking-wider text-tealdeep uppercase">Total monthly cost at pilot scale: $0.</span>{" "}
          The first real bill appears only if you pass ~1,000 monthly users — at which point Zephyr has earned it.
        </p>
      </Reveal>
    </SectionShell>
  );
}

/* ---------- 04 · architecture ---------- */
export function S4() {
  return (
    <SectionShell id="s4" dark>
      <SectionHead
        dark
        num="04"
        kicker="One monolith, honest seams"
        title="System Architecture"
        lede="A single deployable unit today, with the seams already drawn where Python, realtime Node, and Go will slot in later — without a rewrite."
      />
      <CopyBlock code={ARCH_DIAGRAM} label="architecture · v0.1 → future" />
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div>
            <p className="font-mono text-[0.68rem] font-bold tracking-[0.2em] text-mint uppercase">How it works now</p>
            <ul className="mt-3 space-y-2.5">
              {ARCH_NOW.map((x) => (
                <li key={x} className="flex gap-2.5 text-[0.85rem] leading-snug text-[#c6ddd3]">
                  <span className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <p className="font-mono text-[0.68rem] font-bold tracking-[0.2em] text-gold uppercase">The upgrade path, in order</p>
            <ul className="mt-3 space-y-2.5">
              {ARCH_LATER.map((x, i) => (
                <li key={x} className="flex gap-2.5 text-[0.85rem] leading-snug text-[#c6ddd3]">
                  <span className="font-mono text-[0.7rem] font-bold text-gold">{i + 1}.</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

/* ---------- 05 · database ---------- */
export function S5() {
  const [tab, setTab] = useState(0);
  const t = DB_TABLES[tab];
  return (
    <SectionShell id="s5" className="border-y border-linec bg-fog/60">
      <SectionHead
        num="05"
        kicker="Postgres, portable, privacy-annotated"
        title="Database Design"
        lede="Twelve tables. Every one carries a privacy note, because in Zephyr the schema is a privacy document. The only table that ever touches message data stores ciphertext."
      />
      <Reveal className="thin-scroll mb-5 flex gap-1.5 overflow-x-auto pb-1">
        {DB_TABLES.map((x, i) => (
          <button
            key={x.name}
            onClick={() => setTab(i)}
            className={`shrink-0 rounded-lg px-3 py-1.5 font-mono text-[0.68rem] font-semibold tracking-wide transition-all duration-200 active:scale-95 ${
              i === tab ? "bg-ink text-mist shadow-md" : "border border-linec bg-white/70 text-moss hover:border-ink/40 hover:text-ink"
            }`}
          >
            {x.name}
          </button>
        ))}
      </Reveal>
      <Reveal key={t.name}>
        <div className="rounded-xl border border-linec bg-white/80 p-5">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-mono text-[1rem] font-bold text-tealdeep">{t.name}</h3>
            <span className="text-[0.8rem] text-moss">{t.purpose}</span>
          </div>
          <div className="mt-3">
            <Callout tone="pblue" title="Privacy note">{t.privacy}</Callout>
          </div>
          <div className="thin-scroll mt-4 overflow-x-auto">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Field</th>
                  <th>Type</th>
                  <th>Purpose / note</th>
                </tr>
              </thead>
              <tbody>
                {t.cols.map((c) => (
                  <tr key={c[0]}>
                    <td className="font-mono text-[0.78rem] font-semibold text-ink">{c[0]}</td>
                    <td className="font-mono text-[0.74rem] whitespace-nowrap text-tealdeep">{c[1]}</td>
                    <td className="text-ink/80">{c[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

/* ---------- 06 · api ---------- */
export function S6() {
  return (
    <SectionShell id="s6">
      <SectionHead
        num="06"
        kicker="REST · /v1 · rate-limited by default"
        title="API Design"
        lede="Small, boring, versioned. Every route has a rate limit before it has a feature. Long-poll now, WebSocket later — the route shape doesn't change."
      />
      <div className="space-y-6">
        {API_GROUPS.map((g, gi) => (
          <Reveal key={g.group} delay={(gi % 2) * 80}>
            <div>
              <h3 className="font-display mb-2.5 flex items-center gap-2.5 text-[1rem] font-bold text-ink">
                <span className="font-mono text-[0.62rem] font-semibold tracking-widest text-teal">{String(gi + 1).padStart(2, "0")}</span>
                {g.group}
              </h3>
              <DataTable
                spec={{ head: ["Method", "Endpoint", "Purpose", "Rate limit"], rows: g.endpoints.map((e) => [...e]) }}
                monoCols={[0, 1, 3]}
              />
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <Callout tone="teal" title="Global rules">
          <ul className="space-y-1">
            {API_NOTES.map((n) => (
              <li key={n}>• {n}</li>
            ))}
          </ul>
        </Callout>
      </Reveal>
    </SectionShell>
  );
}

/* ---------- 07 · security ---------- */
export function S7() {
  return (
    <SectionShell id="s7" dark>
      <SectionHead
        dark
        num="07"
        kicker="Proven primitives only"
        title="Security Implementation"
        lede="Nothing invented here — Argon2id, AES-256-GCM, TLS 1.3, hashed session tokens, and an audit log that can't quietly rewrite history."
      />
      <div className="grid gap-3.5 md:grid-cols-2">
        {SECURITY.map((s, i) => (
          <Reveal key={s.title} delay={(i % 2) * 90}>
            <div className="group h-full rounded-xl border border-mint/15 bg-pine2/70 p-5 transition-all duration-300 hover:border-mint/40">
              <p className="font-display flex items-center gap-2.5 text-[0.95rem] font-bold text-mist">
                <span className="font-mono text-[0.62rem] font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </p>
              <ul className="mt-3 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[0.82rem] leading-snug text-[#b9d2c7]">
                    <span className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-mint/70" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- 08 · fraud engine ---------- */
export function S8() {
  return (
    <SectionShell id="s8" className="border-y border-linec bg-fog/60">
      <SectionHead
        num="08"
        kicker="Rules today · ML someday · never content"
        title="Privacy-Preserving Fraud Engine"
        lede="Nigerian scammers are fast and professional — Zephyr must defend users from day one. It does so with metadata only: counters, timestamps, and one-way hashes. It never reads a single message."
      />
      <h3 className="font-display mb-3 text-[1.05rem] font-bold text-ink">Signals & weights</h3>
      <DataTable spec={FRAUD_SIGNALS} monoCols={[2]} />
      <Reveal className="mt-6">
        <div className="rounded-xl border border-ink/15 bg-pine px-5 py-4">
          <p className="font-mono text-[0.62rem] font-semibold tracking-[0.2em] text-mint uppercase">Risk formula</p>
          <p className="codeblock mt-2 text-[0.85rem] text-gold">{FRAUD_FORMULA}</p>
        </div>
      </Reveal>
      <h3 className="font-display mt-8 mb-3 text-[1.05rem] font-bold text-ink">Bands, actions & user-visible warnings</h3>
      <DataTable spec={FRAUD_BANDS} monoCols={[1]} />
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Reveal>
          <Callout tone="amber" title="Appeal process">
            <ul className="space-y-1">
              {FRAUD_APPEAL.map((a) => (
                <li key={a}>• {a}</li>
              ))}
            </ul>
          </Callout>
        </Reveal>
        <Reveal delay={100}>
          <Callout tone="pblue" title="Privacy safeguards">
            <ul className="space-y-1">
              {FRAUD_SAFEGUARDS.map((a) => (
                <li key={a}>• {a}</li>
              ))}
            </ul>
          </Callout>
        </Reveal>
      </div>
    </SectionShell>
  );
}

/* ---------- 09 · seasons ---------- */
export function S9() {
  return (
    <SectionShell id="s9">
      <SectionHead
        num="09"
        kicker="Google-style seasonal design · ≤300 KB per pack"
        title="Zephyr Seasons"
        lede="Four packs, five tokens each, zero location permissions. Switch the preview below — this is the exact theming contract the app implements."
      />
      <Reveal>
        <SeasonDemo />
      </Reveal>
      <div className="mt-8">
        <h3 className="font-display mb-3 text-[1.05rem] font-bold text-ink">Implementation rules</h3>
        <div className="grid gap-2.5 md:grid-cols-2">
          {SEASON_RULES.map((r, i) => (
            <Reveal key={r.slice(0, 24)} delay={(i % 2) * 80}>
              <div className="flex h-full gap-3 rounded-xl border border-linec bg-white/70 p-4">
                <span className="font-mono text-[0.68rem] font-bold text-teal">R{String(i + 1).padStart(2, "0")}</span>
                <p className="text-[0.83rem] leading-relaxed text-ink/85">{r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
