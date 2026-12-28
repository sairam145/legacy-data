// ---------- layout (metres; harbour at real size, city around it is illustrative) ----------
// The circular war harbour is centred at the origin: water from the island edge (RI) to the outer quay (RO), about 325 m across.
// A channel leads south (+z) to the rectangular merchant harbour (x -75..75, z 240..640), whose gate opens on the sea at the coast (z ~ 690).
const w=(id,x,n=0)=>at(id,x,n);
const RO=162.5,RI=62,LS=40,LI=28,W1=208,W2=215,CST=690;
const MX=75,MZ0=240,MZ1=640;
const BY=[-430,-380];
const isl0=-Math.PI/2-1.42,isl1=-Math.PI/2+1.42;   // island sheds on the north half
const inGap=a=>Math.abs(Math.atan2(Math.sin(a-Math.PI/2),Math.cos(a-Math.PI/2)))<.075;
function terr(x,z){const r=Math.hypot(x,z),a=Math.atan2(z,x);let h=2+.5*(n2(x*.01,z*.01)-.5);
 // the Byrsa hill and the coast
 h+=42*Math.exp(-(Math.pow(x-BY[0],2)+Math.pow(z-BY[1],2))/26000);
 const cst=CST+12*Math.sin(x*.008)+6*Math.sin(x*.023);h=mix(h,-7,ss(cst-2,cst+30,z));
 // circular basin and ramps under the sheds
 if(r<RO+LS+4){if(r>RI&&r<RO)h=-5;
  else if(r>=RO&&!inGap(a))h=Math.min(h,mix(-1.8,2,clamp((r-RO+4.5)/(LS+5))));
  else if(r>=RO)h=r<RO+1?-5:h;
  else if(r<=RI&&r>RI-LI-2&&a>isl0&&a<isl1)h=Math.min(h,mix(-1.8,2.2,clamp((RI+4.5-r)/(LI+5))));
  else if(r<=RI)h=2.3}
 // merchant basin, inner channel, sea gate channel
 if(Math.abs(x)<MX&&z>MZ0&&z<MZ1)h=-5;
 if(Math.abs(x)<10&&z>RO-2&&z<=MZ0+1)h=-5;
 if(Math.abs(x)<10.5&&z>=MZ1-1&&z<cst+40)h=Math.min(h,-5);
 return h}
// ---------- look ----------
sunD.set(-.45,.62,.64).normalize();S.fog.color.set('#e9dcc2');S.fog.density=.00028;R.toneMappingExposure=1.02;sun.intensity=4.2;
const GR=ground('sand',0,90,3400,480);sea(0,0,0,9000,9000);
const ston=wallM('.74,.66,.52','.86,.79,.64',['.5','1.1']),plas=mat({color:'#fff'},`diffuseColor.rgb*=.8+.35*fb(vec2(wp.x+wp.z,wp.y)*.6);`);
const OLD=[];const keep=k=>{OLD.push(k);return k};const mk=(g,m,x,y,z)=>keep(mesh(g,m,x,y,z));const ik=(g,m,l,c)=>keep(inst(g,m,l,c));
// ---------- ship sheds: outer ring and the island ----------
const SL=[],SI=[];{const n=Math.round(2*Math.PI*RO/6);for(let i=0;i<n;i++){const a=i/n*6.2832+.5/n;if(inGap(a)||inGap(a-.02)||inGap(a+.02))continue;SL.push([Math.cos(a)*RO,Math.sin(a)*RO,Math.atan2(Math.cos(a),Math.sin(a)),a])}
 const m=Math.round((isl1-isl0)*RI/6.1);for(let i=0;i<m;i++){const a=isl0+(i+.5)/m*(isl1-isl0);SI.push([Math.cos(a)*RI,Math.sin(a)*RI,Math.atan2(-Math.cos(a),-Math.sin(a)),a])}}
const SH1=shipSheds(SL,ston,LS,6.02),SH2=shipSheds(SI,ston,LI,6.0);OLD.push(...SH1.ms,...SH2.ms);
const ALLS=[...SL,...SI];const NS=ALLS.length,NO=SL.length;
// galleys hauled up in most sheds, bow (ram) toward the water
const GL=[];ALLS.forEach(([x,z,r],i)=>{if(hash(i,7)<.18)return;const o=i<NO?18:14,d=i<NO?16:12;GL.push([x+Math.sin(r)*d,.55+.11*(d-(i<NO?13:9))+1.15,z+Math.cos(r)*d,1,1,1,r+Math.PI,.11,i])});
const GSH=ik(galleyG,vcM,GL.map(a=>a.slice(0,8)));const GPUT=(i,k)=>{const a=GL[i];put(GSH,i,a[0],a[1],a[2],k,k,k,a[6],a[7])};
// ---------- quays, walls, gates ----------
{const qm=ston;
 {const g=new T.CylinderGeometry(RI,RI,7.6,72,1,true,-1.62,3.24);mk(g,ston,0,-1.45,0);mk(new T.CylinderGeometry(RI+.4,RI+.4,.6,72,1,true,-1.62,3.24),LM('#cdb892',{side:T.DoubleSide}),0,2.3,0)}
 mk(new T.CylinderGeometry(RI-.2,RI-.2,.3,72,1,false,-1.62,3.24),LM('#d6c4a0'),0,2.32,0);
 // double wall round the war harbour (with a gap where the channel passes)
 for(const[rr,hh,th]of[[W1,13,2.6],[W2,11,2.2]]){const L2=[],T2=[];const n=200;for(let i=0;i<n;i++){const a=i/n*6.2832;if(Math.abs(Math.atan2(Math.sin(a-Math.PI/2),Math.cos(a-Math.PI/2)))<.06)continue;const x=Math.cos(a)*rr,z=Math.sin(a)*rr,ry=Math.atan2(Math.cos(a),Math.sin(a));
  L2.push([x,hh/2,z,rr*6.2832/n*1.03,hh,th,ry+Math.PI/2]);if(i%2)T2.push([x,hh+.6,z,1.3,1.2,th+.2,ry+Math.PI/2])}ik(box,qm,L2);ik(box,qm,T2)}
 // gate towers where the channel goes through the double wall, wooden doors
 for(const s of[-1,1])for(const zz of[W1,W2]){mk(new T.BoxGeometry(7,17,7),qm,s*14,8.5,zz)}
 {const L2=[];for(const zz of[W1,W2])for(const s of[-1,1])L2.push([s*10.5,4,zz,.4,8.5,7.8,-s*1.15]);ik(box,wood,L2)}
 // merchant harbour quay faces and warehouses
 const QF=[[-MX,(MZ0+MZ1)/2,1,7,400],[MX,(MZ0+MZ1)/2,1,7,400],[-42.5,MZ0,65,7,1],[42.5,MZ0,65,7,1],[-42.75,MZ1,64.5,7,1],[42.75,MZ1,64.5,7,1]];ik(box,LM('#b9a684'),QF.map(([x,z,a,h,d])=>[x,-1.4,z,a,h,d,0]));
 {const L2=[];for(const s of[-1,1])for(let k=0;k<8;k++)L2.push([s*112,6,268+k*48,22,9,40,0]);ik(box,plas,L2,i=>CO.set(['#dcc59c','#e8d8b8','#cfae84'][i%3]));
  const R2=[];for(const s of[-1,1])for(let k=0;k<8;k++)R2.push([s*112,11.9,268+k*48,23,2.2,41,Math.PI/2]);ik(prism(),roofM,R2,i=>CO.set(['#b4583a','#a44d33'][i%2]))}
 // the double wall between the merchant quays and the war harbour, running across the city side
 {const L2=[];for(const zz of[W1+20,W1+27])for(const s of[-1,1])L2.push([s*(MX+80)/2+s*12,6,zz+0,MX+56,zz>W1+22?11:13,2.4,0]);ik(box,qm,L2)}
 // sea gate: two towers and the iron chain between them
 for(const s of[-1,1]){mk(new T.BoxGeometry(9,20,9),qm,s*15,10,672);mk(new T.BoxGeometry(10,1.2,10),qm,s*15,20.4,672)}
 {const L2=[];for(const s of[-1,1])for(let k=0;k<6;k++)L2.push([s*(20+k*20),5,CST-14+(k>3?6:0),20,10,3,0]);ik(box,qm,L2)}
}
const CHN=new T.InstancedMesh(linkG.clone().scale(2.2,2.2,2.2),LM('#3d3b38'),56);CHN.castShadow=true;S.add(CHN);keep(CHN);
const chainAt=(t)=>{const dn=ss(w('gate','closed')-.2,w('gate','chains')+.3,t);for(let i=0;i<56;i++){const u=i/55,x=mix(-10.6,10.6,u),y=mix(4.2,-3.2,dn)-(1-Math.pow(2*u-1,2))*mix(2.6,1.2,dn);E.set(i%2?Math.PI/2:0,0,0);Q.setFromEuler(E);CHN.setMatrixAt(i,M4.compose(V.set(x,y,672),Q,SC.set(1,1,1)))}CHN.instanceMatrix.needsUpdate=true};
// ---------- the island: admiral's tower, courtyard ----------
mk(towerG,vcM,0,2.3,8);
{const L2=[];for(let i=0;i<14;i++){const a=hash(i,3)*Math.PI,r=20+hash(i,4)*22;L2.push([Math.cos(a)*r,2.3,Math.sin(a)*r+4,1,1,1,hash(i,5)*6])}ik(amphoraG,vcM,L2)}
// ---------- merchant ships, cargo, people ----------
const MS=[];for(let k=0;k<7;k++){const s=k%2?1:-1;const b=ship(['#efe4cc','#c9b48f','#e9dcc0','#a8382c','#d8c6a2'][k%5]);b.position.set(s*(MX-10),.2,300+k*48+hash(k,2)*10);b.rotation.y=(hash(k,3)>.5?0:Math.PI);MS.push(b);keep(b)}
{const L2=[];for(const s of[-1,1])for(let k=0;k<26;k++){const z=262+k*14.5+hash(k,s+4)*4;for(let j=0;j<6;j++){const row=Math.floor(j/3);L2.push([s*(84+row*.7+(j%3)*.48),2.0+row*.0,z+(j%3)*.5,1,1,1,hash(k,j)*6])}}ik(amphoraG,vcM,L2)}
const PCOL=['#efe6d2','#3c5f8a','#e2c48d','#8a3a5a','#d9d0bc','#6b4a8a','#c8553d'];
{const pts=[];for(const s of[-1,1])for(let i=0;i<120;i++){const z=255+hash(i,s+11)*375,x=s*(80+hash(i,s+12)*16);pts.push([x,terr(x,z),z,hash(i,13)>.5?0:Math.PI,hash(i,14)>.35?1.1:0])}
 for(let i=0;i<40;i++){const a=hash(i,21)*Math.PI,r=24+hash(i,22)*34;const x=Math.cos(a)*r,z=Math.sin(a)*r+2;pts.push([x,2.3,z,hash(i,23)*6.28,hash(i,24)>.5?1.1:0])}
 for(let i=0;i<30;i++){const a=hash(i,31)*6.2832,r=W2+8+hash(i,32)*20,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>W1&&Math.abs(x)<160)continue;pts.push([x,terr(x,z),z,a+Math.PI/2,1.1])}
 const pc=crowd(person('#fff',true),pts,PCOL)}
// ---------- the city of Carthage around the harbours ----------
const CITY=[];{for(let i=0;i<5200&&CITY.length<1100;i++){const x=-760+hash(i,41)*1500,z=-760+hash(i,42)*1420;const r=Math.hypot(x,z);if(r<W2+18)continue;if(Math.abs(x)<150&&z>W2&&z<740)continue;
 if(z>CST-30+12*Math.sin(x*.008))continue;const y=terr(x,z);if(y<1)continue;const gx=Math.round(x/16)*16,gz=Math.round(z/16)*16;if(CITY.some(c=>c[0]==gx&&c[1]==gz))continue;CITY.push([gx,gz,y,8+hash(i,43)*6,6+hash(i,44)*9,8+hash(i,45)*6])}}
const CTY=ik(box,plas,CITY.map(([x,z,y,a,h,d])=>[x,y+h/2-.5,z,a,h+1,d,0]),i=>CO.set(['#efe4cc','#e2cfa6','#d9b48a','#f1eadb','#cfae84'][Math.floor(hash(i,46)*5)]));
temple(BY[0],terr(...BY),BY[1]);
palms(Array.from({length:70},(_,i)=>{const a=hash(i,51)*6.2832,r=W2+12+hash(i,52)*90;return[Math.cos(a)*r,Math.sin(a)*r,.9+hash(i,53)*.4]}).filter(([x,z])=>!(z>W1&&Math.abs(x)<170)));
// ---------- Tunis today: white blocks that rise as the old harbour sinks ----------
const NEW=[];{for(let i=0;i<12000&&NEW.length<2600;i++){const x=-900+hash(i,61)*1800,z=-900+hash(i,62)*1700;const r=Math.hypot(x,z);if(r<RO+16)continue;if(Math.abs(x)<MX+14&&z>MZ0-20&&z<MZ1+14)continue;if(Math.abs(x)<20&&z>RO&&z<MZ0+5)continue;
 if(z>CST-20+12*Math.sin(x*.008))continue;const gx=Math.round(x/14)*14,gz=Math.round(z/14)*14;if(NEW.some(c=>c[0]==gx&&c[1]==gz))continue;NEW.push([gx,gz,terr(gx,gz),9+hash(i,63)*3,6+hash(i,64)*14])}}
const NB=inst(box,LM('#f3f1ec'),NEW.map(([x,z,y,a,h])=>[x,y-50,z,a+1.5,h,a+1.5,0]),i=>CO.set(['#f6f4ef','#ece7dc','#f2efe8','#dfe6ea'][i%4]));
// grass on the island and the old banks today
const GRS=new T.Mesh(new T.RingGeometry(RO+1,RO+12,72).rotateX(-Math.PI/2),LM('#7f9a4c'));GRS.position.y=-50;S.add(GRS);const GRI=new T.Mesh(new T.CircleGeometry(RI-1,48).rotateX(-Math.PI/2),LM('#86a050'));GRI.position.y=-50;S.add(GRI);
// ---------- the galley we follow, two more rowing in the circle ----------
const G1=galley(),G2=galley(),G3=galley();
const g1z=t=>kf([[0,900],[w('gate','closed')-.3,712],[w('gate','chains')+.6,700],[DUR,700-(DUR-w('gate','chains')-.6)*5.2]],t);
const ringAt=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r,Math.atan2(-Math.sin(a),Math.cos(a))];
// ---------- smoke and fire for 146 BC ----------
const SMK=[],FIR=[];for(let i=0;i<70;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#5c534c',transparent:true,depthWrite:false,opacity:0,fog:true}));S.add(s);SMK.push(s)}
for(let i=0;i<34;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff8a2a',blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));S.add(s);FIR.push(s)}
const FS=Array.from({length:34},(_,i)=>{if(i<14){const p=ALLS[Math.floor(hash(i,71)*NS)];return[p[0]+Math.sin(p[2])*20,10,p[1]+Math.cos(p[2])*20]}const c=CITY[Math.floor(hash(i,72)*CITY.length)];return[c[0],c[2]+8,c[1]]});
// ---------- camera ----------
const TT={b:w('trade','behind'),c0:L.circle.start,c1:w('circle','325'),s0:L.sheds.start,col:w('sheds','columns'),k0:L.count.start,k1:w('count','220'),k2:w('count','170'),i0:L.island.start,tw:w('island','tower'),os:w('island','open'),x0:L.twist.start,ten:w('twist','ten'),e0:L.end.start,bc:w('end','146'),tun:w('end','tunis'),ci:w('end','circle')};
const CK=[[0,[70,175,300],[0,0,-20]],[2.9,[16,31,38],[0,20,6]],
 [5.6,[0,150,160],[0,0,640]],[8.4,[44,30,790],[0,5,690]],[w('gate','chains'),[30,15,742],[0,4,668]],
 [13.8,[8,50,688],[-20,4,560]],[16.4,[-90,22,480],[-60,5,390]],[TT.b,[-34,32,330],[0,9,212]],
 [TT.c0+.6,[0,48,250],[0,2,60]],[TT.c1,[0,250,300],[0,0,-10]],[L.circle.end,[60,150,150],[150,0,0]],
 [TT.s0+1.2,[128,9,-40],[168,8,-6]],[TT.col,[126,8.5,28],[166,8,58]],[L.sheds.end,[112,12,62],[150,8,120]],[TT.k0+.5,[70,60,70],[0,0,0]],
 [TT.k0+1.4,[-40,170,250],[0,0,0]],[TT.k1,[-250,240,170],[0,0,-10]],[TT.k2,[-300,230,-90],[0,0,0]],[L.count.end,[-160,120,-150],[0,10,0]],
 [TT.i0+1.4,[-70,46,100],[0,16,8]],[TT.tw,[-20,23.6,30],[0,21.8,13]],[TT.os+.3,[1.6,22.7,6.2],[0,13,240]],[L.island.end,[1.2,22.9,5.6],[-30,8,260]],
 [TT.x0+1.2,[160,130,-200],[0,0,0]],[TT.ten,[210,190,-150],[0,0,10]],
 [TT.e0+1,[300,170,330],[0,10,0]],[TT.bc+.5,[320,200,350],[-20,10,-20]],[TT.tun,[60,560,330],[0,0,40]],[DUR+.3,[10,700,170],[0,0,20]]];
// traveler: on the north wall, on the galley's bow, then on the admiral's tower
const TRV=t=>{if(t<4.2)return[0,20.85,12.6,0,0];if(t<TT.c0)return null;if(t<TT.e0+.5)return[0,20.85,12.6,0,0];return null};
function update(t){moveCamera(CK,t);
 const tp=TRV(t);if(tp)moveTraveler(t,...tp);else if(t>=4.2&&t<TT.c0){const z=g1z(t);moveTraveler(t,0,2.15,z-15,Math.PI,0)}else trav_.visible=false;
 updateCrowds(t,700);updateBirds(t,C.position.x*.5,Math.max(40,C.position.y*.5),C.position.z*.5);
 G1.position.set(0,.1,g1z(t));G1.rotation.y=Math.PI;rowGalley(G1,t,t<w('gate','closed')||t>w('gate','chains')?1:.25);
 {const a=t*.045+2.1,p=ringAt(a,112);G2.position.set(p[0],.1,p[1]);G2.rotation.y=p[2];rowGalley(G2,t+.4)}
 {const a=-t*.05+4.4,p=ringAt(a,90);G3.position.set(p[0],.1,p[1]);G3.rotation.y=p[2]+Math.PI;rowGalley(G3,t+1.1)}
 chainAt(t);
 // count: sheds light up one by one around the ring
 const lit=t<TT.k0?0:Math.round(kf([[TT.k0,0],[TT.k1,NS]],t)),hl=1-ss(TT.k2+1.5,TT.k2+2.5,t);
 for(let i=0;i<NS;i++){const r=i<NO?SH1.roof:SH2.roof,j=i<NO?i:i-NO;const k=(i<lit?1:0)*hl;CO.set(['#b4583a','#a44d33','#c06a45'][j%3]).lerp(new T.Color('#4fe3f5'),k*.85);r.setColorAt(j,CO)}SH1.roof.instanceColor.needsUpdate=SH2.roof.instanceColor.needsUpdate=true;
 // the treaty: all but ten galleys vanish
 const gone=ss(w('twist','allowed')-.2,TT.ten+.1,t)*(1-ss(TT.e0+.3,TT.e0+1.3,t));
 for(let i=0;i<GL.length;i++){const keepIt=i%Math.floor(GL.length/8)==3;GPUT(i,keepIt?1:Math.max(.001,1-gone*(1.4-hash(i,9)*.4)))}GSH.instanceMatrix.needsUpdate=true;G2.visible=G3.visible=true;
 // 146 BC: smoke and fire; then the old harbour sinks and today's city rises
 const fire=ss(TT.e0+.2,TT.bc,t)*(1-ss(TT.tun-.6,TT.tun+.4,t));
 SMK.forEach((s,i)=>{const f=FS[i%34],u=((t*.12+hash(i,81))%1);s.position.set(f[0]+u*30+hash(i,82)*8,f[1]+u*70,f[2]+u*10);s.scale.setScalar(14+u*44);s.material.opacity=fire*.75*Math.sin(u*Math.PI)});
 FIR.forEach((s,i)=>{const f=FS[i];s.position.set(f[0],f[1]-2+Math.sin(t*7+i)*.6,f[2]);s.scale.setScalar(30+8*Math.sin(t*9+i*2));s.material.opacity=fire});
 const sink=ss(TT.tun-.9,TT.ci-.2,t);for(const k of OLD){k.scale.y=Math.max(.001,1-sink);k.visible=sink<.99}
 MS.forEach(b=>{b.visible=sink<.5});G1.visible=G2.visible=G3.visible=sink<.4;
 NB.position.y=mix(0,50,sink);NB.scale.y=Math.max(.001,sink);NB.visible=sink>.01;GRS.position.y=GRI.position.y=sink>.3?2.35:-50;GRI.position.y=sink>.3?2.4:-50;
 S.fog.color.set('#e9dcc2').lerp(new T.Color('#b9a48e'),fire*.6);
 const G=cr(CK,2,t);const d=Math.hypot(C.position.x-G[0],C.position.y-G[1],C.position.z-G[2]);aimShadows(G[0],G[1],G[2],clamp(d*.85,40,520))}
// ---------- overlay ----------
const fmt=n=>n.toLocaleString('en-US');
function graphics(t){
 if(t<L.gate.start)counter('WAR HARBOUR','HIDDEN','','');
 else if(t<w('gate','21')-.6)counter('BUILT ABOUT',fmt(Math.round(kf([[L.gate.start,0],[w('gate','2200')+.05,2200]],t)))+' YRS','','AGO');
 else if(t<L.circle.start)counter('SEA GATE',Math.round(kf([[w('gate','21')-.6,0],[w('gate','21')+.05,21]],t))+' M','WIDE','');
 else if(t<TT.k0)counter('ACROSS',Math.round(kf([[L.circle.start,0],[TT.c1+.05,325]],t))+' M','','');
 else if(t<TT.x0)counter('WARSHIPS',Math.round(kf([[TT.k0,0],[TT.k1+.05,220]],t))+'',t>TT.k2-.1?'DIGS:':'',t>TT.k2-.1?'~170':'');
 else if(t<L.end.start)counter('WARSHIPS',Math.round(kf([[w('twist','allowed')-.2,220],[TT.ten+.05,10]],t))+'','ALLOWED:',t>TT.ten?'10':'');
 else counter('DESTROYED',t>TT.bc?'146 BC':'...',t>TT.tun-.2?'TODAY:':'',t>TT.tun-.2?'TUNIS':'');
 callouts([[.2,L.hook.end+.1,'CARTHAGE',' TUNISIA'],[w('gate','ships')-.2,L.gate.end+.1,'IRON',' CHAINS'],[L.trade.start,w('trade','double')-.2,'MERCHANT',' HARBOUR'],[w('trade','double')-.2,L.trade.end+.1,'DOUBLE',' WALL'],
  [L.circle.start,L.circle.end+.1,'WAR',' HARBOUR'],[L.sheds.start,L.sheds.end+.1,'ROOFED',' SHEDS'],[w('count','appian')-.2,TT.k2-.2,'APPIAN:',' 220'],[TT.k2-.2,L.count.end+.1,'DIGS:',' ~170'],
  [L.island.start,L.island.end+.1,"ADMIRAL'S",' TOWER'],[L.twist.start,L.twist.end+.1,'TREATY',' 201 BC'],[L.end.start,TT.tun-.3,'ROME',' 146 BC'],[TT.tun-.3,DUR+1,'STILL',' THERE']],t);
 tag('ADMIRAL',[0,24,8],fade(t,.2,L.hook.end+.2),170,620);
 tag('WARSHIP',G1.position.toArray().map((v,i)=>i==1?v+4:i==2?v-15:v),fade(t,w('gate','ago')-.2,w('gate','gate')),180,640);
 {const a=fade(t,w('gate','about',1)-.2,L.gate.end+.2);if(a>0){line3([[-10.5,7,672],[10.5,7,672]],a);tag('21 M',[0,7,672],a,170,620)}}
 tag('IRON CHAIN',[0,1,672],fade(t,w('gate','closed')-.2,w('gate','chains')+.6),150,700);
 tag('MERCHANT SHIP',[MS[2].position.x,10,MS[2].position.z],fade(t,w('trade','merchants')-.3,w('trade','saw')),190,640);
 tag('DOUBLE WALL',[30,13,W1+20],fade(t,w('trade','double')-.2,L.trade.end+.2),190,600);
 {const a=fade(t,TT.c1-1.1,L.circle.end,.3,.3);if(a>0){const k=ss(TT.c1-1.1,TT.c1,t);line3([[-RO,3,0],[mix(-RO,RO,k),3,0]],a);tag('325 M',[mix(-RO,RO,k)*.5,3,0],a,150,600)}}
 tag('IONIC COLUMNS',[SL[0][0]+1,6,SL[0][1]+30],fade(t,TT.col-.3,L.sheds.end),190,620);
 tag('SHIP SHED',[SL[4][0]+12,12,SL[4][1]+60],fade(t,w('sheds','roofed')-.2,TT.col-.3),190,620);
 tag('ISLAND',[0,4,0],fade(t,L.island.start,w('island','tower')-.2),170,640);
 tag('ADMIRAL',[0,21,3],fade(t,w('island','tower')-.1,w('island','open')),170,620);
 {const a=fade(t,TT.ten-.2,L.twist.end+.3);if(a>0)for(let k=0;k<2;k++){const i=3+k*Math.floor(GL.length/8)*2;tag(k?'10 SHIPS':'ONLY',[GL[i][0],GL[i][1]+4,GL[i][2]],a,170+k*60,600)}}
 tag('CARTHAGE',[0,3,0],fade(t,TT.ci-.3,DUR+1),160,600)}
