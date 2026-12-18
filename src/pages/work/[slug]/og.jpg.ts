import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import sharp from "sharp";

export const prerender = true;

// Share card for each project: its device mockup centered on the site's cream
// background, 1200×630 as social networks expect.
export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection("projects")).map((project) => ({
    params: { slug: project.id },
    props: { fsPath: (project.data.image as unknown as { fsPath: string }).fsPath },
  }));

export const GET: APIRoute = async ({ props }) => {
  const mockup = await sharp(props.fsPath)
    .resize({ width: 1040, height: 540, fit: "inside" })
    .toBuffer();
  const card = await sharp({
    create: { width: 1200, height: 630, channels: 3, background: "#FEF8DD" },
  })
    .composite([{ input: mockup, gravity: "center" }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(card), { headers: { "Content-Type": "image/jpeg" } });
};
