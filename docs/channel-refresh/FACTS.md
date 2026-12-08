# Pagevela 品牌与外部平台宣传边界

**现行品牌：Pagevela。** Resume Craft / 简匠是 2026-10-16 之前使用的历史名字。2026-10-14 发布的 GitHub v2.6.0 仍保持 Resume Craft 的原始版本记录。

- 官网：https://kunlong-luo.github.io/pagevela/
- 源码：https://github.com/kunlong-luo/pagevela
- 历史旧网页：https://kunlong-luo.github.io/resume-craft/ （GitHub Pages 项目路径已停用，不重定向）
- 可以说：开源、本地优先、正常编辑免注册、Markdown/表单双模式、A4/US Letter 预览、ATS 导向检查、PDF 导出；中文简历部分布局可选 3:4 照片。
- 不能说：确保通过 ATS、资料永不丢失、所有流程均100%离线、自动多设备同步、所有 PDF 必然文本可选；浏览器本地数据也会受清除站点数据等操作影响。
- 存储说明：草稿主要在 IndexedDB，本地导出完整工作区 JSON **未加密**，可能含姓名、联系方式和照片。禁止拿真实个人简历做传播截图。
- 正式版本以[项目状态](../PROJECT_STATUS.md)及[最新 Release](https://github.com/kunlong-luo/pagevela/releases/latest)为唯一动态依据；截至 2026-12-06 为 `v2.8.5`。ZIP/TAR.GZ 和当前推广素材工作流 artifact 名使用 `pagevela-*`。旧版本已经发布的 `resume-craft-*` 附件仍保留原名，以便历史下载和校验。
- 兼容标识：新的工作区 JSON 版本和加密分享认证标识使用 Pagevela 前缀，仍能读取旧备份与旧加密链接。原 IndexedDB 数据库与跨标签页协调标识继续沿用旧协议名称，避免丢失用户草稿或出现并发问题。
- 文章：引用过去“我当时开发 Resume Craft”是历史事实，应在前面加“现名 Pagevela”；不要随意更改历史发布日期、链接永久地址或既往评价。
- 真实截图：尽量由 GitHub Actions 现有 `Capture Real Promotion Media` 从当前 `main` 生成，只使用虚构示例简历。未经人工检查的图片不要上传平台。
