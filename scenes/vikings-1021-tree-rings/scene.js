// ---------- L'Anse aux Meadows, Newfoundland, about 1021 AD ----------
// The sea (Epaves Bay) lies to the south (-z). A grassy terrace with eight turf buildings at z 25..70,
// a fir forest behind it to the north (+z). Three felled-tree stumps at the forest edge near (46,84).
const w=(id,x,n=0)=>at(id,x,n);
const HS=[ // turf buildings: x,z,length,width,height,turn  (3 halls + 5 huts)
 [0,36,22,11,4.4,0],[-8,57,17,9,3.8,.12],[7,77,19,10,4.0,-.1],
 [-24,42,6,4.6,2.5,.4],[21,51,5.5,4.4,2.4,.1],[-22,72,6,4.4,2.4,-.2],[25,67,5.8,4.6,2.5,-.4],[-19,22,5,4,2.3,.3]];
const ST=[[46,84,.36],[51.5,88.5,.28],[40.5,89.5,.24]]; // stumps: x,z,radius
function terr(x,z){let h=3.2+1.6*(n2(x*.011+3,z*.011)-.5)+.7*(n2(x*.05,z*.05+9)-.5);
 const sh=z+9*(n2(x*.007,4)-.5);h=mix(-4.5,h,ss(-26,16,sh));
 h+=55*ss(160,700,z)*n2(x*.004+2,z*.004)+30*ss(250,900,Math.abs(x));
 for(const[a,b,L,W]of HS){const d=Math.max(Math.abs(x-a)/(L/2+5),Math.abs(z-b)/(W/2+5));h=mix(h,3.1,ss(1.25,.95,d))}
 return h}
const SEA=0;
sunD.set(-.35,.42,-.84).normalize();S.fog.color.set('#c9d6dc');S.fog.density=.0005;R.toneMappingExposure=1.02;sun.intensity=4.0;sun.color.set('#ffe2b8');
const HEMI=S.children.find(o=>o.isHemisphereLight);
ground('grass',0,0,3000,460);
const SW=sea(0,SEA,-1490,5000,3000);
{const m=seas[0];m.uniforms.dim={value:1};m.onBeforeCompile=s=>{};m.fragmentShader=m.fragmentShader.replace('uniform float tm,fd;','uniform float tm,fd,dim;').replace('gl_FragColor=vec4(c,1.);','gl_FragColor=vec4(c*dim,1.);');m.uniforms.fd.value=.0007}
// ---------- materials ----------
const turfM=mat({color:'#fff'},`vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));float up=smoothstep(.55,.8,abs(nn.y));float D=length(wp-cameraPosition);
 float row=floor(wp.y/.28);float u=(abs(nn.x)>abs(nn.z)?wp.z:wp.x)/.55+row*.5;float f=fract(wp.y/.28),g=fract(u);float lean=mod(row,2.)<1.?1.:-1.;
 float hb=abs(fract(u+f*lean*.6)-.5);float seam=smoothstep(.02,.07,min(f,1.-f))*mix(.75,1.,smoothstep(.0,.12,hb));
 vec3 side=mix(vec3(.30,.22,.14),vec3(.44,.34,.20),h21(vec2(floor(u),row)))*mix(.62,1.,seam)*(.8+.3*fb(wp.xz*3.+wp.y));side=mix(side,vec3(.34,.42,.17),.35*smoothstep(.5,.8,fb(wp.xz*1.3+wp.y*2.)));
 vec3 top=mix(vec3(.27,.37,.12),vec3(.42,.50,.18),fb(wp.xz*.6))*(.75+.4*fb(wp.xz*4.));diffuseColor.rgb=mix(side,top,up);`);
const hullM=mat({color:'#fff',side:T.DoubleSide},`float f=fract(lp.y/.24+lp.z*lp.z*.0012);float ln=smoothstep(.0,.09,f);vec3 c=mix(vec3(.24,.15,.08),vec3(.46,.31,.17),.35+.65*fb(vec2(lp.z*.7,lp.y*6.)));diffuseColor.rgb=c*mix(.45,1.,ln);`);
const sailM=mat({color:'#fff',side:T.DoubleSide,emissive:'#2a1410'},`float s=step(.5,fract(lp.x/1.25+.25));vec3 c=mix(vec3(.93,.88,.78),vec3(.70,.12,.08),s);diffuseColor.rgb=c*(.85+.18*fb(lp.xy*2.));`);
const barkM=mat({color:'#fff'},`float a=atan(lp.z,lp.x);float r=fb(vec2(a*9.,lp.y*5.));diffuseColor.rgb=mix(vec3(.18,.13,.09),vec3(.36,.29,.22),r)*(.75+.4*vn(vec2(a*40.,lp.y*30.)));`);
const cutM=mat({color:'#fff'},`float r=length(lp.xz)+length(lp.xy)*0.;float q=fract(r*60.);diffuseColor.rgb=mix(vec3(.86,.72,.52),vec3(.66,.50,.32),smoothstep(.75,.95,q))*(.9+.12*fb(lp.xz*30.));`);
const plankM=mat({color:'#fff'},`float g=fb(vec2(lp.x*3.,lp.z*40.+lp.y*40.));diffuseColor.rgb=mix(vec3(.62,.48,.31),vec3(.82,.68,.48),g);`);
const rockM=mat({color:'#fff'},`diffuseColor.rgb=mix(vec3(.38,.38,.36),vec3(.62,.61,.57),fb(wp.xz*1.7+wp.y*2.))*(.8+.3*fb(wp.xy*5.));`);
// tree-ring tops: the 993 ring glows; rk rings after it light up one by one
const ringU={g9:{value:0},rk:{value:0},hl:{value:0}};const NRING=72,R993=NRING-29;
function ringM(RR){const m=mat({color:'#fff'},`float r=length(lp.xz)/${RR.toFixed(3)};float a=atan(lp.z,lp.x);float id=${NRING}.*pow(r/.94,1.1)+.45*(vn(vec2(a*2.5+7.,3.))-.5)+.18*sin(a*3.+1.);
 float f=fract(id),ring=floor(id);float late=smoothstep(.70,.86,f)*(1.-smoothstep(.93,1.,f));
 vec3 c=mix(vec3(.88,.73,.53),vec3(.52,.33,.18),late*.9)*(.92+.12*h21(vec2(ring,3.)));c*=.94+.06*sin(lp.x*140.+vn(lp.xz*30.)*4.);
 float k9=(1.-step(.5,abs(ring-${R993}.)))*g9;float kc=step(${R993}.+.5,ring)*step(ring,${R993}.+rk)*hl;
 c=mix(c,vec3(1.,.42,.16),k9*.85);c=mix(c,vec3(.33,.90,.97)*mix(.55,1.05,1.-late),kc*.62);c=mix(c,vec3(.22,.15,.10),smoothstep(.945,.965,r));
 totalEmissiveRadiance+=vec3(.9,.3,.08)*k9*.55+vec3(.15,.55,.62)*kc*.45;diffuseColor.rgb=c;`,'uniform float g9,rk,hl;');m.userData.u=ringU;return m}
// ---------- models ----------
// balsam fir: trunk and stacked cones, 10 m tall before scaling
const firG=merge([[cyl(.12,.22,3,0,1.5,0,6),'#4a3626'],...[0,1,2,3,4,5].map(i=>[new T.ConeGeometry(2.3-i*.34,3.2-i*.25,8).translate(0,2.2+i*1.35+1.6,0).rotateY(i*.7),['#1f3a22','#26452a','#2c4c2c'][i%3]])]);
{const r=[];for(let i=0;i<2600&&r.length<900;i++){const x=-520+hash(i,61)*1040,z=96+Math.pow(hash(i,62),1.6)*560;const d=Math.hypot(x-46,z-86);if(d<16)continue;if(z<118&&hash(i,66)<.45)continue;
 const s=.7+.75*hash(i,63);r.push([x,terr(x,z)-.1,z,s*(.85+.3*hash(i,64)),s,s*(.85+.3*hash(i,65)),hash(i,67)*6])}
 // a few lone firs on the terrace edges
 for(const[x,z,s]of[[-90,64,1],[-104,40,1.2],[96,58,1.1],[110,30,.9],[78,92,1],[24,98,.9]])r.push([x,terr(x,z)-.1,z,s,s,s,x]);inst(firG,vcM,r)}
// shore rocks
{const r=[];for(let i=0;i<260;i++){const x=-260+hash(i,81)*520,z=-14+hash(i,82)*22;const y=terr(x,z);if(y<-1.6)continue;const s=.3+1.2*Math.pow(hash(i,83),2);r.push([x,y-.2,z,s*1.3,s*.7,s,hash(i,84)*6])}inst(new T.IcosahedronGeometry(1,0),rockM,r)}
// the eight turf buildings
const HOUSES=HS.map(([x,z,L,W,H,ry])=>turfHouse(x,terr(x,z)-.15,z,L,W,H,ry));
// smoke from the big hall
const SMK=[];for(let i=0;i<9;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#dfe3e6',transparent:true,depthWrite:false,opacity:.3}));S.add(s);SMK.push(s)}
// woodpile in front of the big hall: logs with fresh cut ends, planks and chips
const WP=[6.5,terr(6.5,24.5),24.5];
{const logG=new T.CylinderGeometry(1,1,1,14);logG.rotateZ(Math.PI/2);const L=[];for(let i=0;i<9;i++){const row=i<4?0:i<7?1:2,k=i<4?i:i<7?i-4:i-7;const r=.17+.05*hash(i,91);L.push([WP[0]-1.4+k*(.4+.04*row)+row*.2,WP[1]+r+row*.3,WP[2]+(hash(i,92)-.5)*.2,2.4+.4*hash(i,93),r,r,.03*(hash(i,94)-.5)])}
 const m=new T.InstancedMesh(logG,[barkM,cutM,cutM],L.length);L.forEach((a,i)=>put(m,i,...a));m.castShadow=m.receiveShadow=true;S.add(m);
 const P=[];for(let i=0;i<6;i++)P.push([WP[0]+1.9+.15*i,WP[1]+.05+.07*i,WP[2]+.9,2.6,.06,.28,.2+.05*i]);inst(box,plankM,P);
 const C2=[];for(let i=0;i<70;i++){const a=hash(i,95)*6.28,d=.6+2.4*hash(i,96);C2.push([WP[0]+Math.cos(a)*d,WP[1]+.03,WP[2]+Math.sin(a)*d+.6,.06+.08*hash(i,97),.02,.03+.05*hash(i,98),a])}inst(box,plankM,C2,null,false);
 // chopping block with an iron axe
 mesh(new T.CylinderGeometry(.3,.33,.6,14),[barkM,cutM,cutM],WP[0]-2.6,WP[1]+.3,WP[2]+1.2);
 const ax=new T.Group();mesh(cyl(.025,.03,.8,0,.4,0,6),wood,0,0,0,ax);sc(mesh(box,LM('#5d6166'),0,.78,.09,ax),.03,.14,.2);ax.position.set(WP[0]-2.6,WP[1]+.62,WP[2]+1.2);ax.rotation.set(.0,.4,-.9);S.add(ax)}
// the three stumps at the forest edge, each with its felled trunk
const RINGS=[];
for(const[x,z,r]of ST){const y=terr(x,z);const h=.5;mesh(new T.CylinderGeometry(r*1.02,r*1.18,h+.3,24),barkM,x,y+(h-.3)/2,z);
 const top=new T.CircleGeometry(r,64);top.rotateX(-Math.PI/2);const d=mesh(top,ringM(r),x,y+h+.002,z);d.castShadow=false;RINGS.push([x,y+h,z,r]);
 // the felled trunk lies beside it
 const a=hash(x,5)*6.28,len=9+3*hash(z,4);const tg=new T.CylinderGeometry(r*.55,r*.98,len,16);tg.rotateZ(Math.PI/2);tg.translate(len/2+.6,0,0);const tr=new T.Mesh(tg,[barkM,cutM,cutM]);tr.position.set(x,y+r,z);tr.rotation.y=a;tr.castShadow=tr.receiveShadow=true;S.add(tr)}
// the Norse ship
const SHIP=knarr();
// people at work on the terrace
crowd(person('#ffffff',true),walkers(14,-48,-16,12,26,7),['#b08a5e','#8f7a5a','#c9b48c','#6f8a94','#b8573a']);
// ---------- night sky and aurora for the solar storm ----------
const DOME=new T.Mesh(new T.SphereGeometry(6800,32,16),new T.MeshBasicMaterial({color:'#0a1530',side:T.BackSide,transparent:true,opacity:0,fog:false,depthWrite:false}));DOME.frustumCulled=false;DOME.renderOrder=-1;S.add(DOME);
const auU={tm:pU.tm,op:{value:0}};
const AUR=[];for(const[rr,y0,hh,ts,tl,sd]of[[2600,520,1100,-1.0,2.0,1],[3000,700,1300,-.5,1.6,2],[2300,380,800,.1,1.3,3]]){const g=new T.CylinderGeometry(rr,rr,hh,140,1,true,ts,tl);
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false,uniforms:{...auU,sd:{value:sd}},
  vertexShader:'varying vec2 vu;void main(){vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 vu;uniform float tm,op,sd;${NOISE}void main(){float x=vu.x*9.+sd*3.;float base=.12+.10*sin(x*1.7+tm*.25+sd)+.08*fb(vec2(x*.8+tm*.06,sd));
   float y=vu.y-base;float c=smoothstep(-.03,.02,y)*exp(-max(y,0.)*2.2);float ray=.55+.45*vn(vec2(vu.x*420.+tm*.8,sd));float band=smoothstep(.15,.6,fb(vec2(x*.5-tm*.05,sd*2.)));
   vec3 col=mix(vec3(.25,1.,.55),vec3(.55,.35,1.),smoothstep(.15,.6,y));float edge=smoothstep(0.,.08,vu.x)*smoothstep(1.,.92,vu.x);
   gl_FragColor=vec4(col*c*ray*(.45+.55*band)*edge*op*2.2,1.);}`});
 const k=new T.Mesh(g,m);k.position.set(0,y0+hh/2,0);k.frustumCulled=false;k.renderOrder=2;S.add(k);AUR.push(k)}
// ---------- timing ----------
const tP=L.place.start,tW=L.wood.start,tS=L.storm.start,tC=L.count.start,tL=L.land.start,tCo=L.columbus.start,tSt=L.stay.start,tE=L.end.start;
const y993=w('storm','993'),y1021=w('land','1021'),tCol=w('columbus','columbus');
const NIGHT=t=>Math.min(ss(w('storm','huge')-.4,w('storm','hit'),t),1-ss(tC+.6,tC+2.6,t));
const SX=ST[0][0],SZ=ST[0][1],SY=RINGS[0][1];
// camera keys [t,[pos],[look]]
const CK=[[0,[-2.5,6.5,-31],[-2,3.6,40]],[w('hook','america'),[-6,7,-26],[-2,3.6,40]],
 [tP+.4,[-24,11,-18],[0,3,38]],[w('place','eight')-.3,[-4,48,-20],[0,0,52]],[w('place','built'),[4,44,-16],[0,0,54]],[w('place','iceland'),[20,12,8],[2,3,34]],
 [tW+.3,[18,WP[1]+4,15],[6,WP[1]+1,25]],[w('wood','metal'),[11.5,WP[1]+3.3,18.5],[6.4,WP[1]+.6,24.6]],[w('wood','the'),[11,WP[1]+3.4,17.8],[5.8,WP[1]+.7,24.4]],[w('wood','coast'),[13,5,14],[-70,2,-35]],
 [tS+.4,[15,6,15],[-30,8,40]],[w('storm','clock'),[17,7,18],[0,40,200]],[w('storm','hit'),[22,9,26],[20,140,900]],[w('storm','every'),[30,9,52],[50,30,200]],[w('storm','tree'),[36,8,62],[52,12,130]],
 [w('storm','ring'),[43,5.2,76],[SX,SY,SZ]],[tC+.6,[SX+.25,SY+2.45,SZ-.95],[SX,SY,SZ-.2]],[w('count','outward'),[SX+.2,SY+2.4,SZ-.9],[SX+.02,SY,SZ-.17]],[w('count','bark'),[SX+.6,SY+2.35,SZ-.6],[SX+.12,SY,SZ-.08]],
 [w('land','three',1),[SX-3,SY+3.6,SZ-5.2],[SX+.4,SY,SZ+2.5]],[y1021,[SX-5,SY+4.6,SZ-7],[SX-.2,SY,SZ+2.6]],[tCo+.1,[SX-6,SY+7,SZ-11],[SX-3,SY+1,SZ]],[tCo+.7,[SX-7,SY+10,SZ-13],[SX-45,SY+4,SZ-16]],[tCo+1.3,[SX-8,SY+13,SZ-15],[SX-22,SY+3,SZ-62]],[tCol,[28,48,52],[-24,0,-110]],[tSt+.2,[10,44,30],[-26,0,-140]],[w('stay','debated'),[-34,20,-8],[0,3,52]],[tE,[30,14,58],[SX,SY,SZ]],
 [w('end','look'),[SX-1.2,SY+2.6,SZ-2.2],[SX-.08,SY,SZ-.15]],[w('end','one'),[SX-.5,SY+2.5,SZ-1.6],[SX-.05,SY,SZ-.2]],[w('end','could'),[SX-3.5,SY+5,SZ-7],[SX-.5,SY+.5,SZ+1]],[DUR+.4,[SX-12,SY+12,SZ-26],[SX-2,SY+1,SZ+4]]];
const FOV=t=>58-24*Math.min(ss(w('storm','ring')+.2,tC+.8,t),1-ss(w('count','bark')+.1,w('land','three',1),t))-22*Math.min(ss(w('end','look'),w('end','rings'),t),1-ss(w('end','one'),w('end','could'),t));
// traveler path [t,x,z]
const TK=[[0,-12,6],[tP,-9,9],[tW-.3,1.5,22.5],[tS+2,4.5,25.5]];const tpos=t=>[kf(TK.map(k=>[k[0],k[1]]),t),kf(TK.map(k=>[k[0],k[2]]),t)];
// ship: on the bay until the Columbus line, then it sails off to the south-west
const SHK=[[0,[-4,-8]],[tCo-.5,[-4.5,-9]],[tSt,[-22,-120]],[tE,[-46,-230]],[DUR+1,[-58,-290]]];
const shipAt=t=>[kf(SHK.map(k=>[k[0],k[1][0]]),t),kf(SHK.map(k=>[k[0],k[1][1]]),t)];
// ---------- per frame ----------
function update(t){C.fov=FOV(t);C.updateProjectionMatrix();moveCamera(CK,t);updateCrowds(t);updateBirds(t,-20,30,10);
 // traveler
 if(t<tS+2){const p=tpos(t),q=tpos(t+.15),sp=Math.hypot(q[0]-p[0],q[1]-p[1])/.15;moveTraveler(t,p[0],terr(p[0],p[1]),p[1],sp>.1?Math.atan2(q[0]-p[0],q[1]-p[1]):Math.PI/2-.2,clamp(sp/1.3))}
 else if(t<w('storm','ring')){const u=ss(w('storm','every')-.4,w('storm','ring')-.2,t),x=mix(37,SX+1.7,u),z=mix(70,SZ+1.4,u);moveTraveler(t,x,terr(x,z),z,u<1&&u>0?Math.atan2(SX+1.7-37,SZ+1.4-70):-2.3,u>0&&u<1?1:0)}
 else{const u=ss(w('storm','ring')+.1,tC+.4,t),x=mix(SX+1.7,SX-2.3,u),z=mix(SZ+1.5,SZ+2.4,u);moveTraveler(t,x,terr(x,z),z,u>0&&u<1?-.6:Math.PI-.1,u>0&&u<1?.6:0)}
 // ship
 {const p=shipAt(t),q=shipAt(t+.3);const mv=Math.hypot(q[0]-p[0],q[1]-p[1]);SHIP.position.set(p[0],SEA-.55+.12*Math.sin(t*1.3),p[1]);SHIP.rotation.y=t<tCo-.5?1.25:Math.atan2(q[0]-p[0],q[1]-p[1]);SHIP.rotation.z=.03*Math.sin(t*1.1);SHIP.rotation.x=.015*Math.sin(t*.9+1)}
 // smoke from the hall
 for(let i=0;i<SMK.length;i++){const k=(t*.12+i/SMK.length)%1,s=SMK[i];s.position.set(2+k*6,HS[0][4]+terr(0,HS[0][1])+.2+k*10,HS[0][1]+k*2);s.scale.setScalar(1.2+4*k);s.material.opacity=.32*(1-k)*ss(0,.12,k)*(1-NIGHT(t)*.5)*(1-ss(tSt,tSt+1.5,t))}
 // night for the solar storm
 if(t>tSt+.5)crowds[0][0].visible=false;const n=NIGHT(t);DOME.material.opacity=n*.78;DOME.position.copy(C.position);for(const a of AUR)a.material.uniforms.op.value=n;
 sun.intensity=mix(4.0,.9,n);HEMI.intensity=mix(.78,.42,n);HEMI.color.set(n>.5?'#8fb8d8':'#9dbfee');seas[0].uniforms.dim.value=mix(1,.45,n);S.fog.color.set('#c9d6dc').lerp(CO.set('#26384a'),n);R.toneMappingExposure=mix(1.02,1.12,n);
 // the rings
 ringU.g9.value=ss(y993-.2,y993+.4,t)*(1-.35*ss(tC+.5,tC+1.5,t));ringU.hl.value=ss(w('count','counted')-.3,w('count','counted'),t);ringU.rk.value=Math.round(28*clamp((t-w('count','counted'))/(y1021-.05-w('count','counted'))));
 S.fog.density=mix(.0005,.00022,ss(20,60,C.position.y));const G2=cr(CK,2,t);aimShadows(clamp(G2[0],-80,80),0,clamp(G2[2],-30,110),clamp(30+C.position.y*1.6,30,160))}
// ---------- overlay ----------
const YR=t=>t<y993-.05?null:t<w('count','counted')?993:t<y1021?Math.round(mix(993,1021,clamp((t-w('count','counted'))/(y1021-.05-w('count','counted'))))):t<tCo?1021:Math.round(mix(1021,1492,ss(tCo+.1,tCol,t)));
function graphics(t){const y=YR(t);
 counter('YEAR',y==null?'????':String(y),t>=y1021-.05?(t<tCol-.05?'TREES CUT:':'GAP:'):null,t<tCol-.05?'1021':'471 YEARS');
 callouts([[.15,tP-.1,'THE EXACT',' YEAR?'],[tP,w('place','eight')-.15,'NEWFOUNDLAND,',' CANADA'],[w('place','eight')-.15,tW-.1,'8',' TURF BUILDINGS'],
  [tW,w('wood','the')-.1,'CUT BY',' METAL BLADES'],[w('wood','the')-.1,tS-.1,'METAL:',' NOT MADE HERE'],[w('storm','huge')-.2,y993-.15,'SOLAR',' STORM'],[y993-.15,tC-.1,'993',' MARKED IN THE RING'],
  [tC,tL-.1,'1 RING',' = 1 YEAR'],[tL,tCo-.1,'3 TREES,',' SAME YEAR'],[tCo,tSt-.1,'471 YEARS',' BEFORE COLUMBUS'],[tSt,tE-.1,'HOW LONG?',' STILL DEBATED'],[tE,DUR+1,'COUNT',' THE RINGS']],t);
 tag('NORSE SHIP',[SHIP.position.x,7,SHIP.position.z],fade(t,.4,tP+.6),160,560);
 tag('TURF HALL',[0,terr(0,HS[0][1])+4.4,HS[0][1]],fade(t,tP+.6,w('place','eight')-.2),170,560);
 if(t>w('place','eight')-.3&&t<tW){const a=fade(t,w('place','eight')-.3,tW,.3,.3);HS.forEach(([x,z,L,W,H],i)=>{const q=proj(x,terr(x,z)+H+1,z);if(!q[2])return;const k=clamp((t-w('place','eight')-i*.12)/.2)*a;if(k<=0)return;X.globalAlpha=k;X.fillStyle='rgba(10,20,28,.6)';X.beginPath();X.arc(q[0],q[1],34,0,7);X.fill();X.strokeStyle=CY;X.lineWidth=5;X.beginPath();X.arc(q[0],q[1],30,0,7);X.stroke();tx(String(i+1),q[0],q[1]+16,'800 46px BC',CY,'center',6);X.globalAlpha=1})}
 tag('METAL CUTS',[WP[0]-.3,WP[1]+.8,WP[2]],fade(t,w('wood','sliced')-.2,w('wood','the')+.2),200,600);
 tag('993 RING',[SX+.15,SY,SZ-.15],fade(t,tC+.4,w('count','outward')),180,600);
 tag('BARK',[SX+.25,SY,SZ+.25],fade(t,w('count','bark')-.15,tL+.4),170,600);
 for(let i=0;i<3;i++){const[x,y0,z]=RINGS[i];tag('1021',[x,y0,z],fade(t,w('land','every')+i*.25,tCo+.1),i==0?200:i==1?240:150,600)}
 tag('ABANDONED',[0,terr(0,HS[0][1])+4.4,HS[0][1]],fade(t,w('stay','debated')-.3,tE+.3),170,600)}
