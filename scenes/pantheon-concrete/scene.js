// ---------- layout: rotunda centred at 0,0 (inner radius 21.65 m, height 43.3 m) · portico toward +z · piazza in front · two magnified concrete samples on the floor ----------
function terr(x,z){return 0}
ground('paved');
const hemi=new T.HemisphereLight('#ffe9cc','#8a7458',.7);S.add(hemi);
const PAN=pantheon(0,0);const PR=PAN.R,PH=PAN.H;
{const h=[];for(let i=0;i<14;i++){const x=-62+i*9.5;if(Math.abs(x)>44)h.push([x,72+hash(i,1)*4,8.5,8+4*hash(i,2),9]);h.push([x,118+hash(i,3)*4,8.5,8+4*hash(i,4),9])}for(let i=0;i<6;i++){h.push([-48,-20+i*14,9,10+3*hash(i,5),12]);h.push([48,-20+i*14,9,10+3*hash(i,6),12])}houses(h)}
crowd(person('#fff',true),walkers(40,-40,40,60,100,7),['#f3ecdc','#c8553d','#e2c48d','#5f7f8c','#7a5a3a']);
const IN=walkers(14,-14,14,-12,14,9);crowd(person('#fff',true),IN,['#f3ecdc','#c8553d','#e2c48d','#5f7f8c']);
const lamp=new T.PointLight('#fff0d8',0,70,1.2);lamp.position.set(0,14,4);S.add(lamp);
// ---------- magnified concrete samples (shown at about 100x) ----------
function block(x,z,col){const g=new T.Group();g.position.set(x,0,z);S.add(g);sc(mesh(box,LM('#6e6a62'),0,.35,0,g),2.8,.7,2.8);const b=mesh(new T.BoxGeometry(2.4,2.4,2.4),LM(col),0,1.9,0,g);b.castShadow=true;g.userData.b=b;return g}
const MOD=block(-4.2,1,'#9a9a96'),ROM=block(4.2,1,'#b8a88a');
// aggregate on the Roman block faces: tuff and brick chunks, plus white lime lumps
const AGG=[],CLAST=[];
for(let i=0;i<70;i++){const f=i%3,u=hash(i,1)*2-1,v=hash(i,2)*2-1;let p=f==0?[u*1.05,1.9+v*1.05,1.22]:f==1?[1.22,1.9+v*1.05,u*1.05]:[u*1.05,3.12,v*1.05];AGG.push([4.2+p[0],p[1],1+p[2],.08+hash(i,3)*.16,.06+hash(i,4)*.12,.08+hash(i,5)*.14,hash(i,6)*6])}
inst(new T.DodecahedronGeometry(1,0),LM('#7a5a44'),AGG,i=>new T.Color(['#7a5a44','#8a6a50','#a0522d','#5f554c'][i%4]));
for(let i=0;i<22;i++){const f=i%3,u=hash(i,11)*2-1,v=hash(i,12)*2-1;let p=f==0?[u*1.0,1.9+v*1.0,1.215]:f==1?[1.215,1.9+v*1.0,u*1.0]:[u*1.0,3.115,v*1.0];const m=mesh(new T.SphereGeometry(.07+hash(i,13)*.07,10,8),new T.MeshLambertMaterial({color:'#fbf8f0',emissive:'#ff7a20',emissiveIntensity:0}),4.2+p[0],p[1],1+p[2]);m.userData.p=p;CLAST.push(m)}
// the crack through the Roman block: a dark wedge that closes, white mineral that grows
const crackG=new T.Group();crackG.position.set(4.2,1.9,2.23);S.add(crackG);
const crackShape=(()=>{const s=new T.Shape();s.moveTo(-.04,1.2);for(let i=0;i<=12;i++){const y=1.2-i*.2;s.lineTo(-.04+.25*Math.sin(i*1.7)*.5-.02,y)}for(let i=12;i>=0;i--){const y=1.2-i*.2;s.lineTo(.04+.25*Math.sin(i*1.7)*.5+.02,y)}return new T.ShapeGeometry(s)})();
const crack=mesh(crackShape,new T.MeshBasicMaterial({color:'#1a1612'}),0,0,0,crackG);
const fill=mesh(crackShape,LM('#f6f2e6'),0,0,.003,crackG);
const drops=[];for(let i=0;i<16;i++){const m=mesh(new T.SphereGeometry(.045,8,6),new T.MeshBasicMaterial({color:'#4aa8ff',transparent:true,opacity:.9}),0,0,0,crackG);drops.push(m)}
// the modern block: rusting steel bars, cracks that spread, chunks that fall off
const rebar=[];for(let i=0;i<3;i++){const m=mesh(cyl(.05,.05,2.6,0,0,0,8),LM('#8a4a22'),-4.2-.8+i*.8,1.9,1+1.05);m.rotation.z=0;m.visible=false;rebar.push(m)}
const mcr=[];for(let i=0;i<6;i++){const s=new T.Shape();const a=hash(i,1)*6.28;s.moveTo(0,0);for(let k=1;k<6;k++)s.lineTo(Math.cos(a+k*.4*(k%2?1:-1))*.22*k,Math.sin(a+k*.3)*.22*k-.1*k);for(let k=5;k>0;k--)s.lineTo(Math.cos(a+k*.4*(k%2?1:-1))*.22*k+.03,Math.sin(a+k*.3)*.22*k-.1*k+.03);const m=mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:'#2a2826'}),-4.2+(hash(i,2)-.5)*1.6,1.9+(hash(i,3)-.5)*1.4,2.215);m.scale.setScalar(0);mcr.push(m)}
const chunks=[];for(let i=0;i<5;i++){const m=mesh(new T.DodecahedronGeometry(.22,0),LM('#8f8f8a'),0,0,0);m.castShadow=true;chunks.push(m)}
// rain through the oculus, splashes on the floor
const RN=180,rain=new T.InstancedMesh(new T.BoxGeometry(.025,.9,.025),new T.MeshBasicMaterial({color:'#cfe4ff',transparent:true,opacity:.55}),RN);rain.frustumCulled=false;S.add(rain);
const splash=[];for(let i=0;i<24;i++){const m=mesh(new T.RingGeometry(.05,.09,16),new T.MeshBasicMaterial({color:'#e8f2ff',transparent:true,opacity:.7,side:T.DoubleSide}),0,.03,0);m.rotation.x=-Math.PI/2;splash.push(m)}
const wet=mesh(new T.CircleGeometry(4.6,40),new T.MeshBasicMaterial({color:'#3a3530',transparent:true,opacity:0,depthWrite:false}),0,.02,0);wet.rotation.x=-Math.PI/2;
const beam=new T.Mesh(new T.CylinderGeometry(4.5,4.8,PH+PR,24,1,true),new T.MeshBasicMaterial({color:'#fff6e0',transparent:true,opacity:.06,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));beam.position.set(5,(PH+PR)/2,-3);beam.rotation.z=.12;S.add(beam);
// ---------- timing ----------
const w=(id,x)=>at(id,x);
const CK=[[0,[40,9,98],[0,13,30]],[2.6,[16,6,74],[0,12,32]],[w('hook','and'),[0,5.5,50],[0,8,20]],[L.dome.start,[0,5.5,22],[0,16,-10]],[w('dome','concrete'),[0,9,10],[0,30,-14]],[w('dome','forty'),[1,30,6],[0,46,-8]],[w('dome','three')+.3,[2,38,5],[0,48,-6]],
 [w('dome','hole'),[3,34,4],[0,60,0]],[w('dome','sky'),[3,33,4],[1,70,-1]],[L.why.start+.3,[-1,12,14],[-4.2,3,1]],[w('why','crack'),[-2.4,3.6,7.8],[-4.2,2,1]],[w('why','so'),[-1,5,9],[-2,8,-6]],
 [L.lumps.start,[5.4,3.2,6.6],[4.2,2,1]],[w('lumps','for'),[6.6,2.6,5.6],[4.2,2,1.4]],[L.mit.start,[3,3.8,7],[4.2,2.2,1]],[w('mit','quicklime'),[5.8,2.8,5.4],[4.3,2,1.6]],
 [L.heal.start,[4.6,2.3,5.4],[4.2,1.9,2.2]],[w('heal','flows'),[4.4,2.1,4.7],[4.2,1.9,2.2]],[L.test.start,[5.5,2.6,5.6],[4.2,1.9,2]],[w('test','sealed'),[4.9,2.3,4.9],[4.2,1.9,2.2]],
 [L.end.start,[8,7,12],[0,10,0]],[w('end','hole'),[4,9,8],[0,40,-2]],[w('end','rain'),[3,2.6,6],[0,43,0]],[DUR+.5,[2.6,2.4,5.4],[0,43,0]]];
const crackT=t=>{const o1=ss(w('heal','crack')-.1,w('heal','opens')+.3,t),c1=ss(w('heal','hardens'),w('heal','stone')+.3,t),o2=ss(w('test','cracked')-.1,w('test','cracked')+.4,t),c2=ss(w('test','within'),w('test','sealed')+.4,t);return t<w('test','they')?o1*(1-c1):o2*(1-c2)};
function update(t){moveCamera(CK,t);const inside=Math.hypot(C.position.x,C.position.z)<PR-1&&C.position.y<PH+PR;
 lamp.intensity=inside?60:0;hemi.intensity=inside?.55:.8;
 // traveler: on the portico steps, then by the samples, then under the oculus in the rain
 if(t<L.dome.start)moveTraveler(t,mix(-5,-3.4,ss(0,6,t)),.45,mix(52,40,ss(0,6,t)),Math.PI,1);else if(t<L.end.start)moveTraveler(t,2.2,0,4.6,-2.2,0);else moveTraveler(t,mix(2.2,1,ss(L.end.start,w('end','rain'),t)),0,mix(4.6,1.6,ss(L.end.start,w('end','rain'),t)),Math.PI,t<w('end','rain')?1:0);
 updateCrowds(t);updateBirds(t,0,60,40);
 // modern block decays
 const dk=ss(w('why','crack')-.2,w('why','decades')+.3,t);mcr.forEach((m,i)=>m.scale.setScalar(dk*(.6+hash(i,4)*.6)));rebar.forEach(r=>{r.visible=dk>.5});
 chunks.forEach((m,i)=>{const t0=w('why','crumble')+i*.18,k=Math.max(0,t-t0);m.visible=t>t0;m.position.set(-4.2+(hash(i,5)-.5)*1.8,Math.max(.22,1.9+(hash(i,6)-.5)*1.4-4.9*k*k),1+1.25+k*.6);m.rotation.set(k*3,k*2,0)});
 // lime lumps: glow hot, dissolve near the crack, heal
 const hot=ss(w('mit','gets')-.2,w('mit','hot')+.2,t)*(1-ss(w('mit','left'),w('mit','behind')+.4,t));
 CLAST.forEach((m,i)=>{const near=Math.abs(m.userData.p[0])<.45&&m.userData.p[2]>1.2;m.material.emissiveIntensity=hot*1.4;const dis=near?ss(w('heal','dissolves')-.2,w('heal','flows'),t)*(1-ss(w('heal','stone'),w('test','they'),t)):0;m.scale.setScalar(1-.7*dis+.25*ss(w('lumps','white')-.2,w('lumps','lumps')+.2,t)*(1-ss(w('lumps','for'),w('lumps','mixing'),t)))});
 const ck=crackT(t);crack.scale.set(Math.max(.001,ck),1,1);crack.visible=ck>.01;
 const fl=t<w('test','they')?ss(w('heal','flows')-.2,w('heal','stone'),t):ss(w('test','within')-.2,w('test','sealed')+.3,t);fill.scale.set(Math.max(.001,.9*fl*ck+.0),fl,1);fill.visible=ck>.01&&fl>.01;
 const wa=t<w('test','they')?ss(w('heal','water')-.2,w('heal','in'),t)*(1-ss(w('heal','hardens'),w('heal','stone'),t)):ss(w('test','water')-.2,w('test','through'),t)*(1-ss(w('test','sealed')-.4,w('test','sealed')+.3,t));
 drops.forEach((m,i)=>{const ph=(t*.6+i/drops.length)%1;m.visible=wa>.05;m.position.set(.06*Math.sin(ph*12+i),1.2-ph*2.4,.02);m.scale.setScalar(wa)});
 // rain through the oculus
 const rk=ss(w('end','hole')-.2,w('end','rain'),t);const M4=new T.Matrix4();for(let i=0;i<RN;i++){const a=hash(i,21)*6.28,r=Math.sqrt(hash(i,22))*4.3,ph=(t*1.1+hash(i,23))%1;const y=rk>0?(PH+PR)*(1-ph):-50;M4.makeTranslation(Math.cos(a)*r,y,Math.sin(a)*r);rain.setMatrixAt(i,M4)}rain.instanceMatrix.needsUpdate=true;rain.visible=rk>0;
 splash.forEach((m,i)=>{const ph=(t*1.6+hash(i,31))%1,a=hash(i,32)*6.28,r=Math.sqrt(hash(i,33))*4.2;m.visible=rk>.2;m.position.set(Math.cos(a)*r,.03,Math.sin(a)*r);m.scale.setScalar(.5+3*ph);m.material.opacity=.7*(1-ph)});wet.material.opacity=.45*rk;
 sunD.set(.35,1,-.25).normalize();beam.visible=inside&&t<L.end.start;aimShadows(inside?0:C.position.x*.4,0,inside?0:C.position.z*.4,inside?34:90)}
function graphics(t){
 if(t<L.lumps.start)counter('HEIGHT',Math.round(43*ss(L.dome.start,w('dome','three')+.25,t))+' M');else if(t<L.test.start)counter('DOME AGE','~1,900 YRS');else if(t<L.end.start)counter('DAYS',String(Math.round(14*ss(w('test','within')-.3,w('test','weeks')+.1,t))));else counter('DOME AGE','~1,900 YRS');
 callouts([[.2,L.dome.start-.2,'NO STEEL',' INSIDE'],[w('dome','forty')-.1,w('dome','nine')-.2,'43 M',' ACROSS'],[w('dome','nine')-.1,L.dome.end+.2,'9 M',' OCULUS'],[w('why','modern')-.1,L.why.end+.2,'MODERN',' CONCRETE'],[w('mit','2023')-.1,w('mit','romans')-.2,'MIT',' 2023'],[w('mit','quicklime')-.1,L.mit.end+.2,'HOT',' MIXING'],[w('heal','when')-.1,L.heal.end+.2,'SELF',' HEALING'],[w('test','within')-.1,L.test.end+.2,'SEALED IN',' 2 WEEKS'],[w('end','rain')-.1,DUR+2,'STILL',' OPEN']],t);
 tag('PANTHEON, ROME',[0,PH+PR*.6,0],fade(t,.3,L.dome.start-.3),200,560);tag('OCULUS',[0,PH+PR-.5,0],fade(t,w('dome','hole')-.3,L.dome.end),170,560);tag('LIME LUMP',[4.2+CLAST[0].userData.p[0],CLAST[0].userData.p[1],1+CLAST[0].userData.p[2]],fade(t,w('lumps','white')-.2,L.lumps.end),180,560);tag('CRACK',[4.2,2.6,2.25],fade(t,w('heal','crack'),w('heal','water')),150,560);tag('WATER',[4.2,1.6,2.25],fade(t,w('heal','water'),w('heal','lime')),150,560);tag('RUSTING STEEL',[-4.2,2.6,2.2],fade(t,w('why','crumble'),w('why','so')),200,560);tag('SAMPLE, MAGNIFIED',[4.2,3.6,1],fade(t,L.lumps.start,w('lumps','for')),220,560)}
