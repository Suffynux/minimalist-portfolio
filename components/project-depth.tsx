import {ScrollReveal} from "@/components/editorial-motion";
import type {ProjectDepth} from "@/lib/project-depth";

/** Scale strip shown under the case-study hero. */
export function DepthStats({depth}:{depth:ProjectDepth}){
 return <section className="ed-case-section depth-stats" id="scale" aria-labelledby="depth-stats-title">
  <ScrollReveal>
   <p className="editorial-eyebrow">SCALE / BY THE NUMBERS</p>
   <h2 id="depth-stats-title" className="depth-sr">Scale of the build</h2>
   <dl className="depth-stat-grid">{depth.stats.map(s=><div key={s.label}><dt>{s.label}</dt><dd>{s.num}</dd></div>)}</dl>
   <div className="depth-stat-foot"><p><span>MY ROLE</span>{depth.role}</p><p>{depth.statsNote}</p></div>
  </ScrollReveal>
 </section>;
}

/** Integrations → modules → teams, as one readable map. */
export function DepthMap({depth}:{depth:ProjectDepth}){
 const {map}=depth;
 return <section className="ed-case-section depth-map" id="scope" aria-labelledby="depth-map-title">
  <ScrollReveal>
   <p className="editorial-eyebrow">SCOPE / WHAT IT RUNS</p>
   <div className="ed-case-columns"><h2 id="depth-map-title">{map.title}</h2><p>{map.lede}</p></div>
  </ScrollReveal>
  <div className="depth-diagram">
   <ScrollReveal className="depth-lane"><span className="depth-lane-label">CONNECTED SERVICES</span><ul>{map.integrations.map(i=><li key={i}>{i}</li>)}</ul></ScrollReveal>
   <div className="depth-flow" aria-hidden="true"><i/></div>
   <ScrollReveal className="depth-core"><span className="depth-lane-label">ONE DATABASE · ONE SET OF RULES</span><div className="depth-groups">{map.groups.map(g=><article key={g.title}><span>{g.no}</span><h3>{g.title}</h3><ul>{g.items.map(i=><li key={i}>{i}</li>)}</ul></article>)}</div></ScrollReveal>
   <div className="depth-flow" aria-hidden="true"><i/></div>
   <ScrollReveal className="depth-lane"><span className="depth-lane-label">THE TEAMS WHO USE IT</span><ul>{map.teams.map(t=><li key={t}>{t}</li>)}</ul></ScrollReveal>
  </div>
 </section>;
}

/** Engineering rules, inside "Under the hood". */
export function DepthEngineering({depth}:{depth:ProjectDepth}){
 const {engineering}=depth;
 return <div className="depth-engineering">
  <ScrollReveal><h3 className="depth-engineering-title">{engineering.title}</h3><p className="ed-case-body">{engineering.lede}</p></ScrollReveal>
  <div className="depth-points">{engineering.items.map((p,i)=><ScrollReveal key={p.title}><span>{String(i+1).padStart(2,"0")}</span><h4>{p.title}</h4><p>{p.desc}</p></ScrollReveal>)}</div>
 </div>;
}
