import{r as p,j as c,d as $,e as te}from"./r3f-ClOeJsT9.js";import{a$ as Pe,ab as W,n as Te,c as R,au as He,v as Re,aV as ue,a0 as Fe,b1 as pe,bg as me,aZ as ge,m as he,a5 as ve,aW as Le}from"./three-BvskWl0z.js";import{A as Oe,u as je,a as j,i as B,G as Ge,P as K,b as A,c as Y,F as oe,l as ze,f as Me,d as ke,n as Ce,D as Ie,p as De}from"./boot-DX7unjbL.js";import{t as Ne,h as Ue,a as O,b as xe,p as we,c as ye,d as Ve,S as Xe,u as We,e as Ze,W as $e}from"./Character-Cj0DCcKX.js";import"./index-DWLJw4k6.js";const Be=.05;let D=null;function Ke(e){if(D?.from===e)return D.model;const t=e.clone(!0);return t.traverse(n=>{const o=n;if(!o.isMesh)return;o.castShadow=!1,o.receiveShadow=!0,o.frustumCulled=!1,o.geometry.getAttribute("normal")||o.geometry.computeVertexNormals();const s=o.material;o.material=new Pe({map:s.map??null,emissive:"#ffffff",emissiveMap:s.map??null,emissiveIntensity:Be})}),D={from:e,model:t},t}function Ye(e,t){const n=p.useMemo(()=>Ne(t),[t]);return p.useLayoutEffect(()=>Ue(e,O(t).bone,n),[e,t,n]),n}function Je({holder:e,scale:t}){const{scene:n}=je(xe());return p.useLayoutEffect(()=>{const o=Ke(n).clone(!0);return o.scale.setScalar(t),e.add(o),()=>{e.remove(o)}},[n,e,t]),null}function qe({holder:e,character:t}){const n=O(t);return n.bone!=="handL"?null:c.jsx(Oe,{fallback:null,children:c.jsx(p.Suspense,{fallback:null,children:c.jsx(Je,{holder:e,scale:n.scale})})})}const ne=1.3,se=.28,Qe=1,ae=.1,et=.7,tt=4.5,ot=7.5,nt=6,st=14,at=6,it=3,rt=.4,lt=.8,ct=()=>({x:0,y:0,z:0,yaw:0,speed:0,out:!1,trail:[],walked:0,at:0,pace:0,lead:0,his:0,sideX:0,sideZ:0,started:!1,lastX:0,lastY:0,lastZ:0});function Ee(e){e.started=!1,e.out=!1,e.trail.length=0,e.speed=0,e.pace=0,e.lead=0,e.his=0}const ft=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2;function ie(e,t,n){const o=e.length/4;let s=0;for(;s+2<o&&e[(s+1)*4+3]<t;)s++;const i=s*4,f=Math.min(o-1,s+1)*4,a=e[f+3]-e[i+3],r=a>1e-6?Math.min(1,Math.max(0,(t-e[i+3])/a)):0;n[0]=e[i]+(e[f]-e[i])*r,n[1]=e[i+1]+(e[f+1]-e[i+1])*r,n[2]=e[i+2]+(e[f+2]-e[i+2])*r;const d=e[f]-e[i],u=e[f+2]-e[i+2],l=Math.hypot(d,u);n[3]=l>1e-6?d/l:0,n[4]=l>1e-6?u/l:0}const v=[0,0,0,0,0];function dt(e,t,n,o,s){if(![t,n,o,s].every(Number.isFinite))return;(!e.started||Math.hypot(t-e.lastX,n-e.lastY,o-e.lastZ)>it)&&(Ee(e),e.started=!0,e.trail.push(t,n,o,0),e.walked=0,e.at=0,e.x=t,e.y=n,e.z=o),e.lastX=t,e.lastY=n,e.lastZ=o;const i=e.trail;let f=i.length-4;const a=Math.hypot(t-i[f],o-i[f+2]);a>=ae&&(e.walked+=a,i.push(t,n,o,e.walked),f+=4);const r=e.walked+(a>=ae?0:a);s>0&&(e.lead+=(Math.max(0,r-e.his)/s-e.lead)*(1-Math.exp(-s*5))),e.his=r,ie(i,e.at,v);for(let g=f;g>=0&&i[g+3]>e.at+.6;g-=4)if(Math.hypot(i[g]-v[0],i[g+2]-v[2])<rt&&Math.abs(i[g+1]-v[1])<.5){e.at=i[g+3];break}const d=r-ne,u=e.out&&Math.hypot(t-e.x,o-e.z)<ne*lt,l=d>e.at&&!u?Math.min(ot,e.lead*et+(d-e.at)*tt):0;e.pace+=Math.min(nt*s,Math.max(-9*s,l-e.pace)),d>e.at?e.at=Math.min(d,e.at+e.pace*s):e.pace=0;let m=0;for(;m+8<i.length&&i[m+4+3]<e.at;)m+=4;if(m>0&&i.splice(0,m),ie(i,e.at,v),v[3]!==0||v[4]!==0){const g=e.sideX===0&&e.sideZ===0?1:1-Math.exp(-s*6*Math.min(1,e.pace));e.sideX+=(v[4]-e.sideX)*g,e.sideZ+=(-v[3]-e.sideZ)*g}const M=v[0]+e.sideX*se,w=v[1],x=v[2]+e.sideZ*se;if(!e.out){e.x=M,e.y=w,e.z=x,e.speed=0,(v[3]!==0||v[4]!==0)&&(e.yaw=Math.atan2(-v[3],-v[4])),e.out=r>=Qe;return}if(s<=0)return;const y=1-Math.exp(-s*st),b=(M-e.x)*y,h=(x-e.z)*y;e.x+=b,e.y+=(w-e.y)*y,e.z+=h;const E=Math.hypot(b,h)/s;if(e.speed+=(E-e.speed)*(1-Math.exp(-s*12)),e.speed<.03&&(e.speed=0),E>.25){const g=ft(Math.atan2(-b,-h)-e.yaw);e.yaw+=Math.sign(g)*Math.min(Math.abs(g),at*s)}}const ut=14,re=.6,pt=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2;function mt({pid:e}){const t=p.useRef(null),n=p.useMemo(ct,[]),o=p.useMemo(()=>({speed:0,lean:-.03,sink:0,tremble:!1,yaw:0,look:void 0}),[]),s=p.useMemo(()=>()=>o,[o]);return $(({camera:i},f)=>{const a=t.current,r=j.getState().peers?.find(w=>w.player.pid===e)?.player;if(!a)return;if(!r||r.hidingSpotId!==null){a.visible=!1,Ee(n);return}const[d,u,l]=B(r.prevPosition,r.position);if(dt(n,d,u-K,l,Math.min(Math.max(f,0),.05)),a.visible=n.out,!n.out)return;a.position.set(n.x,n.y,n.z),a.rotation.y=n.yaw,o.speed=n.speed,o.lean=n.speed>5?-.12:-.03,o.yaw=n.yaw;const m=i.position.x-n.x,M=i.position.z-n.z;o.look=Math.hypot(m,M)<ut?[W.clamp(pt(Math.atan2(-m,-M)-n.yaw),-re,re),0]:void 0}),c.jsx("group",{ref:t,visible:!1,children:c.jsx(Ge,{name:"wolf",fallback:null,glide:s,stride:.55})})}const gt=.8,le=.25,ht=e=>({slots:Array.from({length:e},()=>({pid:-1,level:0})),before:new Set}),P=[];function vt(e,t,n){const{slots:o,before:s}=e;P.length=0;for(const a of t)P.push({pid:a.pid,rank:o.some(r=>r.pid===a.pid)?a.away*gt:a.away});P.sort((a,r)=>a.rank-r.rank||a.pid-r.pid);const i=Math.min(o.length,P.length),f=a=>{for(let r=0;r<i;r++)if(P[r].pid===a)return!0;return!1};for(const a of o)a.pid<0||(f(a.pid)?a.level=Math.min(1,a.level+n/le):t.some(r=>r.pid===a.pid)?a.level=Math.max(0,a.level-n/le):a.level=0,a.level<=0&&(a.pid=-1));for(let a=0;a<i;a++){const r=P[a].pid;if(o.some(u=>u.pid===r))continue;const d=o.find(u=>u.pid<0);d&&(d.pid=r,d.level=s.has(r)?0:1)}s.clear();for(const a of t)s.add(a.pid)}const Ut=!1,N=12,Mt=2.6,be=.4,xt=42,wt=55,_=oe.find(e=>e.id==="warm")?.value??oe[0].value,yt=.8,Et=1/1.78,ce=.2,fe=.42,L=new Map;let Z=0;const bt=3,_t=e=>Y(A.getState().members.find(t=>t.pid===e)?.character),At=e=>j.getState().peers?.find(t=>t.player.pid===e)?.player,St=`
#include <common>
#include <fog_pars_vertex>
attribute float along;
varying float vAlong;
varying vec3 vNormalV;
varying vec3 vViewDir;
void main() {
  vAlong = along;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vNormalV = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Pt=`
#include <common>
#include <fog_pars_fragment>
uniform vec3 color;
uniform float strength;
varying float vAlong;
varying vec3 vNormalV;
varying vec3 vViewDir;
void main() {
  float facing = abs(dot(normalize(vNormalV), normalize(vViewDir)));
  float a = strength * pow(1.0 - vAlong, 1.8) * facing * facing;
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      a *= exp(-fogDensity * vFogDepth * ${be.toFixed(2)});
    #else
      a *= 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
    #endif
  #endif
  gl_FragColor = vec4(color * a, a);
}`,Tt=`
#include <common>
#include <fog_pars_vertex>
uniform float size;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mvPosition.xy += position.xy * size;
  // (Drawn a hand's breadth nearer than it is: it sits in the glass of a torch, whose rim must not cut into it.)
  mvPosition.z += 0.06;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Ht=`
#include <common>
#include <fog_pars_fragment>
uniform vec3 color;
uniform float strength;
varying vec2 vUv;
void main() {
  vec2 d = vUv * 2.0 - 1.0;
  float r2 = dot(d, d);
  float core = exp(-r2 * 22.0);
  float a = strength * (core + 0.28 * exp(-r2 * 4.5)) * (1.0 - smoothstep(0.7, 1.0, r2));
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      a *= exp(-fogDensity * vFogDepth * ${be.toFixed(2)});
    #endif
  #endif
  a *= 1.0 - smoothstep(${xt.toFixed(1)}, ${wt.toFixed(1)}, vFogDepth);
  gl_FragColor = vec4(mix(color, vec3(1.0), core) * a, a);
}`;function Rt(){const e=new He(Mt,N,24,6,!0);e.translate(0,-N/2,0),e.rotateX(-Math.PI/2);const t=e.getAttribute("position"),n=new Float32Array(t.count);for(let i=0;i<t.count;i++)n[i]=Math.min(1,Math.max(0,-t.getZ(i)/N));e.setAttribute("along",new Re(n,1));const o=new ue({vertexShader:St,fragmentShader:Pt,uniforms:me.merge([ge.fog,{color:{value:new he(_.color)},strength:{value:.09}}]),transparent:!0,depthWrite:!1,blending:pe,side:Fe,fog:!0}),s=new ve(e,o);return s.frustumCulled=!1,s.renderOrder=2,s}function Ft(){const e=new ue({vertexShader:Tt,fragmentShader:Ht,uniforms:me.merge([ge.fog,{color:{value:new he(_.color)},strength:{value:0},size:{value:.3}}]),transparent:!0,depthWrite:!1,blending:pe,fog:!0}),t=new ve(new Le(1,1),e);return t.frustumCulled=!1,t.renderOrder=3,t}const Lt=.7,Ot=1.7,U=new R,V=new R,F=new R,jt={};function de({pid:e,character:t}){const{object:n,body:o}=We(t,!0),s=ye(t),i=Ye(n,t),f=p.useMemo(Rt,[]),a=p.useMemo(()=>{const x=Ft();return f.add(x),x},[f]);p.useLayoutEffect(()=>(o.holds(Ze(t)),f.position.set(0,0,-O(t).glass),f.visible=!1,i.add(f),()=>{i.remove(f),L.delete(e)}),[o,t,i,f,e]);const r=A(x=>x.members.find(y=>y.pid===e)?.name??""),d=A(x=>x.members.find(y=>y.pid===e)?.outfit)??jt,u=p.useMemo(()=>null,[r]),l=p.useMemo(Ce,[]),m=p.useRef(null),M=p.useRef(null),w=p.useRef(0);return $(({clock:x,camera:y},b)=>{const h=At(e),E=m.current;if(!h||!E||(E.visible=h.hidingSpotId===null&&A.getState().spectating!==e,!E.visible))return;const[g,J,G]=B(h.prevPosition,h.position),[z,k]=h.rotation,T=h.health<=0;E.position.set(g,J-K,G),E.rotation.y=z,w.current+=((T?1:0)-w.current)*(1-Math.exp(-Math.min(b,.05)*6)),M.current&&(M.current.rotation.z=w.current*Math.PI/2,M.current.position.y=w.current*.2),l.x=g,l.z=G,l.yaw=z,l.speed=h.speed,l.dt=b,l.time=x.elapsedTime,l.frozen=T&&w.current>.98,l.work=h.isRepairing||h.revivingPid!==void 0?1:0,l.flee=!1,l.alarm=0;const[_e,Ae]=Me(z),q=6*Math.cos(k);l.look=T?null:[g+_e*q,J+6*Math.sin(k),G+Ae*q];const C=h.flashlightOn&&!T;if(l.torch=C?1:0,l.aim=k,o.update(l),f.visible=C,C){i.updateWorldMatrix(!0,!1);const S=i.matrixWorld.elements;F.set(-S[8],-S[9],-S[10]).normalize(),V.set(S[12],S[13],S[14]).addScaledVector(F,O(t).glass);let H=L.get(e);H||L.set(e,H={at:new R,way:new R,frame:0}),H.at.copy(V),H.way.copy(F),H.frame=Z,U.copy(y.position).sub(V);const I=U.length(),Se=I>.001?F.dot(U)/I:0,Q=W.smoothstep(Se,.6,.95),ee=a.material.uniforms;ee.strength.value=W.lerp(Lt,Ot,Q),ee.size.value=Math.max(.22+.45*Q,I*.03)}u&&(u.visible=!T)}),c.jsxs("group",{ref:m,children:[c.jsx("group",{ref:M,children:c.jsx("primitive",{object:n})}),c.jsx($e,{object:n,character:t,outfit:d}),c.jsx(qe,{holder:i,character:t}),u&&c.jsx("primitive",{object:u,position:[0,s+.27,0]})]})}function Gt({count:e}){const t=p.useMemo(()=>Array.from({length:e},()=>{const s=new Te(_.color,0,_.distance,_.angle,_.penumbra,_.decay);return s.castShadow=!1,s}),[e]),n=p.useMemo(()=>ht(e),[e]),o=p.useMemo(()=>[],[]);return $(({camera:s},i)=>{Z++,o.length=0;const f=A.getState().spectating;for(const a of j.getState().peers??[]){const r=a.player,d=r.pid;if(d===void 0||d===f||!r.flashlightOn||r.health<=0||r.hidingSpotId!==null)continue;const[u,l,m]=B(r.prevPosition,r.position);o.push({pid:d,away:Math.hypot(u-s.position.x,l-s.position.y,m-s.position.z),player:r,x:u,feet:l-K,z:m})}vt(n,o,Math.min(Math.max(i,0),.05)),n.slots.forEach((a,r)=>{const d=t[r],u=a.pid<0?void 0:o.find(m=>m.pid===a.pid);if(!u){d.intensity=0;return}const l=L.get(u.pid);if(l&&Z-l.frame<=1)d.position.copy(l.at),d.target.position.copy(l.at).addScaledVector(l.way,10);else{const[m,M]=u.player.rotation,w=Math.cos(m),x=Math.sin(m),[y,b]=Me(m),h=u.x-ce*w-fe*x,E=u.feet+Et*ye(_t(u.pid)),g=u.z+ce*x-fe*w;d.position.set(h,E,g),d.target.position.set(h+y*Math.cos(M)*10,E+Math.sin(M)*10,g+b*Math.cos(M)*10)}d.intensity=_.intensity*yt*ze.lift*a.level})}),c.jsx(c.Fragment,{children:t.map((s,i)=>c.jsxs("group",{children:[c.jsx("primitive",{object:s}),c.jsx("primitive",{object:s.target})]},i))})}class X extends p.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t){console.error(`A night with others: ${this.props.what}`,t)}render(){return this.state.failed?this.props.fallback:this.props.children}}function zt({pid:e}){const t=A(o=>Y(o.members.find(s=>s.pid===e)?.character)),n=c.jsx(X,{fallback:null,what:"one of the others could not be drawn at all.",children:c.jsx(p.Suspense,{fallback:null,children:c.jsx(de,{pid:e,character:Xe})})});return c.jsxs(c.Fragment,{children:[Ve(t)?c.jsx(X,{fallback:n,what:`${t} could not be drawn, so the technician stands in.`,children:c.jsx(p.Suspense,{fallback:null,children:c.jsx(de,{pid:e,character:t})})},t):n,ke(t).wolf&&c.jsx(X,{fallback:null,what:"the hunter's wolf could not be drawn.",children:c.jsx(p.Suspense,{fallback:null,children:c.jsx(mt,{pid:e})})})]})}function Vt(){const e=j(te(o=>(o.peers??[]).map(s=>s.player.pid??0))),t=A(te(o=>o.members.map(s=>Y(s.character))));p.useEffect(()=>{for(const o of new Set(t))we(o)},[t]);const[n]=p.useState(()=>Math.min(bt,Math.max(1,e.length,t.length-1)));return c.jsxs(c.Fragment,{children:[c.jsx(Gt,{count:n}),e.map(o=>c.jsx(zt,{pid:o},o))]})}we(Ie);De(xe());export{Ut as COOP_NAME_TAGS,Vt as RemotePlayers};
