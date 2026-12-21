// ---------- layout: sea surface at 0,0 · seabed and wreck at x 1000 (y -45) · museum room at x 2000 · scan space at x 3000 · workshop with the mechanism at x 4000 · eclipse at x 5000 ----------
const hemi=new T.HemisphereLight('#bcd4ff','#8a6a44',.8);S.add(hemi);
const SEA=sea(0,0,0,6000,6000);
const boat=ship('#efe4cc');boat.scale.setScalar(.55);boat.rotation.y=.6;S.add(boat);
const crew=[];for(let i=0;i<5;i++){const o=mesh(person(['#e7dcc2','#6b4a2a','#cfc6b0','#3b4a6a','#a0522d'][i],false),vcM,(i-2)*.7,.75,(i%2)*1.2-.6,boat);o.scale.setScalar(1.8);crew.push(o)}
function canvasT(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
const glowT2=canvasT(128,128,(x,w)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
const spr=(c,s,o=1,add=true)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowT2,color:c,transparent:true,opacity:o,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}));m.scale.setScalar(s);S.add(m);return m};
// ---------- gears ----------
function gearGeo(r,n,th,spokes=4){const s=new T.Shape(),td=Math.min(.12*r,.06+r*.05);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,da=Math.PI*2/n;const pts=[[r-td,a],[r+td*.2,a+da*.18],[r+td*.2,a+da*.42],[r-td,a+da*.6]];pts.forEach(([rr,aa],j)=>{const x=Math.cos(aa)*rr,y=Math.sin(aa)*rr;i==0&&j==0?s.moveTo(x,y):s.lineTo(x,y)})}s.closePath();
 if(spokes&&r>.25){const ri=r*.78,ro=r*.2;for(let k=0;k<spokes;k++){const a0=k/spokes*Math.PI*2+.18,a1=(k+1)/spokes*Math.PI*2-.18,h=new T.Path();h.moveTo(Math.cos(a0)*ro*1.2,Math.sin(a0)*ro*1.2);h.absarc(0,0,ri,a0,a1,false);h.lineTo(Math.cos(a1)*ro*1.2,Math.sin(a1)*ro*1.2);h.closePath();s.holes.push(h)}}
 const hole=new T.Path();hole.absarc(0,0,Math.min(.05,r*.15),0,Math.PI*2,true);s.holes.push(hole);const g=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false,curveSegments:6});g.translate(0,0,-th/2);return g}
const bronze=new T.MeshPhongMaterial({color:'#b5843a',specular:'#ffd9a0',shininess:60}),oldBronze=LM('#5f7a58'),scanM=new T.MeshBasicMaterial({color:'#6ff6e6',transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false});
// a gear train: [radius, teeth, x, y, layer]
const GT=[[.95,223,0,0,0],[.32,64,.9,.75,1],[.22,38,-.9,.6,1],[.5,127,1.15,-.35,2],[.18,32,-.55,-.95,1],[.42,96,-1.1,-.4,2],[.26,48,.3,-1.1,2],[.15,24,1.5,.55,3],[.36,60,-1.5,.35,3],[.2,30,.62,1.25,3],[.28,53,-.3,1.3,2],[.12,15,0,0,1],[.24,45,1.6,-.95,3],[.3,57,-.95,-1.25,3],[.16,27,.95,-.95,1],[.2,36,-1.75,-.9,4],[.33,64,0,.0,3],[.12,16,0,0,4],[.27,50,1.9,0,4],[.18,32,-.2,-1.65,4],[.22,40,1.25,1.2,4],[.14,20,-1.3,1.15,4],[.25,48,.55,.6,4],[.19,33,-.6,.35,5],[.16,30,.35,-.5,5],[.13,20,-.25,-.4,5],[.3,63,0,0,5],[.11,15,.9,.3,5],[.2,38,-1.05,-.05,5],[.17,32,.25,1.0,5],[.15,26,-.6,1.0,5],[.21,40,1.4,-.4,5]];
const SCAN=new T.Group();SCAN.position.set(3000,0,0);S.add(SCAN);
const scanG=GT.map(([r,n,x,y,l])=>{const m=new T.Mesh(gearGeo(r,n,.05,r>.3?4:0),scanM);m.position.set(x,y,-l*.12);m.userData={l,r,n,x,y};SCAN.add(m);return m});
const scanPlane=new T.Mesh(new T.PlaneGeometry(.04,5.5),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));SCAN.add(scanPlane);
const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:3000},(_,i)=>{const a=hash(i,1)*6.28,b=Math.acos(hash(i,2)*2-1),r=300;return i%3==0?Math.sin(b)*Math.cos(a)*r:i%3==1?Math.cos(b)*r:Math.sin(b)*Math.sin(a)*r}),3)),new T.PointsMaterial({color:'#9fb8ff',size:1.4,sizeAttenuation:false,fog:false}));S.add(stars);
// ---------- the wreck on the seabed ----------
const BED=-45;{const g=new T.PlaneGeometry(160,160,80,80);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,BED+.8*Math.sin(x*.21+z*.13)+.5*Math.sin(x*.07-z*.3)+1.4*ss(18,60,Math.hypot(x,z)))}g.computeVertexNormals();const m=mesh(g,LM('#b9a77e'),1000,0,0);m.receiveShadow=true}
const WR=new T.Group();WR.position.set(1000,BED,0);WR.rotation.y=.4;S.add(WR);
{const P=[[new T.BoxGeometry(.5,.5,22).translate(0,.1,0),'#3e2c1c']];for(let i=0;i<11;i++){const z=-9+i*1.8,h=i<3||i>8?1.2:2.2;for(const s of[-1,1]){const g=new T.TorusGeometry(2.6,.16,5,10,Math.PI/2*(.4+.6*hash(i,s+3)));g.rotateY(Math.PI/2);g.rotateX(s>0?0:Math.PI);g.rotateZ(s>0?-.15:.15);P.push([g.translate(0,.1,z),'#4a3420'])}}
 for(let i=0;i<14;i++)P.push([new T.BoxGeometry(.12,.4,3+hash(i)*3).rotateZ(hash(i,2)-.5).translate((hash(i,3)-.5)*5,.3+hash(i,4)*.8,-8+i*1.2),'#5a4028']);mesh(merge(P),vcM,0,0,0,WR)}
const amph=new T.LatheGeometry([[0,0],[.09,.02],[.16,.25],[.26,.6],[.27,.9],[.2,1.15],[.09,1.3],[.08,1.55],[.11,1.6],[0,1.6]].map(([a,b])=>new T.Vector2(a,b)),12);
const amphM=LM('#a8653c');for(let i=0;i<34;i++){const a=hash(i,7)*6.28,r=2+hash(i,8)*9;const o=mesh(amph,amphM,Math.cos(a)*r*.6,.15,Math.sin(a)*r);o.rotation.set(Math.PI/2*(hash(i,9)>.3?1:.2),hash(i,10)*6,hash(i,11)-.5);o.scale.setScalar(.9+hash(i,12)*.4);WR.add(o)}
const statues=[];[[2.5,.35,3,1.57,.3],[-3,.3,-2,1.57,-.8],[4,0,-4,0,.5],[-1.2,.35,6,1.4,2]].forEach(([x,y,z,rx,ry],i)=>{const o=mesh(person('#e9e4d8',i%2==0),new T.MeshLambertMaterial({color:i==3?'#4d6e58':'#ece7dc'}),x,y,z);o.rotation.set(rx,ry,0);o.scale.setScalar(1.6);WR.add(o);statues.push(o)});
const bedY=(x,z)=>{x-=1000;return BED+.8*Math.sin(x*.21+z*.13)+.5*Math.sin(x*.07-z*.3)+1.4*ss(18,60,Math.hypot(x,z))};const lump=new T.Group();lump.position.set(1003.8,bedY(1003.8,0)+.12,0);S.add(lump);
const lumpGeo=s=>{const g=new T.IcosahedronGeometry(.32,2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i);const k=1+.22*Math.sin(v.x*17+v.y*9)+.15*Math.sin(v.z*23);v.multiplyScalar(k);v.x*=1.35;v.y*=.75;p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
const lumpM=LM('#55714e');const lumpA=mesh(lumpGeo(),lumpM,0,0,0,lump);lump.scale.setScalar(.6);
// the diver: canvas suit, copper helmet, air hose to the boat
const DV=new T.Group();DV.position.set(1001,BED+.2,2);S.add(DV);mesh(person('#d6caa6',false),vcM,0,0,0,DV);
{const cop=new T.MeshPhongMaterial({color:'#c07a3a',specular:'#ffd0a0',shininess:70});mesh(new T.SphereGeometry(.3,18,14),cop,0,1.55,0,DV);mesh(cyl(.33,.36,.18,0,1.28,0,14),cop,0,0,0,DV);sc(mesh(new T.CircleGeometry(.12,14),LM('#16232c'),0,1.56,.29,DV),1,1,1);mesh(cyl(.12,.14,.18,-.12,.08,.06,8),LM('#2a2a2a'),0,0,0,DV);mesh(cyl(.12,.14,.18,.12,.08,.06,8),LM('#2a2a2a'),0,0,0,DV)}
const hoseM=LM('#2b2b28'),hose=mesh(new T.CylinderGeometry(.035,.035,1,6),hoseM);
const shafts=[];for(let i=0;i<9;i++){const m=new T.Mesh(new T.CylinderGeometry(.6+hash(i)*.8,3+hash(i,2)*2,60,10,1,true),new T.MeshBasicMaterial({color:'#8fd8ff',transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.position.set(1000+(hash(i,3)-.5)*40,BED+28,(hash(i,4)-.5)*40);m.rotation.z=.25;S.add(m);shafts.push(m)}
const motes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:2400},(_,i)=>i%3==0?1000+(hash(i,5)-.5)*40:i%3==1?BED+hash(i,6)*25:(hash(i,7)-.5)*40),3)),new T.PointsMaterial({color:'#d8f2ff',size:.06,transparent:true,opacity:.6}));S.add(motes);
// ---------- rooms ----------
function room(x,col,floor,w=9,h=4.2,d=9){const g=new T.Group();g.position.set(x,0,0);S.add(g);const m=mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:col,side:T.BackSide}),0,h/2,0,g);m.receiveShadow=true;sc(mesh(box,LM(floor),0,-.04,0,g),w,.08,d);return g}
const MUS=room(2000,'#d9d2c2','#6a4a30');{mesh(merge([[new T.BoxGeometry(2.4,.08,1.2).translate(0,.92,0),'#7a5232'],...[[-1.1,-.5],[1.1,-.5],[-1.1,.5],[1.1,.5]].map(([x,z])=>[new T.BoxGeometry(.08,.9,.08).translate(x,.45,z),'#5a3a22'])]),vcM,0,0,0,MUS);
 const win=mesh(new T.PlaneGeometry(1.6,2),new T.MeshBasicMaterial({color:'#fff4dc'}),-1.5,2.4,-4.49,MUS);for(let i=0;i<3;i++){const o=mesh(amph,amphM,2.8,.0,-3.4+i*.9,MUS);o.scale.setScalar(.8)}mesh(person('#e9e4d8',false),new T.MeshLambertMaterial({color:'#ece7dc'}),-3.2,0,-2.6,MUS).scale.setScalar(1.15)}
const LMP=new T.Group();LMP.position.set(2000,1.18,0);S.add(LMP);const lumpB=[mesh(lumpGeo(),lumpM,0,0,0,LMP),null];
{const g=lumpGeo();lumpB[0].geometry.dispose();lumpB[0].geometry=g.clone().translate(0,0,0);}
const crackL=new T.Group(),crackR=new T.Group();LMP.add(crackL);LMP.add(crackR);LMP.remove(lumpB[0]);
{const g=lumpGeo();const cl=new T.Plane(new T.Vector3(1,0,0),0);mesh(g,new T.MeshLambertMaterial({color:'#55714e',clippingPlanes:[new T.Plane(new T.Vector3(-1,0,0),0)]}),0,0,0,crackL);mesh(g,new T.MeshLambertMaterial({color:'#55714e',clippingPlanes:[new T.Plane(new T.Vector3(1,0,0),0)]}),0,0,0,crackR);R.localClippingEnabled=true}
const coreGear=new T.Mesh(gearGeo(.22,48,.04,4),new T.MeshPhongMaterial({color:'#6f8a52',specular:'#a8c890',shininess:30}));coreGear.rotation.y=Math.PI/2;LMP.add(coreGear);
const WS=room(4000,'#4a3424','#3a2616',10,4.4,10);{mesh(merge([[new T.BoxGeometry(3,.1,1.8).translate(0,.95,0),'#6a4426'],...[[-1.3,-.7],[1.3,-.7],[-1.3,.7],[1.3,.7]].map(([x,z])=>[new T.BoxGeometry(.1,.95,.1).translate(x,.47,z),'#4a2e18'])]),vcM,0,0,0,WS)}
const lampL=[];[[-2.5,2.6,-4.7],[2.5,2.6,-4.7],[-4.7,2.6,0]].forEach(p=>{const l=new T.PointLight('#ffb468',0,14,1.4);l.position.set(4000+p[0],p[1],p[2]);S.add(l);lampL.push(l);const f=spr('#ffb060',.7,.9);f.position.copy(l.position)});
// ---------- the mechanism (scaled up 5x so the camera can get close) ----------
const MECH=new T.Group();MECH.position.set(4000,1.0,0);S.add(MECH);const MS=1;
const woodBox=new T.MeshLambertMaterial({color:'#7a5230'});sc(mesh(box,woodBox,0,.85,0,MECH),.95,1.7,.48);
const dialT=canvasT(512,512,(x,w)=>{x.fillStyle='#b88a3e';x.fillRect(0,0,w,w);x.translate(256,256);x.strokeStyle='#5a3a14';x.fillStyle='#4a2e10';x.lineWidth=3;for(const r of[250,215,180]){x.beginPath();x.arc(0,0,r,0,7);x.stroke()}for(let i=0;i<365;i+=1){const a=i/365*6.283;const l=i%5==0?18:9;x.beginPath();x.moveTo(Math.cos(a)*248,Math.sin(a)*248);x.lineTo(Math.cos(a)*(248-l),Math.sin(a)*(248-l));x.lineWidth=1.2;x.stroke()}x.font='bold 22px serif';x.textAlign='center';const Z=['ΚΡΙΟΣ','ΤΑΥΡΟΣ','ΔΙΔΥΜΟΙ','ΚΑΡΚΙΝΟΣ','ΛΕΩΝ','ΠΑΡΘΕΝΟΣ','ΧΗΛΑΙ','ΣΚΟΡΠΙΟΣ','ΤΟΞΟΤΗΣ','ΑΙΓΟΚΕΡΩΣ','ΥΔΡΟΧΟΟΣ','ΙΧΘΥΕΣ'];Z.forEach((s,i)=>{x.save();x.rotate((i+.5)/12*6.283);x.fillText(s,0,-192);x.restore();x.save();x.rotate(i/12*6.283);x.fillRect(-1,-215,2,35);x.restore()})});
const dial=mesh(new T.CircleGeometry(.42,64),new T.MeshPhongMaterial({map:dialT,specular:'#ffe0a0',shininess:40}),0,1.0,.241,MECH);
const PT=[];const ptr=(len,col,ball,z)=>{const g=new T.Group();g.position.set(0,1.0,z);mesh(new T.BoxGeometry(.012,len,.008).translate(0,len/2,0),LM('#3a2a14'),0,0,0,g);const b=mesh(new T.SphereGeometry(ball,14,10),new T.MeshPhongMaterial({color:col,shininess:80}),0,len,0,g);MECH.add(g);PT.push(g);return g};
const pSun=ptr(.38,'#ffcc33',.035,.25),pMoon=ptr(.3,'#e8e8f0',.032,.255);const moonDark=mesh(new T.SphereGeometry(.0325,14,10,0,Math.PI),LM('#151515'),0,.3,0,pMoon);moonDark.rotation.y=Math.PI/2;
const pPl=['#d8d8d8','#f0e0b0','#d0503a','#d9b070','#a89a70'].map((c,i)=>ptr(.12+i*.04,c,.018,.258+i*.002));
mesh(new T.SphereGeometry(.03,12,8),bronze,0,1.0,.27,MECH);
const crank=new T.Group();crank.position.set(.49,.95,0);MECH.add(crank);mesh(cyl(.02,.02,.1,0,0,0,8).rotateZ(Math.PI/2).translate(.05,0,0),bronze,0,0,0,crank);mesh(new T.BoxGeometry(.03,.22,.03).translate(.1,.1,0),bronze,0,0,0,crank);mesh(cyl(.022,.022,.12,0,0,0,8).rotateZ(Math.PI/2).translate(.15,.2,0),LM('#5a3a20'),0,0,0,crank);
// back: two spiral dials and the little games dial
const backT=canvasT(512,1024,(x,w,h)=>{x.fillStyle='#b88a3e';x.fillRect(0,0,w,h);x.strokeStyle='#4a2e10';x.lineWidth=4;for(const cy of[300,740]){x.beginPath();for(let a=0;a<5*6.283;a+=.05){const r=60+a*5.5;x.lineTo(256+Math.cos(a)*r,cy+Math.sin(a)*r)}x.stroke()}x.fillStyle='#d9b060';x.beginPath();x.arc(140,560,58,0,7);x.fill();x.stroke();x.fillStyle='#3a220a';x.font='bold 15px serif';x.textAlign='center';['ΟΛΥΜΠΙΑ','ΝΕΜΕΑ','ΙΣΘΜΙΑ','ΠΥΘΙΑ'].forEach((s,i)=>{x.save();x.translate(140,560);x.rotate(i*1.571+.785);x.fillText(s,0,-30);x.restore();x.save();x.translate(140,560);x.rotate(i*1.571);x.fillRect(-1,-58,2,58);x.restore()})});
mesh(new T.PlaneGeometry(.95,1.7),new T.MeshPhongMaterial({map:backT,shininess:30}),0,.85,-.241,MECH).rotation.y=Math.PI;
const pOly=new T.Group();pOly.position.set(.22,.85-(560-512)/1024*1.7,-.25);MECH.add(pOly);mesh(new T.BoxGeometry(.008,.09,.006).translate(0,.045,0),LM('#2a1a08'),0,0,0,pOly);
const pBk=[1,0].map(k=>{const g=new T.Group();g.position.set(0,.85+(k?1:-1)*(512-(k?300:740))/1024*1.7*(k?1:-1),-.25);MECH.add(g);mesh(new T.BoxGeometry(.01,.3,.006).translate(0,.15,0),LM('#2a1a08'),0,0,0,g);return g});
pBk[0].position.y=.85+(512-300)/1024*1.7;pBk[1].position.y=.85-(740-512)/1024*1.7;
// loose bronze gears floating beside it at the end
const FLOAT=new T.Group();FLOAT.position.set(4000,1.6,0);S.add(FLOAT);const floatG=GT.slice(0,14).map(([r,n,x,y,l])=>{const m=new T.Mesh(gearGeo(r*.35,n,.02,r>.3?4:0),bronze);m.position.set(x*.35,y*.35,-l*.05);m.userData={l};FLOAT.add(m);return m});
// ---------- eclipse ----------
const SUNB=mesh(new T.SphereGeometry(6,32,24),new T.MeshBasicMaterial({color:'#fff3c8',fog:false}),5000,0,-60);const corona=spr('#ffe7a8',64,.9);corona.position.set(5000,0,-61);const sunGlow=spr('#ffb040',26,.8);sunGlow.position.set(5000,0,-59);
const MOONB=mesh(new T.SphereGeometry(6.15,32,24),new T.MeshBasicMaterial({color:'#050505',fog:false}),5000,0,-50);
// ---------- timing ----------
const ws=(id,w,n=0)=>at(id,w,n);
const DY=bedY(1005.5,2.5);const LY=bedY(1003.8,0)+.12;const SH=[[0,[38,9,46],[0,1.5,0],[26,6,32],[0,1.5,0]],[ws('hook','inside')-.1,[1012,-28,22],[1000,-44,0],[1007,-38,13],[1000,-45,0]],
 [L.dive.start,[984,-40,17],[1000,-44,-2],[991,-42,13],[1000,-44.5,-2]],[ws('dive','forty')-.1,[1008.4,DY+1.7,5.6],[1005.7,DY+1.4,3.1],[1007.6,DY+1.6,4.6],[1005.5,DY+1.4,2.6]],[ws('dive','one')-.1,[1006.8,DY+.45,4.5],[1005.3,DY+2.4,2.0],[1006.6,DY+.4,4.2],[1005.2,DY+2.7,1.9]],
 [L.lump.start,[1005.4,LY+1.2,2.0],[1003.8,LY,0],[1004.7,LY+.75,1.1],[1003.8,LY,0]],[ws('lump','nobody')-.1,[2004,2.2,3.6],[2000,1.1,0],[2002.6,1.8,2.4],[2000,1.15,0]],[ws('lump','until')-.1,[2000.25,1.45,.95],[2000,1.18,0],[2000.12,1.35,.68],[2000,1.18,0]],
 [L.gears.start,[3002.2,1.4,6.4],[3000,0,-.3],[3000.6,.6,4.6],[3000,0,-.3]],[ws('gears','teeth')-.1,[3001.2,.35,1.0],[3000.9,0,-.1],[3001.05,.3,.75],[3000.92,0,-.1]],
 [L.what.start,[4002.4,2.6,2.8],[4000,1.8,0],[4001.6,2.2,2.2],[4000,1.85,0]],[ws('what','where')-.1,[4000.15,2.08,1.3],[4000,2.0,.24],[4000.05,2.02,1.0],[4000,2.0,.24]],[ws('what','predicted')-.1,[5000,0,40],[5000,0,-50],[5000,0,32],[5000,0,-50]],
 [ws('what','olympic')-.1,[4000.35,1.75,-.95],[4000.18,1.72,-.25],[4000.27,1.74,-.72],[4000.2,1.72,-.25]],[L.end.start,[4002.6,2.6,2.6],[4000,1.8,0],[4002.9,2.3,-.4],[4000,1.8,0]],[ws('end','what')-.1,[46,12,52],[0,2,0],[62,16,70],[0,2,0]]];
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};
const LA=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));C.position.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));C.lookAt(LA)}
const ENV=i=>i==0||i==15?'sea':i>=1&&i<=5?'under':i==6||i==7?'museum':i==8||i==9?'scan':i==12?'space':'shop';
function update(t,i){cam(t,i);const e=ENV(i);pU.tm.value=t;
 S.userData.sky.visible=e=='sea';SEA.visible=e=='sea';stars.visible=e=='space'||e=='scan';
 S.background=e=='under'?new T.Color('#0b3a52'):e=='scan'?new T.Color('#0a1a2c'):e=='space'?new T.Color('#0c1634'):null;
 S.fog.color.set(e=='under'?'#0e4a63':e=='sea'?'#d8e6f0':'#1a120c');S.fog.density=e=='under'?.03:e=='sea'?.0009:e=='scan'||e=='space'?0:.02;
 sun.intensity=e=='sea'?3.6:e=='under'?.9:e=='museum'?1.2:0;sun.castShadow=e!='scan'&&e!='space';hemi.intensity=e=='under'?1.2:e=='museum'?1.1:e=='shop'?.45:e=='sea'?.8:0;hemi.color.set(e=='under'?'#6fc8e8':'#fff0d8');hemi.groundColor.set(e=='under'?'#2a4a3a':'#6a4a30');
 lampL.forEach((l,j)=>l.intensity=e=='shop'?40*(.92+.08*Math.sin(t*11+j*2)):0);
 // sea and boat
 boat.position.set(0,.2+.15*Math.sin(t*1.3),0);boat.rotation.z=.03*Math.sin(t*1.1);
 // underwater
 shafts.forEach((m,j)=>{m.visible=e=='under';m.material.opacity=.05+.03*Math.sin(t*.7+j)});motes.visible=e=='under';motes.position.y=Math.sin(t*.3)*.3;
 const dz=ss(L.dive.start,ws('lump','nobody'),t);{const dx=mix(1006.2,1004.7,dz),dzz=mix(4,1.1,dz);DV.position.set(dx,bedY(dx,dzz)+.05,dzz)};DV.rotation.y=Math.PI+.5;DV.visible=e=='under';
 const top=new T.Vector3(1004,BED+40,-6),hb=new T.Vector3(DV.position.x,DV.position.y+1.6,DV.position.z-.05),d=top.clone().sub(hb);hose.position.copy(hb).addScaledVector(d,.5);hose.scale.set(1,d.length(),1);hose.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());hose.visible=e=='under';
 // museum lump cracks open
 const ck=ss(ws('lump','spotted')-.2,ws('lump','wheel')+.2,t);crackL.position.x=-.16*ck;crackR.position.x=.16*ck;crackL.rotation.z=.25*ck;crackR.rotation.z=-.25*ck;coreGear.visible=ck>.02;
 // scan: gears appear layer by layer, then spread apart
 const sp=ss(ws('gears','revealed'),ws('gears','thirty')+.6,t),ex=ss(ws('gears','thirty'),ws('gears','hand'),t);scanG.forEach((m,j)=>{const u=m.userData;m.visible=j/scanG.length<Math.max(.2,sp)*1.02;m.position.z=-u.l*(.12+.45*ex);m.rotation.z=t*(.3/u.r)*(j%2?1:-1)*.2});scanPlane.position.set(mix(-2.2,2.2,(t*.4)%1),0,.2);scanPlane.visible=e=='scan';
 // the mechanism: the crank drives everything
 const ca=t<L.what.start?0:(t-L.what.start)*2.6;crank.rotation.x=-ca;pSun.rotation.z=-ca*.07;pMoon.rotation.z=-ca*.07*13.37;pPl.forEach((p,j)=>p.rotation.z=-ca*.07*[4.15,1.62,.53,.084,.034][j]);moonDark.rotation.x=ca*.3;
 pBk[0].rotation.z=ca*.02;pBk[1].rotation.z=ca*.015;pOly.rotation.z=ca*.005;
 FLOAT.visible=t>L.end.start&&e=='shop';floatG.forEach((m,j)=>{m.rotation.z=t*(j%2?.6:-.5);m.position.z=-m.userData.l*.05-.0;});FLOAT.position.set(4000-1.15,1.75+.05*Math.sin(t),.1);FLOAT.rotation.y=.5;
 // eclipse
 const ek=ss(ws('what','predicted')-.1,ws('what','olympic')-.4,t);MOONB.position.set(5000+mix(-16,4,ek),mix(4,-.8,ek),-50);const tot=1-ss(0,3,Math.hypot(MOONB.position.x-5000,MOONB.position.y));corona.material.opacity=.25+.75*tot;sunGlow.material.opacity=.8*(1-tot*.85);
 // traveler
 trav_.visible=false;if(e=='museum'&&i==6)moveTraveler(t,2001.2,0,.6,-2.4,0);else if(i==10||i==14)moveTraveler(t,4001.9,0,-1.3,-1.2,0);else if(i==0)moveTraveler(t,0,1.2,0,.6,0);
 if(e=='sea')aimShadows(0,0,0,40);else if(e=='under')aimShadows(1000,BED,0,24);else aimShadows(C.position.x,1,0,8)}
function graphics(t){const i=shotAt(t),e=ENV(i);
 if(e=='sea'&&t<5)counter('DEPTH','0 M');else if(e=='under')counter('DEPTH',Math.round(mix(0,45,ss(ws('hook','inside')-.2,L.dive.start+.6,t)))+' M');else if(e=='museum')counter('ATHENS','1902');else if(e=='scan')counter('GEARS FOUND',String(Math.round(30*ss(ws('gears','revealed'),ws('gears','thirty')+.6,t)))+(t>ws('gears','thirty')+.5?'+':''));else counter('AGE','~2,100 YRS');
 callouts([[.15,ws('hook','inside')-.2,'GREECE,',' 1900'],[L.dive.start,ws('dive','forty')-.2,'SHIPWRECK',' ~65 BC'],[ws('dive','copper')-.1,ws('dive','one')-.2,'COPPER',' HELMETS'],[ws('lump','size')-.1,ws('lump','nobody')-.2,'SHOEBOX',' SIZED'],[ws('gears','teeth')-.1,L.gears.end+.2,'~1 MM',' TEETH'],[ws('what','predicted')-.1,ws('what','olympic')-.2,'ECLIPSES',''],[ws('what','olympic')-.1,L.what.end+.2,'OLYMPIC',' GAMES'],[ws('end','two')-.1,ws('end','what')-.2,'~2,100',' YEARS OLD']],t);
 tag('THE WRECK',[1000,BED+3,0],fade(t,L.dive.start+.2,ws('dive','forty')-.2),200,560);tag('BRONZE LUMP',[1003.8,LY+.6,0],fade(t,ws('lump','lump')-.2,L.lump.start+5),220,560);tag('GEAR',[2000,1.5,0],fade(t,ws('lump','gear')-.1,L.lump.end+.2),130,560);tag('SUN',[4000-Math.sin(pSun.rotation.z)*.38,2.0+Math.cos(pSun.rotation.z)*.38,.25],fade(t,ws('what','sun')-.1,ws('what','moon')),120,560);tag('MOON',[4000-Math.sin(pMoon.rotation.z)*.3,2.0+Math.cos(pMoon.rotation.z)*.3,.26],fade(t,ws('what','moon')-.1,ws('what','planets')),130,560);tag('HANDLE',[4000.62,2.1,0],fade(t,ws('what','turn')-.1,ws('what','where')-.15),150,560)}
window.thumb=null;
