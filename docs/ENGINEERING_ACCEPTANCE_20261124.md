# Pagevela 工程验收台账 / Engineering acceptance ledger

> **2026-12-05 更新（历史台账名称保留）。** 本文件只记录按提交 SHA 独立核对过的 CI、Pages 与 Release 证据；[项目状态](./PROJECT_STATUS.md) 负责当前摘要，[评分报告](./ASSESSMENT.md) 负责评估。一次 PR 成功 **不能替代**合并后新 main SHA 的完整 CI、同 SHA Pages。

## 已完成的生产验收 / Verified same-SHA deliveries

| 合并内容 | main SHA | 完整主分支 CI | 同 SHA Pages |
| --- | --- | --- | --- |
| v2.8.3 正式发布基线 | `501ca26` | [#45194841125](https://github.com/kunlong-luo/pagevela/actions/runs/45194841125) success | [#45197119172](https://github.com/kunlong-luo/pagevela/actions/runs/45197119172) success |
| #319 Auto Fit 恢复 / #320 文档 | `63edf034` | [#45336130078](https://github.com/kunlong-luo/pagevela/actions/runs/45336130078) success | [#45337438957](https://github.com/kunlong-luo/pagevela/actions/runs/45337438957) success |
| [#322](https://github.com/kunlong-luo/pagevela/pull/322) settings sanitizer | `9a634df` | [#45360517751](https://github.com/kunlong-luo/pagevela/actions/runs/45360517751) success | [#45362570879](https://github.com/kunlong-luo/pagevela/actions/runs/45362570879) success |
| [#321](https://github.com/kunlong-luo/pagevela/pull/321) Auto Fit 矩阵 | `8150287` | [#45362921101](https://github.com/kunlong-luo/pagevela/actions/runs/45362921101) success | [#45364809316](https://github.com/kunlong-luo/pagevela/actions/runs/45364809316) success |
| [#324](https://github.com/kunlong-luo/pagevela/pull/324) 文档、87 分历史复评 | `de81022` | [#45367413632](https://github.com/kunlong-luo/pagevela/actions/runs/45367413632) success | [#45369451198](https://github.com/kunlong-luo/pagevela/actions/runs/45369451198) success |
| [#323](https://github.com/kunlong-luo/pagevela/pull/323) 事务级跨标签页冲突防护 | `da3b68b` | [#45370012956](https://github.com/kunlong-luo/pagevela/actions/runs/45370012956) success | [#45372036914](https://github.com/kunlong-luo/pagevela/actions/runs/45372036914) success |
| [#325](https://github.com/kunlong-luo/pagevela/pull/325) 档案 ID 唯一性 | **`a8ec3ae`** | [#45372820105](https://github.com/kunlong-luo/pagevela/actions/runs/45372820105) **success** | [#45374647806](https://github.com/kunlong-luo/pagevela/actions/runs/45374647806) **success** |
| **v2.8.4 发布** | `ea2a65b` | [#45387428722](https://github.com/kunlong-luo/pagevela/actions/runs/45387428722) **success** | [#45388989138](https://github.com/kunlong-luo/pagevela/actions/runs/45388989138) **success** |
| **后续文档 main** | `dfad007` | [#45396241838](https://github.com/kunlong-luo/pagevela/actions/runs/45396241838) **success** | [#45398234063](https://github.com/kunlong-luo/pagevela/actions/runs/45398234063) **success** |
| **[#332](https://github.com/kunlong-luo/pagevela/pull/332) 引导/模块启动恢复** | `0140b2a` | [#45568793140](https://github.com/kunlong-luo/pagevela/actions/runs/45568793140) **success** | [#45570418074](https://github.com/kunlong-luo/pagevela/actions/runs/45570418074) **success** |
| **[#335 保存回执](https://github.com/kunlong-luo/pagevela/pull/335) + [#338 WebKit 保护](https://github.com/kunlong-luo/pagevela/pull/338)** | `0fea9fc` | [#45584515860](https://github.com/kunlong-luo/pagevela/actions/runs/45584515860) **success** | [#45586651728](https://github.com/kunlong-luo/pagevela/actions/runs/45586651728) **success** |
| **[#334](https://github.com/kunlong-luo/pagevela/pull/334) 简历内容安全** | `07368d64` | [#45588914443](https://github.com/kunlong-luo/pagevela/actions/runs/45588914443) **success** | [#45590609387](https://github.com/kunlong-luo/pagevela/actions/runs/45590609387) **success** |
| **[#337](https://github.com/kunlong-luo/pagevela/pull/337) 完整清理及技术文档** | `bb347487` | [#45591475788](https://github.com/kunlong-luo/pagevela/actions/runs/45591475788) **success** | [#45593665011](https://github.com/kunlong-luo/pagevela/actions/runs/45593665011) **success** |
| **[#339](https://github.com/kunlong-luo/pagevela/pull/339) 切后台保存** | `f88407d0` | [#45615761703](https://github.com/kunlong-luo/pagevela/actions/runs/45615761703) **success** | [#45617579641](https://github.com/kunlong-luo/pagevela/actions/runs/45617579641) **success** |
| **[#340](https://github.com/kunlong-luo/pagevela/pull/340) Quick PDF 内存预算** | `0c5c445b` | [CI #45619738725](https://github.com/kunlong-luo/pagevela/actions/runs/45619738725) **success** | [Pages #45620379121](https://github.com/kunlong-luo/pagevela/actions/runs/45620379121) **success** |
| **[#341](https://github.com/kunlong-luo/pagevela/pull/341) Quick PDF 尾页内容防丢** | **`626729fc`** | [CI #45622118977](https://github.com/kunlong-luo/pagevela/actions/runs/45622118977) **success** | [Pages #45624338741](https://github.com/kunlong-luo/pagevela/actions/runs/45624338741) **success** |
| **[#342](https://github.com/kunlong-luo/pagevela/pull/342) Quick PDF 智能分页边界** | **`d278f8894534c7599da9060777222d942f64d041`** | [#45744581862](https://github.com/kunlong-luo/pagevela/actions/runs/45744581862) **success** | [#45745920845](https://github.com/kunlong-luo/pagevela/actions/runs/45745920845) **success** |
| **[#343](https://github.com/kunlong-luo/pagevela/pull/343) 引导重播回归** | **`54102021093732e0ff2c79be89f03ae4880774d3`** | [#45750449141](https://github.com/kunlong-luo/pagevela/actions/runs/45750449141) **success** | [#45751810942](https://github.com/kunlong-luo/pagevela/actions/runs/45751810942) **success** |
| [#344](https://github.com/kunlong-luo/pagevela/pull/344) 紧急备份剪贴板回退 | `70ff373294ced7a7f703e013d3019a3b0e7fdf0c` | [main CI #45809323743](https://github.com/kunlong-luo/pagevela/actions/runs/45809323743) **success** | [Pages #45812963200](https://github.com/kunlong-luo/pagevela/actions/runs/45812963200) **success** |
| [#346](https://github.com/kunlong-luo/pagevela/pull/346) 仓库优先交接规范 | `0f1abfa3529610fa051f5218268829340ad9a757` | [main CI #45813838172](https://github.com/kunlong-luo/pagevela/actions/runs/45813838172) **success** | [Pages #45815666191](https://github.com/kunlong-luo/pagevela/actions/runs/45815666191) **success** |

**历史版本准备（2026-11-27）：** [Issue #349](https://github.com/kunlong-luo/pagevela/issues/349)；当时基线已部署，v2.8.5 自身门禁尚待独立验证。后续证据见下方 2026-12-05 记录。

**额外发行证据：** [Release #45389125140](https://github.com/kunlong-luo/pagevela/actions/runs/45389125140) success，annotated tag `v2.8.4` 解引用为 `ea2a65b46c8d8211d22489af1e1abe6c4f4be04a`；[独立验证 ZIP/TAR.GZ/SHA256 工作流 #45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817) **success**，已真实下载、读取归档并复算。

**检查含义：** 完整主分支 CI 实际包含 quality、完整 Chromium、Firefox 1/2 和 2/2、WebKit 1/2 和 2/2、cross-browser 汇总以及最终受保护 `build-and-test`。Pages 的 build 与 deploy 必须都为 success；一个绿色的 `Push on main`、`Release workflow` 或 report-only registry audit **不能**替代上述两个门禁。

## 失败及恢复的可追溯记录 / Historical incident pointers

- [#316 的失败 main CI #45320068534](https://github.com/kunlong-luo/pagevela/actions/runs/45320068534) / [跳过的 Pages #45321277493](https://github.com/kunlong-luo/pagevela/actions/runs/45321277493)：旧桌面按钮可访问名称断言与新 UI 不一致；[#317](https://github.com/kunlong-luo/pagevela/pull/317) 修复断言并使被依赖检查失败时 `build-and-test` 明确失败，后续完整 CI/Pages 已成功。
- [#323 旧候选 CI #45362557789](https://github.com/kunlong-luo/pagevela/actions/runs/45362557789)：冲突提示消失；[后续红灯 #45365050460](https://github.com/kunlong-luo/pagevela/actions/runs/45365050460)：常驻 Toast 遮挡 Layout 操作；最终受保护合并并经新 main 重新验收的版本已通过。详情见[冲突技术说明](./CROSS_TAB_CONFLICT_GUARD_20261124.md)。
- 未在本轮独立下载解压 v2.8.3 发布 ZIP/TAR.GZ 并逐一计算 SHA256；GitHub Release workflow 成功和附件存在不能写成档案哈希已经验证。

## 2026-12-05：v2.8.5 正式发布与独立归档验收证据

- [PR #352](https://github.com/kunlong-luo/pagevela/pull/352) 合并 `fec802964686a3bd6be5837a2fef67bd1bb014aa`（2026-12-04）；候选 HEAD `aebd25cab796f9cb47fb7644799e214d897b9d02` / base `2ca434ded87600a81fee3efc16a3aea80055d2a0`，[PR CI #47085134076](https://github.com/kunlong-luo/pagevela/actions/runs/47085134076) success；负责人批准无本地 runner 时使用完整远程 CI，未执行本地完整项目测试。
- [main CI #47304510548](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548)：push、main、精确 SHA，8 个 jobs 成功；[quality](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548/job/144943997083) 61/61 文件、449/449 单测；[Chromium](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548/job/144944311162) 247 passed/1 skipped；[Firefox 1/2](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548/job/144944311089) 117/7、[2/2](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548/job/144944311275) 113/11；[WebKit 1/2](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548/job/144944311084) 117/7、[2/2](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548/job/144944311039) 113/11；headed Firefox 2 passed。合计 1158 passed、37 skipped（不重复计 Release 单测）；原 US 模板刷新用例三引擎执行通过，生产 PWA 离线、cross-browser 汇总和 build-and-test 实际成功。
- [同 SHA Pages #47306280900](https://github.com/kunlong-luo/pagevela/actions/runs/47306280900)：相同 SHA 的 build/deploy 通过；[Release #47306419904](https://github.com/kunlong-luo/pagevela/actions/runs/47306419904)：实际发布前校验 ZIP/TAR SHA256 及 50 个相同文件（4,790,356 未压缩字节），正式 [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5) 已于 2026-12-04 09:26:28 UTC 发布（非 draft、非 prerelease）。annotated tag 对象 `00b466383ac4e88f3d3a189ae6553b28b17fb7fe` 解引用至上述合并 SHA。
- 发布平台元数据（不是独立复算）：ZIP 1,511,261 bytes，SHA256 `8efb36f178d219d5a1fa7415d0abdbad1e75003d6e6a16d6c34e2a3bfd23e89e`；TAR.GZ 1,502,205 bytes，SHA256 `09333d1561f401dfa71e097b8d34c70dfcc8a5434cbea862983f44758887b977`；SHA256SUMS.txt 173 bytes，SHA256 `5996c16bc4645d42b138a6e5c089e5e44293761da984677e2d6d8f5c35c7c2ce`。
- **发布后独立下载通过（两次）**：[#47476863569](https://github.com/kunlong-luo/pagevela/actions/runs/47476863569)（04:06 UTC，artifact `15914540164`）与 [#47477811428](https://github.com/kunlong-luo/pagevela/actions/runs/47477811428)（04:17 UTC，artifact `15914134646`）均为 workflow_dispatch、main、上述精确 SHA，实际日志确认 INPUT_TAG=v2.8.5，10/10 verifier 单测、真实正式附件下载、SHA256/ZIP CRC/TAR 数据流/安全路径/逐文件一致性与报告上传均 success。第二次 [JSON 报告 artifact 15914134646](https://github.com/kunlong-luo/pagevela/actions/runs/47477811428/artifacts/15914134646) 已实际下载并独立核验报告 ZIP SHA256 `d0236ec7f43d68cc11d50a7199dfb36c53f1f0f07acd9e1bfbf6c51965350ce1` 与 artifact metadata 一致、ZIP CRC 通过、读取 JSON。报告 `verified_at_utc=2026-12-05T04:17:14.577901+00:00`，`version=2.8.5`，`files_compared=50`，`uncompressed_bytes_compared=4790356`，ZIP/TAR SHA256 与上一行一致。报告 checks: `manifest_sha256`, `zip_crc_and_stream`, `tar_gz_stream`, `safe_archive_paths`, `zip_tar_identical_contents`。报告保留 30 天，以上字段保留为长期证据；独立检查由远程 verifier 执行，不伪称本地直接下载了正式发布包。历史 v2.8.4 [#46473298233](https://github.com/kunlong-luo/pagevela/actions/runs/46473298233) 不复用于新版本。原失败 [#45932555522](https://github.com/kunlong-luo/pagevela/actions/runs/45932555522) / [#46747320958](https://github.com/kunlong-luo/pagevela/actions/runs/46747320958) 保留，不重写标签或附件。发布门槛通过，[Issue #351](https://github.com/kunlong-luo/pagevela/issues/351) 已关闭，文档 [PR #355](https://github.com/kunlong-luo/pagevela/pull/355) 最终 CI/合并/同 SHA 部署闭环见下方；评分 88/100。

## 2026-12-05：#355 文档闭环与 G0 启动

- #355 final HEAD `4bfe34b55b99df5488f1af9fdebe87ad3544452a` / base `fec802964686a3bd6be5837a2fef67bd1bb014aa`，正常 squash merge；`d6fbdbaeec8c4436659038ac2f7a93da61c6c635` · [PR CI #47478016454](https://github.com/kunlong-luo/pagevela/actions/runs/47478016454) · [main CI #47479638336](https://github.com/kunlong-luo/pagevela/actions/runs/47479638336) · [Pages #47480603358](https://github.com/kunlong-luo/pagevela/actions/runs/47480603358)。本轮重新核对两条 workflow 的 head_sha、event、completed/success 与 PR merged SHA；当前 main 与该 SHA 一致，保护已启用。
- [final #351 acceptance](https://github.com/kunlong-luo/pagevela/issues/351#issuecomment-7432176566) 记录八个 main jobs 全成功：61 文件/449 单测，Chromium 247/1 skipped，Firefox 230/18 skipped，WebKit 230/18 skipped，headed Firefox 2 passed；PWA 离线、93 Markdown/430 links、预算、aggregate/build-and-test 通过；同 SHA Pages build/deploy 与 current-main guard 成功。此处保留前次实际日志证据，不声称本轮重新执行。v2.8.5 正式包仍对应 #352 的 SHA，未变更。
- [G0 #356](https://github.com/kunlong-luo/pagevela/issues/356) 从上述 main 开始，查重仅有 #353/#354 依赖 PR、6 个既有开放 Issues，无同类 G0；分支 `docs/g0-engineering-governance-356`。批准范围为治理 Markdown 与必要 link checker，保持 88/100；候选的 CI、合并与部署尚待实时验证。最终精确证据及后续命令写入 #356，避免递归提交。无新版本或真机证据。

## 未被此台账验证的内容

GitHub 私有安全告警 [#298](https://github.com/kunlong-luo/pagevela/issues/298)、Android 系统打印和安装 PWA [#262](https://github.com/kunlong-luo/pagevela/issues/262)、全纸型/模板/语言 Auto Fit 组合 [#312](https://github.com/kunlong-luo/pagevela/issues/312)、旧版打开标签页与照片/档案元数据冲突恢复 [#282](https://github.com/kunlong-luo/pagevela/issues/282)。负责人已确认过 Android 微信整体验收，但不能扩展为这些分项通过。

[状态](./PROJECT_STATUS.md) · [88 分工程复评](./ASSESSMENT.md) · [版本发布操作](../RELEASING.md) · [历史文档](./history/README.md)


## 2026-12-05：G0 最终验收与 G1 盘点基线

G0 #356 / PR #357 final acceptance: protected merge `d737092073df104f29140d39b74aa0e26a240611`; [PR CI #47482360867](https://github.com/kunlong-luo/pagevela/actions/runs/47482360867), [main CI #47483989939](https://github.com/kunlong-luo/pagevela/actions/runs/47483989939) (8/8 jobs), [same-SHA Pages #47484946821](https://github.com/kunlong-luo/pagevela/actions/runs/47484946821), [final record](https://github.com/kunlong-luo/pagevela/issues/356#issuecomment-7434220574) all passed. 449 unit tests, 247 Chromium passed/1 skipped, four full cross-browser shards plus headed proof; 95 Markdown/462 local links. Release v2.8.5 unchanged (release workflow no-op); 88/100 unchanged. No local full runner or new hardware proof.

[G1 #358](https://github.com/kunlong-luo/pagevela/issues/358) 基于该 SHA 获取完整未截断 Git tree（459 entries / 418 blobs），[唯一盘点清单](./engineering/FILE_INVENTORY.md) 仍为草案。未完成内容和引用审查、忽略规则执行、G1 PR CI/合并/Pages；不预写成功。


## 2026-12-05：G1 初始草案 CI 与第二批审查

[PR #359](https://github.com/kunlong-luo/pagevela/pull/359) 初始 HEAD `1843549e72b460dbc7fcf1aea35858dbb9dcfbf3` 的 [PR CI #47512466853](https://github.com/kunlong-luo/pagevela/actions/runs/47512466853) 完成 success：quality、Chromium、critical cross-browser、build-and-test；main-only shards 按 PR 条件 skipped。[Security Inventory #47512466859](https://github.com/kunlong-luo/pagevela/actions/runs/47512466859) success（仅报告）。此证据不替代完整 G1 引用审查或后续 HEAD CI。新增 16 个精确基线源码条目证据，累计 40/418；378 待审查。[唯一盘点](./engineering/FILE_INVENTORY.md) 增加远程只读证据采集方案（临时 CI 分支限定，运行结果尚待核实）。仍为 Draft，不合并、不发版，88/100 不变。


## 2026-12-05：G1 全量远程扫描已执行，忽略规则修正待复验

[PR #359](https://github.com/kunlong-luo/pagevela/pull/359) HEAD `114f6ad36f2c9c1865bb626497d1cf9864225a76` 的 [完整 PR CI #47515405782](https://github.com/kunlong-luo/pagevela/actions/runs/47515405782) success，quality、Chromium、critical cross-browser、required aggregate success；main-only shard skipped。实际 [quality 日志](https://github.com/kunlong-luo/pagevela/actions/runs/47515405782/job/145659711014) 96 Markdown/468 links、61 unit files；G1 collector 418 条日志与冻结 tree SHA 逐项匹配，412 text/6 binary，[JSON artifact #15930489614](https://github.com/kunlong-luo/pagevela/actions/runs/47515405782/artifacts/15930489614) 上传成功（未独立读取 ZIP）。1683 条词法候选边、1265 URL 记录不等于语义/外部验收。唯一 [清单](./engineering/FILE_INVENTORY.md) 418 行已录入词法证据，其中 56 行有针对性内容证据、362 行需语义复核。实际 post-quality diff 为 OG PNG 修改和两项 Python 缓存；增加 __pycache__/ 与 /artifacts/，最新 CI 复验待完成，不掩盖 OG 跟踪差异。无文件删除、移动、运行时/依赖/版本修改。88/100 不变；保持 Draft，不开启 G2。


## 2026-12-06：G1 忽略规则闭环、核心领域文件审查及 OG 诊断

精确 HEAD `8f98348bd91feaa5f951e77f167394a35085c4e3` [完整 PR CI #47518729585](https://github.com/kunlong-luo/pagevela/actions/runs/47518729585) success；[quality #145670029991](https://github.com/kunlong-luo/pagevela/actions/runs/47518729585/job/145670029991) 449 单测/61 文件、96 Markdown/469 links、418 条冻结记录。两个实际 pyc 忽略通过，promotion 路径 probe 匹配，工作区无 untracked；唯一 tracked diff public/og-card.png，原 blob `cca9ea4c569a84950c2a61fe7ba9b5a3df982db8`、生成 `c973849ae029162616dfc3a11dca978a4db71f1a`，非 clean tracked diff。main 同 SHA [定时 CI #47517804608](https://github.com/kunlong-luo/pagevela/actions/runs/47517804608) success，Pages/Release skipped；此前 push 部署证据仍有效。新增 35 个精确基线源码用途/风险/调用证据，91 targeted、327 lexical-only；CSS retain 修正。新增候选分支 OG 重复生成、像素、分发副本及环境诊断，尚无执行结果；无资产/运行时代码修改。见 [唯一清单](./engineering/FILE_INVENTORY.md)。88/100 不变，仍 Draft，不发版、不启动 G2。


## 2026-12-06：G1 配置/文档语义审查、OG 视觉证据交接与内容修正

精确 HEAD `58c44c2e7815e56ba205c48ad9cb9be0dec3ceab` 的 [完整 PR CI #47598970668](https://github.com/kunlong-luo/pagevela/actions/runs/47598970668) success，quality、Chromium、critical Firefox/WebKit 和 build-and-test 均成功，main-only shards 按 PR 条件 skipped；Quality #145922540648：449 单测/61 文件、96 Markdown/470 links、418 冻结行。main `d737092073df104f29140d39b74aa0e26a240611` 不变；main CI #47517804608 success、同 SHA Pages #47484946821 success；Release v2.8.5 不变。

OG 诊断：Node 24.22.3/Linux x64/@napi-rs/canvas 1.1.0；生成、dist 与两次重渲染 SHA256 均为 `1981f496e5c89fc04896a5689996d9fd00430c72c9abbbe988f297bb0e665864`，重复渲染和 dist 比较均 0 changed pixels；旧 PNG SHA256 `1409fc4ad3a7fb06a675a38ddb12a9f1f46d5418433fc0fd0bc0bd9138d6bafa`，与生成图 148815/756000 像素不同。Git 历史确认 PNG 于 2026-10-11 最后更新，SVG 2026-10-15 改为 Pagevela。旧图视觉检查尚未完成。原 artifact #15965668756 只有 JSON，因此本提交在 scoped CI evidence artifact 中增加生成 SVG/PNG 副本；新 run 尚待验收。

新增 36 个精确基线配置、工作流、根级文档与技术文档语义审查；累计 127/418 targeted、291 lexical-only。README 双语和 docs 索引已核对，原有入口正确无需改动。修复 SUPPORT.md 过时品牌/站点说明；RELEASING.md 最新正式版本改为 v2.8.5，并把 v2.8.4 验收明确标为历史；INDEXEDDB 保存回执文档补充 PR #335 合并和 v2.8.5 交付证据。唯一清单、项目状态同步；不改运行时/依赖/资产/版本，不删移文件。88/100 不变，PR 仍 Draft，G1 未完成，不启动 G2。


## 2026-12-06 — actual OG artifact visual verification and hook/domain review

Candidate `faf868a486b8c95de89964434887ed2652e0861f`: [quality job #146021630670](https://github.com/kunlong-luo/pagevela/actions/runs/47630478408/job/146021630670) success. Independently downloaded [artifact #15979930386](https://github.com/kunlong-luo/pagevela/actions/runs/47630478408/artifacts/15979930386), ZIP SHA256 `6433c587381eca400caf6f7961c2449ae97a0b438737fc2ea5fd0c89badf1bc6` matches GitHub metadata; ZIP CRC passed; entries og-card.png, og-card.svg, report.json. Extracted PNG SHA256 `1981f496e5c89fc04896a5689996d9fd00430c72c9abbbe988f297bb0e665864` matches previous independent CI renders. Opened actual 1200x630 image: Pagevela branding, headline, feature copy, editor/preview illustration and call-to-action visible, no obvious clipping or overlap at native size. No cross-platform equality or external crawler cache claim. Generated blob `c973849ae029162616dfc3a11dca978a4db71f1a` is not yet stored in GitHub object database (direct blob lookup returned 404); binary snapshot replacement is pending. Do not use text contents API for binary. To enable verified byte transfer, temporary branch-only CI prints generated public PNG in base64 chunks; next review must verify reconstructed Git blob SHA before referencing it in an atomic tree update. Public marketing artwork only, no resume/user data. Remove temporary log step before final merge.

18 additional exact-base source files reviewed: provider, starter/templates, eight hooks, localization and domain helpers/types. 145 targeted / 273 lexical-purpose rows remaining; unchanged provisional decisions. No runtime, dependency or existing test edits.



## G1 continuation — component responsibility and dependency review (staged while transfer CI is queued)

Frozen base `d737092073df104f29140d39b74aa0e26a240611`; parent `d0c07ac52c31c0e9d2831078c22f05f03fc36c87`. 64 additional exact-base component/contract contents inspected and recorded with file-specific source line evidence, existing lexical reference counts, responsibilities, compatibility risks and acceptance requirements. 209/418 targeted; 209 remaining lexical-purpose candidates. Provisional decisions remain unchanged, no file deletion, relocation or runtime edit. Findings for later scoped architecture work: Editor, BackupDraftModal, BasicInfoEditor, RawTextImportModal and Header compose multiple feature responsibilities (size/role is a review signal, not a forced split); CustomSelect, Toast and ErrorBoundary import resume store or persistence directly, so future shared-UI independence needs bounded dependency inversion, not a G1 rewrite. Confirm/SettingsPopover/Help/Template dialogs reuse useDialogFocus; preserve accessibility semantics and existing branded controls. Preview composes renderer factory and measured-fit hook; do not merge measurement and pure policy without evidence. Existing backup/template/photo/share flows have persistence/confirmation/validation dependencies and must preserve data boundaries.

At observation [CI #47630838942](https://github.com/kunlong-luo/pagevela/actions/runs/47630838942) for parent `d0c07ac52c31c0e9d2831078c22f05f03fc36c87` remains pending with no jobs returned. Previous `faf868a` Chromium job #146021799364 cancelled while its cross-browser job was still running. CI concurrency cancel-in-progress is enabled. To avoid losing pending PNG-transfer evidence, prepare this substantive documentation commit without advancing the branch until that run's quality log is available. Actual OG image visual verification was recorded in prior checkpoint; no binary update or clean diff claim yet. Current main and release unchanged; no next phase or score change.

