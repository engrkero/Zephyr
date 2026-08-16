/* ============================================================
   ZEPHYR FOUNDING BLUEPRINT — all plan content lives here.
   One source of truth: rendered by the site AND exported
   as Markdown via buildMarkdown().
   ============================================================ */

export type Row = string[];
export interface TableSpec {
  head: Row;
  rows: Row[];
}

/* ---------------- NAV ---------------- */
export const SECTIONS = [
  { id: "s1", num: "01", label: "Assumptions" },
  { id: "s2", num: "02", label: "MVP Scope" },
  { id: "s3", num: "03", label: "Tech Stack" },
  { id: "s4", num: "04", label: "Architecture" },
  { id: "s5", num: "05", label: "Database Design" },
  { id: "s6", num: "06", label: "API Design" },
  { id: "s7", num: "07", label: "Security" },
  { id: "s8", num: "08", label: "Fraud Engine" },
  { id: "s9", num: "09", label: "Zephyr Seasons" },
  { id: "s10", num: "10", label: "App Screens" },
  { id: "s11", num: "11", label: "Design System" },
  { id: "s12", num: "12", label: "30-Day Plan" },
  { id: "s13", num: "13", label: "Repository" },
  { id: "s14", num: "14", label: "First Scaffold" },
  { id: "s15", num: "15", label: "Testing Plan" },
  { id: "s16", num: "16", label: "Risks" },
  { id: "s17", num: "17", label: "What Not To Do" },
  { id: "s18", num: "18", label: "Next Action" },
] as const;

/* ---------------- 1 · ASSUMPTIONS ---------------- */
export const ASSUMPTIONS = [
  {
    tag: "TIME",
    text: "You have 2–4 focused hours per day plus weekends — roughly 90 hours over 30 days. The plan is priced for that, with one buffer day per week.",
  },
  {
    tag: "MONEY",
    text: "Budget is ₦0. Every recommended service has a usable free tier. The only likely cost for the next 12 months is a ~$10/year domain when you want Cloudflare WAF in front of the API.",
  },
  {
    tag: "DEVICES",
    text: "You have one Android phone and one laptop. MVP is Android-only. iOS comes free later because Flutter is cross-platform — but it is not tested or promised in v0.1.",
  },
  {
    tag: "SKILLS",
    text: "You know some JavaScript and can learn basic Dart. If Dart becomes a wall by Day 12, the escape hatch is React Native (Expo) — the backend and database stay exactly the same.",
  },
  {
    tag: "USERS",
    text: "Pilot target: 10–50 real testers who sideload an APK from GitHub Releases. The Play Store (one-time $25) is post-MVP, after real usage data exists.",
  },
  {
    tag: "NETWORK",
    text: "Testers are mostly on Nigerian MTN/Airtel 3G/4G with data caps. Every feature must survive ~400 ms latency, dropouts, and expensive megabytes. Images compress to ≤300 KB before upload.",
  },
  {
    tag: "E2EE HONESTY",
    text: "True end-to-end encryption (X3DH + Double Ratchet) is too complex to implement safely in 30 days solo. The MVP ships “encrypted in transit (TLS 1.3) + encrypted at rest (AES-256-GCM)” and says exactly that in the UI. Roadmap item #1 is real E2EE via libsignal — never homemade crypto.",
  },
  {
    tag: "SCALE",
    text: "The architecture comfortably serves ~1,000 monthly active users on free tiers. Growth beyond that follows the documented upgrade path (paid Postgres → Node realtime → Go media).",
  },
  {
    tag: "INFRA",
    text: "Free hosting cold-starts after inactivity (Render sleeps). Accepted for the pilot; a free 5-minute keep-alive cron is part of Day 5, not an afterthought.",
  },
  {
    tag: "SCOPE",
    text: "Everything on the deferred list — mesh networking, calls, groups, Time Capsule, ML scoring, steganography, stickers, rankings — is out of scope. Each gets a one-line hook in the schema so it can be added without a rewrite.",
  },
];

/* ---------------- 2 · MVP SCOPE ---------------- */
export const MVP_IN = [
  "Signup/login with username + password — no phone number, email optional later",
  "Profile: username, display name, picture, personal QR code",
  "Contacts: add by username or QR, requests inbox, block, report",
  "1-to-1 chat: text, compressed images, voice notes, reply, edit, delete-for-me / delete-for-everyone",
  "Message status: sending → sent → delivered → read (read receipts optional per user)",
  "Normal Mode vs Privacy Mode toggle — Privacy stores content locally only, with an explicit “not recoverable if device is lost” warning",
  "Disappearing messages: 5 s, 10 s, 30 s, 1 m, 5 m, 1 h, 24 h + smart timer by message length; timer starts on view; Privacy Mode defaults to disappearing",
  "Safety layer: stranger messages land as requests, NEW-account badges, suspicious-link warnings, 5 report categories, rule-based risk score",
  "Security layer: Argon2id hashing, TLS 1.3, AES-256 field encryption, rate limits, append-only audit log, security-only device fingerprint, trusted devices, login alerts",
  "Zephyr Seasons: Spring / Summer / Autumn / Winter packs, Auto by date / Manual / Off, no location permission",
  "Settings: dark mode, season mode, notification preview, blocked users, trusted devices, storage manager, safety center",
];

export const MVP_OUT = [
  "Bluetooth / Wi-Fi offline mesh messaging",
  "Voice and video calls (E2E calling needs a signaling + TURN budget)",
  "Group conversations",
  "TIME / Time Capsule social feed and calendar reminders",
  "Sticker maker, custom keyboards, trust rankings",
  "Adaptive steganography and ML fraud models (rules only in v0.1)",
  "Python / Go services, desktop apps, payments, AI assistant",
  "iOS release, Play Store listing, email recovery flow",
];

export const V01: TableSpec = {
  head: ["Area", "Ships in v0.1"],
  rows: [
    ["Identity", "Username signup, Argon2id, sessions, profile, QR add"],
    ["Contacts", "Requests, accept, block, report, username search"],
    ["Chat", "Text / image / voice, statuses, reply, edit, delete, long-poll sync"],
    ["Privacy", "Mode toggle, local-only encrypted store, disappearing timers, smart timer"],
    ["Safety", "Risk score 0–100, link warnings, NEW badges, report queue, appeals"],
    ["Security", "AES-256-GCM fields, audit hash-chain, device trust, login alerts, rate limits"],
    ["Seasons", "4 packs ≤300 KB each, auto/manual/off, dark variants, lazy download"],
    ["Settings", "Theme, notifications, blocked list, devices, storage manager, safety center"],
  ],
};

/* ---------------- 3 · TECH STACK ---------------- */
export const STACK: TableSpec = {
  head: ["Technology", "Role", "Why this one", "Cost", "Diff. /10", "If it gets expensive"],
  rows: [
    ["Flutter 3.x", "Android app", "One codebase, fast polished UI, superb offline-first tooling, free iOS later", "$0", "6", "React Native (Expo)"],
    ["drift + sqflite", "Local DB", "Typed SQLite with migrations — perfect for Privacy Mode's local vault", "$0", "5", "Isar or Hive"],
    ["flutter_secure_storage", "Key storage", "Backed by Android Keystore — keys never touch disk in plaintext", "$0", "2", "—"],
    ["Riverpod", "State management", "Testable, no BuildContext pain, scales past MVP", "$0", "4", "Provider"],
    ["dio", "HTTP client", "Interceptors for retries, timeouts, later TLS pinning", "$0", "2", "package:http"],
    ["Node 20 + Fastify", "Backend API", "The JS you already plan to use; schema validation + plugins built in", "$0", "5", "Express or Hono"],
    ["PostgreSQL — Neon free", "Primary database", "Real Postgres, 3 GB free, standard SQL = zero lock-in, swap anytime", "$0", "4", "Supabase → $5 VPS Postgres"],
    ["Supabase Storage", "Media objects", "1 GB free, signed upload URLs, public bucket for season packs", "$0", "3", "Cloudflare R2 (also free tier)"],
    ["node:crypto AES-256-GCM", "Field encryption", "Built into Node — audited, no dependency, no cost", "$0", "4", "libsodium if AEAD extras needed"],
    ["argon2 (npm)", "Password hashing", "Argon2id — current OWASP first choice", "$0", "2", "bcrypt"],
    ["@fastify/rate-limit", "Rate limiting", "Per-route limits keyed by IP + account", "$0", "2", "—"],
    ["Cloudflare Free", "WAF · TLS 1.3 · CDN", "Edge WAF rules, TLS 1.3, season-pack CDN — once you own a domain", "$0 (domain ~$10/yr)", "3", "Render defaults until then"],
    ["Render Free", "API hosting", "HTTPS out of the box, deploys from GitHub", "$0", "3", "Fly.io or a $4–6 VPS"],
    ["FCM", "Push + login alerts", "Free and effectively required on Android", "$0", "3", "No realistic free alternative at scale"],
    ["vitest + supertest", "Backend tests", "Fast, ESM-native, zero config", "$0", "3", "Jest"],
    ["flutter_test + integration_test", "App tests", "Ships with Flutter", "$0", "4", "—"],
  ],
};

export const STACK_VERDICT =
  "One verdict, no fence-sitting: Flutter on the phone, a single Fastify monolith on Node 20, Postgres on Neon, media on Supabase Storage, Cloudflare in front the day you buy a domain. Everything speaks standard protocols, so every piece can be swapped without rewriting the others.";

/* ---------------- 4 · ARCHITECTURE ---------------- */
export const ARCH_DIAGRAM = `                      ┌───────────────────────────────────┐
                      │      CLOUDFLARE  (free tier)      │
                      │  TLS 1.3 · WAF rules · edge rate  │
                      └─────────────────┬─────────────────┘
                                        │ HTTPS only · HSTS
┌──────────────────┐       ┌────────────▼──────────────────────────────┐
│   FLUTTER APP    │◄─────►│         FASTIFY MONOLITH  (Render)        │
│   Android first  │ REST  │  ┌──────────┬───────────┬──────────────┐  │
│ ┌──────────────┐ │ JSON  │  │  Auth    │   Chat    │  Media API   │  │
│ │ drift/SQLite │ │       │  │ Argon2id │   API     │ signed URLs  │  │
│ │ secure       │ │       │  │ sessions │ long-poll │ 5 MB cap     │  │
│ │ storage      │ │       │  ├──────────┼───────────┼──────────────┤  │
│ │  (Privacy    │ │       │  │  Fraud   │  Audit    │  Seasons     │  │
│ │   Mode vault)│ │       │  │  rules   │ hash-chain│  manifest    │  │
│ └──────────────┘ │       │  └──────────┴───────────┴──────────────┘  │
└──────────────────┘       └──────┬──────────────────────┬─────────────┘
                                  │                      │
                    ┌─────────────▼──────────┐  ┌────────▼─────────────────┐
                    │  POSTGRES  (Neon free) │  │  OBJECT STORAGE (1 GB)   │
                    │  AES-256-GCM fields    │  │  images · voice · packs  │
                    │  append-only audit     │  │  TTL + compression       │
                    └────────────────────────┘  └──────────────────────────┘

  FUTURE — same Postgres, new services (post-MVP, in this order):
  ┌─────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
  │ Node · WebSocket    │  │ Python · ML fraud    │  │ Go · media gateway   │
  │ realtime + calls    │  │ scoring + admin      │  │ + cloud services     │
  └─────────────────────┘  └──────────────────────┘  └──────────────────────┘`;

export const ARCH_NOW = [
  "One deployable unit (the Fastify monolith) — one repo folder, one Render service, one log stream.",
  "The app is offline-first: drift/SQLite is the source of truth on-device; the server is a sync + relay authority.",
  "Privacy Mode messages pass through the server only as opaque AES ciphertext, are purged after delivery (≤24 h window), and are excluded from backups.",
  "The fraud engine reads metadata only: counters, timestamps, hashes, domain strings — never decrypted content.",
  "Season packs are dumb static files on a public CDN bucket with SHA-256 hashes in the manifest.",
];

export const ARCH_LATER = [
  "Step 1 — Node WebSocket service replaces long-poll when concurrent users pass ~200.",
  "Step 2 — Python service consumes the fraud_signals table (read replica) for ML scoring; rules stay as the fallback.",
  "Step 3 — Go media gateway when monthly upload volume outgrows Supabase's free gigabyte.",
  "E2EE (libsignal) is introduced between app versions with a per-conversation capability flag — old conversations keep the honest legacy label.",
];

/* ---------------- 5 · DATABASE ---------------- */
export interface DbTable {
  name: string;
  purpose: string;
  privacy: string;
  cols: [string, string, string][];
}

export const DB_TABLES: DbTable[] = [
  {
    name: "users",
    purpose: "Identity. Username-first; no phone number anywhere.",
    privacy: "Password hash never leaves the auth service or enters logs. Email is optional and stored only as a salted hash for recovery lookup.",
    cols: [
      ["id", "uuid PK · gen_random_uuid()", "Stable surrogate ID"],
      ["username", "citext UNIQUE", "3–20 chars, [a-z0-9_.] — the public identity"],
      ["display_name", "text", "Shown in UI"],
      ["password_hash", "text", "Argon2id output — write-only column"],
      ["email_hash", "bytea NULL", "SHA-256(salt ‖ email) — lookup without plaintext"],
      ["state", "text · default 'active'", "active | restricted | banned — set only by safety flow"],
      ["created_at", "timestamptz", "Feeds the “new account” fraud signal"],
    ],
  },
  {
    name: "devices",
    purpose: "Trusted-device list + new-login detection.",
    privacy: "fp_hash is a salted one-way digest of coarse device-class signals (model class, OS major, app version, locale, screen bucket). No Android ID, IMEI, MAC, ad ID. Security use only — stated in Settings.",
    cols: [
      ["id", "uuid PK", "—"],
      ["user_id", "uuid FK → users", "Owner"],
      ["label", "text", "e.g. “Tecno Spark 10 · Android 14”"],
      ["fp_hash", "text", "Salted SHA-256 fingerprint"],
      ["trusted", "bool · default false", "User-confirmed trusted device"],
      ["last_seen_at", "timestamptz", "Trust expires after 30 idle days"],
      ["created_at", "timestamptz", "—"],
    ],
  },
  {
    name: "contacts",
    purpose: "Consensual edges between users.",
    privacy: "Only stores pairs where one side requested and the other accepted. No contact graph export, ever.",
    cols: [
      ["id", "uuid PK", "—"],
      ["owner_id", "uuid FK → users", "Request receiver / list owner"],
      ["contact_id", "uuid FK → users", "The other user"],
      ["status", "text", "pending | accepted"],
      ["created_at", "timestamptz", "UNIQUE(owner_id, contact_id)"],
    ],
  },
  {
    name: "blocks",
    purpose: "Hard block — invisible both ways.",
    privacy: "The blocked party sees nothing (no error, no profile, no messages delivered).",
    cols: [
      ["id", "uuid PK", "—"],
      ["blocker_id", "uuid FK → users", "—"],
      ["blocked_id", "uuid FK → users", "UNIQUE(blocker_id, blocked_id)"],
      ["created_at", "timestamptz", "—"],
    ],
  },
  {
    name: "conversations",
    purpose: "A DM channel between two users.",
    privacy: "Metadata only — no titles, no content, no last-message preview on the server.",
    cols: [
      ["id", "uuid PK", "—"],
      ["a_id / b_id", "uuid FK → users", "Participants · UNIQUE(a_id, b_id)"],
      ["mode", "text · default 'normal'", "Default mode label for the thread"],
      ["last_activity_at", "timestamptz", "Sort key for the chat list"],
    ],
  },
  {
    name: "messages",
    purpose: "The only table that ever touches message data — and only as ciphertext.",
    privacy: "body_enc is AES-256-GCM ciphertext; plaintext exists only in app memory and the on-device vault. Privacy-Mode rows carry expires_at and are hard-purged after delivery (≤24 h). Deleted-for-everyone overwrites body_enc before deletion.",
    cols: [
      ["id", "uuid PK", "—"],
      ["conversation_id", "uuid FK", "—"],
      ["sender_id", "uuid FK → users", "—"],
      ["kind", "text", "text | image | voice | system"],
      ["body_enc", "bytea", "AES-256-GCM ciphertext (server envelope key in MVP)"],
      ["body_iv", "bytea", "12-byte random nonce"],
      ["key_v", "smallint · default 1", "Envelope-key version — rotation-ready"],
      ["body_hash", "text", "SHA-256(plaintext) from client — duplicate-burst signal only"],
      ["media_path", "text NULL", "Storage key — never the original filename"],
      ["expires_at", "timestamptz NULL", "Disappearing timer deadline"],
      ["delivered_at / read_at", "timestamptz NULL", "Status receipts"],
      ["edited_at", "timestamptz NULL", "—"],
      ["deleted_scope", "text NULL", "'me:<user_id>' | 'everyone'"],
      ["created_at", "timestamptz", "IDX (conversation_id, created_at DESC)"],
    ],
  },
  {
    name: "reports",
    purpose: "User reports queue.",
    privacy: "Evidence is message IDs plus the reporter's own copy, encrypted. A moderator sees the minimum needed; no bulk scanning.",
    cols: [
      ["id", "uuid PK", "—"],
      ["reporter_id", "uuid FK", "—"],
      ["target_id", "uuid FK", "Reported user"],
      ["conversation_id", "uuid NULL", "Context thread"],
      ["category", "text", "scam | spam | harassment | impersonation | illegal"],
      ["detail", "text · ≤500 chars", "Free text from reporter"],
      ["evidence_msg_ids", "uuid[]", "IDs only — content stays encrypted"],
      ["status", "text", "open | reviewed | dismissed | actioned"],
      ["created_at", "timestamptz", "Rate: 10/day"],
    ],
  },
  {
    name: "audit_logs",
    purpose: "Append-only security history with a hash chain.",
    privacy: "meta is structured and content-free (user IDs, action names, outcome). No UPDATE or DELETE grants for the app role; chain verified nightly.",
    cols: [
      ["id", "bigserial PK", "Monotonic"],
      ["actor_id", "uuid NULL", "Who acted (NULL = system)"],
      ["action", "text", "signup · login · login_failed · msg_send · report_filed · appeal …"],
      ["meta", "jsonb", "Structured, never message content"],
      ["prev_hash", "bytea", "row_hash of the previous row"],
      ["row_hash", "bytea", "SHA-256(prev_hash ‖ action ‖ meta ‖ created_at)"],
      ["created_at", "timestamptz", "—"],
    ],
  },
  {
    name: "security_events",
    purpose: "Per-user security feed shown in Settings → Security.",
    privacy: "No raw IPs — coarse context only (e.g. country). Users can read their own events; nobody else's.",
    cols: [
      ["id", "bigserial PK", "—"],
      ["user_id", "uuid FK", "—"],
      ["device_id", "uuid NULL", "FK → devices"],
      ["kind", "text", "login · login_failed · new_device · pw_change · rate_limited · report_received"],
      ["risk", "int · 0–100", "Score snapshot at event time"],
      ["meta", "jsonb", "Coarse context only"],
      ["created_at", "timestamptz", "—"],
    ],
  },
  {
    name: "user_settings",
    purpose: "Privacy & notification preferences.",
    privacy: "Syncs only because the user is signed in; readable by that user alone.",
    cols: [
      ["user_id", "uuid PK · FK", "One row per user"],
      ["notify_preview", "bool · true", "Show message text in notifications"],
      ["read_receipts", "bool · true", "Send read receipts"],
      ["theme", "text · 'system'", "light | dark | system"],
      ["privacy_default", "bool · false", "New chats start in Privacy Mode"],
      ["updated_at", "timestamptz", "—"],
    ],
  },
  {
    name: "theme_settings",
    purpose: "Zephyr Seasons state.",
    privacy: "Theme choice is never used for profiling or ads; not shared with third parties.",
    cols: [
      ["user_id", "uuid PK · FK", "One row per user"],
      ["season_mode", "text · 'auto'", "auto | manual | off"],
      ["season_choice", "text NULL", "spring | summer | autumn | winter"],
      ["wallpaper_variant", "text · 'auto'", "auto | light | dark"],
      ["reduced_motion", "bool · false", "Mirrors OS setting, user-overridable"],
      ["updated_at", "timestamptz", "—"],
    ],
  },
  {
    name: "fraud_signals",
    purpose: "Raw metadata signals feeding the rule engine.",
    privacy: "Counters, timestamps and one-way hashes only. Rows auto-purge after 30 days. Users can view their own signals in the Safety Center.",
    cols: [
      ["id", "bigserial PK", "—"],
      ["user_id", "uuid FK", "Subject of the signal"],
      ["signal", "text", "velocity · identical_burst · link_reputation · requests_burst …"],
      ["value", "numeric", "Observed value"],
      ["window", "text", "1h | 24h | 7d | life"],
      ["recorded_at", "timestamptz", "TTL index → purge at 30 days"],
    ],
  },
];

/* ---------------- 6 · API ---------------- */
export const API_GROUPS: { group: string; endpoints: [string, string, string, string][] }[] = [
  {
    group: "Auth & Profile",
    endpoints: [
      ["POST", "/v1/auth/signup", "Create account (username + password)", "5 / 10 min / IP"],
      ["POST", "/v1/auth/login", "Argon2id verify → session token + device record", "5 / 5 min / account"],
      ["POST", "/v1/auth/logout", "Revoke current session", "—"],
      ["GET", "/v1/me", "Own profile + settings", "—"],
      ["PATCH", "/v1/me", "Update display name / picture", "10 / hr"],
    ],
  },
  {
    group: "Contacts & Blocks",
    endpoints: [
      ["POST", "/v1/contacts/request", "Send request by username {username}", "10 / hr"],
      ["GET", "/v1/contacts", "Accepted contacts", "—"],
      ["GET", "/v1/contacts/requests", "Pending inbound requests", "—"],
      ["POST", "/v1/contacts/{id}/accept", "Accept a request", "—"],
      ["DELETE", "/v1/contacts/{id}", "Remove a contact", "—"],
      ["POST", "/v1/blocks", "Block a user {user_id}", "—"],
      ["GET", "/v1/blocks", "My blocked list", "—"],
      ["DELETE", "/v1/blocks/{id}", "Unblock", "—"],
    ],
  },
  {
    group: "Chat",
    endpoints: [
      ["GET", "/v1/conversations", "Threads + last-activity metadata", "—"],
      ["POST", "/v1/conversations/{id}/messages", "Send {kind, body_enc, body_iv, body_hash, ttl_s?}", "60 / min"],
      ["GET", "/v1/conversations/{id}/messages", "Page history ?before=&limit=50", "120 / min"],
      ["PATCH", "/v1/messages/{id}", "Edit (new ciphertext only)", "20 / min"],
      ["DELETE", "/v1/messages/{id}?scope=me|everyone", "Delete for me / everyone", "—"],
      ["POST", "/v1/messages/{id}/delivered", "Delivery receipt", "—"],
      ["POST", "/v1/messages/{id}/read", "Read receipt (if enabled)", "—"],
      ["GET", "/v1/conversations/{id}/poll", "Long-poll: new messages, 25 s hang", "—"],
    ],
  },
  {
    group: "Media",
    endpoints: [
      ["POST", "/v1/media/signed", "{kind: image|voice, size} → short-lived signed PUT URL", "20 / hr"],
      ["GET", "/v1/media/{key}", "Signed GET for download", "—"],
    ],
  },
  {
    group: "Safety & Security",
    endpoints: [
      ["POST", "/v1/reports", "{target_id, category, detail, evidence_msg_ids}", "10 / day"],
      ["GET", "/v1/me/safety", "My risk band, active warnings, my visible signals", "—"],
      ["GET", "/v1/me/security/events", "My security event feed", "—"],
      ["GET", "/v1/me/devices", "Device list with trust state", "—"],
      ["POST", "/v1/me/devices/{id}/trust", "Mark trusted", "—"],
      ["DELETE", "/v1/me/devices/{id}", "Revoke device (kills its sessions)", "—"],
    ],
  },
  {
    group: "Settings & Seasons",
    endpoints: [
      ["GET", "/v1/me/settings", "Privacy + notification settings", "—"],
      ["PUT", "/v1/me/settings", "Update settings", "—"],
      ["GET", "/v1/me/settings/theme", "Season mode + choice", "—"],
      ["PUT", "/v1/me/settings/theme", "Update season settings", "—"],
      ["GET", "/v1/seasons/manifest.json", "Public CDN: pack URLs + SHA-256 hashes", "—"],
    ],
  },
];

export const API_NOTES = [
  "HTTPS-only with HSTS (max-age=63072000; includeSubDomains). HTTP requests get a 301 and nothing else.",
  "JSON bodies capped at 100 KB; media never travels through the API — signed URLs go straight to storage.",
  "Every response carries X-Request-Id; errors return codes + safe messages, never stack traces.",
  "Auth is a hashed session token (Bearer) — the server stores SHA-256(token), so a DB leak can't hijack sessions.",
];

/* ---------------- 7 · SECURITY ---------------- */
export const SECURITY: { title: string; points: string[] }[] = [
  {
    title: "AES-256 encryption at rest",
    points: [
      "node:crypto → aes-256-gcm; random 12-byte IV per message; 16-byte auth tag appended to body_enc.",
      "MVP uses a server envelope key (ENV, 32 bytes, key_v column for rotation). Roadmap: per-conversation keys via libsignal.",
      "Local Privacy-Mode vault: key derived in Android Keystore, rows stored as ciphertext blobs in drift.",
    ],
  },
  {
    title: "TLS 1.3 everywhere",
    points: [
      "Terminated by Render/Cloudflare — both default to TLS 1.3.",
      "HSTS header on every response; the app refuses plaintext HTTP entirely.",
    ],
  },
  {
    title: "Password hashing — Argon2id",
    points: [
      "argon2.hash(pw, {type: argon2id, memoryCost: 65536, timeCost: 3, parallelism: 1}).",
      "Minimum 8 characters + reject the top-10,000 common passwords; passwords and hashes never logged.",
    ],
  },
  {
    title: "Secure session tokens",
    points: [
      "crypto.randomBytes(32) token; store only SHA-256(token) in a sessions table.",
      "Idle expiry 7 days, absolute 30 days; password change revokes everything except the current device.",
    ],
  },
  {
    title: "Rate limiting — two layers",
    points: [
      "Edge: Cloudflare rule (e.g. challenge >20 failed logins / 10 s / IP).",
      "App: @fastify/rate-limit per route — signup 5/10 min, login 5/5 min, send 60/min; 429 + Retry-After; events logged without bodies.",
    ],
  },
  {
    title: "WAF rules (Cloudflare free)",
    points: [
      "Challenge requests with empty/bot-like User-Agents on /v1/auth/*.",
      "Block bodies >1 MB on /v1/*; block path-traversal and SQLi signature patterns.",
      "Only active once you own a domain — until then Render's HTTPS is the perimeter.",
    ],
  },
  {
    title: "Immutable audit logging",
    points: [
      "audit_logs has no UPDATE/DELETE grants for the application role — tampering needs a superuser, which is itself logged.",
      "Hash chain: row_hash = SHA-256(prev_hash ‖ action ‖ meta ‖ created_at); a nightly script re-verifies the chain and stores the receipt.",
    ],
  },
  {
    title: "Device fingerprint — security only",
    points: [
      "Inputs: model class + OS major + app version + locale + screen-density bucket → SHA-256 with a per-install salt from the Keystore.",
      "Never used: Android ID, IMEI, MAC, installed apps, advertising ID. Never shared, never used for ads — stated in Settings → Privacy.",
    ],
  },
  {
    title: "Login alerts & trusted devices",
    points: [
      "New fp_hash on login → FCM push + in-app banner with “This wasn't me” → revokes sessions and forces a password reset.",
      "Trust expires after 30 idle days; users manage devices in Settings → Security.",
    ],
  },
  {
    title: "Report handling",
    points: [
      "Reports land in a queue; evidence = message IDs + the reporter's own encrypted copy, nothing more.",
      "Two verified reports → manual review; illegal-content reports are preserved and handled per law; no silent auto-bans except spam-velocity cases.",
    ],
  },
  {
    title: "Privacy Mode storage path",
    points: [
      "Server: relays ciphertext only, purges after delivery (≤24 h store-and-forward), excluded from backups, never indexed.",
      "Device: encrypted local rows with a timer; logout or app-data wipe destroys the Keystore key → ciphertext is unrecoverable. The UI warns about this before first use.",
    ],
  },
  {
    title: "What we never log / never scan",
    points: [
      "Never logged: plaintext bodies, media bytes, passwords/hashes, tokens, raw IPs, search queries.",
      "Logged: request id, path, status, duration, account id — that's it.",
      "Never scanned: decrypted private content. Link checks use the extracted domain only; duplicate detection compares client-computed SHA-256 hashes, not text.",
    ],
  },
];

/* ---------------- 8 · FRAUD ENGINE ---------------- */
export const FRAUD_SIGNALS: TableSpec = {
  head: ["Signal", "Detected how (no content read)", "Weight"],
  rows: [
    ["Account age < 72 h", "users.created_at vs now", "+25"],
    ["≥2 reports in 7 days", "reports table count", "+20 each, cap 40"],
    ["Message velocity > 30/min", "send counter in Redis-free in-memory window", "+20"],
    ["Suspicious link", "client extracts domain → local allowlist, risky-TLD list (.zip, .top, shorteners), reported-domains table", "+15"],
    ["Identical-message burst ≥5 / 1 h", "client-sent body_hash (one-way) compared on server", "+15"],
    ["New device login", "unseen fp_hash at login", "+10"],
    ["Contact-request burst > 10 / 24 h", "requests counter", "+10"],
  ],
};

export const FRAUD_FORMULA =
  "risk = min( 100, Σ active weights )   — recomputed on every send/login/report; band cached on the user row";

export const FRAUD_BANDS: TableSpec = {
  head: ["Band", "Score", "What happens", "What the user sees"],
  rows: [
    ["Low", "0–29", "Nothing", "Green shield in Safety Center"],
    ["Elevated", "30–59", "Send rate capped 20/min; messages to non-contacts become Requests", "Amber banner to recipients: “New / unverified sender”; hint to sender"],
    ["High", "60–84", "Links stripped from outbound; contact requests capped 5/day", "Profile badge “Under review”; recipients get FCM caution"],
    ["Critical", "85–100", "Outbound paused; queued for manual review", "In-app notice + one-tap Appeal; recipients protected silently"],
  ],
};

export const FRAUD_APPEAL = [
  "Settings → Safety → Appeal: a 300-character form, logged as appeal_filed in audit_logs.",
  "You (the solo moderator) review the queue daily; decision + reason recorded in the audit chain.",
  "Restrictions auto-lift after 7 clean days; max 2 appeals per 30 days to prevent churn abuse.",
];

export const FRAUD_SAFEGUARDS = [
  "No content is ever decrypted or pattern-matched. Only counters, timestamps, one-way hashes, and domain strings.",
  "Signals TTL: 30 days, enforced by a purge job. Users can see every signal held about them in the Safety Center.",
  "No third-party data brokers, no IP history, no ML until post-MVP — and then only on the metadata table with an opt-in.",
];

/* ---------------- 9 · SEASONS ---------------- */
export interface Season {
  id: string;
  name: string;
  months: string;
  range: string;
  accent: string;
  accentContrast: string;
  wall: string;
  wallDark: string;
  desc: string;
  assets: [string, string][];
}

export const SEASONS: Season[] = [
  {
    id: "spring",
    name: "Spring",
    months: "Mar – May",
    range: "Mar 1 → May 31",
    accent: "#4e8f4b",
    accentContrast: "#ffffff",
    wall: "linear-gradient(160deg,#eaf3e2 0%,#dcecd2 45%,#f2e7ea 100%)",
    wallDark: "linear-gradient(160deg,#15241a 0%,#1c2f20 55%,#241d24 100%)",
    desc: "Fresh-leaf greens with a blossom blush. Sent bubbles take the leaf accent; chat doodle: sprouting stems.",
    assets: [
      ["Wallpaper light + dark", "2 × 110 KB WebP"],
      ["Accent tokens", "0 KB — code"],
      ["Icon overlay + doodle", "38 KB SVG"],
    ],
  },
  {
    id: "summer",
    name: "Summer",
    months: "Jun – Aug",
    range: "Jun 1 → Aug 31",
    accent: "#d9962b",
    accentContrast: "#2b1c04",
    wall: "linear-gradient(160deg,#fdf3d8 0%,#fbe6b8 50%,#f7d9a8 100%)",
    wallDark: "linear-gradient(160deg,#241d0e 0%,#33280f 55%,#2a2013 100%)",
    desc: "Harmattan-sun gold over warm haze. High-energy accent for send button and links; doodle: sun arcs.",
    assets: [
      ["Wallpaper light + dark", "2 × 115 KB WebP"],
      ["Accent tokens", "0 KB — code"],
      ["Icon overlay + doodle", "35 KB SVG"],
    ],
  },
  {
    id: "autumn",
    name: "Autumn",
    months: "Sep – Nov",
    range: "Sep 1 → Nov 30",
    accent: "#b05a2a",
    accentContrast: "#fff6ee",
    wall: "linear-gradient(160deg,#f6e8dc 0%,#efd8c2 50%,#e8cbb4 100%)",
    wallDark: "linear-gradient(160deg,#23160e 0%,#33200f 55%,#2a180f 100%)",
    desc: "Kola-nut browns and dried-pepper rust. Cozy, low-glare dark variant; doodle: drifting leaves.",
    assets: [
      ["Wallpaper light + dark", "2 × 112 KB WebP"],
      ["Accent tokens", "0 KB — code"],
      ["Icon overlay + doodle", "36 KB SVG"],
    ],
  },
  {
    id: "winter",
    name: "Winter",
    months: "Dec – Feb",
    range: "Dec 1 → Feb 28/29",
    accent: "#5e8fbf",
    accentContrast: "#ffffff",
    wall: "linear-gradient(160deg,#e9f0f6 0%,#dbe7f1 50%,#eef1f4 100%)",
    wallDark: "linear-gradient(160deg,#101a24 0%,#16232f 55%,#101820 100%)",
    desc: "Harmattan-night ice blues. The coolest dark mode of the four; doodle: fine frost lines (static — no snow spam).",
    assets: [
      ["Wallpaper light + dark", "2 × 105 KB WebP"],
      ["Accent tokens", "0 KB — code"],
      ["Icon overlay + doodle", "34 KB SVG"],
    ],
  },
];

export const SEASON_RULES = [
  "Budget: ≤300 KB per pack, ≤1.2 MB for all four. Spring + the current season ship inside the APK; the rest lazy-download from the public CDN bucket with SHA-256 verification.",
  "Auto switching is date-based only (no location permission, no GPS): Spring Mar–May, Summer Jun–Aug, Autumn Sep–Nov, Winter Dec–Feb. Checked at app start and daily at 00:30.",
  "Modes persist in theme_settings: auto | manual | off. Off = the Zephyr base theme. One tap to revert from any pack.",
  "Dark mode first-class: every wallpaper has a dark variant; accent-vs-text contrast verified ≥ 4.5:1 in both modes.",
  "Accessibility: honors Android “Remove animations” (leaf/snow particles disabled), color-blind-safe accent pairs, live preview before applying.",
  "Privacy: season choice is never used for profiling or ads; it syncs only via the user's own settings, and never leaves the device when signed out.",
  "Future hook: event packs (Ramadan, Christmas, New Year) reuse the same manifest format — no schema change needed.",
];

/* ---------------- 10 · SCREENS ---------------- */
export const SCREENS: TableSpec = {
  head: ["#", "Screen", "Purpose", "Key elements"],
  rows: [
    ["1", "Splash", "Brand beat + session restore", "Wind-mark animation ≤1.2 s, route to Home or Login"],
    ["2", "Onboarding", "Set expectations, 3 slides", "Privacy promise · Seasons preview · Safety tools; skippable"],
    ["3", "Signup", "Create account", "Username + password + strength meter; no phone/email required"],
    ["4", "Login", "Sign in", "Rate-limit feedback, “This wasn't me” path after alert"],
    ["5", "Home / Chats", "Thread list", "Tabs: Chats · Requests; season wallpaper behind list; search"],
    ["6", "Chat", "The conversation", "Bubbles, statuses, timer chip, Privacy toggle, attach sheet (image/voice), reply/edit/delete menu"],
    ["7", "Contact Requests", "Stranger gate", "Accept / Block / Report inline; NEW-account + risk banners"],
    ["8", "My Profile", "Identity + QR", "Edit name/picture, show my QR, copy username"],
    ["9", "QR Scanner", "Add by QR", "Camera scan → profile preview → request"],
    ["10", "Settings Hub", "Navigation", "Rows into Privacy / Security / Safety / Seasons / Storage / Blocked"],
    ["11", "Privacy Settings", "Control data", "Mode defaults, read receipts, disappearing default, Privacy-Mode warning card"],
    ["12", "Security Settings", "Defence view", "Trusted devices, security events feed, active sessions, revoke"],
    ["13", "Safety Center", "Fraud transparency", "My risk band, my signals, report history, appeal form"],
    ["14", "Season Settings", "Theme picker", "Auto/Manual/Off, four previews, size on disk, delete packs"],
    ["15", "Blocked Users", "Manage blocks", "List + unblock"],
    ["16", "Storage Manager", "Data diet", "Per-conversation media size, clear cache, delete season packs"],
    ["17", "Report Flow", "Modal from anywhere", "5 categories, optional detail, evidence auto-attach consent"],
  ],
};

/* ---------------- 11 · DESIGN SYSTEM ---------------- */
export const DS_COLORS: TableSpec = {
  head: ["Token", "Value", "Role"],
  rows: [
    ["zephyr / teal", "#0E7C66", "Primary actions, sent bubbles, brand"],
    ["teal-deep", "#0A5A4A", "Pressed states, links on light"],
    ["privacy-blue", "#23577E", "Privacy Mode surfaces, timer chips, vault iconography"],
    ["warning-amber", "#B7791F", "Caution banners, NEW badges, elevated risk"],
    ["danger-rust", "#B23A31", "Block, delete, critical risk, errors"],
    ["ink", "#10231E", "Text on light surfaces"],
    ["mist", "#EEF2EF", "App background (light)"],
    ["pine", "#0C1F1B", "App background (dark) — not pure black"],
    ["season accents", "leaf / sun / rust / ice", "Overridden per pack via the five season variables"],
  ],
};

export const DS_TYPE: TableSpec = {
  head: ["Style", "Spec", "Use"],
  rows: [
    ["Display", "Syne 800 · 28/22", "Screen titles, wordmark"],
    ["Heading", "Syne 700 · 17", "Section headers in screens"],
    ["Body", "IBM Plex Sans 400/600 · 15", "Everything readable"],
    ["Caption / Label", "IBM Plex Mono 500 · 11–12, tracked", "Timestamps, statuses, IDs, chips"],
  ],
};

export const DS_COMPONENTS = [
  {
    name: "Spacing & radius",
    spec: "4 px grid (4/8/12/16/24/32/48). Radius: bubble 18 px with a 4 px tail corner, card 12 px, button 10 px, chip pill. Deliberately not one uniform radius.",
  },
  {
    name: "Buttons",
    spec: "48 px hit height (thumb reach). Primary = teal solid/white; Ghost = teal outline; Danger = rust. Pressed → scale 0.98 + haptic tick.",
  },
  {
    name: "Cards",
    spec: "Surface bg, 1 px ink/8 border, radius 12, shadow only when floating (sheets, menus).",
  },
  {
    name: "Chat bubbles",
    spec: "Sent: right, teal-700, white text. Received: left, ink/6 (light) or white/8 (dark). Max width 78%. Privacy bubble: privacy-blue tint + dashed border + countdown ring in the footer. System: centered mono 11.",
  },
  {
    name: "Badges & chips",
    spec: "Unread = teal mono count pill. NEW account = amber chip. “Under review” = amber outline. Blocked = rust. Risk ring color follows the band.",
  },
  {
    name: "Season variables",
    spec: "A pack overrides exactly five tokens: --accent, --accent-contrast, --wallpaper, --wallpaper-dark, --doodle. Everything else is inherited — themes can never break layout.",
  },
];

/* ---------------- 12 · 30-DAY PLAN ---------------- */
export interface PlanWeek {
  label: string;
  focus: string;
  days: [string, string, string][];
}

export const PLAN: PlanWeek[] = [
  {
    label: "Week 1",
    focus: "Foundation — backend that can't lie to you",
    days: [
      ["Day 1", "Create GitHub repo + monorepo folders; Neon project; Render service from repo", "Repo live, DATABASE_URL in .env"],
      ["Day 2", "Fastify scaffold: health route, CORS, request-id, error handler, nodemon", "GET /healthz → 200 from Render"],
      ["Day 3", "schema.sql (all 12 tables + indexes) + signup/login with Argon2id", "curl signup → 201, login → token"],
      ["Day 4", "Sessions (hashed tokens), devices table, fingerprint ingest, /v1/me", "Login creates device row + session"],
      ["Day 5", "Rate limits per route + audit_logs hash-chain + keep-alive cron", "6th login attempt → 429; chain verifies"],
      ["Day 6", "Contacts + blocks + requests endpoints", "Request → accept flow works in curl"],
      ["Day 7", "Buffer day: write vitest for auth + contacts; fix drift", "Green test suite"],
    ],
  },
  {
    label: "Week 2",
    focus: "Chat — the product starts to exist",
    days: [
      ["Day 8", "Conversations + messages send/get endpoints + long-poll", "Two curl clients exchange messages"],
      ["Day 9", "AES-256-GCM field encryption (body_enc/body_iv/key_v) + delete/edit", "DB shows only ciphertext"],
      ["Day 10", "Receipts (sent/delivered/read), reply reference, expires_at + purge job", "Timer rows vanish after deadline"],
      ["Day 11", "Media signed URLs + size caps + Supabase Storage buckets", "Upload image via signed PUT"],
      ["Day 12", "Flutter create + Riverpod + dio client + Login/Signup screens", "App logs in against Render"],
      ["Day 13", "Chat list + thread screen + composer (text only)", "Send/receive text on the phone"],
      ["Day 14", "Buffer: image + voice-note send/receive, compression ≤300 KB", "Media flows both ways"],
    ],
  },
  {
    label: "Week 3",
    focus: "Privacy & safety — the reason Zephyr exists",
    days: [
      ["Day 15", "Privacy Mode toggle: local-only drift vault + UI warning card", "Privacy rows exist only on device"],
      ["Day 16", "Disappearing timers (7 presets + smart timer), countdown ring UI", "5 s message vanishes after view"],
      ["Day 17", "Server-side Privacy path: purge-after-delivery + backup exclusion", "SQL check: no privacy rows at rest"],
      ["Day 18", "Fraud rule engine: signals, weights, bands, rate caps", "Velocity test triggers Elevated band"],
      ["Day 19", "Requests screen, NEW badges, link warnings, report + block UI", "Stranger flow end-to-end"],
      ["Day 20", "Security settings: devices, events feed, login alerts via FCM", "New-device login fires alert"],
      ["Day 21", "Buffer: Safety Center (risk band + my signals + appeal)", "User can inspect their own score"],
    ],
  },
  {
    label: "Week 4",
    focus: "Seasons, polish, pilot",
    days: [
      ["Day 22", "Design tokens in Flutter + Spring/Summer packs (wallpapers, doodles)", "Two packs apply cleanly"],
      ["Day 23", "Autumn/Winter + auto-switch by date + manual/off + dark variants", "Correct pack loads for today's date"],
      ["Day 24", "Settings screens + storage manager + blocked list", "Cache clear frees real bytes"],
      ["Day 25", "QR code add-contact (generate + scan) + profile polish", "Two phones add each other via QR"],
      ["Day 26", "Low-network pass: offline queue, retries, timeouts, image diet", "Works on simulated 3G + drops"],
      ["Day 27", "Test day: run the Section 15 checklist top to bottom", "Checklist ≥ 90% green"],
      ["Day 28", "Fix day: only checklist failures, nothing new", "Green board"],
      ["Day 29", "Release build: signed APK → GitHub Release + README + privacy policy page", "Installable link exists"],
      ["Day 30", "Pilot: 10 real users; feedback log; write the v0.2 cut line", "First 10 conversations happen"],
    ],
  },
];

/* ---------------- 13 · REPO ---------------- */
export const REPO_TREE = `zephyr/
├─ apps/
│  ├─ mobile/                  # Flutter app (Android first)
│  │  ├─ lib/
│  │  │  ├─ core/              # crypto, vault, network, router, fp
│  │  │  ├─ features/          # auth, chat, contacts, safety, seasons
│  │  │  ├─ design/            # tokens.dart, widgets, season packs
│  │  │  └─ main.dart
│  │  └─ pubspec.yaml
│  └─ server/                  # Fastify monolith (Node 20)
│     ├─ src/
│     │  ├─ routes/            # auth, contacts, messages, media, safety
│     │  ├─ services/          # fraud.js, audit.js, sessions.js, crypto.js
│     │  ├─ db/                # schema.sql, migrations/, purge jobs
│     │  └─ index.js
│     ├─ tests/                # vitest + supertest
│     └─ package.json
├─ docs/                       # this blueprint, ADRs, API.md, PRIVACY.md
├─ security/                   # threat-model.md, key-policy.md, waf-rules.md
├─ design/                     # tokens.json, seasonal packs (webp/svg)
├─ scripts/                    # seed.sh, verify-audit-chain.js, backup.sh
└─ .github/workflows/          # CI: lint + tests on push`;

/* ---------------- 14 · SCAFFOLD ---------------- */
export const SCAFFOLD: { title: string; note?: string; cmd: string }[] = [
  {
    title: "1 · Create the workspace & backend",
    cmd: `mkdir zephyr && cd zephyr
git init
mkdir -p apps/server/src/{routes,services,db} docs security design scripts
cd apps/server
npm init -y`,
  },
  {
    title: "2 · Install backend dependencies",
    cmd: `npm i fastify @fastify/cors @fastify/rate-limit @fastify/multipart pg argon2 dotenv
npm i -D nodemon vitest supertest`,
  },
  {
    title: "3 · Environment variables",
    note: "Create apps/server/.env — generate secrets with: node -e \"console.log(require('crypto').randomBytes(32).toString('hex'))\"",
    cmd: `DATABASE_URL=postgres://USER:PASS@ep-xxx.neon.tech/zephyr?sslmode=require
SESSION_SECRET=<64-hex>
FIELD_KEY=<64-hex>        # AES-256 envelope key (32 bytes)
FP_SALT=<64-hex>          # device-fingerprint salt
PORT=8080`,
  },
  {
    title: "4 · Free Postgres + first tables",
    note: "Neon free project → copy the connection string into DATABASE_URL, then apply the Day-3 schema (users, devices, sessions, audit_logs first).",
    cmd: `psql "$DATABASE_URL" -f src/db/schema.sql
# or paste schema.sql into the Neon SQL Editor`,
  },
  {
    title: "5 · Run the API locally",
    cmd: `npx nodemon src/index.js
# ➜ listening on :8080`,
  },
  {
    title: "6 · Test signup → login → me",
    cmd: `API=http://localhost:8080/v1

curl -s -X POST $API/auth/signup -H 'content-type: application/json' \\
  -d '{"username":"ada","password":"correct-horse-battery-9"}'
# → 201 {"id":"…","username":"ada"}

TOKEN=$(curl -s -X POST $API/auth/login -H 'content-type: application/json' \\
  -d '{"username":"ada","password":"correct-horse-battery-9"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')

curl -s $API/me -H "authorization: Bearer $TOKEN"
# → 200 {"username":"ada","display_name":null,…}`,
  },
  {
    title: "7 · Create the Flutter app",
    cmd: `cd ../..
flutter create apps/mobile --org dev.zephyr --platforms android
cd apps/mobile
flutter pub add flutter_riverpod drift sqflite flutter_secure_storage \\
  dio qr_flutter mobile_scanner path_provider`,
  },
  {
    title: "8 · Point the app at the backend & run",
    note: "In lib/core/config.dart set apiBase = 'http://10.0.2.2:8080/v1' for the Android emulator (your laptop's localhost).",
    cmd: `flutter run
# sign up from the phone → a row appears in Postgres → audit_logs chain grows`,
  },
];

/* ---------------- 15 · TESTING ---------------- */
export const TESTS: { group: string; items: string[] }[] = [
  {
    group: "Auth",
    items: [
      "Username regex rejects spaces / uppercase / <3 chars",
      "5 wrong passwords → 429 with Retry-After",
      "Logout kills the session (token reuse → 401)",
      "Stored hash starts with $argon2id$",
    ],
  },
  {
    group: "Chat",
    items: [
      "Status walk: sending → sent → delivered on a real send",
      "Reply renders the quoted original",
      "Edit shows (edited) on both devices",
      "Delete-for-everyone replaces the bubble for both sides",
      "Image upload compressed ≤300 KB; voice note plays back",
    ],
  },
  {
    group: "Privacy Mode",
    items: [
      "Toggle persists per conversation and per user default",
      "After delivery, zero Privacy rows remain in Postgres (verify via SQL)",
      "Privacy messages excluded from backup exports",
      "Logout destroys the local vault (reopen → gone)",
      "“Not recoverable if device is lost” warning shown before first use",
    ],
  },
  {
    group: "Disappearing messages",
    items: [
      "Timer starts on first view, not on send",
      "All 7 presets vanish on schedule in foreground and background",
      "Smart timer scales with message length (≈5 s + 1 s/40 chars, cap 5 m)",
      "Vanish removes both local row and any server remainder",
    ],
  },
  {
    group: "Report & Block",
    items: [
      "Blocking hides the thread both directions; blocked user can't re-add",
      "All 5 report categories submit with evidence IDs",
      "Report appears in audit queue with content-free meta",
      "Request screen shows NEW-account and risk banners correctly",
    ],
  },
  {
    group: "Rate limits & audit",
    items: [
      "6th signup in 10 min from one IP → 429",
      "Send limit 60/min enforced with clean error UI",
      "Every login/signup/report writes an audit row",
      "verify-audit-chain.js passes; app role cannot UPDATE audit_logs",
    ],
  },
  {
    group: "Seasons",
    items: [
      "Auto mode loads the correct pack for today's date",
      "Manual choice survives restart; Off returns base theme",
      "Pack size on disk ≤300 KB; delete-pack frees the space",
      "Dark variants apply with system dark mode",
    ],
  },
  {
    group: "Low network & devices",
    items: [
      "Simulated 3G: sends queue, retry, and finally deliver (no dupes)",
      "Airplane mode mid-send → drafts preserved, no crash",
      "Cold start <3 s on a 2 GB RAM device (Tecno/Infinix class)",
      "Android back button behaves on every screen",
    ],
  },
];

/* ---------------- 16 · RISKS ---------------- */
export const RISKS: TableSpec = {
  head: ["Risk", "Likelihood", "Impact", "Mitigation"],
  rows: [
    ["Cryptography mistakes", "Medium", "High", "Never roll your own. node:crypto / libsodium / libsignal only. Threat-model doc in /security on Day 1; MVP labeled honestly in-UI."],
    ["Cloud cost surprise", "Low", "Medium", "Budget alerts on Neon + Supabase dashboards; 5 MB media cap; 30-day signal TTL; static CDN for packs."],
    ["Feature creep", "High", "High", "The 30-day plan is a contract. Deferred list pinned in README. Rule: “would a pilot tester notice its absence?” If no, it waits."],
    ["App-store rejection", "Medium", "Medium", "v0.1 ships as APK via GitHub Releases. Privacy policy + content policy pages exist before any store submission."],
    ["Privacy violation", "Low", "High", "The never-log list enforced by a log-review script; Privacy Mode has zero plaintext cloud path; publish PRIVACY.md."],
    ["Fraud & scam abuse", "High", "Medium", "Rule engine + rate limits everywhere + manual review queue + appeals. Assume Nigerian scammers will test you in week one."],
    ["Offline/mesh complexity", "High", "Medium", "Deferred. A 2-day timeboxed spike on Nearby Connections only after v0.2 ships."],
    ["E2EE complexity", "High", "High", "Deferred to libsignal with a per-conversation capability flag. Honest “in transit + at rest” label meanwhile."],
    ["Media storage growth", "Medium", "Medium", "Client compression (image ≤300 KB, Opus 24 kbps voice), optional 7-day voice TTL, storage manager in-app."],
    ["Solo burnout", "Medium", "High", "One buffer day per week is already in the plan. Ship the imperfect v0.1; polish is v0.2's job."],
  ],
};

/* ---------------- 17 · NOT TO DO ---------------- */
export const NOT_TO_DO = [
  "Don't invent cryptography — no homemade ciphers, key exchanges, or “improved” AES modes.",
  "Don't build microservices for the MVP. One Fastify app. One Postgres. One log stream.",
  "Don't scan private message content for fraud. Metadata, hashes, counters — that's the whole toolbox.",
  "Don't require phone numbers or email at signup. Username-first is the product promise.",
  "Don't sneak groups, calls, or mesh in “a little bit”. The deferred list is law until Day 30.",
  "Don't store plaintext anywhere — not the DB, not logs, not backups, not crash reports.",
  "Don't pay for any service before you've hit the ceiling of its free tier.",
  "Don't submit to the Play Store before 20 real humans have used the APK.",
  "Don't sync Privacy Mode content to any cloud, “just for convenience”.",
  "Don't skip the audit log to Day 20 — it's Day 5. Security built late is security theater.",
  "Don't ignore cold starts — the free 5-minute keep-alive cron ships on Day 5.",
];

/* ---------------- 18 · NEXT ACTION ---------------- */
export const NEXT_STEPS = [
  {
    title: "Today, in ~90 minutes",
    items: [
      "Create a private GitHub repo named zephyr (free).",
      "Create a Neon Postgres project (free) and copy the connection string.",
      "Run scaffold steps 1–5 from Section 14 until curl signup returns 201.",
      "Run step 6 — login and /v1/me — and watch the audit_logs chain grow in the Neon SQL editor.",
      "Run flutter create (step 7) and boot the empty app on your phone. That's Day 1 done.",
    ],
  },
  {
    title: "Tomorrow",
    items: [
      "Open Day 2 of the 30-day plan. Not “when you feel like it” — the plan only works if the days are real.",
      "Paste the code-generation prompt below into your AI coding assistant, review every file it produces, then run the tests.",
    ],
  },
];

export const CODEGEN_PROMPT = `Act as a senior backend engineer. Generate a Node 20 + Fastify MVP backend for
ZEPHYR, a privacy-preserving anti-fraud messenger, following this blueprint exactly:

PROJECT: apps/server — folders: src/routes, src/services, src/db, tests.
DATABASE: PostgreSQL (Neon). Generate src/db/schema.sql with tables: users, devices,
sessions, contacts, blocks, conversations, messages, reports, audit_logs,
security_events, user_settings, theme_settings, fraud_signals. audit_logs must be
append-only (no UPDATE/DELETE grants for the app role) with a hash chain
(row_hash = SHA-256(prev_hash || action || meta || created_at)).

ROUTES: /v1/auth/signup | login | logout, /v1/me (GET/PATCH), contacts + requests,
blocks, conversations, messages (send/get/edit/delete/receipts + long-poll),
signed media URLs (image ≤5MB, voice ≤10MB), /v1/reports, /v1/me/safety,
/v1/me/security/events, /v1/me/devices, /v1/me/settings, /v1/me/settings/theme.

SECURITY: Argon2id passwords (memory 64MB, t=3); sessions = crypto.randomBytes(32),
store SHA-256(token) only, 7d idle / 30d absolute expiry; message bodies encrypted
with AES-256-GCM (body_enc, body_iv, key_v) using FIELD_KEY from env; HSTS headers;
rate limits — signup 5/10min, login 5/5min, send 60/min via @fastify/rate-limit;
every security-relevant action writes an audit row with content-free meta.

FRAUD ENGINE (rules only): weights — account age <72h +25, reports ≥2/7d +20 each
(cap 40), velocity >30/min +20, suspicious domain +15, identical body_hash burst
≥5/1h +15, new device +10, request burst >10/24h +10. risk = min(100, sum).
Bands: 0-29 normal, 30-59 elevated, 60-84 high, 85-100 critical (outbound paused).

HARD CONSTRAINTS: never decrypt or pattern-match private message content; never log
plaintext, tokens, hashes, or raw IPs; Privacy Mode messages purged after delivery
(≤24h) and excluded from backups; honest code comments where E2EE is NOT yet
implemented (roadmap: libsignal).

OUTPUT: file by file, starting with schema.sql, then src/index.js, services,
routes, .env.example, and vitest tests covering signup → login → send message →
audit chain verification.`;

/* ---------------- MARKDOWN EXPORT ---------------- */
const mdTable = (t: TableSpec) =>
  `| ${t.head.join(" | ")} |\n|${t.head.map(() => " --- ").join("|")}|\n` +
  t.rows.map((r) => `| ${r.join(" | ")} |`).join("\n");

const mdList = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

export function buildMarkdown(): string {
  const L: string[] = [];
  L.push(`# ZEPHYR — Founding Blueprint (MVP v0.1)`);
  L.push(`> Privacy-preserving, anti-fraud messenger · solo builder · ₦0 budget · Android-first`);
  L.push(`> Honest label: MVP = encrypted in transit (TLS 1.3) + encrypted at rest (AES-256-GCM). True E2EE (libsignal) is roadmap #1.\n`);

  L.push(`## 1 · Assumptions\n`);
  ASSUMPTIONS.forEach((a) => L.push(`- **${a.tag}** — ${a.text}`));

  L.push(`\n## 2 · MVP Scope\n\n**In scope (v0.1):**\n${mdList(MVP_IN)}\n\n**Out of scope:**\n${mdList(MVP_OUT)}\n\n**Version 0.1 feature list:**\n${mdTable(V01)}`);

  L.push(`\n## 3 · Tech Stack\n${STACK_VERDICT}\n\n${mdTable(STACK)}`);

  L.push(`\n## 4 · System Architecture\n\n\`\`\`\n${ARCH_DIAGRAM}\n\`\`\`\n\n**Now:**\n${mdList(ARCH_NOW)}\n\n**Later:**\n${mdList(ARCH_LATER)}`);

  L.push(`\n## 5 · Database Design\n`);
  DB_TABLES.forEach((t) => {
    L.push(`### ${t.name}\n${t.purpose}\n\n_Privacy:_ ${t.privacy}\n`);
    L.push(`| Field | Type | Note |\n| --- | --- | --- |`);
    t.cols.forEach((c) => L.push(`| ${c[0]} | ${c[1]} | ${c[2]} |`));
    L.push("");
  });

  L.push(`## 6 · API Design\n`);
  API_GROUPS.forEach((g) => {
    L.push(`### ${g.group}\n| Method | Endpoint | Purpose | Rate limit |\n| --- | --- | --- | --- |`);
    g.endpoints.forEach((e) => L.push(`| ${e[0]} | \`${e[1]}\` | ${e[2]} | ${e[3]} |`));
    L.push("");
  });
  L.push(mdList(API_NOTES));

  L.push(`\n## 7 · Security Implementation\n`);
  SECURITY.forEach((s) => {
    L.push(`### ${s.title}\n${mdList(s.points)}\n`);
  });

  L.push(`## 8 · Privacy-Preserving Fraud Engine\n\n${mdTable(FRAUD_SIGNALS)}\n\n**Formula:** \`${FRAUD_FORMULA}\`\n\n${mdTable(FRAUD_BANDS)}\n\n**Appeal:**\n${mdList(FRAUD_APPEAL)}\n\n**Privacy safeguards:**\n${mdList(FRAUD_SAFEGUARDS)}`);

  L.push(`\n## 9 · Zephyr Seasons\n`);
  SEASONS.forEach((s) => {
    L.push(`### ${s.name} (${s.months})\n${s.desc}\n\n| Asset | Budget |\n| --- | --- |`);
    s.assets.forEach((a) => L.push(`| ${a[0]} | ${a[1]} |`));
    L.push("");
  });
  L.push(`**Rules:**\n${mdList(SEASON_RULES)}`);

  L.push(`\n## 10 · Mobile App Screens\n${mdTable(SCREENS)}`);

  L.push(`\n## 11 · UI/UX Design System\n\n**Colors:**\n${mdTable(DS_COLORS)}\n\n**Typography:**\n${mdTable(DS_TYPE)}\n\n**Components:**`);
  DS_COMPONENTS.forEach((c) => L.push(`- **${c.name}** — ${c.spec}`));

  L.push(`\n## 12 · 30-Day Build Plan\n`);
  PLAN.forEach((w) => {
    L.push(`### ${w.label} — ${w.focus}\n| Day | Task | Done means |\n| --- | --- | --- |`);
    w.days.forEach((d) => L.push(`| ${d[0]} | ${d[1]} | ${d[2]} |`));
    L.push("");
  });

  L.push(`## 13 · Repository Structure\n\`\`\`\n${REPO_TREE}\n\`\`\``);

  L.push(`\n## 14 · First Code Scaffold\n`);
  SCAFFOLD.forEach((s) => {
    L.push(`### ${s.title}${s.note ? `\n_${s.note}_` : ""}\n\`\`\`bash\n${s.cmd}\n\`\`\`\n`);
  });

  L.push(`## 15 · Testing Plan\n`);
  TESTS.forEach((t) => {
    L.push(`### ${t.group}\n${mdList(t.items.map((i) => `[ ] ${i}`)).replace(/^- \[ \]/gm, "- [ ]")}\n`);
  });

  L.push(`## 16 · Risks & Warnings\n${mdTable(RISKS)}`);
  L.push(`\n## 17 · What Not To Do\n${mdList(NOT_TO_DO)}`);

  L.push(`\n## 18 · Next Action\n`);
  NEXT_STEPS.forEach((s) => {
    L.push(`### ${s.title}\n${mdList(s.items)}\n`);
  });
  L.push(`**Code-generation prompt:**\n\`\`\`\n${CODEGEN_PROMPT}\n\`\`\``);

  return L.join("\n");
}
