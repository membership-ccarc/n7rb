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
    // A photo on its own line stands alone, not inside a paragraph.
    paragraph({ tokens }) {
      const content = this.parser.parseInline(tokens);
      const photoOnly = tokens.length > 0 && tokens.every((token) => token.type === "image" || (token.type === "text" && !token.raw.trim()));
      return photoOnly ? `${content}\n` : `<p>${content}</p>\n`;
    },
    // ![Description of the photo](/news/photo.jpg "Optional caption") becomes a full-width photo.
    image({ href, title, text }) {
      const size = readImageSize(href);
      const sizeAttrs = size ? ` width="${size.width}" height="${size.height}"` : "";
      const img = `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}"${sizeAttrs} loading="lazy" decoding="async">`;
      return title ? `<figure>${img}<figcaption>${title}</figcaption></figure>` : `<figure>${img}</figure>`;
    },
  },
});

// Reads a photo's width and height from its file in public/, so the page doesn't jump
// while it loads. Handles JPEG and PNG; other formats just load without a set size.
function readImageSize(href: string): { width: number; height: number } | undefined {
  if (!href.startsWith("/")) return undefined;
  const file = path.join(process.cwd(), "public", decodeURI(href.split(/[?#]/)[0]));
  if (!fs.existsSync(file)) {
    throw new Error(`A news post shows the photo ${href}, but there's no file at public${href}.`);
  }
  const data = fs.readFileSync(file);

  if (data.length > 24 && data.toString("ascii", 1, 4) === "PNG") {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  }

  if (data[0] === 0xff && data[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < data.length) {
      if (data[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = data[offset + 1];
      const length = data.readUInt16BE(offset + 2);
      // Start-of-frame markers hold the dimensions (excluding DHT, JPG and DAC).
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: data.readUInt16BE(offset + 5), width: data.readUInt16BE(offset + 7) };
      }
      offset += 2 + length;
    }
  }

  return undefined;
}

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
