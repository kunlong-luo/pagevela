# Pagevela 项目状态 / Project status

> **核验日期：2026-12-05（正式发布，独立下载验收未完成）。** 当前已验证生产基线为 `fec802964686a3bd6be5837a2fef67bd1bb014aa`，正式 Release 为 [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5)（2026-12-04 09:26:28 UTC）。此处是精确 SHA 快照，不是实时 Actions 控制台；后续 main 的代码不会进入历史 ZIP/TAR。

## 已完成的同 SHA 生产验收

| 功能 | main SHA | 完整主分支 CI | 同 SHA Pages |
| --- | --- | --- | --- |
| [#339](https://github.com/kunlong-luo/pagevela/pull/339) 切后台提前保存 | `f88407d0b27c8fe23ecda3cb1d3f96ec7aa726cc` | [#45615761703](https://github.com/kunlong-luo/pagevela/actions/runs/45615761703) **success** | [#45617579641](https://github.com/kunlong-luo/pagevela/actions/runs/45617579641) **success** |
| [#340](https://github.com/kunlong-luo/pagevela/pull/340) Quick PDF 大画布预算/分页缓冲复用 | `0c5c445be24d600fabb992870bb6d500c48a871b` | [CI #45619738725](https://github.com/kunlong-luo/pagevela/actions/runs/45619738725) **success** | [Pages #45620379121](https://github.com/kunlong-luo/pagevela/actions/runs/45620379121) **success** |
| **[#341](https://github.com/kunlong-luo/pagevela/pull/341) Quick PDF 尾页内容完整性** | **`626729fc6cd1a4d9cc7a9083b6f81ddc287108ae`** | [CI #45622118977](https://github.com/kunlong-luo/pagevela/actions/runs/45622118977) **success** | [Pages #45624338741](https://github.com/kunlong-luo/pagevela/actions/runs/45624338741) **success** |
| **[#342](https://github.com/kunlong-luo/pagevela/pull/342) Quick PDF 智能分页** | **`d278f8894534c7599da9060777222d942f64d041`** | [CI #45744581862](https://github.com/kunlong-luo/pagevela/actions/runs/45744581862) **success** | [Pages #45745920845](https://github.com/kunlong-luo/pagevela/actions/runs/45745920845) **success** |
| **[#343](https://github.com/kunlong-luo/pagevela/pull/343) 引导重播与文字完整性** | **`54102021093732e0ff2c79be89f03ae4880774d3`** | [CI #45750449141](https://github.com/kunlong-luo/pagevela/actions/runs/45750449141) **success** | [Pages #45751810942](https://github.com/kunlong-luo/pagevela/actions/runs/45751810942) **success** |
| [#344](https://github.com/kunlong-luo/pagevela/pull/344) 紧急备份剪贴板回退 | `70ff373294ced7a7f703e013d3019a3b0e7fdf0c` | [main CI #45809323743](https://github.com/kunlong-luo/pagevela/actions/runs/45809323743) **success** | [Pages #45812963200](https://github.com/kunlong-luo/pagevela/actions/runs/45812963200) **success** |
| [#346](https://github.com/kunlong-luo/pagevela/pull/346) 仓库优先交接规范 | `0f1abfa3529610fa051f5218268829340ad9a757` | [main CI #45813838172](https://github.com/kunlong-luo/pagevela/actions/runs/45813838172) **success** | [Pages #45815666191](https://github.com/kunlong-luo/pagevela/actions/runs/45815666191) **success** |
| [PR #352](https://github.com/kunlong-luo/pagevela/pull/352) 模板提交回执及 v2.8.5 发布基线 | `fec802964686a3bd6be5837a2fef67bd1bb014aa` | [main CI #47304510548](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548) **success** | [同 SHA Pages #47306280900](https://github.com/kunlong-luo/pagevela/actions/runs/47306280900) **success** |

前序已验收的 [#334 简历防覆盖](https://github.com/kunlong-luo/pagevela/pull/334)、[#337 完整数据清理](https://github.com/kunlong-luo/pagevela/pull/337)、[#335/#338 真实写入回执与启动保护](https://github.com/kunlong-luo/pagevela/pull/335) 及历史 CI/Pages 证据保存在 [工程验收台账](./ENGINEERING_ACCEPTANCE_20261124.md)。当前**最新已验证生产基线**为 `fec802964686a3bd6be5837a2fef67bd1bb014aa`；发布后下载归档验收是独立门槛。

## 正式发行与未完门槛

- **正式 Release：** [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5)，annotated tag 解引用至上表 SHA；[main CI #47304510548](https://github.com/kunlong-luo/pagevela/actions/runs/47304510548)、[同 SHA Pages #47306280900](https://github.com/kunlong-luo/pagevela/actions/runs/47306280900)、[Release #47306419904](https://github.com/kunlong-luo/pagevela/actions/runs/47306419904) 均 success。ZIP/TAR.GZ/SHA256SUMS 已上传，发布前检查通过；发布后独立下载校验仍待完成。历史 v2.8.4 独立验证 [#45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817) success，不能复用于新版本。
- **[#342](https://github.com/kunlong-luo/pagevela/pull/342) 已上线：** 完整主分支 CI 及同 SHA Pages 均成功，详见 [专项说明](./QUICK_PDF_SMART_SPLIT_INTEGRITY_20261126.md)。
- **[#343](https://github.com/kunlong-luo/pagevela/pull/343) 已上线验收：** 见上表和 [引导恢复](./ONBOARDING_REPLAY_STARTUP_RECOVERY_20261125.md)。
- **[#344](https://github.com/kunlong-luo/pagevela/pull/344) 紧急备份：** 已完成同 SHA CI/Pages（见上表），详见 [恢复专项](./FULL_LOCAL_DATA_RESET_20261125.md)。
- **v2.8.5 发布阻塞修复已上线，最终归档门槛未完成：** #350 的旧 main-push [#45932555522](https://github.com/kunlong-luo/pagevela/actions/runs/45932555522) 和定时 [#46747320958](https://github.com/kunlong-luo/pagevela/actions/runs/46747320958) 原 US 模板刷新失败；定时 [#47020045745](https://github.com/kunlong-luo/pagevela/actions/runs/47020045745) 成功不是发布验收。[PR #352](https://github.com/kunlong-luo/pagevela/pull/352) 在 FIFO 提交后自动关闭模板库，增加受控锁及拒绝重试回归，见 [持久化专项](./PERSISTENCE_ARCHITECTURE_20261026.md)。负责人 12-04 明确批准本地不可用时完整远程 CI 替代研发验收：候选 HEAD `aebd25cab796f9cb47fb7644799e214d897b9d02` 的 [PR CI #47085134076](https://github.com/kunlong-luo/pagevela/actions/runs/47085134076) 通过；合并后的完整 CI/Pages/Release 均已独立核对。未声称本地完整测试成功。[Issue #351](https://github.com/kunlong-luo/pagevela/issues/351) 保持开放，#349 历史已关闭；下一步只触发 [Verify Release Archives](https://github.com/kunlong-luo/pagevela/actions/workflows/verify-release-archives.yml)（main，tag=v2.8.5），复核实际下载日志及 JSON 报告。最近可见独立 [#46473298233](https://github.com/kunlong-luo/pagevela/actions/runs/46473298233) 日志验证的是 v2.8.4。当前环境 GitHub DNS 失败，Node 22、无 pnpm/gh，连接器不支持 dispatch 或二进制附件下载。见 [验收交接](https://github.com/kunlong-luo/pagevela/issues/351#issuecomment-7431549304)。#353/#354 依赖 PR 不混入本任务。
- **仍未覆盖的风险：** 大画布内存保护和尾页/页间完整性修复尚无低端 Android CPU/内存实测；极快后台强杀仍不保证异步 IndexedDB 落盘；[#262](https://github.com/kunlong-luo/pagevela/issues/262) 的 Android 系统打印、OEM 浏览器、安装 PWA、真实下载单项未各自确认；[#312](https://github.com/kunlong-luo/pagevela/issues/312) 真实打印分页、[#282](https://github.com/kunlong-luo/pagevela/issues/282) 架构/旧客户端冲突与 [#298](https://github.com/kunlong-luo/pagevela/issues/298) 私有安全告警仍待独立审查。
- **治理清理：** 重复发布归档草稿 [#333](https://github.com/kunlong-luo/pagevela/pull/333) 已关闭、未合并；主分支已包含其可核实的发布证据。旧版已打开的标签页需另行保障兼容。

## 新会话接手 / Handoff

先读 [AGENTS.md](../AGENTS.md)，查询实时 main / PR / Actions / Releases。#346 已上线；#345 已关闭，严格无历史上下文盲测仍无独立证据。当前唯一任务 [Issue #351](https://github.com/kunlong-luo/pagevela/issues/351) 的 v2.8.5 发布后独立归档核验；实现 PR #352 已合并，勿重复修复。仅执行 [Verify Release Archives](https://github.com/kunlong-luo/pagevela/actions/workflows/verify-release-archives.yml)（main，tag=v2.8.5），取得成功 Run、实际 ZIP/TAR/SHA256 日志及 JSON 报告后补齐台账及本状态、按门禁验收文档 PR，再关闭 Issue 并生成下一会话研发命令。未完成前不启动依赖或其他研发任务。真实设备及私有告警仍另行跟踪。

## 工程评分与交付规则

**当前工程评分仍为 [88/100](./ASSESSMENT.md)**（项目七维度内部复评，非第三方认证）。已通过的 PDF 内容保护提高了可靠性，但没有实机性能/打印矩阵的可重复数据，不据此把性能 8/10 或总分抬高。

保留历史 `resume-craft` IndexedDB、Web Lock、BroadcastChannel 及加密分享兼容标识；不新增原生弹窗/tooltip，不重写发布 tag 与下载附件。所有新代码必须通过 **PR 全量 CI → main 完整 CI → 同 SHA Pages 部署**，原有失败或取消的 Run 不冒充成功。

[文档索引](./README.md) · [工程验收台账](./ENGINEERING_ACCEPTANCE_20261124.md) · [下一阶段路线图](./NEXT_PHASE_ROADMAP_20261125.md) · [正式版验收](./V2_8_4_RELEASE_ACCEPTANCE_20261124.md)
