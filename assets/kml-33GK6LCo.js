import{dataUrlToBytes as v,makeZip as B}from"./zip-DVtrFNzF.js";function m(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const u=n=>Number.isFinite(Number(n))?Number(n):0;function b(n,o,l,{description:i,alt:t,extrude:e=!1}={}){const s=i?`
      <description>${m(i)}</description>`:"",a=t!=null&&Number.isFinite(t),$=a?`,${u(t)}`:"",y=a&&e?"<altitudeMode>relativeToGround</altitudeMode><extrude>1</extrude>":"";return`    <Placemark>
      <name>${m(n)}</name>${s}
      <Point>${y}<coordinates>${u(o)},${u(l)}${$}</coordinates></Point>
    </Placemark>`}function j(n){const{west:o,south:l,east:i,north:t}=n;return[[o,l],[i,l],[i,t],[o,t],[o,l]].map(([e,s])=>`${u(e)},${u(s)}`).join(" ")}function A(n){const o=n.map(([l,i])=>`${u(l)},${u(i)}`);return o[0]!==o[o.length-1]&&o.push(o[0]),o.join(" ")}const G={building:{line:"ffd6e3e8",poly:"f0d6e3e8"},tank:{line:"ffd6e3e8",poly:"f0d6e3e8"},wall:{line:"ffd6e3e8",poly:"f0d6e3e8"},tower:{line:"ffc2e634",poly:"f0c2e634"},tree:{line:"ff3a7a4f",poly:"e03a7a4f"},road:{line:"ffd8eaf1",poly:"00000000",width:3},water:{line:"ffdcb77f",poly:"80dcb77f",width:3},boundary:{line:"fff5f4f4",poly:"00000000",width:2},airstrip:{line:"ffc2d2d8",poly:"a0c2d2d8"},helipad:{line:"ffc2d2d8",poly:"a0c2d2d8"},post:{line:"ffffa646",poly:"60ffa646"}},I=new Set(["building","tank","wall","tower","tree"]),M=(n,o)=>n.map(([l,i])=>`${u(l)},${u(i)}${o!=null?`,${u(o)}`:""}`).join(" ");function x(n,o){const l=o!=null?"<extrude>1</extrude><altitudeMode>relativeToGround</altitudeMode>":"<tessellate>1</tessellate>",[i,...t]=n,e=t.map(s=>`<innerBoundaryIs><LinearRing><coordinates>${M(s,o)}</coordinates></LinearRing></innerBoundaryIs>`).join("");return`<Polygon>${l}<outerBoundaryIs><LinearRing><coordinates>${M(i,o)}</coordinates></LinearRing></outerBoundaryIs>${e}</Polygon>`}function L(n,o){switch(n==null?void 0:n.type){case"Point":return`<Point><coordinates>${M([n.coordinates])}</coordinates></Point>`;case"LineString":return`<LineString><tessellate>1</tessellate><coordinates>${M(n.coordinates)}</coordinates></LineString>`;case"Polygon":return x(n.coordinates,o);case"MultiPoint":return`<MultiGeometry>${n.coordinates.map(l=>L({type:"Point",coordinates:l})).join("")}</MultiGeometry>`;case"MultiLineString":return`<MultiGeometry>${n.coordinates.map(l=>L({type:"LineString",coordinates:l})).join("")}</MultiGeometry>`;case"MultiPolygon":return`<MultiGeometry>${n.coordinates.map(l=>x(l,o)).join("")}</MultiGeometry>`;default:return""}}function R(n=[],{photoHref:o=null}={}){return n=n.filter(i=>{var t;return!["trunk","top"].includes((t=i==null?void 0:i.properties)==null?void 0:t.part)}),n.length?`    <Folder>
      <name>Mission overlay</name>
${n.map(i=>{var h;const t=i.properties||{},e=t.kind||"other",s=G[e]||{line:"ffffa646",poly:"40ffa646"},a=Number(t.heightM)>0?Number(t.heightM):null,$=I.has(e)&&a!=null&&/Polygon/.test((h=i.geometry)==null?void 0:h.type)?a:null,y=L(i.geometry,$);if(!y)return"";const f=t.description||"",c=[].concat(t.photo||t.photos?(o==null?void 0:o(i))??[]:[]).filter(Boolean),g=c.length?`<![CDATA[${c.map(p=>`<img src="${p.replace(/"/g,"")}" width="480"/>`).join("<br/>")}<br/>${m(f)}${t.photoDate?`<br/>${m(t.photoDate)}`:""}]]>`:m(f),P=Number(t.baseM)>0?Number(t.baseM):"",r=[["kind",e],["heightM",a??""],["baseM",P],["part",t.part||""]].filter(([,p])=>p!=="").map(([p,d])=>`<Data name="${p}"><value>${m(d)}</value></Data>`).join("");return`      <Placemark>
        <name>${m(t.name||"")}</name>
        <description>${g}</description>
        <Style><LineStyle><color>${s.line}</color><width>${s.width??1.5}</width></LineStyle><PolyStyle><color>${s.poly}</color></PolyStyle></Style>
        <ExtendedData>${r}</ExtendedData>
        ${y}
      </Placemark>`}).filter(Boolean).join(`
`)}
    </Folder>`:""}function F(n=[]){const o=n.filter(t=>{var e;return/^fpv-/.test(((e=t==null?void 0:t.properties)==null?void 0:e.kind)??"")});if(!o.length)return"";const l=o.filter(t=>t.properties.kind==="fpv-zone").length||1;return`    <Folder>
      <name>FPV flight envelope</name>
${o.map(t=>{const e=t.properties,s=L(t.geometry);if(!s)return"";let a="<Style><IconStyle><color>ffffa646</color></IconStyle></Style>";e.kind==="fpv-zone"?a=`<Style><LineStyle><color>ffffa646</color><width>1</width></LineStyle><PolyStyle><color>${Math.round(112-72*(e.band??0)/Math.max(1,l-1)).toString(16).padStart(2,"0")}ffa646</color><outline>0</outline></PolyStyle></Style>`:e.kind==="fpv-tight"?a="<Style><LineStyle><color>e6ffffff</color><width>2</width></LineStyle><PolyStyle><color>26ffffff</color><outline>1</outline></PolyStyle></Style>":e.kind==="fpv-shadow"?a="<Style><LineStyle><color>ff79d4ff</color><width>1</width></LineStyle><PolyStyle><color>5579d4ff</color><outline>0</outline></PolyStyle></Style>":e.kind==="fpv-limit"&&(a="<Style><LineStyle><color>ffffffff</color><width>2</width></LineStyle></Style>");const $=[["kind",e.kind],["bandM",e.bandM??""],["pct",e.pct??""],["robustPct",e.robustPct??""],["reserveDb",e.reserveDb??""],["reachedKm2",e.reachedKm2??""],["outsideAoiKm2",e.outsideAoiKm2??""],["maxReachM",e.maxReachM??""],["links",e.links??""],["antennaM",e.antennaM??""],["roofM",e.roofM??""]].filter(([,f])=>f!==""&&f!=null).map(([f,c])=>`<Data name="${f}"><value>${m(c)}</value></Data>`).join(""),y=e.kind==="fpv-zone"&&e.pct!=null?`${e.links} close at ${e.bandM} m AGL · ${e.pct} % of the area${e.robustPct!=null?` · ${e.robustPct} % robust`:""}${e.reachedKm2!=null?` · ${e.reachedKm2} km² reached`:""}`:e.kind==="fpv-tight"?`${e.links} close at ${e.bandM} m AGL but with less than ${e.reserveDb} dB margin`:"";return`      <Placemark>
        <name>${m(e.name||"")}</name>
        <description>${m(y)}</description>
        ${a}
        <ExtendedData>${$}</ExtendedData>
        ${s}
      </Placemark>`}).filter(Boolean).join(`
`)}
    </Folder>`}function K({sites:n=[],waypoints:o=[],points:l=[],route:i=[],aoi:t=null,bounds:e=null,missionName:s="GroundLink mission",mastHeightM:a=null,overlay:$=[],photoHref:y=null,fpv:f=[]}={}){const c=[],g=R($,{photoHref:y});g&&c.push(g);const P=F(f);P&&c.push(P);for(const r of n){const h=r.label||r.name||"Site",p=r.txHeightM??a,d=(r.elevM!=null?`Elevation ${Math.round(r.elevM)} m`:"Comms site")+(p!=null?` · mast ${Math.round(p)} m`:"");c.push(b(h,r.lng,r.lat,{description:d,alt:p??void 0,extrude:p!=null}))}for(const r of o)c.push(b(r.name||"Waypoint",r.lng,r.lat,{alt:r.altM,description:"Waypoint"}));for(const r of l)c.push(b(r.name||r.label||"Point",r.lng,r.lat,{description:"Demand point"}));if(Array.isArray(i)&&i.length>=2){const r=i.map(h=>`${u(h.lng)},${u(h.lat)}`).join(" ");c.push(`    <Placemark>
      <name>Route</name>
      <Style><LineStyle><color>ffffa646</color><width>3</width></LineStyle></Style>
      <LineString><tessellate>1</tessellate><coordinates>${r}</coordinates></LineString>
    </Placemark>`)}if(t&&Array.isArray(t.ring)&&t.ring.length>=3){const r=t.type==="radius"&&Number.isFinite(t.radiusM)?`Circular AOI — radius ${Math.round(t.radiusM)} m`:"Area of interest";c.push(`    <Placemark>
      <name>Area of interest</name>
      <description>${m(r)}</description>
      <Style><LineStyle><color>ffc2e634</color><width>2</width></LineStyle><PolyStyle><fill>0</fill></PolyStyle></Style>
      <Polygon><outerBoundaryIs><LinearRing><coordinates>${A(t.ring)}</coordinates></LinearRing></outerBoundaryIs></Polygon>
    </Placemark>`)}return e&&c.push(`    <Placemark>
      <name>Coverage extent</name>
      <Style><LineStyle><color>ff7ad4ff</color><width>2</width></LineStyle><PolyStyle><fill>0</fill></PolyStyle></Style>
      <Polygon><outerBoundaryIs><LinearRing><coordinates>${j(e)}</coordinates></LinearRing></outerBoundaryIs></Polygon>
    </Placemark>`),`<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${m(s)}</name>
${c.join(`
`)}
  </Document>
</kml>`}function N(n,o,l="RF Coverage"){return`<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <GroundOverlay>
      <name>${m(l)}</name>
      <Icon><href>${m(n)}</href></Icon>
      <LatLonBox>
        <north>${u(o.north)}</north>
        <south>${u(o.south)}</south>
        <east>${u(o.east)}</east>
        <west>${u(o.west)}</west>
      </LatLonBox>
    </GroundOverlay>
  </Document>
</kml>`}async function z(n){var h,p;const{overlayPng:o,bounds:l,sites:i,waypoints:t,points:e,route:s,aoi:a,missionName:$,overlay:y=[]}=n,f=new Map;let c=0;for(const d of y){const S=[(h=d==null?void 0:d.properties)==null?void 0:h.photo,...Array.isArray((p=d==null?void 0:d.properties)==null?void 0:p.photos)?d.properties.photos:[]].filter(Boolean),w=S.map(k=>/^data:image\/(jpeg|png|webp);base64,/.exec(k)).map((k,D)=>k&&{name:`files/photo-${c+=1}.${k[1]==="jpeg"?"jpg":k[1]}`,url:S[D]}).filter(Boolean);w.length&&f.set(d,w)}const g=d=>(f.get(d)??[]).map(S=>S.name),r=[{name:"doc.kml",data:n.kml||K({sites:i,waypoints:t,points:e,route:s,aoi:a,bounds:l,missionName:$,mastHeightM:n.mastHeightM??null,overlay:y,photoHref:g,fpv:n.fpv??[]})}];for(const d of f.values())for(const{name:S,url:w}of d)r.push({name:S,data:v(w)});return o&&l&&(r.push({name:"overlay.png",data:v(o)}),r.push({name:"overlay.kml",data:N("overlay.png",l)})),B(r)}export{N as buildGroundOverlayKml,K as buildKml,z as buildKmz,F as fpvFolder,R as overlayFolder};
