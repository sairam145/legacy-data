// ---------- Göbekli Tepe, about 9600 BC. Enclosure D sunk into the mound at the origin, its two central pillars face +z (south).
// Enclosure C to the west, the quarry to the north-east, the plateau runs east (+x) where the timeline lies, the plain falls away to the south (-z).
const w=(id,x,n=0)=>at(id,x,n);
const EN=[[0,0,10.3,2.6],[-27,12,7.5,2.0]];const QX=30,QZ=40;
const TELLS=[[-420,-460,120,40],[640,-520,90,18],[-260,620,80,16],[880,300,70,12],[-900,250,90,20]];
function terr(x,z){const r=Math.hypot(x,z);let h=4*(n2(x*.003+7,z*.003+3)-.5)+1.2*(n2(x*.02+1,z*.02)-.5);
 h-=55*ss(-90,-420,z+40*(n2(x*.004,1)-.5));h+=80*ss(700,1600,r)*n2(x*.0015+3,z*.0015);
 for(const[a,b,s,t]of TELLS)h+=t*Math.exp(-((x-a)*(x-a)+(z-b)*(z-b))/(s*s));
 h=h*ss(20,110,r)+2.7*Math.exp(-(r*r)/3025);
 {const dx=Math.abs(x-QX)/7,dz=Math.abs(z-QZ)/3.2,e=ss(1.15,.95,Math.max(dx,dz));h=mix(h,1.1,e)}
 for(const[a,b,R]of EN){const d=Math.hypot(x-a,z-b);h=mix(h,0,ss(R+1.,R-.1,d))}return h}
sunD.set(.55,.5,.67).normalize();S.fog.color.set('#e6d3b4');S.fog.density=.00045;R.toneMappingExposure=1.04;sun.intensity=4.1;sun.color.set('#ffd9a8');
ground('dry',0,0,2000,520);
// ---------- materials ----------
const pillarM=mat({vertexColors:true},`float g=fb(vec2(wp.x*1.7+wp.z*1.3,wp.y*2.1));float p=fb(wp.xz*9.+wp.y*7.);diffuseColor.rgb*=(.80+.3*g)*(.92+.12*p);`);
const rubM=mat({color:'#fff'},`float c=h21(floor(vec2(atan(wp.z,wp.x)*14.,wp.y*3.6)));diffuseColor.rgb*=mix(vec3(.66,.6,.5),vec3(.86,.8,.68),c)*(.8+.3*fb(wp.xz*2.+wp.y));`);
const fillU={gr:{value:0}};const fillM=mat({color:'#fff'},`float D=length(wp-cameraPosition);float k=h21(floor(wp.xz*2.2));vec3 rb=mix(vec3(.40,.34,.26),vec3(.68,.60,.48),smoothstep(.25,.75,vn(wp.xz*3.1)))*(.7+.45*fb(wp.xz*7.))*(.85+.25*fb(wp.xz*.6));
 vec3 so=mix(vec3(.46,.42,.20),vec3(.62,.53,.29),fb(wp.xz*.08))*(.75+.4*fb(wp.xz*.9));diffuseColor.rgb=mix(rb,so,gr);`,'uniform float gr;');fillM.userData.u=fillU;
// ---------- the enclosures: dry-stone ring wall of small stones, a bench, pillars set into the wall ----------
function enclosure(cx,cz,R,h,n,kinds,sd){const st=[];const rows=Math.round(h/.27);for(let j=0;j<rows;j++){let a=hash(j,sd)*.2;while(a<6.283){const l=.38+.34*hash(a*9+j,sd+1);const da=l/R;const ac=a+da/2;
  st.push([cx+Math.sin(ac)*(R+.12),j*.27+.13+.02*hash(j,a),cz+Math.cos(ac)*(R+.12),l*.97,.24+.04*hash(a,j),.4,ac+Math.PI/2]);a+=da}}
 inst(box,stoneM,st,(i)=>stoneCol(i*7+sd,.95+.15*hash(i,sd)));
 const g=new T.CylinderGeometry(R+.3,R+.3,h,64,1,true);mesh(g,rubM,cx,h/2,cz).material.side=T.DoubleSide;
 {const t=new T.RingGeometry(R+.05,R+1.6,64,1);t.rotateX(-Math.PI/2);mesh(t,rubM,cx,h+.01,cz)}
 {const b=new T.CylinderGeometry(R-.15,R-.15,.45,64,1,true);const m=mesh(b,trav,cx,.22,cz);m.material=trav.clone();m.material.side=T.DoubleSide;const tp=new T.RingGeometry(R-.15,R+.05,64,1);tp.rotateX(-Math.PI/2);mesh(tp,trav,cx,.45,cz)}
 const P=[];for(let i=0;i<n;i++){const a=(i+.5)/n*6.283+.15,x=cx+Math.sin(a)*(R-.35),z=cz+Math.cos(a)*(R-.35);const m=mesh(tPillar(kinds[i%kinds.length][0],kinds[i%kinds.length][1]),pillarM,x,0,z);m.rotation.y=a+Math.PI;P.push(m)}return P}
const WALLP=enclosure(0,0,10.3,2.6,10,[[3.6,'fox'],[3.5,'snake'],[3.7,'boar'],[3.4,'vulture'],[3.6,'plain']],11);
const P18=mesh(tPillar(5.5,'human'),pillarM,1.7,0,-1),P31=mesh(tPillar(5.5,'human'),pillarM,-1.7,0,-1);P31.scale.x=-1;
// enclosure C, still being finished: one central pillar up, the second on its way
enclosure(-27,12,7.5,2.0,6,[[3.0,'snake'],[3.1,'fox'],[2.9,'plain']],23);{const m=mesh(tPillar(4.4,'boar'),pillarM,-26,0,11.5);m.rotation.y=.25}
// ---------- the quarry: a pillar half cut out of the bedrock, workers with flint picks ----------
{const m=mesh(tPillar(6.6,'plain'),pillarM,QX-3.4,1.15,QZ);m.rotation.set(0,0,-Math.PI/2)}
{const L2=[];for(let i=0;i<70;i++){const x=QX+(hash(i,31)-.5)*16,z=QZ+(hash(i,32)>.5?1:-1)*(3.6+hash(i,33)*2.5);const s=.25+.5*hash(i,34);L2.push([x,terr(x,z)+s*.25,z,s,s*.6,s*.9,hash(i,35)*3])}inst(new T.IcosahedronGeometry(.7,0),stoneM,L2,i=>stoneCol(i+50,.95))}
// ---------- people ----------
const HIDE=['#9a7650','#b48c5e','#7d5d3e','#c4a27a','#8b6b4a','#a5845d'];
const crewG=(geo,n,sd,swing=1)=>{const g=geo.clone(),ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,sd)*6.28;ph[i*2+1]=swing}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,CO.set(HIDE[i%6]).multiplyScalar(.85+.3*hash(i,sd+1)));S.add(m);return m};
const PG=person('#fff',false);
// people gathered in enclosure D and around a fire outside it
{const pts=[];for(let i=0;i<16;i++){const a=hash(i,41)*6.283,r=5+hash(i,42)*3.4,x=Math.sin(a)*r,z=Math.cos(a)*r;if(z>-3||x>-2)continue;pts.push([x,0,z,Math.atan2(-x,-z),0])}
 for(let i=0;i<9;i++){const a=i/9*6.283,x=16+Math.sin(a)*2.6,z=-15+Math.cos(a)*2.6;pts.push([x,terr(x,z),z,a+Math.PI,0])}crowd(PG,pts,HIDE)}
const DPEOPLE=crowds[0][0];
// quarry workers
const QW=crewG(PG,7,61);{for(let i=0;i<7;i++){const s=i%2?1:-1,x=QX-4+i*1.25,z=QZ+s*1.15;put(QW,i,x,1.1,z,1,1,1,s>0?Math.PI:0,.35)}QW.instanceMatrix.needsUpdate=true}
// hauling crew: a pillar on log rollers, two rope teams, moving west toward enclosure C
const HP=new T.Group();S.add(HP);{const m=mesh(tPillar(4.3,'plain'),pillarM,-2.1,.52,0,HP);m.rotation.set(0,0,-Math.PI/2);
 for(let i=0;i<5;i++)mesh(cyl(.16,.16,2.2,0,0,0,9).rotateX(Math.PI/2),wood,-2+i*1.15,.16,0,HP)}
const HPATH=t=>{const u=clamp((t-0)/DUR);return[mix(17,-6,u),terr(mix(17,-6,u),mix(27,24,u)),mix(27,24,u)]};
const HC=crewG(PG,22,71);const rope=()=>{const m=new T.Mesh(box,LM('#b99d6c'));m.castShadow=true;S.add(m);return m};const HR=[rope(),rope()];
const ropeTo=(m,a,b)=>{V.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const l=V.length();m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.set(.05,.05,l);m.lookAt(b[0],b[1],b[2])};
// fire with smoke
const FIRE=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffae40',blending:T.AdditiveBlending,depthWrite:false,opacity:.9}));FIRE.position.set(16,terr(16,-15)+.5,-15);FIRE.scale.setScalar(2.2);S.add(FIRE);
mesh(merge([0,1,2,3,4].map(i=>[cyl(.06,.06,1.3,0,0,0,5).rotateZ(Math.PI/2).rotateY(i*1.26).translate(0,.12,0),'#3b2a1c'])),vcM,16,terr(16,-15),-15);
const SMK=[];for(let i=0;i<16;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#bdb3a6',transparent:true,opacity:0,depthWrite:false}));S.add(s);SMK.push(s)}
// hunters crouched on the slope, watching a gazelle herd
const HUNT=crewG(PG,5,81,0);const HUX=116,HUZ=-71;{for(let i=0;i<5;i++){const x=HUX+i*1.6,z=HUZ+hash(i,82)*2;put(HUNT,i,x,terr(x,z)-.25,z,1,.85,1,Math.PI*.95,.35)}HUNT.instanceMatrix.needsUpdate=true}
const NG=34;const GZ=(()=>{const g=gazelleG.clone(),ph=new Float32Array(NG*2);for(let i=0;i<NG;i++){ph[i*2]=hash(i,91)*6.28;ph[i*2+1]=1.4}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,NG);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<NG;i++)m.setColorAt(i,CO.set('#fff').multiplyScalar(.9+.2*hash(i,92)));S.add(m);return m})();
const gzPos=(i,t)=>{const x=200-6*(t-28)+(hash(i,93)-.5)*26+(i%3)*2,z=-104+(hash(i,94)-.5)*22+3*Math.sin(t*.8+i);return[x,z]};
// wild wheat on the plateau
{const L2=[];for(let i=0;i<900;i++){const a=hash(i,121)*6.283,r=Math.sqrt(hash(i,122))*13,x=112+Math.cos(a)*r*1.4,z=-62+Math.sin(a)*r*.8;const s=.9+.4*hash(i,123);L2.push([x,terr(x,z)-.05,z,s,s,s,hash(i,124)*6])}
 for(let i=0;i<9000&&L2.length<3300;i++){const x=40+hash(i,101)*300,z=-55+hash(i,102)*125;if(n2(x*.03,z*.03)<.5)continue;if(Math.abs(x-QX)<10&&Math.abs(z-QZ)<7)continue;const s=.8+.5*hash(i,103);L2.push([x,terr(x,z)-.05,z,s,s,s,hash(i,104)*6])}inst(wheatG,vcM,L2,null,false)}
// scattered pistachio-like trees and bushes on the slopes
{const L2=[];for(let i=0;i<400&&L2.length<120;i++){const a=hash(i,111)*6.283,r=60+Math.pow(hash(i,112),.7)*700,x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(z)<12&&x>0&&x<480)continue;const s=.6+.5*hash(i,113);L2.push([x,terr(x,z)-.2,z,s,s*.8,s,hash(i,114)*6])}inst(oak,vcM,L2)}
// steppe detail seen from the air: dark shrub clusters and pale limestone outcrops across the plateau
{const L2=[],L3=[];for(let i=0;i<9000&&L2.length<3000;i++){const x=-120+hash(i,131)*700,z=-220+hash(i,132)*440;if(Math.hypot(x,z)<40||n2(x*.012+4,z*.012)<.45)continue;if(Math.abs(x-QX)<12&&Math.abs(z-QZ)<9)continue;if(x>60&&x<135&&z>-110&&z<-20&&hash(i,138)<.7)continue;const s=.6+.9*hash(i,133);L2.push([x,terr(x,z)+.1,z,s*1.3,s*.7,s*1.2,hash(i,134)*6])}
 inst(new T.IcosahedronGeometry(1,1),LM('#ffffff'),L2,i=>CO.setRGB(.34+.18*hash(i,135),.37+.15*hash(i,136),.16+.07*hash(i,137)),false);
 for(let i=0;i<3000&&L3.length<420;i++){const x=-120+hash(i,141)*700,z=-220+hash(i,142)*440;if(Math.hypot(x,z)<45)continue;if(Math.abs(x-QX)<12&&Math.abs(z-QZ)<9)continue;if(x>50&&x<140&&z>-115&&z<-5)continue;const s=1.5+5*Math.pow(hash(i,143),2);L3.push([x,terr(x,z)-.1,z,s,.35,s*(.5+.7*hash(i,144)),hash(i,145)*6])}
 inst(new T.IcosahedronGeometry(.6,0),stoneM,L3,i=>stoneCol(i+300,1.12),false)}
// patches of darker steppe grass and pale bare ground, so the plateau reads from the air
{const L2=[];for(let i=0;i<4000&&L2.length<1100;i++){const x=-150+hash(i,151)*760,z=-200+hash(i,152)*400;if(Math.hypot(x,z)<35)continue;if(x>55&&x<135&&z>-112&&z<-15)continue;if(Math.abs(x-QX)<12&&Math.abs(z-QZ)<9)continue;const r=7+18*hash(i,153);L2.push([x,terr(x,z)+.06,z,r,1,r*(.6+.6*hash(i,154)),hash(i,155)*6])}
 const g=new T.PlaneGeometry(2,2);g.rotateX(-Math.PI/2);const m=LM('#ffffff',{map:puffT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 inst(g,m,L2,i=>hash(i,156)<.75?CO.setRGB(.40+.1*hash(i,157),.38+.08*hash(i,158),.18):CO.setRGB(.86,.78,.62),false).receiveShadow=true}
// the burial: rubble fill rises inside enclosure D and spreads over the rim
const FILLG=new T.CylinderGeometry(1,1,1,72,8,false);const FILL=mesh(FILLG,fillM,0,0,0);FILL.visible=false;const FB=FILLG.attributes.position.array.slice();
function setFill(f){FILL.visible=f>.02;if(!FILL.visible)return;const p=FILLG.attributes.position;for(let i=0;i<p.count;i++){const x=FB[i*3],y=FB[i*3+1],z=FB[i*3+2],rr=Math.hypot(x,z),top=y>.49;let R0=10.25+Math.max(0,f-2.4)*14,yy=top?f:-.05;
  let rad=rr*(top?R0:R0);let hh=yy;if(top&&rr>0){const k=clamp((f-2.4)/0.9);rad=rr*(10.25+k*12);hh=f-k*Math.max(0,rr*(10.25+k*12)-10.25)*.06+.04*(n2(x*9+3,z*9)-.5)}
  if(!top){rad=rr*10.25;hh=-.05}p.setXYZ(i,rr>0?x/rr*rad:0,hh,rr>0?z/rr*rad:0)}p.needsUpdate=true;FILLG.computeVertexNormals()}
// ---------- timing ----------
const tSite=L.site.start,tCarve=L.carve.start,tWho=L.who.start,tCount=L.count.start,tGob=L.gob.start,tFarm=L.farm.start,tBur=L.buried.start,tEnd=L.end.start;
const y2k=w('count','2000'),y45=w('count','4500'),y5k=w('count','5000'),y116=w('gob','11600');
const fillK=[[w('buried','reasons')-.2,0],[w('buried','buried')+.1,3.3]];const grK=[[w('buried','stayed'),0],[w('buried','1990s')+.4,1]];
// timeline along +x: 1 m = 25 years, today at x=464
const TL=y=>464-y/25;const YRS=t=>t<tCount?0:kf([[w('count','colosseum'),0],[y2k+.05,2000],[y45-.3,2000],[y45+.05,4500],[y5k-.4,4500],[y5k+.05,5000],[y116-1.1,5000],[y116+.1,11600]],t);
// ---------- camera ----------
const CK=[[0,[7.2,2.5,9.6],[.5,3.5,-1]],[tSite-.1,[7.6,3.2,9.4],[.8,3.4,-1]],[w('site','pillars'),[6.6,3.7,7.4],[1.6,3.2,-1]],[w('site','55'),[5.6,3.0,5.2],[1.7,3.0,-1]],[w('site','tonnes'),[5.0,2.6,3.4],[1.7,2.7,-1]],
 [w('carve','foxes'),[5.3,1.9,-.6],[1.9,1.45,-1.1]],[w('carve','snakes'),[4.4,2.6,-3.6],[-1.4,2,-9.2]],[w('carve','vultures'),[2.6,2.6,-4.4],[-4.5,2.1,-7.8]],[w('carve','them'),[5.2,3.2,-2.4],[-1,2.6,-4]],[w('carve','biggest'),[4.2,3.6,1.8],[1.7,3.2,-.6]],
 [w('carve','hands'),[3.4,3.3,2.6],[1.7,2.95,-.4]],[w('carve','giant'),[6.6,4.5,7],[0,3.2,-1]],
 [w('who','builders'),[6,8,15],[4,1.5,25.5]],[w('who','wheels'),[1,5.5,20],[7,1,26]],[w('who','writing'),[10,6.5,21],[26,1,39]],[w('who','gatherers'),[18,5.5,31],[29,1.2,40]],
 [w('count','how'),[8,40,38],[120,0,10]],[w('count','colosseum'),[-150,200,34],[140,0,0]],[y2k,[-200,250,40],[111,0,0]],[y5k,[-205,252,38],[111,0,0]],
 [w('gob','about'),[-200,248,36],[105,0,0]],[y116+.6,[-120,150,25],[20,0,0]],
 [w('farm','more'),[70,14,-18],[140,-1,-100]],[w('farm','stonehenge'),[98,5,-52],[138,-1.5,-102]],[w('farm','feeding'),[104,4,-50],[126,-1.5,-100]],[w('farm','farming'),[103,1.9,-51],[114,-.6,-66]],[w('farm','debated'),[70,10,-10],[30,2,0]],
 [w('buried','reasons'),[15,13,18],[0,1,-1]],[w('buried','buried'),[14,11,17],[0,2,-1]],[w('buried','hidden'),[13,8,17],[0,2.6,-1]],
 [tEnd,[11,6,16],[-120,-2,-130]],[w('end','under'),[10,5.2,15.5],[-200,-5,-230]],[DUR+.3,[9.5,5.4,15],[0,3.6,-1]]];
// traveler path [t,x,z]
const TK=[[0,1.0,2.8],[7,0,1.3],[18.4,0,1.3]];const tpos=t=>[kf(TK.map(k=>[k[0],k[1]]),t),kf(TK.map(k=>[k[0],k[2]]),t)];
// ---------- per frame ----------
function update(t){moveCamera(CK,t);const f=kf(fillK,t);setFill(f);fillU.gr.value=kf(grK,t);
 updateCrowds(t);DPEOPLE.visible=f<.15;updateBirds(t,0,38,0);
 // traveler
 if(t<18.6){const p=tpos(t),q=tpos(t+.15),sp=Math.hypot(q[0]-p[0],q[1]-p[1])/.15;moveTraveler(t,p[0],0,p[1],sp>.1?Math.atan2(q[0]-p[0],q[1]-p[1]):-1.9,clamp(sp/1.2))}
 else if(t<tFarm+1){const x=mix(QX-6,QX-3,ss(19,23,t)),z=QZ-4.2;moveTraveler(t,x,terr(x,z),z,ss(19,23,t)<1&&t<23?Math.PI/2:.3,t<23?.8:0)}
 else if(t<tBur){const x=102,z=12;moveTraveler(t,x,terr(x,z),z,2.6,0)}
 else if(t<tEnd-.2){const x=4.8,z=12.6;moveTraveler(t,x,terr(x,z),z,Math.PI+.35,0)}
 else{const u=ss(tEnd-.2,tEnd+2.6,t),x=mix(4.8,0,u),z=mix(12.6,1.4,u);moveTraveler(t,x,Math.max(f,terr(x,z)),z,Math.PI+.5,u<1?.8:0)}
 // hauling crew and ropes
 {const p=HPATH(t),q=HPATH(t+.5),hd=Math.atan2(q[0]-p[0],q[2]-p[2]);HP.position.set(p[0],p[1],p[2]);HP.rotation.y=hd+Math.PI/2;const dx=Math.sin(hd),dz=Math.cos(hd);
  for(let k=0;k<2;k++){const s=k?1:-1;ropeTo(HR[k],[p[0]+dx*2.4+s*.3*dz,p[1]+.55,p[2]+dz*2.4-s*.3*dx],[p[0]+dx*13+s*.95*dz,terr(p[0]+dx*13,p[2]+dz*13)+1,p[2]+dz*13-s*.95*dx])}
  for(let i=0;i<22;i++){const s=i%2?1:-1,dd=3+(i>>1)*1.0,x=p[0]+dx*dd+s*.95*dz,z=p[2]+dz*dd-s*.95*dx;put(HC,i,x,terr(x,z),z,1,1,1,hd,.3)}HC.instanceMatrix.needsUpdate=true}
 // gazelles
 for(let i=0;i<NG;i++){const[x,z]=gzPos(i,t);put(GZ,i,x,terr(x,z),z,1,1,1,-Math.PI/2+.1*Math.sin(t+i))}GZ.instanceMatrix.needsUpdate=true;
 // fire and smoke
 FIRE.material.opacity=.75+.2*Math.sin(t*11)*Math.sin(t*7.3);FIRE.scale.setScalar(2+.3*Math.sin(t*9));
 for(let i=0;i<SMK.length;i++){const k=((t*.18+i/SMK.length)%1);const s=SMK[i];s.position.set(16+k*3+Math.sin(i+t)*.4,FIRE.position.y+.6+k*9,-15+k*1.5);s.scale.setScalar(1+4*k);s.material.opacity=.32*(1-k)*ss(0,.1,k)}
 S.fog.density=mix(.00045,.00016,ss(25,160,C.position.y));
 const G2=cr(CK,2,t);aimShadows(G2[0],0,G2[2],clamp(26+C.position.y*1.2,30,300))}
// ---------- overlay ----------
const fmt=n=>Math.round(n).toLocaleString('en-US');
function graphics(t){
 const y=YRS(t);counter('YEARS AGO',t<tCount?'???':fmt(y),t>=tCount&&t<tFarm?'MARK:':null,t<y2k-.4?'TODAY':t<y45-.3?'COLOSSEUM':t<y5k-.4?'PYRAMID':t<y116-1.1?'STONEHENGE':'THIS HILL');
 callouts([[.15,tSite-.05,'OLDER THAN',' FARMING'],[w('site','stand')-.2,w('site','and')-.05,'UP TO',' 5.5 M'],[w('site','weigh')-.1,L.site.end+.1,'10+',' TONNES'],
  [tCarve-.1,w('carve','the')-.05,'CARVED',' ANIMALS'],[w('carve','the')-.05,L.carve.end+.1,'ARMS',' & BELTS'],[tWho-.1,L.who.end+.1,'NO METAL',' · NO WHEELS'],
  [w('farm','more')-.1,w('farm','some')-.1,'6,000+',' YEARS EARLIER'],[w('farm','some')-.1,L.farm.end+.2,'STILL',' DEBATED'],[tBur-.1,w('buried','it',1)-.05,'BURIED.',' WHY?'],[w('buried','it',1)-.05,L.buried.end+.2,'FOUND',' 1990s'],[tEnd-.1,DUR+1,'WHAT',' ELSE?']],t);
 tag('5.5 M PILLAR',[1.7,5.5,-1],fade(t,w('site','pillars')-.2,w('site','weigh')),180,560);
 {const a=fade(t,w('site','stand')-.2,w('site','weigh'));if(a>0)line3([[2.6,0,-.3],[2.6,5.5,-.3]],a)}
 tag('FOX',[1.95,1.3,-1],fade(t,w('carve','foxes')-.2,w('carve','snakes')),200,600);
 {const p=WALLP[1].position;tag('SNAKES',[p.x,2.2,p.z],fade(t,w('carve','snakes')-.1,w('carve','vultures')),190,600)}
 {const p=WALLP[3].position;tag('VULTURE',[p.x,2.2,p.z],fade(t,w('carve','vultures')-.1,w('carve','them')+.2),190,600)}
 tag('ARMS',[1.93,3.6,-1.3],fade(t,w('carve','arms')-.15,w('carve','hands')),170,600);tag('HANDS',[1.75,2.65,-.35],fade(t,w('carve','hands')-.1,w('carve','belts')),170,600);tag('BELT',[1.75,2.35,-.35],fade(t,w('carve','belts')-.1,w('carve','giant')+.3),210,600);
 {const p=HPATH(t);tag('LOG ROLLERS',[p[0],.4,p[2]],fade(t,w('who','no',1)-.1,w('who','writing')+.1),190,600)}
 tag('FLINT TOOLS',[QX-1,2.2,QZ],fade(t,w('who','they')-.2,L.who.end+.2),180,600);
 // the timeline
 if(t>=tCount-.2&&t<tFarm+.4){const a=fade(t,tCount-.2,tFarm+.4,.3,.4),x1=TL(y);const pts=[];for(let i=0;i<=40;i++){const x=mix(464,Math.min(463,x1),i/40);pts.push([x,terr(x,0)+.5,0])}{X.globalAlpha=a;const Q2=pts.map(p=>proj(...p)).filter(q=>q[2]);X.lineCap=X.lineJoin='round';for(const[cw,cs]of[[22,'rgba(10,20,28,.6)'],[11,CY]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();Q2.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke()}X.globalAlpha=1}
  const mk=(s,yy,t0,t1)=>tag(s,[TL(yy),terr(TL(yy),0)+.5,0],fade(t,t0,t1),130,560);
  for(const[s0,yy,t0]of[['TODAY',0,tCount],['COLOSSEUM',2000,y2k-.4],['PYRAMID',4500,y45-.3],['STONEHENGE',5000,y5k-.4]]){if(t<t0)continue;const q=proj(TL(yy),terr(TL(yy),0)+.5,0);if(!q[2])continue;X.globalAlpha=a;X.fillStyle=CY;X.beginPath();X.arc(q[0],q[1],17,0,7);X.fill();X.globalAlpha=1}
  mk('TODAY',0,tCount-.1,w('count','colosseum')-.1);mk('COLOSSEUM',2000,w('count','colosseum')-.1,y45-.3);mk('PYRAMID',4500,y45-.3,y5k-.4);mk('STONEHENGE',5000,y5k-.4,y116-1.1);mk('GÖBEKLI TEPE',11600,y116-.3,tFarm+.4)}
 tag('GAZELLES',(()=>{const[x,z]=gzPos(5,t);return[x,terr(x,z)+1,z]})(),fade(t,w('farm','stonehenge')-.3,w('farm','builders')),170,600);
 tag('WILD WHEAT',[108,terr(108,24)+.8,24],fade(t,w('farm','helped')-.3,w('farm','debated')),200,600);
 tag('RUBBLE',[-3,kf(fillK,t),3],fade(t,w('buried','over')-.1,w('buried','buried')+.4),190,600);
 tag('MORE HILLS',[-420,terr(-420,-460)+2,-460],fade(t,w('end','what')-.1,w('end','hills')+.3),150,560)}
