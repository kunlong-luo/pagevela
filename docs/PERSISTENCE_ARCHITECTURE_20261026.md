# Pagevela persistence architecture / 2026-10-26

> Current contract: preserve FIFO, durable revision acknowledgements, transactional compare/write, recovery and legacy compatibility identifiers. Dated implementation checkpoints below preserve their original evidence and pending states. The final template-commit fix #352 subsequently shipped in v2.8.5; [final #351 acceptance](https://github.com/kunlong-luo/pagevela/issues/351#issuecomment-7432176566) and [engineering ledger](./ENGINEERING_ACCEPTANCE_20261124.md) supersede earlier candidate-only wording. Current deployment and remaining risks: [PROJECT_STATUS](./PROJECT_STATUS.md). No new local/hardware verification is implied.

## Problem and change

Editor shortcuts previously called `resumeRepository.saveSnapshot` directly while the debounced autosave coordinator used its own serialized write queue and Web Locks. These two paths could race and commit an older snapshot after a newer one.

Both immediate Ctrl/Cmd+S and debounced saves now enter `activeResumePersistence` through `saveNow` or `schedule`. The coordinator has one FIFO promise chain and one existing browser write-lock name. An immediate write cancels its pending timer and supersedes the previously scheduled snapshot; writes already in flight complete before it. Profile-settings write-ahead entries are acknowledged **only after** successful IndexedDB writes.

Existing database / write-lock / BroadcastChannel names are declared in `src/lib/resume-storage-contract.ts` as backward-compatible data protocol identifiers, **not public product branding**. This refactor does not rename the IndexedDB, migrate any user data, or change service worker scope.

Unit tests inject a persistence writer to cover coalescing, manual-save FIFO ordering, queued autosave, failure recovery, and legacy identifier stability without touching real resumes.

## Architecture boundaries

1. `src/main.tsx` bootstraps IndexedDB and creates the Zustand store only after reading its persisted snapshot.
2. `src/store/useResumeStore.ts` owns in-memory editable state, derived settings and actions.
3. `src/lib/resume-persistence.ts` is the **single ordered writer for active markdown/profiles/JD snapshots**; `src/lib/resume-repository.ts` performs Dexie transactions. Do not bypass the coordinator when saving the active snapshot.
4. `src/lib/pending-profile-settings.ts` handles the small synchronous settings journal. It is not a second source of truth for markdown or photos.
5. Separate draft-history operations still use repository methods; these are a future concurrency-review boundary, not covered by active-snapshot ordering.
6. Workspace backup import/restore must flush pending active writes before replacing data.

## P1 architecture extraction (merged as PR #283, 2026-10-26)

- Split-pane pointer geometry, RAF coalescing, event listener cleanup, last-pointer persistence and double-click reset are isolated in `useResizableSplitPane`. **2026-11-22 follow-up:** the split-handle E2E double-click reset was failing across browsers because the drag-disabled tooltip could replace its trigger DOM during a click sequence; see [current status](./PROJECT_STATUS.md). Do not mark P1 full regression acceptance passed until main CI and same-SHA Pages succeed.
- The 3-minute historical draft rotation is isolated in `usePeriodicDraftHistory` with a pure, tested retention policy (five automatic drafts plus existing manual drafts) and a per-workspace in-flight guard.
- **Historical snapshot as of 2026-10-26:** draft history then shared IndexedDB with manually edited drafts; the subsequent #293 atomic transaction and FIFO coordination addressed this writer-race risk on 2026-11-22, as documented below.
- **Historical snapshot as of 2026-10-26:** the component then retained keyboard shortcuts, storage notifications and presence announcements for follow-up PRs. These extractions have since been delivered (#307 and #310); see the dated addendum below. No native browser dropdown/confirmation widgets were introduced.

## Follow-up review (not implemented here)

- Isolate autosave history, shortcuts and window-event handling from `EditorWorkspace` into composable hooks.
- Split `Editor.tsx` (921 lines) and `useResumeStore.ts` (~1043 lines) by editor modes, state domain and side effect boundary, preserving selectors and dynamic imports.
- Evaluate a *non-destructive* IndexedDB brand rename only with a cross-version rollback design, data-copy verification and real browser upgrade tests.
- Keep the no-native-popup/select UI policy, route lazy loading, full Chromium/Firefox/WebKit gates, PDF text integrity and mobile layout acceptance unchanged.

## Acceptance

Run `pnpm run typecheck`, `pnpm run lint`, `pnpm run test`, `pnpm run build`, and the required Chromium and cross-browser suites. This change must not alter the already published v2.8.2 tag or downloadable assets.

## 2026-11-22: draft history atomicity

- `resume-draft-persistence.ts` shares one FIFO across manual create/rename/delete, periodic snapshots, export reads, and the explicitly confirmed portable-workspace replacement barrier. UI shows a success message only **after** the repository mutation commits.
- `resumeRepository.mutateDrafts` reads and transforms the current list **inside the same Dexie read/write transaction**, preventing stale read/replace overwrites even if `navigator.locks` is unsupported. The coordinator additionally acquires the existing write lock when available, shared with active resumes and full workspace restore.
- The timed rotation uses fresh current editor state **when its queued update executes**, so a timer queued during workspace restoration cannot replay old data after the import.
- Tests cover overlapping writes, delete/rename vs timer, restore barriers, ordered reads, no-op handling and recovery after failed writes. Existing IndexedDB names, schema, portable backups and Web Lock names are preserved.

## 2026-11-24: Editor-side lifecycle extraction fully verified

- [PR #307](https://github.com/kunlong-luo/pagevela/pull/307) extracted global keyboard shortcuts into `src/hooks/useEditorKeyboardShortcuts.ts`, preserving Ctrl/Cmd+S, Ctrl/Cmd+P, Ctrl/Cmd+Shift+F and autosave coordinator semantics; its earlier same-SHA main CI/Pages evidence remains documented in [project status](./PROJECT_STATUS.md).
- [PR #310](https://github.com/kunlong-luo/pagevela/pull/310) extracted `BroadcastChannel` presence and storage-health toast effects into `src/hooks/useEditorSafetyNotifications.ts`, preserving existing channel and `STORAGE_HEALTH_EVENT` identifiers. The merged commit `16b11ff2a6e713ab0567c6548406252c659dd5ff` has [full main CI](https://github.com/kunlong-luo/pagevela/actions/runs/45305029314) including Chromium, Firefox/WebKit and final `build-and-test` plus [same SHA Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45307035196), both **success**. See [hook behavior contract](./EDITOR_SAFETY_NOTIFICATIONS_20261124.md).
- This does **not** implement two-tab conflict resolution or guarantee lossless merge of simultaneously edited resumes: the presence channel warns rather than resolving writes. Domain isolation in the ~1,043-line Zustand store, measured Auto Fit, parser/export modularity and full Android real-device QA also remain open.
- The currently published `v2.8.3` ZIP/TAR archives belong to tag SHA `501ca26`; later main commits are deployed, not automatically repackaged. A new version requires a separate release procedure.


## 2026-11-25：实际 IndexedDB 提交回执（待 PR / 主分支验收）

**候选变更，不属于已发布 v2.8.4。** 原来的 `handleMarkdownChange` 仅凭打字定时器更新「已保存」，与实际 IndexedDB 提交脱钩。新 `activeResumePersistence.subscribeProgress` 按写入修订序号报告 `idle/saving/saved/failed`，旧快照落盘不使正在编辑的新快照变成「已保存」。懒加载编辑器订阅当前状态，写入失败在 Header 维持失败显示；Ctrl/Cmd+S 旧快照提交不向有更新改动的用户弹出虚假的成功通知。

单元测试覆盖慢写入、交错修订、失败恢复、晚订阅和手动保存过期快照；完整操作、检查项与剩余风险见 [IndexedDB 保存回执验收报告](./INDEXEDDB_SAVE_ACKNOWLEDGEMENT_20261125.md)。该报告仅作为候选代码的验收清单；PR CI、合并后 main CI 与同 SHA Pages 未齐全之前，不写为完成。


## 2026-11-25: Backgrounding and BFCache save lifecycle (PR candidate)

- `src/lib/resume-lifecycle.ts` connects `visibilitychange` (`hidden` only) and `pagehide` to the existing `activeResumePersistence.flush()` queue; there is no new writer, localStorage markdown fallback or second storage baseline. It moves the flush attempt earlier when the editor is backgrounded by a mobile OS.
- `main.tsx` keeps the Zustand persistence subscription alive for the **page lifetime**, including BFCache restores; the old `beforeunload` unsubscribe/flush hook is removed. Read [background lifecycle acceptance](./BACKGROUND_SAVE_LIFECYCLE_20261125.md).
- Neither lifecycle event can synchronously await IndexedDB; a browser kill or abrupt power loss may still discard in-flight edits. Latest committed revision alone controls the `saved` status. Full unit/CI and new main+Pages must pass before calling the follow-up deployed.

## 2026-12-03：模板库自动完成与数据库提交时序（#349 修复候选）

- 证据：main `2ca434de` 的 [main-push CI #45932555522](https://github.com/kunlong-luo/pagevela/actions/runs/45932555522) 与 [定时 CI #46747320958](https://github.com/kunlong-luo/pagevela/actions/runs/46747320958) 均在 `international-market.e2e.ts` 的 US 模板刷新后选中状态失败（首次和重试）；[定时 CI #47020045745](https://github.com/kunlong-luo/pagevela/actions/runs/47020045745) 成功，但不能代替生产 push 门禁。
- 源码机制：`applyTemplate` 同步更新轻量 settings 和 Zustand、清除旧 settings journal；正文/档案由 `main.tsx` 订阅通过 350ms 防抖队列保存。模板库原先立即自动关闭，重载时启动代码优先读取已提交 IndexedDB 档案。不能把新设置单独重放到旧正文。该时序与两次失败吻合，但未在完整应用本地复现，尚不能证明是唯一根因。
- 候选范围：只调整 `TemplateCenterModal.tsx` 的模板库确认/重试，复用 `activeResumePersistence.saveNow` 与当前快照比较；自动关闭等待真实提交，保存期间防重复确认，失败保留明确双语提示和重试机会，允许用户主动关闭以保留备份入口。未改变持久化协议、跨标签事务、旧版恢复规则或其他应用模板入口；未承诺浏览器强杀时保存。测试增加受控 Chromium Web Lock 阻塞场景，释放锁后立即断言真实 IndexedDB 正文和档案市场/纸张/日期一起落盘并重载；旧回归不删、不延长等待掩盖竞争。
- 本地有限验证：Node 22 的独立队列时序模型 3/3 通过（同步偏好不代表提交、等待提交后完成、拒绝写入不报告完成）。这不是仓库代码的 Vitest/Playwright 测试；完整 checkout 无法克隆（DNS），Node 24/pnpm 不可用，系统 Chromium 启动后本地 HTTP 导航被环境策略拒绝（ERR_BLOCKED_BY_ADMINISTRATOR）。完整应用复现、实际代码本地测试/构建、故障注入与双语交互仍待验证，不给工程评分加分。
- 下一验收：可用工作区按 AGENTS.md 安装锁定依赖，复现原失败，运行新增及原国际市场回归、模板库回归和保存/冲突相关测试，检查失败与重试行为；通过本地质量/构建门禁后再走 PR、生产及发版门禁。当前不启动下一个任务。

### 2026-12-03：首个 PR CI 通过与失败重试补强

- [PR #352](https://github.com/kunlong-luo/pagevela/pull/352) 首个 HEAD `a3d5a8179afa671cfe5899f2738938ae09e6760d` 的 [CI #47031873090](https://github.com/kunlong-luo/pagevela/actions/runs/47031873090) 已通过。实际 Chromium 日志：247 项，246 通过、1 跳过；原 US 重载测试和受控 Web Lock 测试均执行并通过。quality、Firefox/WebKit 关键回归及 build-and-test 均成功。该证据仅适用于首个 HEAD，不等于已上线。
- 复查发现保存中仍允许切换模板/筛选项，禁用主按钮会继承完成态绿色。本轮阻止保存期间的模板/筛选切换，独立显示保存中中性状态；显式关闭及备份入口保留。新增单次 Web Lock 拒绝测试：保留对话框和原已提交正文，显示失败、允许重试，重试后重载验证正文及市场/纸型。修正新增测试的确认对话框正则，不改变既有断言。新增代码尚待当前 HEAD CI 与完整本地运行。
- 本轮实际环境复查：`git ls-remote` 无法解析 github.com，Node v22.16.0、pnpm 不存在；系统 TypeScript 5.8.3 不替代项目固定版本。没有完成完整本地复现、构建、测试或真实设备验证。继续同一 #349/#352，保持草稿和评分 88/100；当前本地任务未结束，不生成下一任务命令。
