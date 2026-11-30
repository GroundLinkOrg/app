function X(i,b,H){const h=Math.PI/180,C=180/Math.PI,r=i.getTime()/864e5+24405875e-1-2451545,T=((280.46+.9856474*r)%360+360)%360,x=((357.528+.9856003*r)%360+360)%360,L=T+1.915*Math.sin(x*h)+.02*Math.sin(2*x*h),q=23.439-4e-7*r,_=Math.sin(L*h),y=Math.asin(Math.max(-1,Math.min(1,Math.sin(q*h)*_)))*C;let S=Math.atan2(Math.cos(q*h)*_,Math.cos(L*h))*C;S<0&&(S+=360);const p=(((6.697375+.0657098242*r+(i.getUTCHours()+i.getUTCMinutes()/60+i.getUTCSeconds()/3600))%24+24)%24+H/15-S/15+24)%24*15*h,F=b*h,A=y*h,N=Math.sin(F)*Math.sin(A)+Math.cos(F)*Math.cos(A)*Math.cos(p);return 90-Math.asin(Math.max(-1,Math.min(1,N)))*C}const Z=[{band:"3 MHz (90m)",fLow:2.3,fHigh:3.5},{band:"5 MHz (60m)",fLow:4.75,fHigh:5.45},{band:"7 MHz (40m)",fLow:6.8,fHigh:7.3},{band:"10 MHz (30m)",fLow:9.5,fHigh:10.1},{band:"14 MHz (20m)",fLow:13.5,fHigh:14.5},{band:"18 MHz (17m)",fLow:17.9,fHigh:18.2},{band:"21 MHz (15m)",fLow:20.5,fHigh:21.5},{band:"28 MHz (10m)",fLow:27.5,fHigh:29.7}],P={low:30,medium:100,high:180};function K({lat:i,lng:b,dt:H,pathKm:h=0,solarCycle:C="medium"}){const $=X(H,i,b),r=Math.max(0,h),x=63+.728*(P[C]??P.medium),L=4.5+.02*x,q=2.5+.008*x,_=1-.004*Math.abs(i),y=H.getUTCMonth(),S=i>=0?y>=4&&y<=8:y<2||y>9,E=Math.abs(i)<15,p=E?1:S?1.1:.88,F=Math.max(0,Math.cos($*Math.PI/180)),A=(L*F+q*(1-F))*_*p;let N;r<=300?N=1.1:r<=1500?N=1.1+(r-300)/1200*1.9:N=3+r/5e3;const v=Math.min(30,A*N),k=$<90,D=k?Math.max(0,Math.cos($*Math.PI/180)):0,g=k?1.5+.5*D*(x/80)+r/2e3:1,W=.85*v,U=A>g&&r<=500,V=!k,B=Z.map(e=>{let n,o;return e.fHigh<g||e.fLow>=v?(n="no",o=e.fLow>=v?`above MUF (${v.toFixed(1)})`:`below LUF (${g.toFixed(1)})`):e.fLow>g&&e.fHigh<=v?(n="viable",o="within LUF–MUF window"):(n="marginal",o=e.fHigh>v?`upper edge above MUF (${v.toFixed(1)})`:`lower edge near LUF (${g.toFixed(1)})`),{...e,status:n,reason:o}}),I=B.some(e=>e.status!=="no")&&r>300&&v>g;let t;return U&&I?t="both":U?t="nvis":I?t="skywave":t="none",{foF2:A,muf:v,luf:g,ouf:W,nvisViable:U,nightAbsorb:V,mode:t,bands:B,solarZenith:$,season:E?"equatorial":S?"summer":"winter"}}const Y={ssb:"SSB voice",ale:"ALE / data",cw:"CW"},w="http://www.w3.org/2000/svg",G=30;function m(i,b=1){return Number.isFinite(i)?i.toFixed(b):"—"}function R(i){return String(i).padStart(2,"0")}function J(i,{onParamsChange:b,onPredict:H}={}){i.innerHTML=`
    <div class="hf-controls">
      <div class="input-row">
        <label class="field-label" style="flex:1">Date / time (UTC)
          <input class="input input--sm" type="datetime-local" id="hfDatetime" />
        </label>
      </div>
      <div class="input-row">
        <label class="field-label" style="flex:1">Solar cycle
          <select class="input input--sm" id="hfSolarCycle">
            <option value="low">Low — quiet sun</option>
            <option value="medium" selected>Medium</option>
            <option value="high">High — active sun</option>
          </select>
        </label>
        <label class="field-label" style="flex:1">Path
          <div class="input-row">
            <input class="input input--sm" type="number" id="hfPathKm" min="0" max="10000" step="50" value="0" />
            <span class="input-suffix">km</span>
          </div>
        </label>
      </div>
    </div>
    <div class="hf-results" id="hfResults"></div>
    <p class="help">Climatological estimate (planning-grade). NVIS for short/local paths,
    skywave for DX. Set path to 0 for an overhead (NVIS) assessment.</p>
    <div class="hf-circuit" id="hfCircuit">
      <p class="hf-circuit__title">Circuit: 24-hour reliability and best frequency</p>
      <div class="hf-circuit__row">
        <label class="field-label">From
          <select class="input input--sm" id="hfTx"></select>
        </label>
        <label class="field-label">To
          <select class="input input--sm" id="hfRx"></select>
        </label>
      </div>
      <div class="hf-circuit__row">
        <label class="field-label">Power
          <div class="input-row"><input class="input input--sm" type="number" id="hfPowerW" min="1" max="1500" step="1" value="20" /><span class="input-suffix">W</span></div>
        </label>
        <label class="field-label">Service
          <select class="input input--sm" id="hfService">
            <option value="ssb" selected>SSB voice (15 dB)</option>
            <option value="ale">ALE / data (6 dB)</option>
            <option value="cw">CW (3 dB)</option>
          </select>
        </label>
        <label class="field-label">Noise at the receiver
          <select class="input input--sm" id="hfNoise">
            <option value="quiet">Quiet rural</option>
            <option value="rural" selected>Rural</option>
            <option value="residential">Residential</option>
            <option value="city">City</option>
          </select>
        </label>
      </div>
      <div class="hf-circuit__row">
        <button class="btn btn--sm" type="button" id="hfPredictBtn">Predict 24 h</button>
        <span class="help" id="hfCircuitStatus"></span>
      </div>
      <div id="hfCircuitResults"></div>
    </div>
  `;const h=i.querySelector("#hfDatetime"),C=i.querySelector("#hfSolarCycle"),$=i.querySelector("#hfPathKm"),r=i.querySelector("#hfResults"),T=i.querySelector("#hfTx"),x=i.querySelector("#hfRx"),L=i.querySelector("#hfPowerW"),q=i.querySelector("#hfService"),_=i.querySelector("#hfNoise"),y=i.querySelector("#hfPredictBtn"),S=i.querySelector("#hfCircuitStatus"),E=i.querySelector("#hfCircuitResults");let p=[];y.addEventListener("click",()=>H==null?void 0:H(U())),(function(){const e=new Date;h.value=`${e.getFullYear()}-${R(e.getMonth()+1)}-${R(e.getDate())}T${R(e.getHours())}:${R(e.getMinutes())}`})();for(const t of[h,C,$])t.addEventListener("change",()=>b==null?void 0:b()),t.addEventListener("input",()=>b==null?void 0:b());function F(){return{dt:h.value?new Date(h.value):new Date,pathKm:Math.max(0,Number($.value)||0),solarCycle:C.value||"medium"}}function A(t){const e=document.createElementNS(w,"svg");e.setAttribute("class","hf-band-chart"),e.setAttribute("viewBox","0 0 100 40"),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("role","img"),e.setAttribute("aria-label",`Band window: LUF ${m(t.luf)} to MUF ${m(t.muf)} MHz`);const n=d=>Math.max(0,Math.min(100,d/G*100)),o=(d,c,a)=>{if(c<=0)return;const s=document.createElementNS(w,"rect");s.setAttribute("x",d),s.setAttribute("y",8),s.setAttribute("width",c),s.setAttribute("height",20),s.setAttribute("class",a),e.appendChild(s)},f=(d,c)=>{const a=n(d),s=document.createElementNS(w,"line");s.setAttribute("x1",a),s.setAttribute("x2",a),s.setAttribute("y1",4),s.setAttribute("y2",32),s.setAttribute("class","hf-tick"),e.appendChild(s);const M=document.createElementNS(w,"text");M.setAttribute("x",Math.max(2,Math.min(92,a))),M.setAttribute("y",39),M.setAttribute("class","hf-tick-label"),M.textContent=c,e.appendChild(M)},u=n(t.luf),l=n(t.muf);return o(0,u,"hf-zone hf-zone--no"),o(u,Math.max(0,l-u),"hf-zone hf-zone--ok"),o(l,Math.max(0,100-l),"hf-zone hf-zone--no"),f(t.foF2,"foF2"),f(t.ouf,"OWF"),f(t.muf,"MUF"),e}function N(t){return t==="nvis"||t==="both"?"hf-summary-line--nvis":t==="skywave"?"hf-summary-line--skywave":"hf-summary-line--none"}function v(t){return`${{nvis:"NVIS viable",skywave:"Skywave viable",both:"NVIS + skywave",none:"No HF path"}[t.mode]} · OWF ${m(t.ouf)} MHz · MUF ${m(t.muf)} MHz`}function k(t){r.innerHTML="";const e=document.createElement("div");e.className=`hf-summary-line ${N(t.mode)}`,e.textContent=v(t),r.appendChild(e);const n=document.createElement("p");n.className="help hf-sub";const o=t.solarZenith<90?`day (sun ${m(90-t.solarZenith,0)}° up)`:"night";n.textContent=`foF2 ${m(t.foF2)} MHz · LUF ${m(t.luf)} MHz · ${o} · ${t.season}`,r.appendChild(n),r.appendChild(A(t));const f=document.createElement("div");f.className="hf-band-list";for(const u of t.bands){const l=document.createElement("div");l.className="hf-band-row";const d=document.createElement("span");d.className=`hf-band-dot hf-band-dot--${u.status}`;const c=document.createElement("span");c.className="hf-band-name",c.textContent=u.band;const a=document.createElement("span");a.className="hf-band-reason",a.textContent=u.reason,l.append(d,c,a),f.appendChild(l)}r.appendChild(f)}function D(t,e,n,o,f){const u=K({lat:t,lng:e,dt:n,pathKm:o,solarCycle:f});k(u)}const g={low:20,medium:80,high:150};function W(t){p=t.map(n=>({id:n.id,name:n.name||"Site",lat:n.lat,lng:n.lng}));for(const[n,o]of[[T,0],[x,1]]){const f=n.value;n.replaceChildren();for(const u of p){const l=document.createElement("option");l.value=u.id,l.textContent=u.name,n.append(l)}p.some(u=>u.id===f)?n.value=f:p[o]&&(n.value=p[o].id)}const e=p.length>=2;y.disabled=!e,S.textContent=e?"":"Add two sites to predict a circuit."}function U(){const t=F(),e=p.find(o=>o.id===T.value),n=p.find(o=>o.id===x.value);return{tx:e,rx:n,txName:e==null?void 0:e.name,rxName:n==null?void 0:n.name,month:t.dt.getUTCMonth()+1,ssn:g[t.solarCycle]??80,powerW:Math.max(1,Math.min(1500,Number(L.value)||20)),service:q.value,noise:_.value}}function V(t){S.textContent=t}function B(t){y.disabled=t||p.length<2}function O(t){const l=3.8333333333333335,d=50/t.freqsMHz.length,c=document.createElementNS(w,"svg");c.setAttribute("class","hf-heat"),c.setAttribute("viewBox","0 0 100 60"),c.setAttribute("role","img"),c.setAttribute("aria-label",`24-hour reliability by frequency; best ${m(t.day.f)} MHz by day, ${m(t.night.f)} MHz at night`);for(const a of t.hours)a.cells.forEach((s,M)=>{const z=document.createElementNS(w,"rect");z.setAttribute("x",(8+a.utc*l).toFixed(2)),z.setAttribute("y",(3+(t.freqsMHz.length-1-M)*d).toFixed(2)),z.setAttribute("width",l.toFixed(2)),z.setAttribute("height",d.toFixed(2)),z.setAttribute("fill",`color-mix(in srgb, var(--accent) ${Math.round(s.reliability*100)}%, var(--surface))`),s.f===a.best.f&&a.best.reliability>=.1&&z.setAttribute("class","hf-heat__best"),z.append(Object.assign(document.createElementNS(w,"title"),{textContent:`${String(a.utc).padStart(2,"0")}:00 UTC · ${s.f} MHz · ${Math.round(s.reliability*100)} % · SNR ${s.snrDb.toFixed(0)} dB · ${s.mode}`})),c.append(z)});for(const a of[0,6,12,18]){const s=document.createElementNS(w,"text");s.setAttribute("x",(8+a*l+.5).toFixed(2)),s.setAttribute("y",58 .toFixed(2)),s.textContent=`${String(a).padStart(2,"0")}z`,c.append(s)}return t.freqsMHz.forEach((a,s)=>{if(s%4!==0&&s!==t.freqsMHz.length-1)return;const M=document.createElementNS(w,"text");M.setAttribute("x","0.5"),M.setAttribute("y",(3+(t.freqsMHz.length-1-s)*d+d*.8).toFixed(2)),M.textContent=`${a}`,c.append(M)}),c}function I(t,{txName:e,rxName:n}={}){if(E.replaceChildren(),!t)return;const o=document.createElement("p");o.className="hf-circuit__summary",o.textContent=`${e??"A"} → ${n??"B"}: ${m(t.km,0)} km${t.nvis?" (NVIS)":""} · day ${m(t.day.f)} MHz (${Math.round(t.day.reliability*100)} %) · night ${m(t.night.f)} MHz (${Math.round(t.night.reliability*100)} %) · ${t.hops} hop${t.hops>1?"s":""}`,E.append(o,O(t));const f=document.createElement("div");f.className="hf-hours";for(const l of t.hours){const d=document.createElement("div");d.className="hf-hours__cell",d.title=`${String(l.utc).padStart(2,"0")}:00 UTC · MUF ${m(l.mufMHz)} MHz · ${l.best.mode}`;const c=document.createElement("span");c.textContent=`${String(l.utc).padStart(2,"0")}z`;const a=document.createElement("b");a.textContent=m(l.best.f);const s=document.createElement("span");s.textContent=`${Math.round(l.best.reliability*100)} %`,d.append(c,a,s),f.append(d)}const u=document.createElement("p");u.className="hf-circuit__note",u.textContent=`Best frequency per UTC hour (MHz) and its reliability for ${Y[t.service]??t.service}, SSN ${t.ssn}, month ${t.month}. Planning-grade: climatological model, no storms or sporadic E.`,E.append(f,u)}return{update:D,getParams:F,setSites:W,getCircuitParams:U,showCircuit:I,setCircuitStatus:V,setBusy:B}}export{J as createHfPanel};
