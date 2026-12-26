// ---------- layout: Stonehenge at the origin on Salisbury Plain, the Avenue (entrance) toward +z. North on the ground is direction NV (-x,+z):
// the woods where the sarsens came from and, far beyond, Scotland. A river crosses the Avenue at z ~ 118. A hauling sledge comes in from the north.
const w=(id,x,n=0)=>at(id,x,n);const NV=[-Math.SQRT1_2,Math.SQRT1_2];
const bump=(x,c,r)=>Math.exp(-Math.pow((x-c)/r,2));const ZR=x=>118+14*Math.sin(x*.011);
function terr(x,z){const r=Math.hypot(x,z);let h=1.5*(n2(x*.003+5,z*.003+2)-.28)*ss(70,260,r)+.12*(n2(x*.05,z*.05)-.5)*ss(20,40,r);
 h+=.8*bump(r,52,2.6)-.42*bump(r,57,1.8);if(z>48)h+=.5*bump(Math.abs(x),7.5,.9)*ss(48,56,z)*ss(ZR(x)-8,ZR(x)-14,z);
 const dr=Math.abs(z-ZR(x));h=mix(h,-.25,ss(30,12,dr));h=mix(h,-2.,ss(9,5,dr));return h}
sunD.set(.45,.75,.55).normalize();S.fog.color.set('#d9dccd');S.fog.density=.0005;R.toneMappingExposure=1.02;sun.intensity=3.9;sun.color.set('#ffe0b0');
ground('grass',0,0,6000,470);const RIV=sea(0,-.6,0,6000,6000);
// ---------- the monument (one sarsen slot at 54 degrees is still being raised) ----------
const RAD=54*Math.PI/180,SH_=stonehenge(0,0,0,[54]),[GU,GL]=SH_.great,[AL1,AL2]=SH_.altar;
const B0=[15.6*Math.sin(RAD),15.6*Math.cos(RAD)],U0=[Math.sin(RAD),Math.cos(RAD)];
const RG=new T.Group();RG.position.set(B0[0],0,B0[1]);RG.rotation.y=RAD;S.add(RG);const RP=new T.Group();RG.add(RP);
{const s=mesh(roughStone(29,.12),sarsenM2,0,-.4,0,RP);s.scale.set(2.1,4.6,1.1);}
// timber crib it was levered up on, and the A-frame shear legs
{const P=[];for(let k=0;k<5;k++)for(let j=0;j<3;j++)P.push([cyl(.14,.14,2.6,0,0,0,7).rotateZ(Math.PI/2).rotateY(k%2?Math.PI/2:0).translate(0,.15+k*.28,-3.2+(k%2?(j-1)*.9:0)+(k%2?0:(j-1)*.01)),'#6f4e2e']);
 for(const s of[-1,1])P.push([cyl(.12,.15,7,0,0,0,7).rotateX(-.45).rotateZ(s*.18).translate(s*1.1,3.1,2.4),'#7a5734']);mesh(merge(P),vcM,0,0,0,RG)}
// heel stone out on the Avenue
{const h=mesh(roughStone(31,.25),sarsenM2,1.5,-.5,78);h.scale.set(2.4,5.4,2.1);h.rotation.set(-.12,.4,.1)}
// round barrows dotted across the plain
{const L2=[];for(let i=0;i<16;i++){const a=hash(i,61)*6.283,r=240+hash(i,62)*700,x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(z-ZR(x))<40)continue;const k=9+hash(i,63)*8;L2.push([x,terr(x,z)-.3,z,k,1.6+hash(i,64)*1.2,k])}
 inst(new T.SphereGeometry(1,20,10,0,6.283,0,1.57),LM('#4f6a26'),L2)}
// woods to the north (where the sarsens were dragged from) and scattered trees
{const L2=[];for(let i=0;i<700&&L2.length<320;i++){const d=230+Math.pow(hash(i,71),.8)*900,l=(hash(i,72)-.5)*900,x=NV[0]*d+NV[1]*l,z=NV[1]*d-NV[0]*l;if(Math.abs(z-ZR(x))<24)continue;const k=.9+.8*hash(i,73);L2.push([x,terr(x,z)-.1,z,k,k,k,hash(i,74)*6])}
 for(let i=0;i<120;i++){const a=hash(i,75)*6.283,r=300+hash(i,76)*1400,x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(z-ZR(x))<24)continue;const k=.9+.6*hash(i,77);L2.push([x,terr(x,z)-.1,z,k,k,k,hash(i,78)*6])}inst(oak,vcM,L2)}
// ---------- people ----------
const PCOL=['#a8794a','#d9c9a6','#7b5a3a','#c9a77c','#8c8a6e','#b58a5c'];
{const pts=[];for(let i=0;i<90;i++){const a=hash(i,81)*6.283,r=19+hash(i,82)*28,x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(a-RAD)<.5)continue;if(x<-10&&z>10&&Math.abs(x+z)<14)continue;if(Math.abs(x)<4&&z>15)continue;if(z>24&&x>-6&&x<22)continue;pts.push([x,terr(x,z),z,hash(i,83)*6.28,hash(i,84)>.45?1.1:0])}
 for(let i=0;i<8;i++){const a=(80+hash(i,85)*35)*Math.PI/180,r=17.2+hash(i,86)*2;pts.push([Math.sin(a)*r,0,Math.cos(a)*r,a+3.1,0])}
 crowd(person('#fff',false),pts,PCOL)}
// raising crew: two lines on the ropes, leaning out away from the circle
const crewG=(n,sd)=>{const g=person('#fff',false).clone(),ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,sd)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,CO.set(PCOL[i%6]).multiplyScalar(.85+.3*hash(i,sd+1)));S.add(m);return m};
const CR=crewG(24,91),HL=crewG(36,95);
const rope=()=>{const m=new T.Mesh(box,LM('#b99d6c'));m.castShadow=true;S.add(m);return m};const RR=[rope(),rope()],HR=[rope(),rope()];
const ropeTo=(m,a,b)=>{V.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const l=V.length();m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.set(.06,.06,l);m.lookAt(b[0],b[1],b[2])};
// ---------- the hauling sledge with a sarsen, on timber rails, coming in from the north ----------
const SL=sledge(5.6,2.1,1.15);S.add(SL);const SD=t=>80-.35*t,SRY=Math.atan2(-NV[0],-NV[1]);
{const L2=[];for(let d=58;d<130;d+=.85){const x=NV[0]*d,z=NV[1]*d;L2.push([x,terr(x,z)+.08,z,1,1,1,SRY])}const RL=inst(cyl(.12,.12,3,0,0,0,7).rotateZ(Math.PI/2),wood,L2);RL.name='rails';var RAILS=RL}
// ---------- a log boat carrying a long stone down the river ----------
const altM=mat({color:'#8f9a84'},`float g=fb(vec2(wp.x*2.2,wp.z*3.+wp.y*6.));diffuseColor.rgb*=(.8+.35*g);`);
const BT=logBoat(altM);const BX=t=>-120+1.2*t;
// ---------- effects ----------
const GL_=[];for(let i=0;i<34;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:i%3?'#bff4ff':'#fff2c0',blending:T.AdditiveBlending,depthWrite:false,opacity:0}));s.position.set(-3+hash(i,101)*4.8,.36+hash(i,104)*.08,-4.95+hash(i,102)*.7);s.scale.setScalar(.22+.18*hash(i,103));S.add(s);GL_.push(s)}
const DU=[];for(let i=0;i<34;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#cfc6b4',transparent:true,opacity:0,depthWrite:false}));S.add(s);DU.push(s)}
// ---------- timing ----------
const tFall=w('end','broken')-.1,tLand=tFall+.85,tToday=L.end.start-.1;
// ---------- camera ----------
const CK=[[0,[8,3.2,45],[0,4,0]],[2.6,[12,5.5,50],[0,4,0]],[w('plain','england'),[32,14,52],[4,3,4]],[w('plain','giant'),[37,10,41],[14,3,12]],[w('plain','up'),[35,6.5,31],[13,3.2,10]],
 [w('sarsen','weigh'),[30,3.6,7],[13,4.4,-1]],[w('sarsen','each'),[28,4.5,12],[12,4.2,0]],[w('sarsen','dragged'),[20,8,30],[-20,2,40]],[w('sarsen','25',1),[-18,6,44],[-48,1.5,54]],[w('sarsen','north'),[-24,5,42],[-50,1.5,55]],
 [w('blue','smaller'),[-28,12,20],[-10,1.5,0]],[w('blue','wales'),[-26,12,6],[-10,1,-3]],[w('blue','west'),[-21,12,-2],[-8,1,-4]],
 [w('altar','look'),[-6,13,4],[-.6,0,-4.6]],[w('altar','stone'),[-3,6,1.5],[-.6,.3,-4.6]],[w('altar','tonnes'),[-2.2,4,.4],[-.6,.3,-4.6]],
 [w('test','wales'),[1.2,3.6,.6],[-.8,.3,-4.6]],[w('test','2024'),[1,3,-1],[-.6,.3,-4.6]],[w('test','crystals'),[.4,2.4,-2.3],[-.5,.25,-4.7]],[w('far','matched'),[.2,3,-1.4],[-.6,.3,-4.6]],
 [w('far','scotland'),[-3,28,6],[-25,0,18]],[w('far','700'),[40,140,-50],[-200,0,200]],[w('far','journey'),[70,230,-90],[-420,0,420]],[w('far','age'),[64,220,-84],[-400,0,420]],
 [w('how','dragged'),[-14,24,28],[-45,1,48]],[w('how','mountains')+.05,[-22,19,40],[-46,1,47]],[w('how','rowed')+.15,[-33,14,82],[-62,-.5,110]],[w('how','coast'),[-34,13,84],[-64,-.5,110]],[w('how','debated'),[-30,13,80],[-66,-.5,111]],[w('how','debated')+.45,[-26,13.5,74],[-62,-.5,110]],
 [w('end','today'),[10,17,38],[0,3,-5]],[w('end','fallen'),[14,12.5,29],[0,2,-5]],[w('end','next'),[15,9,40],[0,3.4,-2]],[DUR+.3,[8,3.2,45],[0,4,0]]];
// traveler path [t,x,z]
const TK=[[0,5.2,31],[12,.6,21],[14,0,15.6],[16,.1,11.8],[19,1.6,-1],[21,2.6,-3.2],[41,2.6,-3.2],[43.5,1.6,-1],[46,.1,11.8],[48,0,15.6],[DUR+.3,5,31]];
const tpos=t=>[kf(TK.map(k=>[k[0],k[1]]),t),kf(TK.map(k=>[k[0],k[2]]),t)];
// ---------- per frame ----------
function update(t){moveCamera(CK,t);const today=t>tToday;
 updateCrowds(t);for(const[m]of crowds)if(today)m.visible=false;updateBirds(t,-20,45,10);
 // traveler
 {const p=tpos(t),q=tpos(t+.15),dx=q[0]-p[0],dz=q[1]-p[1],sp=Math.hypot(dx,dz)/.15;const hd=sp>.2?Math.atan2(dx,dz):-1.9;moveTraveler(t,p[0],terr(p[0],p[1]),p[1],hd,clamp(sp/1.2,0,1))}
 // raising the sarsen: from propped up (inward) to upright
 const pr=ss(3.4,8.4,t);RP.rotation.x=-1.32*(1-pr);RG.updateMatrixWorld(true);
 {const top=new T.Vector3(0,4,0).applyMatrix4(RP.matrixWorld);let k=0;for(const s of[-1,1]){const a0=[B0[0]+U0[0]*6+s*.9*U0[1],1.1,B0[1]+U0[1]*6-s*.9*U0[0]];ropeTo(RR[k],[top.x+s*.3*U0[1],top.y,top.z-s*.3*U0[0]],[B0[0]+U0[0]*17+s*.9*U0[1],1.0,B0[1]+U0[1]*17-s*.9*U0[0]]);RR[k].visible=!today;k++}
  for(let i=0;i<24;i++){const s=i%2?1:-1,kk=6.2+(i>>1)*.95,x=B0[0]+U0[0]*kk+s*(.9+.25*hash(i,7))*U0[1],z=B0[1]+U0[1]*kk-s*.9*U0[0];put(CR,i,x,today?-50:terr(x,z),z,1,1,1,RAD+(1-pr)*.0,.22*(1-pr*.8))}CR.instanceMatrix.needsUpdate=true}
 // the sledge and its haulers
 {const d=SD(t),sx=NV[0]*d,sz=NV[1]*d;SL.position.set(sx,terr(sx,sz)+.15,sz);SL.rotation.y=SRY;SL.visible=!today;RAILS.visible=!today;
  const f0=d-2.8-1.2;let k=0;for(const s of[-1,1]){const a=[NV[0]*f0+s*.85*NV[1],1,NV[1]*f0-s*.85*NV[0]],e=d-2.8-1.4-17*.95,b=[NV[0]*e+s*.85*NV[1],1,NV[1]*e-s*.85*NV[0]];a[1]=terr(a[0],a[2])+.9;b[1]=terr(b[0],b[2])+1.0;ropeTo(HR[k],a,b);HR[k].visible=!today;k++}
  for(let i=0;i<36;i++){const s=i%2?1:-1,dd=d-2.8-1.6-(i>>1)*.95,lat=s*(.85+.35*((i>>1)%2?1:-1)*.5),x=NV[0]*dd+lat*NV[1],z=NV[1]*dd-lat*NV[0];put(HL,i,x,today?-50:terr(x,z),z,1,1,1,SRY,.3)}HL.instanceMatrix.needsUpdate=true}
 // boat
 {const x=BX(t),z=ZR(x),dz=ZR(x+1)-z;BT.g.position.set(x,-.62+Math.sin(t*1.7)*.03,z);BT.g.rotation.y=-Math.atan2(dz,1);rowLog(BT,t);BT.g.visible=!today}
 // crystals glint
 const gk=fade(t,w('test','dated')-.3,w('far','matched')+.4,.3,.5);for(let i=0;i<GL_.length;i++){GL_[i].material.opacity=gk*Math.pow(.5+.5*Math.sin(t*(5+hash(i,105)*6)+i*1.7),6)}
 // the great trilithon falls on the Altar Stone
 const fp=clamp((t-tFall)/(tLand-tFall));GU.rotation.x=1.49*fp*fp+(fp>=1?.012*Math.sin(clamp(t-tLand,0,.5)*25)*Math.exp(-(t-tLand)*8):0);
 GL.rotation.z=.25*fp*fp;GL.position.y=GL.userData.y0??(GL.userData.y0=GL.position.y);GL.position.y=GL.userData.y0-1.1*fp*fp;
 const br=ss(tLand,tLand+.15,t);AL1.position.x=-1.85-.09*br;AL1.rotation.z=.05*br;AL2.position.x=.62+.07*br;AL2.rotation.z=-.04*br;
 for(let i=0;i<DU.length;i++){const k=clamp((t-tLand-hash(i,111)*.2)/2.4);const s=DU[i];if(k<=0||k>=1){s.material.opacity=0;continue}
  s.position.set(-1.3+(hash(i,112)-.5)*(3+6*k),.4+k*(1.5+2.5*hash(i,113)),-5.5+hash(i,114)*7);s.scale.setScalar(1.5+5*k*(.6+.6*hash(i,115)));s.material.opacity=.55*(1-k)*ss(0,.08,k)}
 // fog thins as we climb, so the line to Scotland reaches the horizon
 S.fog.density=mix(.0005,.00022,ss(30,140,C.position.y));
 const G2=cr(CK,2,t);aimShadows(G2[0],0,G2[2],clamp(28+C.position.y*1.1,40,280))}
// ---------- overlay ----------
const groundLine=(d0,d1,dir,lat=0,n=48)=>{const P=[];for(let i=0;i<=n;i++){const d=mix(d0,d1,i/n),x=-.6+dir[0]*d,z=-4.6+dir[1]*d;P.push([x,terr(x,z)+.6+d*.004,z])}return P};
function graphics(t){
 const s25=w('sarsen','25',1),b200=w('blue','200'),f700=w('far','700');
 let v='???',sub=null;if(t>=L.sarsen.start&&t<L.altar.start){v=Math.round(kf([[s25-1.2,0],[s25+.05,25],[b200-1.4,25],[b200+.05,200]],t));sub=t<L.blue.start?'SARSEN':'BLUESTONE'}
 else if(t>=L.altar.start){sub='ALTAR STONE';if(t>=w('far','matched')-.1){const x=Math.round(kf([[w('far','matched')-.1,0],[f700+.05,700]],t));v=x+(t>f700+.3?'+':'')}}
 counter('HAULED',v+' KM',sub?'STONE:':null,sub);
 callouts([[w('plain','about')-.3,L.plain.end+.1,'~2500',' BC'],[w('sarsen','weigh')-.2,L.sarsen.end+.1,'SARSEN',' ~25 T'],[w('blue','bluestones')-.2,L.blue.end+.1,'BLUESTONES',' 2-5 T'],[w('altar','five')-.3,L.altar.end+.1,'~4.9 M',' · 6 T'],
  [w('test','2024')-.2,L.test.end+.1,'2024',' STUDY'],[w('far','longest')-.2,L.far.end+.2,'LONGEST',' KNOWN'],[w('how','still')-.15,L.how.end+.3,'STILL',' DEBATED'],[w('end','next')-.2,DUR+1,'LOOK',' DOWN']],t);
 tag('STONEHENGE',[0,6,0],fade(t,.3,L.plain.start-.1),210,560);
 {const top=new T.Vector3(0,4.4,0).applyMatrix4(RP.matrixWorld);tag('RAISING A SARSEN',top.toArray(),fade(t,w('plain','giant')-.3,L.plain.end+.1),190,560)}
 tag('SARSEN',[15.6,4.6,0],fade(t,w('sarsen','these'),w('sarsen','they')),190,600);
 {const d=SD(t);const sp=[NV[0]*d,2.4,NV[1]*d];tag('FROM THE WOODS',sp,fade(t,w('sarsen','dragged'),L.sarsen.end+.1),200,600);tag('BY LAND?',sp,fade(t,L.how.start,w('how','or')-.05),200,640);
  const la=fade(t,w('sarsen','25',1)-.6,L.sarsen.end+.1);if(la>0)line3(Array.from({length:30},(_,i)=>{const dd=d+3+i*14,x=NV[0]*dd,z=NV[1]*dd;return[x,terr(x,z)+.5,z]}),la)}
 tag('BLUESTONE',[-10.82,2.2,-4.7],fade(t,w('blue','bluestones'),L.blue.end+.1),190,600);
 tag('ALTAR STONE',[-.6,.6,-4.6],fade(t,w('altar','altar')-.1,L.altar.end+.3),230,600);
 tag('TINY CRYSTALS',[-.6,.45,-4.4],fade(t,w('test','tiny')-.25,w('far','matched')),240,600);
 {const a=fade(t,w('far','scotland')-.5,L.far.end+.3,.3,.4);if(a>0){const D2=kf([[w('far','scotland')-.5,0],[f700+.05,2600]],t);line3(groundLine(1,Math.max(2,D2),NV),a);const e=groundLine(1,D2,NV,0,1)[1];tag('TO SCOTLAND',e,a*ss(w('far','scotland')-.3,w('far','scotland')+.3,t),160,560)}}
 {const x=BX(t);tag('BY BOAT?',[x,2.6,ZR(x)],fade(t,w('how','rowed'),w('how','debated')+.3),190,640)}
 tag('FALLEN GIANTS',[-1.3,2.2,-3.6],fade(t,w('end','fallen')-.1,w('end','next')+.3),230,560)}
