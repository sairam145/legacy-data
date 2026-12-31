// ---------- layout: the library hall stands at the origin, its open colonnade faces the harbor toward +z.
// Plaza at y=G between the hall (front at z=4) and the quay (edge at z=46). Harbor water beyond, Pharos island far out toward +z.
// Inside: reading hall 48 x 18 m, floor at HY, scroll cabinets along the back wall (z=-13) and side walls.
const G=1.5,HY=2.7,w=(id,x,n=0)=>at(id,x,n),st=id=>L[id].start;
function terr(x,z){let h=mix(G,-6,ss(46,52,z));const r=Math.hypot(x+120,z-950);h=Math.max(h,mix(-6,3,ss(130,95,r)));return h}
S.fog.color.set('#e6d3b4');S.fog.density=.00036;sun.intensity=4.1;
const hemi=S.children.find(o=>o.isHemisphereLight);
ground('paved',0,0,3500,420);sea(0,0,500,6000,1000);
// quay wall
mesh(new T.BoxGeometry(320,8,3),trav,0,G-4,47.2).receiveShadow=true;
{const P=[];for(let x=-150;x<=150;x+=9)P.push([cyl(.3,.36,.8,x,G+.4,45.8,8),'#fff']);mesh(merge(P),grey)}
// ---------- Pharos far out in the harbor ----------
const PH=pharos(-120,950,3);
// ---------- the library hall (new model, moved to kit/parts.js as libraryHall) ----------
const HALL=libraryHall(0,0,G,HY);
// ---------- scroll cabinets (new model: armariumG + scroll instances, in kit/parts.js) ----------
const CAB=[];for(let i=0;i<17;i++){const x=-19.2+i*2.4;if(Math.abs(x-7.2)<.1)continue;CAB.push([x,-13.25,0])}
for(const s of[-1,1])for(let k=0;k<5;k++)CAB.push([s*23.25,-10.5+k*2.4,s>0?-Math.PI/2:Math.PI/2]);
const SCR=scrollShelves(CAB,HY,5,6,4,11);        // [instancedMesh,list] of every scroll
// the Sophocles cabinet: 12 x 10 cells, one play each
const SOPH=scrollShelves([[7.2,-13.25,0]],HY,12,10,1,23);
// ---------- reading tables, the official copies, Hero's steam toy ----------
{const tb=[];for(const[x,z,a,b]of[[-15,-6,1.1,4],[-10.4,-6,1.1,4],[16,-3.5,1.1,4],[0,-8.6,1.8,.9],[13.4,-8.2,1.4,1]]){tb.push([new T.BoxGeometry(a,.09,b).translate(x,HY+.86,z),'#a87a4c']);for(const u of[-1,1])for(const v of[-1,1])tb.push([cyl(.05,.05,.86,x+u*(a/2-.1),HY+.43,z+v*(b/2-.1),6),'#5a3d22'])}mesh(merge(tb),vcM)}
// loose scrolls on the long tables
{const l=[];for(const[x,z]of[[-15,-6],[-10.4,-6],[16,-3.5]])for(let i=0;i<7;i++)l.push([x+(hash(i,x)-.5)*.6,HY+.97,z-1.6+i*.5,1,1,1,hash(i,z)*.4+1.57]);inst(scrollG,vcM,l,i=>CO.set(['#e4cf9f','#d8bf8a','#efdcb0'][i%3]))}
// three official copies in a cedar box on the small table
const OFF=new T.Group();OFF.position.set(0,HY+.91,-8.6);S.add(OFF);mesh(merge([[new T.BoxGeometry(1.2,.06,.6),'#6b3e22'],[new T.BoxGeometry(1.2,.22,.05).translate(0,.11,.3),'#6b3e22'],[new T.BoxGeometry(1.2,.22,.05).translate(0,.11,-.3),'#6b3e22']]),vcM,0,0,0,OFF);
const offM=LM('#f0d9a0',{emissive:'#000'});for(let i=0;i<3;i++){const m=mesh(scrollG,offM,0,.2,-.17+i*.17,OFF);m.rotation.y=Math.PI/2;m.scale.set(1.1,1.1,1.6)}
const offGlow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffd27a',blending:T.AdditiveBlending,depthWrite:false,opacity:0}));offGlow.position.set(0,HY+1.25,-8.6);offGlow.scale.setScalar(3.4);S.add(offGlow);
const AEO=aeolipile();AEO.position.set(13.4,HY+.91,-8.2);S.add(AEO);
// steam puffs from the nozzles
const STM=[];for(let i=0;i<14;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#ffffff',transparent:true,depthWrite:false,opacity:0}));S.add(s);STM.push(s)}
// ---------- the city around ----------
{const h=[];for(let i=0;i<150;i++){const sd=hash(i,1)>.5?1:-1,x=sd*(40+hash(i,2)*260),z=-120+hash(i,3)*158;if(Math.abs(x)<44&&z>-30)continue;h.push([x,z,8+hash(i,4)*9,6+hash(i,5)*8,9+hash(i,6)*7,(hash(i,7)-.5)*.2])}
 for(let i=0;i<60;i++){const x=-38+hash(i,8)*76,z=-30-hash(i,9)*90;h.push([x,z,9+hash(i,10)*6,6+hash(i,11)*6,9+hash(i,12)*6,0])}houses(h)}
temple(85,G,-2);
palms([[-30,14],[30,14],[30,30],[18,38,1.1],[-40,40],[42,36,1.2]]);
// warehouses on the quay to the west (they burn in 48 BC)
const WH_=[[-70,30],[-92,30],[-114,30]];houses(WH_.map(([x,z])=>[x,z,18,7,12,0]),'roman',()=>1);
// ---------- people ----------
crowd(person('#fff',true),walkers(36,-40,40,16,42,3,()=>G),['#efe6d2','#c8553d','#e2c48d','#5f7f8c','#d9d0bc']);
// scholars in the hall: they stand at the tables, walk out in 145 BC, and come back in the What If
const SCH=[[-15.9,-7.2],[-14.1,-5.1],[-15.9,-4.6],[-11.3,-7.4],[-9.5,-5.2],[-11.3,-4.4],[-9.5,-7.6],[15.1,-4.6],[16.9,-2.6],[15.1,-2.2],[-4.8,-11.4],[3.6,-11.6]];
const schM=(()=>{const g=person('#fff',true).clone(),n=SCH.length,ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,5)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,CO.set(['#efe6d2','#d9d0bc','#e2c48d','#cfd8dc','#b9694a'][i%5]));S.add(m);return m})();
// porters carrying scroll buckets (new model capsaG) from the ship at the quay up into the hall
const NP=7,porter=(()=>{const g=person('#fff',false).clone(),ph=new Float32Array(NP*2);for(let i=0;i<NP;i++){ph[i*2]=hash(i,15)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,NP);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<NP;i++)m.setColorAt(i,CO.set(['#efe6d2','#c8553d','#d9b48a','#8a9a6a'][i%4]));S.add(m);return m})();
const caps_=new T.InstancedMesh(capsaG,vcM,NP);caps_.castShadow=true;caps_.frustumCulled=false;S.add(caps_);
const PP=[[-27,G,44.2],[-20,G,30],[-12,G,12],[-8.8,G,7.2],[-7.2,HY,4.2],[-8.2,HY,1.5]];const PL=[];let acc=0;for(let i=1;i<PP.length;i++){acc+=Math.hypot(PP[i][0]-PP[i-1][0],PP[i][2]-PP[i-1][2]);PL.push(acc)}
const pathAt=s=>{let i=0;while(i<PL.length-1&&s>PL[i])i++;const a=PP[i],b=PP[i+1],s0=i?PL[i-1]:0,k=clamp((s-s0)/(PL[i]-s0));return[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k),Math.atan2(b[0]-a[0],b[2]-a[2])]};
// ---------- ships: one docked at the quay, four in the harbor; all burn in 48 BC ----------
const SHP=[[-30,51.6,Math.PI/2,'#e9dcc0',false],[-6,88,.5,'#c9b48f',true],[24,118,-.3,'#a8382c',true],[-40,140,.9,'#e9dcc0',false],[8,175,.2,'#c9b48f',true]].map(([x,z,r,c,o])=>{const s=ship(c,o);s.position.set(x,-.35,z);s.rotation.y=r;s.userData.base=[x,z,r];return s});
const sailMats=SHP.map(s=>s.children.find(c=>c.geometry&&c.geometry.type=='PlaneGeometry').material);
// fire: flames and smoke on every ship and on the warehouses
const FL=[],SM=[];const fireSpots=[...SHP.map((s,i)=>[s,0,0,i]),...WH_.map(([x,z],i)=>[null,x,z,9+i])];
fireSpots.forEach(([s,x,z,k],j)=>{for(let i=0;i<9;i++){const f=new T.Sprite(new T.SpriteMaterial({map:glowT,color:i%2?'#ffb347':'#ff6a1a',blending:T.AdditiveBlending,depthWrite:false,opacity:0}));S.add(f);FL.push([f,s,x,z,i,j])}
 for(let i=0;i<10;i++){const m=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#3b342f',transparent:true,depthWrite:false,opacity:0}));S.add(m);SM.push([m,s,x,z,i,j])}});
const fireL=new T.PointLight('#ff8a3a',0,0,0);fireL.position.set(-10,25,70);S.add(fireL);
// golden burst when the traveler makes the one change
const BUR=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffd860',blending:T.AdditiveBlending,depthWrite:false,opacity:0}));S.add(BUR);
// dust in the light during the decline
const DST=[];for(let i=0;i<40;i++){const d=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#fff2d0',blending:T.AdditiveBlending,depthWrite:false,opacity:0}));d.scale.setScalar(.09);S.add(d);DST.push(d)}
// ---------- timing ----------
const tReal=w('real','285'),t145=w('fire','145'),t48=w('fire','48'),tWI=st('whatif'),tS7=w('soph','seven'),tRest=w('soph','rest');
const fireK=t=>Math.max(1-ss(2.9,3.6,t),Math.min(ss(w('fire','caesar')-.3,t48+.2,t),1-ss(st('fade')-.4,st('fade')+.6,t)),ss(DUR-.75,DUR-.05,t));
const emptyK=t=>Math.min(ss(st('fade'),w('fade','copied')+.2,t)*.9,1-ss(tWI+.4,w('whatif','stopped')+.2,t));
// ---------- camera ----------
const CK=[[0,[-2.5,4.0,-7.5],[-4,6,120]],[3.0,[-2.8,4.1,-4.6],[-6,6.2,120]],[5.0,[-3,4.9,6.5],[-14,4,60]],[7.4,[-11,10,25],[-30,3,48]],[9.4,[-9,7.2,21],[-3,4.5,0]],
 [11.3,[-3,4.6,8],[-2,4,-12]],[13.0,[-3,4.2,0],[0,3.6,-12]],[15.6,[0,4.7,-5.2],[0,3.3,-9.8]],[17.6,[-1.6,4.1,-7.6],[-3,4,20]],[19.8,[3.5,4.6,-11],[-12,3.2,-2]],[22.0,[2.5,4.7,-11],[-9,3.6,10]],[23.3,[1.4,4.8,-10.6],[-6,6,60]],[25.0,[0,4.8,-10],[-6,7,90]],
 [27.8,[-6.6,4.2,-5.2],[-14,3.4,-13]],[30.4,[-4.6,4.1,-3.4],[-5,3,-12]],[32.8,[4,3.7,-7.2],[7.2,3.3,-13.2]],[36.6,[6.6,3.3,-10.3],[7.2,3.2,-13.3]],[39.0,[10,4,-5.4],[13.4,3.4,-8.2]],
 [41.8,[9.6,3.5,-6.6],[13.4,3.8,-8.2]],[44.2,[-1.4,4,-6.6],[-4,6,120]],[DUR+.3,[-2.5,4.0,-7.5],[-4,6,120]]];
// ---------- traveler path ----------
const TK=[[0,-.8,HY,1.0],[3.4,-.8,HY,1.0],[5.6,3,HY,3.6],[6.8,3.6,G,7.4],[9.4,4.2,G,12.5],[10.2,4.2,G,12.5],[12.6,3.4,G,7.2],[13.6,3,HY,3.8],[16.2,2.2,HY,-4.2],[st('fade')-.2,2.2,HY,-4.2],[st('fade')+2.9,-4.2,HY,-9.4],[42.6,-4.2,HY,-9.4],[DUR-.4,-.8,HY,1.0],[DUR+1,-.8,HY,1.0]];
function travAt(t){let i=1;while(i<TK.length-1&&t>TK[i][0])i++;const a=TK[i-1],b=TK[i],k=clamp((t-a[0])/(b[0]-a[0])),u=k*k*(3-2*k);const d=Math.hypot(b[1]-a[1],b[3]-a[3]);return[mix(a[1],b[1],u),mix(a[2],b[2],u),mix(a[3],b[3],u),d>.1&&k>0&&k<1?Math.atan2(b[1]-a[1],b[3]-a[3]):null,d/(b[0]-a[0])]}
let lastH=0;
function update(t){
 const fk=fireK(t),ek=emptyK(t);
 // light: warm day, orange and smoky in the fire, dimmer in the decline
 sun.intensity=mix(4.1,2.3,fk)*(1-.25*ek);sun.color.set('#ffd9a0').lerp(CO.set('#ff9a50'),fk);hemi.color.set('#9dbfee').lerp(CO.set('#c07850'),fk);hemi.intensity=.78+.25*fk;
 S.fog.color.set('#e6d3b4').lerp(CO.set('#8a6a55'),fk);S.fog.density=.00036+.0011*fk;R.toneMappingExposure=1-.08*ek;fireL.intensity=fk*1.6;
 // ships rock gently; sails go dark when they burn
 SHP.forEach((s,i)=>{const[b0,b1,r]=s.userData.base;s.position.set(b0+(i?Math.sin(t*.05+i)*3:0),-.35+Math.sin(t*1.1+i)*.08,b1);s.rotation.set(Math.sin(t*.9+i)*.02,r,Math.sin(t*.7+i*2)*.025);rowShip(s,t+i);sailMats[i].color.set(['#e9dcc0','#c9b48f','#a8382c','#e9dcc0','#c9b48f'][i]).lerp(CO.set('#2a201a'),fk*.85);sailMats[i].emissive.set('#000')});
 FL.forEach(([f,s,x,z,i,j])=>{const a=fk;if(a<=0){f.visible=false;return}f.visible=true;let px,py,pz,big=j>=5?1.6:1;if(s){V.set((hash(i,j)-.5)*6,1.5+hash(i,j+3)*4+(i%3)*2.2,(hash(i,j+5)-.5)*20);s.localToWorld(V);px=V.x;py=V.y;pz=V.z}else{px=x+(hash(i,j)-.5)*16;py=G+5+hash(i,j+2)*6;pz=z+(hash(i,j+4)-.5)*9}
  const fl=.75+.25*Math.sin(t*(9+hash(i,j)*7)+i*2.1)*Math.sin(t*5.3+j);f.position.set(px,py+fl*1.2,pz);f.scale.setScalar((9+hash(i,j+7)*9)*fl*big*a);f.material.opacity=.95*a});
 SM.forEach(([m,s,x,z,i,j])=>{const a=fk;if(a<=0){m.visible=false;return}m.visible=true;const k=((t*.11+hash(i,j+9))%1);let bx=x,bz=z;if(s){bx=s.position.x;bz=s.position.z}m.position.set(bx+k*14+(hash(i,j)-.5)*6,G+6+k*55,bz-k*6);m.scale.setScalar(10+k*34);m.material.opacity=a*.8*Math.sin(Math.PI*k)});
 // porters bring scroll buckets in from the ship (until the scholars leave)
 for(let i=0;i<NP;i++){const s=((t*1.25+i*8)%(PL[PL.length-1]+4));const on=t<t145-1&&s<PL[PL.length-1];const[x,y,z,h]=pathAt(Math.min(s,PL[PL.length-1]));const k=on?1:0;E.set(0,h,0);Q.setFromEuler(E);porter.setMatrixAt(i,M4.compose(V.set(x,y,z),Q,SC.setScalar(k||.0001)));
  caps_.setMatrixAt(i,M4.compose(V.set(x+Math.sin(h)*.32,y+1.02,z+Math.cos(h)*.32),Q,SC.setScalar(k||.0001)))}porter.instanceMatrix.needsUpdate=caps_.instanceMatrix.needsUpdate=true;
 // scholars: reading, then thrown out in 145 BC (walk out through the colonnade), back in the What If
 SCH.forEach(([x,z],i)=>{let px=x,pz=z,h=Math.atan2(-x*.1,1)+Math.PI+(hash(i,3)-.5)*2,sc=1;const go=t-(t145-.4+hash(i,4)*.9);
  if(go>0&&t<tWI+.6){const d=go*1.35;const ex=x<0?-9:9;const tx_=mix(x,ex,clamp(d/6)),tz=z+d;px=tx_;pz=tz;h=Math.atan2(ex-x,6);if(pz>4){pz=4+(d-(4-z))*1}const y=pz>4.2?mix(HY,G,clamp((pz-4.2)/3)):HY;if(pz>24)sc=0;E.set(0,h,0);Q.setFromEuler(E);schM.setMatrixAt(i,M4.compose(V.set(px,y,pz),Q,SC.setScalar(sc||.0001)));return}
  const back=t>=tWI+.6;E.set(0,h,0);Q.setFromEuler(E);schM.setMatrixAt(i,M4.compose(V.set(px,HY,pz),Q,SC.setScalar(1)))});schM.instanceMatrix.needsUpdate=true;
 // shelves empty in the decline and fill again in the What If; new copies glow gold
 {const[m,l]=SCR;const gold=ss(tWI+.4,w('whatif','stopped'),t)*(1-ss(w('soph','sophocles'),w('soph','plays'),t));l.forEach((p,i)=>{const on=hash(i,77)>ek;put(m,i,p[0],p[1],p[2],on?p[3]:.0001,on?p[4]:.0001,on?1:.0001,p[6],p[7]);
   const g=hash(i,78)<.55?gold:0;m.setColorAt(i,CO.set(p[8]).lerp(CO2.set('#ffd23a'),g*.8))});m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 {const[m,l]=SOPH;const kS=ss(tS7-.1,tS7+.3,t)*(1-ss(tRest-.1,tRest+.6,t)),gl=ss(tRest,tRest+.8,t),pul=fade(t,w('soph','120')-.1,w('soph','plays')+.3,.2,.3);
  l.forEach((p,i)=>{const survive=[3,17,40,55,71,96,110].includes(i),on=hash(i,79)>ek;put(m,i,p[0],p[1],p[2],on?p[3]:.0001,on?p[4]:.0001,on?1:.0001,p[6],p[7]);
   if(survive)m.setColorAt(i,CO.set('#f4e3b8').multiplyScalar(1+.6*(kS+gl*.3)));else m.setColorAt(i,CO.set(p[8]).lerp(CO2.set('#4a3a2c'),kS*.85).lerp(CO2.set('#ffcf40'),gl*.85).multiplyScalar(1+pul*.5))});m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 // the official copies glow while they are spoken of
 {const a=fade(t,w('plays','official')-.2,st('fire')+.2,.4,.4);offGlow.material.opacity=.8*a;offM.emissive.set('#000').lerp(CO.set('#6a4a10'),a)}
 // Hero's steam toy spins; puffs of steam
 AEO.userData.ball.rotation.x=t*6;STM.forEach((s,i)=>{const k=(t*.9+i/14)%1,sd=i%2?1:-1,a=(t-k/.9)*6;const R0=.25;s.position.set(13.4,HY+.91+.95-sd*R0*Math.sin(a)+sd*(-Math.cos(a))*k*.5+k*.45,-8.2+sd*R0*Math.cos(a)+sd*(-Math.sin(a))*k*.5);s.scale.setScalar(.12+k*.45);s.material.opacity=.55*(1-k)});
 // the one change: a golden burst from the traveler's staff
 {const k=t-(tWI+.2);BUR.material.opacity=k>0&&k<2.6?Math.sin(Math.PI*clamp(k/2.6))*.9:0;BUR.position.set(-4.2+.35,HY+2.2,-9.4-.2);BUR.scale.setScalar(2+k*7)}
 DST.forEach((d,i)=>{const a=ek;d.material.opacity=a*.6*(.5+.5*Math.sin(t*1.3+i));d.position.set(-16+hash(i,1)*20,HY+.5+((hash(i,2)*4+t*.12)%4),-12+hash(i,3)*9)});
 // traveler
 {const[x,y,z,h,sp]=travAt(t);if(h!==null)lastH=h;let head=h!==null?h:(t<3.4?0:t<16.2?lastH:t<st('fade')?0:t<42.6?Math.PI*1.08:0);if(t>16.2&&t<st('fade')-.2)head=0;if(t>st('fade')+2.6&&t<42.6)head=Math.PI*.92;
  moveTraveler(t,x,y,z,head,h!==null?Math.min(1.3,sp/1.3):0);
  // staff raised for the change
  const r=fade(t,tWI,w('whatif','stopped')+.9,.3,.5);staffG.rotation.x=-r*.5;staffG.position.y=r*.5}
 updateCrowds(t);updateBirds(t,-20,45,90);moveCamera(CK,t);
 const inside=C.position.z<4;aimShadows(inside?C.position.x:-10,G,inside?-6:20,inside?32:70)}
const CO2=new T.Color();
// ---------- overlay ----------
const yr=v=>v<0?Math.round(-v)+' BC':'AD '+Math.max(1,Math.round(v));
function graphics(t){
 // hook: big text, first 2.6 s
 {const a=1-ss(2.5,3.0,t);if(a>0){X.globalAlpha=a;tx('WHAT IF IT',Wd/2,700,'800 150px BC',WH,'center',16);tx('NEVER BURNED?',Wd/2,860,'800 150px BC',YE,'center',16);X.globalAlpha=1}}
 // counter: the year climbs from 285 BC
 if(t>tReal-.4){const real=t<tWI+.2;const v=real?kf([[tReal,-285],[w('plays','one'),-250],[w('plays','originals'),-246],[t145,-145],[t48,-48],[st('fade'),-30],[w('fade','copied')+.3,400]],t):kf([[tWI+.3,400],[w('soph','sophocles'),900],[w('soph','shelf'),2026]],t);
  X.globalAlpha=ss(tReal-.4,tReal-.1,t);counter(real?'YEAR':'WHAT IF · YEAR',!real&&t>w('soph','shelf')?'TODAY':yr(v));X.globalAlpha=1}
 // the WHAT IF callout stays for the whole imagined part
 if(t>tWI){const k=ss(tWI,tWI+.3,t);X.globalAlpha=k;const r=Wd-70;X.font='800 58px BC';const s1='WHAT IF',s2=' THE COPYING NEVER STOPPED';X.font='800 46px BC';const w2=X.measureText(s2).width;X.font='800 58px BC';const w1=X.measureText(s1).width;
  X.fillStyle='rgba(190,40,30,.92)';X.fillRect(r-w1-34,118,w1+34,72);tx(s1,r-17,174,'800 58px BC',WH,'right',0);tx('THE COPYING NEVER STOPPED',r,238,'800 42px BC',YE,'right',8);X.globalAlpha=1}
 callouts([[w('real','egypt'),w('real','even')-.1,'GOAL:',' EVERY BOOK'],[w('real','even'),st('plays')-.05,'SHIPS',' SEARCHED'],[w('plays','one')-.1,w('plays','alexandria')-.1,'SOURCE:',' GALEN, ~AD 180'],
  [w('plays','alexandria')-.1,st('fire')+.1,'DEPOSIT:',' 15 TALENTS, LOST'],[st('fire'),w('fire','scholars')-.1,'NO SINGLE',' FIRE'],[w('fire','scholars')-.1,w('fire','caesar')-.15,'145 BC:',' SCHOLARS EXPELLED'],
  [w('fire','caesar')-.15,w('fire','how')-.1,'CAESAR,',' 48 BC'],[w('fire','how')-.1,st('fade')-.05,'HOW MANY?',' STILL DEBATED'],[st('fade'),tWI-.1,'SLOW',' DECLINE']],t);
 if(t>w('sci','most')-.1){const k=fade(t,w('sci','most')-.1,st('end')+.4);X.globalAlpha=k;tx('MOST HISTORIANS:',Wd-70,310,'800 50px BC',WH,'right',9);tx('DOUBTFUL',Wd-70,372,'800 58px BC',YE,'right',9);X.globalAlpha=1}
 // tags on real things

 tag('PHAROS',[-120,112,950],fade(t,w('real','around')-.1,w('real','egypt')+.2),150,560);
 {const s=((t*1.25+2*8)%(PL[PL.length-1]+4));const p=pathAt(Math.min(s,PL[PL.length-1]));tag('SCROLL BUCKET',[p[0]+Math.sin(p[3])*.32,p[1]+1.3,p[2]+Math.cos(p[3])*.32],fade(t,w('real','book')-.2,w('real','harbor')+.2)*(s<PL[PL.length-1]-1?1:0),200,600)}
 tag('SHIP',[-30,9,51.6],fade(t,w('real','ships')-.1,st('plays')+.1),160,600);
 tag('OFFICIAL COPIES',[0,HY+1.2,-8.6],fade(t,w('plays','official')-.1,st('fire')-.1),220,640);
 tag('SCROLL CABINETS',[-12,HY+2.6,-13],fade(t,st('fade')+.2,w('fade','copied')+.4),180,620);
 tag("CAESAR'S FIRE",[-6,10,88],fade(t,t48,w('fire','how')),200,600);
 tag('SOPHOCLES: ~120',[7.2,HY+3.1,-13],fade(t,w('soph','sophocles')-.1,tS7-.1),150,600);
 tag('7 SURVIVE',[7.2,HY+3.1,-13],fade(t,tS7,tRest-.05),150,600);
 tag('THE REST?',[7.2,HY+3.1,-13],fade(t,tRest,st('sci')-.1),150,600);
 tag('STEAM TOY, 1ST C. AD',[13.4,HY+2.3,-8.2],fade(t,st('sci')-.1,st('end')+.6),190,620);
 tag('YOUR PICK?',[-4.2,HY+2.1,-9.4],fade(t,w('end','which')-.1,w('end','it')),190,640)}
