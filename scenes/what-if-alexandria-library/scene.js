// ---------- Alexandria, the Great Harbour. Sea toward -z, the quay edge at z=0, land at y=2.
// The library hall (colonnade facing the sea) at z 45..57, its courtyard in front with Eratosthenes' gnomon and Hero's table.
// Warehouses and moored galleys on the quay to the east; the Pharos on its island far across the harbour.
const w=(id,x,n=0)=>at(id,x,n);const G=2;
const PHX=-300,PHZ=-720;
function terr(x,z){let h=mix(-6,G+.25*(n2(x*.05,z*.05)-.5),ss(-1.6,0,z));
 const d=Math.hypot(x-PHX,(z-PHZ)*1.1);h=Math.max(h,mix(-6,3,ss(110,70,d)));
 h+=18*ss(500,1100,z)*n2(x*.004,z*.004);return h}
sunD.set(.42,.36,-.83).normalize();S.fog.color.set('#e7cfa8');S.fog.density=.00042;R.toneMappingExposure=1.02;sun.intensity=4.1;sun.color.set('#ffd29a');
const HEMI=S.children.find(o=>o.isHemisphereLight);
ground('sand',0,0,3500,460);sea(0,0,-1500,7000,3000);
// ---------- materials ----------
const plasterM=mat({color:'#fff'},`diffuseColor.rgb*=mix(vec3(.86,.80,.70),vec3(.95,.91,.83),fb(wp.xz*.3+wp.y*.2))*(.9+.12*fb(wp.xy*3.));`);
const paveM=mat({color:'#fff'},`vec2 q=wp.xz/vec2(1.6,1.1);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));diffuseColor.rgb=mix(vec3(.70,.64,.53),vec3(.86,.80,.69),h21(floor(q)))*mix(.7,1.,smoothstep(.0,.06,e))*(.9+.15*fb(wp.xz*2.));`);
const shelfM=LM('#6e4a2c'),bronzeM=LM('#b07a3a',{emissive:'#3a2208'}),ironM=LM('#3b3733'),brickM=wallM('.55,.30,.20','.70,.42,.28',['1.6','3.2']);
const scrollU={gl:{value:0}};
const scrollM=mat({color:'#fff',emissive:'#000'},`float e=smoothstep(.06,.09,length(lp.xy));diffuseColor.rgb*=mix(vec3(.62,.50,.33),vec3(.97,.92,.80),.55+.45*e);totalEmissiveRadiance+=vec3(1.,.72,.25)*gl*.55;`,'uniform float gl;');scrollM.userData.u=scrollU;
// ---------- the courtyard pavement and the quay ----------
{const g=new T.BoxGeometry(76,.3,40);mesh(g,paveM,0,G+.02,40)}
{const g=new T.BoxGeometry(260,8.2,6);mesh(g,grey,30,G-4,-1.8)}
// bollards on the quay
inst(new T.CylinderGeometry(.28,.34,.9,10),dark,[...Array(16)].map((_,i)=>[-60+i*14,G+.45,-.8,1,1,1,0]));
// ---------- the library hall: open colonnade facing the sea, scroll shelves on the back wall ----------
const LZ=45,LW=62,LD=13,LH=9.6;
{const cols=[];for(let i=0;i<14;i++)cols.push([-LW/2+2+i*(LW-4)/13,G+.6+LH/2,LZ,1,1,1,0]);
 const cg=new T.CylinderGeometry(.55,.65,LH,16);inst(cg,marble,cols);
 inst(new T.BoxGeometry(1.7,.5,1.7),marble,cols.map(c=>[c[0],G+.85,LZ,1,1,1,0]));inst(new T.BoxGeometry(1.6,.5,1.6),marble,cols.map(c=>[c[0],G+.6+LH+.25,LZ,1,1,1,0]));
 // stylobate steps, entablature, roof, back and side walls
 for(let k=0;k<3;k++)mesh(new T.BoxGeometry(LW+4-k*1.2,.2,LD+5-k*1.2),marble,0,G+.1+k*.2,LZ+LD/2-1);
 mesh(new T.BoxGeometry(LW+1,1.4,1.8),marble,0,G+.6+LH+1.2,LZ);
 const rf=mesh(new T.BoxGeometry(LW+2,.6,LD+2.5),plasterM,0,G+.6+LH+2.1,LZ+LD/2);rf.castShadow=false;
 const pd=mesh(prism(),LM('#c9a57a'),0,G+.6+LH+3.3,LZ+LD/2);pd.scale.set(LW+2,2.4,LD+2.5);pd.castShadow=false;
 mesh(new T.BoxGeometry(LW,LH+2,.8),plasterM,0,G+.6+(LH+2)/2,LZ+LD);for(const s of[-1,1])mesh(new T.BoxGeometry(.8,LH+2,LD),plasterM,s*LW/2,G+.6+(LH+2)/2,LZ+LD/2)}
// scroll shelves: a grid of pigeonholes on the back wall, three rolled scrolls in each
const SH0=G+.9,CELL=.52,NC=104,NR=12,SHZ=LZ+LD-.45;
{const P=[];for(let r=0;r<=NR;r++)P.push([0,SH0+r*CELL,SHZ,NC*CELL,.05,.7,0]);for(let c=0;c<=NC;c++)if(c%2==0)P.push([-NC*CELL/2+c*CELL,SH0+NR*CELL/2,SHZ,.05,NR*CELL,.7,0]);inst(box,shelfM,P)}
const SCR=[];for(let r=0;r<NR;r++)for(let c=0;c<NC;c++)for(let k=0;k<3;k++){const x=-NC*CELL/2+(c+.5)*CELL+(k-1)*.15,y=SH0+r*CELL+.1+(k==1?.13:0);SCR.push([x,y,SHZ-.25+hash(c*7+k,r)*.12,hash(c+r*131+k*977,5)])}
const scrollG=new T.CylinderGeometry(.075,.075,.62,9);scrollG.rotateX(Math.PI/2);
const SCRM=new T.InstancedMesh(scrollG,scrollM,SCR.length);SCRM.castShadow=false;SCRM.receiveShadow=true;S.add(SCRM);
function setScrolls(keep){SCR.forEach(([x,y,z,hh],i)=>{const s=hh<keep?1:0;put(SCRM,i,x,y,z,s,s,s,0)});SCRM.instanceMatrix.needsUpdate=true}
// reading tables and a few scholars inside
inst(box,wood,[[-16,G+1.15,LZ+7,6,.12,1.6,0],[0,G+1.15,LZ+7,6,.12,1.6,0],[16,G+1.15,LZ+7,6,.12,1.6,0]]);
crowd(person('#fff',true),[[-17,G+.6,LZ+8.4,Math.PI,0],[-14,G+.6,LZ+5.6,0,0],[1,G+.6,LZ+8.4,Math.PI,0],[15,G+.6,LZ+5.6,0,0],[17,G+.6,LZ+8.4,Math.PI,0],[-6,G+.6,LZ+9.5,1.2,1.1],[8,G+.6,LZ+3,-1.6,1.1]],['#efe6d2','#d9c9a6','#9aa9b5','#c9b08a']);
// ---------- Eratosthenes' gnomon: an obelisk on a stepped base with a bowl sundial ----------
const GN=[-15,32];
{const[x,z]=GN;for(let k=0;k<3;k++)mesh(new T.BoxGeometry(4.2-k*1.1,.35,4.2-k*1.1),marble,x,G+.2+k*.35,z);
 const ob=new T.CylinderGeometry(.22,.42,6,4,1);ob.rotateY(Math.PI/4);mesh(ob,trav,x,G+1.2+3,z);mesh(new T.ConeGeometry(.3,.6,4).rotateY(Math.PI/4),gold,x,G+1.2+6.3,z);
 const bowl=new T.SphereGeometry(.7,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2);mesh(bowl,marble,x+3.4,G+1.05,z-1.2).material=new T.MeshLambertMaterial({color:'#e9e1d0',side:T.DoubleSide});
 mesh(new T.CylinderGeometry(.45,.55,.8,12),marble,x+3.4,G+.4,z-1.2)}
// ---------- Hero's aeolipile on a table: a cauldron over a fire, a bronze ball that spins on two pipes ----------
const HT=[12,34];let AEO;
function aeolipile(k=1){const g=new T.Group();const P=[[cyl(.2*k,.17*k,.3*k,0,.15*k,0,16),'#3b3733'],[cyl(.215*k,.215*k,.03*k,0,.3*k,0,16),'#2a2724']];
 for(const s of[-1,1])P.push([cyl(.018*k,.018*k,.36*k,s*.12*k,.48*k,0,6),'#8a5e2a'],[new T.SphereGeometry(.03*k,8,6).translate(s*.12*k,.66*k,0),'#8a5e2a']);
 for(let i=0;i<3;i++){const a=i*2.09;P.push([cyl(.015*k,.015*k,.22*k,Math.cos(a)*.16*k,-.08*k,Math.sin(a)*.16*k,5),'#2a2724'])}
 mesh(merge(P),vcM,0,0,0,g);const ball=new T.Group();ball.position.y=.66*k;g.add(ball);
 mesh(new T.SphereGeometry(.1*k,20,14),bronzeM,0,0,0,ball);for(const s of[-1,1]){const n=new T.Group();n.position.set(0,s*.1*k,0);mesh(cyl(.012*k,.012*k,.08*k,0,s*.04*k,0,6),bronzeM,0,0,0,n);mesh(cyl(.012*k,.012*k,.07*k,s*.035*k,s*.08*k,0,6).rotateZ(Math.PI/2),bronzeM,0,0,0,n);ball.add(n)}
 // the ball spins around the axis through the two support pipes (x)
 ball.rotation.order='XYZ';g.userData.ball=ball;S.add(g);return g}
{const[x,z]=HT;mesh(new T.BoxGeometry(1.6,.08,1),wood,x,G+1.0,z);for(const a of[-1,1])for(const b of[-1,1])mesh(new T.BoxGeometry(.08,1,.08),wood,x+a*.7,G+.5,z+b*.4);
 AEO=aeolipile(1.6);AEO.position.set(x,G+1.17,z);
 mesh(new T.BoxGeometry(.5,.18,.3),wood,x-.55,G+1.13,z+.1);mesh(new T.CylinderGeometry(.04,.04,.3,8).rotateZ(Math.PI/2),LM('#efe6d2'),x-.5,G+1.25,z+.1)}
const AFIRE=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff9a3a',blending:T.AdditiveBlending,depthWrite:false,opacity:.8}));AFIRE.position.set(HT[0],G+1.12,HT[1]);AFIRE.scale.setScalar(.35);S.add(AFIRE);
const STM=[];for(let i=0;i<10;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#ffffff',transparent:true,depthWrite:false,opacity:0}));S.add(s);STM.push(s)}
// ---------- the docks: warehouses and moored galleys (they burn in 48 BC) ----------
const WHS=[[40,9,22,7,9],[66,10,18,6,10]];WHS.forEach(([x,z,a,h,d])=>{mesh(new T.BoxGeometry(a,h,d),plasterM,x,G+h/2,z);const r=mesh(prism(),roofM,x,G+h+1,z);r.scale.set(a+.8,2,d+.8)});
const GA=galley(),GB=galley();GA.position.set(30,-.2,-9);GA.rotation.y=Math.PI/2;GB.position.set(60,-.2,-10);GB.rotation.y=Math.PI/2+.06;
// city houses all around
{const h=[];for(let i=0;i<420&&h.length<170;i++){const x=-260+hash(i,11)*520,z=12+hash(i,12)*320;if(z<80&&x>-48&&x<85)continue;if(z<75&&Math.abs(x+25)<16)continue;h.push([x,z,7+hash(i,13)*9,5+hash(i,14)*7,7+hash(i,15)*8,(hash(i,16)-.5)*.2])}houses(h,'roman',()=>1)}
palms([[-34,22],[-38,36,1.2],[34,24],[38,38,1.1],[-30,64],[30,66,1.2]]);
// people on the quay
crowd(person('#fff',true),walkers(18,60,120,3,12,7),['#efe6d2','#b5553a','#d9c9a6','#6f8a94']);
// the Pharos across the harbour
const PH=pharos(PHX,PHZ,3);
// ---------- fire and smoke ----------
const FS=[[30,3,-9],[26,2.5,-9],[34,3,-9],[60,3,-10],[56,2.5,-10],[64,3,-10],[40,G+8,9],[35,G+8,9],[45,G+8,9],[66,G+7,10],[62,G+7,10],[70,G+7,10]];
const FIR=[],SMK=[];for(let i=0;i<36;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:i%3==0?'#ffd24a':i%3==1?'#ff6a12':'#e8400a',blending:i%3==0?T.AdditiveBlending:T.NormalBlending,transparent:true,depthWrite:false,opacity:0}));S.add(s);FIR.push(s)}
for(let i=0;i<40;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#4f4842',transparent:true,depthWrite:false,opacity:0}));S.add(s);SMK.push(s)}
// ---------- the imagined steam engine on the quay (What if) ----------
const EN=new T.Group();EN.position.set(-25,G,8);S.add(EN);let ENWHEEL,ENBALL;
{mesh(new T.BoxGeometry(7,1.6,3.4),brickM,0,.8,0,EN);const b=new T.CylinderGeometry(1.25,1.25,5.4,22);b.rotateZ(Math.PI/2);mesh(b,ironM,-.4,2.85,0,EN);
 for(const x of[-2.6,-.4,1.8])mesh(new T.TorusGeometry(1.27,.07,6,24).rotateY(Math.PI/2),bronzeM,x,2.85,0,EN);
 mesh(cyl(.45,.55,8,2.3,5.6,-.6,14),brickM,0,0,0,EN);mesh(cyl(.62,.62,.4,2.3,9.7,-.6,14),ironM,0,0,0,EN);
 for(const s of[-1,1])mesh(cyl(.09,.09,1.6,-1.6,4.6,s*.55,8),bronzeM,0,0,0,EN);
 ENBALL=new T.Group();ENBALL.position.set(-1.6,5.5,0);mesh(new T.SphereGeometry(.75,22,16),bronzeM,0,0,0,ENBALL);for(const s of[-1,1])mesh(cyl(.08,.08,.7,s*.32,0,s*.82,6).rotateX(Math.PI/2),bronzeM,0,0,0,ENBALL);EN.add(ENBALL);
 ENWHEEL=new T.Group();ENWHEEL.position.set(-3.9,3.2,1.9);mesh(new T.TorusGeometry(2.3,.16,8,32),ironM,0,0,0,ENWHEEL);for(let i=0;i<8;i++){const sp=mesh(new T.BoxGeometry(.12,4.5,.12),ironM,0,0,0,ENWHEEL);sp.rotation.z=i*Math.PI/8}EN.add(ENWHEEL);
 const glow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff8a2a',blending:T.AdditiveBlending,depthWrite:false,opacity:.9}));glow.position.set(1.8,1.2,1.75);glow.scale.setScalar(1.4);EN.add(glow)}
const ESM=[];for(let i=0;i<14;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#e8e2da',transparent:true,depthWrite:false,opacity:0}));S.add(s);ESM.push(s)}
// ---------- timing ----------
const tR=L.real.start,tSc=L.sci.start,tTw=L.twist.start,tIm=L.imagine.start,tRi=L.ripple.start,tAs=L.ask.start,tLo=L.loop.start;
const y300=w('real','300'),y48=w('twist','48'),tFade=w('twist','faded');
const FIRE=t=>Math.max(1-ss(2.6,3.6,t),Math.min(ss(w('twist','caesars')-.1,w('twist','fire',1)+.4,t),1-ss(w('twist','library')-.2,tFade+.4,t)));
const KEEP=t=>t<w('twist','library')?1.01:t<tIm?mix(1.01,.04,ss(w('twist','library'),L.twist.end,t)):mix(.04,1.01,ss(tIm+.2,L.imagine.end+.4,t));
const WHATIF=t=>Math.min(ss(tIm-.1,tIm+.6,t),1-ss(L.ripple.end+.1,tAs+.6,t));
const ENUP=t=>ss(w('ripple','grow')-.2,w('ripple','engine')+.2,t);
const A0=[HT[0],G+1.17+1.06,HT[1]];
const CK=[[0,[50,12,-36],[8,6,40]],[L.hook.end,[40,10,-24],[4,6,44]],
 [w('real','kings'),[10,5.5,20],[0,5,56]],[w('real','scrolls'),[3,4.4,34],[0,4.3,57]],
 [w('sci','eratosthenes'),[-5,4.5,25],[-15,3,33]],[w('sci','earth'),[-6,7,22],[-15,1.6,33]],
 [w('sci','hero'),[9.5,3.6,30],[HT[0],G+2,HT[1]]],[w('sci','steam'),[10.8,G+1.9,31.6],A0],[w('sci','toy'),[10.6,G+2,31.4],A0],[w('sci','toy')+.6,[10.4,G+2.2,31.2],A0],
 [w('twist','twist')+.25,[12,7,25],[26,4,-2]],[w('twist','fire'),[8,16,18],[34,3,-6]],[w('twist','docks'),[6,9,-6],[42,4,2]],[w('twist','scrolls',0),[9,10,-8],[48,6,8]],
 [tFade,[4,5,33],[0,4.5,57]],[L.twist.end,[2,4.6,35],[0,4.4,57]],
 [w('imagine','funded'),[1,4.6,35.5],[0,4.6,57]],
 [w('ripple','engine'),[-11,6,22],[-26,4.5,8]],[w('ripple','ahead'),[-2,22,10],[-40,3,40]],[w('ripple','myth'),[30,34,-36],[-10,4,60]],
 [tAs+1.2,[44,22,-40],[0,5,40]],[DUR+.4,[50,12,-36],[8,6,40]]];
const FOV=t=>58-26*Math.min(ss(w('sci','hero')+.2,w('sci','steam'),t),1-ss(w('sci','toy')+.2,w('twist','fire'),t))-14*Math.min(ss(w('real','kings'),w('real','scrolls'),t),1-ss(w('real','scrolls')+.4,w('sci','eratosthenes'),t))-14*Math.min(ss(tFade-.6,tFade,t),1-ss(L.imagine.end,w('ripple','engine'),t));
// traveler: on the quay, then by Hero's table, then by the engine
const TK=[[0,6,6],[L.hook.end+1.5,9,16],[w('sci','hero')-.4,HT[0]+.3,HT[1]+1.7]];const tpos=t=>[kf(TK.map(k=>[k[0],k[1]]),t),kf(TK.map(k=>[k[0],k[2]]),t)];
// ---------- per frame ----------
function update(t){C.fov=FOV(t);C.updateProjectionMatrix();moveCamera(CK,t);updateCrowds(t);updateBirds(t,0,40,10);
 if(t<w('imagine','now')+.6){const p=tpos(t),q=tpos(t+.15),sp=Math.hypot(q[0]-p[0],q[1]-p[1])/.15;moveTraveler(t,p[0],terr(p[0],p[1]),p[1],sp>.1?Math.atan2(q[0]-p[0],q[1]-p[1]):(t>w('sci','hero')?Math.PI+.4:-.6),clamp(sp/1.3))}
 else{const x=-20.5,z=12.5;moveTraveler(t,x,G,z,-2.2,0)}
 // Hero's toy spins, steam puffs from the nozzles
 AEO.userData.ball.rotation.x=t*9;AFIRE.material.opacity=.7+.2*Math.sin(t*13);
 STM.forEach((s,i)=>{const u=(t*1.6+i/STM.length)%1,a=t*9+i*.9;s.position.set(A0[0]+(u*.5)*(i%2?1:-1),A0[1]+u*.5+.05,A0[2]+Math.sin(a)*.12);s.scale.setScalar(.06+u*.35);s.material.opacity=.45*(1-u)});
 // the scrolls fade away over centuries, then come back in the imagined world
 setScrolls(KEEP(t));const wi=WHATIF(t);scrollU.gl.value=wi;
 // fire and smoke at the docks
 const f=FIRE(t);FIR.forEach((s,i)=>{const p=FS[i%FS.length];const u=(t*1.3+hash(i,8))%1;s.position.set(p[0]+(hash(i,3)-.5)*4,p[1]+.8+u*4,p[2]+(hash(i,4)-.5)*2.5);s.scale.set((2.6+2.2*hash(i,5))*(1-.5*u),(3.6+2.6*hash(i,5))*(1-.3*u),1);s.material.opacity=f*(i%3==0?.8:.95)*Math.sin(Math.min(1,u*1.2)*Math.PI)});
 SMK.forEach((s,i)=>{const p=FS[i%FS.length],u=(t*.13+hash(i,6))%1;s.position.set(p[0]+u*14+(hash(i,7)-.5)*4,p[1]+3+u*38,p[2]+u*6);s.scale.setScalar(5+u*26);s.material.opacity=f*.8*Math.sin(u*Math.PI)});
 // the imagined engine rises from the quay
 const e=ENUP(t);EN.visible=e>0;EN.scale.set(1,Math.max(.001,e),1);ENWHEEL.rotation.z=-t*2.4;ENBALL.rotation.x=t*6;
 ESM.forEach((s,i)=>{const u=(t*.25+i/ESM.length)%1;s.position.set(-25+2.3+u*6,G+10+u*22,8-.6+u*3);s.scale.setScalar(2+u*12);s.material.opacity=e*.55*Math.sin(u*Math.PI)});
 // light: warm late afternoon, darker and redder when the docks burn, golden in the imagined world
 sun.intensity=4.1-1.2*f+.3*wi;HEMI.intensity=.78-.15*f;S.fog.color.set('#e7cfa8').lerp(CO.set('#b08a6e'),f*.5);R.toneMappingExposure=1.02+.06*wi;
 S.fog.density=mix(.00042,.00022,ss(15,40,C.position.y));const G2=cr(CK,2,t);aimShadows(clamp(G2[0],-60,80),0,clamp(G2[2],-20,70),clamp(28+C.position.y*1.5,30,170))}
// ---------- overlay ----------
const bc=v=>v<0?`${-v} BC`:`AD ${v}`;
const YR=t=>t<y300-.05?null:t<y48?Math.round(kf([[y300,-300],[w('sci','eratosthenes'),-240],[y48-.05,-48]],t)):t<tFade?-48:Math.round(mix(-48,391,ss(tFade,L.twist.end+.2,t)));
function graphics(t){const y=YR(t),wi=WHATIF(t);
 // the hook, big in the first seconds
 {const a=Math.min(ss(0,.25,t),1-ss(2.6,3.1,t));if(a>0){X.globalAlpha=a;tx('WHAT IF',Wd/2,1010,'800 120px BC',YE,'center',16);tx('IT NEVER BURNED?',Wd/2,1150,'800 120px BC',WH,'center',16);X.globalAlpha=1}}
 if(t>2.8)counter('YEAR',y==null?'???':bc(y),t>tFade+.3&&t<tIm?'LAST BRANCH:':(wi>.5?'TIMELINE:':null),t>tFade+.3&&t<tIm?'AD 391':'WHAT IF');
 callouts([[tR,w('real','maybe')-.1,'ABOUT 300 BC,',' EGYPT'],[w('real','maybe')-.1,tSc-.1,'SCROLLS:',' NOBODY KNOWS'],[tSc,w('sci','and')-.05,'ERATOSTHENES',' MEASURES EARTH'],[w('sci','and')-.05,tTw-.1,'A STEAM ENGINE',' (TOY)'],
  [tTw,w('twist','caesars')-.1,'NO ONE',' GREAT FIRE'],[w('twist','caesars')-.1,w('twist','library')-.1,'48 BC:',' THE DOCKS BURN'],[w('twist','library')-.1,tIm-.1,'IT FADED',' OVER CENTURIES'],
  [tIm,L.ripple.end+.2,'WHAT IF',' IT STAYED?'],[L.ripple.end+.2,DUR+1,'BETTER',' OR THE SAME?']],t);
 tag('LIBRARY',[0,G+LH+3,LZ],fade(t,.4,L.hook.end+.6),170,560);
 tag('SCROLLS',[-4,G+4,SHZ],fade(t,w('real','kings')+.2,tSc+.2),180,600);
 tag('GNOMON',[GN[0],G+6,GN[1]],fade(t,w('sci','eratosthenes')-.1,w('sci','and')),170,600);
 {const a=fade(t,w('sci','measured'),w('sci','and'));if(a>0){const[x,z]=GN;line3([[x,G+7.2,z],[x+3.2,G+.3,z-1.1]],a)}}
 tag("HERO'S ENGINE",[HT[0],G+2.3,HT[1]],fade(t,w('sci','spinning')-.1,tTw+.1),170,600);
 tag('DOCKS',[40,G+9,9],fade(t,w('twist','docks')-.2,w('twist','library')),170,600);
 tag('SHELVES EMPTY',[0,G+3.5,SHZ],fade(t,w('twist','slowly'),tIm),170,600);
 tag('IMAGINED ENGINE',[-25,G+8,8],fade(t,w('ripple','engine')-.1,w('ripple','some')+.3),170,600);
 // a gold frame while we are in the imagined timeline
 if(wi>0){X.globalAlpha=wi*.85;X.strokeStyle=YE;X.lineWidth=10;X.strokeRect(24,24,Wd-48,Ht-48);X.globalAlpha=1}}
