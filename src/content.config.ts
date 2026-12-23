import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Each Markdown file is one page. The build fails if a file has no title or description.
const legal = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/legal" }),
  schema: z.object({ title: z.string(), description: z.string() }),
});

export const collections = { legal };
