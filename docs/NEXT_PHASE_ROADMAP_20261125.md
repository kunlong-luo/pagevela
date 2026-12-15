# Pagevela 下一阶段工程路线图 / 2026-11-25

> **以证据为准的候选计划，不表示所有事项已交付。** 当前正式版为 [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5)（独立归档下载验收已通过），工程评分 [89/100](./ASSESSMENT.md)。历史决策见 [2026-11-24 原始路线图](./PRODUCT_OPTIMIZATION_ROADMAP_20261124.md)；当前仓库 SHA/流水以 [PROJECT_STATUS](./PROJECT_STATUS.md) 为准。

## 本阶段 P0：先完成真实数据安全闭环

| 任务 | 进度和边界 | 可核验的完成标准 |
| --- | --- | --- |
| [#334 内容不被替换](https://github.com/kunlong-luo/pagevela/pull/334) | **已上线：`07368d64`**；完整 main CI/Pages 已通过 | [主分支 CI #45588914443](https://github.com/kunlong-luo/pagevela/actions/runs/45588914443) 和 [同 SHA Pages #45590609387](https://github.com/kunlong-luo/pagevela/actions/runs/45590609387) 均 success；重载/导入/切表单后现有正文与照片不丢 |
| [#335 真实已保存回执](https://github.com/kunlong-luo/pagevela/pull/335) | **已合并**，只有已提交的最新 IndexedDB 快照可显示已保存 | 合并后的 main SHA 全 CI/Pages；失败、竞争修订、晚订阅及真实储存延迟测试持续通过 |
| [#336 启动读取失败保护](https://github.com/kunlong-luo/pagevela/pull/336) · [#338 WebKit 测试修复](https://github.com/kunlong-luo/pagevela/pull/338) | **均已合并**，WebKit 的 IndexedDB 拒绝访问测试用真实失败操作注入；旧失败 Run 不涂绿 | 最新 main `0fea9fc`：[CI #45584515860](https://github.com/kunlong-luo/pagevela/actions/runs/45584515860) + [同 SHA Pages #45586651728](https://github.com/kunlong-luo/pagevela/actions/runs/45586651728) success |
| [#337 清理全量本地数据](https://github.com/kunlong-luo/pagevela/pull/337) | **已上线：`bb347487`**。两处确认 UI 共用完整清理、等待写入队列、分阶段显示失败 | [清理专项测试](./FULL_LOCAL_DATA_RESET_20261125.md)；[main CI](https://github.com/kunlong-luo/pagevela/actions/runs/45591475788) + [Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45593665011) success，跨来源数据不删；旧版其他标签页仍需先关闭 |
| v2.8.4 归档完整性 | 归档独立校验及发布验收文档已统一，重复 PR #333 已关闭 | [归档工作流 #45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817) success；统一 [发布验收报告](./V2_8_4_RELEASE_ACCEPTANCE_20261124.md)、[发布手册](../RELEASING.md) 和 [Release Notes](../RELEASE_NOTES.md)；不改动已发布附件 |

**发版收敛：** #343、#344、#346 已完成同 SHA 生产验收；[PR #352](https://github.com/kunlong-luo/pagevela/pull/352) 模板持久化修复已通过完整 main CI/Pages，[v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5) 已正式发布。独立下载归档两次验证已通过；[Issue #351](https://github.com/kunlong-luo/pagevela/issues/351) 已关闭；[PR #355](https://github.com/kunlong-luo/pagevela/pull/355) 文档最终 CI、保护合并和同 SHA Pages 验收均完成；#345 已关闭但严格盲测无独立证据，#353/#354 不混入本任务。发布及文档门槛已完成，以下 G0–G7 为现行唯一工程顺序；P1/P2 保留为既有技术背景。状态以 [PROJECT_STATUS](./PROJECT_STATUS.md) 为准。

## 现行工程治理顺序 G0–G7（2026-12-05）

来源：[已批准规格](https://github.com/kunlong-luo/pagevela/issues/351#issuecomment-7431918411)；上一任务 [final #351 acceptance](https://github.com/kunlong-luo/pagevela/issues/351#issuecomment-7432176566)。[G0 #356](https://github.com/kunlong-luo/pagevela/issues/356#issuecomment-7434220574) 已完成；[G1 #358](https://github.com/kunlong-luo/pagevela/issues/358#issuecomment-7505089090) 已完成；[文件清单](./engineering/FILE_INVENTORY.md) 为已验收冻结基线；[G2 #363](https://github.com/kunlong-luo/pagevela/issues/363#issuecomment-7515882323) 已完成；[G3.1 #367](https://github.com/kunlong-luo/pagevela/issues/367#issuecomment-7663443014) 已正式结项（精确证据见工程台账）；G3.2 [G3.2 final acceptance](https://github.com/kunlong-luo/pagevela/issues/370#issuecomment-7666595543) 已正式结项；G3.3 [#372](https://github.com/kunlong-luo/pagevela/issues/372#issuecomment-7673658483) 已正式结项；G3.4 [#374](https://github.com/kunlong-luo/pagevela/issues/374#issuecomment-7686736177) 已正式结项；cross-spawn #361 已完成自动化生产验收；DOMPurify #360 已完成自动化生产验收；glob #376 已完成自动化生产验收；terser #362 已完成自动化生产验收；当前唯一任务为 #298 安全阻塞的 minimatch 修复，v2.8.6、G3.5 与 G4–G7 尚未启动。每阶段内一个可独立验收的改动一个 Issue/分支/PR/会话；发现高优先级数据安全或发布故障时记录理由并先处理唯一阻塞。所有阶段适用 AGENTS 的精确 SHA 门禁；无本地 runner 时使用负责人批准的完整远程 CI，明确证据边界。目标 95+ 仅为方向，正式七维评分按已部署证据调整。

| 阶段 | 边界与交付 | 专项验收 |
| --- | --- | --- |
| G0 工程规范 | AGENTS、唯一现行路线图、[目录规范](./engineering/DIRECTORY_POLICY.md)、双语入口、索引、状态、台账及 AGENTS 链接检查。仅文档与必要脚本 | 本地路径链接检查、确切 HEAD 完整 PR CI、正常保护合并、完整 main CI 与同 SHA Pages；无运行时/资产/版本变化 |
| G1 文件盘点 | 精确 SHA 的 git tracked 清单、哈希、用途与引用证据、retain/optimize/merge/move/archive/delete/ignore/owner-confirm、目标与回滚。检查 .gitignore；仅小范围安全清理 | 静态/动态 import、public URL、构建/脚本/工作流/测试/文档、历史及外部引用核对；git check-ignore、干净构建后差异；不批准任何仅凭名称或重复字节的删除 |
| G2 文档信息架构 | 当前契约、快照、历史、运营分类；单一事实归属、稳定入口；必要时兼容链接；核对 #282（已关闭）、#200/#115（开放）及其剩余风险 | 所有本地链接、受影响 anchor、双语 README、索引、脚本/测试路径、历史证据保留；不凭旧状态关闭 Issue；增强 anchor/外链审计单独分项 |
| G3 组件与设计系统 | 先审 CustomSelect 键盘/overlay 交互；按域拆 Editor、Header、BasicInfoEditor、RawTextImportModal、BackupDraftModal、TemplateCenterModal、Preview；不引入第二套组件库 | 品牌 UI、tokens、focus、键盘/读屏/touch、双语言双主题桌面移动端；行为回归与渲染证据 |
| G4 算法 | ATS C++/C# 边界源正则问题、大小写/别名去重与误报（先复现）；PDF textItemsToLines 最坏 O(N²) 审查、排序聚类及增量均值；Markdown 无损 round-trip；Auto Fit 24 步/4 停滞边界及恢复；PDF raster 全像素安全、内存及扫描代价 | 各自独立任务，边缘输入、正确性、复杂度、合成多栏、基准时耗/内存、内容保留；ATS 标明启发式，不以降低正确性换性能 |
| G5 架构 | Store slices 与 command/use-case 渐进拆分；衡量全档案 read/clear/bulkPut 写放大，等价测试后才考虑增量事务；冲突恢复照片及完整元数据 | atomic snapshot、FIFO、迁移、IndexedDB compare/write、保存回执、旧标签兼容、失败恢复及完整数据回读；禁止一次性架构搬迁 |
| G6 性能 | 先基线再优化：LCP/INP/CLS、输入/预览延迟、React render count、存储 P50/P95、PDF 1/2/3/5/8 页耗时内存、低端 Android/OEM/微信/PWA/系统打印 | 同环境同夹具 before/after；目标 LCP ≤2.5s、INP ≤200ms、CLS ≤0.1 需注明方法与设备；不破坏 hydration 防护与 lazy chunks；构建预算不能当真机数据 |
| G7 工程质量 | scoped strict typing/any、Hooks lint、import boundary/cycle、coverage 基线、算法性质、依赖清单、#298 授权私有告警、#262/#312 真实设备/打印 | 针对回归、跨浏览器、实际运行质量门禁；区分真实设备、私有告警、包校验与 CI；正式七维评分仅凭部署证据复评，先前主观 82.5/100 十二维审查非替代 |

G1 候选（不预批准删除）：favicon.ico（核对实际 SVG）、maskable icon（重复内容仍须验证安全区用途）、OG SVG/PNG 源与生成关系、metadata.json/.env.example AI Studio 残留、未用 logo 候选、PROMOTION.md、Vite 重复依赖声明、陈旧 allowBuilds、no-native-select 测试重叠。G1 记录每项依据，不凭此清单直接删除。

G6 构建参考 [quality log](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548/job/144943997083)：welcome gzip 21.7/45 KiB、初始 JS 163/260、CSS 29.2/32、PWA precache raw 2197/2300、lazy PDF gzip 736.6 KiB；仅为当时构建数据。G0 完成记录及 G1 命令已存于 #356 最终验收；G1 最终验收见 #358；G2 最终验收见 #363；G3.1–G3.4 已正式结项，当前优先解除 v2.8.6 安全阻塞。

### 当前发布阻塞与 G3.4 结项

[Cross-spawn final acceptance](https://github.com/kunlong-luo/pagevela/issues/298#issuecomment-7718073600)、[DOMPurify final acceptance](https://github.com/kunlong-luo/pagevela/issues/298#issuecomment-7718835351)、[glob final acceptance](https://github.com/kunlong-luo/pagevela/issues/298#issuecomment-7721414982) 与 [terser final acceptance](https://github.com/kunlong-luo/pagevela/issues/298#issuecomment-7722721179) 已完成。**当前发布阻塞 / Current release gate:** [#298](https://github.com/kunlong-luo/pagevela/issues/298) remains open; v2.8.6 not started. Sole current task minimatch 11.0.9 → 11.0.10 for [GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w), low severity, affected >=11.0.6 <11.0.10. [Published registry metadata](https://registry.npmjs.org/minimatch/11.0.10) and [upstream tagged manifest](https://github.com/isaacs/minimatch/blob/v11.0.10/package.json) confirm version, integrity, same engines (20 or >=22) and dependency ranges brace-expansion ^5.0.12/@isaacs/nonrecursive-glob-match ^1.1.0. Preserve resolved child versions and old filelist 1.0.6 → minimatch 5.1.9 (outside this advisory; no broad claim of future safety). Keep earlier selector >=7.0.0 <11.0.1 with patched target 11.0.10 and add only affected >=11.0.6 <11.0.10 selector to same target; four modern lock edges (@eslint/config-array, @typescript-eslint/typescript-estree, eslint, glob) and two package/snapshot keys, integrity, mirrored override settings changed; no blanket override. Both grouped candidates #354/#366 still resolve 11.0.9; independent scoped branch from accepted main. Preserve Workbox scoped glob 14.0.6, cross-spawn 7.1.2, DOMPurify 3.5.1, terser 5.51.4, configuration and frozen G1 inventory. Local Node 22.16.0/no pnpm vs required Node 24/pnpm 12.6.0; registry-grounded minimal lock edit, owner-approved full remote CI fallback, frozen install and actual audit mandatory to verify selector/lock compatibility. Acceptance: stable policy, full exact-head PR CI, PWA app-shell/offline and budget, target absent in actual registry log (zero records only if observed), normal protected squash, exact main 8/8, same-SHA Pages/Release no-op, main audit and reassessment. No app/config/version/workflow changes or actual exploitability claim. Registry result does not establish private alert closure. Release-security review next, then v2.8.6 and G3.5 only after applicable gates. No real-device/Windows/physical print/private alert claims.

G3.4 [#374 final acceptance](https://github.com/kunlong-luo/pagevela/issues/374#issuecomment-7686736177): protected squash [#375](https://github.com/kunlong-luo/pagevela/pull/375), exact candidate `586899f0f6853b751b744af85cdd4cad76ee7c5f`, main `db9a10765dbc43cf64b3474add2707519658fd19`; [main CI #49204121732](https://github.com/kunlong-luo/pagevela/actions/runs/49204121732) 8/8, [same-SHA Pages #49205909603](https://github.com/kunlong-luo/pagevela/actions/runs/49205909603) build/deploy, [Release #49205997582](https://github.com/kunlong-luo/pagevela/actions/runs/49205997582) no-op success. 465 unit tests, 808 browser passes including 2 headed, 37 existing skips; formal deployed assessment 89/100 unchanged. v2.8.5 remains the published archive. No measured runtime, real-device or AT/IME claim.

### 历史 G3.4 候选研发交接

G3.3 [#372 final acceptance](https://github.com/kunlong-luo/pagevela/issues/372#issuecomment-7673658483): protected squash [#373](https://github.com/kunlong-luo/pagevela/pull/373), exact head `e8872dc8853192bc06dd1ec0fd5a27ab5af5575a`, main `bf8203e478c5d6b994eb6b18240110ee7da0d92c`; [PR CI #49115121997](https://github.com/kunlong-luo/pagevela/actions/runs/49115121997), [main CI #49116417017](https://github.com/kunlong-luo/pagevela/actions/runs/49116417017) (8/8), [same-SHA Pages #49117747807](https://github.com/kunlong-luo/pagevela/actions/runs/49117747807) build/deploy and [Release #49117838592](https://github.com/kunlong-luo/pagevela/actions/runs/49117838592) no-op success; v2.8.5 unchanged. 459 unit tests, 784 browser passes including headed Firefox 2, 37 existing skips, 24/24 new Header cases on both final PR and main. Formal 89/100 unchanged. No measured runtime or real-device/AT/IME evidence.

G3.4 [#374](https://github.com/kunlong-luo/pagevela/issues/374) — BasicInfoEditor 求职意向标签转换最小职责提取，唯一分支 `refactor/g3-basic-info-tags-374`。新增 `src/lib/basic-info-tags.ts` 和 `src/tests/basic-info-tags.test.ts`，保持原 UI、标签草稿、事件顺序、焦点、字段、校验、Markdown/持久化链路；扩展 critical-flows EN/ZH × light/dark × desktop/320px mobile。纯函数保持分隔符、顺序、大小写、旧重复项、空输入 no-op 和删除语义。当前候选尚未验收；exact-head PR 完整 CI → 正常保护合并 → main 八项 CI → 同 SHA Pages/Release 核验 → 七维复评与结项。实时证据及续接以 #374 为准。已批准完整远程 CI（本地 Node 22.16.0、无 pnpm/checkout/GitHub DNS）；不声称本地、实测性能、真机或 AT/IME 验收。

## 下阶段 P1：性能与移动端真实体验（既有背景）

1. **页签生命周期与保存耐久性（[#339](https://github.com/kunlong-luo/pagevela/pull/339) 已通过 main CI/Pages）：** [切后台提前写入专项说明](./BACKGROUND_SAVE_LIFECYCLE_20261125.md)。 检查 `pagehide`、`visibilitychange`、手机杀进程及离线断电：异步 IndexedDB 写入不能在页面终止后得到完成保证。先记录等待写入、失败/恢复与重载回读 E2E，考虑更早的写入触发和离开页面前的状态提示；不伪称「关闭即保证保存」。
2. **长简历/弱设备 Quick PDF（#340/#341/#342 已上线验收）：** [#340 内存预算与分页缓冲复用](./QUICK_PDF_MEMORY_GUARD_20261125.md) 已通过 [CI #45619738725](https://github.com/kunlong-luo/pagevela/actions/runs/45619738725) / [Pages #45620379121](https://github.com/kunlong-luo/pagevela/actions/runs/45620379121)；[#341 尾页内容完整性](./PDF_TRAILING_CONTENT_INTEGRITY_20261125.md) 已通过 [CI #45622118977](https://github.com/kunlong-luo/pagevela/actions/runs/45622118977) / [Pages #45624338741](https://github.com/kunlong-luo/pagevela/actions/runs/45624338741)。目前 [#342 智能分页白色间隔全宽确认](./QUICK_PDF_SMART_SPLIT_INTEGRITY_20261126.md) 已通过 [完整 main CI](https://github.com/kunlong-luo/pagevela/actions/runs/45744581862) 与 [同 SHA Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45745920845)（`d278f889`）。后续量化 A4/Letter、1/2/3/5/8 页的 Canvas 内存峰值、CPU、失败草稿保留与实际打印分页，严禁把静态预算视为 Android 真机实测性能改进。ATS 提交优先保留文字的浏览器打印。

3. **Android 验收矩阵。** 按 [#262](https://github.com/kunlong-luo/pagevela/issues/262) 分别记录微信内置浏览器、Chrome、OEM、安装后 PWA 的 PDF 下载/打印、应用回前台和离线。负责人确认的微信整体成功继续保留，但不扩展到尚未测试的每个分项。
4. **Auto Fit 收敛与打印。** 按 [#312](https://github.com/kunlong-luo/pagevela/issues/312) 在完整纸型/语言/内容组合中收集实际页面测量和打印结果，保留撤销与字号底线，不承诺任意文档可强制一页。

## 下阶段 P2：架构与治理（既有背景）

- **拆分 Store、Editor 和 PDF 导出域：** 以真实输入延迟、预览更新时间和 chunk 体积数据先建基线，然后拆分，禁止一次性全局迁移触发数据损坏。
- **旧版/多标签页数据协议：** 沿用 `resume-craft` IndexedDB、Web Lock 和 BroadcastChannel 兼容标识；处理仍存活的旧代码标签页、照片和完整档案元数据竞争，并能恢复冲突副本。
- **安全与文档：** [GitHub 私有告警 #298](https://github.com/kunlong-luo/pagevela/issues/298) 另行授权审查；历史评分、版本 release、站外推广材料不与当前工程验收混淆。原生浏览器 `alert/confirm/prompt/tooltip` 继续不进入产品 UI。

## 每一项必须一致的交付标准

先确定故障复现或性能基线，再提交最小变更和自动回归。PR 的 quality、完整 Chromium、Firefox/WebKit 检查和 `build-and-test` 必须成功；合并到 main 后按**准确 SHA**重新独立核对完整 CI 与 Pages build/deploy。只读 Release 归档验收、正式版本更新、Android 真机单项验收分别记录，互相不能替代。评分只对通过门禁、实际在线且具备证据的改善重新评估。

[文档目录](./README.md) · [项目状态](./PROJECT_STATUS.md) · [工程评分](./ASSESSMENT.md) · [历史路线图](./PRODUCT_OPTIMIZATION_ROADMAP_20261124.md)
