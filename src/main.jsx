import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useParams, useLocation } from "react-router-dom";
import App from "./App.jsx";
import { BlogList, BlogPost, BLOG_POSTS } from "./Blog.jsx";
import AxonGroup from "./AxonGroup.jsx";
import { SITE, PAGES } from "./seo.js";

// The live homepage is the plain HTML page (public/index.html), not the old React App.
// If the visitor reaches "/" inside the React pages (Back button or a link), load the real homepage.
function HomeReload() {
  React.useEffect(function () { window.location.reload(); }, []);
  return null;
}

function BlogPostWrapper() {
  var params = useParams();
  return <BlogPost slug={params.slug} />;
}

function setMeta(attr, key, value) {
  var el = document.head.querySelector("meta[" + attr + "='" + key + "']");
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", value);
}
function Seo() {
  var path = useLocation().pathname.replace(/\/+$/, "") || "/";
  React.useEffect(function () {
    var info = PAGES[path];
    var m = path.match(/^\/blog\/([^/]+)$/);
    if (m) {
      var post = BLOG_POSTS.find(function (p) { return p.slug === m[1]; });
      if (post) info = [post.title + " | Cody Starostka", post.excerpt];
    }
    if (!info) return;
    document.title = info[0];
    setMeta("name", "description", info[1]);
    setMeta("property", "og:title", info[0]);
    setMeta("property", "og:description", info[1]);
    var link = document.head.querySelector("link[rel=canonical]");
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = SITE + path;
  }, [path]);
  return null;
}

// Pages are pre-built as HTML at deploy time (prerender.mjs); hydrate them when that HTML is present.
var rootEl = document.getElementById("root");
var tree = (
  <React.StrictMode>
    <BrowserRouter>
      <Seo />
      <Routes>
        <Route path="/" element={<HomeReload />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPostWrapper />} />
        <Route path="/axon-group" element={<AxonGroup />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
if (rootEl.hasChildNodes()) ReactDOM.hydrateRoot(rootEl, tree);
else ReactDOM.createRoot(rootEl).render(tree);
