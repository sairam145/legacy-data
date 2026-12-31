// ---------- layout: x = east, z = south (north is -z), sea level y = 0, island ground y = G.
// Liberty stands at the origin on her real 47 m pedestal and faces south-east (+x,+z), as she does.
// The imagined Colossus island lies 120 m to the south-west (on Liberty's right), with a 47 m marble drum,
// so the two statues stand at the same base height. Manhattan is 2.6 km to the north-east, Jersey City to the north-west.
const G=3,PT=50,ROT=Math.PI/4,FW=[.7071,.7071],SWd=[-.7071,.7071];
const LIB=[0,0],COL=[-85,85];
const P2=(b,f=0,s=0)=>[b[0]+FW[0]*f+SWd[0]*s,b[1]+FW[1]*f+SWd[1]*s]; // f metres forward (south-east), s metres to the statues' right (south-west)
const W3=(b,f,s,y)=>{const p=P2(b,f,s);return[p[0],y,p[1]]};
const w=(id,x,n=0)=>at(id,x,n),st=id=>L[id].start,en=id=>L[id].end;
const QC=P2(COL,14,0);  // centre of the square quay around the Colossus
const capD=(x,z)=>{const u=clamp(-(x+z)*.7071,0,250);return Math.hypot(x+.7071*u,z+.7071*u)};
const MT=[1480,-2050],MA=[.33,-.944];  // Manhattan's southern tip and its long axis (north-north-east)
function terr(x,z){let h=mix(G,-7,ss(52,70,capD(x,z)));
 {const dx=x-QC[0],dz=z-QC[1],u=Math.abs(dx*FW[0]+dz*FW[1]),v=Math.abs(dx*SWd[0]+dz*SWd[1]);h=Math.max(h,mix(G,-7,ss(33,36,Math.max(u,v))))}
 {const e=Math.hypot(x+420,z+880);h=Math.max(h,mix(2,-7,ss(110,140,e)))}                       // Ellis Island
 {const nj=-720-.35*Math.max(0,z);h=Math.max(h,mix(-7,2,ss(nj+40,nj-40,x)))}                   // New Jersey shore
 {const dx=x-MT[0],dz=z-MT[1],a=dx*MA[0]+dz*MA[1],b=Math.abs(dx*-MA[1]+dz*MA[0]),hw=Math.min(1300,120+.45*Math.max(0,a));if(a>-60)h=Math.max(h,mix(2,-7,ss(hw-20,hw+40,b)+ss(-10,-60,a)))}  // Manhattan
 {const e=Math.hypot(x-2050,z+950);h=Math.max(h,mix(2,-7,ss(330,380,e)))}                       // Governors Island
 {const bk=2700+.15*z;h=Math.max(h,mix(-7,2,ss(bk-40,bk+40,x)))}                                 // Brooklyn
 return h}
// ---------- light: late golden afternoon, sun low in the west-south-west ----------
sunD.set(-.72,.33,.61).normalize();sun.color.set('#ffcf94');sun.intensity=3.7;
const hemi=S.children.find(o=>o.isHemisphereLight);hemi.color.set('#a9c6ee');hemi.groundColor.set('#8a7058');hemi.intensity=.9;
S.fog.color.set('#e9cfaa');S.fog.density=.00021;
ground('grass',0,0,5200,420);sea(0,0,0,14000,14000);
// ---------- materials ----------
const pavM=mat({color:'#fff'},`vec2 q=wp.xz*vec2(.45,.9);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y));float D=length(wp-cameraPosition);
 diffuseColor.rgb*=vec3(.80,.74,.64)*(.86+.2*h21(floor(q)))*mix(1.,mix(.62,1.,smoothstep(.0,.12,e)),1.-smoothstep(30.,160.,D))*(.85+.25*fb(wp.xz*.08));`);
const granite=wallM('.60,.55,.52','.74,.69,.64',['.35','.8']),graniteD=wallM('.50,.47,.45','.62,.59,.56',['.35','.8']);
const marbleC=mat({color:'#fff'},`float a=atan(wp.z-${COL[1]}.,wp.x-(${COL[0]}.));float fl=.5+.5*cos(a*36.);float D=length(wp-cameraPosition);diffuseColor.rgb*=vec3(.93,.90,.84)*(.9+.1*fb(wp.xz*.3+wp.y*.2))*mix(1.,.86+.14*fl,(1.-smoothstep(60.,260.,D))*step(.5,1.-abs(normalize(cross(dFdx(wp),dFdy(wp))).y)));`);
const bronze=mat({color:'#fff',vertexColors:true,specular:'#d29a52',shininess:38},`float n=fb(wp.xz*.7+wp.y*.6),s=fb(vec2(wp.x+wp.z,wp.y)*.25);diffuseColor.rgb*=vec3(.60,.39,.19)*(.78+.4*n)*(1.-.16*smoothstep(.55,.8,s));`,'',T.MeshPhongMaterial);
const copper=mat({color:'#fff',vertexColors:true},`float n=fb(wp.xz*.5+wp.y*.8),s=fb(vec2(wp.x-wp.z,wp.y*2.5)*.45);diffuseColor.rgb*=mix(vec3(.40,.64,.56),vec3(.55,.77,.67),n)*(.84+.26*s);`);
const flameM=new T.MeshLambertMaterial({color:'#f2c14a',emissive:'#a8700e'});
const bldM=mat({color:'#fff'},`vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));float side=abs(nn.x)>.6?wp.z:wp.x;float top=step(.8,abs(nn.y));vec2 g=vec2(side/3.3,wp.y/3.8);vec2 f=fract(g);
 float win=step(.16,f.x)*step(f.x,.84)*step(.24,f.y)*step(f.y,.82)*(1.-top);float lit=h21(floor(g)+floor(wp.xz*.01));float D=length(wp-cameraPosition);
 vec3 gl=mix(vec3(.15,.19,.25),vec3(1.,.78,.48),.18+.55*step(.86,lit)+.3*smoothstep(-.2,.9,dot(nn,normalize(vec3(-.72,.2,.61)))));diffuseColor.rgb=mix(diffuseColor.rgb,gl,win*mix(.9,.5,smoothstep(500.,2600.,D)));`);
// ---------- small geometry helpers ----------
// ---------- NEW MODEL: the Colossus (Helios in bronze), 33 m, built from about 80 shapes. In kit/parts.js as colossusGeo ----------
const CG=colossusGeo(0),CGs=colossusGeo(1);
const CS=new T.Group();CS.position.set(COL[0],PT,COL[1]);CS.rotation.y=ROT;S.add(CS);
const lowM=mesh(CG.lo,bronze,0,0,0,CS);const PIV=new T.Group();PIV.position.set(...CG.piv);CS.add(PIV);
const upM=mesh(CG.up,bronze,0,0,0,PIV),armM=mesh(CG.arm,bronze,0,0,0,PIV);
// the myth: a see-through Colossus with its legs across the water
const ghM=new T.MeshBasicMaterial({color:'#ffa08a',transparent:true,opacity:0,depthWrite:false});const GH=P2(COL,80,46);
const ghost=new T.Mesh(merge([[CGs.lo,'#fff'],[CGs.up.clone().translate(...CGs.piv),'#fff'],[CGs.arm.clone().translate(...CGs.piv),'#fff']]),ghM);ghost.position.set(GH[0],0,GH[1]);ghost.rotation.y=ROT+.5;ghost.visible=false;S.add(ghost);
// the broken forearm and hand, lying on the quay after the fall (detailed: Pliny's thumb)
const ARM=new T.Group();{const p=P2(COL,30,11);ARM.position.set(p[0],G,p[1]);ARM.rotation.y=ROT+2.2;S.add(ARM);mesh(fallenHandG(),bronze,0,0,0,ARM);ARM.visible=false}
// ---------- the Colossus pedestal (imagined: a marble drum as tall as Liberty's pedestal) and its quay ----------
{const q=mesh(new T.BoxGeometry(66,10,66),trav,QC[0],G-5+.04,QC[1]);q.rotation.y=ROT;const tp=mesh(new T.PlaneGeometry(65.6,65.6).rotateX(-Math.PI/2),pavM,QC[0],G+.06,QC[1]);tp.rotation.y=ROT;
 const P=[[cyl(17,17.5,1.5,0,G+.75,0,48),'#fff'],[cyl(15,15,1.5,0,G+2.25,0,48),'#fff'],[cyl(10,10.6,38,0,G+3+19,0,48),'#fff'],[cyl(10.8,10.8,1.2,0,22,0,48),'#fff'],[cyl(10.6,10.6,.8,0,41.4,0,48),'#fff'],[cyl(11.6,10.4,2.8,0,43.2,0,48),'#fff'],[cyl(12,12,1.4,0,45.3,0,48),'#fff'],[cyl(10,10.4,4,0,48,0,48),'#fff']];
 mesh(merge(P),marbleC,COL[0],0,COL[1]);
 // bronze rail and lamps around the quay edge, bollards
 const B=[];for(let i=0;i<40;i++){const a=i/40;for(const[f,s]of[[mix(-19,47,a),33],[mix(-19,47,a),-33],[47,mix(-33,33,a)]]){const p=P2(QC,f-14,s);B.push([cyl(.12,.14,.75,p[0],G+.37,p[1],7),'#5a5550'])}}mesh(merge(B),vcM)}
// ---------- NEW MODEL: the Statue of Liberty, 46 m to the torch, 33.9 m heel to head, on her pedestal and star fort. In kit/parts.js as libertyGeo ----------
const LG=libertyGeo();const LS=new T.Group();LS.position.set(LIB[0],PT,LIB[1]);LS.rotation.y=ROT;S.add(LS);mesh(LG,copper,0,0,0,LS);
const flame=mesh(new T.ConeGeometry(1.25,2.1,12).translate(-4.85,45.0,1.15),flameM,0,0,0,LS);
const flGlow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffd27a',blending:T.AdditiveBlending,depthWrite:false,opacity:.55}));flGlow.scale.setScalar(9);LS.add(flGlow);flGlow.position.set(-4.85,45.2,1.15);
{// star fort (11 points), foundation, granite pedestal with its loggia, cornice and balcony
 const sh=new T.Shape();for(let i=0;i<22;i++){const a=i/22*6.2832+.2,r=i%2?33:45;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
 const fort=new T.ExtrudeGeometry(sh,{depth:8,bevelEnabled:false});fort.rotateX(-Math.PI/2);mesh(fort,granite,0,G-.5,0);
 const sq=(w0,w1,h,y)=>{const g=new T.CylinderGeometry(w1*.7071,w0*.7071,h,4,1);g.rotateY(Math.PI/4);g.translate(0,y+h/2,0);const q=g.toNonIndexed();q.computeVertexNormals();return q};
 const fd=mesh(sq(29,22,12,G+7.5),granite,0,0,0);fd.rotation.y=ROT;
 const pd=new T.Group();pd.rotation.y=ROT;S.add(pd);
 mesh(sq(20,18.6,11,22.5),granite,0,0,0,pd);mesh(sq(19.4,19.4,1,33.5),graniteD,0,0,0,pd);mesh(sq(17.6,17.6,8.6,34.5),granite,0,0,0,pd);mesh(sq(19.8,19.8,1.5,43.1),graniteD,0,0,0,pd);mesh(sq(17,16,3.6,44.6),granite,0,0,0,pd);mesh(sq(17.6,17.6,.9,48.2),graniteD,0,0,0,pd);mesh(sq(15,15,.9,49.1),granite,0,0,0,pd);
 // loggia: three dark arched openings and two columns on each face; small windows below
 const D=[],Cn=[];for(let k=0;k<4;k++){const a=k*Math.PI/2,c=Math.cos(a),s=Math.sin(a);for(const o of[-4.6,0,4.6]){D.push([new T.BoxGeometry(2.6,5.6,.6).translate(o,39,8.62).applyMatrix4(new T.Matrix4().makeRotationY(a)),'#1b1a1c']);D.push([new T.BoxGeometry(1.2,1.8,.6).translate(o,28.5,9.55).applyMatrix4(new T.Matrix4().makeRotationY(a)),'#1b1a1c'])}
  for(const o of[-6.9,-2.3,2.3,6.9])Cn.push([cyl(.55,.6,7.6,o,38.8,9.0,10).applyMatrix4(new T.Matrix4().makeRotationY(a)),'#c9bcae'])}
 mesh(merge(D),vcM,0,0,0,pd);mesh(merge(Cn),vcM,0,0,0,pd);
 // paved promenade around the fort, lamps
 mesh(new T.CylinderGeometry(56,56,.3,64),pavM,0,G+.02,0);}
// ---------- the harbor around: trees on Liberty Island, Ellis Island, skylines ----------
{const l=[];for(let i=0;i<60;i++){const u=70+hash(i,3)*170,v=(hash(i,4)-.5)*90;const x=-.7071*u+.7071*v,z=-.7071*u-.7071*v;if(capD(x,z)>48)continue;const s=.9+.5*hash(i,5);l.push([x,G-.1,z,s,s,s,hash(i,6)*6])}inst(oak,vcM,l)}
{const b=new T.BoxGeometry(1,1,1).translate(0,.5,0);const l=[],c=[];const add=(x,z,w,d,h,r,col)=>{l.push([x,terr(x,z)-.5,z,w,h,d,r]);c.push(col)};
 const pal=['#9aa3ad','#c9bfae','#7d8a99','#b8ad9c','#5f6b78','#d8d2c6','#8f857a','#a7b4bf'];
 for(let i=0;i<520;i++){const a=hash(i,11)*3600,hw=Math.min(1250,120+.45*a)-60,b=(hash(i,12)-.5)*2*hw;const x=MT[0]+MA[0]*a-MA[1]*b,z=MT[1]+MA[1]*a+MA[0]*b;
  let h=a<900?55+Math.pow(hash(i,13),2.2)*260:a>2400?60+Math.pow(hash(i,13),2.5)*260:28+hash(i,13)*70;if(i<4)h=[541,380,330,300][i];const s=22+hash(i,14)*34;add(x,z,s,s*(.8+.5*hash(i,15)),h,.51,pal[i%8])}
 for(let i=0;i<70;i++){const x=-1000+hash(i,21)*260,z=-2900+hash(i,22)*1500;add(x,z,24+hash(i,23)*20,24+hash(i,24)*22,40+Math.pow(hash(i,25),1.6)*190,0,pal[(i+3)%8])}
 for(let i=0;i<160;i++){const x=2780+hash(i,31)*900,z=-2600+hash(i,32)*2600;add(x,z,30+hash(i,33)*30,30,12+hash(i,34)*40,.2,pal[(i+5)%8])}
 for(let i=0;i<60;i++){const x=-1300+hash(i,41)*500,z=-900+hash(i,42)*1600;add(x,z,30,26,10+hash(i,43)*22,0,pal[(i+1)%8])}
 inst(b,bldM,l,i=>CO.set(c[i]),false);
 // Ellis Island: a red-brick hall with four towers
 const E=[[new T.BoxGeometry(90,20,30).translate(0,10,0),'#9b5a43'],[new T.BoxGeometry(92,3,32).translate(0,21,0),'#c9bba5']];for(const x of[-14,14])for(const z of[-11,11])E.push([cyl(3,3,34,x,17,z,10),'#9b5a43'],[new T.SphereGeometry(3.4,10,8,0,6.3,0,1.6).translate(x,34,z),'#5f8a86']);
 const el=mesh(merge(E),vcM,-420,2,-880);el.rotation.y=.3}
// ---------- NEW MODEL: a harbor tour boat, 42 m. In kit/parts.js as tourBoat ----------
const BT=[tourBoat('#f4f2ea','#1d5d9b'),tourBoat('#f08a2c','#3a3a3a',70,16)];
// ---------- people: tourists on both islands, three by the fallen thumb ----------
const okQ=(x,z)=>{const dx=x-QC[0],dz=z-QC[1],u=dx*FW[0]+dz*FW[1],v=dx*SWd[0]+dz*SWd[1];const r=Math.hypot(x-COL[0],z-COL[1]);return Math.abs(v)<31&&u>-31&&u<31&&r>19&&!(Math.abs(v)<10&&u>-6)};
crowd(person('#fff',false),walkers(260,COL[0]-60,COL[0]+80,COL[1]-60,COL[1]+80,5,()=>G).filter(p=>okQ(p[0],p[2])).slice(0,46),['#3b5b8c','#d9d3c7','#c8553d','#2f2f33','#e2c48d','#6a8f5f','#f1efe9']);
crowd(person('#fff',false),walkers(400,-60,60,-60,60,7,()=>G+.3).filter(p=>{const r=Math.hypot(p[0],p[2]);return r>47&&r<55}).slice(0,40),['#3b5b8c','#d9d3c7','#c8553d','#2f2f33','#e2c48d','#f1efe9']);
const TH=[[-1.2,1.2,2.3],[1.4,1.1,-2.6],[2.6,1.4,-.6]];{const l=TH.map(([a,b,h])=>{V.set(a,0,b).applyAxisAngle(Y1_,ARM.rotation.y);return[ARM.position.x+V.x,G,ARM.position.z+V.z,h,0]});crowd(person('#fff',false),l,['#c8553d','#3b5b8c','#e2c48d'])}
const thumbCrowd=crowds[crowds.length-1][0];
// dust from the fall, golden burst for the one change
const DU=[];for(let i=0;i<34;i++){const m=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#cdb592',transparent:true,depthWrite:false,opacity:0}));S.add(m);DU.push(m)}
const BUR=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffd860',blending:T.AdditiveBlending,depthWrite:false,opacity:0}));S.add(BUR);
const RIS=[];for(let i=0;i<40;i++){const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffe08a',blending:T.AdditiveBlending,depthWrite:false,opacity:0}));m.scale.setScalar(1.6);S.add(m);RIS.push(m)}
// ---------- timing ----------
const tSn=w('fall','snapped')-.05,tLand=w('fall','knees')+.45,tR0=w('whatif','imagine')+.25,tR1=w('whatif','beside')+.2,tQ=w('fall','earthquake');
const fallK=t=>t<tR0?Math.pow(clamp((t-tSn)/(tLand-tSn)),1.9):1-ss(tR0,tR1,t);
// ---------- camera: one continuous path ----------
const HP=(()=>{V.set(7.2,0,0).applyAxisAngle(Y1_,ROT+2.2);return[ARM.position.x+V.x,ARM.position.z+V.z]})();
const M_=P2([-42.5,42.5],0,0);
const c=(b,f,s,y)=>W3(b,f,s,y);
const CK=[
 [0,c(COL,220,45,34),c(COL,0,-58,60)],[2.5,c(COL,195,44,28),c(COL,0,-50,55)],
 [4.1,c(COL,56,27,4.4),c(COL,40,20,6)],[5.0,c(COL,57,27,4.6),c(COL,30,14,16)],[6.0,c(COL,60,28,9),c(COL,0,0,56)],[7.8,c(COL,56,25,58),c(COL,0,0,66)],[9.6,c(COL,62,22,74),c(COL,0,0,72)],[11.4,c(COL,110,40,40),c(COL,30,14,44)],
 [13.4,c(COL,178,62,18),c(COL,70,40,26)],[16.2,c(COL,185,44,24),c(COL,60,26,36)],
 [18.4,c(COL,34,112,30),c(COL,18,0,44)],[20.6,c(COL,40,92,22),c(COL,22,6,22)],[21.9,[HP[0]+9,11,HP[1]+9],[HP[0],1,HP[1]]],[22.9,[HP[0]+10,10,HP[1]+7],[HP[0],1,HP[1]]],
 [24.4,c(COL,120,30,34),c(COL,0,-70,56)],[26.4,c(M_,250,0,56),c(M_,0,0,58)],[29.0,c(M_,252,0,58),c(M_,0,0,58)],[32.6,c(M_,240,0,60),c(M_,0,0,60)],
 [35.4,c(LIB,92,-30,30),c(LIB,0,-2,46)],[37.6,c(M_,215,-2,42),c(M_,0,0,58)],[39.8,c(COL,205,44,30),c(COL,0,-54,57)],[DUR+.4,c(COL,220,45,34),c(COL,0,-58,60)]];
// ---------- traveler path: [t, f, s] on the Colossus quay ----------
const TK=[[0,44,22],[6.0,44,22],[9.5,30,18],[16.5,22,16],[19.0,24,20],[21.4,28,16.5],[DUR+1,28,16.5]];
function travAt(t){let i=1;while(i<TK.length-1&&t>TK[i][0])i++;const a=TK[i-1],b=TK[i],k=clamp((t-a[0])/(b[0]-a[0])),u=k*k*(3-2*k);const p0=P2(COL,a[1],a[2]),p1=P2(COL,b[1],b[2]);const d=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);
 return[mix(p0[0],p1[0],u),mix(p0[1],p1[1],u),d>.1&&k>0&&k<1?Math.atan2(p1[0]-p0[0],p1[1]-p0[1]):null,d/(b[0]-a[0])]}
let lastH=0;const PV0=CG.piv;
function update(t){
 // the fall at the knees (real), and the rise (the one change)
 const k=fallK(t);{const a=Math.PI/2*Math.pow(k,1.15);PIV.rotation.x=a;PIV.position.set(0,mix(PV0[1],-44.9,Math.pow(ss(.12,1,k),1.35)),mix(PV0[2],12.5,ss(0,.45,k)))}
 const q=fade(t,tQ-.1,tSn+.25,.15,.1);CS.rotation.set(Math.sin(t*31)*.006*q,ROT,Math.sin(t*27+1)*.008*q);
 const broke=t>tLand-.08&&t<tR0+.12;armM.visible=!broke;ARM.visible=broke;thumbCrowd.visible=t>tLand+.3&&t<tR1;
 DU.forEach((m,i)=>{const e=t-(tLand-.15)-hash(i,3)*.3;if(e<0||e>3){m.visible=false;return}m.visible=true;const p=P2(COL,12+hash(i,1)*26,(hash(i,2)-.5)*16);m.position.set(p[0]+(hash(i,5)-.5)*e*4,G+1+e*3*hash(i,4),p[1]);m.scale.setScalar(5+e*6);m.material.opacity=.7*(1-e/3)});
 RIS.forEach((m,i)=>{const e=(t-tR0)/(tR1-tR0+.8);if(e<0||e>1){m.visible=false;return}m.visible=true;const p=P2(COL,10+hash(i,1)*24,(hash(i,2)-.5)*10);m.position.set(p[0],G+2+e*60*hash(i,3)+i%5,p[1]);m.material.opacity=.9*Math.sin(Math.PI*e)})
 ;{const e=t-(tR0-.3);BUR.material.opacity=e>0&&e<2.4?Math.sin(Math.PI*clamp(e/2.4))*.95:0;const[x,z]=travAt(t);BUR.position.set(x,G+2.1,z);BUR.scale.setScalar(2+e*9)}
 // the myth ghost
 {const a=fade(t,st('myth')-.1,en('myth')+.2,.4,.4);ghost.visible=a>0;ghM.opacity=.78*a}
 // boats
 BT.forEach((b,i)=>{let p,h;if(i==0){p=P2(COL,104,mix(150,-120,t/DUR));h=ROT+Math.PI*.5+Math.PI}else{p=[mix(900,600,t/DUR),mix(-1300,-900,t/DUR)];h=-2.5}b.position.set(p[0],Math.sin(t*1.1+i)*.08,p[1]);b.rotation.set(Math.sin(t*.8+i)*.01,h,Math.sin(t*.7)*.015)});
 flGlow.material.opacity=.45+.1*Math.sin(t*5);
 // traveler
 {const[x,z,h,sp]=travAt(t);if(h!==null)lastH=h;const look=Math.atan2(COL[0]-x,COL[1]-z);moveTraveler(t,x,G,z,h!==null?h:(t>tR1+1.5?look+.9:look),h!==null?Math.min(1.2,sp/1.3):0);
  const r=fade(t,tR0-.5,tR1+.6,.3,.5);staffG.rotation.x=-r*.5;staffG.position.y=r*.5}
 updateCrowds(t,3000);updateBirds(t,COL[0]+30,64,COL[1]-20);
 const sh=fade(t,tQ,tLand+.6,.1,.5)*(.25+.75*ss(tLand-.2,tLand,t)*(1-ss(tLand,tLand+.6,t)));moveCamera(CK,t,0);C.position.x+=Math.sin(t*41)*.35*sh;C.position.y+=Math.sin(t*37+2)*.3*sh;C.updateMatrixWorld();
 const d=C.position.distanceTo(V.set(COL[0],40,COL[1]));aimShadows(mix(COL[0],0,clamp(d/400)),G,mix(COL[1],0,clamp(d/400)),d<90?70:150)}
// ---------- overlay ----------
const HD=[...W3(COL,1.6,0,PT+31.3)],HL=[...W3(LIB,.8,0,PT+32.6)];
function graphics(t){
 // hook: big text, first 2.6 s
 {const a=1-ss(2.45,2.95,t);if(a>0){X.globalAlpha=a;tx('WHAT IF THE',Wd/2,380,'800 120px BC',WH,'center',16);tx('COLOSSUS',Wd/2,560,'800 190px BC',YE,'center',18);tx('STOOD IN NEW YORK?',Wd/2,680,'800 104px BC',WH,'center',15);X.globalAlpha=1}}
 // WHAT IF badge: the whole scene is the imagined harbor
 {const k=ss(2.7,3.1,t);if(k>0){X.globalAlpha=k;const r=Wd-70;X.font='800 58px BC';const w1=X.measureText('WHAT IF').width;X.fillStyle='rgba(190,40,30,.92)';X.fillRect(r-w1-34,232,w1+34,72);tx('WHAT IF',r-17,288,'800 58px BC',WH,'right',0);tx('IT STOOD IN NEW YORK',r,350,'800 42px BC',YE,'right',8);X.globalAlpha=1}}
 // counter: the height climbs 0 > 33 (Colossus) > 34 > 46 (Liberty)
 {const a=ss(st('real')-.2,st('real')+.2,t)*(1-ss(DUR-.8,DUR-.3,t));if(a>0){X.globalAlpha=a;const lib=t>st('compare');const v=lib?kf([[w('compare','heel'),33],[w('compare','34')+.05,34],[w('compare','torch'),34],[w('compare','46')+.05,46]],t):kf([[w('real','raised'),0],[w('real','33')+.05,33]],t);
  counter(lib?(t>w('compare','torch')-.1?'LIBERTY+TORCH':'LIBERTY'):'COLOSSUS',(lib||t>w('real','33')?'':'')+Math.round(v)+' M');X.globalAlpha=1}}
 callouts([[st('real'),w('real','raised')-.05,'~280 BC:',' RHODES, GREECE'],[w('real','raised')-.05,w('real','paid')-.1,'HELIOS:',' 70 CUBITS'],[w('real','paid')-.1,en('real')+.2,'PAID BY',' SIEGE GEAR SALE'],
  [st('myth'),w('myth','ships')-.1,'MYTH:',' LEGS ACROSS'],[w('myth','ships')-.1,en('myth')+.2,'VERDICT:',' NOT TRUE'],
  [st('fall'),w('fall','snapped')-.05,'~226 BC:',' EARTHQUAKE'],[w('fall','snapped')-.05,w('fall','few')-.1,'BROKE AT',' THE KNEES'],[w('fall','few')-.1,en('fall')+.2,'PLINY,',' 1ST CENTURY AD'],
  [w('whatif','here')-.1,en('whatif')+.2,'TODAY:',' NEW YORK HARBOR'],
  [st('compare'),w('compare','torch')-.1,'LIBERTY:',' 34 M TO HEAD'],[w('compare','torch')-.1,w('compare','eye')-.1,'TO THE TORCH:',' 46 M'],[w('compare','eye')-.1,en('compare')+.2,'COLOSSUS:',' ~33 M'],
  [st('poem'),w('poem','compares')-.1,'1883 POEM:',' NEW COLOSSUS'],[w('poem','compares')-.1,en('poem')+.2,'"BRAZEN GIANT"',' = RHODES'],
  [st('end'),w('end','now')-.05,'YOUR PICK?',' COMMENT']],t);
 // measuring lines
 {const a=fade(t,w('real','raised')-.2,en('real'),.2,.4);if(a>0){const v=kf([[w('real','raised'),0],[w('real','33')+.05,33]],t);const b=W3(COL,0,9,PT),u=W3(COL,0,9,PT+v);line3([b,u],a);line3([W3(COL,-3,9,PT),W3(COL,3,9,PT)],a);line3([W3(COL,-3,9,PT+v),W3(COL,3,9,PT+v)],a)}}
 {const a=fade(t,w('compare','heel')-.2,en('compare')+.3,.2,.4);if(a>0){const v=kf([[w('compare','heel'),0],[w('compare','34')+.05,33.9],[w('compare','torch'),33.9],[w('compare','46')+.05,46]],t);line3([W3(LIB,0,-11,PT),W3(LIB,0,-11,PT+v)],a);line3([W3(LIB,-3,-11,PT+v),W3(LIB,3,-11,PT+v)],a);line3([W3(LIB,-3,-11,PT),W3(LIB,3,-11,PT)],a)}}
 {const a=fade(t,w('compare','eye')-.1,en('compare')+.5,.3,.4);if(a>0){X.setLineDash([22,16]);line3([W3(COL,0,-2,PT+31.8),W3(LIB,0,2,PT+31.8)],a);X.setLineDash([])}}
 // the myth crossed out
 {const a=fade(t,w('myth','never')-.05,en('myth')+.2,.2,.4);if(a>0){ghost.updateMatrixWorld();const p=[[-10.5,1,0],[10.5,1,0],[0,36,0],[0,18,0]].map(q=>{const v=new T.Vector3(...q).applyMatrix4(ghost.matrixWorld);return proj(v.x,v.y,v.z)});const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  X.globalAlpha=a;X.lineCap='round';for(const[lw,cs]of[[26,'rgba(20,10,10,.6)'],[15,'#ff3b30']]){X.lineWidth=lw;X.strokeStyle=cs;X.beginPath();X.moveTo(x0,y0);X.lineTo(x0+(x1-x0)*ss(0,1,(t-w('myth','never'))*3),y0+(y1-y0)*ss(0,1,(t-w('myth','never'))*3));X.moveTo(x1,y0);const k2=ss(0,1,(t-w('myth','never')-.25)*3);X.lineTo(x1-(x1-x0)*k2,y0+(y1-y0)*k2);X.stroke()}X.globalAlpha=1}}
 // tags
 tag('BRONZE HELIOS',[...W3(COL,2,0,PT+20)],fade(t,w('real','bronze')-.1,w('real','paid')-.1),170,600);
 tag('SOLD SIEGE GEAR',[...W3(COL,0,0,PT+5)],fade(t,w('real','selling')-.2,en('real')+.2),170,640);
 tag('THE MYTH',[GH[0],34,GH[1]],fade(t,w('myth','no')-.1,w('myth','ships')+.2),160,600);
 tag('NO SHIP FITS',[GH[0],6,GH[1]],fade(t,w('myth','ships')-.1,en('myth')+.1),150,620);
 tag('SNAPPED HERE',[...W3(COL,.5,0,PT+9)],fade(t,tSn+.2,w('fall','few')-.2),190,620);
 {ARM.updateMatrixWorld();const p=new T.Vector3(...fallenHandG.thumb).applyMatrix4(ARM.matrixWorld);tag('THE THUMB',[p.x,p.y+.6,p.z],fade(t,w('fall','few')-.1,en('fall')+.2),190,640)}
 tag('STATUE OF LIBERTY',[LIB[0],PT+40,LIB[1]],fade(t,w('whatif','beside')-.1,st('compare')+.1),170,600);
 tag('LIBERTY',HL,fade(t,w('compare','eye')-.1,en('compare')+.4),150,600);
 tag('COLOSSUS',HD,fade(t,w('compare','eye')-.1,en('compare')+.4),150,600);
 tag('POEM INSIDE',[LIB[0],38,LIB[1]],fade(t,w('poem','pedestal')-.1,w('poem','compares')),170,700);
 tag('"BRAZEN GIANT"',HD,fade(t,w('poem','this')-.15,en('poem')+.3),170,600);
 tag('YOUR PICK?',[...W3(M_,0,0,PT+40)],fade(t,w('end','which')-.1,w('end','picture')),170,620)}
