// ---------- layout (world compressed, structures at real size) ----------
// The Gardon river runs along z through x = 0. The Pont du Gard crosses it along x, centred at the origin (front face +z).
// The aqueduct channel comes from the spring near Uzes (west, x ~ -780) and goes east to the castellum of Nimes (x ~ 620), with the city beyond.
const w=(id,x,n=0)=>at(id,x,n);
// ---------- the channel path: sampled every ~2 m, arc length s ----------
const SPR=[-778,306],CAS=[620.2,10];
const W_PTS=[[-765,302],[-700,322],[-610,302],[-525,236],[-470,152],[-400,108],[-320,98],[-250,62],[-192,14],[-137.5,0]];
const E_PTS=[[137.5,0],[195,-6],[256,-36],[336,-55],[420,-40],[500,-2],[560,12],[616.3,10]];
const PS=[];{const add=(x,z)=>{const l=PS[PS.length-1];const s=l?l.s+Math.hypot(x-l.x,z-l.z):0;if(l&&s-l.s<.01)return;PS.push({x,z,s})};
 const cv=a=>new T.CatmullRomCurve3(a.map(p=>new T.Vector3(p[0],0,p[1])),false,'centripetal');
 const c1=cv(W_PTS),n1=Math.round(c1.getLength()/2);c1.getSpacedPoints(n1).forEach(v=>add(v.x,v.z));
 for(let i=1;i<=138;i++)add(-137.5+i*275/138,0);
 const c2=cv(E_PTS),n2_=Math.round(c2.getLength()/2);c2.getSpacedPoints(n2_).forEach((v,i)=>{if(i)add(v.x,v.z)})}
const sB0=PS.find(p=>p.x>=-137.6).s,sB1=PS.find(p=>p.x>=137.4).s,sEnd=PS[PS.length-1].s;
// channel floor: 11 m down to the bridge, 2.5 cm across it, 6 m more to the city (17 m in all)
const yc=s=>s<sB0?mix(57.7,46.7,s/sB0):s<sB1?mix(46.7,46.675,(s-sB0)/(sB1-sB0)):mix(46.675,40.7,(s-sB1)/(sEnd-sB1));
const pAt=s=>{s=clamp(s,0,sEnd);let lo=0,hi=PS.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(PS[m].s<s)lo=m;else hi=m}const a=PS[lo],b=PS[hi],k=(s-a.s)/Math.max(1e-6,b.s-a.s);
 return[mix(a.x,b.x,k),yc(s),mix(a.z,b.z,k),Math.atan2(b.x-a.x,b.z-a.z)]};
const PC=[];for(let s=0;s<=sEnd;s+=6)PC.push(pAt(s).concat([s]));PC.push(pAt(sEnd).concat([sEnd]));
function near(x,z){let bd=1e9,bs=0;for(let i=1;i<PC.length;i++){const a=PC[i-1],b=PC[i],ex=b[0]-a[0],ez=b[2]-a[2],l2=ex*ex+ez*ez;let k=((x-a[0])*ex+(z-a[2])*ez)/l2;k=clamp(k);const dx=x-a[0]-ex*k,dz=z-a[2]-ez*k,d=dx*dx+dz*dz;if(d<bd){bd=d;bs=mix(a[4],b[4],k)}}return[Math.sqrt(bd),bs]}
// ---------- terrain ----------
const rx=z=>40*Math.sin(z*.0025)*ss(60,260,Math.abs(z));
const PK=[[0,-1.8],[28,-1.8],[40,1],[71,23],[121,44],[140,50]];
const prof=d=>{if(d>=140)return 50;for(let i=1;i<PK.length;i++)if(d<PK[i][0])return mix(PK[i-1][1],PK[i][1],(d-PK[i-1][0])/(PK[i][0]-PK[i-1][0]));return 50};
const plain=(x,z)=>40.4-(x-620)*.04;
function terr(x,z){let B=52+16*(n2(x*.0035+3,z*.0035+7)-.5)+5*(n2(x*.015,z*.015)-.5)+26*Math.exp(-(Math.pow(x+840,2)+Math.pow(z-330,2))/14000);
 const dx=Math.abs(x-rx(z));let h=dx<140?prof(dx)+(dx>60?1.2*(n2(x*.05,z*.05)-.5):0):mix(50,B,ss(140,230,dx));
 h=mix(h,plain(x,z)+2.5*(n2(x*.01+4,z*.01)-.5),ss(280,470,x));
 {const r=Math.hypot(x-SPR[0],z-SPR[1]);h=mix(h,Math.max(h,59.1),ss(34,24,r));h=mix(h,57.1,ss(11.5,9,r))}
 {const[d,s]=near(x,z);const wb=Math.abs(z)<60?ss(138,165,Math.abs(x)):1;h=mix(h,yc(s)-.25,ss(26,6.5,d)*wb)}
 {const r=Math.hypot(x-CAS[0],z-CAS[1]),e=x-CAS[0];const tg=e<0?40.6:mix(40.6,39.2-Math.max(0,e-4.5)*.04,ss(0,4.5,e));h=mix(h,tg,ss(18,11,r))}
 return h}
// ---------- look ----------
sunD.set(-.42,.6,.68).normalize();S.fog.color.set('#e6d9bf');S.fog.density=.00034;R.toneMappingExposure=1.04;sun.intensity=4.1;
ground('dry',-40,80,2300,700);
{const r=sea(0,-.6,0,190,3200)}
// ---------- materials ----------
const pdg=wallM('.76,.64,.45','.90,.79,.59',['.42','.9']),slabM=wallM('.70,.62,.50','.82,.74,.60',['.5','1.']);
const waterM=new T.MeshLambertMaterial({color:'#3f8fa6',emissive:'#0b2a33'});waterM.onBeforeCompile=s=>{s.uniforms.tm=pU.tm;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float au;varying float vu;varying vec3 wq;').replace('#include <begin_vertex>','#include <begin_vertex>\nvu=au;wq=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float tm;varying float vu;varying vec3 wq;').replace('#include <color_fragment>','#include <color_fragment>\nfloat f1=sin(vu*1.7-tm*7.+sin(wq.x*2.3+wq.z*1.7)*.8)*.5+.5,f2=sin(vu*.63-tm*3.1+wq.z*3.1)*.5+.5;diffuseColor.rgb*=.78+.35*smoothstep(.55,1.,f1)+.22*f2;diffuseColor.rgb+=vec3(.25,.35,.38)*smoothstep(.9,1.,f1*f2);')};
// ---------- the Pont du Gard at real size ----------
// lower tier 6 arches, 142 m, to 22 m; middle 11 arches, 242 m, to 41.5 m; upper 35 small arches, 275 m, to 46.4 m; the channel on top to ~49 m
archWall(-71,71,6,-4,11,22,5.8,6.4,pdg);archWall(-121,121,11,21.6,30,41.5,4.6,4.56,pdg);archWall(-137.5,137.5,35,41.2,43.4,46.45,2.2,3.06,pdg);
// cornices between tiers and the projecting stones that held the builders' scaffolds
{const L2=[];L2.push([0,21.85,0,142.4,.5,6.9],[0,41.35,0,242.4,.4,5],[0,46.45,0,275.4,.3,3.4]);
 for(let i=1;i<6;i++)for(const s of[-1,1])for(let k=0;k<4;k++)L2.push([-71+i*142/6+(k%2?1.2:-1.2),3+k*4.4,s*3.35,.7,.6,.6]);
 for(let i=1;i<11;i++)for(const s of[-1,1])for(let k=0;k<3;k++)L2.push([-121+i*22+(k%2?.9:-.9),24+k*3.4,s*2.42,.6,.55,.5]);
 for(let i=0;i<6;i++)for(const s of[-1,1])L2.push([-71+(i+.5)*142/6,20.4,s*3.3,1.1,.5,.55],[-71+(i+.5)*142/6-9,11.2,s*3.3,.8,.5,.55],[-71+(i+.5)*142/6+9,11.2,s*3.3,.8,.5,.55]);
 inst(box,pdg,L2.map(a=>a.concat([0])))}
// pier footings in the river
{const L2=[];for(let i=1;i<6;i++){const x=-71+i*142/6;L2.push([x,-1.6,0,6.6,2.6,7.4,0])}inst(box,pdg,L2)}
// ---------- the channel (specus): 1.2 m wide inside, 1.8 m high, walls, floor, cover slabs, flowing water ----------
const NS=PS.length;const CW=[],CF=[],CS=[];
for(let i=0;i<NS;i++){const p=PS[i],q=PS[Math.min(i+1,NS-1)],o=PS[Math.max(i-1,0)];const ry=Math.atan2(q.x-o.x,q.z-o.z),y=yc(p.s),cx_=Math.cos(ry),cz_=-Math.sin(ry);
 for(const s of[-1,1])CW.push([p.x+s*.9*cx_,y+.45,p.z+s*.9*cz_,.6,2.7,2.1,ry]);CF.push([p.x,y-.25,p.z,2.4,.5,2.1,ry]);CS.push([p.x,y+1.99,p.z,2.75,.38,1.92,ry+(hash(i,3)-.5)*.04])}
inst(box,pdg,CW);inst(box,pdg,CF);const SLB=inst(box,slabM,CS,i=>CO.setRGB(.9+.12*hash(i,8),.86+.1*hash(i,8),.8+.08*hash(i,9)));
{const P=[],A=[],I=[];for(let i=0;i<NS;i++){const p=PS[i],q=PS[Math.min(i+1,NS-1)],o=PS[Math.max(i-1,0)];const ry=Math.atan2(q.x-o.x,q.z-o.z),y=yc(p.s)+.95;
 for(const s of[-1,1]){P.push(p.x+s*.6*Math.cos(ry),y,p.z-s*.6*Math.sin(ry));A.push(p.s)}if(i)I.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('au',new T.Float32BufferAttribute(A,1));g.setIndex(I);g.computeVertexNormals();
 if(g.attributes.normal.getY(0)<0){I.reverse();g.setIndex(I);g.computeVertexNormals()}const wm=mesh(g,waterM);wm.castShadow=false}
// slabs near the drop lift away (cutaway), so we can see the water
const slabOpen=(i,t)=>{const s=PS[i].s;let k=0;const sm=sB0+137.5+16;k=Math.max(k,ss(w('why','covered')-.4,w('why','channel')+.1,t)*(1-ss(17.6,18.6,t))*ss(12.5,8,Math.abs(s-sm)));
 if(t>17.5)k=Math.max(k,ss(13,7,Math.abs(s-dS(t)))*ss(17.6,18.8,t));return k};
// ---------- the spring near Uzes ----------
{const g=new T.CircleGeometry(11,40).rotateX(-Math.PI/2);const m=sea(SPR[0],58.75,SPR[1],1,1);m.geometry=g;
 const L2=[];for(let i=0;i<44;i++){const a=i/44*6.283;if(Math.abs(Math.atan2(302-SPR[1],-765-SPR[0])-a)<.13||Math.abs(Math.atan2(302-SPR[1],-765-SPR[0])-a+6.283)<.13)continue;L2.push([SPR[0]+Math.cos(a)*11.4,58.9,SPR[1]+Math.sin(a)*11.4,1.7,.75,.9,-a])}inst(box,pdg,L2,i=>CO.setRGB(.8+.15*hash(i,5),.75+.12*hash(i,5),.62+.1*hash(i,6)));
 const R2=[];for(let i=0;i<26;i++){const a=hash(i,31)*6.283,r=16+hash(i,32)*14,x=SPR[0]+Math.cos(a)*r,z=SPR[1]+Math.sin(a)*r;if(Math.cos(a)>.6&&Math.abs(Math.sin(a))<.5)continue;const k=.8+1.6*hash(i,33);R2.push([x,terr(x,z)+.2,z,k*1.4,k,k*1.2,hash(i,34)*6])}
 inst(new T.IcosahedronGeometry(1,0),LM('#b5a68a'),R2)}
// ---------- the castellum of Nimes, the city beyond ----------
const CAST=castellum(CAS[0],CAS[1],40.6,pdg);
{const g=new T.CircleGeometry(2.74,40).rotateX(-Math.PI/2),A=[],p=g.attributes.position;for(let i=0;i<p.count;i++)A.push(-Math.hypot(p.getX(i),p.getZ(i))*3);g.setAttribute('au',new T.Float32BufferAttribute(A,1));mesh(g,waterM,CAS[0],CAST.water,CAS[1]).castShadow=false;
 // water falling from the channel into the basin
 const f=new T.PlaneGeometry(1.15,.95,1,4),A2=[];for(let i=0;i<f.attributes.position.count;i++)A2.push(f.attributes.position.getY(i)*6);f.setAttribute('au',new T.Float32BufferAttribute(A2,1));
 const fm=mesh(f,new T.MeshLambertMaterial({color:'#bfe8f0',emissive:'#264850',side:T.DoubleSide}),CAS[0]-2.8,40.2,CAS[1]);fm.rotation.y=Math.PI/2;fm.rotation.x=-.25;fm.material.onBeforeCompile=waterM.onBeforeCompile;fm.castShadow=false}
const lead=LM('#727a80');const PIPES=[];
CAST.holes.forEach(([x,y,z,a],k)=>{const pts=[[x-.1*Math.cos(a),y,z-.1*Math.sin(a)]];const L=26+8*hash(k,4);for(let j=1;j<=6;j++){const d=j/6*L,xx=x+Math.cos(a*1.6)*d,zz=z+Math.sin(a*1.6)*d;pts.push([xx,Math.min(y-.0*j,terr(xx,zz)+.22),zz])}
 for(let j=1;j<pts.length;j++)rod(pts[j-1],pts[j],.2,lead,8);PIPES.push(pts[pts.length-1])});
const BTH=[704,57];bathhouse(BTH[0],BTH[1],terr(...BTH)-.2);
const FT=[674,14];{const y=terr(...FT);mesh(cyl(2.3,2.3,.9,0,.45,0,8),pdg,FT[0],y,FT[1]);const g=new T.CircleGeometry(2.05,8).rotateX(-Math.PI/2),A=[],p=g.attributes.position;for(let i=0;i<p.count;i++)A.push(-Math.hypot(p.getX(i),p.getZ(i))*4);g.setAttribute('au',new T.Float32BufferAttribute(A,1));mesh(g,waterM,FT[0],y+.75,FT[1]);
 mesh(cyl(.35,.45,2.1,0,1.05,0,8),pdg,FT[0],y,FT[1]);mesh(new T.SphereGeometry(.42,10,8),pdg,FT[0],y+2.2,FT[1]);var FTY=y}
const FJ=[];for(let i=0;i<18;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#d8f6ff',transparent:true,opacity:.6,depthWrite:false}));s.scale.setScalar(.35);S.add(s);FJ.push(s)}
// houses in blocks along streets that run east-west, doors on +z
const HS=[],STR=[];for(let r=0;r<9;r++){const zr=-150+r*34;STR.push(zr+16);let x=662+hash(r,2)*8;while(x<930){const a=8+hash(x,r)*7;const cx=x+a/2;if(!(cx>678&&cx<738&&zr>28&&zr<88)&&!(cx>656&&cx<694&&zr>-12&&zr<40))HS.push([cx,zr,a-.6,5.5+3.5*hash(r,x),11+hash(x,r+3)*3,0]);x+=a}}
houses(HS,'roman',()=>1);
// ---------- trees, garrigue ----------
{const O=[],Cy=[];for(let i=0;i<5200&&O.length<1500;i++){const x=-1000+hash(i,41)*1950,z=-480+hash(i,42)*1150;const dx=Math.abs(x-rx(z));if(dx<36)continue;if(Math.abs(x)<150&&Math.abs(z)<14)continue;if(x>650&&x<935&&z>-160&&z<170)continue;
 if(Math.hypot(x-CAS[0],z-CAS[1])<34||Math.hypot(x-SPR[0],z-SPR[1])<26)continue;if(near(x,z)[0]<21)continue;const y=terr(x,z);const k=.75+.6*hash(i,43);(hash(i,44)<.14?Cy:O).push([x,y-.15,z,k,k*(.8+.4*hash(i,45)),k,hash(i,46)*6])}
 inst(oak,vcM,O);inst(cyp,vcM,Cy)}
{const L2=[];for(let i=0;i<14;i++){const x=600+hash(i,51)*30,z=-35+hash(i,52)*20;L2.push([x,terr(x,z)-.1,z,1,1,1,hash(i,53)*6])}inst(cyp,vcM,L2)}
// ---------- people ----------
const PCOL=['#e8dcc2','#b3473a','#cfae7a','#6b7f8e','#8c6a45','#f1eadb','#7a8b52'];
{const pts=[];for(let i=0;i<40;i++){const s=hash(i,61)>.5?1:-1,x=s*(31+hash(i,62)*12),z=12+hash(i,63)*110;pts.push([x,terr(x,z),z,hash(i,64)*6.28,hash(i,65)>.5?1.1:0])}
 for(let i=0;i<14;i++){const x=-25+hash(i,66)*50,z=-30-hash(i,67)*80;if(Math.abs(x-rx(z))<31)continue;pts.push([x,terr(x,z),z,hash(i,68)*6.28,0])}crowd(person('#fff',true),pts,PCOL)}
{const pts=[];for(const zs of STR)for(let i=0;i<14;i++){const x=665+hash(i,zs)*260,z=zs+(hash(i,zs+1)-.5)*5;pts.push([x,terr(x,z),z,hash(i,zs+2)>.5?Math.PI/2:-Math.PI/2,hash(i,zs+3)>.3?1.1:0])}
 for(let i=0;i<16;i++){const a=hash(i,71)*6.28,r=4.2+hash(i,72)*2.5,x=FT[0]+Math.cos(a)*r,z=FT[1]+Math.sin(a)*r;pts.push([x,terr(x,z),z,a+Math.PI,0])}
 pts.push([CAS[0]+1.5,40.6,CAS[1]-4.8,0,0],[CAS[0]-3,40.6,CAS[1]+5,2.6,0],[CAS[0]+5,terr(CAS[0]+8,CAS[1]+6),CAS[1]+6,1.6,0]);crowd(person('#fff',true),pts,PCOL)}
// ---------- the drop ----------
const DRP=new T.Group();S.add(DRP);mesh(new T.SphereGeometry(.28,16,12),new T.MeshBasicMaterial({color:'#c9f7ff'}),0,0,0,DRP);
{const g=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#5fe6ff',blending:T.AdditiveBlending,depthWrite:false,opacity:.9}));g.scale.setScalar(3.2);DRP.add(g)}
const TRL=[];for(let i=0;i<10;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#7fe9ff',blending:T.AdditiveBlending,depthWrite:false,opacity:.5*(1-i/10)}));s.scale.setScalar(1.6*(1-i/12));S.add(s);TRL.push(s)}
const tD0=w('spring','water')-.2,tD1=w('spring','slope')+.4,tB0=w('hills','bridge')+.05,tB1=w('fall','city')-.2,tD2=w('arrive','pours');
const dS=t=>t<tD0?-1:kf([[tD0,0],[tD1,95],[tB0,sB0],[tB1,sB1],[tD2,sEnd]],t);
const dPos=t=>{if(t<tD0+.8&&t>=tD0-.01){const k=clamp((t-tD0)/.8);const p=pAt(0);return[mix(SPR[0]+3,p[0],k),mix(58.85,p[1]+1.05,k),mix(SPR[1],p[2],k)]}
 if(t>tD2){const k=clamp((t-tD2)/.6);return[mix(CAS[0]-2.7,CAS[0]-1.6,k),mix(40.85,CAST.water+.05,k*k),CAS[1]]}const p=pAt(dS(t));return[p[0],p[1]+1.05,p[2]]};
// ---------- camera ----------
const CK=[[0,[78,31,138],[-22,31,0]],[2.0,[60,42,80],[-24,40,0]],[3.9,[-4,52.5,21],[-25,49.3,0]],[w('what','gard'),[14,50,30],[-12,45,0]],[w('what','france'),[44,34,64],[0,30,0]],
 [w('what','49'),[36,7,98],[0,24,0]],[w('what','mortar'),[34,8.5,17],[23.6,9,3.2]],[w('why','road'),[38,28,36],[10,40,0]],[w('why','channel'),[31,52.6,5.5],[13,48.2,0]],[w('why','follow')-.2,[8,60,16],[-10,50,6]],
 [w('why','one'),[-20,72,34],[-200,50,90]],[w('why','spring'),[-330,190,230],[-700,60,300]],[w('spring','uzs'),[-650,110,405],[-772,58,306]],[tD0+.4,[-740,70,340],[-774,58.6,306]],
 [tB0+.3,[-190,64,46],[-80,44,0]],[w('cross','six'),[-70,38,27],[-52,34,2.3]],[w('cross','weight'),[-12,48,26],[30,47,0]],
 [w('fall','city'),[90,96,-90],[200,46,-10]],[w('fall','17')-.4,[1060,520,-210],[-120,40,130]],[L.fall.end,[1045,505,-200],[-120,40,130]],
 [w('arrive','27'),[700,110,-50],[622,42,10]],[w('arrive','nmes'),[601,51,-15],[620,41.5,10]],[w('arrive','basin'),[612,47.5,-1.5],[620.2,40,10]],
 [w('arrive','pipes'),[611,47.5,2],[642,39,13]],[w('arrive','fountains'),[612,53,-6],[680,38,22]],[w('arrive','homes'),[618,58,-8],[722,37,34]],
 [w('end','water'),[650,84,-70],[740,34,10]],[w('end','gravity'),[705,98,-40],[600,44,0]],[w('end','years'),[760,106,40],[0,40,0]],[DUR+.3,[768,108,44],[0,40,0]]];
const followW=t=>Math.min(ss(tD0+.4,tD0+1.6,t),1-ss(tB0-.9,tB0+.3,t));
function camAt(t){let P=cr(CK,1,t),G=cr(CK,2,t);const fw=followW(t);if(fw>0){const s=Math.max(0,dS(t)),a=pAt(s-34),b=dPos(t);const hd=a[3]+.5;const fp=[a[0]+Math.sin(hd)*-2+Math.cos(hd)*10,a[1]+15,a[2]+Math.cos(hd)*-2-Math.sin(hd)*10];
 P=P.map((v,i)=>mix(v,fp[i],fw));G=G.map((v,i)=>mix(v,b[i],fw))}return[P,G]}
// traveler path: on the bridge top, at the spring, on the bridge again, then at the castellum
const TRV=t=>{if(t<17.0){const x=kf([[0,-36],[11.2,-9]],t);return[x,48.88,0,Math.PI/2,t<11.2?1:0]}
 if(t<26){const a=kf([[17,-2.2],[26,-1.5]],t),r=12.3;return[SPR[0]+Math.cos(a)*r,59.1,SPR[1]+Math.sin(a)*r,-a-Math.PI/2*0+Math.PI*1.5,t>18.5&&t<24?.6:0]}
 if(t<34){const x=kf([[26,-6],[34,2]],t);return[x,48.88,0,Math.PI/2,1]}
 const x=kf([[34,CAS[0]-4.6],[41,CAS[0]-4.6],[44,CAS[0]-1.5],[DUR,CAS[0]-1.5]],t),z=kf([[34,CAS[1]-4.4],[DUR,CAS[1]-4.4]],t);return[x,40.6,z,t<41||t>44?0:Math.PI/2,t>41&&t<44?1:0]};
// ---------- per frame ----------
function update(t){const[P,G]=camAt(t);C.position.set(P[0]+Math.sin(t*.9)*.05,P[1]+Math.sin(t*1.3+1)*.05,P[2]+Math.cos(t*.7)*.05);const gy=terr(C.position.x,C.position.z)+1.6;if(C.position.y<gy)C.position.y=gy;
 C.lookAt(G[0],G[1],G[2]);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);
 {const p=TRV(t);let hd=p[3];if(t>=17&&t<26){hd=Math.atan2(SPR[0]-p[0],SPR[1]-p[2])+(p[4]>0?-1.3:0)}moveTraveler(t,p[0],p[1],p[2],hd,p[4])}
 updateCrowds(t,500);updateBirds(t,C.position.x*.6+G[0]*.4,Math.max(70,G[1]+30),C.position.z*.6+G[2]*.4);
 // cutaway slabs
 for(let i=0;i<NS;i++){const k=slabOpen(i,t),c=CS[i];put(SLB,i,c[0],c[1]+k*.6,c[2],c[3]*(1-k)+.001,c[4]*(1-k)+.001,c[5]*(1-k)+.001,c[6])}SLB.instanceMatrix.needsUpdate=true;
 // the drop and its trail
 const on=t>=tD0;DRP.visible=on;const dp=dPos(t);DRP.position.set(...dp);DRP.children[1].scale.setScalar(2.6+.4*Math.sin(t*9));
 TRL.forEach((s,i)=>{const q=dPos(Math.max(tD0,t-(i+1)*.05));s.visible=on&&t<tD2+.4;s.position.set(...q)});
 // fountain jet
 FJ.forEach((s,i)=>{const u=((t*.9+i/18)%1),a=i*2.4;s.position.set(FT[0]+Math.cos(a)*u*1.4,FTY+2.3+u*1.2-u*u*2.6,FT[1]+Math.sin(a)*u*1.4);s.material.opacity=.7*(1-u)});
 S.fog.density=mix(.00034,.00018,ss(150,380,C.position.y));
 const r=clamp(Math.hypot(C.position.x-G[0],C.position.y-G[1],C.position.z-G[2])*.9,30,420);aimShadows(G[0],G[1],G[2],r)}
// ---------- overlay ----------
const fmt=n=>n.toLocaleString('en-US');
function graphics(t){
 if(t<L.what.start)counter('BRIDGE DROP',kf([[.2,0],[w('hook','25')+.05,2.5]],t).toFixed(1)+' CM','END TO END','');
 else if(t<L.spring.start)counter('HEIGHT',Math.round(kf([[6.3,0],[w('what','49')+.05,49]],t))+' M');
 else if(t<L.arrive.start)counter('WATER TRAVELS',Math.round(kf([[tD0,0],[w('hills','25')+.05,25],[tB1,25],[w('arrive','50')+.05,50]],t))+' KM','FALLS:',Math.round(kf([[tD0,0],[tB0,11],[tB1,11],[w('fall','17')+.05,17]],t))+' M');
 else if(t<L.end.start)counter('WATER TRAVELS',Math.round(kf([[tB1,25],[w('arrive','50')+.05,50]],t))+' KM','TIME:',Math.round(kf([[L.arrive.start,0],[w('arrive','27')+.05,27]],t))+' HOURS');
 else counter('EVERY DAY',fmt(Math.round(kf([[L.end.start,0],[w('end','thousand')+.05,40000]],t)/100)*100)+' T','POWER:','GRAVITY');
 callouts([[.3,L.hook.end+.1,'PONT DU GARD',' FRANCE'],[w('what','almost')-.2,L.what.end+.1,'BUILT ~50',' AD'],[w('why','covered')-.2,L.why.end,'A ROMAN',' AQUEDUCT'],
  [L.spring.start,L.spring.end+.1,'THE SPRING',' NEAR UZES'],[L.hills.start,L.hills.end,'WINDING',' ROUTE'],[L.cross.start,L.cross.end+.1,'NO MORTAR',' NO CLAMPS'],
  [L.fall.start,L.fall.end+.1,'TOTAL FALL',' ~17 M'],[w('arrive','round')-.3,w('arrive','ten')-.1,'5.5 M',' BASIN'],[w('arrive','ten')-.1,L.arrive.end+.1,'10',' OUTLETS'],
  [L.end.start,w('end','will')-.1,'NO',' PUMPS'],[w('end','will')-.1,DUR+1,'2,000',' YEARS?']],t);
 // the line along the top, end to end
 {const a=fade(t,.6,L.hook.end+.2,.3,.3);if(a>0){line3([[-137.5,49.6,1.5],[-60,49.6,1.5],[0,49.6,1.5],[60,49.6,1.5],[137.5,49.6,1.5]],a);tag('-2.5 CM',[60,49.6,1.5],a,170,560)}}
 {const a=fade(t,w('what','49')-1.2,w('what','built')+.1);if(a>0){const top=mix(-.6,49,ss(w('what','49')-1.2,w('what','49'),t));line3([[0,-.6,3.6],[0,top,3.6]],a);tag('49 M',[0,top,3.6],a,150,560)}}
 tag('NO MORTAR',[23.6,9,3.3],fade(t,w('what','built')-.1,L.what.end+.15),210,600);
 tag('WATER CHANNEL',[14,48.3,0],fade(t,w('why','channel')-.4,w('why','follow')),200,600);
 tag('SPRING',[SPR[0],59,SPR[1]],fade(t,w('spring','near')-.2,tD0+.4),180,580);
 {const p=DRP.position;tag('ONE DROP',[p.x,p.y+.5,p.z],fade(t,tD0+.4,tB0+.2),170,600)}
 tag('PONT DU GARD',[-40,49,0],fade(t,w('hills','then')-.2,tB0+.6),190,600);
 tag('UP TO 6 T BLOCKS',[-52,35,2.3],fade(t,w('cross','blocks')-.1,w('cross','weight')),210,640);
 {const a=fade(t,w('fall','spring')-.3,L.fall.end+.2,.4,.3);if(a>0){const n=Math.round(mix(2,PC.length,ss(w('fall','spring')-.3,w('fall','17'),t)));line3(PC.slice(0,n).map(p=>[p[0],p[1]+4,p[2]]),a);
  tag('SPRING',[SPR[0],62,SPR[1]],a*ss(w('fall','spring')-.3,w('fall','spring'),t)*(1-ss(w('fall','aqueduct'),w('fall','aqueduct')+.3,t)),150,560);tag('NIMES',[CAS[0],44,CAS[1]],a*ss(w('fall','aqueduct'),w('fall','aqueduct')+.3,t),150,560)}}
 tag('CASTELLUM',[CAS[0],41.2,CAS[1]],fade(t,w('arrive','reaches')-.2,w('arrive','ten')-.1),200,600);
 tag('LEAD PIPES',[CAS[0]+12,39.6,CAS[1]+2],fade(t,w('arrive','ten'),w('arrive','fountains')-.05),190,620);
 tag('FOUNTAIN',[FT[0],FTY+1.4,FT[1]],fade(t,w('arrive','fountains')-.05,w('arrive','baths')-.05,.15,.15),180,600);
 tag('BATHS',[BTH[0]+8,terr(...BTH)+16,BTH[1]],fade(t,w('arrive','baths')-.05,w('arrive','homes')-.05,.15,.15),180,600);
 tag('HOMES',[752,terr(752,8)+7,8],fade(t,w('arrive','homes')-.05,L.end.start+.4,.15,.2),180,600);
 tag('PONT DU GARD',[0,49,0],fade(t,w('end','build'),DUR+1,.5,.2),170,620)}
