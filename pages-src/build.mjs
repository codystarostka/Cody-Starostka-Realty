// Builds the static Blog, blog post, My Team and 404 pages into public/.
// Edit pages-src/blog-posts.json (or the team data below), then run:
//   node pages-src/build.mjs
// and commit the changed files in public/. Vercel serves them as plain HTML.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUB = path.join(ROOT, "public");
const SITE = "https://www.codystarostka.com";
const UPDATED = "2026-12-03";
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, "pages-src/blog-posts.json"), "utf8"));

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
const monthYear = iso => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

const AGENT = { "@type": "RealEstateAgent", "@id": SITE + "/#agent", name: "Cody Starostka", url: SITE + "/" };
const PERSON = { "@type": "Person", name: "Cody Starostka", url: SITE + "/", jobTitle: "Realtor", worksFor: { "@type": "Organization", name: "eXp Realty" } };

function head({ title, description, canonical, image = "/images/og-image.jpg", type = "website", schema = [], noindex = false }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#1e3a5f">
<meta name="author" content="Cody Starostka">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${canonical}">`}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Cody Starostka">
<meta property="og:url" content="${SITE}${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}${image}">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%231e3a5f'/%3E%3Ctext x='50' y='65' font-family='Georgia,serif' font-size='48' font-weight='bold' fill='%23f8c060' text-anchor='middle'%3ECS%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
${schema.map(ld).join("\n")}
</head>
<body>
`;
}

function nav(current) {
  const cur = name => (name === current ? ' aria-current="page"' : "");
  return `<header class="nav">
  <div class="wrap">
    <a class="brand" href="/"><b>Cody Starostka</b><small>REALTOR® · EXP REALTY · THE AXON GROUP</small></a>
    <nav aria-label="Main">
      <a href="/#reviews">Reviews</a>
      <a href="/#listings">Listings</a>
      <a href="/#work">Marketing</a>
      <a href="/#markets">Markets</a>
      <a href="/#about">About</a>
      <a href="/axon-group"${cur("team")}>My Team</a>
      <a href="/blog"${cur("blog")}>Blog</a>
      <a class="btn btn-gold" href="/#contact">Call / Text</a>
    </nav>
  </div>
</header>
`;
}

const FOOT = `<div class="mbar" id="mbar">
  <div class="mpick" id="mpick" hidden>
    <span id="mpickLabel">Call</span>
    <a id="mpMI" href="tel:+16162519092">West Michigan · (616) 251-9092</a>
    <a id="mpIL" href="tel:+17083109619">Chicagoland · (708) 310-9619</a>
  </div>
  <button type="button" data-act="tel">Call</button>
  <button type="button" data-act="sms">Text</button>
  <a href="/#contact" class="go">Free home value</a>
</div>

<footer>
  <div class="wrap">
    <div><b>Cody Starostka</b><p>eXp Realty · The Axon Group</p><p><a href="/">Home</a> · <a href="/blog">Blog</a> · <a href="/axon-group">My Team</a></p><p>Equal Housing Opportunity.</p><p>© 2026 Cody Starostka, eXp Realty.</p></div>
    <div><b>Licenses</b><p>Michigan: 6501470306</p><p>Illinois: 475199260</p><p>Florida: SL3637841</p></div>
    <div><b>Contact</b><p>West Michigan: <a href="tel:+16162519092">(616) 251-9092</a></p><p>Chicagoland &amp; Florida: <a href="tel:+17083109619">(708) 310-9619</a></p><p><a href="mailto:cody.starostka@exprealty.com">cody.starostka@exprealty.com</a></p><p><a href="https://share.google/nNwyRksNX4hQyj49c">Google reviews</a> · <a href="https://www.homes.com/real-estate-agents/cody-starostka/3d1h49e/">Homes.com</a> · <a href="https://www.zillow.com/profile/CodyStarostka">Zillow</a> · <a href="https://www.realtor.com/realestateagents/617b6192fe0601873ed19fae">Realtor.com</a> · <a href="/privacy">Privacy</a></p></div>
  </div>
</footer>

<script>
{
const mpick = document.getElementById("mpick");
document.querySelectorAll(".mbar button").forEach(btn => btn.addEventListener("click", () => {
  const act = btn.dataset.act, same = !mpick.hidden && mpick.dataset.act === act;
  mpick.dataset.act = act;
  document.getElementById("mpickLabel").textContent = act === "tel" ? "Call which market?" : "Text which market?";
  document.getElementById("mpMI").href = act + ":+16162519092";
  document.getElementById("mpIL").href = act + ":+17083109619";
  mpick.hidden = same;
}));
document.addEventListener("click", e => { if (!e.target.closest(".mbar")) mpick.hidden = true; });
}
</script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;

const crumbsLd = items => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + url }))
});

function card(p, level = "h3") {
  return `<a class="pc" href="/blog/${p.slug}">
  <div class="im"><img loading="lazy" src="${p.image}" alt="${esc(p.title)}" width="600" height="400"></div>
  <div class="tx"><span class="cat">${esc(p.category)}</span><${level}>${esc(p.title)}</${level}><p>${esc(p.excerpt)}</p><span class="more">Read the guide →</span></div>
</a>`;
}

/* ---------- blog index ---------- */
const GROUPS = [["West Michigan", ["West Michigan", "Relocation"]], ["Chicagoland", ["Chicagoland"]], ["Florida", ["Florida"]]];
function blogIndex() {
  const desc = "Local guides for buying and selling homes in Holland, Saugatuck, Grand Haven, Zeeland and Chicagoland from realtor Cody Starostka, eXp Realty.";
  const schema = [
    { "@context": "https://schema.org", "@type": "Blog", name: "Cody Starostka Real Estate Guides", url: SITE + "/blog", author: PERSON,
      blogPost: posts.map(p => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.datePublished })) },
    crumbsLd([["Home", "/"], ["Blog", "/blog"]])
  ];
  let html = head({ title: "Real Estate Guides | West Michigan & Chicagoland | Cody Starostka", description: desc, canonical: "/blog", schema });
  html += nav("blog");
  html += `<main>
<section class="phead">
  <div class="wrap">
    <p class="crumbs"><a href="/">Home</a><span>›</span>Blog</p>
    <h1>West Michigan &amp; Chicagoland real estate guides</h1>
    <p class="lead">Straight answers on buying, selling and investing in Holland, Zeeland, Saugatuck, Grand Haven and the Chicago suburbs.</p>
  </div>
</section>
<section class="band">
  <div class="wrap">
`;
  for (const [label, cats] of GROUPS) {
    const list = posts.filter(p => cats.includes(p.category));
    if (!list.length) continue;
    html += `<div class="group"><h2>${label}</h2><div class="cards">${list.map(p => card(p)).join("\n")}</div></div>\n`;
  }
  html += `  </div>
</section>
<section class="band soft">
  <div class="wrap">
    <h2>Thinking about selling?</h2>
    <p class="lead">Get a free home value report and pricing breakdown. No pressure, no obligation. I reply within 24 hours.</p>
    <p class="row" style="margin-top:22px"><a class="btn btn-gold" href="/#contact">Get my home value</a><a class="btn btn-out" href="/#pricing">See how much you could save</a></p>
  </div>
</section>
</main>
`;
  return html + FOOT;
}

/* ---------- blog post ---------- */
function blogPost(p) {
  const url = `/blog/${p.slug}`;
  const related = posts.filter(o => o.slug !== p.slug && o.category === p.category)
    .concat(posts.filter(o => o.slug !== p.slug && o.category !== p.category && o.category !== "Florida"))
    .slice(0, 3);
  const schema = [
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt,
      image: SITE + p.image, datePublished: p.datePublished, dateModified: UPDATED,
      author: PERSON, publisher: AGENT, mainEntityOfPage: SITE + url },
    crumbsLd([["Home", "/"], ["Blog", "/blog"], [p.title, url]])
  ];
  let html = head({ title: `${p.seoTitle} | Cody Starostka`, description: p.excerpt, canonical: url, image: p.image, type: "article", schema });
  html += nav("blog");
  html += `<main>
<section class="ahero">
  <img src="${p.image}" alt="" fetchpriority="high">
  <div class="wrap">
    <p class="crumbs"><a href="/">Home</a><span>›</span><a href="/blog">Blog</a><span>›</span>${esc(p.category)}</p>
    <h1>${esc(p.title)}</h1>
  </div>
</section>
<article class="article">
  <div class="byline"><img src="/images/cody-headshot-face.jpg" alt="Cody Starostka" width="56" height="56"><div><b>Cody Starostka</b><span>Realtor, eXp Realty · <time datetime="${p.datePublished}">${monthYear(p.datePublished)}</time></span></div></div>
${p.content.map(t => `  <p>${esc(t)}</p>`).join("\n")}
  <div class="cta-box">
    <h2>Have a question about your move?</h2>
    <p>Whether you're buying, selling or investing, I'm happy to walk you through the numbers. No pressure, no obligation.</p>
    <div class="row"><a class="btn btn-gold" href="/#contact">Get my free home value</a><a class="btn btn-line" href="tel:+16162519092">West Michigan (616) 251-9092</a><a class="btn btn-line" href="tel:+17083109619">Chicagoland (708) 310-9619</a></div>
  </div>
</article>
<section class="band soft">
  <div class="wrap">
    <h2 style="margin-bottom:22px">More local guides</h2>
    <div class="cards">${related.map(o => card(o)).join("\n")}</div>
    <p style="margin-top:26px"><a class="btn btn-out" href="/blog">See all guides</a></p>
  </div>
</section>
</main>
`;
  return html + FOOT;
}

/* ---------- My Team (The Axon Group) ---------- */
const TEAM_STATS = [["$88M", "Sold this year"], ["168", "Properties sold"], ["98", "Five-star reviews"], ["#1", "eXp team in Illinois"]];
const TEAM = [
  ["Cody Starostka", "Agent · IL, MI, FL", "(616) 251-9092 · (708) 310-9619", true],
  ["Daniel Madrigal", "Agent", "(312) 722-1129"], ["Alejandro Martinez", "Agent", "(708) 724-3238"],
  ["Paul De Luca", "Agent", "(847) 702-4745"], ["Rebecca Maas", "Agent", "(773) 556-3908"],
  ["Casey Starostka", "Agent", "(708) 612-0016"], ["Charlie Spry", "Agent", "(847) 528-2768"],
  ["Angela Toribio", "Agent", "(224) 585-7138"], ["Joe Lippe", "Agent", "(708) 800-8510"],
  ["Kevin Waters", "Agent", "(619) 380-3136"], ["Nigel Barretto", "Agent", "(317) 850-8829"],
  ["Steve Burke", "Agent", "(630) 699-2526"], ["Todd Plugge", "Agent", "(708) 606-6178"],
  ["Zak Marinko", "Agent", "(630) 849-6430"]
];
function teamPage() {
  const desc = "Cody Starostka is part of The Axon Group, eXp Realty's #1 team in Illinois, helping Chicagoland buyers, sellers and investors, plus clients moving to West Michigan.";
  const schema = [
    { "@context": "https://schema.org", "@type": "AboutPage", name: "The Axon Group, eXp Realty", url: SITE + "/axon-group",
      about: { "@type": "Organization", name: "The Axon Group", url: "https://www.theaxongroup.com", parentOrganization: { "@type": "Organization", name: "eXp Realty" }, member: [{ "@id": SITE + "/#agent" }] } },
    crumbsLd([["Home", "/"], ["My Team", "/axon-group"]])
  ];
  let html = head({ title: "The Axon Group, eXp Realty | Chicagoland Real Estate Team | Cody Starostka", description: desc, canonical: "/axon-group", schema });
  html += nav("team");
  html += `<main>
<section class="phead">
  <div class="wrap">
    <p class="crumbs"><a href="/">Home</a><span>›</span>My Team</p>
    <span class="kick">Chicagoland real estate</span>
    <h1>The Axon Group, eXp Realty</h1>
    <p class="lead">Illinois' highest-volume eXp Realty team, specializing in residential, commercial and investment real estate across Chicagoland.</p>
    <p class="row" style="margin-top:24px"><a class="btn btn-gold" href="/#contact">Work with Cody</a><a class="btn btn-line" href="https://www.theaxongroup.com" rel="noopener">Visit TheAxonGroup.com</a></p>
  </div>
</section>
<section class="stats" aria-label="Team results">
  <div class="wrap">${TEAM_STATS.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
</section>
<section class="band">
  <div class="wrap split">
    <div>
      <h2>Buy, sell and invest with a top team</h2>
      <p class="lead">The Axon Group specializes in residential, commercial and investment real estate across the Chicagoland area. Partnered with eXp Realty, the team is a top 1% performer in the market, the #1 eXp team in Illinois and the #1 multifamily sales group in Illinois.</p>
      <div class="leaders">
        <div><b>Michael Scanlon</b><span>Team Leader</span><span>(773) 630-9205</span></div>
        <div><b>Jake Fugman</b><span>Team Leader</span><span>(630) 379-7464</span></div>
      </div>
    </div>
    <div class="photo"><img src="/images/axon-team.jpg" alt="Michael Scanlon and Jake Fugman, team leaders of The Axon Group at eXp Realty" width="742" height="500" loading="lazy"></div>
  </div>
</section>
<section class="band" style="padding-top:0">
  <div class="wrap">
    <div class="role">
      <span class="kick">My role</span>
      <h2>Cody Starostka · The Axon Group</h2>
      <p>As a member of The Axon Group, I bring the resources, network and deal flow of Illinois' top eXp team to every client I work with, while also offering something most team members don't: licenses in Michigan and Florida. That means I can help Chicagoland clients who want to buy a vacation home on the Michigan lakeshore, or move to West Michigan for good, without needing to find a second agent in a market they don't know.</p>
      <p>Whether you're buying your first home in the Chicago suburbs, selling an investment property or moving across state lines, you get the backing of a top 1% team with the personal attention of one dedicated agent.</p>
      <p class="row" style="margin-top:24px"><a class="btn btn-gold" href="/#contact">Get my free home value</a><a class="btn btn-line" href="tel:+17083109619">Chicagoland (708) 310-9619</a><a class="btn btn-line" href="tel:+16162519092">West Michigan (616) 251-9092</a></p>
    </div>
  </div>
</section>
<section class="band soft">
  <div class="wrap">
    <h2>Meet The Axon Group</h2>
    <div class="roster">
${TEAM.map(([n, r, ph, me]) => `      <div${me ? ' class="me"' : ""}><b>${esc(n)}${me ? " ★" : ""}</b><span>${esc(r)}</span><br><span>${esc(ph)}</span></div>`).join("\n")}
    </div>
  </div>
</section>
<section class="band">
  <div class="wrap">
    <h2>Selling in Chicagoland or West Michigan?</h2>
    <p class="lead">Premium service without paying the premium price. Get a free home value report and pricing breakdown.</p>
    <p class="row" style="margin-top:22px"><a class="btn btn-gold" href="/#contact">Get my home value</a><a class="btn btn-out" href="/blog/moving-from-chicago-to-west-michigan">Moving from Chicago to West Michigan</a></p>
  </div>
</section>
</main>
`;
  return html + FOOT;
}

/* ---------- 404 ---------- */
function notFound() {
  let html = head({ title: "Page not found | Cody Starostka", description: "This page could not be found.", canonical: "/404", noindex: true });
  html += nav("");
  html += `<main>
<section class="phead"><div class="wrap"><h1>Sorry, that page isn't here.</h1><p class="lead">It may have moved. Try the homepage or one of the local guides below.</p><p class="row" style="margin-top:22px"><a class="btn btn-gold" href="/">Go to the homepage</a><a class="btn btn-line" href="/blog">Browse the guides</a></p></div></section>
</main>
`;
  return html + FOOT;
}

const write = (rel, html) => { const f = path.join(PUB, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log("wrote", rel); };
write("blog/index.html", blogIndex());
for (const p of posts) write(`blog/${p.slug}.html`, blogPost(p));
write("axon-group.html", teamPage());
write("404.html", notFound());

/* sitemap */
const urls = [["/", "1.0"], ["/blog", "0.7"], ["/axon-group", "0.5"], ...posts.map(p => [`/blog/${p.slug}`, "0.6"])];
fs.writeFileSync(path.join(PUB, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${SITE}${u === "/" ? "/" : u}</loc><lastmod>${UPDATED}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`);
console.log("wrote sitemap.xml");
