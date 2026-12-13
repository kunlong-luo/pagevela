# Pagevela 项目状态 / Project status

> **核验日期：2026-12-13 UTC（G0–G3.1 已正式结项；G3.2 候选待验收）。** 当前已验证网站基线为 `bf713a7591cc678936f8f6f54f02a7093d94b0db`，发布包源代码仍为 `fec802964686a3bd6be5837a2fef67bd1bb014aa`，正式 Release 为 [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5)（2026-12-04 09:26:28 UTC）。此处是精确 SHA 快照，不是实时 Actions 控制台；后续纯文档部署不会改变历史 ZIP/TAR。

## 已完成的同 SHA 生产验收

最新已验收功能生产基线：G3.1 [PR #368](https://github.com/kunlong-luo/pagevela/pull/368)，[main CI #48952862953](https://github.com/kunlong-luo/pagevela/actions/runs/48952862953)（8/8）与 [same-SHA Pages #48954114143](https://github.com/kunlong-luo/pagevela/actions/runs/48954114143) build/deploy 均成功，；随后 #369 纯文档补录的最终验收见 [#367](https://github.com/kunlong-luo/pagevela/issues/367#issuecomment-7663443014)，页首 SHA 为其部署结果。历史逐 SHA 证据见 [工程验收台账](./ENGINEERING_ACCEPTANCE_20261124.md)。

## 正式发行与未完门槛

- **正式 Release：** [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5)，annotated tag 解引用至 #352 的 `fec802964686a3bd6be5837a2fef67bd1bb014aa`（不同于 #355 网站 SHA）；[main CI #47304510548](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548)、[同 SHA Pages #47306280900](https://github.com/kunlong-luo/pagevela/actions/runs/47306280900)、[Release #47306419904](https://github.com/kunlong-luo/pagevela/actions/runs/47306419904) 均 success。ZIP/TAR.GZ/SHA256SUMS 已上传，发布前检查通过；发布后独立下载校验 [#47476863569](https://github.com/kunlong-luo/pagevela/actions/runs/47476863569) 和 [#47477811428](https://github.com/kunlong-luo/pagevela/actions/runs/47477811428) 均 success；实际报告确认 50 个相同文件、4,790,356 未压缩字节，ZIP/TAR SHA256 与发布平台摘要一致。历史 v2.8.4 独立验证 [#45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817) success，不能复用于新版本。
- **[#342](https://github.com/kunlong-luo/pagevela/pull/342) 已上线：** 完整主分支 CI 及同 SHA Pages 均成功，详见 [专项说明](./QUICK_PDF_SMART_SPLIT_INTEGRITY_20261126.md)。
- **[#343](https://github.com/kunlong-luo/pagevela/pull/343) 已上线验收：** 见工程台账及 [引导恢复](./ONBOARDING_REPLAY_STARTUP_RECOVERY_20261125.md)。
- **[#344](https://github.com/kunlong-luo/pagevela/pull/344) 紧急备份：** 已完成同 SHA CI/Pages（见工程台账），详见 [恢复专项](./FULL_LOCAL_DATA_RESET_20261125.md)。
- **v2.8.5 发布阻塞修复及归档验收已完成：** #350 的旧 main-push [#45932555522](https://github.com/kunlong-luo/pagevela/actions/runs/45932555522) 和定时 [#46747320958](https://github.com/kunlong-luo/pagevela/actions/runs/46747320958) 原 US 模板刷新失败；定时 [#47020045745](https://github.com/kunlong-luo/pagevela/actions/runs/47020045745) 成功不是发布验收。[PR #352](https://github.com/kunlong-luo/pagevela/pull/352) 在 FIFO 提交后自动关闭模板库，增加受控锁及拒绝重试回归，见 [持久化专项](./PERSISTENCE_ARCHITECTURE_20261026.md)。负责人 12-04 明确批准本地不可用时完整远程 CI 替代研发验收：候选 HEAD `aebd25cab796f9cb47fb7644799e214d897b9d02` 的 [PR CI #47085134076](https://github.com/kunlong-luo/pagevela/actions/runs/47085134076) 通过；合并后的完整 CI/Pages/Release 均已独立核对。未声称本地完整测试成功。[Issue #351](https://github.com/kunlong-luo/pagevela/issues/351) 已完成关闭，#349 历史已关闭；归档验收两次通过，最新 [JSON 报告 artifact 15914134646](https://github.com/kunlong-luo/pagevela/actions/runs/47477811428/artifacts/15914134646) 已下载、CRC 和报告 ZIP SHA256 独立检查，读取 JSON 并核对字段，见 [工程验收台账](./ENGINEERING_ACCEPTANCE_20261124.md)。本地完整项目环境仍不可用，不声称本地 app 测试通过。文档 [PR #355](https://github.com/kunlong-luo/pagevela/pull/355) 的 HEAD 远程 CI、保护合并及新 main 同 SHA CI/Pages 门槛均已完成，见 [final #351 acceptance](https://github.com/kunlong-luo/pagevela/issues/351#issuecomment-7432176566)。#353/#354 依赖 PR 不混入本任务。
- **仍未覆盖的风险：** 大画布内存保护和尾页/页间完整性修复尚无低端 Android CPU/内存实测；极快后台强杀仍不保证异步 IndexedDB 落盘；[#262](https://github.com/kunlong-luo/pagevela/issues/262) 的 Android 系统打印、OEM 浏览器、安装 PWA、真实下载单项未各自确认；[#312](https://github.com/kunlong-luo/pagevela/issues/312) 真实打印分页、[#282](https://github.com/kunlong-luo/pagevela/issues/282) （历史 Issue 已关闭，剩余架构/旧客户端风险仍需验收）与 [#298](https://github.com/kunlong-luo/pagevela/issues/298) 私有安全告警仍待独立审查。
- **治理清理：** 重复发布归档草稿 [#333](https://github.com/kunlong-luo/pagevela/pull/333) 已关闭、未合并；主分支已包含其可核实的发布证据。旧版已打开的标签页需另行保障兼容。

## 新会话接手 / Handoff

先读 [AGENTS.md](../AGENTS.md)，核对实时 GitHub。

G0 #356 / PR #357 final acceptance: protected merge `d737092073df104f29140d39b74aa0e26a240611`; [PR CI #47482360867](https://github.com/kunlong-luo/pagevela/actions/runs/47482360867), [main CI #47483989939](https://github.com/kunlong-luo/pagevela/actions/runs/47483989939) (8/8 jobs), [same-SHA Pages #47484946821](https://github.com/kunlong-luo/pagevela/actions/runs/47484946821), [final record](https://github.com/kunlong-luo/pagevela/issues/356#issuecomment-7434220574) all passed. 449 unit tests, 247 Chromium passed/1 skipped, four full cross-browser shards plus headed proof; 95 Markdown/462 local links. Release v2.8.5 unchanged (release workflow no-op); 88/100 unchanged. No local full runner or new hardware proof.

G1 #358 已完成关闭，[G1 final acceptance](https://github.com/kunlong-luo/pagevela/issues/358#issuecomment-7505089090): protected merge `e2507b231089bc347cf23b35057920f02fff324a`; [PR CI #47633722956](https://github.com/kunlong-luo/pagevela/actions/runs/47633722956), [main CI #47971951030](https://github.com/kunlong-luo/pagevela/actions/runs/47971951030) (8/8), [same-SHA Pages #47973845514](https://github.com/kunlong-luo/pagevela/actions/runs/47973845514) build/deploy success. Release v2.8.5 unchanged; [Release workflow #47973974634](https://github.com/kunlong-luo/pagevela/actions/runs/47973974634) no-op. 418/418 冻结基线记录已独立核对（419 个合并后 tracked blobs；无基线路径删除或移动）；详见 [文件清单](./engineering/FILE_INVENTORY.md) 和 [工程台账](./ENGINEERING_ACCEPTANCE_20261124.md)。

G2 已完成关闭，[G2 final acceptance](https://github.com/kunlong-luo/pagevela/issues/363#issuecomment-7515882323): protected squash [#364](https://github.com/kunlong-luo/pagevela/pull/364), candidate `60b92c2343768f0eafc6fe3c57cd1e6b560ac72c`, main `d0e91faa7b614af5dd978e2a1eca4ef6861afeab`, [PR CI #48022996505](https://github.com/kunlong-luo/pagevela/actions/runs/48022996505), [main CI #48030266309](https://github.com/kunlong-luo/pagevela/actions/runs/48030266309) (8/8), [same-SHA Pages #48032498647](https://github.com/kunlong-luo/pagevela/actions/runs/48032498647) success; [Release #48032638793](https://github.com/kunlong-luo/pagevela/actions/runs/48032638793) safe no-op, v2.8.5 unchanged. 61 unit files / 449 tests, 96 Markdown / 524 local links, Chromium 247 passed/1 skipped, Firefox and WebKit each 230 passed/18 skipped, headed Firefox 2 passed; 34 Markdown files changed, 418 frozen G1 rows unchanged. No new runtime or hardware evidence; approved remote fallback; 88/100 unchanged.

G3.1 [#367](https://github.com/kunlong-luo/pagevela/issues/367#issuecomment-7663443014) 正式结项：运行时 #368 与负责人批准的纯文档 #369 均完成完整 PR CI、正常保护合并、main 完整 CI 与同 SHA Pages。最终 `bf713a7591cc678936f8f6f54f02a7093d94b0db`，[CI #49047625106](https://github.com/kunlong-luo/pagevela/actions/runs/49047625106) 8/8，[Pages #49048752087](https://github.com/kunlong-luo/pagevela/actions/runs/49048752087) success，[Release #49048823246](https://github.com/kunlong-luo/pagevela/actions/runs/49048823246) no-op；v2.8.5 不变，89/100。

G3.2 [#370](https://github.com/kunlong-luo/pagevela/issues/370) — Editor 职责审查与 Markdown 源码高亮的最小纯函数提取。分支 `refactor/g3-editor-highlight-370`；保留原组件订阅、事件、Hooks、DOM、deferred/memo、草稿与模式切换；新增单测和双语双主题桌面移动端 DOM 回归，候选尚未验收。实时 PR/精确 HEAD/CI、保护合并、同 SHA Pages、正式七维复评及下一命令以 #370 为准；不自引用未发生的部署。#312/#298/#262/#202/#200/#115 与依赖 PR 保持独立。

## 工程评分与交付规则

**当前已部署功能工程复评为 [89/100](./ASSESSMENT.md)**（项目七维度内部复评，非第三方认证）。仅 CustomSelect 交互与多端适配 +1；真实 Android/OEM、输入法、屏幕阅读器、系统打印及实机延迟/内存仍缺独立证据，性能保持 8/10。

保留历史 `resume-craft` IndexedDB、Web Lock、BroadcastChannel 及加密分享兼容标识；不新增原生弹窗/tooltip，不重写发布 tag 与下载附件。所有新代码必须通过 **PR 全量 CI → main 完整 CI → 同 SHA Pages 部署**，原有失败或取消的 Run 不冒充成功。

[文档索引](./README.md) · [工程验收台账](./ENGINEERING_ACCEPTANCE_20261124.md) · [下一阶段路线图](./NEXT_PHASE_ROADMAP_20261125.md) · [正式发布包独立验收](./RELEASE_ARCHIVE_INTEGRITY_20261125.md)
