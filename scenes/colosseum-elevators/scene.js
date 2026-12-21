// ---------- world: the arena floor is an 84 x 52 m ellipse at y = -0.6 ----------
const FL=-.6,el=(x,z,a=42,b=26)=>Math.hypot(x/a,z/b);
function terr(x,z){return el(x,z,42.5,26.5)<1?-7.6:0}
ground('paved',0,0,1500);colosseum(0,0);S.fog.density=.0011;
const ringWall=(a,b,y0,y1,m,a2=a,b2=b)=>{const g=new T.CylinderGeometry(1,1,1,96,1,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const q=Math.atan2(p.getZ(i),p.getX(i)),u=p.getY(i)>0;p.setXYZ(i,(u?a2:a)*Math.cos(q),u?y1:y0,(u?b2:b)*Math.sin(q))}g.computeVertexNormals();return mesh(g,m)};
const brick=mat({color:'#fff',side:T.DoubleSide},`vec2 u=vec2(abs(normalize(cross(dFdx(wp),dFdy(wp))).x)>.6?wp.z:wp.x,wp.y)*vec2(1.4,3.2);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u);float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y));diffuseColor.rgb=mix(vec3(.50,.27,.17),vec3(.68,.42,.27),h21(floor(u)))*mix(.72,1.,smoothstep(0.,.14,e))*(.8+.35*fb(wp.xz*.7+wp.y));`);
const podM=mat({color:'#fff',side:T.DoubleSide},`float a=atan(wp.z/26.,wp.x/42.)*15.;float p=abs(fract(a)-.5);vec3 c=mix(vec3(.88,.83,.74),vec3(.72,.32,.24),step(.12,p)*step(-.1,wp.y)*step(wp.y,2.6));diffuseColor.rgb=c*(.82+.3*fb(vec2(a*2.,wp.y*1.5)))*mix(.75,1.,step(.02,abs(p-.12)));`);
ringWall(42,26,FL,3.5,podM);ringWall(42,26,-7.6,FL,brick);ringWall(42,26,3.5,4.15,marble,42.1,26.1);ringWall(42,26,4.15,4.16,marble,43.4,27.4);ringWall(43.4,27.4,4.16,4.7,marble);
// sand floor that can open from left to right
const cut={cut:{value:-99},hs:{value:Array.from({length:8},()=>new T.Vector3(0,0,0))}};const sandM=mat({color:'#fff'},`float ed=wp.x+1.2*sin(wp.z*.9);if(ed<cut)discard;for(int i=0;i<8;i++){vec3 h=hs[i];if(h.z>.01&&abs(wp.x-h.x)<1.05&&abs(wp.y-0.)<99.&&abs(wp.z-h.y)<1.05)discard;}float md=fb(wp.xz*.35),fi=fb(wp.xz*2.4);diffuseColor.rgb=mix(vec3(.66,.49,.30),vec3(.82,.66,.44),md)*(.78+.4*fi)*(.93+.07*sin(wp.x*2.+wp.z*.6+4.*md));`,'uniform float cut;uniform vec3 hs[8];');sandM.userData.u=cut;
{const g=new T.CircleGeometry(1,80);g.rotateX(-Math.PI/2);const m=mesh(g,sandM,0,FL,0);m.scale.set(42,1,26);m.castShadow=false}
// tunnels under the floor
{const w=[],x=[],t=[];for(let i=-5;i<=5;i++){const z=i*4.1,l=41*Math.sqrt(Math.max(0,1-(z/25.5)**2));if(l<6)continue;for(const s of[-1,1])w.push([s*(l/2+1.6),-4.2,z,l-3.2,6.4,.9]);for(let k=0;k<Math.floor(l/7);k++)for(const s of[-1,1])if(!(i==0&&s>0))x.push([s*(5+k*7),-5.4,z+2.05,.8,4,3.3])}
 inst(box,brick,w);inst(box,brick,x);const gl=new T.MeshBasicMaterial({color:'#ffc46b'});for(let i=0;i<26;i++)t.push([(hash(i,1)*2-1)*30,-3.4,-18+hash(i,2)*36,.22,.34,.22]);inst(box,gl,t,null,false);for(const q of t){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff9d3c',blending:T.AdditiveBlending,depthWrite:false,opacity:.55}));s.position.set(q[0],q[1],q[2]);s.scale.setScalar(4.5);S.add(s)}
 const c=[];for(let i=0;i<14;i++)c.push([(hash(i,5)*2-1)*26,-4.3,-14+hash(i,6)*28,2.2,.25,2.2]);inst(box,wood,c)}
// crowd on the stands: one light figure, 9,500 times, bobbing when excited
const exU={ex:{value:.3}};{const g=merge([[new T.CylinderGeometry(.16,.3,1.05,5).translate(0,.52,0),'#ffffff'],[new T.SphereGeometry(.15,6,5).translate(0,1.2,0),'#9a6038'],[new T.CylinderGeometry(.05,.05,.6,4).rotateZ(.5).translate(-.28,1.05,0),'#9a6038'],[new T.CylinderGeometry(.05,.05,.6,4).rotateZ(-.5).translate(.28,1.05,0),'#9a6038']]);
 const m=new T.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.tm=pU.tm;s.uniforms.ex=exU.ex;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float tm,ex;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat hh=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*43758.5);if(position.y>.72&&abs(position.x)>.17&&position.y<1.4&&hh<.35+.5*(1.-ex)&&abs(position.z)<.12)transformed.y=1.62-transformed.y;transformed.y+=ex*.45*max(0.,sin(tm*(7.+3.*hh)+hh*40.))*step(.35,hh);')};
 const l=[],c=[];for(let r=0;r<27;r++){const u=(r+.6)/27.5,a=42+47*u,b=26+47*u,y=4+38*u,n=Math.floor(Math.PI*(a+b)/1.02);for(let i=0;i<n;i++){const q=(i+hash(i,r)*.5)/n*6.2832;if(hash(i,r+90)<.13||Math.abs(((q*16/6.2832)%1)-.5)>.47)continue;const x=a*Math.cos(q),z=b*Math.sin(q);if(Math.abs(x)<6&&z<0&&r<6)continue;l.push([x,y-.2,z,1,.95+.2*hash(i,r+7),1,Math.atan2(-x,-z)]);c.push(['#f2ece0','#e6dcc6','#c9593f','#d9b26a','#8fa3ae','#f2ece0','#a4705a','#efe6d4'][Math.floor(hash(i,r+33)*8)])}}
 const k=inst(g,m,l,i=>CO.set(c[i]).multiplyScalar(.9+.2*hash(i,2)),false);k.frustumCulled=false;k.receiveShadow=true;window.CRW=k}
// awnings round the rim
{const a=[],n=40;for(let i=0;i<n;i++){const q0=i/n*6.2832,q1=(i+.94)/n*6.2832;const P=(q,d,y)=>[(94-d)*Math.cos(q),y,(78-d)*Math.sin(q)];const p0=P(q0,1,50.5),p1=P(q1,1,50.5),p2=P(q1,19,47),p3=P(q0,19,47),m0=P((q0+q1)/2,10,47.2);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([p0,p1,m0,p1,p2,m0,p2,p3,m0,p3,p0,m0].flat()),3));g.computeVertexNormals();const k=mesh(g,i%2?LM('#c9523d',{side:T.DoubleSide,emissive:'#3d140c'}):LM('#f0e4c8',{side:T.DoubleSide,emissive:'#4a4230'}));k.castShadow=false}}
// the emperor's box
{const b=(x,y,z,a,h,c,m=marble)=>sc(mesh(box,m,x,y,z),a,h,c);b(0,4.6,-29.2,11,1.4,6);b(0,5.6,-26.3,11,.9,.35,red);b(0,6,-26.3,11.2,.12,.45,gold);for(const x of[-5,-1.8,1.8,5])mesh(cyl(.2,.25,5.2,0,2.6,0,12),marble,x,5.2,-27);for(const x of[-5,5])mesh(cyl(.2,.25,5.2,0,2.6,0,12),marble,x,5.2,-31.5);b(0,10.6,-29.2,11.8,.35,6.4,red);b(0,10.9,-29.2,12,.18,6.6,gold);b(0,6.1,-29.8,1.6,1.6,1.3,gold);b(0,7.3,-30.4,1.6,2.2,.2,gold);
 const tit=mesh(merge([[cyl(.2,.36,1.15,0,.6,0,12),'#6a2a6e'],[cyl(.26,.2,.55,0,1.4,0,12).scale(1,1,.75),'#f5efe2'],[cyl(.055,.05,.62,-.3,1.3,.05,7).rotateZ(-.2),'#a8683f'],[cyl(.055,.05,.65,0,0,0,7).rotateZ(-2.2).translate(.48,1.75,.05),'#a8683f'],[new T.SphereGeometry(.14,14,10).translate(0,1.83,0),'#a8683f'],[new T.SphereGeometry(.15,12,8,0,7,0,1.5).translate(0,1.86,-.02),'#3a2416'],[new T.TorusGeometry(.15,.03,6,16).rotateX(1.5).translate(0,1.9,0),'#e0b03c']]),vcM,0,5.3,-27.4);tit.scale.setScalar(1.25);
 crowd(person('#fff',false),[[-3.6,5.3,-27.6,0,0],[3.6,5.3,-27.6,0,0],[-2.4,5.3,-29.4,.2,0],[2.4,5.3,-29.4,-.2,0]],['#c9a04a','#b33a2c'])}
// gates where the water comes in
const gates=[];for(let i=0;i<10;i++){const q=(i+.5)/10*6.2832;if(Math.abs(Math.cos(q))<.2&&Math.sin(q)<0)continue;const x=41.7*Math.cos(q),z=25.7*Math.sin(q),ry=Math.atan2(-x/42/42,-z/26/26);const g=sc(mesh(box,dark,x,1.75,z),3.2,2.1,.5);g.rotation.y=ry;const f=sc(mesh(box,marble,x,2.95,z),3.8,.4,.9);f.rotation.y=ry;gates.push([x,z,ry])}
const flow={k:{value:0}};const fallM=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{tm:pU.tm,...flow},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform float tm,k;${NOISE}void main(){float n=fb(vec2(q.x*9.,q.y*3.+tm*4.));float n2=fb(vec2(q.x*22.,q.y*5.+tm*6.));vec3 c=mix(vec3(.20,.52,.62),vec3(.95,.98,1.),smoothstep(.35,.65,n*.6+n2*.4+.25*(1.-q.y)));float a=k*smoothstep(0.,.08,q.x)*smoothstep(1.,.92,q.x)*(.82+.18*n);gl_FragColor=vec4(c,a);}`});
const falls=gates.map(([x,z,ry])=>{const g=new T.PlaneGeometry(2.9,1,6,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=.5-p.getY(i);p.setXYZ(i,p.getX(i)*(1+.35*v),2.6-3.3*v*v,.2+2.5*v)}const m=mesh(g,fallM,x,0,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=false;return m});
const foam=[];for(let i=0;i<90;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,color:'#eef8fb'}));S.add(s);foam.push(s)}
const water=sea(0,FL,0,84,52);water.material.uniforms.fd.value=.0005;
// ships with crews
const crewG=(()=>{const P=[];for(let i=0;i<9;i++){const x=(i%2?1:-1)*(.6+.5*hash(i,3)),z=-6.5+i*1.6,c=['#b8432f','#d8c9a0','#48657c'][i%3];P.push([cyl(.2,.3,.7,x,1.95,z,7),c],[cyl(.24,.2,.55,x,2.5,z,7),'#a98a55'],[new T.SphereGeometry(.15,8,6).translate(x,2.95,z),'#9a6038'],[new T.SphereGeometry(.18,8,5,0,7,0,1.5).translate(x,2.98,z),'#c8a24a'],[new T.CylinderGeometry(.42,.42,.07,12).rotateZ(Math.PI/2).translate(x+(x>0?.45:-.45),2.3,z),['#c23c2a','#2f5f86','#d6a63c'][i%3]],[cyl(.025,.025,2.4,x+.28,2.7,z,4),'#6b4a2c'])}return merge(P)})();
const fleet=[0,1,2,3].map(i=>{const b=ship(i<2?'#b3352a':'#efe4c9',true);mesh(crewG,vcM,0,0,0,b);const e=new T.MeshBasicMaterial({color:'#f7f2e4'}),d=new T.MeshBasicMaterial({color:'#15110d'});for(const s of[-1,1]){const a=mesh(new T.CircleGeometry(.42,16),e,s*1.35,1.75,10.9,b);a.rotation.y=s*1.15;const c=mesh(new T.CircleGeometry(.2,12),d,s*1.4,1.75,10.93,b);c.rotation.y=s*1.15}sc(mesh(box,gold,0,.3,9.6,b),.45,.4,3.6);b.scale.setScalar(.6);return b});
const FP=(i,t)=>{const k=t<9?t+3:t>43?t-41:t-30;return[[-15+k*1.1,7,1.35],[-13+k*.95,-9,1.75],[17-k*1.15,-1.5,-1.45],[15-k*.9,-16,-1.8]][i]};
// horses and bulls that can swim
const beast=(c,bull)=>{const P=[[new T.SphereGeometry(1,14,10).scale(.42,.48,1.05).translate(0,0,0),c],[new T.CylinderGeometry(.17,.34,1.15,9).rotateX(bull?1.15:.62).translate(0,bull?.3:.62,bull?1.2:1.15),c],[new T.SphereGeometry(1,10,8).scale(.17,.2,.42).translate(0,bull?.48:1.12,bull?1.75:1.62),c],[new T.SphereGeometry(1,8,6).scale(.12,.12,.14).translate(0,bull?.42:1.04,bull?2.1:1.98),'#3a2a22']];if(bull)for(const s of[-1,1])P.push([new T.ConeGeometry(.06,.5,6).rotateZ(-s*1.1).translate(s*.33,.72,1.62),'#efe6d0']);else{P.push([new T.BoxGeometry(.07,.95,.3).rotateX(.62).translate(0,.92,.95),'#1f1612']);for(const s of[-1,1])P.push([new T.ConeGeometry(.05,.18,5).translate(s*.09,1.4,1.42),c])}P.push([new T.ConeGeometry(.12,.9,6).rotateX(1.9).translate(0,.05,-1.35),'#1f1612']);return merge(P)};
const herd=Array.from({length:9},(_,i)=>{const b=i%3==2;const m=mesh(beast(['#9c6238','#e6dcc8','#7a5236','#b3763f'][i%4],b),vcM);m.scale.setScalar(1.12);return m});
// city outside: aqueduct, houses, trees
{const sh=new T.Shape([new T.Vector2(-5,0),new T.Vector2(5,0),new T.Vector2(5,13),new T.Vector2(-5,13)]);const h=new T.Path();h.moveTo(-3.4,0);h.lineTo(-3.4,7.4);h.absarc(0,7.4,3.4,Math.PI,0,true);h.lineTo(3.4,0);h.lineTo(-3.4,0);sh.holes.push(h);const g=new T.ExtrudeGeometry(sh,{depth:3.4,bevelEnabled:false,curveSegments:12});g.translate(0,0,-1.7);const a=[];for(let i=0;i<34;i++){const x=-104-i*10;a.push([x,0,62,1,1,1],[x,13,62,1,.62,.8])}inst(g,trav,a);sc(mesh(box,trav,-269,21.5,62),342,.9,3.8);for(const s of[-1,1])sc(mesh(box,trav,-269,22.4,62+s*1.6),342,1.1,.5);const w=sea(-269,22.6,62,342,2.7);
 const l=[];for(let i=0;i<420&&l.length<190;i++){const q=hash(i,11)*6.28,r=118+hash(i,12)*260,x=Math.cos(q)*r*1.1,z=Math.sin(q)*r;if(Math.abs(z-62)<17&&x<-90||l.some(o=>Math.abs(o[0]-x)<17&&Math.abs(o[1]-z)<15))continue;l.push([x,z,9+4*hash(i,13),6+7*hash(i,14),9+3*hash(i,15),(hash(i,16)-.5)*.3])}houses(l);trees(cyp,60,-330,330,21,112,260,(x,z)=>Math.hypot(x/1.1,z)>112&&!(Math.abs(z-62)<12&&x<-90));trees(oak,50,-330,330,27,112,260,(x,z)=>Math.hypot(x/1.1,z)>112&&!(Math.abs(z-62)<12&&x<-90));temple(40,0,-190)}
crowd(person('#fff',true),walkers(110,-130,130,92,116,41),['#f3ecdc','#c8553d','#e2c48d','#5f7f8c']);

// ---------- the hidden lifts under the arena ----------
water.visible=false;fleet.forEach(b=>b.visible=false);herd.forEach(m=>m.visible=false);falls.forEach(f=>f.visible=false);foam.forEach(s=>s.visible=false);
const rodG=new T.CylinderGeometry(1,1,1,6);
function rod(m,r,p=S){const o=mesh(rodG,m,0,0,0,p);o.castShadow=false;o.userData.r=r;return o}
function setRod(o,a,b){const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length()||1e-3;o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.scale.set(o.userData.r,l,o.userData.r);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
const ropeM=LM('#c9a46a'),bars=LM('#5a3a20');
// animals: body + four legs that swing when they walk; they face +z
function animal(kind){const g=new T.Group(),C0={lion:'#c9944a',bear:'#4e3424',leo:'#d9a441',wolf:'#8d8a84'}[kind],big=kind=='bear'?1.18:1;
 const P=[[new T.SphereGeometry(1,16,12).scale(.4*big,.44*big,1.0),C0,0,.98,0],[new T.SphereGeometry(.27*big,14,10),C0,0,1.3,1.02],[new T.SphereGeometry(1,10,8).scale(.13,.12,kind=='wolf'?.28:.19),kind=='bear'?'#6a4a34':C0,0,1.2,1.32],[new T.SphereGeometry(.06,8,6),'#1a120c',0,1.24,kind=='wolf'?1.6:1.5]];
 const parts=P.map(([gg,c,x,y,z])=>[gg.translate(x,y,z),c]);
 if(kind=='lion')parts.push([new T.SphereGeometry(.44,14,10).scale(1,1.05,.8).translate(0,1.3,.86),'#7a4520']);
 if(kind=='lion'||kind=='leo'||kind=='wolf')parts.push([cyl(.04,.025,1.0,0,0,0,6).rotateX(-.9).translate(0,1.2,-1.25),C0]);
 if(kind=='lion')parts.push([new T.SphereGeometry(.09,8,6).translate(0,.86,-1.62),'#5a3218']);
 if(kind=='wolf'||kind=='leo')for(const s of[-1,1])parts.push([new T.ConeGeometry(.07,.2,6).translate(s*.13,1.55,.98),C0]);
 if(kind=='bear')for(const s of[-1,1])parts.push([new T.SphereGeometry(.08,8,6).translate(s*.2,1.58,.98),C0]);
 if(kind=='leo')for(let i=0;i<26;i++){const a=hash(i,3)*6.28,v=hash(i,4)*2-1;parts.push([new T.SphereGeometry(.05,6,5).translate(Math.cos(a)*.41*Math.sqrt(1-v*v),.98+Math.sin(a)*.45*Math.sqrt(1-v*v),v*.95),'#4a3018'])}
 for(const s of[-1,1])parts.push([new T.SphereGeometry(.05,6,5).translate(s*.11,1.36,1.24),'#120c08']);
 mesh(merge(parts),vcM,0,0,0,g);g.userData.legs=[];
 for(const[x,z]of[[-.22,.62],[.22,.62],[-.22,-.6],[.22,-.6]]){const l=new T.Group();l.position.set(x*big,.9,z);mesh(cyl(.1*big,.085*big,.9,0,-.45,0,7),LM(C0),0,0,0,l);g.add(l);g.userData.legs.push(l)}
 g.scale.setScalar(.8);S.add(g);return g}
function pose(a,x,y,z,h,walk,t){a.visible=true;a.position.set(x,y+(walk?Math.abs(Math.sin(t*9))*.05:0),z);a.rotation.y=h;a.userData.legs.forEach((l,i)=>l.rotation.x=walk?Math.sin(t*9+(i==0||i==3?0:Math.PI))*.55:0)}
// a lift: four posts in the shaft, a barred cage on a platform, a trapdoor leaf in the floor
const B=-7.45,TOP=FL-2.25,CH=2.1;
function lift(x,z,hole){const g=new T.Group();sc(mesh(box,wood,0,.08,0,g),2.0,.16,2.0);const P=[];for(const sx of[-1,1])for(const sz of[-1,1])P.push([cyl(.07,.07,CH,sx*.95,CH/2,sz*.95,6),'#5a3a20']);
 for(const s of[-1,1]){P.push([new T.BoxGeometry(2.0,.1,.1).translate(0,CH,s*.95),'#6a4426'],[new T.BoxGeometry(.1,.1,2.0).translate(s*.95,CH,0),'#6a4426']);for(let i=1;i<6;i++){P.push([cyl(.03,.03,CH,-.95+i*.317,CH/2,s*.95,5),'#4a2e18'],[cyl(.03,.03,CH,s*.95,CH/2,-.95+i*.317,5),'#4a2e18'])}}
 mesh(merge(P),vcM,0,0,0,g);g.position.set(x,B,z);S.add(g);
 const post=[];for(const sx of[-1,1])for(const sz of[-1,1])post.push([cyl(.13,.13,7.0,x+sx*1.15,-4.1,z+sz*1.15,7),'#6a4426']);post.push([new T.BoxGeometry(2.6,.22,.22).translate(x,FL-.32,z+1.15),'#6a4426'],[new T.BoxGeometry(2.6,.22,.22).translate(x,FL-.32,z-1.15),'#6a4426'],[new T.BoxGeometry(.22,.22,2.6).translate(x,FL-.45,z),'#5a3a20']);mesh(merge(post),vcM);
 const leaf=new T.Group();leaf.position.set(x-1.05,FL-.02,z);sc(mesh(box,wood,1.05,-.06,0,leaf),2.1,.12,2.1);S.add(leaf);
 const rope=rod(ropeM,.035);return{g,x,z,hole,leaf,rope}}
const M=lift(6,2.05,0),W=lift(-8.5,-2.05,1);
const EX=[[-8.5,2.05],[15.5,-6.15],[-15.5,-6.15],[8.5,10.25],[-1.2,-10.25],[22.5,6.15]].map((p,i)=>lift(p[0],p[1],i+2));
const EK=['lion','bear','leo','lion','bear','leo'],EA=EX.map((l,i)=>animal(EK[i]));
const lion1=animal('lion'),lion2=animal('lion'),wolf=animal('wolf');
// the capstan for lift M: a post and drum turned by eight men on four bars
const CAP=new T.Group();CAP.position.set(12,-7.4,2.05);S.add(CAP);
{mesh(merge([[cyl(.34,.38,2.3,0,1.15,0,14),'#6a4426'],[cyl(.5,.5,.7,0,.75,0,16),'#7a5230'],[new T.BoxGeometry(2.8,.14,.14).translate(0,1.3,0),'#5a3a20'],[new T.BoxGeometry(.14,.14,2.8).translate(0,1.3,0),'#5a3a20']]),vcM,0,0,0,CAP);
 const man=person('#fff',false);const mm=[];for(let k=0;k<4;k++)for(const r of[.8,1.25]){const a=k*Math.PI/2;mm.push([Math.cos(a)*r,0,Math.sin(a)*r,a])}
 const cols=['#b08050','#9a6a3a','#c6a070','#8a5a34'];mm.forEach(([x,y,z,a],i)=>{const o=mesh(man,vcM,x,y,z,CAP);o.rotation.y=-a+Math.PI;o.rotation.x=0;o.scale.setScalar(1.05);o.children.forEach(c=>c);o.material=vcM;})}
const capRope=[rod(ropeM,.035),rod(ropeM,.035)];
const torch=new T.PointLight('#ffb060',0,16,1.6);torch.position.set(9,-4.6,2.05);S.add(torch);
const torch2=new T.PointLight('#ffb060',0,14,1.6);torch2.position.set(13.5,-4.6,2.05);S.add(torch2);
// dust puffs where animals land
const dust=[];for(let i=0;i<40;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,color:'#d8bf94'}));s.visible=false;S.add(s);dust.push(s)}
// ---------- timing ----------
const tOpen=at('hook','opens'),tLion=at('hook','lion'),tCut=at('under','sand'),tRope=at('lift','ropes'),tDoor=at('lift','trapdoor'),tPop=at('cue','pop'),tWolf=at('test','wolf'),tLiftW=at('test','lift');
const ramp=(t,a,b)=>ss(a,b,t);
// platform height of each lift over time
const yM=t=>t<at('hook','romans')?B:t<L.hook.end+.25?mix(B,TOP,ramp(t,.9,tOpen-.15)):t<tRope?B:mix(B,TOP,ramp(t,tRope,tDoor-.2));
const yE=(t,i)=>{const a=at('cue','machines')+.25*i;return t<L.end.start?mix(B,TOP,ramp(t,a,a+1.6)):B};
const yW=t=>mix(B,TOP,ramp(t,tLiftW-1.6,tWolf-.35));
const capA=t=>(yM(t)-B)*1.4+(t>at('end','would')?-(t-at('end','would'))*.5:0);
const holeM=t=>t<L.hook.end+.3?ramp(t,tOpen-.25,tOpen+.25)*(1-ramp(t,L.hook.end-.4,L.hook.end+.1)):ramp(t,tDoor-.1,tDoor+.4)*(1-ramp(t,L.test.start-.5,L.test.start));
const holeE=(t,i)=>{const a=tPop-.35+.08*i;return ramp(t,a,a+.3)*(1-ramp(t,L.test.start-.4,L.test.start))};
const holeW=t=>ramp(t,tLiftW-.3,tLiftW+.2);
const cutV=t=>{let k=ramp(t,tCut,tCut+1.4)*(1-ramp(t,at('cue','could'),at('cue','pop')-.05));k=Math.max(k,ramp(t,at('end','backstage')-.3,at('end','backstage')+1.1));return k>0?mix(-46,47,k):-99};
const crowdOn=t=>!(t>L.test.start&&t<L.end.start);
// ---------- shots: [start, camera from, look from, camera to, look to] ----------
const SH=[[0,[30,22,34],[6,-.6,2],[24,15,28],[6,-.6,2]],[at('hook','then')-.1,[13,2.3,9],[6.3,-.2,2.05],[11.4,1.6,7.6],[6.6,-.1,2.3]],
 [L.under.start,[-32,30,40],[2,-5,0],[-22,23,31],[2,-5,0]],[at('under','a',1)-.1,[-14,4,15],[4,-5.6,0],[-5,2.6,11],[4,-5.6,0]],[at('under','called')-.1,[0,27,20],[0,-6,0],[0,22,15],[0,-6,0]],
 [L.lift.start,[10.8,-4.4,2.5],[6,-5.6,2.05],[10.2,-4.8,2.3],[6,-5.8,2.05]],[at('lift','eight')-.1,[17,-4.3,2.7],[12,-6.3,2.05],[16.2,-4.8,2.3],[12,-6.5,2.05]],
 [at('lift','and')-.1,[10.4,-5.8,2.6],[6,-5.3,2.05],[9.8,-3.9,2.5],[6,-2.6,2.05]],[at('lift','right')-.1,[9.4,2.6,6.4],[6,-1.6,2.05],[8.8,2.2,5.6],[6,-1.4,2.05]],
 [L.cue.start,[0,32,31],[0,-5,0],[0,27,25],[0,-5,0]],[at('cue','so')-.1,[-31,6.5,23],[0,-1,0],[-26,5.2,18],[0,-1,0]],[at('cue','all')-.1,[34,24,37],[0,-.6,0],[28,17,30],[0,-.6,0]],
 [L.test.start,[-3.3,1.5,3.4],[-8.5,-.3,-2.05],[-4.4,1.1,2.5],[-8.5,-.2,-2.05]],[at('test','the',1)-.1,[-20,9,20],[-8,-.4,-.5],[-16,7,17],[-7,-.4,0]],
 [L.end.start,[30,27,39],[0,-4,0],[37,31,45],[0,-4,0]],[at('end','would')-.1,[17.2,-4.2,2.7],[12,-6.3,2.05],[16.4,-4.9,2.3],[12,-6.5,2.05]]];
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};
const LA=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));C.position.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));C.lookAt(LA)}
function placeLift(l,y,h,t){l.g.position.y=y;cut.hs.value[l.hole].set(l.x,l.z,h);l.leaf.rotation.z=-1.55*h;l.leaf.visible=true;setRod(l.rope,[l.x,y+CH,l.z],[l.x,FL-.4,l.z])}
function free(a,l,t,t0,dir,y0){// leap out of the cage onto the sand, then walk
 const k=ramp(t,t0,t0+.55),w=Math.max(0,t-t0-.55);const dx=Math.sin(dir),dz=Math.cos(dir);const d=2.0*k+1.25*w;
 pose(a,l.x+dx*d,mix(y0,FL,k)+Math.sin(k*Math.PI)*1.1,l.z+dz*d,dir,k>=1,t);a.rotation.x=-Math.sin(k*Math.PI)*.4}
function update(t,i){cam(t,i);
 const cv=cutV(t);cut.cut.value=cv;if(window.CRW)CRW.visible=crowdOn(t);updateCrowds(t,900);updateBirds(t,0,70,0);
 exU.ex.value=t<at('hook','then')?.35:.95;
 const ym=yM(t);placeLift(M,ym,holeM(t),t);placeLift(W,yW(t),holeW(t),t);EX.forEach((l,j)=>placeLift(l,yE(t,j),holeE(t,j),t));
 // ropes from lift M over a beam to the capstan drum
 setRod(capRope[0],[6,FL-.4,2.05],[12,FL-.4,2.05]);setRod(capRope[1],[12,FL-.4,2.05],[12.5,-6.6,2.05]);CAP.rotation.y=capA(t);
 const under=C.position.y<3&&cv>-50;torch.intensity=under?30:0;torch2.intensity=under?30:0;
 // lion 1: the hook
 if(t<L.hook.end+.2){if(t<tLion-.1)pose(lion1,M.x,ym+.16,M.z,.9,false,t);else free(lion1,M,t,tLion-.1,.95,TOP+.16)}else lion1.visible=false;
 // lion 2: rides lift M from the bottom; stays in the cage
 lion2.visible=t>L.hook.end+.2&&t<L.test.start;if(lion2.visible)pose(lion2,M.x,ym+.16,M.z,Math.PI/2,false,t);
 // the other animals pop up through their trapdoors
 EA.forEach((a,j)=>{const l=EX[j],t0=tPop-.1+.08*j;a.visible=t>L.cue.start-.2&&t<L.test.start;if(!a.visible)return;if(t<t0)pose(a,l.x,yE(t,j)+.16,l.z,j*.9,false,t);else free(a,l,t,t0,j*.9+.4,TOP+.16)});
 // the wolf, 2015
 wolf.visible=t>L.test.start&&t<L.end.start;if(wolf.visible){if(t<tWolf-.15)pose(wolf,W.x,yW(t)+.16,W.z,.8,false,t);else free(wolf,W,t,tWolf-.15,.75,TOP+.16)}
 // dust where they land
 const L0=[[lion1,tLion+.45]].concat(EA.map((a,j)=>[a,tPop+.37+.08*j]),[[wolf,tWolf+.4]]);let n=0;
 dust.forEach(s=>s.visible=false);for(const[a,tl]of L0){const v=(t-tl)/1.3;if(v<0||v>1||!a.visible)continue;for(let q=0;q<5&&n<dust.length;q++,n++){const s=dust[n],ang=q*1.26;s.visible=true;s.position.set(a.position.x+Math.cos(ang)*(.4+1.3*v),FL+.25+.3*v,a.position.z+Math.sin(ang)*(.4+1.3*v));s.scale.setScalar(.8+1.6*v);s.material.opacity=.6*(1-v)}}
 trav_.visible=false;if(t<L.hook.end)moveTraveler(t,4.2,FL,5.6,2.6,0);else if(t>L.lift.start&&t<at('lift','and')-.1)moveTraveler(t,8.2,-7.4,1.0,-1.2,0);else if(t>L.test.start&&t<L.end.start)moveTraveler(t,-7.2,FL,2.6,-2.6,0);else if(t>at('end','would')-.2)moveTraveler(t,14.6,-7.4,1.0,-1.9,0);
 const out=C.position.y>14;aimShadows(out?0:C.position.x*.5,-2,out?0:C.position.z*.5,out?62:24)}
function graphics(t){const i=shotAt(t),wolfT=t>L.test.start&&t<L.end.start;const y=wolfT?yW(t):yM(t),dep=Math.max(0,(TOP-y));counter(wolfT?'WOLF LIFT':'LIFT DEPTH',dep.toFixed(1)+' M');
 callouts([[.15,at('hook','then')-.2,'ROME,',' AD 80'],[at('under','two')-.1,at('under','called')-.2,'2 LEVELS',' UNDER THE SAND'],[at('lift','eight')-.1,at('lift','and')-.2,'8 MEN',' PER CAPSTAN'],[at('cue','sixty')-.1,at('cue','so')-.2,'~60',' MACHINES'],[at('test','2015')-.1,at('test','used'),'2015',' RECONSTRUCTION'],[at('test','first')-.1,L.test.end+.2,'FIRST IN',' ~1,500 YEARS'],[at('end','two')-.1,at('end','would')-.2,'2,000',' YEARS AGO']],t);
 tag('HYPOGEUM',[0,-3.5,0],fade(t,at('under','called'),L.under.end+.2),200,560);tag('CAPSTAN',[12,-4.3,2.05],fade(t,at('lift','capstan')-.3,at('lift','and')-.1),190,560);tag('TRAPDOOR',[6,FL,2.05],fade(t,at('lift','trapdoor')-.4,L.lift.end+.3),200,560);
 tag('LION',[EA[0].position.x,EA[0].position.y+2,EA[0].position.z],fade(t,at('cue','lions'),at('cue','could')),150,560);tag('BEAR',[EA[1].position.x,EA[1].position.y+2.2,EA[1].position.z],fade(t,at('cue','bears'),at('cue','pop')),150,560);tag('LEOPARD',[EA[2].position.x,EA[2].position.y+2,EA[2].position.z],fade(t,at('cue','leopards'),at('cue','all')),150,560);
 tag('LIVE WOLF',[wolf.position.x,wolf.position.y+2,wolf.position.z],fade(t,at('test','wolf'),at('test','the',1)),190,560)}
window.thumb=null;
