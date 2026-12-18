// Runs after "vite build". Turns /blog, each blog post and /axon-group into plain HTML pages
// (text, title, description, canonical and Google structured data all in the page source),
// then writes a fresh sitemap.xml dated to this deploy.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const { render, SITE, PAGES, BLOG_POSTS } = await import(
  pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href
);

const template = fs.readFileSync(path.join(dist, "app.html"), "utf8");
const today = new Date().toISOString().slice(0, 10);
const AGENT_ID = SITE + "/#agent";
const MONTHS = { January: "01", February: "02", March: "03", April: "04", May: "05", June: "06", July: "07", August: "08", September: "09", October: "10", November: "11", December: "12" };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (u) => (u.startsWith("http") ? u : SITE + u);
// "December 20, 2026" -> 2026-12-20; "December 2026" -> 2026-12-01
const isoDate = (d) => {
  if (!d) return today;
  const m = String(d).match(/^([A-Za-z]+)\s+(?:(\d{1,2}),\s*)?(\d{4})$/);
  if (!m || !MONTHS[m[1]]) return today;
  return `${m[3]}-${MONTHS[m[1]]}-${String(m[2] || 1).padStart(2, "0")}`;
};
const stripLinks = (t) => String(t).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const agent = {
  "@type": "RealEstateAgent",
  "@id": AGENT_ID,
  name: "Cody Starostka",
  url: SITE,
  telephone: ["+1-616-251-9092", "+1-708-310-9619"],
  email: "cody.starostka@exprealty.com",
  address: { "@type": "PostalAddress", addressLocality: "Holland", addressRegion: "MI", addressCountry: "US" },
  hasMap: "https://www.google.com/maps?cid=15263498559114892402",
  image: SITE + "/images/cody-headshot.jpg",
};

function crumbs(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + url })),
  };
}

const pages = [];
pages.push({
  url: "/blog", title: PAGES["/blog"][0], description: PAGES["/blog"][1], image: SITE + "/images/og-image.jpg",
  schema: [agent, { "@type": "Blog", name: "Cody Starostka Real Estate Blog", url: SITE + "/blog", author: { "@id": AGENT_ID } }, crumbs([["Home", "/"], ["Blog", "/blog"]])],
});
for (const p of BLOG_POSTS) {
  const url = "/blog/" + p.slug;
  const published = isoDate(p.date), modified = p.updated ? isoDate(p.updated) : published;
  const faq = p.faq && p.faq.length ? [{
    "@type": "FAQPage",
    mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: stripLinks(a) } })),
  }] : [];
  pages.push({
    url, lastmod: modified, title: p.title + " | Cody Starostka", description: p.excerpt, image: abs(p.hero), type: "article",
    schema: [
      agent,
      {
        "@type": "BlogPosting", headline: p.title, description: p.excerpt, image: abs(p.hero),
        datePublished: published, dateModified: modified, mainEntityOfPage: SITE + url,
        author: { "@type": "Person", name: "Cody Starostka", url: SITE, worksFor: { "@id": AGENT_ID } },
        publisher: { "@id": AGENT_ID },
      },
      crumbs([["Home", "/"], ["Blog", "/blog"], [p.title, url]]),
      ...faq,
    ],
  });
}
pages.push({
  url: "/axon-group", title: PAGES["/axon-group"][0], description: PAGES["/axon-group"][1], image: SITE + "/images/axon-group-leaders.jpg",
  schema: [agent, crumbs([["Home", "/"], ["The Axon Group", "/axon-group"]])],
});

for (const pg of pages) {
  const head = [
    `<title>${esc(pg.title)}</title>`,
    `<meta name="description" content="${esc(pg.description)}" />`,
    `<link rel="canonical" href="${SITE}${pg.url}" />`,
    `<meta property="og:type" content="${pg.type || "website"}" />`,
    `<meta property="og:site_name" content="Cody Starostka" />`,
    `<meta property="og:url" content="${SITE}${pg.url}" />`,
    `<meta property="og:title" content="${esc(pg.title)}" />`,
    `<meta property="og:description" content="${esc(pg.description)}" />`,
    `<meta property="og:image" content="${esc(pg.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": pg.schema }).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace("</head>", "    " + head + "\n  </head>")
    .replace('<div id="root"></div>', `<div id="root">${render(pg.url)}</div>`);
  const out = path.join(dist, pg.url.slice(1), "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log("prerendered", pg.url);
}

// Homepage: link the newest posts so Google (and visitors) find new articles from the strongest page.
const newest = BLOG_POSTS.slice(0, 4);
const homeFile = path.join(dist, "index.html");
const home = fs.readFileSync(homeFile, "utf8");
if (home.includes("<!--LATEST_POSTS-->")) {
  fs.writeFileSync(homeFile, home.replace("<!--LATEST_POSTS-->",
    newest.map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a></li>`).join("")));
  console.log("homepage: linked", newest.length, "newest posts");
}

const blogLastmod = BLOG_POSTS.map((p) => isoDate(p.updated || p.date)).sort().pop();
const urls = [["/", "1.0", today], ...pages.map((p) => [p.url, p.url === "/blog" ? "0.7" : p.url === "/axon-group" ? "0.5" : "0.6",
  p.url === "/blog" ? blogLastmod : p.lastmod || today])];
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(([u, pr, lm]) => `  <url><loc>${SITE}${u === "/" ? "/" : u}</loc><lastmod>${lm}</lastmod><priority>${pr}</priority></url>`).join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log("sitemap.xml written,", urls.length, "pages, dated", today);
