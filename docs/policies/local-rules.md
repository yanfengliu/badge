# Badge local policy

Repo-specific rules binding alongside [AGENTS.md](../../AGENTS.md); fleet rules live in `../fleet/FLEET.md`.

## Personal data and Git

- Local definitions and authoring requests stay outside browse/plan/activation until an imported Studio pack targets them; Studio exports only validated immutable pack bytes, and neither app mutates Git. Heavyweight media and self-contained packs live outside Git (Git LFS requires owner approval).
- Sole Archive-to-Studio handoff is a previewed `.badgebrief` (request ID, local definition ID, semantic revision, title, criterion, optional description, schema version, canonical digest; no prompts, visual direction, personal fields, assets, credentials, or DB refs). Editing supersedes active requests and invalidates current-revision bindings while planned/earned records keep pinned revisions/visuals. Keep `.badgebrief`, pack, and backup exports ignored and blocked by staged-delivery checks.

## Curated catalogue authoring

- Promote compact studies to Git only when reviewed with stable identity, digests, description, sanitized provenance, owner rights basis, deterministic recipes, and fleet binary limits; exclude candidates, raw provider outputs, uploads, mutable drafts, and heavy packs.
- Grids render integrity-bound `128 × 128` thumbnails and load `896 × 896` canonical sources (`<= 256 KiB`, `assets/discovery-sources.manifest.json`) on demand for one selected badge at a time (no intermediate tier); regenerate derivatives on parent change and measure requests/decoded pixels on expansion.
- Art styles (`{ styleId, revision }`), candidate roles, and prompt recipes are immutable versioned contracts: never mutate v1 in place, keep prior revisions callable, and never imitate named creators, works, logos, or trade dress. Review style/subject/palette/composition gaps on expansion and add a creator-neutral style ID when useful (or record why coverage suffices).
- Keep candidates text-free and full-bleed (shape, border, relief, depth, back, shadow, lighting stay renderer-owned). Inspect promoted sources at native resolution (all four edges, subject fidelity, zero frames/typography/artifacts); contact sheets do not prove conformance.
- Build activatable packs only via `scripts/write-catalogue-pack-fixtures.mjs`, verifying source hashes, per-set render recipes, and private two-quotation banks from `@badge/catalogue-quotation-data` (no prompts, provenance, Studio construction, or personal records). Discover shows two states only — collected (color) and uncollected (grey), no status wording — and every uncollected badge opens preparation/activation.

## Archive and Studio boundary

- Serve one host document at `/` (Collection, Timeline, Discover via root state; `/studio` redirects to `/`). Studio opens only from a badge's Discover preparation/memory page at `#studio/<recordId>` (missing badge resolves to Discover). Only the host composer imports both surfaces; Archive and Studio keep separate IndexedDB DBs, namespaces, standalone builds, and backup formats.
- Archive renders badges read-only (pinned by pack ref + content hash); Discover reads only safe promoted projections plus owner adjustments and never imports Studio/authoring code or opens Studio persistence.
- Studio adjusts eight fields on one badge (picture, shape, material, border color, border width, tags, quote from its two-quotation bank, collections) and creates no badges. Archive owns the nullable overlay (`publishedVisual` stays intact for reseeds/reset); activation seals visual and quote into `publishedVisual`, leaving only tags/collections editable. Owner pictures keep originals in Studio-local storage, pass a metadata-free derivative with owner description (or ownership label) to Archive, and are required for backup/restore closure even when uncollected.
- `@badge/studio-adjustment-contract` is the sole crossing (no notes, dates, activations, visibility, digests, provenance, or DB refs; collections cross as opaque keys/labels). Because hidden surfaces keep state while suspending effects, keep shared handoffs/state outside effects, release replaced object URLs after replacement render (never on teardown), refresh cross-surface state on write, and verify cold-load routes (`#studio/<recordId>`).

## Persistence and recovery

- Keep persistence schema-versioned, exportable, and migration-tested; preserve unreadable stores with recovery paths. Because `.badgearchive` byte-compares canonical encoding, add every new schema-defaulted field to `backup.ts`'s defaulted-field list in the same change and test against real prior-release shapes (never post-parse deleted keys).
- Startup probes `/` for the Badge marker, remembers one free non-reserved port in ignored `.badge-local/site.json`, reuses only a complete single-root host, and refuses mismatched/legacy listeners. Verification uses isolated targets under ignored `tmp/local-startup/` cleaned in `finally` and never touches `.badge-local/site.json`.
- Keep `.badgearchive` and `.badgestudio` backups outside Git; restore validates completely and monotonically unions release ledgers without merging stores. `.badgeevidence.json` is a non-restorable, art-omitted diagnostic for incomplete earned state (outside Git). Never auto-delete originals, selected assets, or backups when unreferenced.

## Product integrity

- Honesty-based activation (no proof systems, points, streaks, leaderboards, rarity tiers, or model-decided earning). Activation commits before its replayable, skippable, reduced-motion-safe ceremony.
- New badges preselect a local source-checked historical quotation from their private two-choice bank (no model call); all `700` catalogue texts/IDs stay globally disjoint (plus close-match gate and retirement ledger). Reserve earned wording on init/restore/recovery; never invent or backfill a missing sealed quote.
- Pre-activation Archive offers `Regenerate quote` only: explicit approval (`Regenerate with Claude` / `Regenerate quote`) runs at most one live attempt (no retries/fan-out, never on load/activation/restore) after first-use/scope-change disclosure. Requests (`<= 12 KiB` in `16 KiB` body) send only title, criterion, optional previewed direction, and shortlist excluding the current quote.
- Prompt v3 / contract v6 accepts only `{ quotationId }` from the shortlist; Badge hydrates text, person, source title, required HTTPS source link, and optional exact English-Wikipedia bio link bound to request and trusted banks (`“text” — Person, Source`; ceilings: `800` graphemes, `3,072` code points, `10,240` bytes, `6,144` UTF-16 units). Grammar/validation/limit changes bump contract version and disclosure fingerprint; failure/cancellation leaves the accepted quote unchanged, and activation seals it.
- Studio strips metadata (filenames, EXIF/GPS/XMP/IPTC/thumbnails/ancillary chunks) on publication and previews before export. Live 3D viewers require mouse rotation, bounded zoom, dynamic lighting + light control, keyboard equivalents, reset, reduced motion, GPU fallback, and touch-intent arbitration (vertical scrolls page, horizontal manipulates badge). Earned replay is passive (one 360-degree turn then rest; static under reduced motion/fallback).

## Visual quality

- Quiet premium field-archive aesthetic (no kitsch, fake CSS 3D, baked highlights, confetti, loot/rarity, glassmorphism, or embedded typography). Update `docs/design/visual-direction.md` and promote a fixture-only reference capture (route, viewport, state, date; superseding prior captures) on visual direction changes.
- Owner's Moebius preference maps to `luminous-ligne-claire` (~1/4 candidate trios, ~1/10 primaries in future `>= 8`-concept campaigns when fit; broad primary mix, never naming the artist or rewriting immutable studies; code-native primaries count only when geometry carries clear-line language).
- Preserve desktop-first + phone-capable layout down to `320px` CSS width (no overflow, all destinations + Studio reachable, safe-area/dvh, `>= 44 × 44px` touch targets, `>= 16px` form text, bounded dialogs/viewers).
