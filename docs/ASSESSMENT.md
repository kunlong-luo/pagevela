# Pagevela 当前工程复评 / Current engineering assessment

> **截至 2026-12-13 UTC：89/100**（项目自定的七维度定性工程评分，不是第三方认证）。评分以已完成 **main 完整 CI 和同 SHA Pages build/deploy** 的代码为准；PR 通过但未部署、文档整理、未独立测试的 Android/打印场景不额外加分。

> **后续同日版本交付（评分保持 88）**：v2.8.4 正式 tag `ea2a65b` 通过 [CI](https://github.com/kunlong-luo/pagevela/actions/runs/45387428722)、[Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45388989138)、[Release](https://github.com/kunlong-luo/pagevela/actions/runs/45389125140)；此前纯文档 main `dfad007` 也通过 [完整 CI](https://github.com/kunlong-luo/pagevela/actions/runs/45396241838) 和 [同 SHA Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45398234063)。下文 `a8ec3ae` 是评分所依托的原始**功能验收基线**，不是最新 main。

> **2026-11-26 最新核验（仍为 88/100）：** [#343](https://github.com/kunlong-luo/pagevela/pull/343) 已上线，当时独立验收主分支 `54102021093732e0ff2c79be89f03ae4880774d3`（[完整 CI](https://github.com/kunlong-luo/pagevela/actions/runs/45750449141) / [同 SHA Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45751810942) 均成功）；[#342](https://github.com/kunlong-luo/pagevela/pull/342) 已验收，历史证据见 [工程台账](./ENGINEERING_ACCEPTANCE_20261124.md)。缺少低端 Android CPU/Canvas 内存峰值和真实打印/PWA/OEM 组合验收，性能仍 **8/10**。


> **2026-11-27 后续集成：** #344（[main CI #45809323743](https://github.com/kunlong-luo/pagevela/actions/runs/45809323743) / [Pages #45812963200](https://github.com/kunlong-luo/pagevela/actions/runs/45812963200)）和 #346（[main CI #45813838172](https://github.com/kunlong-luo/pagevela/actions/runs/45813838172) / [Pages #45815666191](https://github.com/kunlong-luo/pagevela/actions/runs/45815666191)）均已同 SHA 验收；当时已验证基线 `0f1abfa3529610fa051f5218268829340ad9a757`。#345 已关闭但严格全新会话盲测无独立证据。[Issue #349](https://github.com/kunlong-luo/pagevela/issues/349) 为版本准备；正式 Release 仍 v2.8.4。评分保持 88/100，详见 [PROJECT_STATUS](./PROJECT_STATUS.md)。

> **2026-12-05 复评：88/100（不变）。** [PR #352](https://github.com/kunlong-luo/pagevela/pull/352) 模板持久化提交时序修复已上线，[main CI #47304510548](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548)、[同 SHA Pages #47306280900](https://github.com/kunlong-luo/pagevela/actions/runs/47306280900)、[Release #47306419904](https://github.com/kunlong-luo/pagevela/actions/runs/47306419904) 均 success，正式 [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5) 已发布；当时已验证发布基线 `fec802964686a3bd6be5837a2fef67bd1bb014aa`。修复恢复原先预期的保存可靠性，不重复给已计分的数据可靠性增分；独立下载归档 [#47476863569](https://github.com/kunlong-luo/pagevela/actions/runs/47476863569) / [#47477811428](https://github.com/kunlong-luo/pagevela/actions/runs/47477811428) 已验收且 JSON 报告复核通过，不重复计分；实际 Android/系统打印与私有告警缺口仍在。详见 [项目状态](./PROJECT_STATUS.md) 和 [工程台账](./ENGINEERING_ACCEPTANCE_20261124.md)。

> **2026-12-05 文档闭环及 G0 复评：88/100（不变）。** #351 最终完成，#355 的 `d6fbdbaeec8c4436659038ac2f7a93da61c6c635` · [PR CI #47478016454](https://github.com/kunlong-luo/pagevela/actions/runs/47478016454) · [main CI #47479638336](https://github.com/kunlong-luo/pagevela/actions/runs/47479638336) · [Pages #47480603358](https://github.com/kunlong-luo/pagevela/actions/runs/47480603358) 均成功；网站基线与已发布包分开。[G0 #356](https://github.com/kunlong-luo/pagevela/issues/356) 仅治理文档与链接检查，不预先给分，不声称真机/性能改善。正式七维评分与此前主观十二维 82.5/100 审查分开，95+ 是方向非承诺。G0 最终门槛和复评证据见 #356。

> **2026-12-08 G1 正式复评：88/100（不变）。** [G1 final acceptance](https://github.com/kunlong-luo/pagevela/issues/358#issuecomment-7505089090): protected merge `e2507b231089bc347cf23b35057920f02fff324a`; [PR CI #47633722956](https://github.com/kunlong-luo/pagevela/actions/runs/47633722956), [main CI #47971951030](https://github.com/kunlong-luo/pagevela/actions/runs/47971951030) (8/8), [same-SHA Pages #47973845514](https://github.com/kunlong-luo/pagevela/actions/runs/47973845514) build/deploy success. Release v2.8.5 unchanged; [Release workflow #47973974634](https://github.com/kunlong-luo/pagevela/actions/runs/47973974634) no-op. 文件可追溯性与 clean-worktree 门禁得到验证，未新增可独立计分的架构、真机或实测性能成果；当时 G2 尚未通过生产验收；后续最终验收见下方。当前部署与任务快照见 [PROJECT_STATUS](./PROJECT_STATUS.md)。

## 已独立验收的基线 / Proven baseline

| 核验对象 | Git SHA / 可核查证据 | 结果 |
| --- | --- | --- |
| 数据安全评分的历史功能基线 | `a8ec3ae15a819c3465a039cf11a659e0ca59afc8`（包含 [#323](https://github.com/kunlong-luo/pagevela/pull/323)、[#325](https://github.com/kunlong-luo/pagevela/pull/325)） | 生产源代码 |
| 完整 main CI | [#45372820105](https://github.com/kunlong-luo/pagevela/actions/runs/45372820105) | **success**：quality、Chromium 全量、Firefox 2/2、WebKit 2/2、cross-browser、实际执行的受保护 `build-and-test` |
| 同 SHA GitHub Pages | [#45374647806](https://github.com/kunlong-luo/pagevela/actions/runs/45374647806) | **success**：build 和 deploy 都成功 |
| 上一个数据安全基线 | `da3b68bc6c45db666e9c3ba47ce55e2ab73d7e80` | [完整 CI #45370012956](https://github.com/kunlong-luo/pagevela/actions/runs/45370012956) + [同 SHA Pages #45372036914](https://github.com/kunlong-luo/pagevela/actions/runs/45372036914) **success** |
| 上一已完整验收的 GitHub Release | [v2.8.4](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.4)，tag `ea2a65b`；[main CI #45387428722](https://github.com/kunlong-luo/pagevela/actions/runs/45387428722)、[Pages #45388989138](https://github.com/kunlong-luo/pagevela/actions/runs/45388989138)、[Release #45389125140](https://github.com/kunlong-luo/pagevela/actions/runs/45389125140) 均 success | ZIP/TAR.GZ/SHA256SUMS 已通过 [独立验证 #45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817)；版本升级不另加分 |
| 最新正式 GitHub Release（独立归档通过） | [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5)，tag 解引用至 `fec802964686a3bd6be5837a2fef67bd1bb014aa`；[main CI #47304510548](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548)、[同 SHA Pages #47306280900](https://github.com/kunlong-luo/pagevela/actions/runs/47306280900)、[Release #47306419904](https://github.com/kunlong-luo/pagevela/actions/runs/47306419904) success | 发布前 ZIP/TAR/SHA256 检查通过；发布后独立下载 [#47477811428](https://github.com/kunlong-luo/pagevela/actions/runs/47477811428) 通过，不另加分 |

## 七维度评分 / Weighted rubric

| 维度 | 分数 | 主要证据及未覆盖事项 |
| --- | ---: | --- |
| 产品能力与完成度 | **19/20** | #316 测量式 Auto Fit、#319 恢复前布局、#321 纸张/语言组合回归；不保证实际系统打印分页精确 |
| 交互与多端适配 | **14/15** | **G3.1 +1**：共享 CustomSelect 键盘/焦点/弹层、双语无障碍语义及触控模拟实际改进，三浏览器回归及同 SHA 生产验收通过；实际屏幕阅读器、IME、Android 系统打印、OEM/安装 PWA 全矩阵仍未独立验证 |
| 架构与可维护性 | **16/20** | Hook 与 #322 settings sanitizer 已独立拆分；大型 Zustand Store、编辑器/导出模块仍待分离 |
| 隐私与数据可靠性 | **14/15** | **较历史 87 分 +1**：[#323](https://github.com/kunlong-luo/pagevela/pull/323) 事务级阻止过期标签页覆盖并保存冲突手动草稿，恢复提醒持续可见且不挡操作；[#325](https://github.com/kunlong-luo/pagevela/pull/325) 防止同毫秒档案主键碰撞。均取得上述完整 main CI/Pages。同分项仍扣分：旧版已打开标签页、照片/全部元数据冲突、多设备同步和备份 JSON 明文 |
| 性能 | **8/10** | 有产物预算，但未提供低端 Android、长简历输入耗时/内存的可重复对照数据 |
| 测试与发布可靠性 | **9/10** | Chromium 全量、Firefox/WebKit 4 分片、required `build-and-test`、同 SHA Pages；真机打印仍未独立验收；v2.8.4 归档已通过独立 SHA256 验收；v2.8.5 也通过独立下载 [#47477811428](https://github.com/kunlong-luo/pagevela/actions/runs/47477811428) |
| 文档与交付治理 | **9/10** | 最新文档导航与可追溯 CI 链接；外部媒体、商标及 GitHub 私有安全告警未完成独立审查 |
| **总分** | **89/100** | 历史 87→88 来自已部署数据安全改进；本次 88→89 仅来自 G3.1 已部署交互改进；其余六维不变，不按测试数量、文档或预算重复加分。 |

## 仍须明确标记为未完成的风险

- [#282](https://github.com/kunlong-luo/pagevela/issues/282)（历史 Issue 已关闭；以下剩余风险单独核验）：旧版跨标签客户端、未保存照片/完整档案元信息、冲突草稿频繁累积、Store/导出域拆分；
- [#312](https://github.com/kunlong-luo/pagevela/issues/312)：全纸型 × 中文/英文 × 模板/页数的组合、隐藏预览和实际打印分页；
- [#262](https://github.com/kunlong-luo/pagevela/issues/262)：负责人确认过 Android 微信真实设备整体验收，**不等于**每条系统打印、PDF 下载/打开、OEM 浏览器、安装 PWA 单项验收；
- [#298](https://github.com/kunlong-luo/pagevela/issues/298)：GitHub 私有安全告警待另行核对；registry audit 成功不能替代；
- 备份 JSON 无加密；Release ZIP/TAR.GZ 附带 `SHA256SUMS.txt`，且 v2.8.4、v2.8.5 已分别独立下载及复算（[工程验收台账](./ENGINEERING_ACCEPTANCE_20261124.md)）；商标和站外内容仍需外部确认。

## 历史评分（不覆盖原始时点的判断）

[2026-11-22：76 分](./ASSESSMENT_20261122.md) · [2026-11-23：84 分](./ASSESSMENT_20261123.md) · [2026-11-24：86 分](./ASSESSMENT_20261124.md) · [2026-11-24：87 分](./ASSESSMENT_20261124_R2.md)。以上历史文件可保留失败流水及当时“待合并”的描述，**不是当前状态**。

[项目状态](./PROJECT_STATUS.md) · [同 SHA 工程验收台账](./ENGINEERING_ACCEPTANCE_20261124.md) · [跨标签页冲突设计](./CROSS_TAB_CONFLICT_GUARD_20261124.md) · [档案 ID 唯一性](./PROFILE_ID_UNIQUENESS_20261124.md) · [文档目录](./README.md)


> **G0 最终复评 / G1 启动：88/100（不变）。** G0 #356 / PR #357 final acceptance: protected merge `d737092073df104f29140d39b74aa0e26a240611`; [PR CI #47482360867](https://github.com/kunlong-luo/pagevela/actions/runs/47482360867), [main CI #47483989939](https://github.com/kunlong-luo/pagevela/actions/runs/47483989939) (8/8 jobs), [same-SHA Pages #47484946821](https://github.com/kunlong-luo/pagevela/actions/runs/47484946821), [final record](https://github.com/kunlong-luo/pagevela/issues/356#issuecomment-7434220574) all passed. 449 unit tests, 247 Chromium passed/1 skipped, four full cross-browser shards plus headed proof; 95 Markdown/462 local links. Release v2.8.5 unchanged (release workflow no-op); 88/100 unchanged. No local full runner or new hardware proof. 当时 G1 盘点尚未验收；后续 [G1 #358 最终验收](https://github.com/kunlong-luo/pagevela/issues/358#issuecomment-7505089090) 已通过，评分仍不变。


> **G2 正式复评：88/100（不变）。** [G2 final acceptance](https://github.com/kunlong-luo/pagevela/issues/363#issuecomment-7515882323): protected squash [#364](https://github.com/kunlong-luo/pagevela/pull/364), candidate `60b92c2343768f0eafc6fe3c57cd1e6b560ac72c`, main `d0e91faa7b614af5dd978e2a1eca4ef6861afeab`, [PR CI #48022996505](https://github.com/kunlong-luo/pagevela/actions/runs/48022996505), [main CI #48030266309](https://github.com/kunlong-luo/pagevela/actions/runs/48030266309) (8/8), [same-SHA Pages #48032498647](https://github.com/kunlong-luo/pagevela/actions/runs/48032498647) success; [Release #48032638793](https://github.com/kunlong-luo/pagevela/actions/runs/48032638793) safe no-op, v2.8.5 unchanged. 61 unit files / 449 tests, 96 Markdown / 524 local links, Chromium 247 passed/1 skipped, Firefox and WebKit each 230 passed/18 skipped, headed Firefox 2 passed; 34 Markdown files changed, 418 frozen G1 rows unchanged. No new runtime or hardware evidence; approved remote fallback; 88/100 unchanged. 当时 G3.1 尚未通过生产验收，不预先加分；后续见下方。

> **2026-12-12 G3.1 已部署功能复评：89/100（+1）。** [G3.1 production acceptance and reassessment](https://github.com/kunlong-luo/pagevela/issues/367#issuecomment-7662351991)；[PR #368](https://github.com/kunlong-luo/pagevela/pull/368) exact head `8c384912bab80d98869e6361bd64476b8b8ce86e` [PR CI #48908145579](https://github.com/kunlong-luo/pagevela/actions/runs/48908145579) success，正常保护 squash `77a666310e2e03aa2aaf0c6e920ceb956b78ea20`，[main CI #48952862953](https://github.com/kunlong-luo/pagevela/actions/runs/48952862953) 8/8 与 [same-SHA Pages #48954114143](https://github.com/kunlong-luo/pagevela/actions/runs/48954114143) build/deploy success。交互 13→14：从缺少完整键盘导航/焦点语义与弹层边界到可验证的共享 combobox 行为；五个纯规则测试、九个浏览器场景在三浏览器回归，双语/双主题、桌面/320px 触控模拟；不等同实际辅助技术或设备验收。产品 19/20、架构 16/20（纯规则拆分不重复计分）、数据安全 14/15、性能 8/10（仅产物预算）、测试发布 9/10、文档治理 9/10 均不变。[Release #48954190896](https://github.com/kunlong-luo/pagevela/actions/runs/48954190896) no-op，正式 v2.8.5 不变。完整证据见 [工程台账](./ENGINEERING_ACCEPTANCE_20261124.md)；文档补录自身 CI/Pages 与结项记录见 #367，不另加分。

> **2026-12-13 G3.2 正式生产复评：89/100（不变）。** G3.2 [G3.2 final acceptance](https://github.com/kunlong-luo/pagevela/issues/370#issuecomment-7666595543): protected squash [#371](https://github.com/kunlong-luo/pagevela/pull/371), final head `a3c899d562cc1391ea01407929b6c9cc352e1eb1`, main `211b10a3bf52d7b041c9f7bcc414c41be5c22616`, [PR CI #49053024554](https://github.com/kunlong-luo/pagevela/actions/runs/49053024554), [main CI #49054739955](https://github.com/kunlong-luo/pagevela/actions/runs/49054739955) (8/8), [same-SHA Pages #49055747343](https://github.com/kunlong-luo/pagevela/actions/runs/49055747343) success; [Release #49055820177](https://github.com/kunlong-luo/pagevela/actions/runs/49055820177) no-op, v2.8.5 unchanged. 459 unit tests, Chromium 264 passed/1 skipped, Firefox/WebKit each 247 passed/18 skipped, headed Firefox 2; 24/24 overlay matrix cases each on final PR and main; 96 Markdown/527 links. Seven-dimension assessment 89/100 unchanged. No quantitative render/latency, physical device, IME, AT or system print evidence. 维度仍为 19/20、14/15、16/20、14/15、8/10、9/10、9/10。G3.3 尚未通过生产验收，不预加分。
