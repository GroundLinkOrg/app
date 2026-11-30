import{f as M,g as z,h as k}from"./index-BRqQeAwf.js";import"./maplibre-Ewvzyz2e.js";const e=t=>String(t??"").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]),p=t=>t!=null?`${Number(t).toFixed(3)}`:"—",g=t=>t!=null?`${Number(t).toFixed(1)}`:"—",H=t=>t!=null?`${Math.round(t)} dBm`:"—";function q(t){return{handheld:"Handheld",manpack:"Manpack",mobile:"Mobile",base:"Base station",repeater:"Repeater",manet:"MANET node",lora:"LoRa sensor",satcom:"Satcom terminal",hf:"HF station"}[t]??t??"—"}function C(t,r=[]){if(!(r!=null&&r.length))return"—";const i=z(t),s=r.filter(o=>o.band===i&&o.status!=="recommend");return s.length?s.map(o=>o.tier).join(" / "):"—"}const R=t=>t?k(t):null;function N({arsenal:t=[],paceLegs:r=[],missionName:i="Mission",buildVersion:s="",hfPlan:o=null,missionFreqMHz:d=null,knownCheck:n=null}={}){var m;const c=new Date().toISOString().slice(0,16).replace("T"," ")+" UTC",b=t.map((a,$)=>{var u;const h=C(a,r),f=M(a,d),w=R(f.txMHz??((u=a.freqRangeMHz)==null?void 0:u[0]))??"—",y=h==="P"?"fp-tier-p":h==="A"?"fp-tier-a":h==="C"?"fp-tier-c":h==="E"?"fp-tier-e":"";return`<tr>
      <td>${e(a.callsign??a.name??`Node ${$+1}`)}</td>
      <td>${e(q(a.role))}</td>
      <td>${e(a.label??a.model??"—")}</td>
      <td>${e(w)}</td>
      <td>${e(f.net)}</td>
      <td class="fp-freq">${e(p(f.txMHz))}</td>
      <td class="fp-freq">${e(f.duplex?p(f.rxMHz):"=")}</td>
      <td class="fp-num">${e(a.freqRangeMHz?a.freqRangeMHz.join("–"):"—")}</td>
      <td class="fp-num">${e(g(a.powerW))}</td>
      <td class="fp-num">${e(H(a.rxSensDbm))}</td>
      <td class="${y}">${e(h)}</td>
      <td class="fp-notes">${e(a.notes??"")}</td>
    </tr>`}).join("");return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Freq Plan — ${e(i)}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    @page { size: A4 landscape; margin: 12mm; }
    body {
      font-family: 'Hanken Grotesk', system-ui, sans-serif;
      font-size: 9pt;
      color: #1a1a1a;
      background: #fff;
      margin: 0;
      padding: 10mm 0 0;
    }
    h1 { font-size: 14pt; font-weight: 700; margin: 0 0 2pt; }
    .hf-title { font-size: 11pt; font-weight: 700; margin: 12pt 0 4pt; }
    .hf-table { width: auto; min-width: 60mm; }
    .hf-note { font-size: 8pt; color: #666; margin: 4pt 0 0; }
    .hdr { border-bottom: 1.5pt solid #0a5c5c; padding-bottom: 6pt; margin-bottom: 10pt; }
    .meta { font-size: 8pt; color: #666; display: flex; gap: 16pt; margin-top: 3pt; }
    table { width: 100%; border-collapse: collapse; }
    thead { background: #f0f7f7; }
    th { font-weight: 600; color: #0a5c5c; padding: 4pt 5pt; border: 0.5pt solid #ccc; text-align: left; white-space: nowrap; }
    td { padding: 3pt 5pt; border: 0.5pt solid #ccc; }
    tr:nth-child(even) td { background: #fafafa; }
    .fp-freq { font-family: 'Courier New', monospace; font-weight: 700; font-size: 10pt; }
    .fp-num  { font-variant-numeric: tabular-nums; text-align: right; }
    .fp-notes { font-size: 8pt; color: #555; }
    .fp-tier-p { background: color-mix(in srgb, #0a8475 12%, #fff); font-weight: 700; color: #0a5c5c; text-align: center; }
    .fp-tier-a { background: color-mix(in srgb, #2a7fe0 12%, #fff); font-weight: 600; color: #1a5faa; text-align: center; }
    .fp-tier-c { background: color-mix(in srgb, #cf8a16 12%, #fff); font-weight: 600; color: #8a5a0a; text-align: center; }
    .fp-tier-e { background: color-mix(in srgb, #dd4f68 12%, #fff); font-weight: 600; color: #9a1a30; text-align: center; }
    .footer { margin-top: 10pt; font-size: 7.5pt; color: #888; border-top: 0.5pt solid #ccc; padding-top: 4pt; }
    @media print { body { padding: 0; } }
  </style>
</head>
<body>
  <div class="hdr">
    <h1>Frequency Plan</h1>
    <div class="meta">
      <span>${e(i)}</span>
      <span>${e(c)}</span>
      <span>${t.length} radio${t.length!==1?"s":""}</span>
      <span>GroundLink${s?" · "+e(s):""}</span>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Callsign / Node</th>
        <th>Role</th>
        <th>Radio model</th>
        <th>Band</th>
        <th>Net</th>
        <th>Tx (MHz)</th>
        <th>Rx (MHz)</th>
        <th>Range (MHz)</th>
        <th>Power (W)</th>
        <th>Rx sens.</th>
        <th>PACE</th>
        <th>Notes</th>
      </tr>
    </thead>
    <tbody>
      ${b||'<tr><td colspan="10">No radios in arsenal — add radios first.</td></tr>'}
    </tbody>
  </table>

  ${(m=o==null?void 0:o.blocks)!=null&&m.length?`<h2 class="hf-title">HF working frequencies${o.from&&o.to?` — ${e(o.from)} → ${e(o.to)}`:""}${o.nvis?" (NVIS)":""}</h2>
  <table class="hf-table">
    <thead><tr><th>UTC</th><th>Frequency (MHz)</th><th>Reliability</th></tr></thead>
    <tbody>${o.blocks.map(a=>`<tr><td>${e(a.utc)}</td><td class="fp-freq">${e(p(a.f))}</td><td class="fp-num">${Math.round(a.reliability*100)} %</td></tr>`).join("")}</tbody>
  </table>
  <p class="hf-note">Predicted in GroundLink (P.533-style climatology, ${e(o.service??"SSB")}); planning-grade — confirm with an ALE sounding or a VOACAP run.</p>`:""}

  ${x(n)}

  <div class="footer">
    <p>PACE tiers: P = Primary · A = Alternate · C = Contingency · E = Emergency</p>
    <p>GroundLink${s?" · "+e(s):""} · ${e(c)} — Frequencies are indicative planning values. Verify against actual radio programming and local licensing.</p>
  </div>
</body>
</html>`}const v={brandmeister:"BrandMeister",osm:"OpenStreetMap",file:"Imported list",pinned:"Pinned"};function x(t){var d;if(!t)return"";const r=(t.sources??[]).map(n=>`${e(n.source)}${n.date?` (${e(new Date(n.date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))})`:""}`).join(" · "),i=t.radiusKm?`within ${t.radiusKm.vhf} km (VHF) / ${t.radiusKm.uhf} km (UHF) of the plan`:"near the plan";if(!t.hasPositions)return'<h2 class="hf-title">Known transmitters checked</h2><p class="hf-note">Not checked: the plan has no sites or area.</p>';if(!((d=t.checked)!=null&&d.length))return`<h2 class="hf-title">Known transmitters checked</h2><p class="hf-note">${t.on?`None ${i}`:`Not checked against online lists (Known repeaters was off)${(t.sources??[]).length?`; none of the mission's own transmitters ${i}`:""}`}${r?`. Sources: ${r}`:""}.</p>`;const s=new Map;for(const n of t.conflicts??[]){const l=s.get(n.knownId);(!l||n.severity==="error"&&l!=="error")&&s.set(n.knownId,n.severity)}return`<h2 class="hf-title">Known transmitters checked</h2>
  <table class="hf-table">
    <thead><tr><th>Callsign / name</th><th>Place</th><th>Tx (MHz)</th><th>Rx (MHz)</th><th>Mode</th><th>km</th><th>Power (W)</th><th>Source</th><th>Result</th></tr></thead>
    <tbody>${t.checked.map(({tx:n,distKm:l})=>{const c=s.get(n.id);return`<tr><td>${e(n.name||"—")}</td><td>${e(n.city||"")}</td><td class="fp-freq">${e(p(n.txMHz))}</td><td class="fp-freq">${e(n.rxMHz!=null&&Math.abs(n.rxMHz-n.txMHz)>5e-4?p(n.rxMHz):"=")}</td><td>${e([n.mode,n.colorCode!=null?`CC ${n.colorCode}`:""].filter(Boolean).join(" "))}</td><td class="fp-num">${l<10?l.toFixed(1):Math.round(l)}</td><td class="fp-num">${n.powerW!=null?e(g(n.powerW)):"—"}</td><td>${e(v[n.source]??n.source)}</td><td>${c==="error"?"Co-channel conflict":c==="warn"?"Warning":"—"}</td></tr>`}).join("")}</tbody>
  </table>
  <p class="hf-note">${t.checked.length} known transmitter${t.checked.length===1?"":"s"} ${i}. Sources: ${r||"—"}.${t.on?"":" Online lists were not consulted (Known repeaters was off)."} Public lists can be out of date; confirm with the frequency manager.</p>`}function P(t,r=null){const i=new Blob([t],{type:"text/html"}),s=URL.createObjectURL(i);if(!window.open(s,"_blank")){const d=document.createElement("a");d.href=s,d.download=r??`groundlink-freq-plan-${Date.now()}.html`,d.click()}setTimeout(()=>URL.revokeObjectURL(s),9e4)}export{N as generateFreqPlan,P as openFreqPlan};
