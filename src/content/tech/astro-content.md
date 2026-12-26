---
title: Astro 里一个 md 就是一条内容
summary: 为什么这个站加内容不用改代码
date: 2026-12-21
tags:
  - astro
draft: false
---

示例条目，可以删掉或换成你自己的东西。

## 目录结构决定内容结构

```text
src/content/
├── tech/        → /tech/xxx/
├── projects/    → /projects/xxx/
├── journal/     → /journal/xxx/
├── library/     → /library/xxx/
└── gallery/     → /gallery/xxx/
```

## 加一条内容的成本

新建一个 `.md`，写上 frontmatter，保存即可。文件名变成网址，不需要注册路由。

## 为什么这么设计

内容用文件管理，可以被 Git 记录、被编辑器搜索、被脚本批量处理。数据库能做的事它都能做，而且不需要服务器。
