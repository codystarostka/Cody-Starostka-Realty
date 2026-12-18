// New blog posts, NEWEST FIRST. Added twice a week (Wednesdays and Sundays).
//
// Each post:
//   slug      lowercase-words-with-dashes, unique, used in the URL (/blog/<slug>)
//   title     headline (about 50-65 characters works best in Google)
//   date      full date, e.g. "December 20, 2026"
//   updated   optional, same format: only when a post is meaningfully revised
//   category  one of: "Market Updates", "Sellers", "Buyers", "Local Guides", "Relocation", "Chicagoland", "SW Florida"
//   hero      an image already in public/images (or public/images/blog)
//   excerpt   one or two sentences, 140-160 characters (shown in Google results)
//   content   array of strings. "## " starts a heading, "- " starts a bullet (consecutive bullets form one list).
//             Links: [text](/blog/other-slug) becomes a link.
//   faq       optional array of [question, answer] pairs: shown at the end and sent to Google as FAQ data
//   sources   optional array of [label, url] pairs for figures quoted (rates, market stats)
const NEW_POSTS = [];

export default NEW_POSTS;
