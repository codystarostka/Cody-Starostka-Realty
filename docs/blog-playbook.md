# Blog playbook (twice-weekly posts)

A scheduled job runs this every **Wednesday and Sunday morning (Eastern)**. It writes one new post,
publishes it to the live site (push to `main`, Vercel deploys), and logs it in `docs/blog-log.md`.
Edit this file to change topics, tone or rules; the job reads it fresh every run.

## Who the reader is and what the post is for

Cody Starostka, REALTOR® with eXp Realty and The Axon Group. Lives in Holland, MI. Main market: West
Michigan (Holland, Zeeland, Saugatuck/Douglas, Grand Haven, Spring Lake, Hudsonville, Jenison,
Allendale, Byron Center, Grand Rapids and suburbs, Muskegon area). Also Chicagoland (with The Axon Group)
and licensed in Florida. Every post should help a real local buyer or seller AND rank for a search
people in West Michigan actually type.

## What to write: the rotation

Read `docs/blog-log.md` first and pick the next slot:

- **Wednesday = Market Update** (category "Market Updates"). Current mortgage rates and what moved them,
  West Michigan prices, inventory, days on market, and what it means for buyers and sellers right now.
  Rotate the angle: a monthly West Michigan market report, a rate-focused post, a single-town snapshot
  (e.g. "Grand Haven housing market, January 2027"), a seasonal "is now a good time to sell in ___"
  post. Put the month and year in the title when the post is time-bound.
- **Sunday = alternate:**
  - **Odd Sundays (by ISO week number) = "finding an agent" local search.** Keep this frequent. Target searches like
    "best realtor in Grand Haven", "realtor near me Holland MI", "top real estate agent Zeeland",
    "how to choose a listing agent in Hudsonville", "realtor vs. Zillow / FSBO in West Michigan",
    "questions to ask a realtor before listing", "discount realtor West Michigan / save on commission".
    Rotate through towns so each town gets its own page over time. Honest, useful guidance first;
    Cody as the natural choice second. Never disparage named competitors.
  - **Even Sundays = guides.** Rotate: seller how-to, buyer how-to, town/neighborhood guide, relocation
    (Chicago to West Michigan), investors, lakeshore/vacation homes, new construction, Michigan-specific
    topics (property tax uncapping, Principal Residence Exemption, seller disclosure, well and septic,
    winter selling). Roughly 1 in 6 posts may be Chicagoland or SW Florida.

Never repeat a slug or a target keyword already in `docs/blog-log.md` or the existing posts
(`src/posts-new.js`, `src/posts-west-michigan.js`, the `OLDER_POSTS` in `src/Blog.jsx`). A fresh angle on the
same town is fine ("Selling in Grand Haven in winter" vs "Grand Haven vs Spring Lake").

## Accuracy rules (these matter more than anything else)

- **Never invent numbers.** Every rate, price, percentage or market statistic must come from a source you
  actually found this run (web search): Freddie Mac PMMS (weekly 30-year rate), Mortgage Bankers
  Association, Federal Reserve announcements, Greater Regional Alliance of REALTORS® (GRAR) monthly
  reports, Michigan REALTORS®, Redfin/Zillow/Realtor.com data pages, U.S. Census. Say "as of <date>".
  Add each one to the post's `sources`. If you can't verify a figure, describe the trend in words
  without a number, or choose a topic that doesn't need it.
- **Never invent anything about Cody:** no made-up client stories, quotes, reviews, sale prices or
  awards. Facts you may use: lives in Holland; eXp Realty and The Axon Group (eXp's #1 team in
  Illinois); over 115 homes sold; 5.0 on Google; licensed in MI, IL and FL; professional photography
  and drone aerials on every listing; replies to every message within 24 hours; grew up around real
  estate and did summer concrete work with his father's construction company. Phones: West Michigan
  (616) 251-9092, Chicagoland & Florida (708) 310-9619.
- **Commission wording:** commissions are negotiable. You may say most listing agents charge a typical
  2.5 to 3 percent and that Cody's pricing is built to cost sellers less. Never quote Cody's exact rate
  or promise a specific fee.
- **Fair housing:** describe places by homes, prices, commute, amenities, lakes, parks and named school
  districts (facts only). Never describe who lives somewhere or who a place is "good for" (families,
  young professionals, retirees, religion, race, nationality) and never call areas safe/unsafe.
- **No legal, tax or lending advice.** For taxes, loans or law: explain how it generally works and
  recommend talking to a tax professional, lender or attorney.
- Write as Cody, first person, plain and warm. Short paragraphs. No hype words ("nestled", "boasts",
  "dream home", "in today's fast-paced market"). No em dashes.

## Format and SEO checklist

Add the post to the TOP of the array in `src/posts-new.js` (the field guide is at the top of that file).

- `slug`: the target search in a few words, e.g. `best-realtor-grand-haven-mi`. Add the month/year for
  time-bound market posts: `west-michigan-housing-market-january-2027`.
- `title`: 50 to 65 characters, target phrase near the start, town + "MI" when local.
- `date`: the publish day, e.g. "December 20, 2026". `excerpt`: 140 to 160 characters, includes the target phrase.
- `hero`: a photo from `public/images` that fits (aerials and exteriors for town/market posts, interiors
  for seller prep). Don't use the same hero as either of the last three posts. Avoid the `listing-*`
  photos except when the post is about that town.
- `content`: 900 to 1,500 words. Open with a 2 to 3 sentence direct answer. 4 to 7 "## " headings that
  read like the questions people search. Use "- " bullets for lists and checklists. Include at least
  2 internal links like `[selling in Holland](/blog/selling-a-home-in-holland-mi)` to real existing
  slugs, and end with a short local call to action (call/text the right number).
- `faq`: 3 to 5 real questions people search ("How much does a realtor cost in Michigan?") with
  2 to 4 sentence answers. This becomes Google FAQ data.
- `sources`: required for Market Updates and any post that quotes numbers.
- Then add one natural sentence with a link to the new post into 1 or 2 closely related older posts
  (in `src/posts-west-michigan.js` or `src/posts-new.js`) so the new page gets internal links. Don't
  change older posts in any other way.

The homepage "Latest from the blog" list, sitemap and Google structured data update automatically.

## Publish steps

1. `git fetch origin main && git checkout -B main origin/main` (work on the latest live code).
2. Write the post and the internal links. `npm ci` if `node_modules` is missing, then `npm run build`.
   It must finish with "homepage: linked 4 newest posts" and the sitemap line, with no errors.
3. Check `dist/blog/<slug>/index.html` exists and contains the title, and that the FAQ appears.
4. Append a line to `docs/blog-log.md`: `| date | slot | slug | target keyword | sources used |`.
5. Commit ("Blog: <title>") and `git push origin main`. If the push is rejected, fetch, rebase on
   `origin/main`, rebuild, push again.
6. Confirm the Vercel production deployment for the new commit reports success
   (`gh api "repos/codystarostka/cody-starostka-realty/deployments?environment=Production&per_page=1"`
   then its `/statuses`). If it failed, fix the build and push the fix.
7. Report: title, live URL (https://www.codystarostka.com/blog/<slug>), the target search, and one
   short idea for Cody (e.g. "share this on Instagram/Facebook" or "ask a recent Grand Haven client
   for a Google review").

If something blocks publishing (build fails and you can't fix it, no reliable data for a market post),
don't push anything broken: write the post with a non-numeric angle instead, or stop and report why.
