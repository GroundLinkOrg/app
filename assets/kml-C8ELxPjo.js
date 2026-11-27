import{dataUrlToBytes as v,makeZip as B}from"./zip-DVtrFNzF.js";function f(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const u=n=>Number.isFinite(Number(n))?Number(n):0;function M(n,o,l,{description:i,alt:e,extrude:t=!1}={}){const a=i?`
      <description>${f(i)}</description>`:"",s=e!=null&&Number.isFinite(e),$=s?`,${u(e)}`:"",y=s&&t?"<altitudeMode>relativeToGround</altitudeMode><extrude>1</extrude>":"";return`    <Placemark>
      <name>${f(n)}</name>${a}
      <Point>${y}<coordinates>${u(o)},${u(l)}${$}</coordinates></Point>
    </Placemark>`}function j(n){const{west:o,south:l,east:i,north:e}=n;return[[o,l],[i,l],[i,e],[o,e],[o,l]].map(([t,a])=>`${u(t)},${u(a)}`).join(" ")}function G(n){const o=n.map(([l,i])=>`${u(l)},${u(i)}`);return o[0]!==o[o.length-1]&&o.push(o[0]),o.join(" ")}const A={building:{line:"ffd6e3e8",poly:"f0d6e3e8"},tank:{line:"ffd6e3e8",poly:"f0d6e3e8"},wall:{line:"ffd6e3e8",poly:"f0d6e3e8"},tower:{line:"ffc2e634",poly:"f0c2e634"},tree:{line:"ff3a7a4f",poly:"e03a7a4f"},road:{line:"ffd8eaf1",poly:"00000000",width:3},water:{line:"ffdcb77f",poly:"80dcb77f",width:3},boundary:{line:"fff5f4f4",poly:"00000000",width:2},airstrip:{line:"ffc2d2d8",poly:"a0c2d2d8"},helipad:{line:"ffc2d2d8",poly:"a0c2d2d8"},post:{line:"ffffa646",poly:"60ffa646"}},I=new Set(["building","tank","wall","tower","tree"]),b=(n,o)=>n.map(([l,i])=>`${u(l)},${u(i)}${o!=null?`,${u(o)}`:""}`).join(" ");function x(n,o){const l=o!=null?"<extrude>1</extrude><altitudeMode>relativeToGround</altitudeMode>":"<tessellate>1</tessellate>",[i,...e]=n,t=e.map(a=>`<innerBoundaryIs><LinearRing><coordinates>${b(a,o)}</coordinates></LinearRing></innerBoundaryIs>`).join("");return`<Polygon>${l}<outerBoundaryIs><LinearRing><coordinates>${b(i,o)}</coordinates></LinearRing></outerBoundaryIs>${t}</Polygon>`}function L(n,o){switch(n==null?void 0:n.type){case"Point":return`<Point><coordinates>${b([n.coordinates])}</coordinates></Point>`;case"LineString":return`<LineString><tessellate>1</tessellate><coordinates>${b(n.coordinates)}</coordinates></LineString>`;case"Polygon":return x(n.coordinates,o);case"MultiPoint":return`<MultiGeometry>${n.coordinates.map(l=>L({type:"Point",coordinates:l})).join("")}</MultiGeometry>`;case"MultiLineString":return`<MultiGeometry>${n.coordinates.map(l=>L({type:"LineString",coordinates:l})).join("")}</MultiGeometry>`;case"MultiPolygon":return`<MultiGeometry>${n.coordinates.map(l=>x(l,o)).join("")}</MultiGeometry>`;default:return""}}function F(n=[],{photoHref:o=null}={}){return n=n.filter(i=>{var e;return!["trunk","top"].includes((e=i==null?void 0:i.properties)==null?void 0:e.part)}),n.length?`    <Folder>
      <name>Mission overlay</name>
${n.map(i=>{var h;const e=i.properties||{},t=e.kind||"other",a=A[t]||{line:"ffffa646",poly:"40ffa646"},s=Number(e.heightM)>0?Number(e.heightM):null,$=I.has(t)&&s!=null&&/Polygon/.test((h=i.geometry)==null?void 0:h.type)?s:null,y=L(i.geometry,$);if(!y)return"";const p=e.description||"",c=[].concat(e.photo||e.photos?(o==null?void 0:o(i))??[]:[]).filter(Boolean),g=c.length?`<![CDATA[${c.map(m=>`<img src="${m.replace(/"/g,"")}" width="480"/>`).join("<br/>")}<br/>${f(p)}${e.photoDate?`<br/>${f(e.photoDate)}`:""}]]>`:f(p),P=Number(e.baseM)>0?Number(e.baseM):"",r=[["kind",t],["heightM",s??""],["baseM",P],["part",e.part||""]].filter(([,m])=>m!=="").map(([m,d])=>`<Data name="${m}"><value>${f(d)}</value></Data>`).join("");return`      <Placemark>
        <name>${f(e.name||"")}</name>
        <description>${g}</description>
        <Style><LineStyle><color>${a.line}</color><width>${a.width??1.5}</width></LineStyle><PolyStyle><color>${a.poly}</color></PolyStyle></Style>
        <ExtendedData>${r}</ExtendedData>
        ${y}
      </Placemark>`}).filter(Boolean).join(`
`)}
    </Folder>`:""}function R(n=[]){const o=n.filter(e=>{var t;return/^fpv-/.test(((t=e==null?void 0:e.properties)==null?void 0:t.kind)??"")});if(!o.length)return"";const l=o.filter(e=>e.properties.kind==="fpv-zone").length||1;return`    <Folder>
      <name>FPV flight envelope</name>
${o.map(e=>{const t=e.properties,a=L(e.geometry);if(!a)return"";let s="<Style><IconStyle><color>ffffa646</color></IconStyle></Style>";t.kind==="fpv-zone"?s=`<Style><LineStyle><color>ffffa646</color><width>1</width></LineStyle><PolyStyle><color>${Math.round(112-72*(t.band??0)/Math.max(1,l-1)).toString(16).padStart(2,"0")}ffa646</color><outline>0</outline></PolyStyle></Style>`:t.kind==="fpv-tight"?s="<Style><LineStyle><color>e6ffffff</color><width>2</width></LineStyle><PolyStyle><color>26ffffff</color><outline>1</outline></PolyStyle></Style>":t.kind==="fpv-shadow"&&(s="<Style><LineStyle><color>ff79d4ff</color><width>1</width></LineStyle><PolyStyle><color>5579d4ff</color><outline>0</outline></PolyStyle></Style>");const $=[["kind",t.kind],["bandM",t.bandM??""],["pct",t.pct??""],["robustPct",t.robustPct??""],["reserveDb",t.reserveDb??""],["links",t.links??""],["antennaM",t.antennaM??""]].filter(([,p])=>p!==""&&p!=null).map(([p,c])=>`<Data name="${p}"><value>${f(c)}</value></Data>`).join(""),y=t.kind==="fpv-zone"&&t.pct!=null?`${t.links} close at ${t.bandM} m AGL · ${t.pct} % of the area${t.robustPct!=null?` · ${t.robustPct} % robust`:""}`:t.kind==="fpv-tight"?`${t.links} close at ${t.bandM} m AGL but with less than ${t.reserveDb} dB margin`:"";return`      <Placemark>
        <name>${f(t.name||"")}</name>
        <description>${f(y)}</description>
        ${s}
        <ExtendedData>${$}</ExtendedData>
        ${a}
      </Placemark>`}).filter(Boolean).join(`
`)}
    </Folder>`}function N({sites:n=[],waypoints:o=[],points:l=[],route:i=[],aoi:e=null,bounds:t=null,missionName:a="GroundLink mission",mastHeightM:s=null,overlay:$=[],photoHref:y=null,fpv:p=[]}={}){const c=[],g=F($,{photoHref:y});g&&c.push(g);const P=R(p);P&&c.push(P);for(const r of n){const h=r.label||r.name||"Site",m=r.txHeightM??s,d=(r.elevM!=null?`Elevation ${Math.round(r.elevM)} m`:"Comms site")+(m!=null?` · mast ${Math.round(m)} m`:"");c.push(M(h,r.lng,r.lat,{description:d,alt:m??void 0,extrude:m!=null}))}for(const r of o)c.push(M(r.name||"Waypoint",r.lng,r.lat,{alt:r.altM,description:"Waypoint"}));for(const r of l)c.push(M(r.name||r.label||"Point",r.lng,r.lat,{description:"Demand point"}));if(Array.isArray(i)&&i.length>=2){const r=i.map(h=>`${u(h.lng)},${u(h.lat)}`).join(" ");c.push(`    <Placemark>
      <name>Route</name>
      <Style><LineStyle><color>ffffa646</color><width>3</width></LineStyle></Style>
      <LineString><tessellate>1</tessellate><coordinates>${r}</coordinates></LineString>
    </Placemark>`)}if(e&&Array.isArray(e.ring)&&e.ring.length>=3){const r=e.type==="radius"&&Number.isFinite(e.radiusM)?`Circular AOI — radius ${Math.round(e.radiusM)} m`:"Area of interest";c.push(`    <Placemark>
      <name>Area of interest</name>
      <description>${f(r)}</description>
      <Style><LineStyle><color>ffc2e634</color><width>2</width></LineStyle><PolyStyle><fill>0</fill></PolyStyle></Style>
      <Polygon><outerBoundaryIs><LinearRing><coordinates>${G(e.ring)}</coordinates></LinearRing></outerBoundaryIs></Polygon>
    </Placemark>`)}return t&&c.push(`    <Placemark>
      <name>Coverage extent</name>
      <Style><LineStyle><color>ff7ad4ff</color><width>2</width></LineStyle><PolyStyle><fill>0</fill></PolyStyle></Style>
      <Polygon><outerBoundaryIs><LinearRing><coordinates>${j(t)}</coordinates></LinearRing></outerBoundaryIs></Polygon>
    </Placemark>`),`<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${f(a)}</name>
${c.join(`
`)}
  </Document>
</kml>`}function T(n,o,l="RF Coverage"){return`<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <GroundOverlay>
      <name>${f(l)}</name>
      <Icon><href>${f(n)}</href></Icon>
      <LatLonBox>
        <north>${u(o.north)}</north>
        <south>${u(o.south)}</south>
        <east>${u(o.east)}</east>
        <west>${u(o.west)}</west>
      </LatLonBox>
    </GroundOverlay>
  </Document>
</kml>`}async function E(n){var h,m;const{overlayPng:o,bounds:l,sites:i,waypoints:e,points:t,route:a,aoi:s,missionName:$,overlay:y=[]}=n,p=new Map;let c=0;for(const d of y){const S=[(h=d==null?void 0:d.properties)==null?void 0:h.photo,...Array.isArray((m=d==null?void 0:d.properties)==null?void 0:m.photos)?d.properties.photos:[]].filter(Boolean),w=S.map(k=>/^data:image\/(jpeg|png|webp);base64,/.exec(k)).map((k,D)=>k&&{name:`files/photo-${c+=1}.${k[1]==="jpeg"?"jpg":k[1]}`,url:S[D]}).filter(Boolean);w.length&&p.set(d,w)}const g=d=>(p.get(d)??[]).map(S=>S.name),r=[{name:"doc.kml",data:n.kml||N({sites:i,waypoints:e,points:t,route:a,aoi:s,bounds:l,missionName:$,mastHeightM:n.mastHeightM??null,overlay:y,photoHref:g,fpv:n.fpv??[]})}];for(const d of p.values())for(const{name:S,url:w}of d)r.push({name:S,data:v(w)});return o&&l&&(r.push({name:"overlay.png",data:v(o)}),r.push({name:"overlay.kml",data:T("overlay.png",l)})),B(r)}export{T as buildGroundOverlayKml,N as buildKml,E as buildKmz,R as fpvFolder,F as overlayFolder};
