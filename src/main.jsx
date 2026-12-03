import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useParams, useLocation } from "react-router-dom";
import App from "./App.jsx";
import { BlogList, BlogPost, BLOG_POSTS } from "./Blog.jsx";
import AxonGroup from "./AxonGroup.jsx";
import WestMichigan from "./WestMichigan.jsx";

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

// Per-page title, description and canonical URL for Google
var SITE = "https://www.codystarostka.com";
var PAGES = {
  "/blog": ["Real Estate Blog | West Michigan & Chicagoland | Cody Starostka", "Local guides for buying and selling homes in Holland, Saugatuck, Grand Haven, Zeeland and Chicagoland from realtor Cody Starostka, eXp Realty."],
  "/axon-group": ["The Axon Group, eXp Realty | Cody Starostka", "Cody Starostka is part of The Axon Group, eXp Realty's #1 team in Illinois, serving Chicagoland home buyers and sellers."],
  "/west-michigan": ["West Michigan Realtor | Holland, Zeeland, Grand Haven | Cody Starostka", "Buying or selling in Holland, Zeeland, Saugatuck, Grand Haven or Grand Rapids? Cody Starostka, eXp Realty, offers premium service without the premium price."]
};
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

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Seo />
      <Routes>
        <Route path="/" element={<HomeReload />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPostWrapper />} />
        <Route path="/axon-group" element={<AxonGroup />} />
        <Route path="/west-michigan" element={<WestMichigan />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
