// ---------- The real Tower of Babel: Etemenanki, Babylon. One world in metres.
// CITY zone: tower centred at (0,0), south = +z. Walled courtyard around it, Esagila temple to the south (z~265),
// Processional Way along x=230, Euphrates along x=-360, city wall at about +-1150. Brick yard and kilns on the east bank (x~-260, z~-80).
// TODAY zone around x=TX0: the square pit that is left, low banks of earth, weeds. ----------
const H0=S.children.find(o=>o.isHemisphereLight);const hemi=new T.HemisphereLight('#cfe0ff','#8a6a48',.4);S.add(hemi);
C.far=20000;C.updateProjectionMatrix();
const TX0=6000,RX=-360;
function terrCity(x,z){let y=.35*n2(x*.02,z*.02)+.15*n2(x*.11,z*.11);y*=ss(205,250,Math.max(Math.abs(x),Math.abs(z+20)));const d=Math.abs(x-RX+6*Math.sin(z*.004));y=mix(-4.2,y,ss(52,88,d));return y}
function terrToday(x,z){const dx=Math.abs(x-TX0),dz=Math.abs(z),e=Math.max(dx,dz);let y=.9*n2(x*.012,z*.012)+.35*n2(x*.07,z*.07);
 y+=2.4*ss(46,54,e)*ss(78,56,e)*(.7+.5*n2(x*.05,z*.05));y=mix(y,-4.6+.4*n2(x*.1,z*.1),ss(48,44.5,e));return y}
function terr(x,z){return x>3000?terrToday(x,z):terrCity(x,z)}
// ---------- materials ----------
const TU={top:{value:999},rag:{value:0}};
const brickTone=(c)=>`vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));float u=abs(nn.x)>abs(nn.z)?wp.z:wp.x;float v=wp.y;if(abs(nn.y)>.7){u=wp.x;v=wp.z;}
 float D=length(wp-cameraPosition);vec2 sz=vec2(.36,.11);vec2 q=vec2(u,v)/sz;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float e=min(min(f.x,1.-f.x)*sz.x/sz.y,min(f.y,1.-f.y));
 float jn=mix(mix(.72,1.,smoothstep(.0,.2,e)),.96,smoothstep(18.,110.,D));vec3 c=vec3(${c})*(.9+.18*h21(floor(q)))*jn*(.8+.32*fb(vec2(u,v)*.15));
 c*=1.-.2*smoothstep(.5,.85,fb(vec2(u*.2,v*.6)+3.));c*=mix(1.,.8,smoothstep(2.5,0.,wp.y));`;
const towerM=mat({color:'#fff'},`if(wp.y>top-rag*4.*fb(wp.xz*.12+vec2(wp.y*.05)))discard;${brickTone('.76,.62,.45')}diffuseColor.rgb*=c*1.15;`,'uniform float top,rag;');towerM.userData.u=TU;
const glazeM=mat({color:'#fff'},`if(wp.y>top)discard;${brickTone('.16,.32,.62')}float band=step(.5,fract(wp.y/3.));c=mix(c,vec3(.8,.66,.3)*(.85+.2*h21(floor(q))),step(fract(wp.y/4.5),.06));diffuseColor.rgb*=c*1.25;`,'uniform float top,rag;');glazeM.userData.u=TU;
const bakedM=mat({color:'#fff'},brickTone('.74,.61,.45')+'diffuseColor.rgb*=c*1.12;');
const mudM=mat({color:'#fff'},brickTone('.56,.47,.36')+'diffuseColor.rgb*=c*1.12;');
const blueWallM=mat({color:'#fff'},brickTone('.12,.30,.62')+'diffuseColor.rgb*=c*1.3;');
// the cut top of an unfinished or ruined tower: mud-brick core inside, baked brick skin round the edge
const CU={sk:{value:.1},sk2:{value:.1}};
const capM=mat({color:'#fff'},`float a=max(abs(lp.x)/(.5-sk),abs(lp.y)/(.5-sk2));vec2 q=wp.xz/vec2(.36,.36);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
 vec3 c=a>1.?vec3(.80,.65,.46):vec3(.60,.46,.31);c*=(.88+.2*h21(floor(q)))*mix(.75,1.,smoothstep(0.,.12,e))*(.85+.25*fb(wp.xz*.3));diffuseColor.rgb*=c;`,'uniform float sk,sk2;');capM.userData.u=CU;
const paveM=mat({color:'#fff'},`vec2 q=wp.xz/.66;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float D=length(wp-cameraPosition);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));diffuseColor.rgb*=vec3(.60,.51,.39)*(.86+.2*h21(floor(q)))*mix(mix(.7,1.,smoothstep(0.,.08,e)),.95,smoothstep(20.,90.,D))*(.8+.3*fb(wp.xz*.08));`);
const clayM=mat({color:'#fff'},`float D=length(wp-cameraPosition);vec2 g=lp.xz;vec2 q=vec2(g.x/.018,g.y/.024);float r=floor(q.y);q.x+=h21(vec2(r,3.))*3.;vec2 f=fract(q);float w=step(.28,f.x)*step(f.x,.75)*step(.25,f.y)*step(f.y,.7)*step(.35,h21(floor(q)));
 float edge=step(.9,abs(lp.x)/.13)+step(.93,abs(lp.z)/.21);float top=step(.4,lp.y/.035+.5);vec3 c=vec3(.66,.52,.36)*(.85+.3*fb(wp.xz*60.));c*=1.-.62*w*top*(1.-step(.5,edge))*(1.-smoothstep(6.,16.,D));diffuseColor.rgb*=c;`);
const steleM=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.33,.32,.31)*(.8+.35*fb(wp.xy*40.+wp.z*40.))*(.85+.2*h21(floor(wp.xy*300.)));`);
// ---------- ground ----------
ground('dry',0,0,2600,420);
const FAR=(()=>{const g=new T.PlaneGeometry(60000,60000,1,1);g.rotateX(-Math.PI/2);const m=mat({color:'#fff'},`float big=fb(wp.xz*.0004),md=fb(wp.xz*.004);vec3 c=mix(vec3(.50,.43,.26),vec3(.64,.55,.36),big)*(.75+.4*md);c=mix(c,vec3(.25,.33,.14),smoothstep(.6,.8,fb(wp.xz*.0012+3.))*.6);diffuseColor.rgb=c;`);const me=new T.Mesh(g,m);me.position.y=-9;S.add(me);return me})();
const marks=[];const mark=()=>S.children.length;
// ---------- CITY ----------
const m0=mark();
const RIVER=sea(RX,-1.6,0,150,9000);
// paving in the courtyard and on the road
sc(mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),paveM,0,.04,-20),376,1,336).castShadow=false;
sc(mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),paveM,230,.06,-350),22,1,1500).castShadow=false;
// the tower
const TOWER=ziggurat(towerM,glazeM);S.add(TOWER);
const CAP=mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),capM,0,0,0);CAP.castShadow=false;
// courtyard wall with buttress towers, gates on the south and east, priests' rooms inside
{const W=[],B=[],R=[];const seg=(x0,z0,x1,z1,gaps)=>{const len=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/len,dz=(z1-z0)/len;for(let u=0;u<len;u+=4){if(gaps.some(([a,b])=>u+4>a&&u<b))continue;const x=x0+dx*(u+2),z=z0+dz*(u+2);W.push([x,4.5,z,dx?4.1:5,9,dz?4.1:5]);if(u%16==0)B.push([x,5.5,z,dx?3:7,11,dz?3:7])}};
 seg(-190,-190,190,-190,[]);seg(-190,150,190,150,[[178,202]]);seg(-190,-190,-190,150,[]);seg(190,-190,190,150,[[162,186]]);
 for(let x=-170;x<170;x+=14){if(Math.abs(x)<22)continue;R.push([x,3,-180,12,6,12]);if(Math.abs(x)>40)R.push([x,3,140,12,6,12])}for(let z=-160;z<130;z+=14){if(Math.abs(z+20)<22)continue;R.push([-180,3,z,12,6,12]);R.push([180,3,z,12,6,12])}
 inst(box,bakedM,W);inst(box,bakedM,B);inst(box,plaster,R,i=>CO.set(['#d8c4a0','#cdb28a','#e2d2b2'][i%3]))}
// Esagila, the temple of Marduk, south of the courtyard
const ESZ=265;{const W=[],B=[];for(let u=-43;u<=43;u+=3.5){if(Math.abs(u)>5)W.push([u,6.5,ESZ+39.5,3.6,13,6]);W.push([u,6.5,ESZ-39.5,3.6,13,6])}for(let u=-37;u<=37;u+=3.5){W.push([-43,6.5,ESZ+u,6,13,3.6]);W.push([43,6.5,ESZ+u,6,13,3.6])}
 for(let u=-43;u<=43;u+=11){for(const z of[ESZ-39.5,ESZ+39.5])B.push([u,8,z,7,16,8]);if(Math.abs(u)<40)for(const x of[-43,43])B.push([x,8,ESZ+u,8,16,7])}B.push([-6,10,ESZ+40,6,20,10],[6,10,ESZ+40,6,20,10]);
 inst(box,bakedM,W);inst(box,bakedM,B);sc(mesh(box,bakedM,0,9,ESZ-8),40,18,30);sc(mesh(box,blueWallM,0,18.6,ESZ-8),41,1.2,31);sc(mesh(box,LM('#2a2018'),0,3,ESZ+15.1),5,6,.4)}
// the Processional Way: walls of blue glazed brick with lions, from the north down past the courtyard
{const W=[],Li=[];for(let z=-1100;z<400;z+=6){for(const x of[218,242])W.push([x,2.5,z+3,1.6,5,6.05]);if(Math.floor(z/6)%3==0)for(const x of[218.85,241.15])Li.push([x,2.4,z+3,.12,1.1,2.6])}inst(box,blueWallM,W);inst(box,LM('#e8c060',{emissive:'#3a2a08'}),Li)}
// city wall with towers
{const W=[],B=[];for(let u=-1150;u<1150;u+=6){for(const z of[-1150,1150])W.push([u+3,7,z,6.1,14,8]);for(const x of[-1150,1150])W.push([x,7,u+3,8,14,6.1])}for(let u=-1150;u<=1150;u+=24){for(const z of[-1150,1150])B.push([u,9,z,11,18,12]);for(const x of[-1150,1150])B.push([x,9,u,12,18,11])}inst(box,bakedM,W);inst(box,bakedM,B)}
// houses: flat roofs, mud plaster, dark doors, some rooftop rooms
const freeAt=(x,z)=>!((Math.abs(x)<215&&z>-215&&z<175)||(Math.abs(x)<70&&z>170&&z<330)||Math.abs(x-RX)<95||Math.abs(x-230)<22||(x>-300&&x<-200&&z>-160&&z<10)||Math.abs(x)>1120||Math.abs(z)>1120);
{const H=[],D=[],RF=[];let i=0;for(let x=-1100;x<1100;x+=15)for(let z=-1100;z<1100;z+=15){i++;const ix=Math.round((x+1100)/15),iz=Math.round((z+1100)/15);if(ix%5==0||iz%6==0)continue;if(hash(i,1)<.08)continue;const px=x+(hash(i,2)-.5)*2,pz=z+(hash(i,3)-.5)*2;if(!freeAt(px,pz))continue;
  const a=10+4*hash(i,4),d=10+4*hash(i,5),h=4+3.5*hash(i,6);const y=terrCity(px,pz);H.push([px,y+h/2-.3,pz,a,h+.6,d]);D.push([px+(hash(i,7)-.5)*a*.5,y+1.1,pz+d/2+.05,1.1,2.2,.12]);if(hash(i,8)>.6)RF.push([px+a*.2,y+h+1.2,pz-d*.2,a*.4,2.4,d*.4])}
 inst(box,plaster,H,i=>CO.set(['#d9c39a','#cdb085','#e3d3b0','#c7a57a','#d6bf98'][Math.floor(hash(i,4)*5)]));inst(box,dark,D,null,false);inst(box,plaster,RF,i=>CO.set(['#d4bc93','#e0cda8'][i%2]))}
// palms on the river banks and in gardens
{const P=[];for(let i=0;i<520;i++){const s=hash(i,1)>.5?1:-1,z=-1300+hash(i,2)*2600,x=RX+s*(78+hash(i,3)*30)+6*Math.sin(z*.004);P.push([x,z,.8+.5*hash(i,4)])}for(let i=0;i<160;i++){const x=-1000+hash(i,11)*2000,z=-1000+hash(i,12)*2000;if(freeAt(x,z))P.push([x,z,.9])}palms(P)}
// brick yard on the river bank: drying mud bricks, clay pit, moulds; kilns; a stack of stamped baked bricks
const YD=[-265,-110];{const B=[];for(let r=0;r<14;r++)for(let k=0;k<26;k++)B.push([YD[0]-12+k*.9,terrCity(YD[0],YD[1])+.06,YD[1]-10+r*1.3,.36,.11,.36,hash(r,k)*.1]);inst(box,mudM,B)}
sc(mesh(new T.CircleGeometry(7,24).rotateX(-Math.PI/2),LM('#4a3a2a'),YD[0]-22,terrCity(YD[0]-22,YD[1])+.08,YD[1]+4),1,1,1.5).castShadow=false;
mesh(new T.SphereGeometry(4,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,.5,1),mudM,YD[0]-20,terrCity(YD[0]-20,YD[1]-14)-.1,YD[1]-14);
{const M=[];for(let k=0;k<8;k++)M.push([YD[0]+2+k*1.4,terrCity(YD[0],YD[1])+.12,YD[1]+9,.5,.12,.5]);inst(box,wood,M)}
const KL=[[-250,-45],[-232,-32]];KL.forEach(([x,z],i)=>{mesh(kilnG(),vcM,x,terrCity(x,z),z).rotation.y=.4+i*.3});
const kGlow=KL.map(([x,z],i)=>{const a=.4+i*.3,s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff8a30',blending:T.AdditiveBlending,depthWrite:false}));s.position.set(x+Math.sin(a)*3.5,terrCity(x,z)+.9,z+Math.cos(a)*3.5);s.scale.setScalar(4);S.add(s);return s});
const STK=[-238,-78];{const B=[];for(let r=0;r<16;r++)for(let a=0;a<6;a++)for(let b=0;b<4;b++)B.push([STK[0]-1+a*.35,terrCity(...STK)+.04+r*.085,STK[1]-.7+b*.35,.33,.08,.33]);inst(box,mat({color:'#fff'},`vec2 f=abs(fract(wp.xz/.35+.5)-.5);float st=step(f.x,.17)*step(f.y,.11)*step(.5,abs(normalize(cross(dFdx(wp),dFdy(wp))).y));float D=length(wp-cameraPosition);diffuseColor.rgb*=vec3(.78,.64,.47)*(.85+.25*fb(wp.xz*9.+wp.y*5.))*(1.-.35*st*(1.-smoothstep(4.,14.,D)));`),B)}
// scribe's bench in the courtyard with the clay tablet
const TB=[-120,120];sc(mesh(box,mudM,TB[0],.4,TB[1]),1.6,.8,.8);mesh(new T.PlaneGeometry(1.5,.7).rotateX(-Math.PI/2),LM('#b89a5a'),TB[0],.805,TB[1]).castShadow=false;
const TABLET=mesh(new T.BoxGeometry(.26,.035,.42,8,1,8),clayM,TB[0]+.15,.83,TB[1]);TABLET.rotation.y=.25;mesh(new T.BoxGeometry(.18,.03,.28),clayM,TB[0]-.45,.82,TB[1]+.1).rotation.y=-.3;
// Herodotus' version: eight towers with a path winding round the outside, benches halfway, a temple with a couch and a golden table
const HERO=new T.Group();S.add(HERO);{const L=[],R=[],Bn=[];for(let k=0;k<8;k++){const w=91-k*9,y0=k*11;L.push([0,y0+5.5,0,w,11,w]);for(let s=0;s<4;s++){const c=[1,0,-1,0][s],n=[0,1,0,-1][s],r=w/2+1.8;R.push([n*r,y0+(s+.5)*11/4,c*r,s,w+3.6])}if(k==4)for(let u=-w/2+4;u<w/2-4;u+=6)Bn.push([u,y0+.5,w/2+3.2,2.2,.5,.7])}
 L.forEach(a=>{const k=new T.Mesh(box,towerM);k.position.set(a[0],a[1],a[2]);k.scale.set(a[3],a[4],a[5]);k.castShadow=k.receiveShadow=true;HERO.add(k)});
 const rampM=LM('#b89870');R.forEach(([x,y,z,s,w])=>{const k=new T.Mesh(box,rampM),sl=Math.atan2(11/4,w);k.position.set(x,y,z);k.scale.set(s%2?3.6:w,.6,s%2?w:3.6);if(s%2==0)k.rotation.z=(s==0?-1:1)*sl;else k.rotation.x=(s==1?-1:1)*sl;k.castShadow=k.receiveShadow=true;HERO.add(k)});
 Bn.forEach(a=>{const k=new T.Mesh(box,wood);k.position.set(a[0],a[1],a[2]);k.scale.set(a[3],a[4],a[5]);HERO.add(k)});
 const y8=88;for(const[x,z]of[[-9,-6],[9,-6],[-9,6],[9,6]]){const k=new T.Mesh(box,glazeM);k.position.set(x,y8+4,z);k.scale.set(2.4,8,2.4);HERO.add(k)}{const k=new T.Mesh(box,glazeM);k.position.set(0,y8+8.4,0);k.scale.set(21,1,15);HERO.add(k)}{const k=new T.Mesh(box,glazeM);k.position.set(0,y8+4,-6.5);k.scale.set(20,8,1);HERO.add(k)}
 const couch=new T.Mesh(box,LM('#7a3a2a'));couch.position.set(-3,y8+.6,-2);couch.scale.set(4.4,.7,1.8);HERO.add(couch);const pil=new T.Mesh(box,LM('#e8dcc0'));pil.position.set(-4.9,y8+1.1,-2);pil.scale.set(.6,.35,1.6);HERO.add(pil);
 const tbl=new T.Mesh(cyl(.9,.9,.12,0,0,0,20),gold);tbl.position.set(2.5,y8+1.1,-1);HERO.add(tbl);const leg=new T.Mesh(cyl(.12,.16,1.05,0,0,0,8),gold);leg.position.set(2.5,y8+.53,-1);HERO.add(leg)}
HERO.visible=false;
// a ghost of a 93 m statue on its pedestal for scale (e8)
const ghostM=new T.MeshBasicMaterial({color:'#7fe8ff',transparent:true,opacity:.55,depthWrite:false});
const STAT=new T.Group();S.add(STAT);for(const[g,x,y,z]of[[new T.BoxGeometry(26,8,26),0,4,0],[new T.BoxGeometry(18,20,18),0,18,0],[new T.CylinderGeometry(6,8,19,4).rotateY(.78),0,37.5,0],[new T.CylinderGeometry(3.2,5.4,34,14),0,64,0],[new T.SphereGeometry(2.6,14,10),0,83.2,0],[new T.CylinderGeometry(.9,.9,11,8),3.4,86,0],[new T.CylinderGeometry(1.5,.6,3,10),3.6,92,0]])STAT.add(new T.Mesh(g,ghostM).translateX(x).translateY(y).translateZ(z));STAT.position.set(-150,0,40);STAT.visible=false;
// outline of the perfect cube (f3, f4) and of the stage with the missing size (f5)
const lineM=new T.MeshBasicMaterial({color:'#4FE3F5',transparent:true,depthWrite:false,fog:false});
function edgeBars(w,h,d,th){const g=new T.Group();const e=(x,y,z,sx,sy,sz)=>{const k=new T.Mesh(box,lineM);k.position.set(x,y,z);k.scale.set(sx,sy,sz);g.add(k)};
 for(const a of[-1,1])for(const b of[-1,1]){e(0,a*h/2,b*d/2,w+th,th,th);e(a*w/2,0,b*d/2,th,h+th,th);e(a*w/2,b*h/2,0,th,th,d+th)}S.add(g);return g}
const CUBE=edgeBars(91,90,91,1.2);CUBE.position.y=45;const SQ=edgeBars(91,.01,91,.9);SQ.position.y=.5;SQ.children.forEach(c=>{if(c.scale.y>1)c.visible=false});
const ST6=edgeBars(34,6.6,34,.35);ST6.position.y=72;
// stars for the night shot
const STARS=(()=>{const g=new T.BufferGeometry(),P=[];for(let i=0;i<1400;i++){const a=hash(i,1)*6.283,b=Math.acos(1-hash(i,2)*.95);P.push(Math.sin(b)*Math.cos(a)*6000,Math.cos(b)*6000,Math.sin(b)*Math.sin(a)*6000)}g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));const p=new T.Points(g,new T.PointsMaterial({color:'#ffffff',size:2.2,sizeAttenuation:false,fog:false,transparent:true}));p.frustumCulled=false;S.add(p);return p})();
// scaffolding round the working top (build mode)
const SCAF=new T.InstancedMesh(new T.CylinderGeometry(.09,.09,1,5),wood,260);SCAF.frustumCulled=false;S.add(SCAF);
// rubble heaps (ruin mode)
const RUB=(()=>{const L=[];for(let i=0;i<70;i++){const a=hash(i,1)*6.283,r=58+hash(i,2)*60;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>40&&Math.abs(x)<60)continue;const s=3+5*hash(i,3);L.push([x,-.3,z,s*1.4,s*.55,s*1.2,hash(i,4)*6])}const m=inst(new T.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI/2),mat({color:'#fff'},brickTone('.66,.54,.40')+'diffuseColor.rgb*=c;'),L);return m})();
marks.push(['C',m0,mark()]);
// ---------- TODAY ----------
const t0=mark();
ground('dry',TX0,0,1600,300);
const POOL=(()=>{const g=new T.PlaneGeometry(92,92);g.rotateX(-Math.PI/2);const m=new T.MeshLambertMaterial({color:'#5d6f58',transparent:true,opacity:.92});const w=new T.Mesh(g,m);w.position.set(TX0,-3.4,0);w.receiveShadow=true;S.add(w);return w})();
{const W=[];for(let i=0;i<5200;i++){const x=TX0-90+hash(i,1)*180,z=-90+hash(i,2)*180,e=Math.max(Math.abs(x-TX0),Math.abs(z));if(e<46&&hash(i,5)>.35)continue;const y=terrToday(x,z);if(y<-3.3)continue;const s=.25+.6*Math.pow(hash(i,3),2);W.push([x,y-.05,z,s*1.3,s*(.6+.8*hash(i,4)),s*1.1,hash(i,6)*6])}
 inst(new T.IcosahedronGeometry(.5,1).scale(1,.55,1).translate(0,.15,0),LM('#fff'),W,i=>CO.set(['#7d8a46','#a09a58','#6a7a3a','#b0a060','#8a7a48'][i%5]))}
{const B=[];for(let i=0;i<500;i++){const a=hash(i,1)*6.283,r=40+hash(i,2)*30,x=TX0+Math.cos(a)*r,z=Math.sin(a)*r;B.push([x,terrToday(x,z)+.05,z,.33,.08+.1*hash(i,4),.2+.13*hash(i,3),hash(i,5)*6])}inst(box,bakedM,B)}
palms([[TX0+120,80],[TX0+140,95,1.1],[TX0-130,-60],[TX0-150,-40,.9],[TX0+90,-140],[TX0-60,150,1.2],[TX0+200,20]]);
// a modern fence line and path on the south side
{const F=[];for(let x=-80;x<=80;x+=4)F.push([TX0+x,terrToday(TX0+x,72)+.6,72,.08,1.2,.08]);inst(box,LM('#5a5a5a'),F);sc(mesh(box,LM('#5a5a5a'),TX0,terrToday(TX0,72)+1.1,72),160,.05,.05)}
// the stele on a stand: Nebuchadnezzar beside the tower, plan of the top temple above
const SL=[TX0+30,62];const STY=terrToday(...SL);sc(mesh(box,LM('#8a8072'),SL[0],STY+.5,SL[1]),.6,1,.4);
const STELE=new T.Group();STELE.position.set(SL[0],STY+1,SL[1]);S.add(STELE);{const a=(g,m,x,y,z)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=true;STELE.add(k);return k};
 a(new T.BoxGeometry(.255,.47,.11),steleM,0,.235,0);const rm=LM('#57534d');[[.15,.03],[.125,.025],[.1,.022],[.08,.02],[.062,.02],[.046,.018],[.032,.022]].reduce((y,[w,h])=>{a(new T.BoxGeometry(w,h,.006),rm,-.04,y+h/2,.058);return y+h},.12);
 const k=merge([[cyl(.012,.02,.075,0,.0375,0,8),'#57534d'],[new T.SphereGeometry(.011,8,6).translate(0,.085,0),'#57534d'],[cyl(.006,.01,.03,0,.105,0,8),'#57534d'],[cyl(.004,.004,.06,.015,.06,0,5),'#57534d']]);a(k,vcM,.075,.12,.058);
 for(let i=0;i<6;i++)a(new T.BoxGeometry(.2,.003,.004),LM('#44413c'),0,.06-i*.012+.04,.0565);a(new T.BoxGeometry(.18,.08,.004),LM('#4a4741'),0,.38,.0565)}
// the ghost of the tower rising out of the pit (j7, j8)
const GZ=ziggurat(new T.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:.42,depthWrite:false}),new T.MeshBasicMaterial({color:'#9fd0ff',transparent:true,opacity:.3,depthWrite:false}),{ghost:true});GZ.position.set(TX0,-3.4,0);S.add(GZ);
marks.push(['P',t0,mark()]);
const zoneObjs=Object.fromEntries(marks.map(([k,a,b])=>[k,S.children.slice(a,b)]));
function showZone(z){for(const k in zoneObjs)for(const o of zoneObjs[k])o.visible=(k==z)}
// ---------- people ----------
function army(geo,n,cols){const g=geo.clone(),ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,5)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,CO.set(cols[i%cols.length]).multiplyScalar(.85+.3*hash(i,9)));S.add(m);m.visible=false;return m}
function swing(m,v){const a=m.geometry.attributes.ph;for(let i=0;i<a.count;i++)a.array[i*2+1]=v;a.needsUpdate=true}
function place(m,n,fn){m.visible=true;m.count=n;for(let i=0;i<n;i++){const[x,y,z,h,s=1]=fn(i);E.set(0,h,0);Q.setFromEuler(E);m.setMatrixAt(i,M4.compose(V.set(x,y,z),Q,SC.set(s,s,s)))}m.instanceMatrix.needsUpdate=true}
const TOWN=army(person('#ffffff',true),260,['#c8b08a','#8a5a3a','#e8dcc0','#6a7a8a','#a8503a','#d8c8a0']);
const WORK=army(person('#ffffff',false),80,['#b89a70','#a08060','#c8b090','#907050']);
const PRI=army(person('#f2ece0',true),24,['#ffffff','#f4ead0']);
const SOLD=army(person('#ffffff',false),300,['#8a3a2a','#a8452f','#7a6a50']);
const RIDE=army(horseG,40,['#fff','#e8d8c8']);
const EX=army(person('#ffffff',true),140,['#7a6a5a','#9a8a6a','#5a5a6a','#b8a080','#6a4a3a']);
const TOUR=army(person('#ffffff',false),14,['#d0493b','#3c7fd0','#f0c030','#4a9a5a','#f8f2e8']);
const PUFF=[];const NP=16;for(let c=0;c<8;c++)for(let j=0;j<NP;j++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#a8a298',transparent:true,depthWrite:false,opacity:.8}));s.visible=false;S.add(s);PUFF.push(s)}
function smoke(c,x,y,z,t,a=1,col='#9a948c',sz=1){for(let j=0;j<NP;j++){const s=PUFF[c*NP+j];const k=((t*.1+j/NP+hash(c,j)*.02)%1);s.visible=a>0;s.position.set(x+(Math.sin(j*2.1+t*.3)*k*3+k*k*16)*sz,y+1+k*50*sz,z+Math.cos(j*1.7)*k*3*sz);s.scale.setScalar((3+k*14)*sz);s.material.opacity=a*.8*(1-k)*Math.min(1,k*8);s.material.color.set(col)}}
const FIRE=[];for(let c=0;c<8;c++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffa040',blending:T.AdditiveBlending,depthWrite:false}));s.visible=false;S.add(s);FIRE.push(s)}
const MOON=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#fff4dc',fog:false,depthWrite:false}));MOON.scale.setScalar(700);S.add(MOON);
// ---------- lighting moods ----------
const ENV={day:{sun:[-.45,.62,.55],si:3.8,sc:'#fff1dc',hi:.75,hc:'#cfe0ff',h0:.6,ex:1.0,fog:.00035,fc:'#d6cdb8'},
 gold:{sun:[-.8,.24,.5],si:3.6,sc:'#ffc890',hi:.72,hc:'#ffd8b0',h0:.55,ex:1.02,fog:.0004,fc:'#e6cfae'},
 dusk:{sun:[-.85,.12,.35],si:2.3,sc:'#ff9a60',hi:.85,hc:'#a8b0e0',h0:.55,ex:1.1,fog:.00045,fc:'#c2a098'},
 haze:{sun:[-.3,.6,.5],si:2.6,sc:'#fff0d8',hi:.95,hc:'#e0e0e0',h0:.7,ex:1.02,fog:.0007,fc:'#d8ccb4'},
 night:{sun:[.35,.6,-.4],si:1.2,sc:'#a8c0ff',hi:1.3,hc:'#7890c8',h0:.85,ex:1.55,fog:.0004,fc:'#36446a'},
 today:{sun:[.4,.7,.5],si:4.0,sc:'#fff6e6',hi:.75,hc:'#dfe8f4',h0:.6,ex:.98,fog:.0003,fc:'#dcd6c8'}};
function setEnv(k){const e=ENV[k];sunD.set(...e.sun).normalize();sun.intensity=e.si;sun.color.set(e.sc);hemi.intensity=e.hi;hemi.color.set(e.hc);H0.intensity=e.h0;R.toneMappingExposure=e.ex;S.fog.density=e.fog;S.fog.color.set(e.fc);FOG.set(e.fc);seas.forEach(m=>m.uniforms.fc.value=FOG);
 S.userData.sky.material.uniforms.sd.value=sunD;MOON.visible=STARS.visible=(k=='night');S.userData.sky.visible=k!='night';S.background=k=='night'?new T.Color('#1a2442'):null}
// ---------- shots: [mood, camera from, look from, camera to, look to, mode, fov, traveler] ----------
// modes: full | build:h0:h1 | old | ruin:h0:h1 | hero | today
// traveler: [x,y,z,heading,pace,dx,dz] walking (dx,dz metres per second); y null = on the ground
const G=(x,z,h)=>[x,terr(x,z)+h,z],P_=(x,z,h)=>G(TX0+x,z,h);
const SP={
a1:['gold',[70,3.4,128],[0,44,0],[62,3.6,118],[0,47,0],'full',62,[58,null,111,Math.PI*1.2,.8,-.35,-.47]],
a2:['gold',[-280,120,280],[0,38,0],[-220,105,320],[0,40,0],'full',55,[30,null,100,Math.PI,0]],
a3:['today',P_(75,64,9),P_(0,-3,0),P_(62,58,7.5),P_(0,-3,-4),'today',58,[TX0+22,null,55,Math.PI*1.2,0]],
a4:['today',P_(-20,70,3),P_(0,-2,0),P_(-55,100,24),P_(0,-2,0),'today',58,[TX0-14,null,57,Math.PI*.9,.6,.3,0]],
a5:['day',[300,40,420],[0,40,0],[270,36,380],[0,44,0],'full',55,[60,null,175,Math.PI,.8,0,-.8]],
a6:['gold',[22,5.5,122],[0,22,40],[15,9,104],[0,28,40],'full',58,[0,'st',99,Math.PI,.9,0,-1.0]],
a7:['dusk',[420,90,-320],[0,40,0],[320,80,-400],[0,40,0],'full',55,[30,33,43,0,0]],
b1:['day',[-650,160,420],[0,30,0],[-540,140,260],[0,30,0],'full',55,[-300,null,-30,Math.PI/2,.8,.8,0]],
b2:['day',[520,28,520],[0,40,0],[460,24,430],[0,40,0],'full',58,[480,null,470,Math.PI*1.25,.8,-.6,-.6]],
b3:['gold',[-92,4,112],[0,48,0],[-82,4.2,102],[0,52,0],'full',60,[-62,null,88,Math.PI*.75,.8,.5,-.5]],
b4:['gold',[-72,40,92],[0,78,0],[-62,68,82],[0,84,0],'full',58,[-55,null,60,Math.PI*.75,0]],
b5:['day',[-178,30,10],[0,45,0],[-168,36,40],[0,45,0],'full',55,[-140,null,10,Math.PI/2,.8,.8,0]],
b6:['day',[95,32,335],[0,8,262],[72,28,305],[0,10,262],'full',55,[40,null,195,Math.PI,.8,0,-.6]],
b7:['day',[62,2.6,72],[-45,9,45],[63,3,57],[-45,10,45],'full',60,[44,null,56,-Math.PI/2,.7,-.7,0]],
b8:['day',[260,62,-260],[0,0,-10],[225,56,-210],[0,0,-10],'full',55,[60,null,120,Math.PI*1.1,.8,0,-.8]],
c1:['gold',[-160,42,160],[0,8,0],[-135,36,142],[0,10,0],'old',55,[-40,null,70,Math.PI*.8,0]],
c2:['haze',[64,8,92],[0,10,0],[52,11,80],[0,10,0],'old',58,[40,null,62,Math.PI*1.2,0]],
c3:['dusk',[-210,42,210],[0,30,0],[-185,36,175],[0,30,0],'ruin:58:58',55,[-90,null,95,Math.PI*.8,0]],
c4:['dusk',[310,26,210],[0,25,0],[285,24,185],[0,25,0],'ruin:58:58',55,[200,null,140,-Math.PI*.7,0]],
c5:['day',[125,42,125],[0,55,0],[112,47,112],[0,57,0],'build:60:64',55,[30,51,40,Math.PI,0]],
c6:['gold',[-125,72,125],[0,78,0],[-112,86,112],[0,80,0],'build:66:90',55,[-20,57,31,Math.PI,0]],
c7:['gold',[70,96,70],[0,84,0],[58,97,62],[0,86,0],'build:78:90',55,[12,75,18,Math.PI*1.1,0]],
c8:['gold',[0,40,192],[0,50,0],[0,42,172],[0,52,0],'full',58,[0,null,105,Math.PI,.9,0,-1]],
c9:['day',[205,52,385],[0,30,150],[172,46,352],[0,30,150],'full',55,[30,null,190,Math.PI,.8,0,-.8]],
d1:['day',[-238,4.2,-62],[-290,0,-112],[-246,4.4,-80],[-280,0,-118],'build:20:20',58,[-262,null,-96,Math.PI*1.1,0]],
d3:['day',[72,58,72],[0,28,0],[60,52,62],[0,28,0],'build:30:30',55,[20,30,25,Math.PI*1.2,0]],
d4:['day',[-212,5,-12],[-250,2,-45],[-220,5,-20],[-248,2,-45],'build:30:30',58,[-238,null,-30,Math.PI*1.3,0]],
d5:['day',[-234.5,2.1,-75],[-238,.8,-78.2],[-235.4,1.9,-74.4],[-238.2,.7,-78.2],'build:30:30',40,[-240.6,null,-76.6,Math.PI*.4,0]],
d6:['day',[155,32,155],[0,15,0],[142,38,142],[0,20,0],'build:0:33',55,[70,null,100,Math.PI*1.2,0]],
d7:['day',[-155,46,155],[0,30,0],[-142,52,142],[0,36,0],'build:33:51',55,[-25,33,42,Math.PI,0]],
d8:['gold',[185,72,-60],[0,50,0],[172,78,-82],[0,55,0],'build:51:90',55,[30,51,-37,0,0]],
e1:['gold',[13,3,126],[0,22,50],[10,4,112],[0,24,50],'full',58,[0,'st',99,Math.PI,1,0,-1.05]],
e2:['day',[92,30,162],[0,18,62],[80,32,150],[0,20,62],'full',55,[0,'st',92,Math.PI,1,0,-1.1]],
e3:['day',[24,20,82],[0,20,70],[21,25,72],[0,24,62],'full',58,[0,'st',75,Math.PI,1,0,-1.0]],
e4:['day',[36,37,46],[-10,0,260],[28,37.5,46.5],[-30,0,260],'full',58,[16,33,44.5,0,0]],
e5:['day',[62,50,82],[10,52,38],[56,58,76],[0,58,38],'full',55,[34,'s2',40.6,-Math.PI/2,1,-1.3,0]],
e6:['day',[12,61,33.5],[-300,0,420],[4,61.4,33.5],[-380,0,380],'full',58,[-8,57,28.2,Math.PI*.9,0]],
e7:['gold',[42,98,42],[0,84,0],[30,100,48],[0,86,0],'full',55,[3,75,15,Math.PI*1.05,0]],
e8:['gold',[-70,44,265],[-70,44,0],[-70,47,245],[-70,46,0],'full',55,[-90,null,110,Math.PI,0]],
e9:['night',[36,95,30],[0,91,0],[30,96,36],[0,91,0],'full',55,[2,90,4,Math.PI,0]],
f1:['day',[-118.2,1.95,121.5],[-119.85,.83,120],[-118.6,1.85,121.85],[-119.85,.83,120],'full',16,[-121.3,null,121.2,Math.PI*.75,0]],
f3:['day',[185,62,185],[0,40,0],[172,64,172],[0,40,0],'full',55,[60,null,70,Math.PI*1.25,0]],
f4:['day',[-205,72,152],[0,45,0],[-192,77,140],[0,45,0],'full',55,[-60,null,60,Math.PI*.8,0]],
f5:['day',[42,82,62],[0,72,0],[36,84,56],[0,72,0],'full',55,[6,75,13,Math.PI,0]],
f6:['gold',[22,94,32],[0,83,0],[15,93,34],[0,83,0],'full',55,[0,75,13.5,Math.PI,0]],
f7:['haze',[-255,42,-205],[0,45,0],[-232,42,-182],[0,45,0],'full',55,[-100,null,-120,Math.PI*.25,0]],
f8:['haze',[0,112,125],[0,85,0],[0,106,112],[0,85,0],'full',55,[-10,57,29.4,Math.PI,0]],
f9:['day',[82,26,82],[0,0,45],[72,21,92],[0,0,45],'full',55,[30,null,58,-Math.PI/2,.8,-.8,0]],
g1:['gold',[205,62,205],[0,45,0],[185,56,192],[0,45,0],'hero',55,[60,null,120,Math.PI*1.2,0]],
g2:['gold',[-185,30,122],[0,48,0],[-172,46,112],[0,52,0],'hero',55,[-50,null,52,-Math.PI/2,0]],
g3:['day',[78,52,58],[28,46,28],[72,54,52],[28,47,26],'hero',55,[10,44,30,Math.PI,0]],
g4:['gold',[16,100,24],[0,90,-1],[12,99.5,26],[0,90,-1],'hero',55,[6,88,3,Math.PI*1.2,0]],
g5:['day',[152,40,-152],[0,45,0],[142,45,-142],[0,45,0],'full',55,[60,null,-70,Math.PI*.2,0]],
g6:['day',[-150,40,-170],[0,45,0],[-140,44,-160],[0,45,0],'hero',55,[-60,null,-80,Math.PI*.25,0]],
g7:['gold',[0,30,190],[0,50,0],[0,34,175],[0,52,0],'full',58,[0,null,108,Math.PI,.9,0,-1]],
g8:['gold',[-210,60,40],[0,45,0],[-200,62,20],[0,45,0],'full',55,[-70,null,40,Math.PI*.5,0]],
h1:['gold',[30,2.6,132],[0,88,0],[24,3,122],[0,90,0],'full',62,[16,null,116,Math.PI,0]],
h3:['dusk',[205,30,100],[0,0,0],[192,28,80],[0,0,0],'full',55,[130,null,80,-Math.PI*.6,.8,.8,.2]],
h4:['day',[-900,520,900],[0,0,0],[-780,460,780],[0,0,0],'full',50,[0,33,43,0,0]],
h5:['haze',[-50.5,6,52],[-40,10,40],[-48.5,8.5,51.5],[-40,13,40],'full',58,[-47.5,null,50,Math.PI*.75,0]],
h6:['dusk',[236,4,-310],[229,2,-200],[236,4.5,-270],[230,8,-150],'full',58,[226,null,-230,0,.9,0,1]],
h7:['dusk',[122,8,132],[0,48,0],[110,9,122],[0,50,0],'full',58,[80,null,110,Math.PI*1.3,0]],
h8:['gold',[-165,12,165],[0,55,0],[-152,14,152],[0,57,0],'full',58,[-80,null,90,Math.PI*.75,0]],
h9:['gold',[236,9,-560],[230,2,-800],[236,8,-575],[230,2,-850],'full',58,[234,null,-578,Math.PI,.9,0,-1]],
i1:['day',[252,16,-420],[230,2,-300],[246,16,-372],[230,4,-250],'full',58,[214,null,-330,0,0]],
i2:['day',[152,40,152],[0,40,0],[140,42,140],[0,40,0],'ruin:72:72',55,[60,null,80,Math.PI*1.25,0]],
i4:['day',[102,30,92],[0,25,0],[95,32,85],[0,25,0],'ruin:66:40',55,[62,null,60,Math.PI*1.3,0]],
i5:['dusk',[-205,50,-205],[0,20,0],[-190,48,-190],[0,20,0],'ruin:40:32',55,[-80,null,-80,Math.PI*.25,0]],
i6:['dusk',[152,16,152],[0,15,0],[140,16,140],[0,15,0],'ruin:30:30',55,[70,null,75,Math.PI*1.25,0]],
i7:['gold',[0,122,305],[0,10,0],[0,110,282],[0,10,0],'ruin:30:30',55,[0,null,110,Math.PI,0]],
i8:['dusk',[620,125,-620],[0,10,0],[560,112,-560],[0,10,0],'ruin:28:28',55,[200,null,-180,Math.PI*.25,0]],
j1:['haze',[122,22,122],[0,5,0],[110,19,110],[0,5,0],'ruin:12:12',55,[60,null,62,Math.PI*1.25,0]],
j2:['today',P_(82,-62,15),P_(0,-2,0),P_(72,-52,14),P_(0,-2,0),'today',55,[TX0+50,null,-48,-Math.PI*.7,0]],
j3:['today',P_(31.4,63.9,1.9),P_(30,62,1.25),P_(30.9,64.1,1.85),P_(30,62,1.24),'today',22,[TX0+31.6,null,61.2,-Math.PI*.6,0]],
j4:['today',P_(29,64.2,1.75),P_(30,62,1.2),P_(29.6,64.3,1.7),P_(30,62,1.2),'today',18,[TX0+31.6,null,61.2,-Math.PI*.6,0]],
j5:['today',P_(260,250,95),P_(0,0,0),P_(225,215,82),P_(0,0,0),'today',50,[TX0+30,null,60,Math.PI,0]],
j6:['today',P_(-62,52,2.6),P_(10,30,-1),P_(-42,54,2.6),P_(10,30,-1),'today',58,[TX0-20,null,50,Math.PI*1.1,0]],
j6b:['gold',P_(16,74,4),P_(0,0,6),P_(10,70,4),P_(0,0,8),'today',58,[TX0+2,null,58,Math.PI,0]],
j7:['gold',P_(6,66,2),P_(0,0,14),P_(4.5,64,2.4),P_(0,0,40),'today',62,[TX0+3,null,58,Math.PI,0]],
j8:['gold',P_(72,152,5),P_(0,0,40),P_(82,172,7),P_(0,0,44),'today',58,[TX0+3,null,58,Math.PI,0]]};
const Lid=Object.keys(L);
const SH=Lid.map(id=>{const s=SP[id];return[L[id].start-(id=='a1'?L[id].start:.35),s[1],s[2],s[3],s[4],s[0],id,s[5],s[6],s[7]]});
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};window.SHT=SH.map((s,i)=>[s[0],i+1<SH.length?SH[i+1][0]:DUR]);
const LA=new T.Vector3(),CP=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5;let k=(t-s[0])/(e-s[0]);k=k*.3+.7*ss(0,1,k);
 CP.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));C.position.copy(CP);
 {const g=terr(CP.x,CP.z)+1.4;if(C.position.y<g)C.position.y=g}C.position.y+=Math.sin(t*1.3)*.03;C.lookAt(LA);if(C.fov!=s[8]){C.fov=s[8];C.updateProjectionMatrix()}C.updateMatrixWorld();S.userData.sky.position.copy(C.position);return k}
// height of stage surface and width at a given height
const stageAt=y=>{for(let i=0;i<7;i++)if(y<ZIG_Y[i+1])return i;return 6};
// traveler heights on the main stair (st) and on the stair to stage 2 (s2)
const stairY=z=>clamp((95.5-z)/50,0,1)*33,s2Y=x=>33+clamp(1-(x-0)/36,0,1)*18;
// ---------- per frame ----------
const off=m=>{m.visible=false};
function update(t,i){const s=SH[i],id=s[6],md0=s[7],mode=md0.split(':')[0];pU.tm.value=t;const k=cam(t,i);showZone(mode=='today'?'P':'C');setEnv(s[5]);
 [TOWN,WORK,PRI,SOLD,RIDE,EX,TOUR].forEach(off);PUFF.forEach(off);FIRE.forEach(off);trav_.visible=false;SCAF.visible=false;CAP.visible=false;RUB.visible=false;
 const st=L[id].start,en=L[id].end;
 if(MOON.visible){const p=C.position;MOON.position.set(p.x-3000,p.y+2600,p.z-3000)}
 aimShadows(LA.x*.7+C.position.x*.3,LA.y*.6,LA.z*.7+C.position.z*.3,clamp(C.position.distanceTo(LA)*1.05,25,520));
 // the tower: full, half built, old and low, ruined, Herodotus' version, or gone
 TOWER.visible=mode!='hero'&&mode!='today';HERO.visible=mode=='hero';TU.top.value=999;TU.rag.value=0;
 if(mode=='build'||mode=='ruin'||mode=='old'){const[a,b]=mode=='old'?[22,22]:md0.split(':').slice(1).map(Number);const h=mix(a,b,ss(st+.3,en,t));TU.top.value=h<89.9?h:999;TU.rag.value=mode=='ruin'?1:mode=='old'?.5:0;
  if(h<89.9){const sy=h-TU.rag.value*4-.02,j=stageAt(sy),w=ZIG_ST[j][0],d=ZIG_ST[j][1];CAP.visible=true;CAP.position.set(0,sy,0);CAP.scale.set(w,1,d);CU.sk.value=Math.min(.45,5/w);CU.sk2.value=Math.min(.45,5/d)}
  if(mode=='build'&&h<89.9){SCAF.visible=true;const j=stageAt(h-.1),w=ZIG_ST[j][0]/2+1.4,d=ZIG_ST[j][1]/2+1.4;let c=0;for(let s2=0;s2<4;s2++){const a=s2*Math.PI/2,co=Math.cos(a),sn=Math.sin(a),half=s2%2?d:w,len=s2%2?w:d;for(let u=-len;u<=len&&c<250;u+=4){const x=co*u+sn*half,z=-sn*u+co*(s2%2?w:d);put(SCAF,c++,x,h-1.5+2,z,1,7,1)}}SCAF.count=c;SCAF.instanceMatrix.needsUpdate=true;
   place(WORK,50,q=>{const s2=q%4,a=s2*Math.PI/2,u=(hash(q,1)-.5)*1.6*w+Math.sin(t*.4+q)*2,r=(s2%2?d:w)-3-hash(q,2)*6;return[Math.cos(a)*u+Math.sin(a)*r,h-TU.rag.value*4,-Math.sin(a)*u+Math.cos(a)*r,hash(q,3)*6,1]});swing(WORK,1)}
  if(mode=='ruin')RUB.visible=true}
 CUBE.visible=SQ.visible=ST6.visible=false;STAT.visible=id=='e8';GZ.visible=id=='j7'||id=='j8';
 if(id=='f3'){SQ.visible=true;lineM.opacity=ss(st+.5,st+2,t)}if(id=='f4'){CUBE.visible=true;SQ.visible=true;lineM.opacity=ss(st+.3,st+1.5,t)}if(id=='f5'){ST6.visible=true;lineM.opacity=.55+.45*Math.sin(t*5)}
 if(GZ.visible){const g=id=='j7'?ss(st+2.5,en+1,t)*.35:ss(st-1,st+3,t)*.35+.65;GZ.scale.set(1,Math.max(.001,id=='j7'?g:g),1)}
 // the traveler
 const tv=s[9];if(tv){let[x,y,z,h,pace,dx=0,dz=0]=tv;const u=t-st;x+=dx*Math.max(0,u);z+=dz*Math.max(0,u);if(y===null)y=terr(x,z);else if(y=='st')y=stairY(z);else if(y=='s2')y=s2Y(x);moveTraveler(t,x,y,z,h,pace)}
 // townspeople in the courtyard and on the road (city in normal days)
 if(mode=='full'&&!['e9','f1','h4','h6','h9','i1'].includes(id)){place(TOWN,260,q=>{if(q<120){const lane=q%2?1:-1,o=((t*1.1+q*9.7)%300);return[230+lane*(3+hash(q,2)*4),.06,-500+o*(lane>0?1:-1)+(lane<0?300:0),lane>0?0:Math.PI,1]}const a=hash(q,3)*6.283,r=70+hash(q,4)*90,w=((t*.06+hash(q,5))%1)*6.283*(q%2?1:-1);const x=Math.cos(a+w*.08)*r,z=-20+Math.sin(a+w*.08)*r*.85;return[clamp(x,-175,175),.05,clamp(z,-175,135),a+w*.08+(q%2?Math.PI/2:-Math.PI/2),1]});swing(TOWN,1)}
 // brick makers in the yard and at the kilns
 if(['d1','d4','d5'].includes(id)){place(WORK,40,q=>{const x=YD[0]-14+(q%10)*3+Math.sin(t*.5+q)*1.5,z=YD[1]-12+Math.floor(q/10)*6+Math.cos(t*.4+q);return[x,terrCity(x,z),z,(q%2?1:-1)*Math.PI/2+.3,1]});swing(WORK,1)}
 KL.forEach((p,j)=>kGlow[j].scale.setScalar(3.5+.6*Math.sin(t*7+j)));if(['d4','d5','d1'].includes(id))KL.forEach(([x,z],j)=>smoke(j,x+1.4,terrCity(x,z)+4,z-1,t+j*3,.7,'#8e887e',.6));
 // priests climbing the main stair (e3) and watching the sky on top (e9)
 if(id=='e3'||id=='e2'){place(PRI,20,q=>{const z=92-((u0=>u0)(t-st)*1.0)-q*2.2+ (q%2)*.6,x=(q%2?-1.4:1.4);return[x,stairY(z),z,Math.PI,1]});swing(PRI,1)}
 if(id=='e9'){place(PRI,8,q=>{const a=q/8*6.283;return[Math.cos(a)*8,90,Math.sin(a)*6,a+Math.PI,1]});swing(PRI,.04)}
 // Sennacherib's army and fires
 if(id=='c3'||id=='c4'){place(SOLD,300,q=>{const x=250+(q%20)*2.4-(t-st)*0,zz=-60+Math.floor(q/20)*2.4+(t-st)*1.3;return[x-20,.05,zz,0,1]});swing(SOLD,1);[[-120,-60],[60,-150],[300,240],[-300,300],[180,380],[-40,320]].forEach(([x,z],c)=>{smoke(c,x,terr(x,z)+5,z,t+c*2,1,'#6e6862',1.3);FIRE[c].visible=true;FIRE[c].position.set(x,terr(x,z)+4,z);FIRE[c].scale.setScalar(16+3*Math.sin(t*9+c))})}
 // the exiles from Judah arriving, and leaving again
 if(['h6','h7','h9'].includes(id)){place(EX,140,q=>{const lane=q%4,row=Math.floor(q/4);if(id=='h7'){const x=40+(q%14)*4+hash(q,1)*2,z=60+Math.floor(q/14)*4;return[x,.05,z,Math.PI*1.25,1]}const zz=(id=='h6'?-235+(t-st)*1.1-row*2.4:-590-(t-st)*1.1-row*2.4);return[226+lane*1.6+hash(q,2)*.5,.06,zz,id=='h6'?0:Math.PI,1]});swing(EX,id=='h7'?.04:1)}
 // Alexander's army on the road, then soldiers carrying away the rubble
 if(id=='i1'){place(SOLD,300,q=>{const lane=q%8,row=Math.floor(q/8);return[225+lane*1.4,.06,-420+(t-st)*1.4-row*2,0,1]});place(RIDE,30,q=>{const lane=q%5,row=Math.floor(q/5);return[226+lane*2.2,.06,-330+(t-st)*1.4-row*3.2,0,1]});swing(SOLD,1);swing(RIDE,1)}
 if(['i4','i5','i2'].includes(id)){place(SOLD,160,q=>{const side=q%4,o=((t*1.0+q*7.3)%120),out=Math.floor(q/4)%2;const a=side*Math.PI/2+.3,r=out?50+o:170-o;return[Math.cos(a)*r+(hash(q,1)-.5)*8,.05,Math.sin(a)*r+(hash(q,2)-.5)*8,(out?-a+Math.PI/2:-a-Math.PI/2),1]});swing(SOLD,1)}
 // a few visitors at the pit today
 if(mode=='today'){place(TOUR,8,q=>{const x=TX0-40+q*9+((t*.5+q*3)%6),z=70+hash(q,1)*3;return[x,terrToday(x,z),z,q%2?Math.PI/2:-Math.PI/2,1]});swing(TOUR,1)}
 updateBirds(t,mode=='today'?TX0:0,mode=='today'?40:110,0)}
// ---------- overlay ----------
const CH={b1:['PART 1','THE CITY'],c1:['PART 2','HOW OLD IS IT?'],d1:['PART 3','A MOUNTAIN OF BRICK'],e1:['PART 4','THE CLIMB'],f1:['PART 5','THE CLAY TABLET'],g1:['PART 6','WHAT HERODOTUS HEARD'],h1:['PART 7','BABEL'],i1:['PART 8','ALEXANDER'],j1:['PART 9','TODAY']};
const yr=y=>y<0?(-y)+' BC':'AD '+y;
function hud(t){const s=id=>L[id].start-.3;
 if(t>=s('d6')&&t<s('e1'))return['HEIGHT BUILT',Math.round(kf([[L.d6.start+.3,0],[L.d6.end,33],[L.d7.start,33],[L.d7.end,51],[L.d8.start,51],[L.d8.end,90]],t))+' M'];
 if(t>=s('e1')&&t<s('f1'))return['HEIGHT',Math.round(kf([[L.e1.start,0],[L.e3.end,33],[L.e4.end,33],[L.e5.end,51],[L.e6.start,51],[L.e6.end,69],[L.e7.start,69],[at('e7','ninety')+.1,90]],t))+' M',t>=L.e7.start?'STAGES':null,'7'];
 if(t<s('a3'))return['BABYLON','~600 BC'];
 if(t<s('a5'))return['YEAR','TODAY'];
 if(t<s('b7'))return['BABYLON','~600 BC'];
 if(t<s('c1'))return['BASE','~91 M',t>L.b7.start+3?'EACH SIDE':null,''];
 if(t<s('d1')){const v=kf([[L.c1.start,-1500],[L.c2.end,-1500],[L.c3.start,-689],[L.c4.end,-689],[L.c5.start+2,-680],[L.c5.end,-680],[L.c6.start+1,-625],[L.c6.end,-600],[L.c8.start,-600]],t);return['YEAR',t<L.c3.start?'~1500 BC?':yr(Math.round(v))]}
 if(t<s('d6'))return['YEAR','~600 BC'];
 if(t<s('g1'))return['BASE ~90 M','HEIGHT ~90 M'];
 if(t<s('h1'))return['YEAR','~440 BC'];
 if(t<s('i1')){return['YEAR',t<L.h6.start?'GENESIS 11':t<L.h7.start+1?'597 BC':t<at('h9','538')?'~587 BC':'538 BC']}
 if(t<s('j1')){return['YEAR',t<at('i1','331')?'539 BC':t<at('i5','323')?'331 BC':'323 BC']}
 const v=kf([[L.j1.start,100],[L.j2.start,1800],[at('j2','1913'),1913],[L.j3.start,1913],[L.j3.start+2,1990],[L.j5.start,1990],[L.j5.start+2,2026]],t);return['YEAR',t>=L.j5.start+2?'TODAY':t>=L.j3.start+2?'1990s':t<L.j2.start?'CENTURIES LATER':yr(Math.round(v))]}
const TAGS={a1:['ETEMENANKI',()=>[0,92,0],.6],a3:['WHAT IS LEFT',()=>P_(0,-3,0),.6],b3:['ETEMENANKI',()=>[0,86,0],.6],b6:['ESAGILA · TEMPLE OF MARDUK',()=>[0,20,ESZ-8],.6],b7:['91 M',()=>[0,1,45.5],.6],b1:['EUPHRATES',()=>[RX,0,-200],.6],
 b8:['COURTYARD',()=>[120,1,-120],.6],d1:['MUD BRICKS DRYING',()=>[YD[0],0,YD[1]-4],.6],d3:['MUD-BRICK CORE',()=>[0,30,0],.6],d4:['KILN',()=>[KL[0][0],4,KL[0][1]],.6],d5:['BAKED BRICKS',()=>[STK[0],1.4,STK[1]],.6],
 e1:['SOUTH STAIRS',()=>[0,20,70],.6],e4:['TEMPLE OF MARDUK',()=>[0,16,ESZ-8],.6],e7:['TEMPLE ON TOP',()=>[0,91,0],.6],e8:['93 M',()=>[-150,96,40],.6],f1:['CLAY TABLET',()=>[TB[0]+.15,.85,TB[1]],.6],
 f5:['SIZE MISSING',()=>[0,75,17],.6],f6:['TOP TEMPLE',()=>[0,91,0],.6],g3:['BENCHES',()=>[0,45,44],.6],g4:['COUCH + GOLDEN TABLE',()=>[0,89,-2],.6],h6:['PROCESSIONAL WAY',()=>[230,6,-150],.6],
 i4:['RUBBLE',()=>[70,2,-80],.6],j2:['~91.5 M',()=>P_(0,-3,46),.6],j3:['NEBUCHADNEZZAR II',()=>[SL[0]+.075,STY+1.18,SL[1]+.06],.6],j4:['ETEMENANKI',()=>[SL[0]-.04,STY+1.2,SL[1]+.06],.6],j5:['THE PIT',()=>P_(0,-3,0),.6]};
function graphics(t){const i=shotAt(t),id=SH[i][6];const h=hud(t);counter(h[0],h[1],h[2],h[3]);
 for(const k in CH){const a=L[k].start;chapter(CH[k][0],CH[k][1],fade(t,a,a+3.4,.35,.35))}
 if(t<L.b1.start)chapter('','THE REAL TOWER OF BABEL',fade(t,L.a7.start+.2,L.a7.end+1.0,.4,.4));
 callouts([[L.a1.start,L.a1.end,'~90 M',' OF BRICK'],[L.a3.start,L.a3.end,'TODAY',' A HOLE'],[L.b4.start,L.b4.end,'"HOUSE OF THE FOUNDATION',' OF HEAVEN AND EARTH"'],[L.b5.start,L.b5.end,'ZIGGURAT',' = BUILD HIGH'],
  [L.c2.start,L.c2.end,'STILL',' DEBATED'],[L.c3.start,L.c3.end,'689 BC',' FIRST CLEAR RECORD'],[L.c6.start,L.c6.end,'2 KINGS',' FINISHED IT'],[L.c7.start,L.c7.end,'~100',' YEARS'],
  [L.d3.start,L.d3.end,'MUD CORE',' + BAKED SKIN'],[L.d4.start,L.d4.end,'MILLIONS',' OF BRICKS'],[L.e2.start,L.e2.end,'3',' STAIRWAYS'],[L.e8.start,L.e8.end,'~90 M',' ≈ STATUE OF LIBERTY'],
  [L.f4.start,L.f4.end,'A PERFECT',' CUBE?'],[L.f8.start,L.f8.end,'STILL',' DEBATED'],[L.g2.start,L.g2.end,'8 TOWERS',' (HERODOTUS)'],[L.g6.start,L.g6.end,'7 STAGES',' (THE TABLET)'],
  [L.h5.start,L.h5.end,'BALAL',' = TO CONFUSE'],[L.h6.start,L.h6.end,'597 BC',' JERUSALEM TAKEN'],[L.h8.start,L.h8.end,'STILL',' DEBATED'],[L.h9.start,L.h9.end,'538 BC',' RETURN'],
  [L.i2.start,L.i2.end,'TAKE IT DOWN',' TO REBUILD'],[L.i5.start,L.i5.end,'323 BC',' ALEXANDER DIES'],[L.i6.start,L.i6.end,'NEVER',' REBUILT'],[L.j2.start,L.j2.end,'1913',' EXCAVATED'],[L.j3.start,L.j3.end,'1990s',' A CARVED STONE']],t);
 const tg=TAGS[id];if(tg)tag(tg[0],tg[1](),fade(t,L[id].start+.5,L[id].end+.2),140)}
window.thumb=()=>{const t=L.a1.start+2;update(t,0);C.fov=56;C.updateProjectionMatrix();C.position.set(68,3.6,124);C.lookAt(0,45,0);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);moveTraveler(t,52,0,107,Math.PI*1.2,0);R.render(S,C);X.drawImage(R.domElement,0,0);
 const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(.5,'rgba(4,8,20,0)');g.addColorStop(1,'rgba(4,8,20,.85)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('THE REAL TOWER OF BABEL',960,1000,'800 136px BC',YE,'center',24);return cv.toDataURL('image/jpeg',.94)};
