import * as T from 'three';import {MeshSurfaceSampler} from 'three/examples/jsm/math/MeshSurfaceSampler.js';import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(900,900);r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;document.body.append(r.domElement);
const env=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.03).texture;
const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.28,clearcoat:1,clearcoatRoughness:.12,...o});
const B=M('#1D4DD3'),W=M('#e9edf5',{roughness:.38}),K=M('#15171c'),S=M('#dfe4ee',{metalness:.75,roughness:.2}),Y=M('#FFD166'),D=M('#0d1f57'),R=M('#d92b3c');
const V=(...a)=>new T.Vector3(...a);
const add=(g,geo,m,p=[0,0,0],ro=[0,0,0])=>{const x=new T.Mesh(geo,m);x.position.set(...p);x.rotation.set(...ro);x.castShadow=x.receiveShadow=true;g.add(x);return x};
const tube=(g,pts,rad,m,closed)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)),closed,'centripetal');add(g,new T.TubeGeometry(c,200,rad,28,closed),m);if(!closed)for(const p of [pts[0],pts.at(-1)])add(g,new T.SphereGeometry(rad,28,20),m,p)};
const lathe=(p)=>new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),72);
const cap=(rad,h)=>new T.CapsuleGeometry(rad,h,16,40);
const O={
stethoscope(g){
 tube(g,[[-1.0,2.35,0],[-1.28,2.0,0],[-1.3,1.3,0],[-1.0,.65,0],[-.4,.12,0]],.095,S);tube(g,[[.2,2.35,0],[.48,2.0,0],[.5,1.3,0],[.2,.65,0],[-.4,.12,0]],.095,S);
 for(const x of[-1,.2])add(g,new T.SphereGeometry(.2,32,24),K,[x+(x<0?.06:-.06),2.42,0]);
 tube(g,[[-1.14,.93,0],[-.95,.56,0],[-.62,.24,0],[-.4,-.1,0]],.18,B);tube(g,[[.34,.93,0],[.15,.56,0],[-.18,.24,0],[-.4,-.1,0]],.18,B);
 tube(g,[[-.4,.05,0],[-.4,-.5,0],...Array.from({length:13},(_,i)=>{const a=Math.PI*(1+i/12);return[.45+.85*Math.cos(a),-1.2+.85*Math.sin(a),.1*i/12]}),[1.3,-.6,.11],[1.3,0,.14]],.18,B);
 const h=new T.Group();h.position.set(1.3,.42,.2);h.rotation.x=Math.PI/2-.15;g.add(h);
 add(h,lathe([[0,-.2],[.5,-.2],[.62,-.12],[.64,0],[.62,.1],[.54,.16],[0,.16]]),S);add(h,lathe([[0,.16],[.46,.16],[.5,.2],[.46,.25],[0,.26]]),W);add(h,lathe([[0,.25],[.2,.26],[.2,.29],[0,.3]]),B)},
tubes(g){
 add(g,new RoundedBoxGeometry(3.7,.32,1.15,8,.15),W,[0,.45,0]);add(g,new RoundedBoxGeometry(3.7,.36,1.15,8,.17),W,[0,-1.75,0]);
 for(const x of[-1.65,1.65])add(g,new RoundedBoxGeometry(.3,2.4,.95,8,.14),W,[x,-.65,0]);
 [[-.98,R,.9],[0,B,.75],[.98,Y,.6]].forEach(([x,m,h])=>{add(g,cap(.33,h+.6),m,[x,-1.25+(h+.6)/2,0]);
  add(g,cap(.4,2.6),M('#dbe8ff',{transparent:true,opacity:.28,roughness:.05,depthWrite:false}),[x,.05,0]).castShadow=false;
  add(g,new T.CylinderGeometry(.47,.47,.42,48),m,[x,1.72,0]);add(g,new T.TorusGeometry(.43,.05,16,60),m,[x,1.93,0],[Math.PI/2,0,0]);add(g,new T.CylinderGeometry(.43,.43,.05,48),m,[x,1.955,0])})},
xray(g){
 add(g,new RoundedBoxGeometry(3.5,4.2,.34,10,.17),W);add(g,new RoundedBoxGeometry(3.1,3.8,.2,10,.1),D,[0,0,.12]);
 for(let i=0;i<7;i++)add(g,new RoundedBoxGeometry(.27,.34,.2,6,.08),W,[0,1.42-i*.46,.28]);
 for(const s of[-1,1])tube(g,[[s*.2,1.42,.28],[s*.6,1.5,.3],[s*1.15,1.62,.28]],.075,W);
 for(let i=0;i<5;i++)for(const s of[-1,1]){const w=[.8,.98,1.08,1.1,1.02][i],y=1.1-i*.46;tube(g,Array.from({length:12},(_,k)=>{const a=(80-k*9)*Math.PI/180;return[s*w*Math.cos(a),y-.32+.32*Math.sin(a),.29+.05*Math.cos(a)]}),.075,W)}},
scissors(g){
 for(const s of[-1,1]){const h=new T.Group();h.rotation.z=s*.17;h.position.z=s*.09;g.add(h);
  const b=new T.Shape();b.moveTo(-.17,0);b.lineTo(-.15,1.5);b.quadraticCurveTo(-.1,2.25,.02*s,2.5);b.quadraticCurveTo(.1,2.2,.15,1.5);b.lineTo(.17,0);b.closePath();
  add(h,new T.ExtrudeGeometry(b,{depth:.06,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:8,curveSegments:24}),S,[0,0,-.03]);
  tube(h,[[0,.25,0],[0,-.5,0],[s*.08,-1.35,0]],.15,S);add(h,new T.TorusGeometry(.5,.16,28,80),B,[s*.3,-1.85,0]).scale.set(.95,1.15,1)}
 add(g,new T.CylinderGeometry(.24,.24,.62,48),W,[0,.05,0],[Math.PI/2,0,0]);add(g,new T.CylinderGeometry(.13,.13,.68,48),B,[0,.05,0],[Math.PI/2,0,0])},
bp(g){
 add(g,new RoundedBoxGeometry(2.7,2.9,.8,12,.36),W,[-.75,0,0]);add(g,new RoundedBoxGeometry(2.05,1.5,.2,10,.1),D,[-.75,.5,.36]);
 const seg=(x,y,c)=>{const on={0:'abcdef',1:'bc',2:'abged',7:'abc',8:'abcdefg'}[c],q={a:[0,.23,1],g:[0,0,1],d:[0,-.23,1],b:[.13,.115,0],c:[.13,-.115,0],f:[-.13,.115,0],e:[-.13,-.115,0]};for(const k of on){const[a,b,h]=q[k];add(g,new RoundedBoxGeometry(h?.2:.06,h?.06:.18,.06,4,.025),W,[x+a,y+b,.49])}};
 [[1,-.45],[2,0],[0,.45]].forEach(([c,x])=>seg(x-.7,.82,c));[[8,0],[0,.45]].forEach(([c,x])=>seg(x-.7,.17,c));
 add(g,new T.CylinderGeometry(.34,.38,.2,60),B,[-.75,-.88,.42],[Math.PI/2,0,0]);
 tube(g,[[.5,-.7,0],[1.1,-1.0,0],[1.6,-1.5,.1],[2.3,-1.3,.1],[2.3,-.7,0]],.1,K);
 add(g,lathe([[.52,-1.15],[.6,-1.23],[.74,-1.23],[.82,-1.15],[.82,1.15],[.74,1.23],[.6,1.23],[.52,1.15],[.52,-1.15]]),B,[2.05,.45,-.1],[.25,0,-.12]);add(g,lathe([[.825,-.2],[.86,-.16],[.86,.16],[.825,.2]]),W,[2.05,.45,-.1],[.25,0,-.12])},
pill(g){const h=(m,k)=>{const x=lathe([...Array.from({length:25},(_,i)=>[.88*Math.sin(Math.PI*i/48),-.9-.88*Math.cos(Math.PI*i/48)]),[.88,0],[0,0]]);add(g,x,m,[0,0,0],[k?Math.PI:0,0,0])};h(W,0);h(R,1);g.rotation.z=-.7},
plaster(g){add(g,new RoundedBoxGeometry(4.2,1.5,.3,12,.15),B);add(g,new RoundedBoxGeometry(1.45,1.36,.24,10,.11),W,[0,0,.1]);for(const s of[-1,1])for(const x of[1.05,1.4,1.75])for(const y of[-.36,0,.36])add(g,new T.CylinderGeometry(.07,.07,.05,24),D,[s*x,y,.145],[Math.PI/2,0,0]);g.rotation.z=.6},
drop(g){const p=[];for(let i=0;i<=40;i++){const a=Math.PI*i/40;p.push([1.35*Math.sin(a)*Math.pow(Math.sin(a/2),1.3)*1.05,1.75*Math.cos(a)])}p.reverse();add(g,lathe(p),R)},
syringe(g){const c=(r,h,m,y,o)=>add(g,new T.CylinderGeometry(r,r,h,60),m,[0,y,0]);
 add(g,cap(.5,1.0),B,[0,-.55,0]).scale.set(1,.95,1);c(.13,1.3,W,1.75);add(g,lathe([[0,-.09],[.5,-.09],[.58,0],[.5,.09],[0,.09]]),B,[0,2.4,0]);add(g,lathe([[0,-.1],[.8,-.1],[.9,0],[.8,.1],[0,.1]]),W,[0,1.25,0]);
 add(g,lathe([[0,-1.55],[.2,-1.55],[.3,-1.4],[.62,-1.25],[.64,-1.1],[.64,1.2],[0,1.2]]),M('#dbe8ff',{transparent:true,opacity:.4,roughness:.05,depthWrite:false})).castShadow=false;
 c(.22,.35,W,-1.65);c(.05,1.1,S,-2.3);for(const y of[-.7,-.3,.1,.5])add(g,new RoundedBoxGeometry(.4,.07,.06,4,.025),D,[0,y,.64]);g.rotation.z=-.7},
thermo(g){add(g,cap(.5,2.9),W,[0,.35,0]).scale.z=.7;add(g,new T.SphereGeometry(.82,48,40),W,[0,-1.5,0]).scale.z=.75;add(g,new T.SphereGeometry(.56,48,40),R,[0,-1.5,.28]).scale.z=.75;add(g,cap(.15,2.2),R,[0,-.1,.3]);for(const y of[-.3,.2,.7,1.2])add(g,new RoundedBoxGeometry(.2,.08,.06,4,.025),D,[.31,y,.33]);g.rotation.z=.6}};
window.shot=(n,ry,rx)=>{const s=new T.Scene();s.environment=env;s.environmentIntensity=.62;const g=new T.Group();O[n](g);const bx=new T.Box3().setFromObject(g),c=bx.getCenter(V());g.position.sub(c);const p=new T.Group();p.add(g);p.rotation.set(rx,ry,n=='tubes'?0:-.1);s.add(p);
 const l=new T.DirectionalLight('#fff',1.7);l.position.set(-4,6,7);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.radius=6;l.shadow.normalBias=.03;Object.assign(l.shadow.camera,{left:-4,right:4,top:4,bottom:-4});s.add(l);
 const cam=new T.PerspectiveCamera(24,1,.1,100);cam.position.z=n=='bp'?14.5:13;r.render(s,cam);return r.domElement.toDataURL('image/png')};

// Point clouds for the particle section: N dots per object, as signed bytes.
window.cloud=(n,N,pw)=>{const root=new T.Group(),g=new T.Group();O[n](g);root.add(g);root.updateMatrixWorld(true);const ms=[];
 g.traverse(o=>{if(!o.isMesh||o.material.transparent)return;const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(o.matrixWorld);const p=q.attributes.position;let a=0;const A=V(),B2=V(),C=V();for(let i=0;i<p.count;i+=3){A.fromBufferAttribute(p,i);B2.fromBufferAttribute(p,i+1);C.fromBufferAttribute(p,i+2);a+=B2.sub(A).cross(C.sub(A)).length()/2}
  ms.push({s:new MeshSurfaceSampler(new T.Mesh(q)).build(),a:Math.pow(a,pw)*(n=='tubes'&&o.material===W?.35:n=='bp'&&o.material===D?0:1),plate:n=='xray'&&a>20})});
 const pts=[],v=V(),nn=V(),use=ms.filter(m=>!m.plate),tot=use.reduce((x,m)=>x+m.a,0);
 const edge=n=='xray'?Math.round(N*.3):0;
 for(let i=0;i<edge;i++){const w=3.3,h=4.0,t=Math.random()*2*(w+h),in_=Math.random()<.35?.88:1;let x,y;if(t<w){x=t-w/2;y=h/2}else if(t<w+h){x=w/2;y=h/2-(t-w)}else if(t<2*w+h){x=w/2-(t-w-h);y=-h/2}else{x=-w/2;y=-h/2+(t-2*w-h)}pts.push([x*in_,y*in_,(Math.random()-.5)*.25])}
 while(pts.length<N){let r=Math.random()*tot,m;for(m of use){r-=m.a;if(r<0)break}m.s.sample(v,nn);if(nn.z<.05&&Math.random()<.93)continue;pts.push([v.x,v.y,v.z])}
 for(let i=pts.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pts[i],pts[j]]=[pts[j],pts[i]]}
 const bx=new T.Box3().setFromPoints(pts.map(p=>V(...p))),c=bx.getCenter(V()),z=bx.getSize(V()),k=.8/(Math.max(z.x,z.y)/2);
 return pts.flatMap(p=>[(p[0]-c.x)*k,-(p[1]-c.y)*k,(p[2]-c.z)*k].map(x=>Math.round(Math.max(-1,Math.min(1,x))*127)))};
