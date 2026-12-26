# 三分热度

个人网站：首页 / 项目 / 随笔。Astro 5 静态站，部署在 Cloudflare Workers（静态资源模式）。

线上地址：`https://web.sanfenredu.workers.dev`

## 本地跑起来

```powershell
npm install
npm run dev      # http://localhost:4321
```

## 加内容（只改 md 文件，不用碰代码）

- 项目：`src/content/projects/你的项目名.md`
- 随笔：`src/content/notes/你的随笔名.md`

文件名就是网址。frontmatter 可填字段见 `src/content.config.ts`：

| 字段 | 项目 | 随笔 | 说明 |
| --- | :-: | :-: | --- |
| `title` | 必填 | 必填 | 标题 |
| `date` | 必填 | 必填 | 日期，如 2026-12-26 |
| `summary` | 必填 | - | 卡片上一句话描述 |
| `cover` | 可选 | - | 封面图路径，如 `/images/xx.png` |
| `demo` | 可选 | - | 游戏 demo 地址，填了详情页就出现 iframe |
| `tags` | 可选 | 可选 | 标签数组 |
| `draft` | 可选 | 可选 | 设 true 就不发布 |

图片放 `public/images/`，引用时写 `/images/文件名.png`。

## 部署

Cloudflare Workers 已连接 GitHub 仓库，**推送到 main 分支即自动构建部署**：

```powershell
git add .
git commit -m "说明"
git push
```

也可本地手动部署：

```powershell
npm run build
npx wrangler deploy
```

## 关键约定

- `wrangler.jsonc` 里的 `name` 必须和 Cloudflare 上的项目名一致（当前为 `web`）
- `assets.directory` 指向 `./dist`，即 Astro 的构建产物
- 这是纯静态 Worker：只有 `assets`，没有 `main`，不跑任何服务端逻辑

## 目录

```text
src/
├── content.config.ts   # 内容字段定义
├── content/
│   ├── projects/       # 项目 md
│   └── notes/          # 随笔 md
├── layouts/Base.astro  # 全站外壳：导航 + 页脚
├── pages/              # 路由
│   ├── index.astro
│   ├── projects/
│   └── notes/
└── styles/global.css   # 全站样式（支持深色模式）
```

改站名、邮箱、自我介绍：`src/layouts/Base.astro` 和 `src/pages/index.astro`。
