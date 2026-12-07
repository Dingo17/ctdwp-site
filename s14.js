/* =========================================================
   Season 14 release: home page countdown + Draw Hub
   The draw itself lives in data/season14.js and only loads once the
   release time has passed (window.S14_LIVE).
   ========================================================= */
const S14_AT = Date.parse(window.S14_RELEASE || "2026-12-10T17:00:00+11:00");
const s14Live = () => !!window.S14_LIVE;

/* ---------- countdown banner (home page) ---------- */
function s14Banner(){
  const mark = `<svg class="s14b-mark" viewBox="0 0 3000 3000">${LOGO_PATHS}</svg>`;
  if(s14Live()){
    const s = seasonById(14);
    if(!s || s.rounds.some(r=>r.matches.some(played))) return "";   // gone once the season starts
    return `<section class="s14b live"><div class="s14b-in">${mark}
      <div class="s14b-t"><small>Season 14</small><b>The full draw is out now</b></div>
      <div class="s14b-act"><a class="s14b-btn" href="#draw-14-1">View Season 14 Fixtures ›</a><a class="s14b-link" href="#drawhub-14">Draw Hub ›</a></div></div></section>`;
  }
  const u = (id,l) => `<div class="s14b-u"><b id="s14cd-${id}">--</b><span>${l}</span></div>`;
  return `<section class="s14b"><div class="s14b-in">${mark}
    <div class="s14b-t"><small>Season 14 Draw Release</small><b>Thursday 10 December · 5:00pm AEDT</b></div>
    <div class="s14b-cd" id="s14cd">${u("d","Days")}${u("h","Hrs")}${u("m","Mins")}${u("s","Secs")}</div></div></section>`;
}
function s14Tick(){
  if(s14Live()) return;
  const left = S14_AT - Date.now();
  if(left <= 0){   // release time: reload once so the draw loads in
    try{ if(sessionStorage.getItem("s14reload")) return; sessionStorage.setItem("s14reload","1"); }catch(e){}
    location.reload(); return;
  }
  const el=document.getElementById("s14cd"); if(!el) return;
  const t=Math.floor(left/1000), set=(id,v)=>{ const x=document.getElementById("s14cd-"+id); if(x) x.textContent=String(v).padStart(2,"0"); };
  set("d",Math.floor(t/86400)); set("h",Math.floor(t%86400/3600)); set("m",Math.floor(t%3600/60)); set("s",t%60);
}
setInterval(s14Tick, 1000);
document.addEventListener("DOMContentLoaded", ()=>setTimeout(s14Tick,50));
window.addEventListener("hashchange", ()=>setTimeout(s14Tick,50));

/* =========================================================
   DRAW HUB   #drawhub-14 · #drawhub-14-CLUB · #drawhub-14-CLUB-summary
   ========================================================= */
// stadium locations: [lat, lon, state or country, city]
const DH_VEN = {
  "MUFG Stadium, Tokyo":[35.678,139.715,"JPN","Tokyo"], "Old Trafford, Manchester":[53.463,-2.291,"ENG","Manchester"],
  "Allegiant Stadium, Las Vegas":[36.091,-115.184,"USA","Las Vegas"],
  "GIO Stadium, Canberra":[-35.250,149.102,"ACT","Canberra"], "Suncorp Stadium, Brisbane":[-27.465,153.010,"QLD","Brisbane"],
  "Eden Park, Auckland":[-36.875,174.745,"NZ","Auckland"], "Go Media Stadium, Auckland":[-36.918,174.812,"NZ","Auckland"],
  "Helloworld Stadium, Penrith":[-33.750,150.700,"NSW","Penrith"], "Optus Stadium, Perth":[-31.951,115.889,"WA","Perth"],
  "HBF Park, Perth":[-31.945,115.868,"WA","Perth"], "4 Pines Park, Sydney":[-33.766,151.268,"NSW","Brookvale"],
  "AAMI Park, Melbourne":[-37.825,144.984,"VIC","Melbourne"], "Queensland Country Bank Stadium, Townsville":[-19.258,146.811,"QLD","Townsville"],
  "Ocean Protect Stadium, Sydney":[-34.044,151.135,"NSW","Cronulla"], "Cbus Super Stadium, Gold Coast":[-28.064,153.389,"QLD","Gold Coast"],
  "Allianz Stadium, Sydney":[-33.889,151.225,"NSW","Moore Park"], "McDonald Jones Stadium, Newcastle":[-32.919,151.727,"NSW","Newcastle"],
  "WIN Stadium, Wollongong":[-34.429,150.900,"NSW","Wollongong"], "Accor Stadium, Sydney":[-33.847,151.063,"NSW","Olympic Park"],
  "CommBank Stadium, Sydney":[-33.808,150.999,"NSW","Parramatta"], "Leichhardt Oval, Sydney":[-33.869,151.163,"NSW","Leichhardt"],
  "TIO Stadium, Darwin":[-12.398,130.877,"NT","Darwin"], "Campbelltown Sports Stadium, Sydney":[-34.066,150.818,"NSW","Campbelltown"],
  "Adelaide Oval, Adelaide":[-34.916,138.596,"SA","Adelaide"], "St George Venues Jubilee Stadium, Kogarah":[-33.967,151.136,"NSW","Kogarah"],
  "Carrington Park, Bathurst":[-33.418,149.578,"NSW","Bathurst"]
};
const DH_COUNTRY = s => ({JPN:"JPN",ENG:"ENG",USA:"USA",NZ:"NZ"}[s] || "AUS");
const DH_DOFF = {Thursday:0, Friday:1, Saturday:2, Sunday:3, Monday:4};
// calendar quirks: the first four games of Round 1 are played a week before the rest of the round,
// and there's a week off between Rounds 10 and 11
const DH_EARLY_R1 = 4, DH_BREAK_AFTER = [10];
const DH_DAYS = ["Thursday","Friday","Saturday","Sunday","Monday"];
const DH_TRAVEL = [["Home","#f3a7a7"],["Local","#bfe8cf"],["Intrastate","#7ddca4"],["Interstate","#f7cf8f"],["International","#9cc7f5"]];
const DH_TURN = [["5 days or less","#c9ced6"],["6 days","#f7cf8f"],["7 days","#7ddca4"],["8+ days","#9cc7f5"]];
const DH_THEME_COL = name => (THEME_COLOURS[(name||"").toLowerCase()] || (/magic/i.test(name||"")?"#f39c12":"#00c853"));
function dhKm(a,b){ const R=6371, r=x=>x*Math.PI/180, dLa=r(b[0]-a[0]), dLo=r(b[1]-a[1]);
  const h=Math.sin(dLa/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
const dhFmt = n => Math.round(n).toLocaleString("en-AU");
function dhMins(t){ const x=(t||"").match(/(\d+)(?::(\d+))?([ap]m)/); return x?((+x[1]%12)+(x[3]==="pm"?12:0))*60+(+x[2]||0):0; }
function dhSlot(t){ const m=dhMins(t); return m<17*60?"Afternoon":m<19*60?"Twilight":"Night"; }

/* ---------- Strength of schedule ----------
   Every club plays every other club once, so simply averaging opponents' ratings
   just rewards the strongest clubs (they're the only ones who never face themselves).
   Instead the draw is judged on what actually differs between clubs:
     Travel            total km travelled                                    25%
     Rest              days of rest given up to opponents (their turnaround
                       minus yours, each game)                                20%
     Short turnarounds 5 days or less = 1, 6 days = 0.5                       15%
     Venues            games at the opponent's home ground minus games at
                       your own (neutral venues count as neither)            15%
     Who's away        strong opponents away, weak ones at home: opponents'
                       Power Index above/below average, + away, - home      15%
     Trips in a row    back-to-back interstate or overseas trips, plus
                       games outside Australia and New Zealand                10%
   Each factor is put on the same scale (z-score) across the 18 clubs, weighted,
   and the total is shown as a 0-100 difficulty score (100 = toughest draw). */
const DH_SOS_FACTORS = [
  {k:"km",    w:.25, label:"Travel",            fmt:c=>dhFmt(c.km)+" km"},
  {k:"rest",  w:.20, label:"Rest given up",     fmt:c=>(c.rest>0?"+":"")+c.rest+" days"},
  {k:"shortW",w:.15, label:"Short turnarounds", fmt:c=>String(c.shortW)},
  {k:"venue", w:.15, label:"Venue balance",     fmt:c=>`${c.atOpp} away · ${c.atOwn} home`},
  {k:"oppVen",w:.15, label:"Strong teams away", fmt:c=>c.oppVen>0.75?"Tougher than average":c.oppVen<-0.75?"Kinder than average":"About average"},
  {k:"b2b",   w:.10, label:"Trips in a row",    fmt:c=>`${c.b2bN} back-to-back${c.ovs?` · ${c.ovs} overseas`:""}`}
];
function dhDifficulty(L, clubs, elo){
  const eAvg=L.reduce((x,c)=>x+(elo[c.c]||1500),0)/L.length;
  L.forEach(C=>{
    const own=team(C.c).grounds||[];
    let rest=0, shortW=0, atOpp=0, atOwn=0, oppVen=0, b2bN=0, prevFar=false;
    C.pl.forEach(g=>{
      const O=clubs[g.opp], og=O&&O.pl.find(x=>x.rn===g.rn);
      g.restDiff = (g.turn!=null && og && og.turn!=null) ? og.turn-g.turn : 0;
      rest+=g.restDiff;
      if(g.turn!=null) shortW += g.turn<=5?1:g.turn===6?.5:0;
      g.venSide = own.includes(g.venue) ? -1 : (team(g.opp).grounds||[]).includes(g.venue) ? 1 : 0;
      if(g.venSide>0) atOpp++; else if(g.venSide<0) atOwn++;
      const dev=((elo[g.opp]||1500)-eAvg)/100;
      oppVen += dev*(g.home?-1:1);
      const far=g.travel==="Interstate"||g.travel==="International";
      if(far&&prevFar) b2bN++; prevFar=far;
      // per-game difficulty, roughly in points: opponent, venue, distance, rest
      g.diff = dev*4 + g.venSide*3 + (g.dist/1000) + g.restDiff*0.5;
    });
    // games outside Australia and New Zealand (Tokyo, Las Vegas, Manchester)
    const ovs=C.pl.filter(g=>g.V&&!["AUS","NZ"].includes(DH_COUNTRY(g.V[2]))).length;
    Object.assign(C,{rest, shortW, atOpp, atOwn, venue:atOpp-atOwn, oppVen, b2bN, ovs, b2b:b2bN+ovs});
    // toughest and kindest five-game stretch
    let tough=null, kind=null; for(let i=0;i+5<=C.pl.length;i++){ const w=C.pl.slice(i,i+5), a=w.reduce((x,g)=>x+g.diff,0)/5;
      if(!tough||a>tough.a) tough={a,from:w[0].rn,to:w[4].rn}; if(!kind||a<kind.a) kind={a,from:w[0].rn,to:w[4].rn}; }
    C.tough=tough; C.kind=kind;
  });
  const z={}; DH_SOS_FACTORS.forEach(f=>{ const v=L.map(c=>c[f.k]), m=v.reduce((a,b)=>a+b,0)/v.length, sd=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/v.length)||1;
    L.forEach(c=>{ (c.z=c.z||{})[f.k]=(c[f.k]-m)/sd; });
    L.slice().sort((a,b)=>b[f.k]-a[f.k]).forEach((c,i)=>{ (c.fRank=c.fRank||{})[f.k]=i+1; }); });
  L.forEach(c=>c.sosRaw=DH_SOS_FACTORS.reduce((x,f)=>x+f.w*c.z[f.k],0));
  const lo=Math.min(...L.map(c=>c.sosRaw)), hi=Math.max(...L.map(c=>c.sosRaw));
  L.forEach(c=>c.sos=Math.round(20+(c.sosRaw-lo)/((hi-lo)||1)*80));   // 20 (kindest) to 100 (toughest)
  L.slice().sort((a,b)=>b.sosRaw-a.sosRaw).forEach((c,i)=>c.sosRank=i+1);
}

let DH_CACHE=null;
function dhBuild(){
  if(DH_CACHE) return DH_CACHE;
  const s=seasonById(14); if(!s) return null;
  const rounds=s.rounds.map((r,ri)=>({r,ri})).filter(x=>!x.r.finals&&!x.r.rep);
  const codes=seasonTeams(s).sort((a,b)=>team(a).nick.localeCompare(team(b).nick));
  // last season's finishing spots and this season's pre-season power index
  const prev=seasonById(13), prevPos={}; if(prev) computeLadder(prev).forEach((r,i)=>prevPos[r.code]=i+1);
  const elo={}, pRank={}; try{ const P=pwrBuild().seasons.find(x=>x.id===14); P.snaps[0].rows.forEach(r=>{ elo[r.c]=r.e; pRank[r.c]=r.rank; }); }catch(e){}
  // all-time head to head (Premiership games)
  const h2h={}; mcFamily("draw").filter(g=>played(g.m)&&g.sid<14).forEach(g=>{ const m=g.m;
    const add=(a,b,w)=>{ const k=a+"|"+b; (h2h[k]=h2h[k]||{w:0,l:0,d:0})[w]++; };
    if(m.hs===m.as){ add(m.home,m.away,"d"); add(m.away,m.home,"d"); }
    else{ const W=m.hs>m.as?m.home:m.away, L=W===m.home?m.away:m.home; add(W,L,"w"); add(L,W,"l"); } });
  const clubs={};
  codes.forEach(c=>{
    const base=DH_VEN[team(c).grounds[0]]||DH_VEN["Accor Stadium, Sydney"], games=[]; let prevOff=null;
    rounds.forEach(({r,ri},k)=>{
      const rn=k+1, m=r.matches.find(m=>m.home===c||m.away===c);
      if(!m){ games.push({bye:true, rn, ri, r}); return; }
      const home=m.home===c, opp=home?m.away:m.home, venue=venueOf(m), V=DH_VEN[venue];
      if(!V) console.warn("Draw Hub: no location for "+venue);
      const dist=V?dhKm(base,V):0, vState=V?V[2]:"NSW";
      const travel = DH_COUNTRY(vState)!==DH_COUNTRY(base[2]) ? "International" : vState!==base[2] ? "Interstate" : dist>100 ? "Intrastate" : home ? "Home" : "Local";
      const early=rn===1&&r.matches.indexOf(m)<DH_EARLY_R1;
      const off=(rn-1)*7+DH_BREAK_AFTER.filter(b=>rn>b).length*7-(early?7:0)+(DH_DOFF[m.day]??2), turn=prevOff==null?null:off-prevOff; prevOff=off;
      const hh=h2h[c+"|"+opp]||{w:0,l:0,d:0};
      games.push({rn, ri, r, m, home, opp, venue, V, dist, km:dist<1?0:2*dist, travel, turn, day:m.day, time:m.time, fta:!!m.fta,
        slot:dhSlot(m.time), h2h:hh, oppPrev:prevPos[opp]||null, oppElo:elo[opp]||1500, theme:r.theme||null});
    });
    const pl=games.filter(g=>!g.bye);
    const turnB=[0,0,0,0]; pl.forEach(g=>{ if(g.turn==null) return; turnB[g.turn<=5?0:g.turn===6?1:g.turn===7?2:3]++; });
    const trav=Object.fromEntries(DH_TRAVEL.map(([k])=>[k,0])); pl.forEach(g=>trav[g.travel]++);
    const grid={}; ["H","A"].forEach(x=>grid[x]=Object.fromEntries(DH_DAYS.map(d=>[d,0]))); pl.forEach(g=>grid[g.home?"H":"A"][g.day]++);
    // streaks (byes don't break a run)
    let best={H:[0,0,0],A:[0,0,0]}, run=null; pl.forEach(g=>{ const k=g.home?"H":"A";
      if(run&&run.k===k){ run.n++; run.to=g.rn; } else run={k,n:1,from:g.rn,to:g.rn};
      if(run.n>best[k][0]) best[k]=[run.n,run.from,run.to]; });
    const longest=pl.slice().sort((a,b)=>b.dist-a.dist)[0];
    clubs[c]={c, base, games, pl, turnB, trav, grid, best, longest,
      km:pl.reduce((x,g)=>x+g.km,0), fta:pl.filter(g=>g.fta).length,
      prime:pl.filter(g=>(g.day==="Thursday"||g.day==="Friday"||g.day==="Monday")&&g.slot==="Night").length,
      sos:pl.reduce((x,g)=>x+g.oppElo,0)/pl.length, homeN:pl.filter(g=>g.home).length,
      shortT:pl.filter(g=>g.turn!=null&&g.turn<=5).length, intl:pl.filter(g=>g.travel==="International").length,
      venues:Object.entries(pl.reduce((o,g)=>(o[g.venue]=(o[g.venue]||0)+1,o),{})).sort((a,b)=>b[1]-a[1])};
  });
  const L=Object.values(clubs), rankBy=(k,desc=true)=>{ const o=L.slice().sort((a,b)=>desc?b[k]-a[k]:a[k]-b[k]); o.forEach((x,i)=>x[k+"Rank"]=i+1); };
  dhDifficulty(L, clubs, elo);
  rankBy("km"); rankBy("fta"); rankBy("prime");
  const avgOf=f=>L.reduce((x,c)=>x+f(c),0)/L.length;
  const lg={km:avgOf(c=>c.km), fta:avgOf(c=>c.fta), prime:avgOf(c=>c.prime),
    turnB:[0,1,2,3].map(i=>avgOf(c=>c.turnB[i])), trav:Object.fromEntries(DH_TRAVEL.map(([k])=>[k,avgOf(c=>c.trav[k])])),
    grid:Object.fromEntries(["H","A"].map(x=>[x,Object.fromEntries(DH_DAYS.map(d=>[d,avgOf(c=>c.grid[x][d])]))]))};
  const all=rounds.flatMap(({r})=>r.matches.map(m=>({m,r})));
  return DH_CACHE={s, codes, clubs, lg, rounds, all, prevPos, pRank};
}

/* ---------- small drawing helpers ---------- */
function dhRing(p){ const r=15, c=2*Math.PI*r, d=Math.max(0,Math.min(1,p))*c;
  return `<svg class="dh-ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="${r}" fill="none" stroke="#e6e6e6" stroke-width="4"/><circle cx="20" cy="20" r="${r}" fill="none" stroke="#111" stroke-width="4" stroke-dasharray="${d} ${c}" transform="rotate(-90 20 20)"/><text x="20" y="23.5" text-anchor="middle">${Math.round(p*100)}%</text></svg>`; }
function dhStack(parts, total){   // parts: [[label,colour,value]]
  const t=total||parts.reduce((x,p)=>x+p[2],0)||1;
  return `<div class="dh-stack">${parts.map(([l,col,v])=>v>0.05?`<i style="flex:${v/t};background:${col}" title="${esc(l)}: ${Math.round(v*10)/10}">${Math.round(v)||""}</i>`:"").join("")}</div>`; }
const dhLegend = list => `<div class="dh-legend">${list.map(([l,c])=>`<span><i style="background:${c}"></i>${esc(l)}</span>`).join("")}</div>`;
const dhCard = (title, sub, body, cls="") => `<section class="dh-card ${cls}"><h3>${esc(title)}<i>/</i></h3>${sub?`<p class="dh-sub">${esc(sub)}</p>`:""}${body}</section>`;
const dhTv = g => (g.fta?["Channel 9","9Now","Kayo","Foxtel"]:["Foxtel","Kayo"]).map(c=>`<img src="${TV_LOGOS[c]}" alt="${esc(c)}" title="${esc(c)}">`).join("");
function dhEvent(g){
  const out=[];
  if(g.theme) out.push(`<span class="dh-pill" style="--pc:${DH_THEME_COL(g.theme)}">${esc(g.theme.replace(/ Round$/,""))}</span>`);
  if(g.travel==="International"&&g.V&&DH_COUNTRY(g.V[2])!=="NZ") out.push(`<span class="dh-pill dark">✈ ${esc(g.V[3])}</span>`);
  if(g.day==="Monday") out.push(`<span class="dh-pill dark">Monday Night</span>`);
  return out.join("");
}
const DH_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h3M7 17h3M14 13h3"/></svg>`;

/* ---------- travel map (Australia + New Zealand) ---------- */
const DH_AUS=[[113.4,-22],[114.1,-21.8],[116.7,-20.6],[118.8,-20.3],[121,-19.5],[122.2,-17.5],[123.6,-16.4],[125,-14.6],[126.9,-13.8],[128.4,-14.9],[129.6,-14.9],[130.3,-12.6],[131.9,-11.3],[133,-11.6],[135.9,-12.2],[136.8,-12.2],[136.5,-13.3],[135.5,-14.8],[137.6,-16.2],[139.3,-17.4],[140.8,-17.4],[141.6,-15],[141.5,-12.6],[142.5,-10.7],[143.5,-12.8],[144.5,-14.3],[145.3,-15],[145.5,-17],[146.3,-19],[148.8,-20.4],[150.5,-22.3],[151.3,-23.8],[153.1,-25.5],[153.6,-28.2],[153.1,-30.5],[152.5,-32.5],[151.3,-33.9],[150.5,-35.2],[150,-37.5],[147.7,-37.9],[146.3,-39.1],[144.9,-37.9],[143.5,-38.8],[141.6,-38.4],[140,-37.5],[139.7,-36.6],[138.1,-35.6],[138.5,-34.7],[137.8,-35.7],[137,-34.5],[137.8,-32.6],[136,-34.8],[135.2,-34.6],[134.1,-32.8],[131.1,-31.5],[128.9,-31.7],[126,-32.3],[124,-33],[121.9,-33.8],[119.9,-34],[118,-35],[115.9,-34.3],[115,-33.5],[115.7,-32.4],[115,-30],[114.6,-28.5],[113.6,-26.5],[113.4,-24.5]];
const DH_TAS=[[144.6,-40.7],[146.6,-41.1],[148.3,-40.9],[148.3,-42.2],[147,-43.6],[145.9,-43.5],[145.2,-42.2]];
const DH_NZN=[[172.7,-34.4],[174.3,-35.4],[175.9,-37.3],[178,-37.6],[178.5,-38.7],[177,-39.6],[176,-41.3],[174.6,-41.3],[175,-40],[173.8,-39.2],[174.6,-38],[174.6,-36.9],[173.1,-35.2]];
const DH_NZS=[[172.6,-40.5],[174.3,-41.7],[173,-43.8],[171.2,-44.5],[170.5,-45.9],[169,-46.6],[166.5,-46],[167,-45],[168.4,-44],[170.5,-42.8],[172,-41.5]];
const dhXY = (lon,lat) => [((lon-111)*10).toFixed(1), ((-lat-9)*10).toFixed(1)];
function dhMap(C){
  const poly=pts=>`<polygon points="${pts.map(([lo,la])=>dhXY(lo,la).join(",")).join(" ")}"/>`;
  const [bx,by]=dhXY(C.base[1],C.base[0]), col=CLUB_BG[C.c]||"#111", seen={};
  let lines="", dots="";
  let local=0;
  C.pl.forEach(g=>{ if(!g.V||g.V[0]>0) return;   // overseas games are listed under the map
    if(g.dist<75){ if(g.dist>1) local++; return; }   // games around home are counted on the home marker
    const [x,y]=dhXY(g.V[1],g.V[0]), k=g.venue; if(seen[k]){ seen[k].n++; return; } seen[k]={n:1,x,y,g};
    if(g.dist>60){ const mx=(+bx+ +x)/2, my=(+by+ +y)/2-Math.min(60,g.dist/40); lines+=`<path d="M${bx},${by} Q${mx.toFixed(1)},${my.toFixed(1)} ${x},${y}"/>`; } });
  Object.values(seen).forEach(({n,x,y,g})=>{ dots+=`<g class="dh-dot"><circle cx="${x}" cy="${y}" r="${4+Math.min(5,n)}"/><text x="${(+x+11).toFixed(1)}" y="${(+y+4).toFixed(1)}">${esc(g.V[3])}${n>1?` ×${n}`:""}</text></g>`; });
  const far=C.pl.filter(g=>g.V&&g.V[0]>0);
  const chips=far.length?`<div class="dh-far">${far.map(g=>`<span>✈ ${esc(g.V[3])} <b>${dhFmt(g.dist)} km</b> · Round ${g.rn}</span>`).join("")}</div>`:"";
  return `<div class="dh-map"><svg viewBox="0 0 730 400" style="--tc:${col}"><g class="land">${poly(DH_AUS)}${poly(DH_TAS)}${poly(DH_NZN)}${poly(DH_NZS)}</g>
    <g class="trips">${lines}</g>${dots}<g class="dh-base"><circle cx="${bx}" cy="${by}" r="9"/><text x="${(+bx-14).toFixed(1)}" y="${(+by+4).toFixed(1)}" class="hl">${esc(team(C.c).nick)}${local?` + ${local} local`:""}</text></g></svg>${chips}</div>`;
}

/* ---------- pages ---------- */
function dhTabs(sid, cur, code){
  return `<div class="dh-tabs"><a class="${cur==="home"?"on":""}" href="#drawhub-${sid}">Home</a><a class="${cur==="club"?"on":""}" href="#drawhub-${sid}-${code||"BRI"}">Club Analyser</a><a href="#draw-${sid}-1">Draw</a></div>`;
}
function viewDrawHub(sid, code, tab){
  const head = `<div class="dh-head"><div class="inner"><span class="dh-logo">${DH_ICON}</span><h1>Draw <b>Hub</b></h1><span class="dh-season">Season 14</span></div></div>`;
  if(!s14Live()) return `${head}<div class="pbody"><div class="empty">The Draw Hub opens when the Season 14 draw is released on Thursday 10 December at 5pm AEDT.</div></div>`;
  const D=dhBuild(); if(!D) return `${head}<div class="pbody"><div class="empty">Draw not found.</div></div>`;
  code = code && D.clubs[code.toUpperCase()] ? code.toUpperCase() : null;
  return `<div class="dh">${head}<div class="pbody dh-body">${dhTabs(14, code?"club":"home", code)}${code?dhClub(D, code, tab==="summary"?"summary":"fixtures"):dhHome(D)}</div></div>`;
}

function dhHome(D){
  const n=D.all.length, fta=D.all.filter(x=>x.m.fta).length, intl=D.all.filter(x=>{ const V=DH_VEN[venueOf(x.m)]; return V&&["JPN","USA","ENG"].includes(DH_COUNTRY(V[2])); }).length;
  const mon=D.all.filter(x=>x.m.day==="Monday").length, venues=new Set(D.all.map(x=>venueOf(x.m))).size;
  const stats=[[n,"Games"],[D.rounds.length,"Rounds"],[D.codes.length,"Clubs"],[fta,"Free-to-air games"],[venues,"Venues"],[intl,"Overseas games"],[mon,"Monday nights"]];
  const grid=`<h2 class="dh-h">Select a club<i>/</i></h2><div class="dh-clubs">${D.codes.map(c=>`<a class="dh-club" href="#drawhub-14-${c}" style="--cb:${CLUB_BG[c]||team(c).c1}"><b>${esc(team(c).nick)}</b>${logoOnDark(c)}<span>View</span></a>`).join("")}</div>`;
  const L=Object.values(D.clubs);
  const bars=(title,sub,key,fmt,unit,desc=true)=>{ const o=L.slice().sort((a,b)=>desc?b[key]-a[key]:a[key]-b[key]), mx=Math.max(...L.map(c=>c[key]))||1;
    return dhCard(title,sub,`<ol class="dh-bars">${o.map((c,i)=>`<li><a href="#drawhub-14-${c.c}"><span class="r">${i+1}</span>${logo(c.c,"sm")}<span class="n">${esc(team(c.c).nick)}</span><span class="bar"><i style="width:${(c[key]/mx*100).toFixed(1)}%;background:${CLUB_BG[c.c]||"#111"}"></i></span><b>${fmt(c[key])}${unit}</b></a></li>`).join("")}</ol>`); };
  const sosCard=dhCard("Toughest draws","Difficulty score out of 100: travel, rest, turnarounds, venues and when the strong teams are away",
    `<ol class="dh-bars">${L.slice().sort((a,b)=>a.sosRank-b.sosRank).map((c,i)=>`<li><a href="#drawhub-14-${c.c}"><span class="r">${i+1}</span>${logo(c.c,"sm")}<span class="n">${esc(team(c.c).nick)}</span><span class="bar"><i style="width:${c.sos}%;background:${CLUB_BG[c.c]||"#111"}"></i></span><b>${c.sos}</b></a></li>`).join("")}</ol>`);
  // marquee games
  const mq=D.all.filter(x=>{ const V=DH_VEN[venueOf(x.m)]; return (V&&DH_COUNTRY(V[2])!=="AUS"&&!(x.m.home==="WAR"&&DH_COUNTRY(V[2])==="NZ"))||x.m.day==="Monday"||(V&&["NT","SA"].includes(V[2])); });
  const mqCard=dhCard("Marquee fixtures","Overseas games, Monday nights and footy on the road",
    `<div class="dh-mq">${mq.map(({m,r})=>{ const V=DH_VEN[venueOf(m)]; return `<a class="dh-mqi" href="#draw-14-${D.s.rounds.indexOf(r)+1}"><span class="dh-mq-r">${esc(r.name)}${r.theme?` · ${esc(r.theme)}`:""}</span><span class="dh-mq-t">${logo(m.home,"sm")}${esc(team(m.home).nick)} <i>v</i> ${esc(team(m.away).nick)}${logo(m.away,"sm")}</span><span class="dh-mq-v">${esc(V?V[3]:venueOf(m))} · ${esc(m.day||"")} ${esc(m.time||"")}</span></a>`; }).join("")}</div>`);
  const themed=D.rounds.filter(x=>x.r.theme).map(({r},i)=>`<a class="dh-theme" style="--pc:${DH_THEME_COL(r.theme)}" href="#draw-14-${D.s.rounds.indexOf(r)+1}"><b>${esc(r.name)}</b><span>${esc(r.theme)}</span></a>`).join("");
  return `<div class="dh-intro"><div><h2>Season 14 at a glance</h2><p>Every club's draw broken down: travel, turnarounds, prime-time slots, free-to-air games and how tough each run of games looks.</p></div>
    <div class="dh-kpis">${stats.map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join("")}</div></div>
    ${grid}
    <div class="dh-themes">${themed}</div>
    <div class="dh-cols3">${bars("Distance travelled","Return trips from each club's home ground","km",dhFmt," km")}${bars("Free-to-air games","Games on Channel 9","fta",v=>v,"")}${sosCard}</div>
    <div class="dh-cols2">${bars("Prime time","Thursday, Friday and Monday night games","prime",v=>v,"")}${mqCard}</div>`;
}

function dhClub(D, c, tab){
  const C=D.clubs[c], t=team(c), col=CLUB_BG[c]||t.c1;
  const picker=`<div class="dh-pick">${D.codes.map(x=>`<a class="${x===c?"on":""}" style="--cb:${CLUB_BG[x]||team(x).c1}" href="#drawhub-14-${x}${tab==="summary"?"-summary":""}">${logo(x)}<span>${esc(team(x).nick)}</span></a>`).join("")}</div>`;
  const tabs=`<div class="dh-toggle"><a class="${tab==="fixtures"?"on":""}" href="#drawhub-14-${c}">Fixtures</a><a class="${tab==="summary"?"on":""}" href="#drawhub-14-${c}-summary">Summaries</a></div>`;
  const banner=`<div class="dh-cban" style="--cb:${col}">${logoOnDark(c)}<div><small>Season 14 draw</small><h2>${esc(t.name)}</h2><span>${C.homeN} home · ${C.pl.length-C.homeN} away · ${dhFmt(C.km)} km travelled · ${C.fta} free-to-air</span></div>
    <div class="dh-cban-r"><div><b>#${C.sosRank}</b><span>Toughest draw</span></div><div><b>#${C.kmRank}</b><span>Most travel</span></div><div><b>${C.fta}</b><span>FTA games</span></div></div></div>`;
  return picker + `<div class="dh-bar">${tabs}</div>` + banner + (tab==="summary"?dhSummary(D,C):dhFixtures(D,C));
}

function dhFixtures(D, C){
  const rows=C.games.map(g=>{
    if(g.bye) return `<tr class="bye"><td class="rd">${g.rn}</td><td class="op"></td><td colspan="12" class="bye-t">Bye${g.r.theme?` · ${esc(g.r.theme)}`:""}</td></tr>`;
    const h=g.h2h, n=h.w+h.l+h.d, tc=g.turn==null?"":g.turn<=5?"short":g.turn>=8?"long":"";
    return `<tr><td class="rd"><a href="#draw-14-${g.ri+1}">${g.rn}</a></td>
      <td class="op"><a href="#match-${g.m.mid}" title="${esc(team(g.opp).nick)}">${logo(g.opp)}</a></td>
      <td>${g.home?"Home":"Away"}</td>
      <td><span class="dh-tt" style="--tc:${(DH_TRAVEL.find(x=>x[0]===g.travel)||[0,"#ddd"])[1]}">${g.travel}</span></td>
      <td class="ev">${dhEvent(g)}</td>
      <td class="tn ${tc}">${g.turn==null?"–":g.turn}</td>
      <td>${g.oppPrev?ordinal(g.oppPrev):'<span class="muted">New</span>'}</td>
      <td>${h.w}</td><td>${h.l}</td><td>${n?dhRing(h.w/n):'<span class="muted">–</span>'}</td>
      <td class="vn" title="${esc(g.venue)}">${esc(g.venue.split(",")[0])}</td>
      <td class="dt">${esc((g.day||"").slice(0,3))}, ${esc(g.time||"TBC")}</td>
      <td class="tv">${dhTv(g)}</td>
      <td class="km">${g.km?dhFmt(g.km)+" km":"–"}</td></tr>`; }).join("");
  return `<section class="dh-card dh-fx"><div class="dh-tw"><table class="dh-table"><thead><tr><th class="rd">Round</th><th class="op">Opponent</th><th>Game Type</th><th>Travel Type</th><th>Event</th><th>Turnaround</th><th>S13 Pos</th><th>Wins</th><th>Losses</th><th>Win %</th><th>Venue</th><th>Day &amp; Time</th><th>Watch On</th><th>Return Trip</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="dh-note">Wins, losses and win % are ${esc(team(C.c).nick)}' all-time Premiership record against that opponent. Turnaround is days since their previous game, counting each round as one week (the first four Round 1 games are a week earlier, and there's a week off after Round 10).</p></section>`;
}

function dhSummary(D, C){
  const lg=D.lg, nick=team(C.c).nick;
  const turn=dhCard("Turnaround summary","Number of days between games",
    `${dhLegend(DH_TURN)}<div class="dh-sl">${esc(nick)}</div>${dhStack(DH_TURN.map(([l,c],i)=>[l,c,C.turnB[i]]),16)}<div class="dh-sl">Competition average</div>${dhStack(DH_TURN.map(([l,c],i)=>[l,c,lg.turnB[i]]),16)}
     <p class="dh-fact">${C.shortT?`<b>${C.shortT}</b> short turnaround${C.shortT>1?"s":""} of five days or less.`:"No short turnarounds of five days or less."}</p>`);
  const trav=dhCard("Travel summary","Where each game is played, from the club's home ground",
    `${dhLegend(DH_TRAVEL)}<div class="dh-sl">${esc(nick)}</div>${dhStack(DH_TRAVEL.map(([k,c])=>[k,c,C.trav[k]]),17)}<div class="dh-sl">Competition average</div>${dhStack(DH_TRAVEL.map(([k,c])=>[k,c,lg.trav[k]]),17)}`);
  const dist=dhCard("Distance travelled","",`<div class="dh-big"><div><span>${esc(nick)}</span><b>${dhFmt(C.km)} km</b><small>#${C.kmRank} of ${D.codes.length}</small></div><div><span>Competition average</span><b>${dhFmt(lg.km)} km</b></div>
    ${C.longest&&C.longest.dist>1?`<div><span>Longest trip</span><b>${dhFmt(C.longest.dist)} km</b><small>${esc(C.longest.V?C.longest.V[3]:C.longest.venue)} · Round ${C.longest.rn}</small></div>`:""}</div>`, "dh-dist");
  // season at a glance
  const glance=dhCard("Season at a glance","All 17 opponents, one game each",
    `<div class="dh-glance">${C.games.map(g=>g.bye?`<div class="dh-gt bye"><span class="r">R${g.rn}</span><b>BYE</b></div>`:
      `<a class="dh-gt ${g.home?"h":"a"}" href="#match-${g.m.mid}" style="${g.theme?`--pc:${DH_THEME_COL(g.theme)}`:""}" title="Round ${g.rn}: ${esc(g.home?"v":"@")} ${esc(team(g.opp).nick)} · ${esc(g.venue)}"><span class="r">R${g.rn}</span>${logo(g.opp,"sm")}<span class="ha">${g.home?"HOME":"AWAY"}</span>${g.travel==="International"?'<i class="fly">✈</i>':""}</a>`).join("")}</div>
     ${dhLegend([["Home game","#111"],["Away game","#9aa0a6"],["Themed round","#f39c12"]])}`, "dh-wide");
  // game times
  const mx=Math.max(1,...["H","A"].flatMap(x=>DH_DAYS.map(d=>C.grid[x][d])));
  const gt=dhCard("Game time summary","Games on each day",
    `<table class="dh-gtab"><thead><tr><th></th>${DH_DAYS.map(d=>`<th>${d}</th>`).join("")}</tr></thead><tbody>${[["H","Home"],["A","Away"]].map(([k,l])=>`<tr><th>${l}</th>${DH_DAYS.map(d=>{ const v=C.grid[k][d]; return `<td>${v?`<span class="dh-bub" style="--s:${(26+v/mx*30).toFixed(0)}px">${v}</span>`:'<span class="muted">–</span>'}</td>`; }).join("")}</tr>`).join("")}</tbody></table>
     <div class="dh-mini"><div><b>${C.prime}</b><span>Prime-time nights · #${C.primeRank}</span></div><div><b>${C.fta}</b><span>Free-to-air · avg ${lg.fta.toFixed(1)}</span></div><div><b>${C.pl.filter(g=>g.slot==="Afternoon").length}</b><span>Afternoon games</span></div></div>`);
  // strength of schedule + streaks
  const rngTxt=x=>x?`Rounds ${x.from}–${x.to}`:"–";
  const sos=dhCard("Strength of schedule","Travel, rest, turnarounds, venues and when the strong teams are away",
    `<div class="dh-sos"><div class="dh-sos-n"><b>#${C.sosRank}</b><span>toughest draw of ${D.codes.length} · difficulty ${C.sos}/100</span></div>
     <ul>${DH_SOS_FACTORS.map(f=>`<li><span>${f.label} <em class="dh-fr${C.fRank[f.k]<=4?" hi":C.fRank[f.k]>=D.codes.length-3?" lo":""}">#${C.fRank[f.k]}</em></span><b>${f.fmt(C)}</b></li>`).join("")}
     <li><span>Toughest stretch</span><b>${rngTxt(C.tough)}</b></li><li><span>Kindest stretch</span><b>${rngTxt(C.kind)}</b></li>
     <li><span>Longest home stand</span><b>${C.best.H[0]} games${C.best.H[0]>1?` (Rd ${C.best.H[1]}–${C.best.H[2]})`:""}</b></li>
     <li><span>Longest road trip</span><b>${C.best.A[0]} games${C.best.A[0]>1?` (Rd ${C.best.A[1]}–${C.best.A[2]})`:""}</b></li></ul></div>`);
  const ven=`<h4 class="dh-h4">Venues</h4><ul class="dh-ven">${C.venues.map(([v,n])=>`<li><span>${esc(v)}</span><b>${n}</b></li>`).join("")}</ul>`;
  const map=dhCard("Travel map","Every trip from "+team(C.c).grounds[0].split(",")[0]+" and back",dhMap(C)+ven,"dh-wide");
  return `<div class="dh-grid">${turn}${trav}${dist}${glance}${gt}${sos}${map}</div>`;
}
