import{dataUrlToBytes as b,makeZip as B}from"./zip-DVtrFNzF.js";function m(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const d=n=>Number.isFinite(Number(n))?Number(n):0;function v(n,t,l,{description:i,alt:e,extrude:o=!1}={}){const a=i?`
      <description>${m(i)}</description>`:"",u=e!=null&&Number.isFinite(e),$=u?`,${d(e)}`:"",y=u&&o?"<altitudeMode>relativeToGround</altitudeMode><extrude>1</extrude>":"";return`    <Placemark>
      <name>${m(n)}</name>${a}
      <Point>${y}<coordinates>${d(t)},${d(l)}${$}</coordinates></Point>
    </Placemark>`}function D(n){const{west:t,south:l,east:i,north:e}=n;return[[t,l],[i,l],[i,e],[t,e],[t,l]].map(([o,a])=>`${d(o)},${d(a)}`).join(" ")}function G(n){const t=n.map(([l,i])=>`${d(l)},${d(i)}`);return t[0]!==t[t.length-1]&&t.push(t[0]),t.join(" ")}const I={building:{line:"ffd6e3e8",poly:"f0d6e3e8"},tank:{line:"ffd6e3e8",poly:"f0d6e3e8"},wall:{line:"ffd6e3e8",poly:"f0d6e3e8"},tower:{line:"ffc2e634",poly:"f0c2e634"},tree:{line:"ff3a7a4f",poly:"e03a7a4f"},road:{line:"ffd8eaf1",poly:"00000000",width:3},water:{line:"ffdcb77f",poly:"80dcb77f",width:3},boundary:{line:"fff5f4f4",poly:"00000000",width:2},airstrip:{line:"ffc2d2d8",poly:"a0c2d2d8"},helipad:{line:"ffc2d2d8",poly:"a0c2d2d8"},post:{line:"ffffa646",poly:"60ffa646"}},A=new Set(["building","tank","wall","tower","tree"]),M=(n,t)=>n.map(([l,i])=>`${d(l)},${d(i)}${t!=null?`,${d(t)}`:""}`).join(" ");function x(n,t){const l=t!=null?"<extrude>1</extrude><altitudeMode>relativeToGround</altitudeMode>":"<tessellate>1</tessellate>",[i,...e]=n,o=e.map(a=>`<innerBoundaryIs><LinearRing><coordinates>${M(a,t)}</coordinates></LinearRing></innerBoundaryIs>`).join("");return`<Polygon>${l}<outerBoundaryIs><LinearRing><coordinates>${M(i,t)}</coordinates></LinearRing></outerBoundaryIs>${o}</Polygon>`}function L(n,t){switch(n==null?void 0:n.type){case"Point":return`<Point><coordinates>${M([n.coordinates])}</coordinates></Point>`;case"LineString":return`<LineString><tessellate>1</tessellate><coordinates>${M(n.coordinates)}</coordinates></LineString>`;case"Polygon":return x(n.coordinates,t);case"MultiPoint":return`<MultiGeometry>${n.coordinates.map(l=>L({type:"Point",coordinates:l})).join("")}</MultiGeometry>`;case"MultiLineString":return`<MultiGeometry>${n.coordinates.map(l=>L({type:"LineString",coordinates:l})).join("")}</MultiGeometry>`;case"MultiPolygon":return`<MultiGeometry>${n.coordinates.map(l=>x(l,t)).join("")}</MultiGeometry>`;default:return""}}function F(n=[],{photoHref:t=null}={}){return n=n.filter(i=>{var e;return!["trunk","top"].includes((e=i==null?void 0:i.properties)==null?void 0:e.part)}),n.length?`    <Folder>
      <name>Mission overlay</name>
${n.map(i=>{var h;const e=i.properties||{},o=e.kind||"other",a=I[o]||{line:"ffffa646",poly:"40ffa646"},u=Number(e.heightM)>0?Number(e.heightM):null,$=A.has(o)&&u!=null&&/Polygon/.test((h=i.geometry)==null?void 0:h.type)?u:null,y=L(i.geometry,$);if(!y)return"";const p=e.description||"",s=[].concat(e.photo||e.photos?(t==null?void 0:t(i))??[]:[]).filter(Boolean),g=s.length?`<![CDATA[${s.map(f=>`<img src="${f.replace(/"/g,"")}" width="480"/>`).join("<br/>")}<br/>${m(p)}${e.photoDate?`<br/>${m(e.photoDate)}`:""}]]>`:m(p),k=Number(e.baseM)>0?Number(e.baseM):"",r=[["kind",o],["heightM",u??""],["baseM",k],["part",e.part||""]].filter(([,f])=>f!=="").map(([f,c])=>`<Data name="${f}"><value>${m(c)}</value></Data>`).join("");return`      <Placemark>
        <name>${m(e.name||"")}</name>
        <description>${g}</description>
        <Style><LineStyle><color>${a.line}</color><width>${a.width??1.5}</width></LineStyle><PolyStyle><color>${a.poly}</color></PolyStyle></Style>
        <ExtendedData>${r}</ExtendedData>
        ${y}
      </Placemark>`}).filter(Boolean).join(`
`)}
    </Folder>`:""}function R(n=[]){const t=n.filter(e=>{var o;return/^fpv-/.test(((o=e==null?void 0:e.properties)==null?void 0:o.kind)??"")});if(!t.length)return"";const l=t.filter(e=>e.properties.kind==="fpv-zone").length||1;return`    <Folder>
      <name>FPV flight envelope</name>
${t.map(e=>{const o=e.properties,a=L(e.geometry);if(!a)return"";let u="<Style><IconStyle><color>ffffa646</color></IconStyle></Style>";o.kind==="fpv-zone"?u=`<Style><LineStyle><color>ffffa646</color><width>1</width></LineStyle><PolyStyle><color>${Math.round(112-72*(o.band??0)/Math.max(1,l-1)).toString(16).padStart(2,"0")}ffa646</color><outline>0</outline></PolyStyle></Style>`:o.kind==="fpv-shadow"&&(u="<Style><LineStyle><color>ff79d4ff</color><width>1</width></LineStyle><PolyStyle><color>5579d4ff</color><outline>0</outline></PolyStyle></Style>");const $=[["kind",o.kind],["bandM",o.bandM??""],["pct",o.pct??""],["links",o.links??""],["antennaM",o.antennaM??""]].filter(([,p])=>p!==""&&p!=null).map(([p,s])=>`<Data name="${p}"><value>${m(s)}</value></Data>`).join(""),y=o.kind==="fpv-zone"&&o.pct!=null?`${o.links} close at ${o.bandM} m AGL · ${o.pct} % of the area`:"";return`      <Placemark>
        <name>${m(o.name||"")}</name>
        <description>${m(y)}</description>
        ${u}
        <ExtendedData>${$}</ExtendedData>
        ${a}
      </Placemark>`}).filter(Boolean).join(`
`)}
    </Folder>`}function N({sites:n=[],waypoints:t=[],points:l=[],route:i=[],aoi:e=null,bounds:o=null,missionName:a="GroundLink mission",mastHeightM:u=null,overlay:$=[],photoHref:y=null,fpv:p=[]}={}){const s=[],g=F($,{photoHref:y});g&&s.push(g);const k=R(p);k&&s.push(k);for(const r of n){const h=r.label||r.name||"Site",f=r.txHeightM??u,c=(r.elevM!=null?`Elevation ${Math.round(r.elevM)} m`:"Comms site")+(f!=null?` · mast ${Math.round(f)} m`:"");s.push(v(h,r.lng,r.lat,{description:c,alt:f??void 0,extrude:f!=null}))}for(const r of t)s.push(v(r.name||"Waypoint",r.lng,r.lat,{alt:r.altM,description:"Waypoint"}));for(const r of l)s.push(v(r.name||r.label||"Point",r.lng,r.lat,{description:"Demand point"}));if(Array.isArray(i)&&i.length>=2){const r=i.map(h=>`${d(h.lng)},${d(h.lat)}`).join(" ");s.push(`    <Placemark>
      <name>Route</name>
      <Style><LineStyle><color>ffffa646</color><width>3</width></LineStyle></Style>
      <LineString><tessellate>1</tessellate><coordinates>${r}</coordinates></LineString>
    </Placemark>`)}if(e&&Array.isArray(e.ring)&&e.ring.length>=3){const r=e.type==="radius"&&Number.isFinite(e.radiusM)?`Circular AOI — radius ${Math.round(e.radiusM)} m`:"Area of interest";s.push(`    <Placemark>
      <name>Area of interest</name>
      <description>${m(r)}</description>
      <Style><LineStyle><color>ffc2e634</color><width>2</width></LineStyle><PolyStyle><fill>0</fill></PolyStyle></Style>
      <Polygon><outerBoundaryIs><LinearRing><coordinates>${G(e.ring)}</coordinates></LinearRing></outerBoundaryIs></Polygon>
    </Placemark>`)}return o&&s.push(`    <Placemark>
      <name>Coverage extent</name>
      <Style><LineStyle><color>ff7ad4ff</color><width>2</width></LineStyle><PolyStyle><fill>0</fill></PolyStyle></Style>
      <Polygon><outerBoundaryIs><LinearRing><coordinates>${D(o)}</coordinates></LinearRing></outerBoundaryIs></Polygon>
    </Placemark>`),`<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${m(a)}</name>
${s.join(`
`)}
  </Document>
</kml>`}function T(n,t,l="RF Coverage"){return`<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <GroundOverlay>
      <name>${m(l)}</name>
      <Icon><href>${m(n)}</href></Icon>
      <LatLonBox>
        <north>${d(t.north)}</north>
        <south>${d(t.south)}</south>
        <east>${d(t.east)}</east>
        <west>${d(t.west)}</west>
      </LatLonBox>
    </GroundOverlay>
  </Document>
</kml>`}async function E(n){var h,f;const{overlayPng:t,bounds:l,sites:i,waypoints:e,points:o,route:a,aoi:u,missionName:$,overlay:y=[]}=n,p=new Map;let s=0;for(const c of y){const S=[(h=c==null?void 0:c.properties)==null?void 0:h.photo,...Array.isArray((f=c==null?void 0:c.properties)==null?void 0:f.photos)?c.properties.photos:[]].filter(Boolean),w=S.map(P=>/^data:image\/(jpeg|png|webp);base64,/.exec(P)).map((P,j)=>P&&{name:`files/photo-${s+=1}.${P[1]==="jpeg"?"jpg":P[1]}`,url:S[j]}).filter(Boolean);w.length&&p.set(c,w)}const g=c=>(p.get(c)??[]).map(S=>S.name),r=[{name:"doc.kml",data:n.kml||N({sites:i,waypoints:e,points:o,route:a,aoi:u,bounds:l,missionName:$,mastHeightM:n.mastHeightM??null,overlay:y,photoHref:g,fpv:n.fpv??[]})}];for(const c of p.values())for(const{name:S,url:w}of c)r.push({name:S,data:b(w)});return t&&l&&(r.push({name:"overlay.png",data:b(t)}),r.push({name:"overlay.kml",data:T("overlay.png",l)})),B(r)}export{T as buildGroundOverlayKml,N as buildKml,E as buildKmz,R as fpvFolder,F as overlayFolder};
