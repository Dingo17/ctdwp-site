/* =========================================================
   LADDER PREDICTOR (Season 14, appears with the draw release)
   Fans pick a winner (or a draw) and a margin for every game,
   watch the ladder build, then predict the finals and share it.
   Picks are kept in this browser only (localStorage).
   ========================================================= */
const PR_SID = 14, PR_KEY = "ctdwp-predictor-" + PR_SID;
let PR = { g:{}, f:{} };          // g["ri-mi"] = {w:"H"|"A"|"D", m:margin}; f[finalKey] = team code
let PR_ROUND = null;              // round index on screen, or "F" for finals
try { const x = JSON.parse(localStorage.getItem(PR_KEY) || "null"); if (x && x.g) PR = { g:x.g||{}, f:x.f||{} }; } catch(e){}
const prSave = () => { try { localStorage.setItem(PR_KEY, JSON.stringify(PR)); } catch(e){} };

const prSeason = () => (typeof SEASONS!=="undefined" && SEASONS.find(s=>s.id===PR_SID)) || null;
const prRegular = s => s.rounds.map((r,ri)=>({r,ri})).filter(x=>!x.r.finals && !x.r.rep);
const prKey = (ri,mi) => ri+"-"+mi;
const prMargin = p => Math.max(1, Math.round(+p.m || 1));   // a blank margin counts as 1

// the season with predicted scores filled in (winner gets the margin, loser 0; a draw is 0-0)
function prPredSeason(s){
  let last=-1;
  const rounds = s.rounds.map((r,ri)=>({...r, matches:r.matches.map((m,mi)=>{
    const p=PR.g[prKey(ri,mi)]; if(!p || r.finals) return {...m, hs:null, as:null};
    last=Math.max(last,ri);
    const g = p.w==="D" ? 0 : prMargin(p);
    return {...m, hs:p.w==="H"?g:0, as:p.w==="A"?g:0};
  })}));
  return { s:{...s, rounds}, last };
}
function prLadder(){
  const s=prSeason(); const {s:ps,last}=prPredSeason(s);
  return computeLadder(ps, last<0 ? 0 : last);
}
const prCounts = s => { const reg=prRegular(s); let tot=0, done=0;
  reg.forEach(({r,ri})=>r.matches.forEach((m,mi)=>{ tot++; if(PR.g[prKey(ri,mi)]) done++; })); return {tot,done}; };
const prRoundDone = (r,ri) => r.matches.every((m,mi)=>PR.g[prKey(ri,mi)]);

/* ---------- finals: the usual top-8 structure ---------- */
const PR_FIN = [
  { wk:"Finals Week 1", games:[
    {k:"qf1", label:"Qualifying Final", h:[1], a:[4]},
    {k:"qf2", label:"Qualifying Final", h:[2], a:[3]},
    {k:"ef1", label:"Elimination Final", h:[5], a:[8]},
    {k:"ef2", label:"Elimination Final", h:[6], a:[7]} ]},
  { wk:"Semi Finals", games:[
    {k:"sf1", label:"Semi Final", h:"L:qf1", a:"W:ef1"},
    {k:"sf2", label:"Semi Final", h:"L:qf2", a:"W:ef2"} ]},
  { wk:"Preliminary Finals", games:[
    {k:"pf1", label:"Preliminary Final", h:"W:qf1", a:"W:sf2"},
    {k:"pf2", label:"Preliminary Final", h:"W:qf2", a:"W:sf1"} ]},
  { wk:"Grand Final", games:[ {k:"gf", label:"Grand Final", h:"W:pf1", a:"W:pf2"} ]}
];
function prFinals(lad){
  const out={}, side=(x)=>{
    if(Array.isArray(x)) return lad[x[0]-1] ? lad[x[0]-1].code : null;
    const [t,k]=x.split(":"), g=out[k]; if(!g || !g.w) return null;
    return t==="W" ? g.w : (g.w===g.h ? g.a : g.h);
  };
  PR_FIN.forEach(w=>w.games.forEach(G=>{
    const h=side(G.h), a=side(G.a); let w0=PR.f[G.k];
    if(w0!==h && w0!==a) w0=null;
    out[G.k]={...G, h, a, w: (h&&a) ? w0 : null};
  }));
  return out;
}

/* ---------- view ---------- */
function viewPredictor(arg){
  const s=prSeason();
  if(!s || !window.S14_LIVE) return `${pageHead("Ladder Predictor")}<div class="pbody"><p class="muted">The Ladder Predictor opens with the Season ${PR_SID} draw.</p></div>`;
  const reg=prRegular(s), c=prCounts(s);
  if(arg==="finals") PR_ROUND="F";
  else if(arg && /^\d+$/.test(arg)) PR_ROUND=Math.min(reg.length-1, Math.max(0,+arg-1));
  if(PR_ROUND==="F" && c.done<c.tot) PR_ROUND=null;
  if(PR_ROUND===null){ const i=reg.findIndex(x=>!prRoundDone(x.r,x.ri)); PR_ROUND = i<0 ? (c.done===c.tot?"F":0) : i; }
  return `${pageHead("Ladder Predictor")}<div class="pbody pr-page">
    <div class="pr-intro"><b>Season ${PR_SID} Ladder Predictor</b> · Pick a winner and a margin for every game (or call it a draw) and watch the ladder build. Predict all ${c.tot} games to unlock the finals. Your picks are saved on this device.</div>
    <div id="pr-rounds">${prRoundsBar()}</div>
    <div class="pr-grid">
      <div class="pr-main" id="pr-main">${prMain()}</div>
      <aside class="pr-side"><div class="pr-lad-card" id="pr-ladder">${prLadderHtml()}</div></aside>
    </div>
    <div id="pr-toast"></div>
  </div>`;
}
function prRoundsBar(){
  const s=prSeason(), reg=prRegular(s), c=prCounts(s), allDone=c.done===c.tot;
  return `<div class="pr-progress"><div class="pr-bar"><i style="width:${(c.done/c.tot*100).toFixed(1)}%"></i></div><span><b>${c.done}</b> / ${c.tot} games predicted</span>
      <span class="pr-actions"><button type="button" onclick="prClearRound()">Clear round</button><button type="button" onclick="prReset()">Reset all</button></span></div>
    <div class="pr-pills">${reg.map(({r,ri},i)=>`<button type="button" class="pr-pill${PR_ROUND===i?" on":""}${prRoundDone(r,ri)?" done":""}" onclick="prGo(${i})">${i+1}</button>`).join("")}
      <button type="button" class="pr-pill fin${PR_ROUND==="F"?" on":""}${allDone?"":" locked"}" ${allDone?`onclick="prGo('F')"`:`title="Predict every game to unlock the finals"`}>Finals${allDone?"":" 🔒"}</button></div>`;
}
function prMain(){ return PR_ROUND==="F" ? prFinalsHtml() : prRoundHtml(); }

function prRoundHtml(){
  const s=prSeason(), {r,ri}=prRegular(s)[PR_ROUND], i=PR_ROUND;
  const name=r.name.replace(/^Round \d+\s*/,""), title=`Round ${i+1}`;
  const games=r.matches.map((m,mi)=>prGameCard(m,ri,mi)).join("");
  const byes=(r.byes||[]).length ? `<div class="pr-byes">Bye: ${r.byes.map(c=>`<span>${logo(c,"sm")}${esc(team(c).nick)}</span>`).join("")}</div>` : "";
  const nav=`<div class="pr-nav">${i>0?`<button type="button" onclick="prGo(${i-1})">‹ Round ${i}</button>`:"<span></span>"}${i<prRegular(s).length-1?`<button type="button" onclick="prGo(${i+1})">Round ${i+2} ›</button>`:(prCounts(s).done===prCounts(s).tot?`<button type="button" class="go" onclick="prGo('F')">Predict the finals ›</button>`:"<span></span>")}</div>`;
  return `<h2 class="pr-h">${title}${name?` <small>${esc(name.replace(/[()]/g,""))}</small>`:""}</h2>${games}${byes}${nav}`;
}
function prGameCard(m,ri,mi){
  const k=prKey(ri,mi), p=PR.g[k]||{}, w=p.w;
  const side=(code,which)=>`<button type="button" class="pr-team${w===which?" win":""}${w&&w!==which&&w!=="D"?" lose":""}" onclick="prPick('${k}','${which}')">${logo(code)}<span>${esc(team(code).nick)}</span></button>`;
  return `<div class="pr-game${w?" set":""}" id="pg-${k}">
    <div class="pr-when">${esc([m.day,m.time].filter(Boolean).join(" "))}${m.venue?` · ${esc(m.venue)}`:""}</div>
    <div class="pr-row">${side(m.home,"H")}
      <div class="pr-mid">${w&&w!=="D"
        ? `<label class="pr-mg"><span>by</span><input type="number" inputmode="numeric" min="1" max="99" placeholder="1" value="${p.m||""}" oninput="prMarginIn('${k}',this.value)" aria-label="Margin"></label>`
        : `<span class="pr-vs">${w==="D"?"Draw":"v"}</span>`}
        <button type="button" class="pr-draw${w==="D"?" on":""}" onclick="prPick('${k}','D')">Draw</button></div>
      ${side(m.away,"A")}</div></div>`;
}
function prFinalsHtml(){
  const lad=prLadder(), F=prFinals(lad);
  const pos=Object.fromEntries(lad.map((r,i)=>[r.code,i+1]));
  const card=G=>{
    const t=(code)=>code?`<button type="button" class="pr-team${G.w===code?" win":""}${G.w&&G.w!==code?" lose":""}" onclick="prFinal('${G.k}','${code}')">${logo(code)}<span>${esc(team(code).nick)}</span><em>${pos[code]}${["th","st","nd","rd"][pos[code]]||"th"}</em></button>`
      :`<div class="pr-team tbc"><span>TBC</span></div>`;
    return `<div class="pr-game fin${G.w?" set":""}"><div class="pr-when">${esc(G.label)}</div>
      <div class="pr-row">${t(G.h)}<div class="pr-mid"><span class="pr-vs">v</span></div>${t(G.a)}</div></div>`;
  };
  const champ=F.gf.w;
  return `<h2 class="pr-h">Finals <small>Tap the team you think wins</small></h2>
    ${PR_FIN.map(w=>`<div class="pr-wk"><h3>${w.wk}</h3><div class="pr-fgrid${w.games.length===1?" one":""}">${w.games.map(G=>card(F[G.k])).join("")}</div></div>`).join("")}
    ${champ?`<div class="pr-champ" style="--c:${team(champ).c1||"#111"}">${logo(champ)}<div><small>Your Predicted Premiers</small><b>${esc(team(champ).name)}</b></div></div>`:""}
    <div class="pr-share"><button type="button" class="m-btn fill" onclick="prShare('download')">Download image</button><button type="button" class="m-btn" onclick="prShare('copy')">Copy image</button></div>
    <div class="pr-nav"><button type="button" onclick="prGo(${prRegular(prSeason()).length-1})">‹ Round ${prRegular(prSeason()).length}</button><span></span></div>`;
}
function prLadderHtml(){
  const lad=prLadder(), c=prCounts(prSeason());
  return `<div class="pr-lad-h"><b>Predicted ladder</b>${c.done===c.tot?`<button type="button" class="pr-mini" onclick="prShare('download')" title="Download your ladder as an image">Share ›</button>`:""}</div>
    <table class="pr-lad"><thead><tr><th></th><th class="l">Team</th><th>W</th><th>D</th><th>L</th><th>PD</th><th>Pts</th></tr></thead>
    <tbody>${lad.map((r,i)=>`<tr class="${i===7?"cut":""}"><td class="n">${i+1}</td><td class="l"><span class="t">${logo(r.code,"sm")}<span>${esc(team(r.code).nick)}</span></span></td><td>${r.W}</td><td>${r.D}</td><td>${r.L}</td><td>${r.PD>0?"+":""}${r.PD}</td><td class="pts">${r.Pts}</td></tr>`).join("")}</tbody></table>`;
}

/* ---------- actions ---------- */
function prRefresh(all){
  const q=id=>document.getElementById(id);
  if(all && q("pr-main")) q("pr-main").innerHTML=prMain();
  if(q("pr-rounds")) q("pr-rounds").innerHTML=prRoundsBar();
  if(q("pr-ladder")) q("pr-ladder").innerHTML=prLadderHtml();
}
function prGo(i){ PR_ROUND=i; const t=document.getElementById("pr-toast"); if(t) t.innerHTML=""; prRefresh(true); const m=document.getElementById("pr-rounds"); if(m && m.getBoundingClientRect().top<0) m.scrollIntoView({behavior:"smooth"}); }
function prPick(k,w){
  const p=PR.g[k]; if(p && p.w===w) delete PR.g[k]; else PR.g[k]={w, m:(p&&p.m&&w!=="D")?p.m:""};
  prSave();
  const [ri,mi]=k.split("-").map(Number), s=prSeason(), card=document.getElementById("pg-"+k);
  if(card) card.outerHTML=prGameCard(s.rounds[ri].matches[mi],ri,mi);
  prRefresh(false);
  // focus the margin box so it can be typed straight away
  const inp=document.querySelector(`#pg-${k} input`); if(inp && window.matchMedia("(hover:hover)").matches) inp.focus();
}
function prMarginIn(k,v){ if(!PR.g[k]) return; PR.g[k].m = v===""?"":Math.min(99,Math.max(1,Math.round(+v)||1)); prSave(); prRefresh(false); }
function prFinal(k,code){
  PR.f[k] = PR.f[k]===code ? null : code; prSave(); prRefresh(true);
  if(k==="gf" && PR.f.gf) prToast(PR.f.gf);
}
function prClearRound(){
  if(PR_ROUND==="F"){ PR.f={}; }
  else { const {r,ri}=prRegular(prSeason())[PR_ROUND]; r.matches.forEach((m,mi)=>delete PR.g[prKey(ri,mi)]); }
  prSave(); prRefresh(true);
}
function prReset(){ if(!confirm("Clear every prediction, including the finals?")) return; PR={g:{},f:{}}; PR_ROUND=0; prSave(); prRefresh(true); }
function prToast(code){
  const el=document.getElementById("pr-toast"); if(!el) return; const t=team(code);
  el.innerHTML=`<div class="pr-toast" style="--c:${t.c1||"#111"}">${logo(code)}<div><small>Your Predicted Premiers</small><b>${esc(t.name)}</b></div><button type="button" onclick="prShare('download')">Share</button><button type="button" class="x" aria-label="Close" onclick="this.parentNode.remove()">×</button></div>`;
  clearTimeout(prToast.t); prToast.t=setTimeout(()=>{ const n=el.querySelector(".pr-toast"); if(n) n.remove(); },8000);
}

/* ---------- share image ---------- */
function prImg(src){ return new Promise(res=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>res(null); i.src=src; }); }
async function prCanvas(){
  const lad=prLadder(), F=prFinals(lad), W=1080, H=1350, cv=document.createElement("canvas"); cv.width=W; cv.height=H;
  const x=cv.getContext("2d"); try{ await document.fonts.ready; }catch(e){}
  const codes=[...new Set(lad.map(r=>r.code))], imgs={};
  await Promise.all(codes.map(async c=>{ imgs[c]=team(c).logo?await prImg(team(c).logo):null; }));
  const draw=(c,X,Y,S)=>{ const im=imgs[c]; if(!im) return; const r=Math.min(S/(im.naturalWidth||S), S/(im.naturalHeight||S)), w=(im.naturalWidth||S)*r, h=(im.naturalHeight||S)*r; x.drawImage(im, X+(S-w)/2, Y+(S-h)/2, w, h); };
  const F_="Heebo, Arial, sans-serif";
  x.fillStyle="#f2f2f2"; x.fillRect(0,0,W,H);
  x.fillStyle="#0b0b0b"; x.fillRect(0,0,W,160);
  x.fillStyle="#00cf5d"; x.fillRect(0,160,W,6);
  x.fillStyle="#fff"; x.font=`900 50px ${F_}`; x.fillText("MY SEASON 14 PREDICTION",56,96);
  x.fillStyle="#9a9a9a"; x.font=`500 24px ${F_}`; x.fillText("CTDingo Westpac Premiership · Ladder Predictor",56,134);
  // ladder
  const LX=56, LY=200, RH=58, LW=560;
  x.fillStyle="#fff"; x.fillRect(LX-16,LY-16,LW+32,RH*18+64);
  x.font=`700 18px ${F_}`; x.fillStyle="#8a8a8a";
  [["W",LX+330],["D",LX+378],["L",LX+426],["PD",LX+480],["PTS",LX+540]].forEach(([t,X])=>{ x.textAlign="center"; x.fillText(t,X,LY+12); });
  x.textAlign="left";
  lad.forEach((r,i)=>{ const Y=LY+34+i*RH;
    if(i%2===0){ x.fillStyle="#f6f6f6"; x.fillRect(LX-16,Y,LW+32,RH); }
    if(i===8){ x.fillStyle="#00cf5d"; x.fillRect(LX-16,Y-1,LW+32,2); }
    x.fillStyle="#111"; x.font=`700 22px ${F_}`; x.textAlign="center"; x.fillText(i+1,LX+10,Y+37); x.textAlign="left";
    draw(r.code,LX+36,Y+8,42);
    x.font=`600 23px ${F_}`; x.fillText(team(r.code).nick,LX+92,Y+37);
    x.font=`500 22px ${F_}`; x.fillStyle="#555"; x.textAlign="center";
    [[r.W,330],[r.D,378],[r.L,426],[(r.PD>0?"+":"")+r.PD,480]].forEach(([v,o])=>x.fillText(v,LX+o,Y+37));
    x.fillStyle="#111"; x.font=`800 23px ${F_}`; x.fillText(r.Pts,LX+540,Y+37); x.textAlign="left";
  });
  // finals
  const FX=680, FW=W-FX-48; let Y=212;
  const game=(G)=>{ [G.h,G.a].forEach((c,j)=>{ const yy=Y+j*44;
      x.fillStyle=G.w===c?"#00cf5d":"#fff"; x.fillRect(FX,yy,FW,40);
      if(c){ draw(c,FX+8,yy+4,32); x.fillStyle=G.w===c?"#04210f":(G.w?"#999":"#111"); x.font=`${G.w===c?800:600} 20px ${F_}`; x.fillText(team(c).nick,FX+50,yy+27); }
      else { x.fillStyle="#777"; x.font=`500 20px ${F_}`; x.fillText("TBC",FX+50,yy+27); } });
    Y+=98; };
  [["QUALIFYING & ELIMINATION",["qf1","qf2","ef1","ef2"]],["SEMI FINALS",["sf1","sf2"]],["PRELIMINARY FINALS",["pf1","pf2"]]].forEach(([h,ks])=>{
    x.fillStyle="#777"; x.font=`700 17px ${F_}`; x.fillText(h,FX,Y); Y+=12;
    if(ks.length===4){ const save=Y; const half=(FW-12)/2;
      ks.forEach((k,j)=>{ const G=F[k], cx=FX+(j%2)*(half+12), cy=save+Math.floor(j/2)*98;
        [G.h,G.a].forEach((c,t)=>{ const yy=cy+t*44; x.fillStyle=G.w===c?"#00cf5d":"#fff"; x.fillRect(cx,yy,half,40);
          if(c){ draw(c,cx+6,yy+4,32); x.fillStyle=G.w===c?"#04210f":(G.w?"#999":"#111"); x.font=`${G.w===c?800:600} 18px ${F_}`; x.fillText(team(c).nick,cx+44,yy+27); } }); });
      Y=save+196+18; }
    else { ks.forEach(k=>game(F[k])); Y+=8; }
  });
  // premiers
  const champ=F.gf.w; Y+=34;
  x.fillStyle="#777"; x.font=`700 17px ${F_}`; x.fillText("GRAND FINAL",FX,Y-14);
  if(F.gf.h&&F.gf.a){ x.fillStyle="#111"; x.font=`600 20px ${F_}`; x.fillText(`${team(F.gf.h).nick} v ${team(F.gf.a).nick}`,FX,Y+14); }
  x.fillStyle=champ?(team(champ).c1||"#00cf5d"):"#fff"; x.fillRect(FX,Y+32,FW,150);
  if(champ){ x.fillStyle="#fff"; x.beginPath(); x.arc(FX+71,Y+107,62,0,Math.PI*2); x.fill(); }
  if(champ){ draw(champ,FX+21,Y+57,100); x.fillStyle="#fff"; x.font=`600 18px ${F_}`; x.fillText("PREDICTED PREMIERS",FX+140,Y+90);
    x.font=`900 30px ${F_}`; const nm=team(champ).name, wds=nm.split(" "); if(x.measureText(nm).width>FW-160 && wds.length>1){ x.fillText(wds.slice(0,-1).join(" "),FX+140,Y+128); x.fillText(wds[wds.length-1],FX+140,Y+162); } else x.fillText(nm,FX+140,Y+132); }
  else { x.fillStyle="#999"; x.font=`600 20px ${F_}`; x.fillText("Pick your premiers",FX+20,Y+114); }
  x.fillStyle="#888"; x.font=`500 20px ${F_}`; x.fillText("ctdwp.netlify.app · #predictor",56,H-36);
  return cv;
}
async function prShare(how){
  const cv=await prCanvas();
  if(how==="copy" && navigator.clipboard && window.ClipboardItem){
    try{ const blob=await new Promise(r=>cv.toBlob(r,"image/png")); await navigator.clipboard.write([new ClipboardItem({"image/png":blob})]); prNote("Image copied — paste it anywhere to share"); return; }catch(e){}
  }
  const a=document.createElement("a"); a.download=`ctdwp-season-${PR_SID}-prediction.png`; a.href=cv.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
  if(how==="copy") prNote("Copying isn't supported here, so the image was downloaded instead");
}
function prNote(t){ const el=document.createElement("div"); el.className="pr-note"; el.textContent=t; document.body.appendChild(el); setTimeout(()=>el.remove(),2600); }
