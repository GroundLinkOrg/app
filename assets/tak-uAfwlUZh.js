import{uuid as k,dataUrlToBytes as P,makeZip as C}from"./zip-DVtrFNzF.js";import{buildKml as M,buildGroundOverlayKml as $}from"./kml-CGIY26C3.js";function m(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function h(e,o,a){const n=a.map(t=>`    <Content ignore="false" zipEntry="${m(t)}"/>`).join(`
`);return`<?xml version="1.0" encoding="UTF-8"?>
<MissionPackageManifest version="2">
  <Configuration>
    <Parameter name="uid" value="${m(e)}"/>
    <Parameter name="name" value="${m(o)}"/>
    <Parameter name="onReceiveImport" value="true"/>
    <Parameter name="onReceiveDelete" value="false"/>
  </Configuration>
  <Contents>
${n}
  </Contents>
</MissionPackageManifest>`}async function x({sites:e=[],waypoints:o=[],overlayPng:a,bounds:n,missionName:t="GroundLink mission",overlay:p=[],mastHeightM:g=null,fpv:d=[]}={}){const l=k(),s=`${l}.kml`,v=p.filter(i=>{var u;return((u=i==null?void 0:i.properties)==null?void 0:u.kind)!=="tree"}),f=M({sites:e,waypoints:o,bounds:n,missionName:t,overlay:v,mastHeightM:g,fpv:d}),c=[s],r=[{name:s,data:f}];return a&&n&&(r.push({name:"coverage.png",data:P(a)}),r.push({name:"coverage.kml",data:$("coverage.png",n)}),c.push("coverage.kml")),r.push({name:"MANIFEST/manifest.xml",data:h(l,t,c)}),C(r)}export{x as buildTakPackage};
