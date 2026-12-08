import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import { NERDS_ON_A_HIKE_BADGE, type CardImage } from "@/lib/site-data";

// News posts live in content/news, one Markdown file per post.
// See content/news/README.md for how to write one.
const NEWS_DIR = path.join(process.cwd(), "content", "news");

// Pictures a post can show beside its title, by the name used in `image:`.
const NEWS_IMAGES: Record<string, CardImage> = {
  "nerds-on-a-hike": NERDS_ON_A_HIKE_BADGE,
};

export type NewsPost = {
  id: string;
  date: string; // YYYY-MM-DD
  displayDate: string; // e.g. December 7, 2026
  title: string;
  image?: CardImage;
  html: string;
};

const markdown = new Marked({
  renderer: {
    // Any heading inside a post sits under the post's title, so it renders as an h4.
    heading({ tokens }) {
      return `<h4>${this.parser.parseInline(tokens)}</h4>\n`;
    },
    // Other websites and PDFs open in a new tab, as they do elsewhere on the site.
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const opensNewTab = /^https?:\/\//.test(href) || /\.pdf(?:[?#]|$)/i.test(href);
      const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
      const tabAttrs = opensNewTab ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${escapeAttr(href)}"${titleAttr}${tabAttrs}>${text}</a>`;
    },
  },
});

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function parseFrontMatter(source: string, file: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`News post ${file} must start with a --- block holding its date and title.`);
  }

  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const separator = line.indexOf(":");
    if (separator === -1) {
      throw new Error(`News post ${file}: "${line}" needs a name and a value, like "title: My title".`);
    }
    const key = line.slice(0, separator).trim();
    const value = line
      .slice(separator + 1)
      .trim()
      .replace(/^(["'])(.*)\1$/, "$2");
    fields[key] = value;
  }

  return { fields, body: match[2] };
}

function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function readPost(file: string): NewsPost {
  const { fields, body } = parseFrontMatter(fs.readFileSync(path.join(NEWS_DIR, file), "utf8"), file);

  const date = fields.date;
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    throw new Error(`News post ${file} needs a date written as YYYY-MM-DD, like "date: 2026-12-07".`);
  }
  if (!fields.title) {
    throw new Error(`News post ${file} needs a title, like "title: My post title".`);
  }

  let image: CardImage | undefined;
  if (fields.image) {
    image = NEWS_IMAGES[fields.image];
    if (!image) {
      throw new Error(
        `News post ${file} uses image "${fields.image}", which isn't set up. Available: ${Object.keys(NEWS_IMAGES).join(", ")}.`,
      );
    }
  }

  // The post's link anchor (n7rb.org/news#id) is its filename without the date.
  const id = fields.id || file.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
  const html = markdown.parse(body.trim(), { async: false });

  return { id, date, displayDate: formatDate(date), title: fields.title, image, html };
}

// Newest first. Posts on the same day are listed in filename order.
export function getNewsPosts(): NewsPost[] {
  const files = fs
    .readdirSync(NEWS_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_") && file.toLowerCase() !== "readme.md")
    .sort();

  const posts = files.map(readPost);
  const ids = new Set<string>();
  for (const post of posts) {
    if (ids.has(post.id)) {
      throw new Error(`Two news posts share the link anchor "${post.id}". Rename one of the files.`);
    }
    ids.add(post.id);
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export function getLatestNewsDate() {
  return getNewsPosts()[0]?.date;
}
