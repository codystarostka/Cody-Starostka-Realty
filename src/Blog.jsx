import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Header, Footer, MobileBar, Crumbs, CallBox, GOOGLE } from "./Site.jsx";
import WEST_MICHIGAN_POSTS from "./posts-west-michigan.js";
import NEW_POSTS from "./posts-new.js";

const OLDER_POSTS = [
  {
    slug: "best-realtor-holland-michigan-lakeshore",
    title: "How to Find the Best Realtor in Holland, Michigan for Lakeshore Homes",
    date: "April 2026",
    category: "Local Guides",
    hero: "/images/blog/best-realtor-holland-michigan-lakeshore.jpg",
    excerpt: "Buying a home on the West Michigan lakeshore is one of the best lifestyle decisions you can make — but finding the right agent matters. Here is what to look for.",
    content: [
      "Holland, Michigan has become one of the most sought-after real estate markets in the Midwest. With its stunning Lake Michigan beaches, award-winning downtown, and proximity to Grand Rapids, it attracts everyone from first-time buyers to vacation home seekers to Chicago families looking to relocate.",
      "But buying lakeshore property is different from buying a standard suburban home. The market moves fast, waterfront zoning can be tricky, and pricing varies dramatically from one street to the next. That is why finding a realtor who genuinely knows the Holland and West Michigan lakeshore corridor is critical.",
      "Here is what to look for when choosing a realtor in Holland, Michigan:",
      "Local knowledge matters more than anything. A good Holland realtor should be able to tell you the difference between buying in Macatawa Park versus Central Park versus the north side. They should know which streets flood, which neighborhoods have the best appreciation, and which areas are zoned for short-term rentals if that is part of your plan.",
      "Look for someone who knows multiple markets. Many lakeshore buyers are relocating from Chicago or other parts of the Midwest. An agent who understands both where you are coming from and where you are going can make the transition dramatically smoother — especially if you need to time the sale of one home with the purchase of another.",
      "Experience with vacation homes and investment properties is a plus. If you are buying a second home in Holland, Saugatuck, Grand Haven, or Douglas, you want an agent who understands vacation home financing, rental income potential, and the unique insurance considerations that come with waterfront property.",
      "At the end of the day, the best realtor in Holland is someone who picks up the phone, knows the streets, and puts your interests first. The lakeshore market rewards preparation and speed — and having the right agent in your corner makes all the difference."
    ]
  },
  {
    slug: "saugatuck-douglas-vacation-home-guide",
    title: "Saugatuck and Douglas: The Complete Vacation Home Buying Guide",
    date: "April 2026",
    category: "Local Guides",
    hero: "/images/blog/saugatuck-douglas-vacation-home-guide.jpg",
    excerpt: "Saugatuck and Douglas are two of Michigan's most charming small towns. Here is everything you need to know about buying a vacation home there.",
    content: [
      "Saugatuck and Douglas sit side by side on the eastern shore of Lake Michigan, about 30 minutes south of Holland and two and a half hours from downtown Chicago. Together they form one of the most desirable vacation home markets in the entire Midwest.",
      "Saugatuck is known for its thriving art gallery scene, boutique shopping, and Oval Beach — consistently ranked among the best beaches in the country. Douglas is quieter and more residential, with a charming downtown of its own and slightly lower price points. Many buyers look at both towns before deciding.",
      "What does a vacation home cost here? Prices vary widely. You can find charming cottages in Douglas starting in the mid $400,000s, while waterfront homes in Saugatuck proper can exceed $2 million. The sweet spot for most vacation buyers is between $500,000 and $800,000 — enough to get a well-maintained three-bedroom home within walking or biking distance of the water.",
      "One important consideration is short-term rental regulations. Both Saugatuck and Douglas have specific ordinances governing vacation rentals, and they change frequently. If renting your home when you are not using it is part of your financial plan, make sure your agent understands the current rules and can help you identify properties in zones that allow it.",
      "The best time to buy is typically late fall or winter when inventory is higher and competition is lower. Summer is peak season and homes move fast — often with multiple offers. If you are serious about buying, getting pre-approved and working with a local agent before spring hits gives you a significant advantage.",
      "Saugatuck and Douglas offer something rare: a genuine small-town lifestyle on one of the most beautiful stretches of freshwater coastline in the world. For Chicago families, Michigan residents, and remote workers looking for a home base with character, it is hard to beat."
    ]
  },
  {
    slug: "grand-haven-zeeland-real-estate",
    title: "Grand Haven and Zeeland: Hidden Gems of West Michigan Real Estate",
    date: "April 2026",
    category: "Local Guides",
    hero: "/images/blog/grand-haven-zeeland-real-estate.jpg",
    excerpt: "Grand Haven and Zeeland offer incredible value compared to Holland and Saugatuck. Here is why smart buyers are looking at these West Michigan communities.",
    content: [
      "When people think of West Michigan lakeshore real estate, Holland and Saugatuck usually come to mind first. But two nearby communities — Grand Haven and Zeeland — are increasingly attracting buyers who want the same lifestyle at a better value.",
      "Grand Haven sits at the mouth of the Grand River where it meets Lake Michigan, about 20 minutes north of Holland. It is famous for its boardwalk, musical fountain, and stunning state park beach. The downtown is walkable, lively, and packed with restaurants and shops. For families, the school system is excellent and the community is tight-knit.",
      "Real estate in Grand Haven offers strong value compared to Holland. You can typically find a well-maintained three-bedroom home within a mile of downtown for $350,000 to $550,000 — significantly less than comparable properties in Holland or Saugatuck. Waterfront and water-view properties command a premium but are still more accessible than their counterparts further south.",
      "Zeeland is a different proposition entirely. Located about 10 minutes east of Holland, it is a small, tight-knit community with excellent schools, low crime, and a charming Main Street. Zeeland tends to attract families and buyers who want a quieter lifestyle with easy access to both Holland and Grand Rapids. Home prices here are among the most affordable on the lakeshore corridor, with many options in the $275,000 to $450,000 range.",
      "For investors, both communities offer interesting opportunities. Grand Haven has a strong short-term rental market driven by summer tourism, and Zeeland offers solid long-term rental demand from families and young professionals priced out of Holland.",
      "Whether you are a first-time buyer looking for affordability, a family seeking great schools, or an investor looking for value — Grand Haven and Zeeland deserve a serious look."
    ]
  },
  {
    slug: "moving-from-chicago-to-west-michigan",
    title: "Moving from Chicago to West Michigan: What You Need to Know in 2026",
    date: "April 2026",
    category: "Relocation",
    hero: "/images/blog/moving-from-chicago-to-west-michigan.jpg",
    excerpt: "More Chicago families are making the move to West Michigan than ever. Here is a practical guide to making the transition.",
    content: [
      "The Chicago-to-West-Michigan pipeline is real and it is growing. Every year, more families, remote workers, and retirees are trading the Chicago metro for communities like Holland, Grand Rapids, Grand Haven, and Saugatuck. The reasons are straightforward: lower cost of living, access to Lake Michigan beaches, excellent schools, and a pace of life that feels like a permanent vacation.",
      "The first question most people ask is: can I afford more house? The answer is almost always yes. The median home price in the Chicago metro hovers around $350,000, while many West Michigan communities offer comparable or larger homes for similar prices — but with significantly lower property taxes, no city sticker fees, and a lower overall cost of living.",
      "Timing the move is critical. If you own a home in Chicago, the ideal scenario is selling your Chicago property and buying in Michigan in a coordinated transaction. This requires an agent who is licensed in both states and can manage both timelines simultaneously. Trying to juggle two separate agents in two different markets adds unnecessary stress and communication gaps.",
      "What about jobs? The rise of remote work has been the single biggest driver of Chicago-to-Michigan migration. Grand Rapids has a thriving economy of its own — anchored by healthcare, manufacturing, and a growing tech scene. Holland has a surprisingly strong employer base including major manufacturers and a vibrant small business community.",
      "Schools are a major draw. West Michigan school districts consistently rank among the best in the state, and private school options are plentiful. For families with school-age children, the education upgrade alone is often worth the move.",
      "The lifestyle shift is significant but overwhelmingly positive. You trade the CTA for a 10-minute drive to the beach. You trade Lincoln Park crowds for Saugatuck art walks. You trade property tax bills that make your eyes water for rates that feel almost reasonable. And you gain something that is harder to quantify: a community where people know your name.",
      "If you are considering the move, the best first step is talking to an agent who knows both markets. Understanding what your Chicago home is worth, what your budget buys in Michigan, and how to time everything is the foundation of a smooth relocation."
    ]
  },
  {
    slug: "investing-southwest-florida-real-estate-airbnb",
    title: "Investing in Southwest Florida Real Estate: Airbnb, Winter Homes, and Long-Term Rentals",
    date: "April 2026",
    category: "SW Florida",
    hero: "/images/blog/investing-southwest-florida-real-estate-airbnb.jpg",
    excerpt: "Fort Myers, Naples, and Sarasota offer some of the strongest investment returns in the Sun Belt. Here is how to approach the market.",
    content: [
      "Southwest Florida has been one of the hottest real estate investment corridors in the country for the past decade, and the fundamentals remain strong heading into 2026. Fort Myers, Naples, Cape Coral, Bonita Springs, and Sarasota each offer distinct investment profiles — and understanding the differences is key to making a smart purchase.",
      "Fort Myers is the value play. Entry prices are lower than Naples or Sarasota, rental demand is strong year-round, and appreciation has been consistent. Single-family homes in the $400,000 to $600,000 range can generate meaningful Airbnb income during peak season (December through April) while also serving as a personal winter home the rest of the year. Cape Coral, just across the river, offers even lower entry points with canal-front properties that attract boating enthusiasts.",
      "Naples is the premium market. Higher price points, but also higher rents and a clientele willing to pay top dollar for quality vacation rentals. If your budget allows, Naples properties tend to appreciate faster and attract longer-staying, higher-spending guests. The trade-off is a higher barrier to entry — expect to spend $700,000 or more for a property that pencils out as an investment.",
      "Sarasota splits the difference. It offers a vibrant cultural scene, beautiful Gulf beaches, and a diverse housing stock from downtown condos to barrier island homes. Sarasota attracts a younger demographic than Naples and has a year-round rental market, not just seasonal. For investors who want both lifestyle and returns, Sarasota is increasingly the sweet spot.",
      "The Airbnb angle is compelling but requires homework. Florida counties and municipalities have varying regulations on short-term rentals. Some areas require specific licenses, others restrict rentals in certain zones, and HOAs frequently have their own rules. Before purchasing an investment property, verify the short-term rental regulations for that specific address — not just the city.",
      "For Midwest buyers — particularly from Illinois, Michigan, and the upper Midwest — Southwest Florida has always been the default winter escape. Buying a property that serves as your own winter home while generating Airbnb income the rest of the year is one of the most popular and practical investment strategies in the region.",
      "The key to investing successfully in Southwest Florida is working with an agent who understands both the local market and your home market. If you are buying from out of state, you need someone who can coordinate remotely, manage the inspection and closing process, and give you honest advice about which neighborhoods and property types match your goals."
    ]
  },
  {
    slug: "chicago-investment-property-section-8-guide",
    title: "Chicago Investment Properties and Section 8: A Practical Guide for Investors",
    date: "April 2026",
    category: "Chicagoland",
    hero: "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=1200&q=80",
    excerpt: "Chicago remains one of the best cities in the country for rental property investors. Here is what you need to know about Section 8 and building a portfolio.",
    content: [
      "Chicago has always been an investor-friendly city. Compared to coastal markets, entry prices are lower, rental demand is consistent, and the tenant pool is deep. For investors willing to learn the market and work with the right team, Chicagoland offers some of the best risk-adjusted returns in the country.",
      "The South and Southwest suburbs are particularly attractive for investment. Communities like Markham, Country Club Hills, Dolton, Park Forest, Hazel Crest, and Lansing offer single-family homes in the $150,000 to $300,000 range with strong rental demand. Many of these properties are well-suited for the Section 8 Housing Choice Voucher program.",
      "Section 8 investing gets a bad reputation from people who have never done it properly. When executed well, it offers guaranteed government-backed rent payments, long-term tenant stability, and predictable cash flow. The key is property condition — HUD requires inspections, and properties must meet specific habitability standards. Investors who maintain their properties well tend to have excellent experiences with the program.",
      "The process works like this: you purchase a property, make sure it meets HUD inspection standards, list it at the fair market rent for the area, and accept tenants with Housing Choice Vouchers. The housing authority pays a portion (often most) of the rent directly to you each month. Tenants pay their portion, which is based on their income.",
      "Common mistakes new Section 8 investors make include overpaying for properties, underestimating repair costs, and not understanding the inspection requirements before closing. Working with an agent who has direct experience with Section 8 transactions can save you thousands and months of headaches.",
      "Beyond Section 8, Chicago offers opportunities in multi-unit buildings, fix-and-flip, and traditional long-term rentals. The city proper and the surrounding suburbs each have their own dynamics — and an agent who knows the numbers, the neighborhoods, and the tenant market is the most valuable asset in your investment toolkit.",
      "Whether you are buying your first investment property or adding to an existing portfolio, Chicago remains one of the smartest markets in the country for real estate investors."
    ]
  }
];

const BLOG_POSTS = NEW_POSTS.concat(WEST_MICHIGAN_POSTS, OLDER_POSTS);
const CATEGORIES = ["All", "Market Updates", "Sellers", "Buyers", "Local Guides", "Relocation", "Chicagoland", "SW Florida"];

// Turns "[text](/path)" inside a paragraph into links.
function Inline({ text }) {
  var parts = [], re = /\[([^\]]+)\]\(([^)\s]+)\)/g, last = 0, m, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    var href = m[2];
    parts.push(href.indexOf("/blog") === 0 ? <Link key={k++} to={href}>{m[1]}</Link>
      : href.indexOf("http") === 0 ? <a key={k++} href={href} target="_blank" rel="noopener">{m[1]}</a>
      : <a key={k++} href={href}>{m[1]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

// Lines starting "## " are headings, "- " are bullets (grouped into one list), everything else a paragraph.
function Body({ lines }) {
  var out = [], list = null;
  lines.forEach(function (line, i) {
    if (line.indexOf("- ") === 0) {
      if (!list) { list = []; out.push(<ul key={"u" + i}>{list}</ul>); }
      list.push(<li key={i}><Inline text={line.slice(2)} /></li>);
      return;
    }
    list = null;
    out.push(line.indexOf("## ") === 0 ? <h2 key={i}>{line.slice(3)}</h2> : <p key={i}><Inline text={line} /></p>);
  });
  return <>{out}</>;
}

function Byline() {
  return (
    <div className="byline">
      <img src="/images/cody-headshot-face.jpg" alt="Cody Starostka, West Michigan realtor" width="56" height="56" />
      <div>
        <b>Cody Starostka</b>
        <span>REALTOR®, eXp Realty · Over 115 homes sold · <a href={GOOGLE} target="_blank" rel="noopener"><span className="stars">★★★★★</span> 5.0 on Google</a></span>
      </div>
    </div>
  );
}

function PostCard({ post, feature }) {
  return (
    <Link to={"/blog/" + post.slug} className={"post-card fadein" + (feature ? " feature" : "")}>
      <img src={post.hero} alt="" loading={feature ? "eager" : "lazy"} />
      <div className="pc">
        <div className="pm"><b>{post.category}</b><span>{post.date}</span></div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="more">Read article →</span>
      </div>
    </Link>
  );
}

function BlogList() {
  var s = useState("All");
  var cat = s[0], setCat = s[1];
  var list = cat === "All" ? BLOG_POSTS : BLOG_POSTS.filter(function (p) { return p.category === cat; });
  return (
    <>
      <Header active="blog" />
      <section className="phero">
        <img src="/images/hero-fall-aerial.jpg" alt="Aerial view of West Michigan in the fall" />
        <div className="wrap">
          <span className="pill">Real estate blog</span>
          <h1 style={{ marginTop: 14 }}>West Michigan &amp; Chicagoland Real Estate Guides</h1>
          <p>Straight answers for buyers and sellers in Holland, Zeeland, Saugatuck, Grand Haven, Spring Lake, Hudsonville, Byron Center, Grand Rapids and Chicagoland.</p>
          <div className="ctas"><a className="btn btn-gold" href="/#contact">Free home value</a><a className="btn btn-line" href="/">Back to home</a></div>
        </div>
      </section>
      <Crumbs items={[["Home", "/"], ["Blog"]]} />
      <main className="band" style={{ paddingTop: 28 }}>
        <div className="wrap">
          <div className="chips" role="group" aria-label="Filter articles">
            {CATEGORIES.filter(function (c) { return c === "All" || BLOG_POSTS.some(function (p) { return p.category === c; }); }).map(function (c) {
              return <button key={c} type="button" className={"chip" + (c === cat ? " on" : "")} aria-pressed={c === cat} onClick={function () { setCat(c); }}>{c}</button>;
            })}
          </div>
          <div className="grid">
            {list.map(function (post, i) { return <PostCard key={post.slug} post={post} feature={i === 0} />; })}
          </div>
          <CallBox />
        </div>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

function BlogPost({ slug }) {
  var post = BLOG_POSTS.find(function (p) { return p.slug === slug; });
  useEffect(function () { window.scrollTo(0, 0); }, [slug]);
  if (!post) {
    return (
      <>
        <Header active="blog" />
        <main className="band"><div className="wrap narrow"><h1 className="sec-h">Article not found</h1><p className="lead"><Link to="/blog">See all articles</Link> or <a href="/">go back home</a>.</p></div></main>
        <Footer />
      </>
    );
  }
  var related = BLOG_POSTS.filter(function (p) { return p.slug !== post.slug && p.category === post.category; })
    .concat(BLOG_POSTS.filter(function (p) { return p.slug !== post.slug && p.category !== post.category; }))
    .slice(0, 3);
  return (
    <>
      <Header active="blog" />
      <section className="phero">
        <img src={post.hero} alt="" />
        <div className="wrap">
          <div className="meta"><span className="pill">{post.category}</span><span>{post.date}</span></div>
          <h1>{post.title}</h1>
        </div>
      </section>
      <Crumbs items={[["Home", "/"], ["Blog", "/blog"], [post.title]]} />
      <main className="band" style={{ paddingTop: 8 }}>
        <article className="wrap narrow article">
          <Byline />
          {post.updated && <p className="updated">Updated {post.updated}</p>}
          <Body lines={post.content} />
          {post.faq && post.faq.length > 0 && (
            <div className="post-faq">
              <h2>Frequently asked questions</h2>
              {post.faq.map(function (qa, i) {
                return <div key={i}><h3>{qa[0]}</h3><p><Inline text={qa[1]} /></p></div>;
              })}
            </div>
          )}
          {post.sources && post.sources.length > 0 && (
            <p className="sources"><b>Sources:</b> {post.sources.map(function (s, i) {
              return <span key={i}>{i > 0 ? " · " : ""}<a href={s[1]} target="_blank" rel="noopener nofollow">{s[0]}</a></span>;
            })}</p>
          )}
          <CallBox />
        </article>
      </main>
      <section className="band soft">
        <div className="wrap">
          <h2 className="sec-h" style={{ marginBottom: 24 }}>Keep reading</h2>
          <div className="grid">
            {related.map(function (p) { return <PostCard key={p.slug} post={p} />; })}
          </div>
          <p style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="btn btn-navy" to="/blog">All articles</Link>
            <a className="btn btn-navy" href="/">Back to home</a>
          </p>
        </div>
      </section>
      <Footer />
      <MobileBar />
    </>
  );
}

export { BlogList, BlogPost, BLOG_POSTS };
