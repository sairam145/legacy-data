// ---------- layout: the lighthouse stands at the origin on the island of Pharos (ground y=3). Open sea toward +z (where the camera starts),
// the city of Alexandria on the mainland about 1.2 km away toward -z, joined by the causeway. A stone pier runs out from the island toward +z.
const G=3,w=(id,x,n=0)=>at(id,x,n);
const SH=x=>-1150+40*Math.sin(x*.004)+18*Math.sin(x*.013);
function terr(x,z){const r=Math.hypot(x,z*1.12);let h=mix(-14,G+.5*n2(x*.05,z*.05)-.4,ss(150,98,r));
 h=Math.max(h,mix(-14,2.4+1.6*n2(x*.01,z*.01),ss(SH(x)+40,SH(x)-30,z)));if(Math.abs(x+60)<7&&z<-80&&z>SH(-60))h=Math.max(h,mix(2.4,-14,ss(6,7,Math.abs(x+60))));return h}
S.fog.color.set('#e6d3b4');S.fog.density=.00034;R.toneMappingExposure=1.0;sun.intensity=4.0;sun.color.set('#ffd9a0');
ground('sand',0,0,4000,460);sea(0,0,0,9000,9000);
// ---------- the lighthouse ----------
const PH=pharos(0,0,G),{sq,oct,top,fire,mirror,hw}=PH;
// the stone pier where the traveler stands, with bollards
{const P=[[new T.BoxGeometry(7,6,34).translate(0,1.5,101),'#fff']];for(let z=88;z<118;z+=6)for(const s of[-1,1])P.push([cyl(.25,.3,.8,s*3.1,4.9,z,8),'#fff']);mesh(merge(P),trav)}
// the causeway (Heptastadion) and the city of Alexandria on the shore
{const g=new T.BoxGeometry(12,4,1);mesh(g,trav,-60,.6,(-90+SH(-60))/2).scale.z=Math.abs(SH(-60)+90)}
{const h=[];for(let i=0;i<190;i++){const x=-900+hash(i,1)*1800,z=SH(x)-40-hash(i,2)*260;if(Math.abs(x+60)<20)continue;h.push([x,z,8+hash(i,3)*10,6+hash(i,4)*7,9+hash(i,5)*8,(hash(i,6)-.5)*.3])}houses(h)}
temple(180,terr(180,SH(180)-60),SH(180)-60);temple(-320,terr(-320,SH(-320)-110),SH(-320)-110);
palms(Array.from({length:40},(_,i)=>{const x=-700+i*36+hash(i,7)*20;return[x,SH(x)-26-hash(i,8)*10,1+hash(i,9)*.3]}));
// rocks along the island shore
{const L2=[];for(let i=0;i<120;i++){const a=hash(i,21)*6.283,r=104+hash(i,22)*12,x=Math.sin(a)*r,z=Math.cos(a)*r/1.12;if(Math.abs(x)<6&&z>0)continue;const k=.8+hash(i,23)*2;L2.push([x,terr(x,z)+k*.2,z,k,k*.6,k,hash(i,24)*6])}inst(new T.DodecahedronGeometry(1,0),grey,L2)}
// people: workers in the courtyard and on the island
{const pts=[];for(let i=0;i<70;i++){let x=-20+hash(i,31)*40,z=-20+hash(i,32)*40;if(Math.max(Math.abs(x),Math.abs(z))<16.5)continue;if(Math.abs(x)<3.4&&z>14)continue;pts.push([x,G+4,z,hash(i,33)*6.28,hash(i,34)>.5?1.1:0])}
 for(let i=0;i<60;i++){const a=hash(i,35)*6.283,r=30+hash(i,36)*55,x=Math.sin(a)*r,z=Math.cos(a)*r/1.12;if(Math.abs(x)<4&&z>14)continue;if(Math.max(Math.abs(x),Math.abs(z))<24)continue;pts.push([x,terr(x,z),z,hash(i,37)*6.28,hash(i,38)>.4?1.1:0])}
 for(let i=0;i<10;i++)pts.push([-2.2+hash(i,39)*4.4,4.5,88+hash(i,40)*22,hash(i,41)*6.28,0]);crowd(person('#fff',false),pts,['#efe6d2','#c8553d','#e2c48d','#5f7f8c','#d9d0bc'])}
// pack donkeys carrying fuel up the arched ramp into the tower, with drivers
const DN=14,donk=(()=>{const g=donkeyG.clone(),ph=new Float32Array(DN*2);for(let i=0;i<DN;i++){ph[i*2]=hash(i,5)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,DN);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<DN;i++)m.setColorAt(i,CO.set('#fff').multiplyScalar(.85+.3*hash(i,9)));S.add(m);return m})();
const DRV=(()=>{const g=person('#fff',false).clone(),n=7,ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,15)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,CO.set(['#efe6d2','#c8553d','#d9b48a'][i%3]));S.add(m);return m})();
const Z0=hw(16)-.2,ZF=Z0+52,rampY=z=>G+16*(1-(z-Z0)/52)+.02;
// path of the pack train: along the island from the pier, up the ramp, through the door (s in metres from the door)
const trainAt=s=>{if(s<52)return[-1.2,rampY(Z0+s),Z0+s];return[-1.2,G,ZF+(s-52)]};
// ---------- ships ----------
const s1=ship('#e9dcc0',true),s2=ship('#c9b48f'),s3=ship('#a8382c',true),s4=ship('#efe4cc'),s5=ship('#d8c6a2');const s3sail=s3.children[3].material;
// the Sostratus plaque on the sea face of the square tier: carved name, then plaster, then the king's name painted on top
const PQY=58,PQZ=hw(PQY)+.16;
const txt=(s,col,bg,stroke)=>{const c=document.createElement('canvas');c.width=1024;c.height=290;const x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,1024,290)}x.font='bold 150px serif';x.textAlign='center';x.textBaseline='middle';if(stroke){x.lineWidth=10;x.strokeStyle=stroke;x.strokeText(s,512,152)}x.fillStyle=col;x.fillText(s,512,152);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const PQ=new T.Group();PQ.position.set(0,PQY,PQZ);PQ.rotation.x=-Math.atan(2/66);sq.add(PQ);
mesh(new T.BoxGeometry(10.4,3.4,.3),LM('#cdbf9f'),0,0,-.12,PQ);
const carveM=mat({map:txt('ΣΩΣΤΡΑΤΟΣ','#3b2c1c','#d9cdb0','#8a7a5e'),transparent:true},'if(lp.x>rvC)discard;','uniform float rvC;');carveM.userData.u={rvC:{value:-9}};
mesh(new T.PlaneGeometry(9.4,2.66),LM('#d9cdb0'),0,0,.04,PQ);mesh(new T.PlaneGeometry(9.4,2.66),carveM,0,0,.06,PQ);
const plU={dP:{value:1}},plM=mat({color:'#f2ece0'},'if(fb(lp.xy*1.7+3.)*.8+h21(floor(lp.xy*7.))*.2<dP)discard;diffuseColor.rgb*=.92+.1*fb(lp.xy*6.);','uniform float dP;');plM.userData.u=plU;
const kgU={dK:{value:1},rvK:{value:-9}},kgM=mat({map:txt('ΠΤΟΛΕΜΑΙΟΣ','#a3261c',null,null),transparent:true},'if(lp.x>rvK||fb(lp.xy*1.7+3.)*.8+h21(floor(lp.xy*7.))*.2<dK)discard;','uniform float dK,rvK;');kgM.userData.u=kgU;
mesh(new T.PlaneGeometry(9.8,2.9),plM,0,0,.1,PQ);mesh(new T.PlaneGeometry(9.4,2.66),kgM,0,0,.13,PQ);
const FLK=[];for(let i=0;i<46;i++){const m=mesh(new T.BoxGeometry(.25+hash(i,51)*.4,.2+hash(i,52)*.3,.05),LM('#efe8da'),0,0,0,PQ);m.visible=false;FLK.push(m)}
// light beam from the mirror toward the ship (the legend)
const beam=new T.Mesh(new T.CylinderGeometry(.9,9,1,20,1,true).translate(0,.5,0),new T.MeshBasicMaterial({color:'#ffd27a',transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));beam.frustumCulled=false;S.add(beam);
const SF=[];for(let i=0;i<8;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:i%2?'#ff7a20':'#ffb040',blending:T.AdditiveBlending,depthWrite:false,opacity:0}));S.add(s);SF.push(s)}
// dust of the collapse
const DU=[];for(let i=0;i<40;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#d9c7a6',transparent:true,opacity:0,depthWrite:false}));S.add(s);DU.push(s)}
// the fort that replaced it
const FORT=qaitbay(0,0,G);FORT.visible=false;
// ---------- timing ----------
const tEq=w('fall','earthquakes'),tFort=w('end','fort'),tGh=w('end','faro')-.3;
// ---------- camera ----------
const CK=[[0,[3.2,4.6,125],[0,46,0]],[3.6,[4.5,5.6,119],[0,50,0]],[w('base','egypt'),[40,14,140],[-10,40,-60]],[w('base','years'),[120,48,150],[-40,26,-400]],[w('base','pharos')+.2,[110,66,150],[-10,30,-60]],
 [w('square','tower')+.2,[52,22,104],[0,14,40]],[w('square','ramp'),[26,15,82],[-1,12,48]],[w('square','animals'),[15,19,58],[-1,17,30]],[w('square','70')+.1,[24,73,40],[0,68,0]],
 [w('upper','eight'),[22,80,36],[0,82,0]],[w('upper','round')+.1,[17,93,28],[0,96,0]],[w('upper','fire'),[13,99.5,20],[0,102,0]],[w('top','100'),[9,103,15],[0,103,0]],
 [w('top','sailors'),[2,106,-12],[10,92,80]],[w('top','kilometres'),[-3,107,-13],[40,70,300]],[w('mirror','mirror'),[-11,105,-5],[0,103.5,0]],[w('mirror','enemy'),[-12,130,-36],[40,45,170]],
 [w('mirror','fire')+.4,[-14,135,-40],[38,48,160]],[w('mirror','legend'),[-13,134,-38],[38,50,160]],[w('mirror','legend')+.45,[-36,108,12],[0,92,0]],[w('name','one'),[12,88,42],[0,76,8]],[w('name','says'),[5,76,36],[0,70,10]],[w('name','carved'),[25,57.5,29],[-1,61,11]],[w('name','stayed'),[23,58.5,30],[-1.5,61,11]],
 [w('fall','more'),[30,58,90],[0,55,0]],[w('fall','years')+.3,[90,46,215],[0,48,0]],[w('fall','down'),[120,36,265],[0,40,0]],[w('end','stones'),[70,18,215],[0,26,0]],[w('end','faro'),[24,7,160],[0,40,0]],[DUR+.5,[3.6,4.8,126],[0,47,0]]];
const shakeK=t=>ss(tEq-.4,tEq,t)*(1-ss(tEq+1.6,tEq+2.4,t));
// ---------- per frame ----------
function update(t){moveCamera(CK,t);const sk=shakeK(t);if(sk>0){C.position.x+=Math.sin(t*61)*.35*sk;C.position.y+=Math.sin(t*47+1)*.25*sk;C.lookAt(...cr(CK,2,t));}
 updateCrowds(t);updateBirds(t,30,120,20);
 // ships
 s1.position.set(-150+5.2*Math.min(t,22),0,108);s1.rotation.y=Math.PI/2;rowShip(s1,t);s2.position.set(48,Math.sin(t*1.3)*.08,100);s2.rotation.y=-1.75+.02*Math.sin(t*.7);
 s3.position.set(120-1.5*t,0,260+1.2*t);s3.rotation.y=-.9;rowShip(s3,t);s4.position.set(-260+2*t,0,640);s4.rotation.y=1.5;s5.position.set(330,0,980-2*t);s5.rotation.y=3.1;
 // the pack train walks up the ramp and into the door
 for(let i=0;i<DN;i++){const s=(i*4.2+90-1.0*t)%(DN*4.2+10)-2;const[x,y,z]=trainAt(s);put(donk,i,x+(i%2?.15:-.15),s<0?-500:y,z,1,1,1,Math.PI,s<52&&s>0?-Math.atan(16/52):0)}donk.instanceMatrix.needsUpdate=true;
 for(let i=0;i<7;i++){const s=(i*8.4+92-1.0*t)%(DN*4.2+10)-2;const[x,y,z]=trainAt(s);put(DRV,i,1.2,s<0?-500:y,z,1,1,1,Math.PI)}DRV.instanceMatrix.needsUpdate=true;
 // the fire flickers; the mirror turns
 const lit=t<tEq+.6||t>tGh;fire.visible=lit;fire.userData.fl.forEach((m,i)=>{const fl=.8+.3*Math.sin(t*(11+i*2.3)+i)*Math.sin(t*7.1+i*3.7);m.scale.set(1,fl,1);m.position.y=.9*fl});fire.userData.gw.material.opacity=.85+.1*Math.sin(t*9);fire.userData.pl.intensity=30+8*Math.sin(t*13);
 const mA=w('mirror','mirror')-.5,mB=w('mirror','legend')+.6;mirror.rotation.y=t<mA?t*.2:mix(mA*.2,Math.atan2(s3.position.x,s3.position.z),ss(mA,w('mirror','set'),t));
 const flash=ss(w('mirror','mirror'),w('mirror','set'),t)*(1-ss(w('mirror','almost'),mB,t));PH.mats[3].emissive.setRGB(.42+.6*flash,.29+.45*flash,.08+.15*flash);
 // beam and the burning ship (legend), then it fades away
 {const bk=ss(w('mirror','set')-.2,w('mirror','ships'),t)*(1-ss(w('mirror','almost'),w('mirror','legend')+.3,t));beam.visible=bk>0;if(bk>0){const a=new T.Vector3(0,G+100,0),b=s3.position.clone().add(new T.Vector3(0,8,0)),d=b.clone().sub(a);beam.position.copy(a);beam.scale.set(1,d.length(),1);beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());beam.material.opacity=.5*bk}
  const fk=ss(w('mirror','on'),w('mirror','fire')+.3,t)*(1-ss(w('mirror','almost'),w('mirror','legend')+.4,t));s3sail.emissive.setRGB(.33+.6*fk,.12+.2*fk,.09);SF.forEach((s,i)=>{s.visible=fk>0;s.position.copy(s3.position).add(new T.Vector3((hash(i,61)-.5)*6,5+hash(i,62)*7+Math.sin(t*5+i),(hash(i,63)-.5)*14));s.scale.setScalar((12+8*hash(i,64))*fk*(.8+.2*Math.sin(t*9+i)));s.material.opacity=.9*fk})}
 // the plaque: name carved, plaster, king's name, plaster falls
 carveM.userData.u.rvC.value=mix(-4.8,4.8,ss(w('name','carved'),w('name','stone')+.2,t));plU.dP.value=mix(1,0,ss(w('name','hid')-.1,w('name','plaster')+.3,t));
 kgU.rvK.value=mix(-4.8,4.8,ss(w('name','wrote'),w('name','top')+.2,t));const fk=ss(w('name','fell')-.15,w('name','away')+.5,t);plU.dP.value=Math.max(plU.dP.value*(t<w('name','wrote')?1:0),fk*1.05);kgU.dK.value=fk*1.05;
 FLK.forEach((m,i)=>{const t0=w('name','fell')-.1+hash(i,53)*.6,k=t-t0;m.visible=k>0&&k<3;if(!m.visible)return;m.position.set(-4.5+hash(i,54)*9+k*.4*(hash(i,55)-.5),-1.2+hash(i,56)*2.4-4.9*k*k,.3+k*1.2);m.rotation.set(k*5*hash(i,57),k*4,k*3)});
 // earthquakes bring it down; the fort rises; the ghost of the tower returns
 const ghost=t>tGh;const jit=sk*.25;
 {const k1=clamp((t-tEq-.2)/1.4),k2=clamp((t-tEq-.6)/1.5),k3=clamp((t-tEq-1.0)/1.7);
  if(ghost){sq.position.set(0,0,0);oct.position.set(0,71.2,0);oct.rotation.set(0,0,0);top.position.set(0,18.6,0);top.rotation.set(0,0,0);sq.visible=true}
  else{top.rotation.set(-k1*1.2,0,k1*1.5);top.position.set(k1*k1*14,18.6-k1*k1*48,-k1*6);top.visible=k1<.97;
   oct.rotation.set(0,0,-k2*1.1);oct.position.set(Math.sin(t*53)*jit-k2*k2*10,71.2-k2*k2*55,Math.sin(t*41)*jit);oct.visible=k2<.97;
   sq.position.set(Math.sin(t*37)*jit,-k3*k3*76,0);sq.visible=k3<.99}
  const gk=ss(tGh,tGh+1.4,t);PH.mats.forEach(m=>{m.transparent=true;m.opacity=ghost?.06+.2*gk:1;m.depthWrite=!ghost});
  DU.forEach((s,i)=>{const t0=tEq+.3+hash(i,71)*1.6,k=t-t0;s.visible=k>0&&k<6;if(!s.visible)return;const a=hash(i,72)*6.283,r=10+hash(i,73)*24+k*5;s.position.set(Math.sin(a)*r,G+3+k*4+hash(i,74)*20,Math.cos(a)*r);s.scale.setScalar(14+k*7);s.material.opacity=.75*Math.min(1,k*2)*(1-ss(2,6,k))});
  const fr=ss(tFort-.2,tFort+1.6,t);FORT.visible=fr>0;FORT.scale.set(1,Math.max(.001,fr),1)}
 // the traveler
 if(t<w('square','first'))moveTraveler(t,.9,4.5,111.5,Math.PI+.05,0);
 else if(t<L.upper.start+.3){const z=46-1.0*(t-w('square','first'));moveTraveler(t,1.25,rampY(z),z,Math.PI,1)}
 else if(t<L.top.start)moveTraveler(t,6,G+71.2,13.6,.3,0);
 else if(t<L.name.start)moveTraveler(t,0,G+99.1,3.4,Math.PI*.95+.3*ss(w('mirror','mirror'),w('mirror','enemy'),t),0);
 else if(t<L.fall.start)moveTraveler(t,2.5,G+71.2,13.7,0,0);
 else moveTraveler(t,.9,4.5,111.5,Math.PI+.05,0);
 const cx=C.position.x*.3,cz=C.position.z*.4;aimShadows(cx,G+20,cz,t<L.square.start?90:t<L.name.start?60:110)}
// ---------- overlay ----------
function graphics(t){
 const cL=L.square.start,h=t<cL?null:t<L.name.start?Math.round(kf([[cL,0],[w('square','animals'),16],[w('square','70'),70],[w('upper','fire'),96],[w('top','100'),100]],t)):Math.round(kf([[L.name.start,100],[w('name','carved'),61]],t));
 if(t<L.fall.start){if(h!==null)counter('HEIGHT',h+' M');else counter('BUILT','~280 BC')}
 else if(t<L.end.start+.4)counter('YEARS STANDING',Math.round(kf([[L.fall.start,0],[w('fall','1500'),1500]],t)).toLocaleString('en-US')+(t>w('fall','1500')+.2?'+':''));
 else counter('FORT BUILT','AD 1477');
 callouts([[.15,L.base.start-.1,'PHAROS',' OF ALEXANDRIA'],[w('base','about')-.2,L.base.end+.2,'~2,300',' YEARS AGO'],[w('square','ramp')-.1,w('square','it')-.1,'RAMP',' INSIDE'],[w('square','it'),L.square.end+.2,'LEVEL 1',' SQUARE'],
  [w('upper','eight')-.1,w('upper','round')-.1,'LEVEL 2',' 8-SIDED'],[w('upper','round')-.1,w('upper','and'),'LEVEL 3',' ROUND'],[w('top','sailors')-.1,L.top.end+.2,'~50 KM',' OUT AT SEA'],
  [w('mirror','mirror')-.1,w('mirror','almost')-.1,'BURNING',' MIRROR?'],[w('mirror','almost')-.1,L.mirror.end+.2,'MOST LIKELY',' A LEGEND'],[w('name','writer')-.1,w('name','carved')-.1,'LUCIAN,',' 2ND CENTURY AD'],
  [w('name','hid')-.1,w('name','fell')-.1,'HIDDEN',' NAME'],[w('name','fell'),L.name.end+.2,'THE ARCHITECT?',' STILL DEBATED'],[w('fall','until')-.1,L.fall.end+.2,'EARTHQUAKES',' 956-1323'],[w('end','fort')-.1,w('end','but')-.1,'QAITBAY',' CITADEL'],[w('end','faro')-.2,DUR+2,'FARO · PHARE',' · PHAROS']],t);
 tag('PHAROS',[0,G+113,0],fade(t,w('hook','famous'),L.base.start-.1),190,560);
 tag('ALEXANDRIA',[-100,6,SH(-100)-120],fade(t,w('base','alexandria'),w('base','island')),170,560);
 tag('TRAVELER',[.9,6.6,111.5],fade(t,w('base','on')-.3,L.base.end),180,700);
 tag('PACK ANIMALS',[-1.2,rampY(36)+1.6,36],fade(t,w('square','two')-.4,w('square','it')),200,560);
 tag('DOOR TO THE RAMP',[0,G+21,hw(21)],fade(t,w('square','ramp'),w('square','wide')),200,560);
 tag('TRITON',[14.2,G+75.5,14.2],fade(t,w('square','70')-.1,w('upper','eight')-.1),160,560);
 tag('8-SIDED',[-7,G+82,5],fade(t,w('upper','sided'),w('upper','round')-.1),170,700);
 tag('FIRE',[0,G+101,0],fade(t,w('upper','fire'),w('top','sailors')-.2),220,560);
 tag('ZEUS?',[0,G+112,0],fade(t,w('top','100')-.1,w('top','sailors')-.3),150,560);
 tag('BRONZE MIRROR',mirror.localToWorld(new T.Vector3(0,2.4,-2.6)).toArray(),fade(t,w('mirror','mirror')+.1,w('mirror','set')),170,560);
 tag('SHIP',[s3.position.x,10,s3.position.z],fade(t,w('mirror','ships')-.1,w('mirror','almost')),170,700);
 tag('SOSTRATUS',[-2,PQY+G+1.6,PQZ],fade(t,w('name','carved')+.3,w('name','hid')),200,600);tag("KING'S NAME",[-2,PQY+G+1.6,PQZ],fade(t,w('name','king')+.1,w('name','fell')),200,600);
 tag('THE FORT',[0,G+32,0],fade(t,w('end','fort')+.6,w('end','but')),180,600)}
