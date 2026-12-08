import Image from "next/image";
import { ButtonLink } from "@/components/ui";
import { LINKS, type CardImage } from "@/lib/site-data";
import { getNewsPosts } from "@/lib/news";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: { absolute: "CCARC News & Updates | Amateur Radio in Helena, Montana" },
  description: "Latest news and updates from Capital City Amateur Radio Club — classes, events, field day, emergency communications, and community service in Helena and Lewis and Clark County.",
  path: "/news",
  ogTitle: "CCARC News & Updates | Amateur Radio in Helena, Montana",
  ogDescription: "Classes, events, Field Day, emergency communications, and community service updates from CCARC in Helena, Montana.",
});

const linkClasses = "font-bold text-pine-700 underline decoration-pine-700/40 underline-offset-4 hover:decoration-pine-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine-700";

export default function NewsPage() {
  const posts = getNewsPosts();

  return (
    <section className="bg-stonewarm-50 px-4 py-12 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-pine-700">Latest from CCARC</p>
        <h1 className="mt-3 text-4xl font-black text-mountain-900 sm:text-5xl">News &amp; Updates</h1>
        <p className="mt-5 text-lg leading-8 text-stonewarm-700">Stay informed about CCARC events, club activities, and amateur radio opportunities in Helena and Lewis and Clark County.</p>
      </header>

      <div className="mx-auto mt-12 max-w-4xl">
        <h2 className="text-3xl font-black text-mountain-900">Recent Updates</h2>
        <div className="mt-7 space-y-5">
          {posts.map((post) => (
            <NewsItem key={post.id} id={post.id} date={post.displayDate} dateTime={post.date} title={post.title} image={post.image} html={post.html} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-4xl rounded-lg border border-stonewarm-100 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-black text-mountain-900">Previous Updates</h2>
        <p className="mt-4 leading-7 text-stonewarm-700">Older news and club reports are available in our <a className={linkClasses} href="/newsletter">newsletter archive →</a>. You can also review the <a className={linkClasses} href="/docs/CCARC_June_2026_Minutes.pdf" target="_blank" rel="noopener noreferrer">June 2026 board meeting minutes →</a></p>
      </div>

      <div className="mx-auto mt-10 max-w-4xl rounded-lg bg-mountain-900 p-6 text-white shadow-soft sm:p-8">
        <h2 className="text-2xl font-black">Stay Connected</h2>
        <p className="mt-3 leading-7 text-stonewarm-50">Want to stay in the loop? Follow CCARC on Facebook or contact us to join our mailing list for news and event updates.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={LINKS.FACEBOOK_URL} variant="secondary">Follow CCARC on Facebook</ButtonLink>
          <ButtonLink href="/join-contact" variant="light">Contact CCARC</ButtonLink>
        </div>
      </div>
    </section>
  );
}

// Styles for the HTML a Markdown post produces (paragraphs, links, lists, bold, subheadings).
const postBodyClasses = [
  "mt-4 space-y-4 leading-7 text-stonewarm-700",
  "[&_a]:font-bold [&_a]:text-pine-700 [&_a]:underline [&_a]:decoration-pine-700/40 [&_a]:underline-offset-4",
  "[&_a:hover]:decoration-pine-700 [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-pine-700",
  "[&_strong]:font-bold [&_strong]:text-mountain-900",
  "[&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
  "[&_h4]:pt-1 [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-mountain-900",
  "[&_figure]:pt-2 [&_img]:h-auto [&_img]:w-full [&_img]:rounded-lg [&_figcaption]:mt-2 [&_figcaption]:text-sm [&_figcaption]:leading-6 [&_figcaption]:text-stonewarm-700",
].join(" ");

function NewsItem({ id, date, dateTime, title, image, html }: { id: string; date: string; dateTime: string; title: string; image?: CardImage; html: string }) {
  return (
    <article id={id} className="scroll-mt-28 rounded-lg border border-stonewarm-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <time dateTime={dateTime} className="text-sm font-bold uppercase tracking-wide text-pine-700">{date}</time>
          <h3 className="mt-2 text-2xl font-black text-mountain-900">{title}</h3>
        </div>
        {image ? <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-auto w-20 shrink-0 sm:w-28" /> : null}
      </div>
      {/* Post text comes from the club's own files in content/news, not from visitors. */}
      <div className={postBodyClasses} dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
