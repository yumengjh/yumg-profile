# YUMG · 鱼梦江湖个人站

在 [yumengjh/tanstack-start](https://github.com/yumengjh/tanstack-start) 的副本中开发，沿用 React、TanStack Start、Nitro、Tailwind 与 pnpm。

## 本地打开

需要 Node.js 22+ 和 pnpm 11.10.0；如果通过 Corepack 管理 pnpm，可先运行 `corepack enable`。

```sh
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev
```

打开 http://localhost:3000 。首页首屏仅展示卡片。轻点（或聚焦后按 Enter / 空格）翻面。首页右上角「菜单」可以切换卡片、主题和中英文；其他页面保留导航与页脚。

## 页面与维护

- `/`：个人卡片。内容在 `src/components/card-lab/art.tsx`，黑白头像在 `Portrait.tsx`，绳索和刚体在 `rig.ts`。
- `/about`、`/footprints`、`/works`、`/explore`：关于我、足迹、作品、探索。文案在 `src/components/profile/ProfilePages.tsx`；英文版路由统一加 `/en` 前缀。
- `ProfileShell.tsx` 和 `profile.css`：站点导航、选卡菜单、页脚和主题色。主题复用模板的 `ThemeToggle.tsx` 和 `theme` 本地存储。
- 正式站：[yumg.cn](https://yumg.cn)。
- Vercel 通过 GitHub 连接本仓库：推送或合并到 `main` 会触发 Production 构建。框架预设为 TanStack Start。更换正式域名时同步更新 Vercel 的 `VITE_SITE_URL`，然后检查 canonical 与 `/sitemap.xml`。

```sh
pnpm typecheck
pnpm test
pnpm build
# 如需运行浏览器回归，先安装本地 Playwright Chromium：
pnpm exec playwright install chromium
pnpm test:e2e
```


### 移动端交互

- 首页不滚动，从牌面向任意方向拖动都能摆动，轻点翻面；短屏幕上打开菜单后可以在菜单内滚动。
- 卡片静止或离开屏幕时暂停模拟。手机用更轻的绳索求解与渲染路径，菜单保留遮罩但不做全屏实时模糊。
