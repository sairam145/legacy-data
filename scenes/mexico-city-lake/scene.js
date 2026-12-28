// ---------- layout (distances compressed): the island of Tenochtitlan is centred at the origin, radius ~400 m, in Lake Texcoco (water y = 0).
// Causeways run west (along z = 0), north (-z) and south (+z). The west causeway later becomes the avenue with the Angel of Independence at (-520, 0).
// Volcanoes on the eastern horizon. One clock: the year Y(t). Everything (water, buildings, sinking) is a function of Y and t.
const w=(id,x,n=0)=>at(id,x,n);
const AX=-520,CATH=[-70,-20],TMP=[60,-60];
const rIsl=a=>400+38*Math.sin(3*a+.6)+22*Math.sin(5*a+1.7);
function terr(x,z){const r=Math.hypot(x,z),a=Math.atan2(z,x);let h=-2.6-.9*ss(500,1400,r)+.25*(n2(x*.02,z*.02)-.5);
 h=mix(h,1.5+.3*(n2(x*.03+3,z*.03)-.5),ss(rIsl(a)+60,rIsl(a),r));
 h=mix(h,4+35*ss(1800,2400,r)*(.5+n2(x*.003,z*.003))+330*ss(2300,3000,r)*n2(x*.0022+7,z*.0022),ss(1650,1900,r));
 const cw=(d,along)=>ss(9,5.5,d)*ss(rIsl(a)-30,rIsl(a)+10,r)*ss(1950,1800,r);
 h=mix(h,1.6,Math.max(x<0?cw(Math.abs(z)):0,z<0?cw(Math.abs(x)):0,z>0&&r<1900?cw(Math.abs(x)):0));
 h=mix(h,1.6,ss(26,20,Math.hypot(x-AX,z)));return h}
// ---------- the clock ----------
const YK=[[0,2026],[1.7,2026],[2.85,1325],[8.7,1325],[w('spain','1521')+.05,1521],[w('spain','conquered'),1521],[w('spain','1607')+.05,1607],[w('flood','back'),1607],[w('flood','1629')+.05,1629],
 [w('flood','flood'),1629],[w('flood','years')+.05,1634],[L.clay.start,1640],[L.clay.end,1900],[w('angel','1910')+.05,1910],[L.angel.end+.2,1910],[w('pump','ten')+.05,2010],[w('steps','added'),2018],[w('end','today')+.05,2026]];
const Yt=t=>kf(YK,t);
const tFl0=w('flood','flood')-.2,tFl1=L.clay.start+.5,floodK=t=>Math.min(ss(tFl0,w('flood','kept')+.4,t),1-ss(w('flood','years')-.3,tFl1,t));
const wlAt=(t,Y)=>Y>1905?-30:(Y<1607?0:-9*ss(1640,1880,Y)-.05)+2.6*floodK(t);
const uKt=Y=>ss(1910,2010,Y),uAt=Y=>ss(2010.5,2018,Y);
const subAt=(x,z,K,A)=>{const f=ss(-400,-150,x);return(K*10*f+A*2.52*(1-f))*ss(1900,1600,Math.hypot(x,z))};
// ---------- look ----------
sunD.set(-.35,.62,.7).normalize();S.fog.color.set('#d9dfe3');S.fog.density=.00012;R.toneMappingExposure=1.02;sun.intensity=4.0;
const GR=ground('grass',-250,0,2600,700);{const gm=GR.material,ob=gm.onBeforeCompile;gm.userData.u.uK={value:0};gm.userData.u.uA={value:0};
 gm.onBeforeCompile=s=>{ob(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uK,uA;').replace('#include <begin_vertex>','#include <begin_vertex>\n{float f=smoothstep(-400.,-150.,position.x);transformed.y-=(uK*10.*f+uA*2.52*(1.-f))*smoothstep(1900.,1600.,length(position.xz));}')};
 const ck=gm.customProgramCacheKey;gm.customProgramCacheKey=()=>ck()+'sub'}
const LAKE=sea(0,0,0,9000,9000);LAKE.material.uniforms.fd.value=.00028;
// volcanoes on the eastern horizon
{const vm=mat({color:'#fff'},`float s=smoothstep(560.,760.,wp.y+fb(wp.xz*.004)*120.);diffuseColor.rgb=mix(vec3(.36,.35,.38)*(.8+.3*fb(wp.xz*.01)),vec3(.95,.96,.98),s);`);
 mesh(new T.ConeGeometry(1900,1150,64,8),vm,3600,560,-1500);const iz=mesh(new T.ConeGeometry(1500,900,48,8),vm,2500,450,-3700);iz.scale.set(1.9,1,.8);iz.rotation.y=.5}
// ---------- buildings ----------
const winM=mat({color:'#fff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));if(abs(n.y)<.5){vec2 u=vec2(abs(n.x)>.5?wp.z:wp.x,wp.y)*vec2(.42,.31);vec2 f=fract(u);float wd=step(.25,f.x)*step(.3,f.y)*step(f.x,.8)*step(f.y,.85);diffuseColor.rgb*=mix(1.,.45,wd*(1.-smoothstep(500.,1400.,length(wp-cameraPosition))));}`);
const towM=mat({color:'#fff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));if(abs(n.y)<.5){vec2 u=vec2(abs(n.x)>.5?wp.z:wp.x,wp.y)*vec2(.5,.27);vec2 f=fract(u);float wd=step(.12,f.x)*step(.2,f.y)*step(f.y,.9);diffuseColor.rgb*=mix(1.15,.62+.25*h21(floor(u)),wd);}`);
const inIsl=(x,z,m)=>Math.hypot(x,z)<rIsl(Math.atan2(z,x))-m;
const precinct=(x,z)=>Math.abs(x-30)<150&&Math.abs(z+30)<150;
const road=(x,z,wd)=>(x<0&&Math.abs(z)<wd)||(Math.abs(x)<wd);const clearA=(x,z)=>x>-690&&x<-400&&z>-150&&z<50;
// Aztec houses: white, flat-roofed, on the island
const AZ=[];for(let i=-32;i<=32;i++)for(let j=-32;j<=32;j++){const x=i*13+(hash(i,j)-.5)*4,z=j*13+(hash(j,i+7)-.5)*4;if(!inIsl(x,z,22)||precinct(x,z)||road(x,z,9))continue;if((i%6==0)||(j%7==0))continue;AZ.push([x,z,7+3.5*hash(i,j+3),3+1.6*hash(i,j+5),7+3.5*hash(j,i+9),Math.hypot(x,z)])}
const AZM=inst(box,LM('#f1ebdd'),AZ.map(a=>[a[0],-50,a[1],1,1,1,0]),i=>CO.setRGB(.93+.07*hash(i,1),.9+.07*hash(i,1),.84+.08*hash(i,2)));
// colonial blocks (after 1521): plastered, flat roofs, the plaza (Zocalo) south of the cathedral is left open
const plaza=(x,z)=>x>-175&&x<95&&z>40&&z<215;
const CO_=[];for(let i=-26;i<=26;i++)for(let j=-26;j<=26;j++){const x=i*16+(hash(i,j+11)-.5)*3,z=j*16+(hash(j,i+13)-.5)*3;if(!inIsl(x,z,20)||plaza(x,z)||road(x,z,10))continue;
 if(Math.abs(x-CATH[0])<45&&Math.abs(z-CATH[1])<70)continue;if(Math.abs(x-TMP[0])<55&&Math.abs(z-TMP[1])<55)continue;CO_.push([x,z,12+2.5*hash(i,j+15),6+5*hash(i,j+17),12+2.5*hash(j,i+19),hash(i,j+21)])}
const COLS=['#d9b27a','#c96f4a','#efe2c6','#d89a8a','#b9a47e','#e8cf9a'];
const COM=inst(box,LM('#fff'),CO_.map(a=>[a[0],-50,a[1],1,1,1,0]),i=>CO.set(COLS[i%6]).multiplyScalar(.9+.15*hash(i,3)));
// the modern city spreading over the old lakebed
const MO=[];for(let i=-50;i<=50;i++)for(let j=-50;j<=50;j++){const x=i*33+(hash(i,j+31)-.5)*8,z=j*33+(hash(j,i+33)-.5)*8,r=Math.hypot(x,z);if(r>1680||inIsl(x,z,-25))continue;if(road(x,z,16))continue;if(clearA(x,z))continue;
 MO.push([x,z,17+9*hash(i,j+35),7+16*Math.pow(hash(i,j+37),2),17+9*hash(j,i+39),r])}
const MCOL=['#c9c3b6','#b0b2b4','#d8cdb7','#a7a39a','#c4b39a','#9ea8ae','#dcd6c8'];
const MOM=inst(box,winM,MO.map(a=>[a[0],-80,a[1],1,1,1,0]),i=>CO.set(MCOL[i%7]).multiplyScalar(.9+.18*hash(i,4)));
// towers along the avenue (kept clear around the Angel)
const TW=[];for(let i=0;i<120&&TW.length<74;i++){const x=-1000+hash(i,51)*740,s=hash(i,52)>.5?1:-1,z=s*(32+hash(i,53)*85);if(clearA(x,z)||(x>-700&&x<-390&&Math.abs(z)<125))continue;TW.push([x,z,24+16*hash(i,54),55+175*Math.pow(hash(i,55),1.6),24+14*hash(i,56),1948+hash(i,57)*66])}
for(let i=0;i<26;i++){const a=hash(i,58)*6.283,r=450+hash(i,59)*700,x=Math.cos(a)*r,z=Math.sin(a)*r;if(x<-380&&Math.abs(z)<130)continue;TW.push([x,z,24+10*hash(i,60),45+90*hash(i,61),24+10*hash(i,62),1960+hash(i,63)*55])}
const TWM=inst(box,towM,TW.map(a=>[a[0],-300,a[1],1,1,1,0]),i=>CO.set(['#8fa3b3','#b8c2c8','#7d8e9a','#c9c6bd'][i%4]));
// chinampas: long garden islands with canals, south-west of the city
const CH=[];for(let i=0;i<900&&CH.length<420;i++){const a=1.45+hash(i,71)*1.7,r=rIsl(a)+30+hash(i,72)*300,x=Math.cos(a)*r,z=Math.sin(a)*r;if(road(x,z,14))continue;CH.push([x,z,a])}
const CHM=inst(box,LM('#5d7d34'),CH.map(c=>[c[0],-50,c[1],1,1,1,0]),i=>CO.setRGB(.33+.1*hash(i,4),.47+.12*hash(i,5),.18+.06*hash(i,6)));
const CHT=inst(oak,vcM,CH.filter((c,i)=>i%4==0).map(c=>[c[0],-50,c[1],1,1,1,0]));
// canoes (lake traffic; during the flood, in the streets)
const canoeG=merge([[new T.BoxGeometry(.9,.45,7).translate(0,.2,0),'#6b4a2c'],[new T.BoxGeometry(.7,.1,6.4).translate(0,.42,0),'#3a2818'],[cyl(.18,.22,.75,0,.8,1.2,7),'#e9e0c9'],[new T.SphereGeometry(.13,8,6).translate(0,1.3,1.2),skin],[cyl(.025,.025,2.6,0,1.2,.6,5).rotateX(.6),'#7a5a3a']]);
const CN=new T.InstancedMesh(canoeG,vcM,64);CN.castShadow=true;CN.frustumCulled=false;S.add(CN);
// the Templo Mayor and the cathedral that replaced its precinct
const TM=templeMayor(TMP[0],TMP[1],1.5);
const CAT=new T.Group();CAT.position.set(CATH[0],1.5,CATH[1]);S.add(CAT);
{const st=LM('#a9a196'),dm=LM('#c9b58e'),dk=LM('#2b2622');sc(mesh(box,st,0,13,0,CAT),48,26,104); const rf=mesh(prism(),LM('#8d867c'),0,27.5,0,CAT);rf.scale.set(100,5,30);rf.rotation.y=Math.PI/2;
 for(const s of[-1,1]){sc(mesh(box,st,s*17,24,47,CAT),14,48,14);sc(mesh(box,st,s*17,52,47,CAT),11,8,11);mesh(cyl(4.2,4.8,7,0,0,0,12),st,s*17,59.5,47,CAT);mesh(new T.SphereGeometry(4,16,10,0,6.3,0,1.57),dm,s*17,63,47,CAT);
  for(let k=0;k<4;k++)sc(mesh(box,dk,s*17+(k%2?3:-3),52,47+(k<2?5.6:-5.6),CAT),2.2,4.5,.3)}
 sc(mesh(box,st,0,20,51,CAT),20,40,6);sc(mesh(box,dk,0,7,54.1,CAT),6,12,.3);mesh(cyl(9,9,8,0,0,0,20),st,0,34,-12,CAT);mesh(new T.SphereGeometry(9,20,12,0,6.3,0,1.57),dm,0,38,-12,CAT);mesh(cyl(1.6,1.6,6,0,0,0,10),st,0,49,-12,CAT);
 for(let k=0;k<9;k++)for(const s of[-1,1])sc(mesh(box,dk,s*24.1,14,-40+k*10,CAT),.3,7,2.6)}
// the Angel of Independence (1910) on its roundabout
const ANG=angelColumn(AX,0,1.6);
const asph=LM('#55585c'),RD=mesh(new T.BoxGeometry(1250,.3,26),asph,-1025,1.5,0),PZ=mesh(cyl(30,30,.3,0,0,0,40),LM('#9d978c'),AX,1.5,0);
const PT=inst(oak,vcM,Array.from({length:30},(_,i)=>{const x=-680+hash(i,91)*270,z=hash(i,92)>.5?22+hash(i,93)*25:-30-hash(i,93)*110;return[x,terr(x,z)-.1,z,1,1,1,i]}));
// ---------- traveler and camera ----------
const TRX=AX-16,TRZ=3;
const CK=[[0,[-610,12,28],[-380,22,-5]],[1.6,[-606,13,27],[-380,21,-5]],[2.9,[-555,19,52],[0,14,0]],[w('found','founded'),[-470,34,52],[0,12,0]],[w('found','island'),[-385,68,160],[0,8,0]],[w('found','texcoco'),[-330,108,262],[0,0,0]],
 [w('grow','shore'),[-210,150,560],[0,0,0]],[w('grow','garden'),[-270,48,640],[-250,0,500]],[w('grow','people'),[-180,42,330],[-60,4,150]],
 [w('spain','1521'),[-170,52,250],[-10,10,0]],[w('spain','conquered'),[-130,55,190],[-20,15,-30]],[w('spain','1607'),[-200,92,250],[-40,8,-20]],[w('spain','draining'),[-360,185,390],[0,0,0]],
 [w('flood','back'),[-260,60,300],[-60,5,80]],[w('flood','flood'),[-175,14,235],[-70,7,50]],[w('flood','underwater'),[-150,13,215],[-60,6,40]],[w('flood','years'),[-170,30,250],[-60,4,40]],
 [w('clay','emptied'),[-270,95,310],[0,0,0]],[w('clay','spread'),[-560,300,600],[0,0,0]],[w('clay','clay'),[-700,140,250],[-520,0,0]],
 [w('angel','monument'),[-592,38,-48],[-520,24,0]],[w('angel','nine'),[-560,12,-34],[-520,4,0]],[w('angel','base'),[-546,6,-24],[-520,1.5,0]],
 [w('pump','below'),[-482,60,-190],[-150,0,0]],[w('pump','sponge'),[-430,95,-300],[-60,-5,-40]],[w('pump','ten'),[-380,110,-330],[-60,-6,-30]],
 [w('steps','fell'),[-505,30,-112],[-520,-1,0]],[w('steps','fourteen'),[-548,5,-22],[-520,-.5,0]],[w('steps','added'),[-551,4.6,-17],[-520,-.6,0]],
 [w('end','month'),[-590,9,24],[-380,16,-5]],[DUR+.3,[-610,12,28],[-380,22,-5]]];
// ---------- per frame ----------
function update(t){const Y=Yt(t),K=uKt(Y),A=uAt(Y),wl=wlAt(t,Y),fk=floodK(t);const sb=(x,z)=>subAt(x,z,K,A);
 GR.material.userData.u.uK.value=K;GR.material.userData.u.uA.value=A;LAKE.position.y=wl;
 // camera (kept above the sunken ground)
 const P=cr(CK,1,t),G=cr(CK,2,t);C.position.set(P[0]+Math.sin(t*.9)*.05,P[1]+Math.sin(t*1.3+1)*.05,P[2]+Math.cos(t*.7)*.05);const gy=terr(C.position.x,C.position.z)-sb(C.position.x,C.position.z)+1.6;if(C.position.y<gy)C.position.y=gy;
 C.lookAt(G[0],G[1],G[2]);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);
 // traveler on the causeway / avenue next to the Angel
 {const x=TRX+kf([[0,0],[1.2,1.2],[2,1.2],[w('steps','fourteen'),1.2],[w('steps','added')+.5,-1],[DUR,-1]],t);const pace=(t<1.2||(t>w('steps','fourteen')&&t<w('steps','added')+.5))?1:0;moveTraveler(t,x,terr(x,TRZ)-sb(x,TRZ),TRZ,t>w('steps','fourteen')&&t<w('steps','added')+.5?-Math.PI/2:Math.PI/2,pace)}
 updateCrowds(t);updateBirds(t,G[0],60,G[2]);
 // Aztec city
 const rA=mix(150,440,ss(1325,1480,Y)),kA=Y<1521?1:(t>14?1-ss(15.5,16.7,t):0);
 AZ.forEach((a,i)=>{const g=clamp((rA-a[5])/40)*kA;const y=terr(a[0],a[1]);put(AZM,i,a[0],y+a[3]*g/2-.05,a[1],a[2],a[3]*g+.001,a[4],0)});AZM.instanceMatrix.needsUpdate=true;
 const kT=(Y<1521?.35+.65*ss(1325,1460,Y):(t>14?1-ss(15.6,16.8,t):0))*.9+.1*(Y>=1521?1:0);TM.scale.y=Math.max(.001,kT);TM.position.y=1.5-sb(...TMP);
 // colonial city
 CO_.forEach((a,i)=>{const g=Y<1521?0:(t>14?ss(15.9+a[5]*1.2,16.5+a[5]*1.2,t):1);const y=terr(a[0],a[1])-sb(a[0],a[1]);put(COM,i,a[0],y+a[3]*g/2-.05,a[1],a[2],a[3]*g+.001,a[4],0)});COM.instanceMatrix.needsUpdate=true;
 {const g=Y<1521?0:(t>14?ss(16.2,17.5,t):1);CAT.scale.y=Math.max(.001,g);CAT.position.y=1.5-sb(...CATH)}
 // modern city and towers
 const rC=Y<1850?0:mix(420,1720,ss(1850,1995,Y));MO.forEach((a,i)=>{const g=clamp((rC-a[5])/90);const y=terr(a[0],a[1])-sb(a[0],a[1]);put(MOM,i,a[0],y+a[3]*g/2-.3,a[1],a[2],a[3]*g+.001,a[4],0)});MOM.instanceMatrix.needsUpdate=true;
 TW.forEach((a,i)=>{const g=ss(a[5],a[5]+7,Y);const y=terr(a[0],a[1])-sb(a[0],a[1]);put(TWM,i,a[0],y+a[3]*g/2-.3,a[1],a[2],a[3]*g+.001,a[4],0)});TWM.instanceMatrix.needsUpdate=true;
 {const g=ss(1905,1910,Y);ANG.scale.y=Math.max(.001,g);ANG.visible=g>0;const m=Y>1900;RD.visible=PZ.visible=PT.visible=m;RD.position.y=PZ.position.y=1.52-A*2.52;PT.position.y=-A*2.52}
 // chinampas
 const kC=1-ss(1680,1760,Y);CH.forEach((c,i)=>{const r=Math.hypot(c[0],c[1]);const g=kC*clamp((rA+260-r)/60)*(r<rC?0:1);put(CHM,i,c[0],.05,c[1],7*g+.001,1.1*g+.001,38*g+.001,c[2]+Math.PI/2)});CHM.instanceMatrix.needsUpdate=true;
 CH.filter((c,i)=>i%4==0).forEach((c,i)=>{const r=Math.hypot(c[0],c[1]),g=kC*clamp((rA+260-r)/60)*(r<rC?0:1);put(CHT,i,c[0]+Math.cos(c[2]+Math.PI/2)*14,.6,c[1]+Math.sin(c[2]+Math.PI/2)*14,.8*g+.001,.8*g+.001,.8*g+.001,i)});CHT.instanceMatrix.needsUpdate=true;
 // canoes
 const lakeOn=wl>-.7&&Y<1650;for(let i=0;i<64;i++){if(i<44){const r=rIsl(hash(i,81)*6.28)+60+hash(i,82)*700,a=hash(i,83)*6.28+t*(4/r)*(hash(i,84)>.5?1:-1);const x=Math.cos(a)*r,z=Math.sin(a)*r;
   put(CN,i,x,lakeOn&&!road(x,z,10)?wl-.12:-80,z,1,1,1,-a+(hash(i,84)>.5?Math.PI:0))}else{const r=40+hash(i,85)*300,a=hash(i,86)*6.28+t*.02;const x=Math.cos(a)*r,z=Math.sin(a)*r;put(CN,i,x,fk>.6?wl-.12:-80,z,1,1,1,-a)}}CN.instanceMatrix.needsUpdate=true;
 const r=clamp(Math.hypot(C.position.x-G[0],C.position.y-G[1],C.position.z-G[2])*.9,40,600);aimShadows(G[0],G[1],G[2],r)}
// ---------- overlay ----------
function graphics(t){const Y=Yt(t),K=uKt(Y),A=uAt(Y);
 let sub=null,sv='';if(t>=L.pump.start&&t<L.steps.start){sub='SUNK:';sv=Math.round(kf([[L.pump.start+.6,0],[w('pump','ten')+.05,10]],t))+' M'}
 else if(t>=L.steps.start&&t<L.end.start){sub='STEPS:';sv=''+Math.round(kf([[w('steps','fell'),9],[w('steps','fourteen')+.05,23]],t))}
 else if(t>=L.end.start){sub='STILL';sv='SINKING'}else if(t>=L.angel.start){sub='STEPS:';sv='9'}
 counter('YEAR',''+Math.round(Y),sub,sv);
 callouts([[.2,L.hook.end+.1,'MEXICO CITY',' TODAY'],[w('found','founded')-.2,L.found.end+.1,'AN ISLAND',' CITY'],[L.grow.start,L.grow.end+.1,'GARDEN',' ISLANDS'],
  [w('spain','spanish')-.3,w('spain','1607')-.2,'SPANISH',' CONQUEST'],[w('spain','1607')-.2,L.spain.end+.1,'DRAINING',' BEGINS'],[w('flood','flood')-.2,L.flood.end+.1,'~5 YEARS',' UNDERWATER'],
  [L.clay.start,L.clay.end+.1,'SOFT',' LAKE CLAY'],[w('angel','monument')-.2,L.angel.end+.1,'BUILT',' 1910'],[w('pump','squeezed')-.3,L.pump.end+.1,'UP TO ~10 M',' SANK'],
  [L.steps.start,L.steps.end+.1,'+14',' STEPS'],[L.end.start,DUR+1,'~2 CM',' A MONTH']],t);
 tag('MEXICO CITY',[-150,60,0],fade(t,.3,1.7),180,560);
 tag('TENOCHTITLAN',[0,14,0],fade(t,w('found','founded')-.2,L.found.end+.1),190,580);
 tag('CAUSEWAY',[-300,2.5,0],fade(t,L.grow.start,w('grow','garden')-.2),180,620);
 tag('CHINAMPAS',[-250,1.5,500],fade(t,w('grow','garden')-.1,w('grow','people')),180,620);
 tag('TEMPLO MAYOR',[TMP[0],34,TMP[1]],fade(t,w('spain','1521')-.2,w('spain','conquered')+.2),200,580);
 tag('CATHEDRAL',[CATH[0],66,CATH[1]+47],fade(t,w('spain','it')+.2,w('spain','draining')),180,580);
 tag('FLOODED PLAZA',[-60,3,110],fade(t,w('flood','flood')+.3,w('flood','years')+.2),200,640);
 tag('THE ANGEL',[AX,46,0],fade(t,w('angel','monument')-.2,w('angel','nine')),170,560);
 tag('9 STEPS',[AX-6,1.4,-6],fade(t,w('angel','nine')-.1,L.angel.end+.2),200,640);
 {const a=fade(t,w('pump','clay')-.2,L.pump.end+.2,.3,.3);if(a>0){const y=1.6,c=CATH;line3([[c[0]-30,y,c[1]-58],[c[0]+30,y,c[1]-58],[c[0]+30,y,c[1]+60],[c[0]-30,y,c[1]+60]],a,true);tag('GROUND IN 1910',[c[0]-30,y,c[1]+60],a,170,620)}}
 tag('ADDED STEPS',[AX-9,-.9,-9],fade(t,w('steps','fourteen')-.2,L.steps.end+.4),210,640)}
