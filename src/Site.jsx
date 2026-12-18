// Shared header, footer and phone bar so /blog and /axon-group look like the homepage.
import { useState, useEffect, useRef, Fragment } from "react";
import { Link } from "react-router-dom";
import "./site.css";

export const GOOGLE = "https://www.google.com/maps?cid=15263498559114892402";

export function Header({ active }) {
  var s = useState(false);
  var open = s[0], setOpen = s[1];
  var ref = useRef(null);
  useEffect(function () {
    if (!open) return;
    function onKey(e) { if (e.key === "Escape") setOpen(false); }
    function onClick(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return function () { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [open]);
  function close() { setOpen(false); }
  return (
    <header className="nav" ref={ref}>
      <div className="wrap">
        <a className="brand" href="/"><b>Cody Starostka</b><small>REALTOR® · EXP REALTY · THE AXON GROUP</small></a>
        <nav aria-label="Main">
          <a href="/">Home</a>
          <a href="/#reviews">Reviews</a>
          <a href="/#listings">Listings</a>
          <a href="/#work">Marketing</a>
          <a href="/#about">About</a>
          <a href="/axon-group" className={active === "team" ? "on" : undefined}>My Team</a>
          <a href="/blog" className={active === "blog" ? "on" : undefined}>Blog</a>
          <a className="btn btn-gold" href="/#contact">Call / Text</a>
          <button type="button" className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mmenu" onClick={function () { setOpen(!open); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
        </nav>
      </div>
      {open && (
        <div className="mmenu" id="mmenu" onClick={close}>
          <a href="/">Home</a>
          <a href="/#reviews">Reviews</a>
          <a href="/#listings">Listings</a>
          <a href="/#work">Marketing</a>
          <a href="/#about">About</a>
          <a href="/axon-group" className={active === "team" ? "on" : undefined}>My Team: The Axon Group</a>
          <a href="/blog" className={active === "blog" ? "on" : undefined}>Blog</a>
        </div>
      )}
    </header>
  );
}

export function Crumbs({ items }) {
  return (
    <div className="wrap crumbs" aria-label="Breadcrumb">
      {items.map(function (it, i) {
        var last = i === items.length - 1;
        return (
          <Fragment key={i}>
            {i > 0 && <span aria-hidden="true">›</span>}
            {last || !it[1] ? it[0] : it[1].indexOf("/blog") === 0 ? <Link to={it[1]}>{it[0]}</Link> : <a href={it[1]}>{it[0]}</a>}
          </Fragment>
        );
      })}
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <b>Cody Starostka - eXp Realty</b>
          <p><a href="/">Home</a> · <a href="/blog">Blog</a> · <a href="/axon-group">My Team</a></p>
          <p>The Axon Group</p>
          <p><a href={GOOGLE} target="_blank" rel="noopener">Find me on Google</a></p>
          <p>Equal Housing Opportunity.</p>
          <p>© 2026 Cody Starostka, eXp Realty.</p>
        </div>
        <div><b>Licenses</b><p>Michigan: 6501470306</p><p>Illinois: 475199260</p><p>Florida: SL3637841</p></div>
        <div>
          <b>Contact</b>
          <p>West Michigan: <a href="tel:+16162519092">(616) 251-9092</a></p>
          <p>Chicagoland &amp; Florida: <a href="tel:+17083109619">(708) 310-9619</a></p>
          <p><a href="mailto:cody.starostka@exprealty.com">cody.starostka@exprealty.com</a></p>
          <p>
            <a href={GOOGLE} target="_blank" rel="noopener">Google reviews</a> · <a href="https://www.homes.com/real-estate-agents/cody-starostka/3d1h49e/">Homes.com</a> · <a href="https://www.zillow.com/profile/CodyStarostka">Zillow</a> · <a href="https://www.realtor.com/realestateagents/617b6192fe0601873ed19fae">Realtor.com</a> · <a href="/privacy.html">Privacy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  var s = useState(null);
  var mode = s[0], setMode = s[1];
  function pick(m) { setMode(mode === m ? null : m); }
  var proto = mode === "sms" ? "sms:" : "tel:";
  return (
    <div className="mbar">
      {mode && (
        <div className="mpick">
          <span>{mode === "sms" ? "Text" : "Call"}</span>
          <a href={proto + "+16162519092"}>West Michigan · (616) 251-9092</a>
          <a href={proto + "+17083109619"}>Chicagoland · (708) 310-9619</a>
        </div>
      )}
      <button type="button" onClick={function () { pick("tel"); }}>Call</button>
      <button type="button" onClick={function () { pick("sms"); }}>Text</button>
      <a href="/#contact" className="go">Free home value</a>
    </div>
  );
}

export function CallBox({ title, text }) {
  return (
    <div className="cta-box">
      <h3>{title || "Thinking about buying or selling?"}</h3>
      <p>{text || "Call or text me for a free home value estimate or a custom home search. I reply to every message within 24 hours."}</p>
      <div className="ctas">
        <a className="btn btn-gold" href="tel:+16162519092">West Michigan (616) 251-9092</a>
        <a className="btn btn-line" href="tel:+17083109619">Chicagoland (708) 310-9619</a>
        <a className="btn btn-line" href="/">Back to home</a>
      </div>
    </div>
  );
}
