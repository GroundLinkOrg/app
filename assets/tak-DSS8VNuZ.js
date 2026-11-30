import{uuid as h,dataUrlToBytes as P,makeZip as C}from"./zip-DVtrFNzF.js";import{buildKml as M,buildGroundOverlayKml as $}from"./kml-33GK6LCo.js";function c(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function y(a,m,o){const n=o.map(i=>`    <Content ignore="false" zipEntry="${c(i)}"/>`).join(`
`);return`<?xml version="1.0" encoding="UTF-8"?>
<MissionPackageManifest version="2">
  <Configuration>
    <Parameter name="uid" value="${c(a)}"/>
    <Parameter name="name" value="${c(m)}"/>
    <Parameter name="onReceiveImport" value="true"/>
    <Parameter name="onReceiveDelete" value="false"/>
  </Configuration>
  <Contents>
${n}
  </Contents>
</MissionPackageManifest>`}async function K({sites:a=[],waypoints:m=[],overlayPng:o,bounds:n,missionName:i="GroundLink mission",overlay:p=[],mastHeightM:g=null,fpv:d=[],extraFiles:f=[]}={}){const l=h(),u=`${l}.kml`,v=p.filter(e=>{var r;return((r=e==null?void 0:e.properties)==null?void 0:r.kind)!=="tree"}),k=M({sites:a,waypoints:m,bounds:n,missionName:i,overlay:v,mastHeightM:g,fpv:d}),s=[u],t=[{name:u,data:k}];o&&n&&(t.push({name:"coverage.png",data:P(o)}),t.push({name:"coverage.kml",data:$("coverage.png",n)}),s.push("coverage.kml"));for(const e of f){if(!(e!=null&&e.name)||!e.data)continue;const r=String(e.name).replace(/[^A-Za-z0-9._-]+/g,"_");t.push({name:r,data:e.data}),s.push(r)}return t.push({name:"MANIFEST/manifest.xml",data:y(l,i,s)}),C(t)}export{K as buildTakPackage};
