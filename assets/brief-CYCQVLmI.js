import{w as z,f as E,Y as O,Z as W,i as G,$ as _}from"./index-DkgQ-YLd.js";import"./maplibre-Ewvzyz2e.js";function K({convDeg:r,declDeg:s},{minDeg:c=7,gapDeg:n=8}={}){const f=h=>Math.abs(h)<.05?0:Math.sign(h)*Math.max(c,Math.min(40,Math.abs(h)));let d=f(r),o=f(s);if(d!==0&&o!==0&&Math.sign(d)===Math.sign(o)&&Math.abs(o-d)<n){const h=Math.sign(o);Math.abs(s)>=Math.abs(r)?o=d+h*n:d=o+h*n}return{gnDeg:d,mnDeg:o}}function U(r,s=90){const{gnDeg:c,mnDeg:n}=K(r),f=s/2,d=s-6,o=s-24,h=(m,p)=>[f+p*Math.sin(m*Math.PI/180),d-p*Math.cos(m*Math.PI/180)],y='font-size="8" font-family="Helvetica, Arial, sans-serif"',l=(m,p,g,S)=>{const k=g>.01?1:g<-.01?-1:0,D=k>0?"start":k<0?"end":"middle";return`<text x="${(m+k*3).toFixed(1)}" y="${(p+2).toFixed(1)}" ${y} text-anchor="${D}">${S}</text>`},u=`M${f} ${d-o-9} l2 5 5 0 -4 3 2 5 -5 -3 -5 3 2 -5 -4 -3 5 0z`;let w=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" role="img" aria-label="North diagram"><line x1="${f}" y1="${d}" x2="${f}" y2="${d-o}" stroke="#222" stroke-width="1"/><path d="${u}" fill="#222"/>`;if(c!==0){const[m,p]=h(c,o*.78);w+=`<line x1="${f}" y1="${d}" x2="${m.toFixed(1)}" y2="${p.toFixed(1)}" stroke="#222" stroke-width="1"/>`+l(m,p,c,"GN")}const[b,x]=h(n,o),M=h(n,o-9),P=Math.cos(n*Math.PI/180)*4*(n>=0?-1:1),v=Math.sin(n*Math.PI/180)*4*(n>=0?-1:1);return w+=`<line x1="${f}" y1="${d}" x2="${b.toFixed(1)}" y2="${x.toFixed(1)}" stroke="#222" stroke-width="1"/><path d="M${b.toFixed(1)} ${x.toFixed(1)} L${M[0].toFixed(1)} ${M[1].toFixed(1)} L${(M[0]+P).toFixed(1)} ${(M[1]+v).toFixed(1)}Z" fill="#222"/>`+l(b,x,n,"MN"),w+"</svg>"}const Y=r=>r==null?"—":(r>=100?r.toFixed(0):r>=10?r.toFixed(1):r.toFixed(2))+" km²",e=r=>String(r??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]);function X({missionName:r="Mission",mapImageDataUrl:s=null,coverageSummary:c=null,paceResult:n=null,radios:f=[],linkBudgets:d=[],modelInfo:o={},buildVersion:h="",maskCoords:y=!1,northAngles:l=null,sites:u=[],points:w=[],route:b=[],links:x=[],missionFreqMHz:M=null,coordFormat:P="mgrs"}={}){var q;const m=new Date().toISOString().slice(0,16).replace("T"," ")+" UTC",p=a=>y?"[redacted]":_(a,P),g=(a,t)=>Number.isFinite(Number(a))&&a!==null&&a!==""?`${Number(a)%1?Number(a).toFixed(1):Number(a)} ${t}`:"—",S=s?`<section class="brief-map">
        <img src="${e(s)}" alt="Mission area map" />
        ${c?`<p class="brief-caption">Coverage: ${Math.round(c.coveredPct??0)}% · Model: ${e(o.label??"unknown")}</p>`:""}
      </section>`:'<section class="brief-map brief-map--missing"><p>Map screenshot not available — reload and try again.</p></section>',k=l&&!y?`<section class="brief-north">
        <h2>North</h2>
        <div class="brief-north__row">
          ${U(l)}
          <dl>
            <dt>Grid north (UTM)</dt><dd>${e(z(l.convDeg))} of true north</dd>
            <dt>Magnetic north</dt><dd>${e(z(l.declDeg))} of true north${Number.isFinite(l.declRateDegYr)?`, changing ${e(z(l.declRateDegYr,2))} a year`:""}</dd>
            <dt>Grid–magnetic angle</dt><dd>${e(z(l.gmDeg))} — ${l.gmDeg<0?"add it to a grid bearing":"subtract it from a grid bearing"} to get the compass bearing</dd>
            <dt>Model</dt><dd>${e(l.model)}, for ${e(l.year.toFixed(1))} at the map centre${l.valid?"":" — outside the model’s 2025–2030 validity"}${l.zone?` — near the magnetic pole (${e(l.zone)})`:""}</dd>
          </dl>
        </div>
        <p class="brief-note">Diagram angles are opened up for legibility; use the numbers.</p>
      </section>`:"";let D="";(q=n==null?void 0:n.legs)!=null&&q.length&&(D=`<section class="brief-pace">
      <h2>PACE Plan</h2>
      <table>
        <thead><tr><th>Tier</th><th>Band</th><th>Asset / Method</th><th>Frequency</th><th>Rationale</th></tr></thead>
        <tbody>${n.legs.map(t=>{var i;return`<tr>
        <td>${e(t.tier??"—")}</td>
        <td>${e(t.band??"—")}</td>
        <td>${e(t.status==="recommend"?"Not carried — acquire":(i=t.radios)!=null&&i.length?t.radios.join(", "):t.asset??t.role??"—")}</td>
        <td>${e(t.freqMHz?t.freqMHz+" MHz":"—")}</td>
        <td>${e(t.why??"")}</td>
      </tr>`}).join("")}</tbody>
      </table>
    </section>`);let L="";f.length&&(L=`<section class="brief-radios">
      <h2>Radios</h2>
      <table>
        <thead><tr><th>Radio</th><th>Role</th><th>Band</th><th>Net</th><th>Tx / Rx (MHz)</th><th>Power</th><th>Antenna height</th></tr></thead>
        <tbody>${f.map(t=>{const i=E(t,M);return`<tr>
        <td>${e(t.label??t.callsign??t.name??"—")}</td>
        <td>${e(t.role??"—")}</td>
        <td>${e(O(t,i.txMHz))}</td>
        <td>${e(i.net)}</td>
        <td>${e(W(i))}${i.source==="mission"?' <span class="brief-sub">(mission)</span>':i.source==="default"?' <span class="brief-sub">(radio default)</span>':""}</td>
        <td>${e(g(t.powerW,"W"))}</td>
        <td>${e(g(t.defaultHeightM??t.txHeightM,"m"))}</td>
      </tr>`}).join("")}</tbody>
      </table>
    </section>`);let H="";u.length&&(H=`<section class="brief-sites">
      <h2>Sites</h2>
      <table>
        <thead><tr><th>Site</th><th>Position</th><th>Mast</th><th>Power</th><th>Status</th></tr></thead>
        <tbody>${u.map((t,i)=>`<tr>
        <td>${e(t.name||`Site ${i+1}`)}</td>
        <td class="brief-mono">${e(p(t))}</td>
        <td>${e(g(t.txHeightM,"m"))}</td>
        <td>${e(g(t.powerW,"W"))}</td>
        <td>${e(t.status??"—")}</td>
      </tr>`).join("")}</tbody>
      </table>
      <p class="brief-note">Mast and power left blank follow the Coverage panel.</p>
    </section>`);let B="";w.length&&(B=`<section class="brief-points">
      <h2>Points</h2>
      <table><thead><tr><th>Point</th><th>Position</th></tr></thead><tbody>${w.map((t,i)=>`<tr><td>${e(t.name||`Point ${i+1}`)}</td><td class="brief-mono">${e(p(t))}</td></tr>`).join("")}</tbody></table>
    </section>`);let C="";if(b.length>1){let a=0;for(let t=1;t<b.length;t++)a+=G(b[t-1].lat,b[t-1].lng,b[t].lat,b[t].lng)/1e3;C=`<section class="brief-route">
      <h2>Route</h2>
      <dl>
        <dt>Length</dt><dd>${a.toFixed(1)} km, ${b.length} points</dd>
        <dt>Start</dt><dd class="brief-mono">${e(p(b[0]))}</dd>
        <dt>End</dt><dd class="brief-mono">${e(p(b[b.length-1]))}</dd>
      </dl>
    </section>`}let N="";if(x.length&&u.length){const a=new Map(u.map((i,$)=>[i.id,{...i,name:i.name||`Site ${$+1}`}])),t=x.map(i=>{const $=a.get(i.a),F=a.get(i.b);if(!$||!F)return"";const R=G($.lat,$.lng,F.lat,F.lng)/1e3;return`<tr><td>${e(i.label||`${$.name} – ${F.name}`)}</td><td>${e($.name)}</td><td>${e(F.name)}</td><td>${R.toFixed(1)} km</td><td>${e(i.freqMHz?`${i.freqMHz} MHz`:"—")}</td></tr>`}).join("");t&&(N=`<section class="brief-site-links">
      <h2>Radio links</h2>
      <table><thead><tr><th>Link</th><th>From</th><th>To</th><th>Distance</th><th>Frequency</th></tr></thead><tbody>${t}</tbody></table>
    </section>`)}let j="";d.length&&(j=`<section class="brief-links">
      <h2>Link Budgets</h2>
      <table>
        <thead><tr><th>Link</th><th>Dist (km)</th><th>FSPL (dB)</th><th>Margin (dB)</th><th>Status</th></tr></thead>
        <tbody>${d.map(t=>`<tr>
        <td>${e(t.label??"—")}</td>
        <td>${e(t.distKm!=null?t.distKm.toFixed(1):"—")}</td>
        <td>${e(t.fsplDb!=null?t.fsplDb.toFixed(1):"—")}</td>
        <td class="${t.marginDb!=null&&t.marginDb<0?"brief-bad":""}">${e(t.marginDb!=null?t.marginDb.toFixed(1):"—")}</td>
        <td>${e(t.marginDb!=null?t.marginDb>=0?"✓ OK":"✗ Fail":"—")}</td>
      </tr>`).join("")}</tbody>
      </table>
      <p class="brief-note">Calculated with ${e(o.label??"—")} ${e(o.percentileLabel?"· "+o.percentileLabel:"")}</p>
    </section>`);let T="";if(c){const a=c.deadZones??[];T=`<section class="brief-coverage">
      <h2>Coverage Summary</h2>
      <dl>
        <dt>Covered area</dt><dd>${Math.round(c.coveredPct??0)}%</dd>
        <dt>Dead zones</dt><dd>${a.length} zone${a.length!==1?"s":""} · ${Y(a.reduce((t,i)=>t+(i.areaKm2??0),0))} total</dd>
        <dt>Weakest link</dt><dd>${c.weakestDbm!=null?Math.round(c.weakestDbm)+" dBm":"—"}</dd>
        <dt>Propagation model</dt><dd>${e(o.label??"—")}${o.margin?" · "+e(o.margin):""}</dd>
      </dl>
    </section>`}return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mission Brief — ${e(r)}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    @page { size: A4 portrait; margin: 15mm; }
    body {
      font-family: 'Hanken Grotesk', system-ui, -apple-system, sans-serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #1a1a1a;
      background: #fff;
      margin: 0;
      padding: 12mm 0 0;
    }
    h1 { font-size: 18pt; font-weight: 700; margin: 0 0 4pt; }
    h2 { font-size: 11pt; font-weight: 600; color: #0a5c5c; margin: 16pt 0 6pt; page-break-after: avoid; }
    section { margin-bottom: 12pt; }
    .brief-header { padding-bottom: 8pt; border-bottom: 1.5pt solid #0a5c5c; margin-bottom: 12pt; page-break-after: avoid; }
    .brief-meta { font-size: 9pt; color: #555; display: flex; gap: 16pt; margin-top: 4pt; }
    .brief-map img { max-width: 100%; max-height: 120mm; object-fit: contain; border: 0.5pt solid #ccc; }
    .brief-map--missing { background: #f5f5f5; padding: 8pt; color: #888; font-style: italic; }
    .brief-caption { font-size: 8.5pt; color: #666; margin: 3pt 0 0; }
    table { width: 100%; border-collapse: collapse; font-size: 9pt; page-break-inside: auto; }
    thead { background: #f0f7f7; }
    th { font-weight: 600; color: #0a5c5c; text-align: left; padding: 4pt 5pt; border: 0.5pt solid #ccc; }
    td { padding: 3pt 5pt; border: 0.5pt solid #ccc; }
    tr:nth-child(even) td { background: #fafafa; }
    .brief-bad { color: #c00; font-weight: 600; }
    dl { display: grid; grid-template-columns: 160pt 1fr; gap: 3pt 12pt; margin: 0; }
    dt { font-weight: 600; color: #444; }
    dd { margin: 0; font-variant-numeric: tabular-nums; }
    .brief-note { font-size: 8.5pt; color: #888; margin-top: 4pt; }
    .brief-sub { color: #888; font-size: 8pt; }
    .brief-mono { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .brief-north__row { display: flex; gap: 14pt; align-items: center; page-break-inside: avoid; }
    .brief-footer { margin-top: 20pt; padding-top: 6pt; border-top: 0.5pt solid #ccc; font-size: 8pt; color: #888; page-break-before: avoid; }
    .brief-opsec { margin-top: 4pt; color: #b35c00; font-style: italic; }
    @media print {
      body { padding: 0; }
      a { color: inherit; text-decoration: none; }
    }
  </style>
</head>
<body>
  <header class="brief-header">
    <h1>Mission Communications Brief</h1>
    <div class="brief-meta">
      <span>${e(r)}</span>
      <span>${e(m)}</span>
      <span>Generated by GroundLink${h?" · "+e(h):""}</span>
    </div>
  </header>

  ${S}
  ${k}
  ${D}
  ${L}
  ${H}
  ${N}
  ${B}
  ${C}
  ${j}
  ${T}

  <footer class="brief-footer">
    <p>GroundLink${h?" · "+e(h):""} · ${e(m)}</p>
    <p class="brief-opsec">
      OPSEC: Verify classification before distributing this document.
      Coordinates originate from your local mission file — they are never stored
      or transmitted by GroundLink.${y?" Coordinates have been redacted in this copy.":""}
    </p>
  </footer>
</body>
</html>`}function I(r,s=null){const c=new Blob([r],{type:"text/html"}),n=URL.createObjectURL(c);if(!window.open(n,"_blank")){const d=document.createElement("a");d.href=n,d.download=s??`groundlink-brief-${Date.now()}.html`,d.click()}setTimeout(()=>URL.revokeObjectURL(n),9e4)}export{X as generateBrief,K as northDiagramAngles,U as northDiagramSvg,I as openBrief};
