import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One Markdown file per portfolio project: the frontmatter feeds the portfolio
// list, the body is the article on /work/<file name>.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      year: z.number(),
      order: z.number(), // tie-breaker between projects of the same year
      image: image(),
      imageAlt: z.string().optional(),
      stack: z.array(z.string()),
      // What the project highlights, shown as "Focus on: ..."; defaults to the stack.
      focus: z.string().optional(),
      link: z.string().url().optional(),
    }),
});

export const collections = { projects };
