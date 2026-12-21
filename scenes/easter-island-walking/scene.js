// ---------- layout (metres, island shrunk to ~1.8 km): Rano Raraku crater at 450,-150 · quarry on its south-west slope · road from the quarry west to Ahu West (-650,240) · Ahu Tongariki (560,420) · village by Ahu West · 2012 field at -260,-420 ----------
const hemi=new T.HemisphereLight('#cfe0ff','#7a6a48',.85);S.add(hemi);
const RC=[450,-150];
const isl=(x,z)=>{const a=Math.atan2(z,x),r=Math.hypot(x,z)*(1+.18*Math.sin(3*a));return r};
function terr(x,z){const r=isl(x,z),m=1-ss(760,920,r);let y=-40+52*m+7*m*n2(x*.006,z*.006)+2.5*n2(x*.03,z*.03)*m;
 const d=Math.hypot(x-RC[0],z-RC[1]);y+=m*(95*Math.pow(Math.max(0,1-d/300),1.3));y-=m*55*ss(95,40,d);
 const k=Math.hypot(x+700,z+500);y+=m*45*Math.pow(Math.max(0,1-k/330),1.5);
 const fx=Math.hypot(x+260,z+420);y=mix(y,12,ss(90,40,fx)*m);
 return y}
const GR=ground('grass',0,0,4000,480);
const SEA=sea(0,0,0,40000,40000);
// ---------- moai ----------
function moaiGeo(c='#6d5f50',lean=0){const P=[],C2='#5c4f42';
 const box3=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
 const tor=new T.CylinderGeometry(.17,.2,.58,4,1);tor.rotateY(Math.PI/4);tor.scale(1.05,1,.62);P.push([tor.translate(0,.29,0),c]);
 const hd=new T.CylinderGeometry(.13,.15,.42,4,1);hd.rotateY(Math.PI/4);hd.scale(1,1,.85);P.push([hd.translate(0,.78,-.005),c]);
 P.push([box3(.25,.05,.07,0,.93,.07),C2],[box3(.06,.17,.06,0,.79,.11),c],[box3(.11,.025,.04,0,.68,.1),C2],[box3(.16,.06,.1,0,.6,.06),c]);
 for(const s of[-1,1])P.push([box3(.03,.22,.05,s*.14,.8,0),c],[box3(.045,.4,.06,s*.19,.3,.03),C2],[box3(.12,.035,.05,s*.08,.14,.11),C2]);
 const g=merge(P);if(lean)g.rotateX(lean);return g}
const moaiM=vcM;
function moai(h,x,z,ry=0,o={}){const g=new T.Group();g.position.set(x,(o.y??terr(x,z))+(o.dy||0),z);g.rotation.y=ry;S.add(g);const m=mesh(moaiGeo(o.col,o.lean||0),moaiM,0,0,0,g);m.scale.setScalar(h);m.castShadow=m.receiveShadow=true;
 if(o.pukao){mesh(cyl(.13*h,.14*h,.1*h,0,1.04*h,-.01*h,12),LM('#8a3a26'),0,0,0,g).castShadow=true}
 if(o.eyes)for(const s of[-1,1]){mesh(new T.SphereGeometry(.028*h,10,8).scale(1.3,.8,.4),LM('#f4f0e6'),s*.055*h,.86*h,.1*h,g);mesh(new T.SphereGeometry(.013*h,8,6),LM('#6a1a10'),s*.055*h,.86*h,.112*h,g)}
 g.userData.m=m;return g}
// ---------- quarry on the outer slope of Rano Raraku ----------
const slopeN=(x,z)=>{const e=1;return new T.Vector3(terr(x-e,z)-terr(x+e,z),2*e,terr(x,z-e)-terr(x,z+e)).normalize()};
function lying(h,x,z,ang,sink,col){const g=new T.Group();g.position.set(x,terr(x,z)-sink,z);const n=slopeN(x,z);g.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n);g.rotateZ(ang);S.add(g);const m=mesh(moaiGeo(col||'#76685a'),vcM,0,-h*.5,0,g);m.scale.setScalar(h);m.castShadow=m.receiveShadow=true;return g}
const QF=[350,-60];
const carved=[[330,-75,.3,4,.25],[352,-88,.1,5,.3],[372,-70,-.2,4.5,.35],[340,-100,.5,3.8,.2],[388,-92,0,6,.4],[318,-92,.2,4.2,.3]].map(([x,z,a,h,s])=>lying(h,x,z,a,s*h*.05));
const GIG=lying(21.6,300,-130,.35,1.2,'#7a6c5c');
const heads=[];for(let i=0;i<16;i++){const x=300+hash(i,1)*110,z=-30+hash(i,2)*55;heads.push(moai(4+hash(i,3)*2.5,x,z,-2.1+hash(i,4)*.8,{dy:-(2.2+hash(i,5))}))}
const quarryWorkers=[];[[334,-73],[350,-86],[355,-90],[370,-68],[386,-90],[328,-77]].forEach(([x,z],i)=>{const o=mesh(person(['#d9c9a8','#b89a6a','#c9b896'][i%3],false),vcM,x+1.4,terr(x+1.4,z+1),z+1);o.rotation.y=-1+i;quarryWorkers.push(o)});
// ---------- the road ----------
const RD=[[380,-40],[60,-170],[-545,190]];const roadP=s=>{const u=1-s;return[u*u*RD[0][0]+2*u*s*RD[1][0]+s*s*RD[2][0],u*u*RD[0][1]+2*u*s*RD[1][1]+s*s*RD[2][1]]};
const roadDir=s=>{const a=roadP(Math.max(0,s-.002)),b=roadP(Math.min(1,s+.002));return Math.atan2(b[0]-a[0],b[1]-a[1])};
{const N=500,pos=[],idx=[];for(let i=0;i<=N;i++){const s=i/N,[x,z]=roadP(s),a=roadDir(s),nx=Math.cos(a),nz=-Math.sin(a);for(const k of[-1,-.5,0,.5,1]){const px=x+nx*k*2.25,pz=z+nz*k*2.25;pos.push(px,terr(px,pz)+.06-.12*(1-k*k),pz)}if(i<N)for(let j=0;j<4;j++){const q=i*5+j;idx.push(q,q+5,q+1,q+1,q+5,q+6)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,LM('#8a6a4a'));m.receiveShadow=true;S.add(m)}
const roadMoai=[[.18,1.4],[.3,-1.4],[.52,1.4],[.66,-1.4],[.8,1.4]].map(([s,f],i)=>{const[x,z]=roadP(s);const g=moai(4.2,x+2,z,roadDir(s)+(f>0?Math.PI:0),{lean:.1,dy:.3});g.rotation.x=0;g.userData.m.rotation.x=f*1.05;g.userData.m.position.y=.4;return g});
// ---------- ahu ----------
function ahu(x,z,ang,n,o={}){const g=new T.Group();const y=terr(x,z);g.position.set(x,y,z);g.rotation.y=ang;S.add(g);const W=n*4.2+4;
 const P=[];for(let i=0;i<Math.ceil(W/1.6);i++)for(let j=0;j<2;j++)P.push([new T.BoxGeometry(1.5,.9,1.2).translate(-W/2+.8+i*1.6+(j%2)*.4,.45+j*.92,-2.9),['#5a554e','#4d4943','#625c54'][(i+j)%3]]);P.push([new T.BoxGeometry(W,1.9,6).translate(0,.9,0),'#57524a'],[new T.BoxGeometry(W+6,.3,9).translate(0,.1,1),'#6a665e']);mesh(merge(P),vcM,0,0,0,g).receiveShadow=true;
 const list=[];for(let i=0;i<n;i++){const h=o.h?o.h(i):5+hash(i,9)*2.5;const m=moai(h,0,0,0,{y:0,pukao:o.pukao&&hash(i,8)>.4,eyes:o.eyes});g.add(m);m.position.set(-W/2+2+i*4.2+2,1.85,0);list.push(m)}return{g,list,y}}
const AW=ahu(-560,200,Math.atan2(560,-200)+Math.PI,7,{pukao:true,eyes:true});
const AT=ahu(420,300,Math.atan2(-420,-300),15,{h:i=>4.5+hash(i,7)*4});
// ---------- village, gardens, palms ----------
const hareG=(()=>{const g=new T.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2);g.scale(1.6,1.6,5.5);return g})();
const vil=[];for(let i=0;i<9;i++){const x=-470+hash(i,1)*80,z=100+hash(i,2)*80;const o=mesh(hareG,LM('#9a8352'),x,terr(x,z),z);o.rotation.y=hash(i,3)*.8;o.castShadow=true;vil.push(o);mesh(new T.TorusGeometry(1,.12,4,20).scale(1.7,5.6,1).rotateX(Math.PI/2),LM('#4a4540'),x,terr(x,z)+.05,z).rotation.z=o.rotation.y}
const gardens=[];for(let i=0;i<26;i++){const x=-380+hash(i,11)*120,z=20+hash(i,12)*120;const o=mesh(new T.TorusGeometry(1.6,.35,5,14).rotateX(Math.PI/2),LM('#4a4540'),x,terr(x,z)+.15,z);gardens.push(o);const p=mesh(new T.SphereGeometry(.9,8,6).scale(1,.55,1),LM('#3f7a2e'),x,terr(x,z)+.25,z);gardens.push(p)}
const mulch=[];for(let i=0;i<220;i++){const x=-370+hash(i,21)*110,z=30+hash(i,22)*110;mulch.push([x,terr(x,z)+.1,z,.3+hash(i,23)*.4,.25,.3+hash(i,24)*.3,hash(i,25)*6])}const MU=inst(new T.DodecahedronGeometry(1,0),LM('#3a3632'),mulch);
const palmList=[];for(let i=0;i<900;i++){const x=(hash(i,31)-.5)*1500,z=(hash(i,32)-.5)*1400;if(isl(x,z)>700||terr(x,z)<4)continue;if(Math.hypot(x+260,z+420)<120||Math.hypot(x-RC[0],z-RC[1])<110)continue;palmList.push([x,z,1.6+hash(i,33)*1.2])}const PALMS=palms(palmList);
const nuts=[];for(let i=0;i<14;i++){const o=mesh(new T.SphereGeometry(.05,8,6).scale(1,.8,1),LM('#5a3a1a'),-420+hash(i,41)*.8,terr(-420,60)+.05,60+hash(i,42)*.8);nuts.push(o)}
const rats=[0,1,2].map(i=>{const g=new T.Group();mesh(merge([[new T.SphereGeometry(1,10,8).scale(.05,.045,.09).translate(0,.05,0),'#6e6358'],[new T.SphereGeometry(.03,8,6).translate(0,.07,.08),'#6e6358'],[cyl(.008,.004,.16,0,.04,-.15,4).rotateX(1.2),'#b08a7a']]),vcM,0,0,0,g);S.add(g);return g});
// ---------- people ----------
const TAPA=['#e3d4b0','#c9a86a','#b5794a','#d8c39a','#8a5a3a','#efe6cf'];
function people(n,col){return Array.from({length:n},(_,i)=>{const o=mesh(person(col?col(i):TAPA[i%6],false),vcM);o.castShadow=true;return o})}
// the walking moai on the road, with its three rope teams
const WM=moai(4,0,0,0,{y:0,lean:-.12,col:'#6a5c4e'});const ropes=[0,1,2].map(()=>mesh(new T.CylinderGeometry(.035,.035,1,5),LM('#c8a46a')));
const teamL=people(7),teamR=people(7),teamB=people(4);
function rodTo(o,a,b){const d=b.clone().sub(a);o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,d.length(),1);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
function walkScene(m,team,ropes,x,z,dir,t,scale,on){m.visible=on;team.forEach(a=>a.forEach(o=>o.visible=on));ropes.forEach(r=>r.visible=on);if(!on)return;
 const ph=t*2.2,fw=new T.Vector3(Math.sin(dir),0,Math.cos(dir)),sd=new T.Vector3(fw.z,0,-fw.x);const adv=2.5*Math.sin(t*.06)*scale;const px=x+fw.x*adv,pz=z+fw.z*adv;
 m.position.set(px,terr(px,pz)+.04*scale*Math.abs(Math.sin(ph)),pz);m.rotation.set(0,dir+.16*Math.sin(ph),0);m.rotateZ(.09*Math.sin(ph));
 const head=new T.Vector3(0,.86*scale*4,0).applyEuler(m.rotation).add(m.position);
 const [L_,R_,B_]=team;const put=(arr,side,back,k)=>arr.forEach((o,i)=>{const lx=px+sd.x*side*(4+i*.25)+fw.x*(back+i*.9*(back<0?-1:1)),lz=pz+sd.z*side*(4+i*.25)+fw.z*(back+i*.9*(back<0?-1:1));const pull=side?Math.max(0,Math.sin(ph)*side):0;o.position.set(lx+sd.x*side*pull*.3,terr(lx,lz),lz+sd.z*side*pull*.3);o.rotation.set(-.25*(side?1:.5),dir+(side?side*Math.PI/2:Math.PI)*(back<0?1:0)+(side?-side*Math.PI/2:0),0)});
 put(L_,1,2,0);put(R_,-1,2,0);put(B_,0,-4,0);
 rodTo(ropes[0],head,L_[3].position.clone().add(new T.Vector3(0,1.2,0)));rodTo(ropes[1],head,R_[3].position.clone().add(new T.Vector3(0,1.2,0)));rodTo(ropes[2],head,B_[1].position.clone().add(new T.Vector3(0,1.2,0)))}
// the old rollers idea: a statue on its back on a wooden sledge over logs, hauled by a crowd
const SLG=new T.Group();{const x=-120,z=-95;SLG.position.set(x,terr(x,z),z);SLG.rotation.y=-.6;S.add(SLG);mesh(merge([[new T.BoxGeometry(.3,.3,7).translate(-1,.45,0),'#6a4a2a'],[new T.BoxGeometry(.3,.3,7).translate(1,.45,0),'#6a4a2a'],...[0,1,2,3,4,5].map(i=>[new T.BoxGeometry(2.4,.2,.25).translate(0,.62,-3+i*1.2),'#7a5a36']),...[0,1,2,3,4].map(i=>[cyl(.16,.16,3,0,0,0,8).rotateZ(Math.PI/2).translate(0,.16,-3.6+i*1.8),'#8a6a40'])]),vcM,0,0,0,SLG);const m=mesh(moaiGeo('#6d5f50'),vcM,0,.75,-2.2,SLG);m.scale.setScalar(4.5);m.rotation.x=Math.PI/2;m.castShadow=true;const pp=people(24);pp.forEach((o,i)=>{o.position.set((i%2?1:-1)*(1.2+(i%4>1?.8:0)),0,6+Math.floor(i/4)*1.3);o.rotation.set(-.3,0,0);SLG.add(o)});[-1,1].forEach(k=>{const r=mesh(new T.CylinderGeometry(.04,.04,9,5),LM('#c8a46a'),k*1.5,.9,7.2,SLG);r.rotation.x=Math.PI/2})}
// the 2012 replica in a field, with people in modern clothes
const EXP=[-260,-420];const REP=moai(3,0,0,0,{y:0,lean:-.12,col:'#a4a29a'});const ropesE=[0,1,2].map(()=>mesh(new T.CylinderGeometry(.03,.03,1,5),LM('#e0c890')));
const MOD=['#2a5fa8','#d43a3a','#f2f2f2','#2e8b57','#f0b030','#555555'];const teamE=[people(7,i=>MOD[i%6]),people(7,i=>MOD[(i+3)%6]),people(4,i=>MOD[(i+1)%6])];
// canoe, Dutch ships
const CANOE=new T.Group();S.add(CANOE);mesh(merge([[new T.BoxGeometry(.9,.8,14).translate(-2,.2,0),'#5a3a22'],[new T.BoxGeometry(.9,.8,14).translate(2,.2,0),'#5a3a22'],[new T.BoxGeometry(5,.15,6).translate(0,.7,0),'#8a6a40'],[cyl(.08,.08,8,0,4.5,1,6),'#5a3a22']]),vcM,0,0,0,CANOE);{const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(-2.2,4,-1.2,7.5);s.lineTo(0,4.2);s.lineTo(1.2,7.5);s.quadraticCurveTo(2.2,4,0,0);const m=mesh(new T.ShapeGeometry(s),new T.MeshLambertMaterial({color:'#d9c29a',side:T.DoubleSide}),0,1.2,1.1,CANOE);}
people(6).forEach((o,i)=>{o.position.set((i%3-1)*1.4,.78,(Math.floor(i/3)-.5)*2.6);CANOE.add(o)});
const DUTCH=[0,1,2].map(i=>{const b=ship('#efe7d6');b.scale.setScalar(.9);S.add(b);return b});
// ---------- environment presets ----------
const ENV={day:{sun:[.5,.55,.35],si:4.1,sc:'#fff4e0',hi:.85,hc:'#cfe0ff',ex:1.0,fog:.00028,fc:'#bccfe2'},
 night:{sun:[.35,.08,-.9],si:.9,sc:'#8ea6ff',hi:.32,hc:'#4a5a8a',ex:.8,fog:.0006,fc:'#0e1a38'},
 dusk:{sun:[-.6,.12,.5],si:3.0,sc:'#ffb070',hi:.55,hc:'#e0b0a0',ex:.85,fog:.0004,fc:'#e6b48c'},
 gold:{sun:[-.4,.22,.7],si:3.6,sc:'#ffd29a',hi:.7,hc:'#ffe0c0',ex:.95,fog:.00032,fc:'#ecd2b0'}};
const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:4500},(_,i)=>{const a=hash(i,1)*6.28,b=Math.acos(hash(i,2)*.95),r=9000;return i%3==0?Math.sin(b)*Math.cos(a)*r:i%3==1?Math.cos(b)*r:Math.sin(b)*Math.sin(a)*r}),3)),new T.PointsMaterial({color:'#dfe8ff',size:1.6,sizeAttenuation:false,fog:false}));S.add(stars);
function setEnv(k){const e=ENV[k];FOG.set(e.fc);stars.visible=k=='night';stars.position.copy(C.position);S.userData.sky.visible=k!='night';S.background=k=='night'?new T.Color('#0a1430'):null;sunD.set(...e.sun).normalize();sun.intensity=e.si;sun.color.set(e.sc);hemi.intensity=e.hi;hemi.color.set(e.hc);R.toneMappingExposure=e.ex;S.fog.density=e.fog;S.fog.color.set(e.fc)}
// ---------- shots: one per line ----------
const Lid=Object.keys(L);
const P3=(x,z,dy=0)=>[x,terr(x,z)+dy,z];
const wpos=s=>roadP(s),WS=.34;
const [wx,wz]=roadP(WS),wdir=roadDir(WS);const fw=[Math.sin(wdir),Math.cos(wdir)],sd=[fw[1],-fw[0]];
const W3=(f,s,dy)=>{const x=wx+fw[0]*f+sd[0]*s,z=wz+fw[1]*f+sd[1]*s;return[x,terr(x,z)+dy,z]};
const E3=(f,s,dy)=>{const x=EXP[0]+f,z=EXP[1]+s;return[x,terr(x,z)+dy,z]};
const AWp=(f,s,dy)=>{const g=AW.g,v=new T.Vector3(s,dy,f).applyAxisAngle(new T.Vector3(0,1,0),g.rotation.y).add(g.position);return v.toArray()};
const ATp=(f,s,dy)=>{const g=AT.g,v=new T.Vector3(s,dy,f).applyAxisAngle(new T.Vector3(0,1,0),g.rotation.y).add(g.position);return v.toArray()};
const SP={
a1:['night',W3(-26,14,7),W3(0,0,3),W3(-18,9,4),W3(1,0,3)],a2:['night',W3(8,-6,1.6),W3(0,0,3.4),W3(5,-9,1.4),W3(2,0,3.4)],a3:['dusk',ATp(40,-40,14),ATp(0,0,5),ATp(30,-10,9),ATp(0,0,5)],a4:['day',[-1300,350,1200],[0,0,0],[-1000,280,900],[0,0,0]],a4b:['day',[-900,40,1300],[0,10,0],[-700,30,1050],[0,10,0]],
b1:['day',[1500,300,900],[0,0,0],[1200,240,700],[0,0,0]],b2:['day',[3600,70,3600],[0,30,0],[3200,60,3200],[0,30,0]],b2b:['day',[-900,520,900],[100,0,-100],[-700,430,700],[100,0,-100]],b3:['day',[40,6,-1060],[0,2,-990],[30,5,-1010],[0,2,-960]],b3b:['day',[-200,500,-2200],[0,0,-300],[-150,400,-1800],[0,0,-300]],
b4:['day',[18,4,-950],[0,2,-990],[12,3.5,-945],[0,2.5,-985]],b5:['day',[-200,60,300],[0,20,0],[-150,40,200],[50,20,0]],b6:['day',P3(-420,200,14),P3(-430,140,2),P3(-440,190,10),P3(-440,140,2)],
c1:['day',AWp(14,-6,4),AWp(0,0,6),AWp(11,-3,4.4),AWp(0,0,6)],c2:['day',[200,140,250],[RC[0],50,RC[1]],[250,120,150],[RC[0],50,RC[1]]],c3:['day',P3(345,-78,2.8),P3(352,-88,.6),P3(347,-81,2.2),P3(352,-88,.6)],
c4:['day',P3(364,-62,3.2),P3(372,-70,.6),P3(367,-64,2.4),P3(372,-70,.6)],c4b:['day',P3(325,-55,12),P3(352,-82,1),P3(333,-62,9),P3(352,-82,1)],c5:['day',P3(395,-75,3),P3(388,-92,1),P3(392,-80,2.4),P3(388,-92,1)],
c5b:['day',P3(318,30,2.4),P3(335,5,2.6),P3(322,24,2),P3(335,5,2.6)],c6:['day',P3(320,40,14),P3(355,-30,2),P3(310,55,20),P3(355,-30,2)],c7:['day',P3(330,-68,5),P3(345,-85,1),P3(335,-73,4),P3(345,-85,1)],
c8:['day',P3(282,-112,7),P3(302,-131,1),P3(286,-116,5),P3(302,-132,1)],c9:['day',AWp(9,5,2.5),AWp(0,1,4),AWp(7,6,2.2),AWp(0,0,4)],
d1:['day',ATp(120,-60,40),ATp(0,0,4),ATp(90,-30,28),ATp(0,0,4)],d2:['day',W3(12,10,6),W3(0,0,2),W3(8,8,4),W3(0,0,2)],d3:['day',W3(-70,50,40),W3(0,0,2),W3(-45,30,26),W3(0,0,2)],
d4:['day',P3(-108,-84,4),P3(-120,-95,1),P3(-111,-86,3),P3(-120,-95,1)],d4b:['day',P3(-95,-70,10),P3(-122,-98,1),P3(-100,-74,8),P3(-124,-100,1)],d5:['day',[-200,60,300],[0,20,0],[-100,50,240],[0,20,0]],
d6:['day',[-1180,20,360],[-1060,8,300],[-1140,18,320],[-1000,8,300]],d7:['dusk',[-300,240,500],[0,0,0],[-200,180,360],[0,0,0]],d8:['day',...(()=>{const[x,z]=roadP(.5);return[[x+30,terr(x,z)+20,z+30],[x,terr(x,z),z],[x+18,terr(x,z)+12,z+18],[x,terr(x,z),z]]})()],
e1:['day',P3(380,10,80),P3(0,-80,0),P3(300,0,60),P3(0,-80,0)],e2:['day',(()=>{const[x,z]=roadP(.25);return[x+6,terr(x,z)+3,z+6]})(),(()=>{const[x,z]=roadP(.3);return[x,terr(x,z),z]})(),(()=>{const[x,z]=roadP(.25);return[x+3,terr(x,z)+2,z+3]})(),(()=>{const[x,z]=roadP(.31);return[x,terr(x,z),z]})()],
e3:['day',...(()=>{const[x,z]=roadP(.52);return[[x+14,terr(x,z)+6,z+12],[x+2,terr(x,z)+1,z],[x+10,terr(x,z)+4,z+9],[x+2,terr(x,z)+1,z]]})()],e4:['day',...(()=>{const[x,z]=roadP(.18);return[[x+10,terr(x,z)+3,z-8],[x+2,terr(x,z)+.5,z],[x+8,terr(x,z)+2.6,z-6],[x+2,terr(x,z)+.5,z]]})()],
e4b:['day',...(()=>{const[x,z]=roadP(.66);return[[x+8,terr(x,z)+2.5,z+6],[x+2,terr(x,z)+.5,z],[x+6,terr(x,z)+2,z+4],[x+2,terr(x,z)+.5,z]]})()],e5:['day',W3(-10,10,4),W3(0,0,2.4),W3(-6,7,3),W3(0,0,2.4)],
e6:['day',W3(4,6,1),W3(0,0,1),W3(3,5,.8),W3(0,0,1.2)],e7:['day',W3(12,3,3),W3(0,0,2.5),W3(9,2,2.6),W3(0,0,2.5)],e7b:['day',W3(14,0,7),W3(0,0,0),W3(10,0,5),W3(2,0,0)],e8:['day',W3(-8,-8,3),W3(0,0,2),W3(-6,-6,2.6),W3(0,0,2)],
f1:['day',E3(14,12,4),E3(0,0,2),E3(10,9,3),E3(0,0,1.8)],f2:['day',E3(5,4,1.6),E3(0,0,1.4),E3(4,3,1.4),E3(0,0,1.4)],f3:['day',E3(-7,8,4),E3(0,0,2),E3(-5,6,3),E3(0,0,2)],f4:['day',E3(9,-2,2),E3(0,0,1.6),E3(7,-1,1.8),E3(0,0,1.6)],
f4b:['day',W3(10,-6,3),W3(0,0,3),W3(8,-5,2.6),W3(0,0,3)],f5:['day',E3(-16,14,8),E3(0,0,1),E3(-12,10,6),E3(2,0,1)],f5b:['day',W3(-20,-16,9),W3(0,0,2),W3(-15,-12,7),W3(2,0,2)],
f6:['dusk',W3(-14,12,3),W3(0,0,3.6),W3(-10,9,2.4),W3(0,0,3.8)],f7:['day',E3(10,10,5),E3(0,0,1),E3(8,6,4),E3(0,0,1)],f8:['day',P3(300,60,30),P3(350,-40,0),P3(310,45,22),P3(350,-40,0)],
g1:['day',AWp(40,-15,8),AWp(0,0,3),AWp(30,-8,6),AWp(0,0,3)],g2:['day',AWp(22,10,5),AWp(0,0,4),AWp(18,4,4),AWp(0,0,4)],g2b:['day',AWp(-14,-10,6),AWp(0,0,2),AWp(-11,-8,5),AWp(0,0,2)],g3:['day',AWp(10,-12,3),AWp(0,-8,4),AWp(8,-9,2.6),AWp(0,-8,4)],
g4:['day',AWp(7,4,6),AWp(0,4,8),AWp(5,3,7),AWp(0,4,8)],g5:['day',AWp(3,-2,6.5),AWp(0,-1.9,7.2),AWp(2.2,-1.8,7),AWp(0,-1.9,7.2)],g5b:['dusk',AWp(30,0,2),AWp(0,0,5),AWp(24,0,2.2),AWp(0,0,5)],
h1:['dusk',ATp(80,40,20),ATp(0,0,5),ATp(60,20,14),ATp(0,0,5)],h2:['day',P3(-410,68,1.2),P3(-420,60,.2),P3(-415,64,.8),P3(-420,60,.1)],h3:['day',P3(-419.2,60.9,.35),P3(-420,60.3,0),P3(-419.4,60.7,.3),P3(-420,60.3,0)],
h4:['day',P3(-260,-20,30),P3(-320,80,0),P3(-280,0,22),P3(-320,80,0)],h4b:['day',P3(-340,50,6),P3(-320,80,0),P3(-335,58,4),P3(-320,80,0)],h5:['day',[-1080,12,330],[-560,20,200],[-1000,10,320],[-560,20,200]],
h6:['dusk',[-900,30,500],[-560,10,200],[-850,20,420],[-560,10,200]],h7:['dusk',AWp(18,-10,5),AWp(0,0,1),AWp(14,-6,4),AWp(0,0,1)],h7b:['dusk',AWp(12,-14,4),AWp(3,0,.5),AWp(10,-11,3),AWp(3,0,.5)],
i1:['day',ATp(60,-20,10),ATp(0,0,5),ATp(40,-35,8),ATp(0,0,5)],i2:['day',[900,600,1200],[100,0,0],[700,450,900],[100,0,0]],i3:['gold',P3(300,40,6),P3(340,-10,3),P3(310,30,4),P3(340,-10,3)],i3b:['day',ATp(18,6,2),ATp(0,6,4),ATp(14,8,2),ATp(0,6,4)],
i4:['gold',P3(280,70,10),P3(350,-50,3),P3(295,50,7),P3(350,-50,3)],j1:['gold',W3(-30,18,10),W3(0,0,3),W3(-20,12,6),W3(2,0,3)],j1b:['gold',ATp(50,-30,12),ATp(0,0,5),ATp(70,-50,20),ATp(0,0,5)],j2:['gold',ATp(30,20,6),ATp(0,0,5),ATp(120,60,40),ATp(0,0,5)]};
const SH=Lid.map(id=>{const s=SP[id]||SP.a4;return[L[id].start-(id=='a1'?L[id].start:.35),s[1],s[2],s[3],s[4],s[0],id]});
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};window.SHT=SH.map((s,i)=>[s[0],i+1<SH.length?SH[i+1][0]:DUR]);
const LA=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));C.position.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));C.lookAt(LA)}
const ids=new Set();const seg=(t,a,b)=>t>=L[a].start-.4&&t<L[b].end+.4;
function update(t,i){cam(t,i);pU.tm.value=t;const id=SH[i][6];setEnv(SH[i][5]);
 const far=C.position.y>1000;C.far=far?60000:20000;C.updateProjectionMatrix();
 PALMS.visible=['b3','b3b','b4','b5','b6','h2','h3','d5'].includes(id)||id=='a4'&&false;
 SLG.visible=['d4','d4b'].includes(id);const walkOn=['a1','a2','a3','d2','e5','e6','e7','e7b','e8','f4b','f5b','f6','j1'].includes(id);
 walkScene(WM,[teamL,teamR,teamB],ropes,wx,wz,wdir,(t-L.a1.start)%30+(walkOn?0:0),1,walkOn);
 const expOn=['f1','f2','f3','f4','f5','f7'].includes(id);walkScene(REP,teamE,ropesE,EXP[0],EXP[1],.4,t%24,.75,expOn);
 // canoe arrives; Dutch ships
 CANOE.visible=['b3','b4'].includes(id);CANOE.position.set(0,.3+.2*Math.sin(t*1.3),-1000+ (t-L.b3.start)*1.6);CANOE.rotation.z=.04*Math.sin(t);
 DUTCH.forEach((b,j)=>{b.visible=['d6','h5','h6'].includes(id);b.position.set((id=='d6'?-1060:-880)-j*40,.2,300+j*50+Math.sin(t*.8+j));b.rotation.y=1.2})
 // rats on palm nuts
 rats.forEach((r,j)=>{r.visible=['h2','h3'].includes(id);r.position.set(-420+.25+j*.18*Math.cos(j*2),terr(-420,60),60.3+j*.2*Math.sin(j*3));r.rotation.y=j*2+Math.sin(t*3+j)*.4});
 // ahu moai: standing until they are pulled down in h7, back up in i1
 const fall=ss(L.h7.start,L.h7.start+3,t)*(t<L.i1.start-.2?1:0);[...AW.list].forEach((m,j)=>{m.rotation.x=fall*(1.45+.05*j%2)*(1-0)*ss(0,1,fall*1.6-j*.08);m.position.z=2.5*m.rotation.x/1.5});
 quarryWorkers.forEach((o,j)=>{o.visible=['c3','c4','c4b','c5'].includes(id)});
 const hiAlt=C.position.y>400;aimShadows(hiAlt?0:C.position.x*.6+LA.x*.4,hiAlt?0:LA.y,hiAlt?0:C.position.z*.6+LA.z*.4,hiAlt?900:Math.min(220,30+C.position.distanceTo(LA)*1.2));
 trav_.visible=false;
 if(['c1','c9','g2'].includes(id)){const v=AWp(6,-2.5,0);moveTraveler(t,v[0],terr(v[0],v[2]),v[2],AW.g.rotation.y+Math.PI,0)}else if(['c6','c7','i3'].includes(id))moveTraveler(t,320,terr(320,-40),-40,-1.8,0);else if(['e8'].includes(id)){const v=W3(3,4,0);moveTraveler(t,v[0],v[1],v[2],wdir+2.2,0)}else if(id=='i3b'){const v=ATp(10,4,0);moveTraveler(t,v[0],terr(v[0],v[2]),v[2],AT.g.rotation.y+Math.PI,0)}}
const CH={b1:['PART 1','THE ISLAND'],c1:['PART 2','THE QUARRY'],d1:['PART 3','THE PROBLEM'],e1:['PART 4','THE ROADS'],f1:['PART 5','THE WALK'],g1:['PART 6','THE ARRIVAL'],h1:['PART 7','WHAT HAPPENED'],i1:['PART 8','TODAY']};
const HUD=[['a1','NIGHT','RAPA NUI'],['b1','NEAREST ISLAND','~2,000 KM'],['c6','MOAI RECORDED','887'],['c9','AVERAGE MOAI','12.5 T'],['e2','ROAD WIDTH','4.5 M'],['f1','TEAM','18 PEOPLE'],['g1','AHU','PLATFORMS'],['h5','YEAR','1722'],['h6','YEAR','1862'],['i1','UNESCO','1995']];
function graphics(t){const i=shotAt(t),id=SH[i][6];let hud=HUD[0];HUD.forEach(h=>{if(t>=L[h[0]].start-.3)hud=h});counter(hud[1],hud[2]);
 for(const k in CH){const a=L[k].start;chapter(CH[k][0],CH[k][1],fade(t,a,a+3.4,.35,.35))}
 if(t<L.b1.start)chapter('','EASTER ISLAND',fade(t,L.a4.start,L.a4.start+3.6,.4,.4));
 callouts([[L.b2.start,L.b2.end,'~2,000 KM',' TO THE NEXT ISLAND'],[L.c2.start,L.c3.end,'RANO RARAKU',' QUARRY'],[L.c6.start,L.c6.end,'887',' MOAI RECORDED'],[L.c7.start,L.c7.end,'397',' NEVER LEFT'],[L.c8.start,L.c8.end,'21.6 M',' EL GIGANTE'],[L.c9.start,L.c9.end,'~4 M · ~12.5 T',' AVERAGE'],[L.d6.start,L.d6.end,'EASTER SUNDAY',' 1722'],[L.e2.start,L.e2.end,'4.5 M',' WIDE, CURVED'],[L.e6.start,L.e6.end,'D-SHAPED BASE',' + FORWARD LEAN'],[L.f2.start,L.f2.end,'~3 M · ~4.4 T',' REPLICA'],[L.f5.start,L.f5.end,'18 PEOPLE',' 100 M IN ~40 MIN'],[L.f7.start,L.f7.end,'STILL',' DEBATED'],[L.g4.start,L.g4.end,'PUKAO',' RED SCORIA'],[L.g5.start,L.g5.end,'1978',' CORAL EYE FOUND'],[L.h6.start,L.h6.end,'1877',' 111 PEOPLE LEFT'],[L.i1.start,L.i1.end,'AHU TONGARIKI',' 15 MOAI'],[L.i2.start,L.i2.end,'UNESCO',' 1995']],t);
 if(id=='e6')tag('FORWARD LEAN',W3(0,0,4.2),fade(t,L.e6.start+.3,L.e6.end),170);if(id=='e2')tag('ROAD',(()=>{const[x,z]=roadP(.3);return[x,terr(x,z),z]})(),fade(t,L.e2.start+.3,L.e2.end),170);if(id=='c8')tag('EL GIGANTE',P3(300,-130,3),fade(t,L.c8.start+.3,L.c8.end),200);if(id=='h3')tag('RAT',[-419.8,terr(-420,60)+.1,60.4],fade(t,L.h3.start+.3,L.h3.end),130);if(id=='d6')tag('ROGGEVEEN\'S SHIPS',[-1080,20,330],fade(t,L.d6.start+.3,L.d6.end),170)}
window.thumb=()=>{const t=L.a2.start+2;const i=shotAt(t);pU.tm.value=t;update(t,i);setEnv('gold');C.position.set(...W3(-12,-8,2.2));C.lookAt(...W3(0,0,3.6));C.updateMatrixWorld();S.userData.sky.position.copy(C.position);R.render(S,C);X.drawImage(R.domElement,0,0);const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(.55,'rgba(4,8,20,0)');g.addColorStop(1,'rgba(4,8,20,.8)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('THEY WALKED',960,1010,'800 190px BC',YE,'center',30);return cv.toDataURL('image/jpeg',.94)};
