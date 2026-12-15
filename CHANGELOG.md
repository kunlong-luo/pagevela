# Changelog

## Unreleased

## [2.8.6](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.6) — planned (not yet published)

Release candidate; follow [Issue #379](https://github.com/kunlong-luo/pagevela/issues/379) and [project status](./docs/PROJECT_STATUS.md) for exact-SHA delivery and independent published archive verification. No publication date or new archive integrity claim before evidence.

- **Engineering governance / 工程治理：** G0–G2 repository rules, directory and file inventory, and canonical documentation; G3.1–G3.4 CustomSelect keyboard/focus/overlay interaction and Editor, Header, BasicInfoEditor responsibility governance. Existing product behavior and bilingual/theme/responsive contracts preserved; exact evidence in [engineering ledger](./docs/ENGINEERING_ACCEPTANCE_20261124.md).
- **Security / 安全：** cross-spawn 7.1.2 ([#361](https://github.com/kunlong-luo/pagevela/pull/361)), DOMPurify 3.5.1 ([#360](https://github.com/kunlong-luo/pagevela/pull/360)), glob 14.0.6 ([#376](https://github.com/kunlong-luo/pagevela/pull/376)), terser 5.51.4 ([#362](https://github.com/kunlong-luo/pagevela/pull/362)), minimatch 11.0.10 ([#377](https://github.com/kunlong-luo/pagevela/pull/377)); eight initial registry records removed on accepted baseline. Legacy filelist/minimatch v5 path retained, scoped overrides only. [Final security review](https://github.com/kunlong-luo/pagevela/issues/298#issuecomment-7727057082) records actual main audit exit 0 and separate owner confirmation of no unresolved alerts in enabled private scans, not an independently retrieved private alert list.
- **Delivery / 交付：** [#378](https://github.com/kunlong-luo/pagevela/pull/378) independent Pages artifact source-map/path and PWA precache review; all 50 production files matched previous reviewed artifact by SHA-256. No device benchmark or universal security guarantee. Version PR changes metadata/docs only; historical tags/assets and data identifiers remain unchanged.

## [2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5) — 2026-12-04 (published)

> Formal release, complete main CI and same-SHA Pages succeeded; independent downloaded archive verification [#47476863569](https://github.com/kunlong-luo/pagevela/actions/runs/47476863569) and [#47477811428](https://github.com/kunlong-luo/pagevela/actions/runs/47477811428) passed; documentation closeout is tracked in [Issue #351](https://github.com/kunlong-luo/pagevela/issues/351). See [project status](./docs/PROJECT_STATUS.md).

- **Template persistence:** [PR #352](https://github.com/kunlong-luo/pagevela/pull/352) waits for the latest ordered IndexedDB profile commit before automatically dismissing the template center; adds controlled-lock and denial/retry regressions. Original US-template reload passed on Chromium, Firefox and WebKit.

- **Repository-first development:** [#346](https://github.com/kunlong-luo/pagevela/pull/346) establishes AGENTS.md, one-task handoff and exact-SHA delivery gates; main CI and Pages passed. A strictly isolated fresh-session test is not documented.
- **2026-11-26 onboarding replay:** [#343](https://github.com/kunlong-luo/pagevela/pull/343) verifies replay and bilingual text integrity on deployed main `5410202`; see [recovery contract](./docs/ONBOARDING_REPLAY_STARTUP_RECOVERY_20261125.md).

- **2026-11-26 Quick PDF automatic page-gap integrity ([#342](https://github.com/kunlong-luo/pagevela/pull/342), deployed main `d278f889` ([CI](https://github.com/kunlong-luo/pagevela/actions/runs/45744581862) / [Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45745920845))):** Replace sampled rows/columns and near-white thresholds at page boundaries with a complete, bounded-width pixel check over the original 180px search window. Add focused tests for faint edge strokes, white-gap choice and failed readbacks, preserving manual page-break priority. [Acceptance contract](./docs/QUICK_PDF_SMART_SPLIT_INTEGRITY_20261126.md). No performance measurement or new release tag claimed.
- **2026-11-26 emergency backup ([#344](https://github.com/kunlong-luo/pagevela/pull/344), deployed main `70ff3732`):** Provide bilingual manual text copy when clipboard access is denied, and include runtime recovery in the PR cross-browser critical suite. [main CI #45809323743](https://github.com/kunlong-luo/pagevela/actions/runs/45809323743) and [Pages #45812963200](https://github.com/kunlong-luo/pagevela/actions/runs/45812963200) succeeded.
- **2026-11-25 Quick PDF trailing-content preservation [#341](https://github.com/kunlong-luo/pagevela/pull/341), deployed main `626729fc` ([CI #45622118977](https://github.com/kunlong-luo/pagevela/actions/runs/45622118977) / [Pages #45624338741](https://github.com/kunlong-luo/pagevela/actions/runs/45624338741) success):** Replace ~80-row/partial-column trailing whitespace sampling with bounded (≤32,768-pixel bands) full-width/full-height scan, preserving faint one-pixel trailing strokes instead of silently skipping pages. Fail conservatively when canvas readback is unavailable; focused unit tests and [integrity contract](./docs/PDF_TRAILING_CONTENT_INTEGRITY_20261125.md). Full CI, same-SHA deployment and real Android tests are separate gates.
- **2026-11-25 Quick PDF raster memory [#340](https://github.com/kunlong-luo/pagevela/pull/340), deployed main `0c5c445` ([CI #45619738725](https://github.com/kunlong-luo/pagevela/actions/runs/45619738725) / [Pages #45620379121](https://github.com/kunlong-luo/pagevela/actions/runs/45620379121) success):** Add full-canvas pixel/edge preflight before html2canvas, validate the actual capture, reuse the same page canvas rather than allocating one per page, and release pixel buffers on success/failure. Very long documents use a branded warning and text-preserving browser print fallback; no silent downscaling. Tests cover 36MP/16,384 edge limits and a synthetic oversized-browser failure without risking a giant CI allocation. [Details](./docs/QUICK_PDF_MEMORY_GUARD_20261125.md). No version bump or mobile memory benchmark claim.
- **2026-11-25 background save lifecycle [PR #339](https://github.com/kunlong-luo/pagevela/pull/339) verified on main `f88407d0` ([CI #45615761703](https://github.com/kunlong-luo/pagevela/actions/runs/45615761703) / [Pages #45617579641](https://github.com/kunlong-luo/pagevela/actions/runs/45617579641) success):** Flush the existing IndexedDB FIFO as soon as the page becomes hidden, with pagehide fallback; remove beforeunload to preserve BFCache behavior. Unit tests check successful/failed async commits and listener cleanup. This is **best effort**, not an absolute guarantee after OS termination. [Design and acceptance](./docs/BACKGROUND_SAVE_LIFECYCLE_20261125.md).
- **2026-11-25 resume content integrity:** [#334](https://github.com/kunlong-luo/pagevela/pull/334) merged as `07368d64` after [full PR CI #45587102689](https://github.com/kunlong-luo/pagevela/actions/runs/45587102689). Guarded resume replacement, import recovery drafts, form/Markdown roundtrip and photo safety. Main [CI #45588914443](https://github.com/kunlong-luo/pagevela/actions/runs/45588914443) and [same-SHA Pages #45590609387](https://github.com/kunlong-luo/pagevela/actions/runs/45590609387) succeeded; not part of published v2.8.4. [Integrity contract](./docs/RESUME_CONTENT_INTEGRITY_20261125.md).
- **2026-11-25 full browser-data reset (deployed main `bb347487`; not part of v2.8.4 release):** Unify Runtime ErrorBoundary and Help/Privacy reset actions; stop active resume and draft writes before deleting IndexedDB and Pagevela-owned localStorage; explicitly report partial deletion failures instead of pretending the reset succeeded. Add unit and browser E2E coverage. See [complete reset contract](./docs/FULL_LOCAL_DATA_RESET_20261125.md); [main CI #45591475788](https://github.com/kunlong-luo/pagevela/actions/runs/45591475788) and [same-SHA Pages #45593665011](https://github.com/kunlong-luo/pagevela/actions/runs/45593665011) succeeded.

- **2026-11-25 IndexedDB save acknowledgement (merged; verified on main `0fea9fc`):** Replace timer-driven “Saved” indicator with revision-aware acknowledgements after the latest actual IndexedDB commit; handle stale in-flight writes and failures, replay progress for the lazy editor, suppress outdated Ctrl/Cmd+S success toasts, and add latency/failure regression tests. [Acceptance and remaining risks](./docs/INDEXEDDB_SAVE_ACKNOWLEDGEMENT_20261125.md). No version bump or new published artifact yet.

- **2026-11-25 release integrity verification (merged and independently checked):** Add a read-only workflow that downloads the latest/specified published Release, recomputes ZIP/TAR.GZ SHA-256 against the manifest, checks archive stream safety and identical files, and saves an audit report. Add synthetic negative unit tests to CI and verify archives before future tag creation. See [release archive integrity](./docs/RELEASE_ARCHIVE_INTEGRITY_20261125.md). Independent v2.8.4 archive download/checksum verification passed in [workflow #45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817); related documentation is tracked separately.

## [2.8.4](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.4) — 2026-11-24

> **2026-11-24 正式发布已验收：** tag `ea2a65b`；[完整 main CI #45387428722](https://github.com/kunlong-luo/pagevela/actions/runs/45387428722)、[同 SHA Pages #45388989138](https://github.com/kunlong-luo/pagevela/actions/runs/45388989138) 与 [Release #45389125140](https://github.com/kunlong-luo/pagevela/actions/runs/45389125140) 均成功。归档已由 [独立验收 #45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817) 下载与复算。

> **Previous independently deployed pre-release main:** `a8ec3ae15a819c3465a039cf11a659e0ca59afc8` — [full main CI #45372820105](https://github.com/kunlong-luo/pagevela/actions/runs/45372820105) and [same-SHA Pages #45374647806](https://github.com/kunlong-luo/pagevela/actions/runs/45374647806) **success**. The [current assessment is 88/100](./docs/ASSESSMENT.md). This was the independently deployed **pre-v2.8.4 source baseline**; the new v2.8.4 tag/assets must be verified against their own main CI/Pages/Release gates.

- **Data safety:** [#323](https://github.com/kunlong-luo/pagevela/pull/323) rejects stale-tab active resume overwrites in one Dexie transaction and preserves recoverable manual drafts; the persistent bilingual warning no longer obstructs the editor. [#325](https://github.com/kunlong-luo/pagevela/pull/325) prevents same-millisecond profile primary-key collisions with UUID and a monotonic fallback. Neither changes existing stored IDs, the legacy database/channel/lock contract or the published backup format. Old-version already-open tabs and complete photo/metadata conflict recovery remain outside scope.
- **Architecture and user experience:** [#322](https://github.com/kunlong-luo/pagevela/pull/322) isolated persisted-settings sanitization with focused unit tests; [#321](https://github.com/kunlong-luo/pagevela/pull/321) added synthetic A4/US Letter, Chinese/English, 1/3-page Auto Fit coverage and corrected the wording to Estimated Fit; [#319](https://github.com/kunlong-luo/pagevela/pull/319) delivered pre-fit layout restore. These do not certify actual Android Print/Save-as-PDF pagination.
- **Release reliability:** [#317](https://github.com/kunlong-luo/pagevela/pull/317) ensured `build-and-test` fails when dependent browser checks fail, rather than allowing skipped checks. [#324](https://github.com/kunlong-luo/pagevela/pull/324) synchronized dated evidence and historical scoring. Older failed PR runs remain available in GitHub Actions, not reproduced as obsolete `pending` claims in the root README.
- **Docs consolidation:** One bilingual README pair, one [docs index](./docs/README.md), one [current assessment](./docs/ASSESSMENT.md), one [current status](./docs/PROJECT_STATUS.md) and a separate [CI/Pages ledger](./docs/ENGINEERING_ACCEPTANCE_20261124.md); old version specifications moved under `docs/history/versions/`. The unshipped former-site redirect experiment was removed per the owner's no-redirect decision. Local links are checked by `pnpm run docs:check`.



## [2.8.3](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.3) — 2026-11-23 (published)

### Reliability and architecture
- Coordinate local draft history and serialized IndexedDB saves; fix split-pane regression without destructive storage changes.
- Extract split-pane, periodic-history and editor keyboard-shortcut responsibilities into tested hooks, preserving existing save, print and Auto Fit behaviors.
- Fix PWA production app-shell precache and add Chromium production offline navigation checks.

### Quality and delivery
- Full Chromium plus parallel Firefox/WebKit tests, PDF validity and draft-retention regressions, type/lint/i18n/performance gates.
- Protected CI → identical-SHA Pages deploy → Release pipeline, preserving old tags and assets.
- Security Inventory registry audit and refreshed bilingual docs, launch guidance, 84/100 engineering assessment and release acceptance evidence.

### Pending evidence
- v2.8.3 was published from main `501ca26` after successful same-SHA CI, Pages and Release; ZIP/TAR and SHA256SUMS are listed in the Release. Independent download/extraction and checksum comparison remain unrecorded.
- Other Android browsers/system PDF/PWA, GitHub private Dependabot alerts and trademark/platform work remain separately tracked.
- [Acceptance checklist](./docs/V2_8_3_RELEASE_ACCEPTANCE_20261123.md) · [Full release notes](./RELEASE_NOTES.md)


## [2.8.2](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.2) — 2026-10-25

### Pagevela naming and compatibility
- Unified new npm package, release archives, media captures, issue templates and application event names under Pagevela.
- Corrected the official Pages path used by analytics and support prompts.
- New Pagevela workspace backups can still restore historical portable backups.
- New encrypted shares use Pagevela authenticated metadata while preserving decryption of existing v2/v3 share links.
- Preserved historic IndexedDB, cross-tab locking and older release archives rather than breaking saved data or existing downloads.
- Required checks remain full Chromium, Firefox/WebKit, code quality and same-SHA Pages deployment.

### Limits
- This is a brand and compatibility release, not a declaration that every Android browser or device flow passed.
- [Full notes](./RELEASE_NOTES.md) · [Open Android matrix](https://github.com/kunlong-luo/pagevela/issues/262)


## [2.8.1](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.1) — 2026-10-25

### Reliability and QA
- Strengthened direct Quick PDF download E2E: parse every PDF page, require valid geometry and drawing operations, and re-open the browser to verify the saved resume remains unchanged.
- Recorded the owner's real Android WeChat acceptance as **owner-reported PASS**, not Playwright simulation, without inventing device versions or individual PDF/PWA results.
- Documented the supported-device matrix, migration decisions and outstanding legal trademark / offsite listing work in separate tracked reports.
- Preserved browser-local storage compatibility, historical archive filenames and strict CI-to-Pages deployment gates.

### Scope
- No schema/API breaking changes, no new native browser UI components and no inferred global Android certification.
- [Release notes](./RELEASE_NOTES.md) · [Android acceptance](./docs/V2_8_1_ANDROID_RELEASE_ACCEPTANCE.md)


## [2.8.0](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.0) — 2026-10-24

### Product and mobile
- Faster welcome-page rendering before the editor initializes; branded QR scan action beside the Start button.
- Clearer mobile Form / Code / Preview navigation, consolidated quick actions, 44px touch targets, and reachable tool controls.
- Safer mobile preview bottom clearance, keyboard-focused inputs, bottom-sheet menus and tablet viewport handling.
- Tighter bilingual labels, global language control near Theme, unified branded menus/scrollbars and tests prohibiting visible native browser widgets.
- Expanded A4 PDF, resume-portrait, mobile and i18n regression coverage.

### Engineering and release
- Full Chromium, Firefox (2 shards), WebKit (2 shards), headed Firefox check, and a protected build-and-test aggregate.
- Automatic Pages deployment only after successful main-push CI on the same validated commit SHA.
- Stable React/React DOM 19.3.1, Motion 14.4, Lucide 1.59, ESLint 10.13 and Vitest 5.0.5.
- GitHub Release titles use **Pagevela**, while archive filenames use `pagevela-VERSION` starting with the next branded packaging update; existing historical release assets remain available.

### Limits
- ATS diagnostics are guidance, not a hiring-system acceptance guarantee. Workspace backups are unencrypted; moving browsers/devices requires manual export/import.
- Automated responsive and browser tests do not establish complete coverage on physical Android handsets.
- [Detailed release notes](./RELEASE_NOTES.md) · [Compare v2.7.0…v2.8.0](https://github.com/kunlong-luo/pagevela/compare/v2.7.0...v2.8.0)


## [2.7.0](https://github.com/kunlong-luo/pagevela/releases/tag/v2.7.0) — 2026-10-17

### Added and improved
- Renamed the public project and experience to **Pagevela（页帆）**, keeping legacy resume storage and sharing identifiers compatible.
- Simplified first-run welcome → template selection → editing; avoid duplicate onboarding.
- Made the primary mobile ATS PDF export action more accessible.
- Captured genuine welcome-page and editor screenshots in Chinese and English.
- Updated dependencies after automated unit, quality and browser test checks.

### Migration notes
- Official site: https://kunlong-luo.github.io/pagevela/
- Source repository: https://github.com/kunlong-luo/pagevela
- Old `/resume-craft/` Pages URLs are **not redirected**.
- Browser-local resumes do **not** automatically transfer between different website origins; follow [workspace transfer](./docs/WORKSPACE_TRANSFER.md).

## [2.6.0](https://github.com/kunlong-luo/pagevela/releases/tag/v2.6.0) — 2026-10-14

- Added optional Chinese-market 3:4 portrait handling.
- Added complete local workspace JSON import/export with explicit overwrite confirmation.
- Improved interrupted-save settings recovery and regression coverage.
- Originally released under the **Resume Craft** name; historical binaries and archives are retained unchanged.

See [detailed release notes](./RELEASE_NOTES.md) for compatibility and privacy details.
