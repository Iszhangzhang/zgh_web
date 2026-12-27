import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// 项目：具体产物，可带 demo。二级分类靠 tags（小游戏 / 应用）
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    // 编号：AI 生成的 demo 按上传顺序连续编号，展示成 No.01 这种形式；不编号的项目留空
    no: z.number().int().positive().optional(),
    summary: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    demo: z.string().optional(),
    demoShape: z.enum(["wide", "tall"]).default("wide"),
    status: z.enum(["idea", "wip", "done", "paused"]).default("wip"),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 知识库：收集来的资料 + 自己的摘录。只发索引和摘要，不发原文
const library = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/library" }),
  schema: z.object({
    title: z.string(),
    author: z.string().optional(),
    summary: z.string().optional(),
    date: z.coerce.date(),
    source: z.string().optional(),
    // 站内全文：放在 public 下的独立 HTML，详情页嵌进去读
    file: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 图库：一组图片
const gallery = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/gallery" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    images: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 手账：随手记
const journal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journal" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, library, gallery, journal };
