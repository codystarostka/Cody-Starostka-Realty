import { useEffect } from "react";
import { Link } from "react-router-dom";

const navy = "#1e3a5f", gold = "#e07b00", cream = "#faf7f2", white = "#ffffff", lightGray = "#f3f0eb", muted = "#6b6050", textC = "#1a1510", border = "#e2d9ce";

function FadeIn({ children, delay }) {
  // CSS-only fade so the text is in the page HTML and visible to Google before any script runs
  var d = delay || 0;
  return (
    <div className="fadein" style={{ animationDelay: d + "s" }}>
      {children}
    </div>
  );
}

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
  useEffect(function() { window.scrollTo(0, 0); }, []);

  return (
    <div style={{fontFamily:"Georgia, serif",background:cream,color:textC,minHeight:"100vh"}}>
      <style dangerouslySetInnerHTML={{__html:[
        "@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap');",
        "* { box-sizing:border-box; margin:0; padding:0; }",
        "a { text-decoration:none; }",
        "@keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:none; } } .fadein { animation:fadeUp 0.5s ease both; }",
        ".gbtn { background:#e07b00; color:#fff; border:none; padding:14px 28px; font-size:14px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; cursor:pointer; border-radius:6px; transition:background 0.2s; }",
        ".gbtn:hover { background:#c96a00; }",
        "@media(max-width:768px){ .axon-grid { grid-template-columns:1fr !important; } .stats-grid { grid-template-columns:repeat(2,1fr) !important; } .team-grid { grid-template-columns:repeat(2,1fr) !important; } .axon-header { padding:80px 20px 40px !important; } .axon-body { padding:40px 20px !important; } }"
      ].join(" ")}} />

      {/* HEADER */}
      <div className="axon-header" style={{background:navy,padding:"100px 40px 60px",textAlign:"center"}}>
        <a href="/" style={{fontSize:14,color:"rgba(255,255,255,0.6)",display:"inline-block",marginBottom:16}}>&#8592; Back to CodyStarostka.com</a>
        <div style={{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:"#f8c060",marginBottom:12}}>Chicagoland Real Estate</div>
        <h1 style={{fontFamily:"serif",fontSize:"clamp(32px,4.5vw,52px)",color:white,marginBottom:14}}>The Axon Group</h1>
        <p style={{fontWeight:300,fontSize:16,color:"rgba(255,255,255,0.72)",maxWidth:600,margin:"0 auto",lineHeight:1.8}}>Illinois highest-volume eXp Realty team. Specializing in residential, commercial, and investment real estate across the Chicagoland area. Top 1% performer in our market.</p>
        <div style={{marginTop:24}}>
          <a href="https://www.theaxongroup.com" target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
            <button className="gbtn" style={{fontSize:13}}>Visit TheAxonGroup.com</button>
          </a>
        </div>
      </div>

      {/* STATS */}
      <div style={{background:white,borderBottom:"1px solid "+border,boxShadow:"0 2px 8px rgba(0,0,0,0.04)"}}>
        <div className="stats-grid" style={{maxWidth:900,margin:"0 auto",padding:"28px 40px",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
          {TEAM_STATS.map(function(s,i){
            return (
              <FadeIn key={i} delay={i*0.08}>
                <div style={{textAlign:"center",padding:"0 12px",borderRight:i<3?"1px solid "+border:"none"}}>
                  <div style={{fontFamily:"serif",fontSize:26,color:navy,fontWeight:700,marginBottom:2}}>{s.value}</div>
                  <div style={{fontSize:11,color:muted,letterSpacing:"0.1em",textTransform:"uppercase"}}>{s.label}</div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>

      {/* ABOUT */}
      <div className="axon-body" style={{maxWidth:900,margin:"0 auto",padding:"70px 40px"}}>
        <FadeIn>
          <div style={{textAlign:"center",marginBottom:50}}>
            <div style={{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:gold,marginBottom:8}}>Who We Are</div>
            <h2 style={{fontFamily:"serif",fontSize:"clamp(24px,3.5vw,38px)",color:navy,marginBottom:14}}>Buy · Sell · Invest</h2>
            <p style={{fontWeight:300,color:muted,fontSize:15,lineHeight:1.85,maxWidth:700,margin:"0 auto"}}>The Axon Group specializes in residential, commercial, and investment real estate sales across the Chicagoland area. Partnered with eXp Realty — the fastest growing real estate brand in North America — The Axon Group has established itself as a top 1% performer in the market, the #1 team in Illinois for eXp, and the #1 multifamily sales group in Illinois.</p>
          </div>
        </FadeIn>

        {/* LEADERSHIP */}
        <FadeIn delay={0.1}>
          <div style={{background:white,border:"1px solid "+border,borderRadius:12,overflow:"hidden",marginBottom:40}}>
            <img src="/images/axon-group-leaders.jpg" alt="Michael Scanlon and Jake Fugman - The Axon Group" style={{width:"100%",height:340,objectFit:"cover",objectPosition:"center top"}} />
            <div style={{padding:"24px 28px",display:"flex",justifyContent:"space-around",textAlign:"center"}}>
              <div>
                <div style={{fontFamily:"serif",fontSize:20,color:navy,fontWeight:700,marginBottom:3}}>Michael Scanlon</div>
                <div style={{fontSize:12,color:muted,marginBottom:4}}>Team Leader</div>
                <div style={{fontSize:12,color:muted}}>(773) 630-9205</div>
              </div>
              <div style={{width:1,background:border}} />
              <div>
                <div style={{fontFamily:"serif",fontSize:20,color:navy,fontWeight:700,marginBottom:3}}>Jake Fugman</div>
                <div style={{fontSize:12,color:muted,marginBottom:4}}>Team Leader</div>
                <div style={{fontSize:12,color:muted}}>(630) 379-7464</div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* MY ROLE */}
        <FadeIn delay={0.15}>
          <div style={{background:navy,borderRadius:12,padding:36,marginBottom:40,color:white}}>
            <div style={{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:"#f8c060",marginBottom:10}}>My Role</div>
            <h3 style={{fontFamily:"serif",fontSize:22,marginBottom:16}}>Cody Starostka · The Axon Group</h3>
            <p style={{fontWeight:300,fontSize:14,lineHeight:1.85,color:"rgba(255,255,255,0.78)",marginBottom:20}}>As a member of The Axon Group, I bring the resources, network, and deal flow of Illinois top eXp team to every client I work with — while also offering something most team members do not: licenses in Michigan and Florida. This means I can help Chicagoland clients who want to buy a vacation home on the Michigan lakeshore or invest in Southwest Florida without needing to find a second agent in a market they do not know.</p>
            <p style={{fontWeight:300,fontSize:14,lineHeight:1.85,color:"rgba(255,255,255,0.78)",marginBottom:24}}>Whether you are buying your first home in the Chicago suburbs, selling an investment property, or exploring opportunities across state lines — you get the backing of a top 1% team with the personal attention of a dedicated agent.</p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <a href="/" style={{textDecoration:"none"}}><button className="gbtn">View My Website</button></a>
              <a href="tel:+16162519092" style={{textDecoration:"none"}}><button style={{background:"transparent",border:"2px solid rgba(255,255,255,0.4)",color:white,padding:"13px 22px",fontSize:13,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",cursor:"pointer",borderRadius:6}}>West Michigan (616) 251-9092</button></a>
              <a href="tel:+17083109619" style={{textDecoration:"none"}}><button style={{background:"transparent",border:"2px solid rgba(255,255,255,0.4)",color:white,padding:"13px 22px",fontSize:13,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",cursor:"pointer",borderRadius:6}}>Chicagoland (708) 310-9619</button></a>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* TEAM ROSTER */}
      <div style={{background:lightGray,borderTop:"1px solid "+border,borderBottom:"1px solid "+border}}>
        <div className="axon-body" style={{maxWidth:1000,margin:"0 auto",padding:"70px 40px"}}>
          <FadeIn>
            <div style={{textAlign:"center",marginBottom:40}}>
              <div style={{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:gold,marginBottom:8}}>The Team</div>
              <h2 style={{fontFamily:"serif",fontSize:"clamp(24px,3.5vw,38px)",color:navy}}>Meet The Axon Group</h2>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{background:white,border:"1px solid "+border,borderRadius:12,padding:"28px 32px"}}>
              <div style={{fontSize:11,letterSpacing:"0.14em",textTransform:"uppercase",color:gold,marginBottom:16,fontWeight:700}}>Agents</div>
              <div className="team-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
                {TEAM_MEMBERS.map(function(m,i){
                  return (
                    <div key={i} style={{padding:"12px 0",borderBottom:"1px solid "+border}}>
                      <div style={{fontSize:13,fontWeight:m.highlight?700:500,color:m.highlight?gold:navy,marginBottom:2}}>{m.name}{m.highlight ? " ★" : ""}</div>
                      <div style={{fontSize:11,color:muted}}>{m.role}</div>
                      <div style={{fontSize:11,color:muted,marginTop:2}}>{m.phone}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* CTA */}
      <div style={{background:navy,padding:"60px 40px",textAlign:"center"}}>
        <div style={{maxWidth:600,margin:"0 auto"}}>
          <h2 style={{fontFamily:"serif",fontSize:"clamp(22px,3vw,34px)",color:white,marginBottom:12}}>Ready to Work With The Axon Group?</h2>
          <p style={{fontWeight:300,fontSize:14,color:"rgba(255,255,255,0.7)",lineHeight:1.8,marginBottom:24}}>Whether you are buying, selling, or investing in Chicagoland — reach out to Cody directly or visit The Axon Group website to learn more about the team.</p>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <a href="tel:+16162519092" style={{textDecoration:"none"}}><button className="gbtn">West Michigan (616) 251-9092</button></a>
            <a href="tel:+17083109619" style={{textDecoration:"none"}}><button className="gbtn">Chicagoland (708) 310-9619</button></a>
            <a href="https://www.theaxongroup.com" target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}><button style={{background:"transparent",border:"2px solid rgba(255,255,255,0.4)",color:white,padding:"13px 22px",fontSize:13,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",cursor:"pointer",borderRadius:6}}>TheAxonGroup.com</button></a>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{background:"#0f2640",padding:"30px 40px",textAlign:"center"}}>
        <div style={{fontFamily:"serif",fontSize:17,color:white,marginBottom:5}}>Cody Starostka</div>
        <div style={{fontSize:12,color:"rgba(255,255,255,0.55)",marginBottom:6}}>The Axon Group · eXp Realty · Licensed in Illinois · Michigan · Florida</div>
        <div style={{fontSize:12,marginBottom:8}}>
          <a href="tel:+16162519092" style={{color:"rgba(255,255,255,0.55)",textDecoration:"none"}}>(616) 251-9092</a>
          <span style={{margin:"0 8px",color:"rgba(255,255,255,0.25)"}}>·</span>
          <a href="tel:+17083109619" style={{color:"rgba(255,255,255,0.55)",textDecoration:"none"}}>(708) 310-9619</a>
          <span style={{margin:"0 8px",color:"rgba(255,255,255,0.25)"}}>·</span>
          <a href="mailto:cody.starostka@exprealty.com" style={{color:"rgba(255,255,255,0.55)",textDecoration:"none"}}>cody.starostka@exprealty.com</a>
          <span style={{margin:"0 8px",color:"rgba(255,255,255,0.25)"}}>·</span>
          <a href="https://www.google.com/maps?cid=15263498559114892402" target="_blank" rel="noopener" style={{color:"rgba(255,255,255,0.55)",textDecoration:"none"}}>Google reviews</a>
        </div>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.35)",lineHeight:1.8}}>
          IL License #475199260 · The Axon Group, eXp Realty · MI License #6501470306 · eXp Realty · FL License #SL3637841 · eXp Realty
        </div>
      </footer>
    </div>
  );
}
