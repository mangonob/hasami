# Hasami 官网

- 本项目是 Hasami macOS 客户端的官方网站。
- 技术栈：Next.js App Router + TypeScript，使用 pnpm 管理依赖。
- 设计稿：https://www.figma.com/design/6e1EiC2Vu3kM23TKayZo7U/Hasami?node-id=258-2889&m=dev
- 官网已按桌面与手机设计稿实现，下载链接按用户要求留空。
- 国际化使用 next-intl 官方核心库 `use-intl`，支持与相邻 Hasami 客户端一致的 28 种语言。
- 译文位于 `src/i18n/messages/`；新增页面文案必须补齐 28 份词条，不自行实现翻译引擎。
- 默认按浏览器语言偏好选择语言，无法匹配时使用英语；用户手动选择保存在 `hasami.locale`，优先于浏览器偏好。阿拉伯语使用 RTL 布局。
- 页面实施时以设计稿和用户明确需求为准。

## 开发与验证

- `pnpm install --frozen-lockfile`：安装锁定的依赖。
- `pnpm dev`：启动开发服务。
- `pnpm lint`：检查代码规范。
- `pnpm test`：检查语言匹配和词条完整性。
- `pnpm typecheck`：检查 TypeScript 类型。
- `pnpm build`：静态导出到 `out/`。
- 提交前执行测试、lint、类型检查和构建。

## 第三方 npm 依赖

- 积极采用能满足需求、维护良好的第三方 npm 包，避免重复实现已有能力。
- 引入前必须审核包的来源、维护状态、许可证、已知漏洞、传递依赖，以及与项目技术栈和静态部署的兼容性。审核通过后方可安装和使用。

## 部署约定

- 使用 `.github/workflows/deploy.yml` 通过 GitHub Actions 部署到 GitHub Pages。
- 推送 `main` 或手动运行工作流触发部署；面向 `main` 的 PR 仅运行检查和构建。
- 仓库 Settings → Pages → Source 需要选择 GitHub Actions。
- 保持 `output: "export"`，不引入依赖 Node.js 服务端运行时的功能。
- 部署仓库为 `mangonob/hasami`，站点地址为 https://mangonob.github.io/hasami/。
- 本地开发首页为 http://localhost:3000/；默认不设置 `basePath`。
- GitHub Actions 构建时设置 `NEXT_PUBLIC_BASE_PATH=/hasami`，配置部署前缀及图片资源路径。不要在页面中硬编码 `/hasami`。
- 引用 `public/` 中的资源时须考虑部署前缀。

## Frontend Implementation Rules

- 严格按照需求实现功能，不擅自扩大需求范围。
- 未经明确要求，不得添加任何非必要的用户可见文案，包括功能说明、辅助描述、操作提示、装饰性标签、营销文案和解释性文字。
- 不要为了展示功能、填充页面空间或解释设计意图而添加 UI 元素。
- 如果一个 UI 元素仅用于解释另一个本身已经足够明确的 UI 元素，则不要添加它。
- 优先复用项目现有的组件、布局、交互模式和设计规范，不自行引入新的设计语言。
- 修改现有页面时，保持与当前需求无关的布局、样式、文案及交互不变。
- 必要的表单标签、错误反馈、无障碍信息和安全提示不受上述限制。
- 额外的产品设计建议应在对话中提出，而不是直接实现到页面中。
- 完成任务前，检查所有新增的用户可见文案和 UI 元素，删除不属于需求且非功能必需的内容。
