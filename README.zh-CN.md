<p align="center">
  <img src=".github/assets/readme-banner.svg" alt="Pagevela — Markdown Resume Builder" width="100%" />
</p>

<h1 align="center">🚀 Pagevela</h1>

<h3 align="center">本地优先的 Markdown 简历编辑器</h3>

> **Pagevela 已正式上线：** 官网为 [https://kunlong-luo.github.io/pagevela/](https://kunlong-luo.github.io/pagevela/)，GitHub 仓库为 [kunlong-luo/pagevela](https://github.com/kunlong-luo/pagevela)。旧 `/resume-craft/` GitHub Pages 网址不再维护也不会自动跳转，请更新旧文章和演示链接。历史发布附件保持原样；新版备份和加密分享采用 Pagevela 标识，同时兼容读取旧数据。已有 IndexedDB 和跨标签页协调标识保持稳定，以保护本地草稿。商标审核另行进行。

<p align="center">
  实时 A4 / US Letter 预览、ATS 检查、中英双语、PDF 导出。
</p>

<p align="center">
  <a href="https://kunlong-luo.github.io/pagevela/"><strong>在线体验</strong></a>
  ·
  <a href="./README.md">English</a>
  ·
  <a href="https://github.com/kunlong-luo/pagevela/discussions">反馈 / Discussions</a>
  ·
  <a href="https://github.com/kunlong-luo/pagevela/releases/latest">Latest Release</a>
</p>

<p align="center">
  <a href="https://github.com/kunlong-luo/pagevela/actions/workflows/ci.yml"><img src="https://github.com/kunlong-luo/pagevela/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT License" /></a>
</p>

> **Pagevela** 面向希望摆脱 Word 排版负担的求职者和开发者。它把 Markdown 的高效编辑、结构化表单和 A4 / US Letter 实时预览放在同一个本地优先工作流里，无需注册即可开始制作简历。
>
> **Markdown ↔ Form · A4 / US Letter Preview · ATS Checks · Auto Fit · PDF Export · Local-first · PWA**
>
> 简历草稿与设置主要保存在浏览器本地；ATS 检查、排版工具和 PDF 导出都在前端完成。需要分享时，可以生成公开链接或使用密码派生密钥的 AES-256-GCM 加密链接。

---

## 📚 文档目录与最新工程状态

- **工程复评：** [当前评分与证据](docs/ASSESSMENT.md) · [项目状态及部署门禁](docs/PROJECT_STATUS.md) · [下一阶段路线图](docs/NEXT_PHASE_ROADMAP_20261125.md) · [按 SHA 的工程验收台账](docs/ENGINEERING_ACCEPTANCE_20261124.md)。
- **仓库优先开发与交接：** [AGENTS.md](AGENTS.md) · [唯一文档导航](docs/README.md)。新任务先读规范，再查询实时 Issue、PR、CI 和 Release，不依赖旧会话。
- **工程治理：** [G0–G7 唯一路线图](docs/NEXT_PHASE_ROADMAP_20261125.md) · [目录及文件生命周期规范](docs/engineering/DIRECTORY_POLICY.md)。[G1 文件清单（最终验收中）](docs/engineering/FILE_INVENTORY.md)。当前目录仍为实际结构，目标结构不代表已迁移。
- **简历防覆盖修复已验收上线：** [#334](https://github.com/kunlong-luo/pagevela/pull/334) 合并为 `07368d64`，通过 [main CI](https://github.com/kunlong-luo/pagevela/actions/runs/45588914443) 与 [同 SHA Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45590609387)；[内容完整性说明](docs/RESUME_CONTENT_INTEGRITY_20261125.md)。
- **完整本地数据清理已验收上线：** [#337](https://github.com/kunlong-luo/pagevela/pull/337) 的异常页/帮助中心清理保护已经通过 `bb347487` 的完整 CI 和 Pages。[本地数据完整清理规范](docs/FULL_LOCAL_DATA_RESET_20261125.md)。**切后台提前保存 [#339](https://github.com/kunlong-luo/pagevela/pull/339) 已合并到 main `f88407d0`，[完整 CI](https://github.com/kunlong-luo/pagevela/actions/runs/45615761703) 与 [同 SHA Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45617579641) 均通过：** [保存生命周期说明](docs/BACKGROUND_SAVE_LIFECYCLE_20261125.md)。此功能不在旧 v2.8.4 下载包中。
- **Quick PDF 大画布安全限制（[#340](https://github.com/kunlong-luo/pagevela/pull/340) 已完成同 SHA CI/Pages 生产验收）：** [渲染内存预算与分页画布复用](docs/QUICK_PDF_MEMORY_GUARD_20261125.md)；超过预算会提示并尝试保留文字的浏览器打印，不静默降低清晰度，未更新正式 v2.8.4 压缩包。
- **Quick PDF 尾页内容完整性 [#341](https://github.com/kunlong-luo/pagevela/pull/341) 已上线验收：** [逐像素分块验证最后一页](docs/PDF_TRAILING_CONTENT_INTEGRITY_20261125.md)，避免长简历最后细薄的一行被稀疏采样误判为空白；[完整 CI #45622118977](https://github.com/kunlong-luo/pagevela/actions/runs/45622118977) 与 [同 SHA Pages #45624338741](https://github.com/kunlong-luo/pagevela/actions/runs/45624338741) 均通过。
- **近期可靠性优化：** [PDF 智能分页](docs/QUICK_PDF_SMART_SPLIT_INTEGRITY_20261126.md) · [引导及启动恢复](docs/ONBOARDING_REPLAY_STARTUP_RECOVERY_20261125.md) · [紧急备份及本地数据清理](docs/FULL_LOCAL_DATA_RESET_20261125.md)。实时验收以项目状态为准。
- [贡献指南](CONTRIBUTING.md) · [发布流程](RELEASING.md) · [变更记录](CHANGELOG.md) · [工作区备份迁移](docs/WORKSPACE_TRANSFER.md) · [历史资料索引](docs/history/README.md) · [发布包独立校验设计](docs/RELEASE_ARCHIVE_INTEGRITY_20261125.md)（[独立验收成功 #45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817)）。

### 文档目录结构

```text
README.md / README.zh-CN.md       英文/中文唯一主指南
CHANGELOG.md / RELEASE_NOTES.md   版本变更与正式发布说明
docs/
  README.md                       文档统一索引
  PROJECT_STATUS.md               最新主分支与开放风险
  ASSESSMENT.md                   最新七维度评分
  ENGINEERING_ACCEPTANCE_20261124.md   同 SHA CI/Pages 证据
  engineering/                     DIRECTORY_POLICY.md
  [技术文档]                       存储、排版、UI、发布契约
  history/                         历史快照与旧版资料
    versions/                      v2.1 / v2.2 / v2.3 / v2.6
  channel-refresh/                 独立的中外平台运营素材及追踪
```

运行 `pnpm run docs:check` 检查本地文档链接，CI 的 quality 阶段也会执行。重复的 `README.en.md` 已移除，**英文统一使用 README.md**。

## v2.8.5 正式发布

**Pagevela [v2.8.5](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.5) 已于 2026-12-04 正式发布。** 完整 main CI、同 SHA Pages 和 Release 已成功；2026-12-05 发布后独立下载归档验收两次通过，见 [项目状态](docs/PROJECT_STATUS.md)、[工程验收台账](docs/ENGINEERING_ACCEPTANCE_20261124.md) 和 [Issue #351](https://github.com/kunlong-luo/pagevela/issues/351)。可用下载包见 [最新正式 Release](https://github.com/kunlong-luo/pagevela/releases/latest)。

## v2.8.4 发布信息

**[Pagevela v2.8.4](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.4) 已正式发布**（2026-11-24），标注 tag `ea2a65b`。[新主分支完整 CI](https://github.com/kunlong-luo/pagevela/actions/runs/45387428722)、[同 SHA Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45388989138) 与 [Release](https://github.com/kunlong-luo/pagevela/actions/runs/45389125140) 均成功。ZIP、TAR.GZ 与 SHA256SUMS 已上传；[独立下载、解压和 SHA256 校验工作流 #45559458817](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817) **成功**。[发布说明](RELEASE_NOTES.md) · [验收表](docs/V2_8_4_RELEASE_ACCEPTANCE_20261124.md)。

## v2.8.4 已包含的功能改进

正式升版前的功能验收基线 `a8ec3ae`：[完整 CI](https://github.com/kunlong-luo/pagevela/actions/runs/45372820105) 与[同 SHA Pages](https://github.com/kunlong-luo/pagevela/actions/runs/45374647806) **均成功**。它包含 [#323](https://github.com/kunlong-luo/pagevela/pull/323) 防止旧标签页覆盖最新版简历、将冲突修改保存为可恢复手动草稿并给出不遮挡操作的警告；以及 [#325](https://github.com/kunlong-luo/pagevela/pull/325) 新建/复制档案 ID 防碰撞。[#321](https://github.com/kunlong-luo/pagevela/pull/321) 增强 Auto Fit 纸张/语言回归，[#322](https://github.com/kunlong-luo/pagevela/pull/322) 将设置清洗逻辑拆分为可测试模块。

**正式发布边界：** 上一版 [v2.8.3](https://github.com/kunlong-luo/pagevela/releases/tag/v2.8.3) 的 tag 为 `501ca26`，其旧压缩包不含后续主分支改进；v2.8.4 已正式发布（tag `ea2a65b`，CI/Pages/Release 全成功），且 v2.8.4 附件已通过 [独立下载与 SHA256 校验](https://github.com/kunlong-luo/pagevela/actions/runs/45559458817)。负责人确认过 Android 微信真机整体测试，但这不代表 Android 系统打印、所有 OEM 浏览器和已安装 PWA 离线功能均经独立验收。

## 历史版本

之前 v2.8.3 / v2.8.2 / v2.8.1 / v2.8.0 / v2.7.0 / v2.6.0 的发布差异与兼容性说明集中在 [RELEASE_NOTES.md](RELEASE_NOTES.md)、[CHANGELOG.md](CHANGELOG.md) 和[历史资料索引](docs/history/README.md)，不再在主 README 重复粘贴旧的 CI 时间线。

## 💡 为什么选择 Pagevela？

在传统的简历制作中，求职者常常面临 **Word 对齐地狱**、**PDF 导出乱码错位**、**“1.1 页”尴尬超页** 以及 **跨设备字体变形** 等痛点。Pagevela 针对这些问题构建了一整套极客级解决方案：

```
+-----------------------------------------------------------------------------------+
|                                   Pagevela                                    |
|                                                                                   |
|  [ 可视化结构表单 ] <==========( 实时双向 AST 引擎 )==========> [ Markdown 源码 ]    |
|          |                                                             |          |
|          +---------------------> [ A4 画布渲染底座 ] <-----------------+          |
|                                         |                                         |
|    +------------------------------------+-----------------------------------+    |
|    |                                    |                                   |    |
| [ 1-Click 智能压缩贴合 ]    [ 高保真系统字体降级 Stack ]      [ ATS 岗位词库诊断匹配 ]|
|    |                                    |                                   |    |
|    +------------------------------------+-----------------------------------+    |
|                                         |                                         |
|                   +---------------------+---------------------+                   |
|                   |                                           |                   |
|         [ ATS PDF / 快速 PDF ]                      [ H5 分享链接 ]              |
+-----------------------------------------------------------------------------------+
```

---

## 🌟 核心杀手级特性

### 1. 🔄 可视化表单 & Markdown 双向同步引擎
* **双域联动**：无论是在左侧「结构化表单」修改姓名职位，还是在「Markdown 源码」编辑项目细节，简历画布会实时更新，保持表单、Markdown 与预览内容同步。
* **拖拽重排**：表单组件内置 Grip 抓手，鼠标拖拽即可秒级调整项目经历或技能板块排序，Markdown 源码与预览图同步完成文本段落重组。

### 2. ⚡ 顶栏「一键压缩贴合」（1-Click Auto Fit）与纸张控页
* **消除溢出**：拒绝“1.1 页”尴尬断层！闪电按钮自动级联微调页边距（Margin）、字体行高（Line Height）与段落间距（Spacing），将溢出内容平滑贴合至整齐 1 页纸内。
* **纸张边界提示**：预览与打印支持 A4 与 US Letter，并根据当前目标市场与纸张设置展示对应分页边界。

### 3. ✨ PDF / 文件 / 纯文本本地导入
* **PDF 本地提取**：可直接选择带文本层的 PDF，使用 PDF.js 在浏览器本地提取文字；文件不会上传到 Pagevela 服务器。
* **机器可读性检查**：导入 PDF 前会展示文本提取质量、邮箱/电话与常见章节识别情况，作为 ATS 可读性的代理参考；它不代表任何具体 ATS 的最终评分或通过保证。
* **智能规整**：PDF 提取文本、`.txt` 与直接粘贴的杂乱文本会由本地轻量算法识别姓名、联系方式、工作经历与技能模块，并规整为可继续编辑的 Markdown。
* **边界说明**：扫描件 / 纯图片 PDF 暂不做 OCR；带密码保护或缺少可用文本层的 PDF 会提示改用其他导出版本或纯文本粘贴。

### 4. 🎯 ATS 岗位匹配与智能诊断系统
* **JD 契合度匹配**：粘贴目标岗位 Job Description，算法智能对比核心匹配度关键词，突出显示核心技能短板。
* **排版与合规自检**：实时扫描联系方式遗漏、多段经历时间重叠冲突及技术词汇规范大小写（如将 `react` / `node` 建议修正为 `React` / `Node.js`）。

### 5. ✍️ 一键中英排版空格优化 (Bilingual Spacing)
* **排版美学**：依据中文排版规范，一键自动在中文与英文、数字之间插入美学空格（如 `熟练使用React开发` ➔ `熟练使用 React 开发`），大幅增加文本呼吸感。

### 6. 🎨 行业专属主题色盘与模版定制
* **多维排版**：内置科技靛蓝、金融墨绿、极客深黑等行业色盘；支持单双栏布局切换、基础字号（13/14/15px）、行高段距及多种二级标题下划线风格定制。

### 7. 🔤 系统字体栈与 A4 / US Letter 一致性
* **跨端一致性设计**：使用 PingFang SC、Microsoft YaHei、Source Han Sans 等系统降级字体链，并基于当前 A4 / US Letter 纸张尺寸进行预览与视口缩放，尽量减少不同浏览器与系统之间的排版差异。实际字体度量仍可能因平台环境产生轻微变化。

### 8. 💾 多档案草稿矩阵 (Profile Matrix) 与差异对比
* **一职一简历**：快速克隆创建特定岗位版本（如 `前端开发版`、`全栈工程师版`）。
* **Diff 差异对比**：提供左右侧两版本模块级差异对比面板，清晰高亮文本修改与关键字调整。

### 9. 🔒 H5 外链分享与可选加密
* **便捷分享**：公开分享会把可读取的简历载荷放在分享链接中；密码保护分享会在浏览器本地加密后再生成链接，密码本身不写入链接。公开链接应视为“持有链接即可读取”，加密链接仍依赖密码强度与安全传递，建议把密码与链接分开发送。

### 10. 📐 板块位置极速排序 (Section Sorter)
* **模块重排**：自动识别 Markdown 中的二级标题板块，支持拖拽或一键上下平移整个章节，无须手动繁琐剪切粘贴。

### 11. 🌙 深色模式与 A4 纸张隔离
* **视觉舒适**：全站配备低疲劳深色模式，同时建立简历画布与导出 PDF 的样式强隔离机制，确保深色模式下预览纸张始终保持清晰白底黑字。

### 12. 🌐 全局中英双语与目标市场适配
* **极速切换**：一键无缝切换中文（zh）与英文（en），不仅界面文案，内置简历模版与诊断提示亦全面中英适配。
* **Target Market**：可选择美国、加拿大、英国、爱尔兰、中国或 International；当用户仍使用默认值时，目标市场会联动推荐纸张与日期格式，同时保留手动覆盖。
* **日期与纸张本地化**：支持 A4 / US Letter，以及 `2026.09`、`Sep 2026`、`September 2026` 等日期样式，便于按地区习惯调整简历。

### 13. ⚡ PWA 离线运行与本地优先数据存储
* **本地优先**：支持安装至桌面与移动端。核心简历内容、Profiles、Draft / 自动备份与 JD 文本持久化在当前浏览器的 IndexedDB 中；主题、语言、缩放等轻量偏好保留在 localStorage。项目本身不提供用于保存简历内容的应用后端。新分享链接使用 URL fragment 保存载荷，仍应只分享给可信接收者。

---

## 📂 源码目录结构

```
.
├── .github/
│   ├── dependabot.yml           # Dependabot 依赖每周自动巡检
│   └── workflows/
│       ├── ci.yml               # GitHub Actions CI 检查与测试
│       ├── deploy.yml           # main 分支自动部署 GitHub Pages
│       ├── release.yml          # package.json 版本变更后自动发布稳定版
│       ├── seo-submit.yml       # 部署成功后可选提交 IndexNow
│       └── promote.yml          # 新内容跨平台推广（默认 dry-run）
├── src/
│   ├── assets/                  # 静态资源与矢量图形
│   ├── components/              # UI 组件分层架构
│   │   ├── form/                # 可视化简历结构表单
│   │   ├── layout/              # 顶栏、侧边栏与分栏容器
│   │   ├── modals/              # ATS 诊断、密码锁、草稿对比弹窗
│   │   ├── preview/             # A4 画布渲染器与 ZoomControls
│   │   ├── share/               # H5 外链分享访问端组件
│   │   └── toolbar/             # 快捷工具栏与 AutoFit 按钮
│   ├── context/                 # 全局 Context 与 Provider
│   ├── data/                    # 示例模板与中文/英文初始简历
│   ├── hooks/                   # 自定义 React Hooks (A4测量, 快捷键)
│   ├── i18n/                    # 中英双语国际化词条
│   ├── lib/                     # 核心算法 (AST解析, 贴合算法, 分享与存储工具)
│   ├── store/                   # Zustand 全局响应式状态管理
│   ├── types.ts                 # TypeScript 强类型定义
│   ├── index.css                # Tailwind CSS v4 & 全局 CSS 变量
│   └── main.tsx                 # 应用入口点
├── index.html                   # HTML 模板入口
├── package.json                 # 依赖配置与运行脚本
├── vite.config.ts               # Vite 8 打包构建配置
└── README.zh-CN.md             # 中文项目说明文档
```

---

## 🛠️ 技术栈与依赖库

| 领域 | 技术方案 | 优势 / 说明 |
| :--- | :--- | :--- |
| **前端框架** | React 19 + TypeScript 7 | 极致性能与强类型安全 |
| **构建工具** | Vite 8 | 毫秒级 HMR 与极速生产打包 |
| **样式引擎** | Tailwind CSS v4 | 新一代 CSS 变量与极简原子化样式 |
| **状态管理** | Zustand 5 | 轻量响应式运行时状态 |
| **本地持久化** | Dexie 4 + IndexedDB | 核心简历、Profiles、Draft / 自动备份与 JD 数据持久化 |
| **动效系统** | Motion 13 | 流畅弹窗、拖拽重排与平滑展开动画 |
| **Markdown** | `react-markdown` + `remark-gfm` | 标准 GFM 语法高能解析 |
| **PDF 导入 / 导出** | `pdfjs-dist` + 浏览器原生打印 + `html2canvas-pro` + `jspdf` | 本地文本提取与机器可读性检查；ATS 友好打印 / Save as PDF + 图片型快速 PDF 双路径 |
| **图标库** | Lucide React | 矢量现代线条图标 |

---

## 🚀 开发者快速启动指南

### 1. 克隆项目
```bash
git clone https://github.com/kunlong-luo/pagevela.git
cd pagevela
```

### 2. 安装依赖
```bash
pnpm install
```

### 3. 启动开发服务器
```bash
pnpm dev
```
打开浏览器访问 `http://localhost:3000` 即可开始开发调试。

### 4. 运行工程脚本

| 脚本命令 | 说明 |
| :--- | :--- |
| `pnpm dev` | 启动 Vite 开发服务器（Port: 3000） |
| `pnpm build` | 构建生产环境产物（dist 目录） |
| `pnpm lint` | 执行 ESLint 代码规范检查 |
| `pnpm typecheck` | 执行 TypeScript 全量静态类型检查 |
| `pnpm perf:budget` | 检查构建体积预算（需要先执行 `pnpm build`） |
| `pnpm test` | 执行 Vitest 自动化单元测试 |
| `pnpm preview` | 预览本地生产打包结果 |
| `pnpm check:stable-deps` | 检查直接依赖是否全部为稳定版本 |

---

## 📈 PDF 下载与打印指南

Pagevela 提供两条导出路径：

1. **ATS PDF（默认、推荐）**：点击顶部 **“ATS PDF”**，或使用 **Ctrl/Cmd + P** 调起浏览器原生打印流程，然后选择 **Save as PDF / 另存为 PDF**。浏览器生成的 PDF 在支持的情况下会保留可搜索、可选择的文本，更适合正式投递与 ATS 解析。
2. **快速 PDF（备用）**：使用 `html2canvas-pro + jsPDF` 将当前纸张画布渲染成图片型 PDF，适合快速下载、视觉分享或浏览器打印受限时使用。该路径会把页面内容光栅化，不建议作为 ATS 投递的首选。

撰写时可以配合当前 A4 / US Letter 纸张边界与 **一键压缩贴合** 检查分页。如果使用系统打印窗口（Chrome / Edge / Safari），建议：

* **目标打印机**：选择 `另存为 PDF` (Save as PDF)，正式投递优先使用这条 ATS PDF 路径
* **纸张大小**：按当前简历设置选择 `A4` 或 `Letter`
* **边距**：根据预览结果优先尝试 **`无` (None)**
* **选项**：需要保留主题背景时勾选 **`背景图形` (Background graphics)**
* **页眉和页脚**：建议取消勾选

---

## ❓ 常见问题 FAQ

<details>
<summary><b>Q1: 我的个人简历数据会被上传到后端服务器吗？</b></summary>
<b>答：</b>编辑器本身没有用于保存简历内容的应用后端。v2.3 起，核心简历、Profiles、Draft / 自动备份与 JD 文本保存在当前浏览器的 IndexedDB 中，轻量偏好保存在 localStorage；这些本地存储默认都不是加密保险箱。请把浏览器账户、设备和本地备份视为敏感数据环境。
</details>

<details>
<summary><b>Q2: 生成的 H5 分享链接安全性如何？</b></summary>
<b>答：</b>公开分享会把可读取的简历载荷放在 URL fragment 中；密码保护分享会先在浏览器本地加密，密码本身不会进入链接。公开链接应只发给可信接收者；加密分享仍依赖密码强度与安全传递，建议不要把密码和链接放在同一条消息中。
</details>

<details>
<summary><b>Q3: 为什么换电脑后排版通常还能保持比较一致？</b></summary>
<b>答：</b>项目使用跨平台系统字体降级链，并以当前 A4 / US Letter 纸张基准配合视口缩放来减少差异。不同操作系统、浏览器和本机字体度量仍可能造成轻微变化，因此重要投递建议以最终导出的 PDF 为准。
</details>

---

## 🔐 隐私与安全边界

Pagevela 采用本地优先架构，但“本地优先”不等于“所有数据都经过加密”。

- 核心简历、Profiles、Draft / 自动备份与 JD 文本保存在当前浏览器的 IndexedDB 中；主题、语言、布局等轻量偏好保存在 `localStorage`。
- 项目本身不提供用于持久化简历内容的应用后端。
- 字体使用本机系统字体栈，不从 Google Fonts 等第三方字体 CDN 加载。
- 产品使用 Simple Analytics 统计少量匿名聚合指标（开始编辑、导出、ATS 匹配、Auto Fit、分享、PWA 安装与反馈入口）；事件只有固定事件名，不附带 metadata。尊重 Do Not Track，开启 DNT 时不会加载统计脚本；不发送简历、JD、联系方式、文件名、分享参数或访问口令，也不启用会话回放/指纹识别。
- 新分享链接把载荷放在 URL fragment 中，不会作为请求查询参数发送给托管站点；旧版 `?share=` 链接仍兼容。公开分享不提供内容加密；密码保护分享在浏览器本地加密，密码不写入链接。
- 不要在 Issue、PR、测试数据或截图中提交真实简历、访问令牌、密码或其他敏感信息。
- 产品建议与使用反馈可前往 [GitHub Discussions](https://github.com/kunlong-luo/pagevela/discussions)；不会自动附带任何简历内容。
- 安全问题请按照 [SECURITY.md](SECURITY.md) 的私密报告流程处理。

---

## 🤝 参与贡献与社区

欢迎提交 Bug、功能建议和代码贡献。在开始之前，请先阅读：

- [贡献指南](CONTRIBUTING.md) — 开发环境、提交规范和 PR 流程
- [行为准则](CODE_OF_CONDUCT.md) — 社区协作规则
- [安全策略](SECURITY.md) — 漏洞请通过私密渠道报告，不要公开提交敏感细节
- [支持说明](SUPPORT.md) — Bug、功能建议和使用问题的处理方式

提交 Pull Request 前，请确保 `pnpm typecheck`、`pnpm lint`、`pnpm test`、`pnpm build` 和 `pnpm perf:budget` 均通过。

---

## 📄 开源许可证

本项目采用 [MIT License](LICENSE) 开源许可证。您可以自由地在个人、团队或商业项目中修改和使用。
