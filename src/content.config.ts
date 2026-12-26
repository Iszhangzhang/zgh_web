import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// 技术文档：可复用的知识。二级分类靠 tags（unity / agent / astro ...）
const tech = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/tech" }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 项目：具体产物，可带 demo。二级分类靠 tags（小游戏 / 应用）
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    demo: z.string().optional(),
    status: z.enum(["idea", "wip", "done", "paused"]).default("wip"),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 书库：收集的资料索引。只放合法内容，原始文件不上传
const library = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/library" }),
  schema: z.object({
    title: z.string(),
    author: z.string().optional(),
    summary: z.string().optional(),
    date: z.coerce.date(),
    link: z.string().optional(),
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

export const collections = { tech, projects, library, gallery, journal };
