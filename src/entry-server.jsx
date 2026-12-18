// Used only at build time by prerender.mjs to turn each page into plain HTML for Google.
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes, Route, useParams } from "react-router-dom";
import { BlogList, BlogPost, BLOG_POSTS } from "./Blog.jsx";
import AxonGroup from "./AxonGroup.jsx";
import { SITE, PAGES } from "./seo.js";

function BlogPostWrapper() {
  var params = useParams();
  return <BlogPost slug={params.slug} />;
}

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <Routes>
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogPostWrapper />} />
          <Route path="/axon-group" element={<AxonGroup />} />
        </Routes>
      </StaticRouter>
    </React.StrictMode>
  );
}

export { SITE, PAGES, BLOG_POSTS };
