import { useEffect } from "react";
import { Header, Footer, MobileBar, Crumbs, CallBox } from "./Site.jsx";

const TEAM_STATS = [
  { value: "$88M", label: "Sold This Year" },
  { value: "168", label: "Properties Sold" },
  { value: "98", label: "Five Star Reviews" },
  { value: "#1", label: "eXp Team in Illinois" },
];

const TEAM_MEMBERS = [
  { name: "Cody Starostka", role: "Agent - IL - MI - FL", phone: "(616) 251-9092 · (708) 310-9619", highlight: true },
  { name: "Daniel Madrigal", role: "Agent", phone: "(312) 722-1129" },
  { name: "Alejandro Martinez", role: "Agent", phone: "(708) 724-3238" },
  { name: "Paul De Luca", role: "Agent", phone: "(847) 702-4745" },
  { name: "Rebecca Maas", role: "Agent", phone: "(773) 556-3908" },
  { name: "Casey Starostka", role: "Agent", phone: "(708) 612-0016" },
  { name: "Charlie Spry", role: "Agent", phone: "(847) 528-2768" },
  { name: "Angela Toribio", role: "Agent", phone: "(224) 585-7138" },
  { name: "Joe Lippe", role: "Agent", phone: "(708) 800-8510" },
  { name: "Kevin Waters", role: "Agent", phone: "(619) 380-3136" },
  { name: "Nigel Barretto", role: "Agent", phone: "(317) 850-8829" },
  { name: "Steve Burke", role: "Agent", phone: "(630) 699-2526" },
  { name: "Todd Plugge", role: "Agent", phone: "(708) 606-6178" },
  { name: "Zak Marinko", role: "Agent", phone: "(630) 849-6430" },
];

export default function AxonGroup() {
  useEffect(function () { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Header active="team" />
      <section className="phero">
        <img src="/images/orland-exterior.jpg" alt="" />
        <div className="wrap">
          <span className="pill">My team · Chicagoland</span>
          <h1 style={{ marginTop: 14 }}>The Axon Group, eXp Realty</h1>
          <p>eXp Realty's #1 team in Illinois. When you work with me in Chicagoland, you get the backing of a top team with the personal attention of your own agent.</p>
          <div className="ctas">
            <a className="btn btn-gold" href="tel:+17083109619">Call (708) 310-9619</a>
            <a className="btn btn-line" href="/">Back to home</a>
          </div>
        </div>
      </section>
      <section className="stats" aria-label="Team results">
        <div className="wrap">
          {TEAM_STATS.map(function (s, i) { return <div key={i}><b>{s.value}</b><span>{s.label}</span></div>; })}
        </div>
      </section>
      <Crumbs items={[["Home", "/"], ["My Team"]]} />
      <main>
        <section className="band" style={{ paddingTop: 28 }}>
          <div className="wrap two">
            <div className="fadein">
              <span className="eyebrow">Who we are</span>
              <h2 style={{ marginTop: 8 }}>Buy · Sell · Invest</h2>
              <p className="lead">The Axon Group specializes in residential, commercial, and investment real estate sales across the Chicagoland area. Partnered with eXp Realty, the fastest growing real estate brand in North America, The Axon Group has established itself as a top 1% performer in the market, the #1 team in Illinois for eXp, and the #1 multifamily sales group in Illinois.</p>
              <p style={{ marginTop: 22 }}><a className="btn btn-navy" href="https://www.theaxongroup.com" target="_blank" rel="noopener noreferrer">Visit TheAxonGroup.com</a></p>
            </div>
            <div className="leaders fadein">
              <img src="/images/axon-group-leaders.jpg" alt="Michael Scanlon and Jake Fugman, team leaders of The Axon Group" />
              <div className="row">
                <div><b>Michael Scanlon</b><span>Team Leader</span><span>(773) 630-9205</span></div>
                <div><b>Jake Fugman</b><span>Team Leader</span><span>(630) 379-7464</span></div>
              </div>
            </div>
          </div>
        </section>
        <section className="band soft">
          <div className="wrap two">
            <div className="fadein" style={{ order: 2 }}>
              <span className="eyebrow">My role</span>
              <h2 style={{ marginTop: 8 }}>Cody Starostka · The Axon Group</h2>
              <p className="lead">As a member of The Axon Group, I bring the resources, network, and deal flow of Illinois' top eXp team to every client I work with, while also offering something most team members do not: licenses in Michigan and Florida. That means I can help Chicagoland clients who want a vacation home on the Michigan lakeshore, or who are moving to West Michigan, without needing a second agent in a market they do not know.</p>
              <p className="lead">Whether you are buying your first home in the Chicago suburbs, selling an investment property, or moving across state lines, you get the backing of a top team with the personal attention of a dedicated agent.</p>
              <p style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a className="btn btn-gold" href="/#about">More about me</a>
                <a className="btn btn-navy" href="/blog/moving-from-chicago-to-west-michigan">Moving to West Michigan?</a>
              </p>
            </div>
            <div className="fadein"><img src="/images/cody-headshot.jpg" alt="Cody Starostka, realtor with The Axon Group, eXp Realty" style={{ borderRadius: 12, width: "100%", maxHeight: 520, objectFit: "cover", objectPosition: "center top" }} /></div>
          </div>
        </section>
        <section className="band">
          <div className="wrap">
            <span className="eyebrow">The team</span>
            <h2 className="sec-h" style={{ marginTop: 8 }}>Meet The Axon Group</h2>
            <div className="roster">
              {TEAM_MEMBERS.map(function (m, i) {
                return <div key={i} className={m.highlight ? "me" : undefined}><b>{m.name}{m.highlight ? " ★" : ""}</b><span>{m.role}</span><span>{m.phone}</span></div>;
              })}
            </div>
            <CallBox title="Ready to buy or sell in Chicagoland?" text="Reach out to me directly. I reply to every message within 24 hours, and I can help in West Michigan too." />
          </div>
        </section>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
