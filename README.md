# Hasami

Hasami macOS 客户端官方网站，使用 Next.js App Router 和 TypeScript。
页面按 Figma 桌面版与手机版实现。下载链接暂留空。

## 本地开发

使用 Node.js 24 和 pnpm：

```sh
pnpm install --frozen-lockfile
pnpm dev
```

本地访问 http://localhost:3000/。

## 检查与构建

```sh
pnpm lint
pnpm test
pnpm typecheck
pnpm build
```

静态产物位于 `out/`。

## 国际化

使用 [next-intl 官方核心库 use-intl](https://next-intl.dev/docs/environments/core-library)，通过 `IntlProvider` 和 `useTranslations` 管理译文，保持 GitHub Pages 静态导出。

支持与 Hasami 客户端一致的 28 个语言代码。首次访问按 `navigator.languages`（回退 `navigator.language`）匹配，无法匹配时使用英语。手动选择保存在 `localStorage` 的 `hasami.locale` 中，后续优先使用；存储不可用时仍支持当前页面切换。阿拉伯语使用 RTL。

词条位于 `src/i18n/messages/`，工具名称来源于相邻项目 `Hasami/Hasami/Resources/Editor.xcstrings`，中文展示名称按设计稿调整。新增文案须同步更新全部语言；`pnpm test` 会检查语言匹配、词条完整性和 ICU 消息格式。

Figma 产品插图和图标保存在 `public/assets/`；字体和对应 OFL 许可证保存在 `public/fonts/`，不依赖临时 Figma 地址或在线字体服务。

## GitHub Pages

部署地址：https://mangonob.github.io/hasami/。

将项目推送至 `mangonob/hasami` 仓库的 `main` 分支，并在 Settings → Pages → Build and deployment 中将 Source 设置为 **GitHub Actions**。
工作流在推送 `main` 时自动部署，也可手动触发；PR 只执行检查和构建。
本地开发和默认构建使用根路径 `/`。GitHub Actions 构建时设置 `NEXT_PUBLIC_BASE_PATH=/hasami`，为部署配置 `basePath` 和图片资源路径；字体与 CSS 背景由 Next.js 打包处理。

如需本地验证部署构建：

```sh
NEXT_PUBLIC_BASE_PATH=/hasami pnpm build
```

## 设计稿

[Hasami Figma](https://www.figma.com/design/6e1EiC2Vu3kM23TKayZo7U/Hasami?node-id=258-2889&m=dev)
