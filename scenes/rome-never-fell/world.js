// ---------- One Change in History: Rome never falls. One world in metres, x = east, z = south ----------
// ROME around the origin (flat, y 0): Colosseum (0,0), temple (-190,10), Pantheon (-560,180), baths (260,260), city wall r 900, aqueduct from the east along z -300, Via Appia south from the gate (0,900).
// MAP PLAZA (-2600,0): a 126 x 98 m mosaic map of the Mediterranean on the ground, redrawn for each state.
// RAVENNA PALACE (-1500,1500), front faces +z.  LIBRARY (1500,1500) with Livy's 142 books and Hero's steam toy.
// CAPE BON (sea x > 3400): headland (5000,-650), Roman fleet anchored x 5350..6260, z -520..-160, Vandal fire ships come from the east, Carthage (7800,-950).
const hemi=new T.HemisphereLight('#cfe0ff','#7a6a48',.8);S.add(hemi);
C.far=30000;C.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);
const MX=-2600,MZ=0,MW=126,MD=98.4,LON0=-14,LON1=52,LAT0=20,LAT1=60;
const coastZ=x=>-800+40*Math.sin(x*.003)+25*Math.sin(x*.011);
function terr(x,z){let y=1.2*n2(x*.004,z*.004)+.4*n2(x*.03,z*.03)-.6;
 const rr=Math.hypot(x,z);y*=ss(700,1100,rr);
 y+=18*ss(1400,2600,Math.abs(z))*n2(x*.002,z*.002)*ss(-1500,-500,-x+0)*(x<3000?1:0);
 if(Math.hypot(x-MX,z-MZ)<170)y=mix(y,0,ss(170,110,Math.hypot(x-MX,z-MZ)));
 if(Math.hypot(x+1500,z-1460)<150)y=mix(y,0,ss(150,100,Math.hypot(x+1500,z-1460)));
 if(Math.hypot(x-7800,z+1080)<170)y=mix(y,4,ss(170,120,Math.hypot(x-7800,z+1080)));
 if(Math.hypot(x-1500,z-1490)<120)y=mix(y,0,ss(120,80,Math.hypot(x-1500,z-1490)));
 if(x>3000){const cz=coastZ(x);const land=ss(cz+30,cz-30,z);const hd=Math.hypot((x-5000)*.8,z+650);const head=ss(300,60,hd);
  const L2=Math.max(land,head);y=mix(-12,4+3*n2(x*.01,z*.01),L2)*ss(3000,3500,x)+y*(1-ss(3000,3500,x));y+=45*Math.pow(Math.max(0,1-hd/300),1.4)}
 return y}
const GR=ground('dry',0,0,3400,460);const GC=ground('dry',6600,-1100,3000,300);
const SEA=sea(9400,0,-200,12000,14000);{const m=SEA.material;m.uniforms.dm={value:1};m.fragmentShader=m.fragmentShader.replace('uniform float tm,fd;','uniform float tm,fd,dm;').replace('gl_FragColor=vec4(c,1.);','gl_FragColor=vec4(c*dm,1.);');m.needsUpdate=true}
// ---------- helpers ----------
const P3=(x,z,dy=0)=>[x,terr(x,z)+dy,z];
const ML=(lon,lat,dy=0)=>[MX+((lon-LON0)/(LON1-LON0)-.5)*MW,.06+dy,MZ+((LAT1-lat)/(LAT1-LAT0)-.5)*MD];
const brickM=wallM('.62,.36,.22','.74,.46,.30',['1.4','3.2']);
// ---------- ROME ----------
colosseum(0,0);temple(-190,0,10);temple(-420,0,-150);const PAN=pantheon(-560,180);bathhouse(260,260,0);
{const L2=[];for(let gx=-820;gx<=820;gx+=34)for(let gz=-820;gz<=820;gz+=26){const x=gx+(hash(gx,gz)-.5)*6,z=gz+(hash(gz,gx)-.5)*5;const r=Math.hypot(x,z);if(r>850)continue;
 if(Math.hypot(x/1.3,z)<150||Math.hypot(x+190,z-10)<60||Math.hypot(x+420,z+150)<60||Math.hypot(x+560,z-180)<70||Math.hypot(x-260,z-260)<45||Math.abs(x)<9&&z>100||Math.abs(z-60)<7||Math.abs(z+300)<14&&x>300)continue;
 const h=8+hash(x,3)*10*(1-r/1400);L2.push([x,z,22+hash(x,z)*6,h,15+hash(z,x)*4,0])}houses(L2)}
// Aurelian-style city wall with towers, gate in the south
const wallG=(()=>{const P=[];for(let i=0;i<160;i++){const a=i/160*6.2832,a2=(i+1)/160*6.2832,r=900;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(a-Math.PI/2)<.03)continue;const l=2*Math.PI*r/160;
 P.push([new T.BoxGeometry(l*1.02,9,3.6).rotateY(-a-Math.PI/2).translate(x,4.5,z),'#b88a60']);for(let k=0;k<5;k++){const b=a+(k+.5)/5*(a2-a);P.push([new T.BoxGeometry(1.4,1.2,3.8).rotateY(-b-Math.PI/2).translate(Math.cos(b)*r,9.6,Math.sin(b)*r),'#a87a52'])}
 if(i%3==0)P.push([new T.BoxGeometry(7,14,7).rotateY(-a-Math.PI/2).translate(Math.cos(a)*(r+2),7,Math.sin(a)*(r+2)),'#b07f56'])}
 for(const s of[-1,1])P.push([new T.CylinderGeometry(5,5.4,17,14).translate(s*16,8.5,900),'#c29a6c']);P.push([new T.BoxGeometry(26,5,5).translate(0,13,900),'#c29a6c']);return merge(P)})();
mesh(wallG,vcM,0,0,0);
// aqueduct: arches on piers from the east hills into the city, water channel on top
const AQ=archWall(330,2600,95,-4,13,23,4,4,trav);AQ.position.z=-300;sc(mesh(box,LM('#8f8578'),1465,23.6,-300),2270,1.2,3);
// Via Appia: stone road, milestones, cypresses and tombs
{const g=new T.PlaneGeometry(8,1700,1,40);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){p.setY(i,terr(p.getX(i),p.getZ(i)+1750)+.08)}g.translate(0,0,1750);g.computeVertexNormals();
 const m=mat({color:'#fff'},`vec2 q=vec2(wp.x*1.3+.5*mod(floor(wp.z*1.6),2.),wp.z*1.6);vec2 f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));diffuseColor.rgb=vec3(.42,.40,.38)*(.8+.3*h21(floor(q)))*mix(.55,1.,smoothstep(.02,.14,e));`);mesh(g,m,0,0,0).castShadow=false}
const mileG=merge([[cyl(.34,.38,1.7,0,.85,0,14),'#cfc6b2'],[new T.BoxGeometry(.9,.25,.9).translate(0,.12,0),'#b8ae98'],[cyl(.36,.36,.08,0,1.3,0,14),'#9a907c']]);
const MILES=[];for(let i=0;i<12;i++)MILES.push([5.6,terr(5.6,960+i*148),960+i*148,1,1,1,0]);inst(mileG,vcM,MILES);
{const cl=[];for(let i=0;i<180;i++){const z=950+hash(i,61)*1550,s=hash(i,62)>.5?1:-1,x=s*(7+hash(i,63)*5);cl.push([x,terr(x,z),z,1,1+hash(i,64)*.5,1,0])}inst(cyp,vcM,cl)}
{const tb=[];for(let i=0;i<14;i++){const z=1050+i*105,s=i%2?1:-1;tb.push([s*16,terr(s*16,z)+3,z,6,6,6,0])}inst(new T.CylinderGeometry(.5,.55,1,20),trav,tb)}
const CARTS=[0,1,2].map(i=>{const g=new T.Group();mesh(cartG,vcM,0,0,0,g);const d=mesh(donkeyG,vcM,0,0,2.2,g);S.add(g);return g});
// people of Rome: walkers on the streets
const TOGA=['#e9e2d0','#c9b48f','#8f3324','#5a6e8a','#b5803a','#d8cfbf','#7a2b20'];
crowd(person('#fff',true),walkers(700,-700,700,-700,700,11,(x,z)=>{const gz=Math.round(z/26)*26;return terr(x,gz)}).map(p=>{p[2]=Math.round((p[2]+820)/26)*26-820+13;p[3]=Math.PI/2*(hash(p[0],2)>.5?1:-1);return p}).filter(p=>Math.hypot(p[0]/1.3,p[2])>150),TOGA);
const ROMC=crowds[crowds.length-1][0];
// market stalls with amphorae and pottery (new): awning on posts, counter, jars
const STALLS=[];{const cols=['#c8392b','#e0b03c','#2e6fa8','#e9e2d0','#3f7a2e'];for(let i=0;i<14;i++){const x=-300+i*9,z=62;const m=mesh(stallG(cols[i%5]),vcM,x,0,z+(i%2?4:-4));m.rotation.y=i%2?Math.PI:0;STALLS.push(m)}
 const am=[];for(let i=0;i<60;i++){const x=-305+hash(i,71)*130,z=58+hash(i,72)*8;am.push([x,0,z,1,1,1,hash(i,73)*6])}STALLS.push(inst(amphoraG,vcM,am))}
// ---------- the mosaic map (new): a canvas map of the Mediterranean in many states ----------
const MCW=2048,MCH=1600,mapC=document.createElement('canvas');mapC.width=MCW;mapC.height=MCH;const mx=mapC.getContext('2d');
const mapT=new T.CanvasTexture(mapC);mapT.colorSpace=T.SRGBColorSpace;mapT.anisotropy=8;
const PX=(lon,lat)=>[(lon-LON0)/(LON1-LON0)*MCW,(LAT1-lat)/(LAT1-LAT0)*MCH];
const landPath=()=>{const p=new Path2D();for(const r of LANDP){for(let i=0;i<r.length;i+=2){const[a,b]=PX(r[i],r[i+1]);i?p.lineTo(a,b):p.moveTo(a,b)}p.closePath()}return p};const LANDPATH=landPath();
const poly=pts=>{const p=new Path2D();pts.forEach(([a,b],i)=>{const[x,y]=PX(a,b);i?p.lineTo(x,y):p.moveTo(x,y)});p.closePath();return p};
const EMP117=poly([[-10,36],[-10,44],[-5,48.5],[-6,50],[-5.8,55.1],[-1.6,55.1],[2,52],[4.5,52],[6.5,51.5],[7.5,50.3],[8.7,50.4],[9.6,49],[11,48.9],[13.5,48.6],[16.5,48.2],[18.8,47.8],[21,47.6],[23,48],[25.5,47.8],[27,46],[28.2,45.4],[29.7,45.2],[30.5,44],[35,43.2],[41.5,41.6],[43,40.8],[46,40.2],[48,38.5],[48.6,30],[47,29.5],[42,31],[38,30],[35,28],[34.4,27.6],[35.5,24],[33,22.7],[31,22.7],[30,24],[29,29],[25,30.6],[20,30.5],[19,30.2],[15,31],[10,32],[9,33.5],[8,34.2],[5,34.5],[2,35],[-1,35],[-4,34.5],[-6.5,33.8],[-7,34.5],[-10,35.5]]);
const EMP395=poly([[-10,36],[-10,44],[-5,48.5],[-6,50],[-5.8,55.1],[-1.6,55.1],[2,52],[4.5,52],[6.5,51.5],[7.5,50.3],[8.2,49],[7.7,47.6],[9.6,47.6],[13.5,48.6],[16.5,48.2],[18.8,47.8],[19.2,45.5],[22.5,44.6],[25,43.7],[28,44],[29.7,45.2],[30.5,44],[35,43.2],[41.5,41.6],[42.5,40.2],[41,38],[40,36.5],[39,34],[36.5,30],[35,28],[34.4,27.6],[35.5,24],[33,22.7],[31,22.7],[30,24],[29,29],[25,30.6],[20,30.5],[19,30.2],[15,31],[10,32],[9,33.5],[8,34.2],[5,34.5],[2,35],[-1,35],[-4,34.5],[-6.5,33.8],[-7,34.5],[-10,35.5]]);
const WESTHALF=poly([[-20,20],[19.5,20],[19.5,40],[19.3,42.2],[19.6,45.3],[19.6,62],[-20,62]]),EASTHALF=poly([[19.5,20],[60,20],[60,62],[19.6,62],[19.6,45.3],[19.3,42.2],[19.5,40]]);
const VANDAL=poly([[2.5,37.2],[7,37.4],[9.5,37.6],[11.5,37.3],[11.8,34],[13,32.6],[11,32],[9,33],[6,34.3],[2.5,35]]);
const WEST468=poly([[6.6,43.7],[6.8,46.3],[9.5,46.8],[12,47.2],[13.8,46.6],[15.6,46.2],[17.5,45.3],[19.5,43.2],[19.5,41.6],[18.6,39.8],[16.3,37.6],[12,37.4],[11.6,38.4],[15.7,38.6],[8,43.6]]);
const WHATIF=poly([[6.6,43.7],[6.8,46.3],[9.5,46.8],[12,47.2],[13.8,46.6],[15.6,46.2],[17.5,45.3],[19.5,43.2],[19.5,41.6],[18.6,39.8],[16.3,37.6],[13.5,36],[12.5,33],[13,32.6],[11,32],[9,33],[6,34.3],[2.5,35],[-1,35.5],[-1,37],[2.5,37.2],[7,37.4],[9.5,38],[8,40],[8,43.6]]);
const LANGS=[['PORTUG.',[[-9.8,36.8],[-6.6,36.8],[-6.6,42.2],[-9.8,42.2]],'#2e8b57',-8.6,38.2],['SPANISH',[[-6.6,35.8],[3.5,35.8],[3.5,43.9],[-6.6,43.9]],'#e0a030',-3.6,40.2],['FRENCH',[[-5,43.4],[7.8,43.4],[7.8,51.3],[-5,51.3]],'#3a6fc0',2.2,47],['ITALIAN',[[7,36.5],[18.8,36.5],[18.8,47.1],[7,47.1]],'#c8392b',12.6,42.6],['ROMANIAN',[[20.4,43.6],[29.8,43.6],[29.8,48.3],[20.4,48.3]],'#8a4fc0',25,45.9]];
const CITY=[['ROMA',12.5,41.9],['CONSTANTINOPLE',29,41],['CARTHAGE',10.3,36.85],['RAVENNA',12.2,44.4],['ALEXANDRIA',29.9,31.2]];
const rivalSeeds=Array.from({length:26},(_,i)=>[-9+hash(i,81)*38,37+hash(i,82)*20]);
let rivalImg=null;
function mtext(s,lon,lat,px,col='#fff',al='center',bold=800){const[x,y]=PX(lon,lat);mx.font=`${bold} ${px}px BC`;mx.textAlign=al;mx.lineJoin='round';mx.lineWidth=px*.16;mx.strokeStyle='rgba(20,14,8,.85)';mx.strokeText(s,x,y);mx.fillStyle=col;mx.fillText(s,x,y)}
function arrow(pts,col,w=14,dash=null){mx.save();mx.strokeStyle=col;mx.lineWidth=w;mx.lineCap='round';if(dash)mx.setLineDash(dash);mx.beginPath();pts.forEach(([a,b],i)=>{const[x,y]=PX(a,b);i?mx.lineTo(x,y):mx.moveTo(x,y)});mx.stroke();mx.setLineDash([]);const n=pts.length;const[x1,y1]=PX(...pts[n-1]),[x0,y0]=PX(...pts[n-2]);const a=Math.atan2(y1-y0,x1-x0);mx.fillStyle=col;mx.beginPath();mx.moveTo(x1+Math.cos(a)*w*2.2,y1+Math.sin(a)*w*2.2);mx.lineTo(x1+Math.cos(a+2.3)*w*2.6,y1+Math.sin(a+2.3)*w*2.6);mx.lineTo(x1+Math.cos(a-2.3)*w*2.6,y1+Math.sin(a-2.3)*w*2.6);mx.fill();mx.restore()}
function fillIn(path,col,alpha=.78,hatch=false){mx.save();mx.clip(LANDPATH);mx.clip(path);mx.globalAlpha=alpha;mx.fillStyle=col;mx.fillRect(0,0,MCW,MCH);if(hatch){mx.globalAlpha=.35;mx.strokeStyle='#fff7d0';mx.lineWidth=6;for(let k=-MCH;k<MCW;k+=34){mx.beginPath();mx.moveTo(k,0);mx.lineTo(k+MCH,MCH);mx.stroke()}}mx.restore()}
function edge(path,col,w=7){mx.save();mx.clip(LANDPATH);mx.strokeStyle=col;mx.lineWidth=w;mx.stroke(path);mx.restore()}
let mapState='';
function drawMap(st){if(st==mapState)return;mapState=st;
 // sea and land as mosaic tesserae
 mx.fillStyle='#2b5f80';mx.fillRect(0,0,MCW,MCH);for(let i=0;i<4000;i++){mx.fillStyle=`rgba(${120+hash(i,1)*60|0},${170+hash(i,2)*40|0},${200+hash(i,3)*40|0},.12)`;mx.fillRect(hash(i,4)*MCW,hash(i,5)*MCH,8+hash(i,6)*16,8+hash(i,7)*16)}
 mx.save();mx.fillStyle='#d8c49a';mx.fill(LANDPATH);mx.clip(LANDPATH);for(let i=0;i<5000;i++){mx.fillStyle=`rgba(${150+hash(i,8)*60|0},${130+hash(i,9)*50|0},${80+hash(i,10)*40|0},.22)`;mx.fillRect(hash(i,11)*MCW,hash(i,12)*MCH,10+hash(i,13)*18,10+hash(i,14)*18)}mx.restore();
 mx.save();mx.strokeStyle='rgba(60,40,20,.7)';mx.lineWidth=3;mx.stroke(LANDPATH);mx.restore();
 const RED='#b3261e',PUR='#6a3aa0',GRN='#4f7a2a',GOLD='#ffd23a';
 if(st=='peak'){fillIn(EMP117,RED);edge(EMP117,GOLD,6);mtext('ROMAN EMPIRE · AD 117',18,52.5,78,GOLD)}
 if(st=='trade'){fillIn(EMP117,RED,.6);arrow([[30.5,31.5],[24,34],[16,37.5],[12.4,41.6]],'#ffe9a0',12,[30,18]);arrow([[10.4,37.2],[11.5,39.5],[12.3,41.6]],'#ffe9a0',12,[30,18]);arrow([[-5,37],[1,38.5],[8,40],[12.1,41.7]],'#ffe9a0',12,[30,18]);arrow([[3,44.5],[8,43.5],[12,42]],'#ffe9a0',12,[30,18]);
  mtext('GRAIN',27,34.2,58,'#fff');mtext('GRAIN',8,38.6,58,'#fff');mtext('OIL',-3.5,38.4,58,'#fff');mtext('WINE',2.4,45.3,58,'#fff')}
 if(st=='split'||st=='vandal'||st=='sack'){fillIn(EMP395,RED,.75);mx.save();mx.clip(EASTHALF);fillIn(EMP395,PUR,.85);mx.restore();arrow([[19.5,31],[19.5,40],[19.3,42.2],[19.6,45.3],[19.6,47.2]],GOLD,9,[24,16]);
  mtext('WEST',4,44.2,90,'#fff');mtext('EAST',33,38.6,90,'#fff')}
 if(st=='vandal'||st=='sack'){fillIn(VANDAL,GRN,.95,true);mtext('VANDALS',6.5,33.4,62,'#e6ffb0');arrow([[-5.6,36.6],[-5.3,35.6],[-2,35.1]],'#e6ffb0',12);if(st=='sack')arrow([[10.6,37.4],[11.5,39.8],[12.2,41.5]],'#e6ffb0',14)}
 if(st=='fleet'){fillIn(EMP395,'#8c7f6a',.5);mx.save();mx.clip(EASTHALF);fillIn(EMP395,PUR,.85);mx.restore();fillIn(WEST468,RED,.85);fillIn(VANDAL,GRN,.95,true);arrow([[28.8,40.6],[25,37.2],[19,36],[13.5,37.6],[11.4,37.15]],GOLD,14,[34,16]);mtext('468 FLEET',20.5,34.6,70,GOLD);mtext('WEST',12.6,45.2,60,'#fff');mtext('EAST',33,38.6,90,'#fff')}
 if(st=='west476'||st=='east1453'||st=='rhomaioi'){fillIn(EMP395,'#8c7f6a',.45);mx.save();mx.clip(EASTHALF);fillIn(EMP395,PUR,.9);mx.restore();mtext('NO EMPEROR IN THE WEST',6,47,64,'#fff');
  if(st!='west476')mtext('EAST: UNTIL 1453',33,37.6,84,GOLD);if(st=='rhomaioi')mtext('"RHOMAIOI" = ROMANS',33,35,64,'#fff')}
 if(st=='whatif'||st=='bigone'){fillIn(EMP395,'#8c7f6a',.4);mx.save();mx.clip(EASTHALF);fillIn(EMP395,PUR,.85);mx.restore();fillIn(WHATIF,RED,.9);edge(WHATIF,GOLD,8);mtext('WEST',12.6,45.2,60,'#fff');mtext('EAST',33,38.6,90,'#fff');mtext('IMAGINED',3,30.5,70,GOLD);
  if(st=='bigone'){fillIn(EMP395,RED,.9);mx.fillStyle='rgba(0,0,0,0)';mtext('ONE GIANT EMPIRE?',14,53,84,GOLD)}}
 if(st=='langs'||st=='latin'){fillIn(EMP395,'#8c7f6a',.25);for(const[nm,pp,c,lo,la]of LANGS){fillIn(poly(pp),st=='latin'?RED:c,.85);mtext(st=='latin'?'LATIN':nm,lo,la,st=='latin'?64:58,'#fff')}if(st=='latin')mtext('IMAGINED',3,30.5,70,GOLD)}
 if(st=='rivals'||st=='scholars'){if(!rivalImg){const W=MCW/4|0,H=MCH/4|0,id=mx.createImageData(W,H);const cols=rivalSeeds.map((_,i)=>[90+hash(i,83)*150|0,70+hash(i,84)*140|0,60+hash(i,85)*150|0]);
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){const lon=LON0+x/W*(LON1-LON0),lat=LAT1-y/H*(LAT1-LAT0);let b=0,bd=1e9;rivalSeeds.forEach(([a,c],i)=>{const d=(a-lon)**2*.6+(c-lat)**2;if(d<bd){bd=d;b=i}});const k=(y*W+x)*4;const on=lon<30&&lat>35.5;const cc=cols[b];id.data[k]=cc[0];id.data[k+1]=cc[1];id.data[k+2]=cc[2];id.data[k+3]=on?210:0}
   const c2=document.createElement('canvas');c2.width=W;c2.height=H;c2.getContext('2d').putImageData(id,0,0);rivalImg=c2}
  mx.save();mx.clip(LANDPATH);mx.imageSmoothingEnabled=false;mx.drawImage(rivalImg,0,0,MCW,MCH);mx.restore();mx.save();mx.strokeStyle='rgba(30,20,10,.5)';mx.lineWidth=3;mx.stroke(LANDPATH);mx.restore();
  if(st=='rivals')mtext('MANY RIVAL STATES',8,56.5,80,GOLD);else{arrow([[28.8,40.8],[24,39.5],[19,40.8],[13,43.2],[11.3,43.7]],GOLD,16);mtext('GREEK SCHOLARS → ITALY',20,37,62,GOLD)}}
 for(const[nm,lo,la]of CITY){const[x,y]=PX(lo,la);mx.fillStyle='#ffd23a';mx.beginPath();mx.arc(x,y,12,0,7);mx.fill();mx.strokeStyle='#2a1a0a';mx.lineWidth=4;mx.stroke();if(st=='langs'||st=='latin'||st=='rivals'||st=='scholars')continue;mtext(nm,lo+(nm=='ROMA'?-.4:0),la+1.1,40,'#fff')}
 mapT.needsUpdate=true}
{const g=new T.PlaneGeometry(MW,MD);g.rotateX(-Math.PI/2);const m=mesh(g,new T.MeshLambertMaterial({map:mapT}),MX,.06,MZ);m.castShadow=false;m.receiveShadow=true;
 const P=[[new T.BoxGeometry(MW+3,.5,1.5).translate(0,.25,-MD/2-.75),'#e9e2d0'],[new T.BoxGeometry(MW+3,.5,1.5).translate(0,.25,MD/2+.75),'#e9e2d0'],[new T.BoxGeometry(1.5,.5,MD).translate(-MW/2-.75,.25,0),'#e9e2d0'],[new T.BoxGeometry(1.5,.5,MD).translate(MW/2+.75,.25,0),'#e9e2d0'],[new T.BoxGeometry(MW+40,.04,MD+40).translate(0,.02,0),'#bdb3a0']];
 for(let i=0;i<10;i++)for(const s of[-1,1])P.push([cyl(.6,.7,7,-MW/2-10+i*(MW+20)/9,3.5,s*(MD/2+12),14),'#ece6d6'],[new T.BoxGeometry(1.6,.5,1.6).translate(-MW/2-10+i*(MW+20)/9,7.2,s*(MD/2+12)),'#ece6d6']);mesh(merge(P),vcM,MX,0,MZ)}
const PINS=CITY.map(([n,lo,la])=>{const p=ML(lo,la);const m=mesh(merge([[new T.ConeGeometry(.5,1.8,10).rotateX(Math.PI).translate(0,.9,0),'#ffd23a'],[new T.SphereGeometry(.55,10,8).translate(0,2,0),'#ffe27a']]),vcM,...p);return m});
// ---------- RAVENNA palace (new): brick front with an arcade, mosaic gold band, tiled roof, courtyard ----------
const RV=[-1500,1460];
{const g=new T.Group();g.position.set(RV[0],0,RV[1]);S.add(g);const aw=archWall(-34,34,11,0,6,13,1.6,2,brickM);g.add(aw);aw.position.set(0,0,0);
 const P=[[new T.BoxGeometry(70,15,14).translate(0,7.5,-8.2),'#a8603e'],[new T.BoxGeometry(70.4,1.2,2.4).translate(0,13.6,0),'#e0b03c'],[new T.BoxGeometry(22,8,2.4).translate(0,17.4,0),'#a8603e'],[new T.BoxGeometry(22.4,.8,2.6).translate(0,21.6,0),'#e0b03c'],[new T.BoxGeometry(60,.5,30).translate(0,.25,14),'#cfc3aa']];
 for(let i=0;i<4;i++)P.push([new T.BoxGeometry(16-i*1.5,.35,1.2).translate(0,.5+i*.35,1.6+(3-i)*1.2),'#e9e2d0']);
 for(let i=0;i<10;i++)P.push([new T.BoxGeometry(1.2,2.2,.3).translate(-27+i*6,10.4,1.05),'#2a1e16'],[new T.BoxGeometry(1.4,.3,.35).translate(-27+i*6,11.6,1.08),'#e0b03c']);
 mesh(merge(P),vcM,0,0,0,g);const rf=mesh(prism(),roofM,0,15+1.6,-8.2,g);rf.scale.set(72,3.2,16);rf.material=roofM;
 const r2=mesh(prism(),roofM,0,22+1.4,0,g);r2.scale.set(23,2.8,3);mesh(new T.CylinderGeometry(.6,.6,.3,24).rotateX(Math.PI/2),gold,0,17.6,1.3,g)}
const persons=(n,cols,long=true)=>Array.from({length:n},(_,i)=>{const o=mesh(person(cols[i%cols.length],long),vcM);o.castShadow=true;return o});
const SOLD=persons(46,['#6b4a30','#5a5a52','#7a2b20','#4a4a40','#8a6a48'],false);
const ODO=mesh(person('#2f5a3a',true),vcM);ODO.scale.setScalar(1.06);
const BOY=mesh(person('#5b1a6e',true),vcM);BOY.scale.setScalar(.88);
const ATT=persons(3,['#e9e2d0','#c9b48f'],true);
const ROBE=mesh(merge([[new T.BoxGeometry(.9,.5,.6).translate(0,.25,0),'#5a3820'],[new T.BoxGeometry(.8,.18,.5).translate(0,.58,0),'#6a1f7e'],[new T.TorusGeometry(.2,.05,6,14).rotateX(Math.PI/2).translate(0,.72,0),'#e0b03c']]),vcM);
const RIDER=mesh(horseG,vcM);const RCART=new T.Group();mesh(cartG,vcM,0,0,0,RCART);mesh(donkeyG,vcM,0,0,2.2,RCART);const RBOY=mesh(person('#5b1a6e',true),vcM,0,.9,-.3,RCART);RBOY.scale.setScalar(.85);S.add(RCART);
const RVP=(f,s,dy=0)=>[RV[0]+s,terr(RV[0]+s,RV[1]+f)+dy,RV[1]+f];
// ---------- LIBRARY with Livy's 142 books and Hero's steam toy ----------
const LB=[1500,1500];libraryHall(LB[0],LB[1],0,1.6);
const [SCR,SCE]=scrollShelves([-10,-6,-2,2,6,10].map(x=>[LB[0]+x,LB[1]-12.9,0]),1.6,6,4,1,5);
const LOSTO=SCE.map((_,i)=>i).sort((a,b)=>hash(a,91)-hash(b,91));const keep=new Set(LOSTO.slice(0,35));
const AEO=aeolipile();S.add(AEO);AEO.position.set(LB[0]+8,1.6+.9,LB[1]-4);sc(mesh(box,wood,LB[0]+8,1.6+.45,LB[1]-4),1.4,.9,1);AEO.scale.setScalar(1.3);
const LBP=(x,z,y)=>[LB[0]+x,1.6+y,LB[1]+z];
function setScrolls(f,glow){SCE.forEach((p,i)=>{if(i>=142){put(SCR,i,0,-50,0,0,0,0);return}const lost=!keep.has(i)?ss(0,1,f*1.15-LOSTO.indexOf(i)/SCE.length*.15):0;const k=p[3]*(1-lost);put(SCR,i,p[0],p[1],p[2],k,k,1-lost,p[6],0);SCR.setColorAt(i,CO.set(p[8]).multiplyScalar(glow&&!keep.has(i)?1.35:1))});SCR.instanceMatrix.needsUpdate=true;SCR.instanceColor.needsUpdate=true}
// ---------- CAPE BON, the fleet, Carthage ----------
const HD=[5000,-650];
const fleetL=[];for(let i=0;i<14;i++)for(let j=0;j<7;j++){const x=5350+i*70+(hash(i,j)-.5)*20,z=-520+j*60+(hash(j,i)-.5)*16;fleetL.push([x,-.2,z,1,1,1,Math.PI/2+.25+(hash(i+j,3)-.5)*.3])}
const FLEET=inst(galleyG,vcM,fleetL);
const FSAIL=inst(new T.CylinderGeometry(.35,.35,9,6).rotateX(Math.PI/2),LM('#e9dcc0'),fleetL.map(p=>[p[0],7.6,p[2],1,1,1,p[6]]));
const burnIdx=fleetL.map((p,i)=>i).filter(i=>fleetL[i][0]>6020&&hash(i,5)>.25);
function setFleet(burnt){fleetL.forEach((p,i)=>{const b=burnIdx.includes(i)?burnt:0;const q=hash(i,7);put(FLEET,i,p[0],p[1]-b*(1.5+q*2),p[2],1,1,1,p[6],b*(.15+q*.2));put(FSAIL,i,p[0],7.6-b*9,p[2],1,1,1,p[6])});FLEET.instanceMatrix.needsUpdate=true;FSAIL.instanceMatrix.needsUpdate=true}
// Vandal fire ship (new): an old hull piled with brushwood, pitch barrels and dry reed bundles, no crew
const FSG=fireShipG();const FIRESHIPS=[0,1,2,3,4,5,6,7].map(i=>{const b=ship('#6a5a48');b.scale.setScalar(.75);mesh(FSG,vcM,0,0,0,b);return b});
const FSL=FIRESHIPS.map((_,i)=>[(hash(i,21)-.5)*80,-430+i*42+(hash(i,22)-.5)*14]);
// fire and smoke (new): pools of glowing sprites; emitters are [x,y,z,size]
const flameMat=new T.SpriteMaterial({map:glowT,color:'#ff7a20',blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false,toneMapped:false});
const smokeMat=new T.SpriteMaterial({map:puffT,color:'#2e2824',depthWrite:false,transparent:true,opacity:.55});
const FL=[],SM=[];for(let i=0;i<700;i++){const s=new T.Sprite(flameMat.clone());s.visible=false;S.add(s);FL.push(s)}for(let i=0;i<360;i++){const s=new T.Sprite(smokeMat.clone());s.visible=false;S.add(s);SM.push(s)}
const HL=[];for(let i=0;i<60;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff6a18',blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false,toneMapped:false}));s.visible=false;S.add(s);HL.push(s)}
const fireLight=new T.PointLight('#ff8a3a',0,900,1);S.add(fireLight);
function fires(t,em,wind=[-1,0],k=1){let a=0,b=0,h=0,cx=0,cy=0,cz=0;for(const[x,y,z,s]of em){cx+=x;cy+=y;cz+=z;const nf=Math.round(18*s);if(h<HL.length){const o=HL[h++];o.visible=true;o.position.set(x,y+4*s,z);o.scale.setScalar(26*s*(.9+.1*Math.sin(t*7+h)));o.material.opacity=.32*k}for(let j=0;j<nf&&a<FL.length;j++){const o=FL[a++];const u=(t*(.9+hash(j,a)*.5)+hash(a,3))%1;o.visible=true;
  o.position.set(x+(hash(a,4)-.5)*3.6*s+wind[0]*u*3*s,y+u*7*s,z+(hash(a,5)-.5)*3.6*s+wind[1]*u*3*s);const sz=(3.4-2.6*u)*s*2.3*(.8+.4*Math.sin(t*9+a));o.scale.set(sz,sz*1.5,1);o.material.opacity=(1-u)*.95*k;o.material.color.setHSL(.02+.08*(1-u),1,.5)}
  const ns=Math.round(9*s);for(let j=0;j<ns&&b<SM.length;j++){const o=SM[b++];const u=(t*.12+hash(b,6))%1;o.visible=true;o.position.set(x+wind[0]*u*60*s+(hash(b,7)-.5)*6,y+6*s+u*40*s,z+wind[1]*u*60*s+(hash(b,8)-.5)*6);const sz=(5+u*22)*s;o.scale.set(sz,sz,1);o.material.opacity=.5*Math.sin(Math.PI*u)*k}}
 for(;a<FL.length;a++)FL[a].visible=false;for(;h<HL.length;h++)HL[h].visible=false;for(;b<SM.length;b++)SM[b].visible=false;const n=em.length||1;fireLight.position.set(cx/n,cy/n+30,cz/n);fireLight.intensity=em.length?28*k:0}
// wind pennant (new): a long cloth streamer on a pole that shows which way the wind blows
const PEN=pennant(12);PEN.position.set(...P3(5036.5,-583,0));const PEN2=pennant(14,'#e0b03c');PEN2.position.set(6260,1.5,-340);
// Carthage on its shore: houses, a sea wall, the round war harbour (new) with an island tower
const CA=[7800,-960];
{const L2=[];for(let i=0;i<220;i++){const x=CA[0]-420+hash(i,31)*840,z=CA[1]-80-hash(i,32)*360;if(Math.hypot(x-CA[0],z-CA[1]+120)<110||Math.abs(x-CA[0])<14)continue;L2.push([x,z,10+hash(i,33)*8,6+hash(i,34)*7,9+hash(i,35)*5,hash(i,36)*.3])}houses(L2)}
{const P=[];for(let i=0;i<64;i++){const a=i/64*6.2832;if(Math.abs(a-Math.PI*1.5)<.12)continue;P.push([new T.BoxGeometry(11,5,4).rotateY(-a+Math.PI/2).translate(CA[0]+Math.cos(a)*95,1.5,CA[1]-120+Math.sin(a)*95),'#d8c7a4'])}
 P.push([cyl(32,34,3,CA[0],1.2,CA[1]-120,32),'#cdb892'],[cyl(7,7.4,16,CA[0],9,CA[1]-120,20),'#e3d3b0'],[new T.ConeGeometry(8,5,20).translate(CA[0],19.5,CA[1]-120),'#b4583a']);
 for(let i=0;i<30;i++)P.push([new T.BoxGeometry(14,8,4).translate(CA[0]-420+i*28,4,CA[1]+(i%2)*2-20+40*0),'#cdb892']);mesh(merge(P),vcM,0,4,0)}
const CPOOL=(()=>{const g=new T.CircleGeometry(92,48);g.rotateX(-Math.PI/2);return mesh(g,LM('#2b5f80'),CA[0],4.4,CA[1]-120)})();
const MERCH=[0,1,2,3,4].map(i=>{const b=ship(['#f1e7d0','#e9d6b0','#f4efe2'][i%3]);return b});
const VANS=persons(40,['#4f7a2a','#6b4a30','#5a5a52','#3f5c22'],false);
// ---------- environments ----------
const DM={night:.3,dusk:.8,gloom:.7,dawn:.8,gold:.92,day:1};
const ENV={day:{sun:[-.5,.55,.62],si:4.1,sc:'#fff1da',hi:.85,hc:'#cfe0ff',ex:1.0,fog:.00022,fc:'#c9d6e2'},
 gold:{sun:[-.75,.22,.5],si:3.6,sc:'#ffcf94',hi:.7,hc:'#ffe0c0',ex:.98,fog:.00026,fc:'#ecd2b0'},
 dusk:{sun:[.7,.1,.6],si:2.7,sc:'#ff9a5a',hi:.6,hc:'#d8a8a8',ex:.92,fog:.0003,fc:'#d9a07c'},
 night:{sun:[.4,.35,-.8],si:1.2,sc:'#9ab0ff',hi:.5,hc:'#5a6aa0',ex:1.05,fog:.00035,fc:'#182446'},
 gloom:{sun:[-.4,.4,.7],si:.9,sc:'#c8c4bc',hi:.75,hc:'#a8acb4',ex:.9,fog:.0032,fc:'#8a8c90'},
 dawn:{sun:[-.8,.12,-.4],si:2.8,sc:'#ffb888',hi:.65,hc:'#c8b8d8',ex:.95,fog:.0003,fc:'#d8b8a8'}};
const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:4500},(_,i)=>{const a=hash(i,1)*6.28,b=Math.acos(hash(i,2)*.95),r=9000;return i%3==0?Math.sin(b)*Math.cos(a)*r:i%3==1?Math.cos(b)*r:Math.sin(b)*Math.sin(a)*r}),3)),new T.PointsMaterial({color:'#dfe8ff',size:1.6,sizeAttenuation:false,fog:false}));S.add(stars);
const moon=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#f2f0ff',fog:false,depthWrite:false}));moon.scale.setScalar(380);S.add(moon);
function setEnv(k){const e=ENV[k];SEA.material.uniforms.dm.value=DM[k];stars.visible=moon.visible=k=='night';S.userData.sky.visible=k!='night'&&k!='gloom';S.background=k=='night'?new T.Color('#142046'):k=='gloom'?new T.Color('#8a8c90'):null;sunD.set(...e.sun).normalize();sun.intensity=e.si;sun.color.set(e.sc);hemi.intensity=e.hi;hemi.color.set(e.hc);R.toneMappingExposure=e.ex;S.fog.density=e.fog;S.fog.color.set(e.fc);FOG.set(e.fc);
 stars.position.copy(C.position);moon.position.copy(C.position).add(new T.Vector3(.4,.35,-.8).normalize().multiplyScalar(8000))}
// ---------- shots: one per line ----------
const CP=(x,z,dy)=>[x,Math.max(terr(x,z),0)+dy,z];
const TV=[5032,-578],TVY=terr(5032,-578),FLC=[5900,-330];const tdir=[FLC[0]-TV[0],FLC[1]-TV[1]],tl=Math.hypot(...tdir);const TD=[tdir[0]/tl,tdir[1]/tl],TH=Math.atan2(TD[0],TD[1]);
const BH=(back,side,up)=>[TV[0]-TD[0]*back-TD[1]*side,TVY+up,TV[1]-TD[1]*back+TD[0]*side];
const SP={
a1:['night',BH(30,4,4.5),[5980,6,-330],BH(24,3,4),[6020,6,-330]],a2:['night',[6420,14,-120],[6150,2,-360],[6360,11,-170],[6100,3,-380]],a3:['dusk',RVP(70,-30,9),RVP(0,0,6),RVP(48,-14,5),RVP(2,0,3)],
a4:['dusk',[260,160,620],[0,20,0],[200,120,480],[0,20,0]],a5:['night',BH(-4,3.5,2),[TV[0],TVY+1.6,TV[1]],BH(-3.2,2,1.9),[TV[0],TVY+1.6,TV[1]]],a6:['dawn',[-1300,480,900],[0,0,0],[-900,360,700],[0,0,0]],
b1:['gold',[700,330,900],[0,0,0],[520,240,700],[0,10,0]],b2:['day',[MX-10,120,MZ+80],ML(16,40),[MX-6,95,MZ+62],ML(14,41)],b3:['day',[MX+40,60,MZ+40],ML(14,41),[MX+30,48,MZ+30],ML(12,42)],
b4:['gold',[-120,90,420],[0,10,0],[-60,60,300],[0,20,0]],b5:['day',[640,34,-230],[420,16,-300],[580,30,-215],[340,16,-300]],b6:['day',[-380,45,330],[-560,15,180],[-300,40,260],[-150,10,40]],
b7:['day',[0,7,1200],[0,2,1600],[0,6,1340],[0,2,1800]],b8:['day',[MX-30,85,MZ+60],ML(14,38),[MX-20,70,MZ+48],ML(14,38)],b9:['gold',[24,6,1050],[0,1.5,1110],[16,4,1130],[0,1.5,1200]],
c1:['dusk',[-60,50,-260],[0,15,0],[60,40,-240],[0,15,0]],c2:['dusk',[-30,8,-120],[0,4,-60],[-10,6,-110],[5,4,-60]],c3:['day',[MX+10,90,MZ+70],ML(19,40),[MX+5,75,MZ+58],ML(19,40)],
c4:['day',[MX+30,60,MZ+50],ML(22,40),[MX+20,48,MZ+40],ML(22,41)],c5:['day',[MX-40,55,MZ+55],ML(10,44),[MX-30,45,MZ+45],ML(10,44)],c6:['night',[30,30,980],[0,8,880],[20,22,950],[0,10,820]],
c7:['dawn',[-200,70,500],[0,10,0],[-150,55,380],[0,10,0]],d1:['day',[MX-30,50,MZ+40],ML(-3,36),[MX-25,42,MZ+34],ML(1,35.5)],d2:['day',[CA[0]-20,34,CA[1]+90],[CA[0],6,CA[1]-110],[CA[0]-8,26,CA[1]+60],[CA[0],6,CA[1]-120]],
d3:['day',[MX-20,40,MZ+38],ML(8,35),[MX-15,32,MZ+32],ML(8,35)],d4:['day',[MX-10,55,MZ+40],ML(11,39),[MX-5,45,MZ+34],ML(11,39)],d5:['day',[MX+10,70,MZ+50],ML(20,37),[MX+5,58,MZ+40],ML(18,37)],
d6:['gold',[5800,90,300],[5800,0,-340],[5700,60,180],[5800,0,-340]],d7:['dusk',BH(10,-7,5),[5800,0,-340],BH(7,-5,4),[5900,0,-330]],d8:['night',[6900,25,-260],[6600,3,-300],[6850,20,-240],[6450,3,-300]],
d9:['night',[6560,36,-60],[6440,3,-320],[6470,30,-120],[6200,2,-350]],d10:['dawn',[6400,30,-60],[6150,0,-330],[6350,24,-90],[6100,0,-330]],
e1:['day',RVP(60,40,10),RVP(0,0,4),RVP(44,30,7),RVP(5,0,4)],e2:['day',RVP(13,-5,2.6),RVP(3,0,2),RVP(11,-3.5,2.4),RVP(3.2,0,2)],e3:['day',RVP(44,36,4),RVP(28,24,1.2),RVP(50,32,4),RVP(36,24,1.2)],
e4:['gold',RVP(60,-12,3),RVP(46,0,1.6),RVP(70,-8,3),RVP(62,0,1.6)],e5:['day',[MX+0,60,MZ+48],ML(12,43),[MX+5,52,MZ+40],ML(14,42)],e6:['day',[MX+40,55,MZ+40],ML(30,38),[MX+35,46,MZ+34],ML(30,39)],
e7:['day',[MX+42,26,MZ+12],ML(29,39),[MX+38,22,MZ+10],ML(29,39)],e8:['dusk',[-150,25,110],[-190,8,10],[-120,20,90],[-200,8,10]],e9:['dusk',BH(9,5,4),[5800,0,-340],BH(6,3,3),[5850,0,-330]],
f1:['night',[6750,22,-170],[6450,3,-300],[6700,18,-190],[6400,3,-300]],f2:['night',[6250,30,-80],[6600,3,-300],[6300,25,-100],[6800,3,-320]],f3:['dawn',BH(-5,-3,2.2),[TV[0],TVY+1.5,TV[1]],BH(-4,-1.5,2),[TV[0],TVY+1.5,TV[1]]],
f4:['day',[CA[0]+200,60,CA[1]+300],[CA[0],0,CA[1]-100],[CA[0]+120,40,CA[1]+200],[CA[0],0,CA[1]-110]],f5:['day',[MX-10,60,MZ+45],ML(9,39),[MX-5,52,MZ+40],ML(10,40)],f6:['gold',[6500,14,-400],[6300,4,-480],[6400,11,-430],[6200,4,-500]],
g1:['day',[500,140,-500],[0,10,0],[380,100,-380],[0,10,0]],g2:['day',[-262,6,76],[-240,3,60],[-205,5,76],[-185,3,60]],g3:['day',[-246,3.2,72],[-256,1.2,63],[-228,3,72],[-238,1.2,63]],
g4:['gloom',[220,60,420],[0,10,0],[160,50,320],[0,12,0]],g5:['gloom',[-80,6,72],[-150,3,60],[-60,6,70],[-130,3,60]],g6:['dusk',[-300,40,-500],[0,15,0],[-200,32,-420],[0,15,0]],
h1:['gold',[-900,300,-700],[0,0,0],[-700,230,-560],[0,0,0]],h2:['day',LBP(0,6,2),LBP(0,-12.6,1.6),LBP(0,3,1.8),LBP(0,-12.6,1.5)],h3:['day',LBP(-5,-6,1.8),LBP(-3,-12.6,1.6),LBP(2,-6,1.8),LBP(3,-12.6,1.6)],
h4:['day',LBP(6,-5,2.4),LBP(0,-12.6,1.6),LBP(0,-3,3),LBP(-2,-12.6,1.6)],h5:['day',[MX-30,60,MZ+40],ML(5,43),[MX-20,50,MZ+34],ML(8,44)],h6:['day',[MX-35,55,MZ+38],ML(3,43),[MX-25,46,MZ+32],ML(6,43)],
h7:['day',[MX-20,70,MZ+50],ML(8,44),[MX-10,60,MZ+42],ML(10,44)],h8:['gold',[0,9,1400],[0,1.5,1520],[0,7,1500],[0,1.5,1660]],
i1:['day',LBP(30,40,12),LBP(0,0,6),LBP(18,28,8),LBP(0,0,5)],i2:['day',LBP(9.8,-1.8,1.6),LBP(8,-4,1.3),LBP(9.3,-2.3,1.5),LBP(8,-4,1.3)],i3:['day',LBP(5,-1,2.2),LBP(8,-4,1.2),LBP(4,-2.5,2.4),LBP(8,-4,1.2)],
i4:['day',[MX-25,75,MZ+55],ML(10,47),[MX-18,62,MZ+46],ML(10,47)],i5:['day',[MX-5,48,MZ+20],ML(6,48),[MX+5,44,MZ+16],ML(12,47)],i6:['day',[MX+10,90,MZ+70],ML(16,42),[MX+5,78,MZ+60],ML(16,42)],
i7:['day',[MX+40,55,MZ+40],ML(29,38),[MX+35,46,MZ+34],ML(29,39)],i8:['day',[MX+15,50,MZ+40],ML(20,41),[MX+5,42,MZ+34],ML(16,42)],i9:['dusk',[30,32,-150],[0,20,0],[70,28,-135],[0,20,0]],
j1:['gold',[-600,220,800],[0,0,0],[-450,160,600],[0,10,0]],j2:['day',[MX-10,95,MZ+70],ML(14,42),[MX-5,82,MZ+60],ML(14,42)],j3:['dusk',[300,24,-150],[0,20,0],[250,20,-120],[0,20,0]],
j4:['gold',[-24,4,148],[-10,2,120],[-18,3.6,144],[-8,2.4,120]],j5:['dawn',BH(-5,3,2.2),[TV[0],TVY+1.5,TV[1]],BH(-3.6,1.6,2),[TV[0],TVY+1.5,TV[1]]],j6:['night',BH(20,2.4,3.4),[6040,6,-330],BH(30,4,4.5),[5980,6,-330]]};
const Lid=Object.keys(L);
const SH=Lid.map(id=>{const s=SP[id]||SP.a4;return[id=='a1'?0:L[id].start-.35,s[1],s[2],s[3],s[4],s[0],id]});
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};window.SHT=SH.map((s,i)=>[s[0],i+1<SH.length?SH[i+1][0]:DUR]);
const LA=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));C.position.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));const g=Math.max(terr(C.position.x,C.position.z),0)+1.4;if(C.position.y<g)C.position.y=g;LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));const fv={a1:22,j6:22}[s[6]]||58;if(C.fov!=fv){C.fov=fv;C.updateProjectionMatrix()}C.lookAt(LA);C.updateMatrixWorld();S.userData.sky.position.copy(C.position)}
const MAPST={b2:'peak',b3:'peak',b8:'trade',c3:'split',c4:'split',c5:'split',d1:'vandal',d3:'vandal',d4:'sack',d5:'fleet',e5:'west476',e6:'east1453',e7:'rhomaioi',f5:'whatif',h5:'langs',h6:'langs',h7:'latin',i4:'rivals',i5:'rivals',i6:'bigone',i7:'east1453',i8:'scholars',j2:'latin'};
const inSeg=(t,a,b)=>t>=L[a].start-.4&&t<L[b].end+.6;
function update(t,i){cam(t,i);pU.tm.value=t;const id=SH[i][6];setEnv(SH[i][5]);
 if(MAPST[id])drawMap(MAPST[id]);
 const hiAlt=C.position.y>250;aimShadows(hiAlt?LA.x:C.position.x*.6+LA.x*.4,0,hiAlt?LA.z:C.position.z*.6+LA.z*.4,hiAlt?600:Math.min(260,30+C.position.distanceTo(LA)*1.1));
 updateCrowds(t,1500);ROMC.visible=!['g5','c6'].includes(id)&&C.position.x>-1200&&C.position.x<1200;
 // fleet, fire ships and wind
 const cape=C.position.x>3400;FLEET.visible=FSAIL.visible=cape;
 const real=['a1','a2','a5','d8','d9','d10','j6'].includes(id),wi=['f1','f2'].includes(id);
 let fp=0;if(id=='a1'||id=='a2'||id=='j6')fp=.9+.1*ss(0,1,(t-SH[i][0])/12);else if(id=='a5')fp=.95;else if(id=='d8')fp=.45*ss(L.d8.start,L.d8.end,t);else if(id=='d9')fp=.45+.55*ss(L.d9.start,L.d9.end-1,t);else if(id=='d10')fp=1;
 else if(id=='f1')fp=.45*ss(L.f1.start,L.f1.end,t);else if(id=='f2')fp=.45-.85*ss(L.f2.start,L.f2.end,t);
 const burnt=real?ss(.5,1,fp):0;setFleet(id=='d10'?1:burnt);
 const windAng=wi&&id=='f2'||id=='f3'||id=='j5'?0:Math.PI;const wv=windAng?[-1,0]:[1,0];
 wavePennant(PEN,t,windAng);wavePennant(PEN2,t,windAng);PEN.visible=['a5','f3','e9','j5'].includes(id);PEN2.visible=cape;
 const fsOn=cape&&(real||wi)&&id!='d10';const em=[];
 FIRESHIPS.forEach((b,j)=>{b.visible=fsOn;if(!fsOn)return;const x=6900-650*fp+FSL[j][0],z=FSL[j][1];b.position.set(x,.3+.15*Math.sin(t+j),z);b.rotation.y=Math.PI/2;b.rotation.z=.04*Math.sin(t*.8+j);const lit=id=='d8'?ss(L.d8.start+4+j*.6,L.d8.start+6+j*.6,t):1;if(lit>0)em.push([x,3,z,lit*(1+.2*hash(j,4))])});
 if(real&&burnt>0)burnIdx.forEach((k,j)=>{if(j%2==0&&hash(k,9)<burnt*1.2){const p=fleetL[k];em.push([p[0],2.5-burnt,p[2],1.4])}});
 if(id=='d10')burnIdx.forEach((k,j)=>{if(j%3==0){const p=fleetL[k];em.push([p[0],0,p[2],.35])}});
 if(id=='c6'){for(let k=0;k<8;k++)em.push([(hash(k,51)-.5)*600,14,(hash(k,52)-.3)*600,2.2])}
 if(id=='c7'){for(let k=0;k<5;k++)em.push([(hash(k,51)-.5)*600,10,(hash(k,52)-.3)*600,.8])}
 const fk=id=='f2'?1-.85*ss(L.f2.start+3,L.f2.end,t):1;fires(t,em,id=='c6'||id=='c7'?[.3,.6]:wv,fk);
 // merchant grain ships in the imagined world
 MERCH.forEach((b,j)=>{const on=['f6'].includes(id)||id=='f4';b.visible=on;if(!on)return;if(id=='f4')b.position.set(CA[0]-30+j*16,.2,CA[1]-110+(j%2)*20);else b.position.set(6200-(t-L.f6.start)*4-j*60,.2,-470-j*35);b.rotation.y=-Math.PI/2;b.rotation.z=.03*Math.sin(t+j)});
 VANS.forEach((o,j)=>{const on=id=='d2';o.visible=on;if(on){const z=CA[1]+20-(t-L.d2.start)*1.3+j%8*1.4,x=CA[0]-4+Math.floor(j/8)*1.6;o.position.set(x,terr(x,z),z);o.rotation.y=Math.PI}});
 // Ravenna
 const rv=['a3','e1','e2','e3','e4'].includes(id);SOLD.forEach((o,j)=>{o.visible=rv;if(rv){const r=Math.floor(j/12),c=j%12;const x=RV[0]-16+c*2.8+(hash(j,1)-.5),z=RV[1]+20+r*2.6;o.position.set(x,.5,z);o.rotation.y=Math.PI+(hash(j,2)-.5)*.4}});
 ODO.visible=BOY.visible=rv&&id!='e3'&&id!='e4';ODO.position.set(RV[0]+1.4,.5,RV[1]+6.4);ODO.rotation.y=Math.PI;BOY.position.set(RV[0]-1,1.73,RV[1]+1.8);BOY.rotation.y=0;
 ATT.forEach((o,j)=>{o.visible=rv;o.position.set(RV[0]-4+j*1.2,1.73,RV[1]+1.4);o.rotation.y=.3});
 ROBE.visible=rv&&id!='e3';if(id=='e4'){ROBE.position.set(RV[0],1.9,RV[1]+46+(t-L.e4.start)*2.5);ROBE.scale.setScalar(.5)}else{ROBE.position.set(RV[0]+.6,1.03,RV[1]+4);ROBE.scale.setScalar(1)}
 RIDER.visible=id=='e4';RIDER.position.set(RV[0],0,RV[1]+46+(t-L.e4.start)*2.5);RIDER.rotation.y=0;if(id=='e4')ROBE.position.set(RV[0],2.05,RV[1]+45.6+(t-L.e4.start)*2.5);
 RCART.visible=id=='e3';RCART.position.set(RV[0]+24,0,RV[1]+24+(t-L.e3.start)*1.1);RCART.rotation.y=0;
 CARTS.forEach((g,j)=>{const on=['b7','b9','h8'].includes(id);g.visible=on;const z=1080+j*55+(t%60)*1.1*(j%2?1:-1);g.position.set(j%2?2:-2,terr(0,z),z);g.rotation.y=j%2?0:Math.PI});
 // library: scrolls lost and kept, steam toy spinning
 const lib=C.position.x>1400&&C.position.x<1600&&C.position.z>1440;if(lib){let f=0;if(id=='h3')f=ss(L.h3.start+.5,L.h3.end,t);if(id=='h4')f=1-ss(L.h4.start+1,L.h4.start+6,t);setScrolls(f,id=='h4')}
 AEO.userData.ball.rotation.x=t*7;
 // traveler, our guide
 trav_.visible=false;if(['a1','a5','d7','e9','f3','j5','j6'].includes(id))moveTraveler(t,TV[0],TVY,TV[1],TH,0);
 else if(['b9','h8','b7'].includes(id)){const z=1110+(t-SH[i][0])*1.2;moveTraveler(t,-1.6,terr(-1.6,z),z,0,1)}
 else if(['e2','e1','a3'].includes(id))moveTraveler(t,RV[0]+6,.5,RV[1]+9,Math.PI+.6,0);
 else if(['h2','h3','h4'].includes(id))moveTraveler(t,LB[0]-1.5,1.6,LB[1]-8,Math.PI,0);else if(['i2','i3'].includes(id))moveTraveler(t,LB[0]+9.6,1.6,LB[1]-5.6,-.5,0);
 else if(MAPST[id]){const s=MAPST[id];const p=s=='east1453'||s=='rhomaioi'?ML(27,39.5):ML(12.5,41.2);moveTraveler(t,p[0],0,p[2],Math.PI,0)}
 else if(['g2','g3','g5','j4','i9','e8','c2'].includes(id)){const x={g2:-205,g3:-232,g5:-120,j4:-12,i9:30,e8:-190,c2:5}[id],z={g2:62,g3:60,g5:60,j4:122,i9:-110,e8:40,c2:-64}[id];moveTraveler(t,x+(t-SH[i][0])*.4,0,z,id=='g3'?-1.6:Math.PI/2,id=='g3'?0:.6)}
 updateBirds(t,0,90,0)}
const CH={b1:['PART 1','THE GIANT'],c1:['PART 2','THE CRACKS'],d1:['PART 3','THE LAST FLEET'],e1:['PART 4','THE END?'],f1:['PART 5','ONE CHANGE'],g1:['PART 6','THE 500s'],h1:['PART 7','BOOKS AND WORDS'],i1:['PART 8','THE ENGINE QUESTION'],j1:['PART 9','BETTER OR WORSE?']};
const HUD=[['a1','YEAR','468'],['b1','YEAR','117'],['c1','YEAR','235'],['c3','YEAR','293'],['c4','YEAR','395'],['c6','YEAR','410'],['d1','YEAR','429'],['d2','YEAR','439'],['d4','YEAR','455'],['d5','YEAR','468'],['e2','YEAR','476'],['e6','YEAR','1453'],['e8','YEAR','1984'],['f1','YEAR','468'],['f5','YEAR','533'],['g1','YEAR','500'],['g4','YEAR','536'],['g5','YEAR','541'],['h1','YEAR','800'],['h8','YEAR','1000'],['i1','YEAR','1100'],['i2','CENTURY','1ST'],['i4','YEAR','1100'],['i7','YEAR','1453'],['j1','YEAR','2026']];
const REAL=['f5','g2','g3','g4','g5','h3','h5','h6','i2','i7','i8'];
function whatIf(t){const a=fade(t,L.f1.start,DUR+5,.6,.3);if(a<=0)return;X.globalAlpha=a;const on=REAL.includes(SH[shotAt(t)][6]);const s=on?'WHAT IF · NOW: REAL HISTORY':'WHAT IF · IMAGINED';X.font='800 44px BC';const w=X.measureText(s).width;X.fillStyle=on?'rgba(20,60,90,.85)':'rgba(140,22,16,.88)';X.fillRect(960-w/2-26,40,w+52,66);X.fillStyle='#FFDD33';X.fillRect(960-w/2-26,100,w+52,6);tx(s,960,89,'800 44px BC',WH,'center',6);X.globalAlpha=1}
function graphics(t){const i=shotAt(t),id=SH[i][6];let hud=HUD[0];HUD.forEach(h=>{if(t>=L[h[0]].start-.3)hud=h});const yv=hud[2];
 // the year counter climbs between marks
 counter(id>='f'&&id<'j'&&!REAL.includes(id)&&!['f1','f2'].includes(id)?'YEAR (IMAGINED)':hud[1],String(yv));
 for(const k in CH){const a=L[k].start;chapter(CH[k][0],CH[k][1],fade(t,a,a+3.6,.35,.35))}
 {const a=fade(t,-1,3.6,.01,.45);if(a>0){X.globalAlpha=a;tx('THE NIGHT',960,330,'800 150px BC',WH,'center',16);tx('ROME LOST',960,480,'800 150px BC',YE,'center',16);X.globalAlpha=1}}
 chapter('ONE CHANGE IN HISTORY','ROME NEVER FALLS',fade(t,L.a6.start+1.5,L.a6.end+.4,.4,.4));
 whatIf(t);
 callouts([[L.a4.start,L.a4.end,'210',' REASONS'],[L.b2.start,L.b2.end,'~5 MILLION',' KM²'],[L.b3.start,L.b3.end,'~1 IN 5',' PEOPLE ON EARTH'],[L.b4.start,L.b4.end,'~1 MILLION?',' STILL DEBATED'],[L.b7.start,L.b7.end,'~300,000 KM',' OF ROADS'],
  [L.c1.start,L.c1.end,'26+',' EMPERORS IN 50 YEARS'],[L.c6.start,L.c6.end,'410',' ROME SACKED'],[L.d2.start,L.d2.end,'19 OCT 439',' CARTHAGE FALLS'],[L.d6.start,L.d6.end,'1,100+ SHIPS',' ~50,000 MEN'],[L.d7.start,L.d7.end,'5 DAYS',' OF "PEACE TALKS"'],[L.d9.start,L.d9.end,'100+',' SHIPS LOST'],
  [L.e2.start,L.e2.end,'4 SEPT 476',' LAST WESTERN EMPEROR'],[L.e6.start,L.e6.end,'977 YEARS',' MORE IN THE EAST'],[at('e8','lead')-.2,at('e8','gout')-.1,'LEAD',' POISONING'],[at('e8','gout')-.1,at('e8','hypothermia')-.1,'GOUT',''],[at('e8','hypothermia')-.1,L.e8.end+.3,'HYPO',' THERMIA'],
  [L.f3.start,L.f3.end,'ONE CHANGE:',' THE WIND'],[L.f5.start,L.f5.end,'REAL: 533',' AFRICA RETAKEN'],[L.g2.start,L.g2.end,'REAL:',' ½ TO ¼ OF THE PEOPLE'],[L.g4.start,L.g4.end,'536',' A DIM SUN'],[L.g5.start,L.g5.end,'541',' PLAGUE'],[L.h2.start,L.h2.end,'142',' BOOKS'],[L.h3.start,L.h3.end,'35',' SURVIVE'],[L.h4.start,L.h4.end,'ALL 142?',' IMAGINED'],
  [L.i2.start,L.i2.end,'1ST CENTURY',' STEAM TOY'],[L.i4.start,L.i4.end,'"LUCKY',' BREAK"'],[L.i7.start,L.i7.end,'REAL:',' EAST SURVIVED'],[L.j5.start,L.j5.end,'BETTER',' OR WORSE?']],t);
 if(id=='a1'||id=='j6')tag('ROMAN FLEET',[5900,4,-330],fade(t,SH[i][0]+3.4,SH[i][0]+11),180);
 if(id=='a2'||id=='d9')tag('FIRE SHIPS',(()=>{const b=FIRESHIPS[3].position;return[b.x,6,b.z]})(),fade(t,SH[i][0]+.8,L[id].end),190);
 if(id=='d7')tag('CAPE BON',P3(5000,-650,46),fade(t,L.d7.start+.5,L.d7.end),150);
 if(id=='f2')tag('WIND',[PEN2.position.x+3,PEN2.position.y+13,PEN2.position.z],fade(t,L.f2.start+.3,L.f2.end),160);
 if(id=='e2')tag('ROMULUS AUGUSTULUS',[RV[0]-1,3.8,RV[1]+3.2],fade(t,at('e2','teenager')-.4,L.e2.end),130);
 if(id=='e2')tag('ODOACER',[RV[0]+1.4,2.4,RV[1]+6.4],fade(t,at('e2','odoacer')-.3,at('e2','teenager')-.5),130);
 if(id=='e4')tag('PURPLE ROBES',[ROBE.position.x,ROBE.position.y+.6,ROBE.position.z],fade(t,L.e4.start+.4,L.e4.end),150);
 if(id=='d2')tag('CARTHAGE',[CA[0],22,CA[1]-120],fade(t,L.d2.start+.4,L.d2.end),150);
 if(id=='b6'){tag('COLOSSEUM',[0,50,0],fade(t,L.b6.start+.3,at('b6','soon')),160);tag('PANTHEON',[-560,44,180],fade(t,at('b6','pantheon')-.2,L.b6.end),160)}
 if(id=='b5'){tag('AQUEDUCT',[420,24,-300],fade(t,L.b5.start+.3,L.b5.end),150)}
 if(id=='b7'||id=='h8'){const m=MILES[3];tag('MILESTONE',[m[0],m[1]+1.8,m[2]],fade(t,L[id].start+.6,L[id].end),140)}
 if(id=='i2')tag('HERO\'S STEAM TOY',[AEO.position.x,AEO.position.y+1.7,AEO.position.z],fade(t,L.i2.start+.6,L.i2.end),140)}
window.thumb=()=>{const t=L.a2.start+6;const i=shotAt(t);update(t,i);setEnv('night');C.position.set(6345,7,-215);C.lookAt(6240,7,-330);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);stars.position.copy(C.position);R.render(S,C);X.drawImage(R.domElement,0,0);
 const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(.5,'rgba(4,8,20,0)');g.addColorStop(1,'rgba(4,8,20,.85)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('ROME NEVER FELL?',960,1000,'800 170px BC',YE,'center',28);return cv.toDataURL('image/jpeg',.94)};
