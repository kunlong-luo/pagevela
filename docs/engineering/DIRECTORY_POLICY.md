# Directory and file lifecycle policy / 目录与文件治理规范

Approved scope: [G0 #356](https://github.com/kunlong-luo/pagevela/issues/356); [owner specification](https://github.com/kunlong-luo/pagevela/issues/351#issuecomment-7431918411). This contract governs future changes; it does not approve individual deletions or imply a migration has occurred. [AGENTS](../../AGENTS.md) owns development rules; [roadmap](../NEXT_PHASE_ROADMAP_20261125.md) owns sequencing; [index](../README.md) owns navigation.

## Current layout and ownership

| Location | Responsibility |
| --- | --- |
| Root | Canonical bilingual READMEs, AGENTS, license, security/contributing/support/conduct, package/lock/config, required build entry; no temporary reports |
| `src/components`, `src/hooks`, `src/pages` where present | Existing UI, reusable behavior and route composition |
| `src/store`, `src/lib`, `src/i18n` | Existing state, persistence/domain/shared logic, bilingual translations |
| `public/` | URL-served favicon, PWA, SEO, social assets; stable URLs are contracts |
| `src/assets/` | Imported runtime assets where applicable |
| `src/tests/`, colocated tests, `e2e/` | Existing unit/integration/browser tests; keep until configs and checks migrate |
| `scripts/` | Maintained quality/build/release/media tooling |
| `.github/` | Workflows, templates, governance and README assets |
| `docs/` | Current status, assessment, roadmap, evidence ledger and active technical notes |
| `docs/engineering/` | Engineering policy (introduced by G0) |
| `docs/history/`, `docs/channel-refresh/` | Historical evidence/version notes; separate external publication tracker and assets |

Generated outputs are not source by default. Published release tags/assets and historical engineering evidence are immutable. Existing paths remain authoritative; G0 changes no runtime path.

## Incremental target (not current tree)

- `src/app/`: bootstrap, routes and providers; `src/pages/`: route compositions.
- `src/features/`: resume-editor, resume-preview, profiles, templates, auto-fit, ats, pdf-export, resume-import, workspace-backup, share, onboarding. Introduce only when a bounded task warrants it.
- `src/domain/`: pure models, rules, parser/serializer; no React/Zustand/browser imports. `src/infrastructure/`: storage, crypto, browser IO; `src/shared/`: UI, hooks, i18n, theme independent of resume business state; `src/assets/`: imported assets.
- `tests/{unit,integration,e2e,fixtures,helpers}/` and `scripts/{quality,build,release,media}/` are possible targets, not instructions to move everything. Retain existing configuration and path-sensitive tooling until a scoped migration verifies equivalence.
- Keep canonical docs entry paths stable. New or deliberately relocated contracts may use `docs/{architecture,design-system,engineering,testing,release}/`; historical records may use `docs/history/{assessments,releases,versions,decisions}/`. Keep channel-refresh separate. No empty folder proliferation or simultaneous bulk migration.

## Classification and decisions

G1 starts from exact SHA and `git ls-files` / blob hashes. For every tracked path record category, purpose/owner, reference evidence (or inspected absence), decision, destination, compatibility/rollback risk, and test proof. Categories: source, test/fixture, tooling/config, URL-served/imported asset, active contract, historical evidence, marketing, generated output, uncertain.

| Decision | Required evidence and action |
| --- | --- |
| retain | Current behavior, contractual/public URL, configuration, history or necessary ownership; document why |
| optimize | Measured issue and regression/benchmark; keep purpose and compatibility |
| merge | Same responsibility and equivalent behavior; choose canonical owner, update callers/links, verify no role lost |
| move | Justified destination and inbound references; update imports, globs, scripts, tests, docs, workflows and public URLs in same scoped change |
| archive | Superseded but historically valuable; preserve original conclusions/date, history and navigation; mark historical |
| delete | Demonstrated obsolete role, no necessary references or external obligation, approved scope and rollback; not based on age/name/size alone |
| ignore | Confirm actual generated paths, `git check-ignore` and clean build/test diff; existing tracked file needs separate explicit decision |
| owner-confirm | Unclear external use, licensing, publication or ownership: retain until owner confirms |

Check static/dynamic imports and globs, workers, configuration, manifest/SEO/PWA references, public URLs, script commands, CI/workflow paths, tests/string assertions, docs/anchors, Git history, downstream/external integrations and platform requirements. Identical bytes do not prove identical roles. Do not erase storage/share identifiers, historical evidence or published artifacts. A failed search alone is not deletion evidence. Record before/after inventory, destination and rollback commit; use small normal PRs.

## Ignore and naming rules

Evaluate actual output paths before adding ignores: `/artifacts/`, release output/verification directories, build caches, `*.tsbuildinfo`, `__pycache__/`, `*.py[cod]`, `.pytest_cache/`, `.venv/`, OS/editor temporary files. No ignore of lockfiles, shared config or assets required before build. Document generated-but-tracked publication exceptions (e.g. OG image) with source, generation command, reason, renderer/environment, stable public URL, snapshot-vs-build hashes and expected diff. Distinguish byte reproducibility from decoded pixel equality and visual approval; a same-runner repeat is not cross-platform evidence. Do not hide a tracked regeneration diff by ignore/reset. If the build intentionally regenerates a tracked publication snapshot, record the actual diff and either prove a clean output strategy or explicitly justify the exception with acceptance criteria. Never commit private exports, real resumes, credentials or temporary logs. G0 changes no ignore patterns. G1 verifies narrow generated-output ignores and establishes a general post-quality clean-worktree gate; any tracked or unignored regeneration difference must be investigated, not reset or hidden.

Use existing domain conventions: PascalCase React components, useX hooks, descriptive lower-kebab modules where applicable, stable canonical doc names, dated immutable records. One responsibility per module; size is a review signal, not a forced split threshold. Compatibility re-exports/stubs need a reason and removal criteria. Avoid rename-only churn.

## Documentation ownership and completion

[Status](../PROJECT_STATUS.md) = mutable current snapshot; [assessment](../ASSESSMENT.md) = formal seven-dimension score; [ledger](../ENGINEERING_ACCEPTANCE_20261124.md) = verified historical evidence; roadmap = single plan; docs index = navigation; bilingual root READMEs = usage; [CHANGELOG](../../CHANGELOG.md) = changes; [RELEASE_NOTES](../../RELEASE_NOTES.md) = public notes; [RELEASING](../../RELEASING.md) = process. Link to owners instead of duplicating current status. Preserve historical decisions. A dated contract can document design rationale and evidence but must not override current source, current status, or the canonical roadmap. Keep headings and paths stable when possible; if relocation is justified, preserve inbound anchors or provide a compatibility pointer and validate callers. Historical and operations documents must be identified as such; drafts are not publication proof. Use the documentation index as the role-based entry point, not a second status dashboard. Local file-link check includes AGENTS and docs recursively; affected anchors and external URLs require explicit checks (current checker does not verify them).

Before completion verify before/after tracked inventory, evidence for each classification, no accidental tracked build outputs, no lost history, all affected imports/build/test/docs/SEO/PWA references, no data protocol change, scope-specific regressions and exact-head PR CI, protected merge, full exact main CI and same-SHA Pages. Distinguish deletion from move/archive. Unknown external use needs owner sign-off before any destructive change; retain owner-confirm in place until then, with explicit limitations and future acceptance criteria. Record evidence and one next action in the Issue.
