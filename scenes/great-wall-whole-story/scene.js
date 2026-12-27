// ---------- The Great Wall, the whole story. Three zones in one world (metres):
// M = Ming mountains near Beijing down to the sea: the wall follows the ridge crest z = zw(x), x -1700..2390; plain and Shanhai Pass gate at x~1960; sea for x > ~2330 (Old Dragon's Head)
// E = steppe and loess hills (Warring States and Qin earth walls) around x = -7000; wall line z = wE(x)
// D = Gobi desert (Han reed-and-gravel wall along z = 0, beacon towers on its north side) around x = 9000 ----------
const H0=S.children.find(o=>o.isHemisphereLight);const hemi=new T.HemisphereLight('#cfe0ff','#7a6a48',.4);S.add(hemi);
C.far=400000;C.updateProjectionMatrix();
const zw=x=>70*Math.sin(x/380)+35*Math.sin(x/150+1);
const crest=x=>x<2300?mix(6,150+70*Math.sin(x/520+.4)+30*Math.sin(x/210+2),ss(2230,1680,x)):6-(x-2300)*.16;
const wE=x=>40*Math.sin((x+7000)/300);
function terrM(x,z){const d=z-zw(x),ad=Math.abs(d),k=ss(2250,1650,x);const cr=crest(x);
 let base=mix(4,14,k)+55*k*n2(x*.003,z*.003)*ss(90,400,ad)+260*k*n2(x*.0016+3,z*.0016)*ss(220,800,ad)+120*k*Math.pow(n2(x*.005+9,z*.005),2)*ss(160,500,ad);
 let y=base+Math.max(0,cr-base)*Math.exp(-Math.pow(Math.max(0,ad-4.5)/(95+40*n2(x*.004,1)),1.35));
 y+=(4+3*k)*n2(x*.035,z*.035)*ss(7,30,ad);
 const coast=2335+30*Math.sin(z*.012)+15*Math.sin(z*.04);y=mix(y,-12-6*n2(x*.01,z*.01),ss(coast-30,coast+60,x));return y}
const terrE=(x,z)=>6+60*n2(x*.0025,z*.0025)+18*n2(x*.009+5,z*.009)+3*n2(x*.05,z*.05);
const terrD=(x,z)=>2+2.5*n2(x*.008,z*.008)+.6*n2(x*.05,z*.05)+16*n2(x*.002,z*.002)*ss(80,500,Math.abs(z));
function terr(x,z){if(x<-3500)return terrE(x,z);if(x>5000)return terrD(x,z);return terrM(x,z)}
const wallY=x=>terr(x,zw(x));
// ---------- materials ----------
const brickBody=st=>`vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));float u=abs(nn.x)>abs(nn.z)?wp.z:wp.x;float v=abs(nn.y)>.7?wp.z:wp.y;float D=length(wp-cameraPosition);bool stn=${st};
 vec2 sz=stn?vec2(1.,.45):vec2(.42,.13);vec2 q=vec2(u,v)/sz;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float e=min(min(f.x,1.-f.x)*sz.x/sz.y,min(f.y,1.-f.y));
 float jn=mix(mix(.72,1.,smoothstep(.0,.16,e)),.95,smoothstep(25.,140.,D));vec3 c=stn?vec3(.80,.75,.66):vec3(.70,.69,.66);
 c*=(.9+.16*h21(floor(q)))*jn*(.78+.36*fb(vec2(u,v)*.12))*(1.-.18*smoothstep(.55,.8,fb(vec2(u*.3,v*.9)+3.)));diffuseColor.rgb*=c*1.25;`;
const wallBM=mat({color:'#fff'},brickBody('lp.y<-.2'));
const towerBM=mat({vertexColors:true},brickBody('lp.y<-3.5'));
const gateBM=mat({vertexColors:true},brickBody('lp.y<4.'));
const earthBody=`float D=length(wp-cameraPosition);float r=fract(wp.y/.13);float l=smoothstep(.0,.12,r)*smoothstep(1.,.85,r);vec3 c=mix(vec3(.62,.50,.34),vec3(.76,.64,.46),fb(vec2(wp.x+wp.z,wp.y*6.)*.4));
 c*=mix(1.,.86+.14*l,1.-smoothstep(20.,90.,D));c*=.85+.3*fb(vec2(wp.x*.7+wp.z*.7,wp.y*3.));diffuseColor.rgb*=c*1.0;`;
const earthM=mat({color:'#fff'},earthBody),earthVM=mat({vertexColors:true},earthBody);
const reedM=mat({color:'#fff'},`float D=length(wp-cameraPosition);float r=fract(wp.y/.34);float u=wp.x+wp.z;float reed=step(.78,r);vec3 g=mix(vec3(.58,.52,.42),vec3(.72,.66,.54),fb(vec2(u*3.,wp.y*9.)));
 vec3 rd=mix(vec3(.46,.36,.20),vec3(.66,.54,.30),fb(vec2(u*12.,wp.y*2.)));vec3 c=mix(g,rd,reed*(1.-smoothstep(40.,160.,D)*.6));c*=.82+.3*fb(vec2(u,wp.y)*.25);diffuseColor.rgb*=c*1.25;`);
// ---------- ground ----------
function pathGround(){const nx=820,nz=360,g=new T.PlaneGeometry(1,1,nx,nz),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=-2700+(p.getX(i)+.5)*6400,v=-p.getY(i)*2,z=zw(x)+Math.sign(v)*(Math.abs(v)*.12+Math.pow(Math.abs(v),3)*.88)*3200;p.setXYZ(i,x,terrM(x,z),z)}g.computeVertexNormals();
 const m=mat({color:'#fff'},`float D=length(wp-cameraPosition);vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));float st=1.-nn.y;float nr=1.-smoothstep(60.,500.,D);float big=fb(wp.xz*.006),md=fb(wp.xz*.06),fi=mix(.5,fb(wp.xz*1.6),nr);
 vec3 gr=mix(vec3(.22,.30,.12),vec3(.40,.44,.18),big)*(.7+.45*md+.3*(fi-.3));vec3 rk=mix(vec3(.42,.40,.36),vec3(.58,.55,.50),md)*(.8+.3*fi);vec3 c=mix(gr,rk,smoothstep(.28,.55,st+.15*md));
 c=mix(c,vec3(.25,.33,.14)*(.6+.5*fb(wp.xz*.4)),smoothstep(.55,.75,fb(wp.xz*.03+7.))*(1.-smoothstep(.3,.5,st))*.8);c=mix(c,vec3(.70,.62,.46),smoothstep(3.5,.5,wp.y));diffuseColor.rgb=c;`);
 const me=new T.Mesh(g,m);me.receiveShadow=true;me.frustumCulled=false;S.add(me);return me}
// flat far land for the views from very high up
const FAR=(()=>{const g=new T.PlaneGeometry(500000,500000,1,1);g.rotateX(-Math.PI/2);const m=mat({color:'#fff'},`float big=fb(wp.xz*.00008),md=fb(wp.xz*.0006),sm=fb(wp.xz*.004);vec3 c=mix(vec3(.24,.31,.13),vec3(.40,.43,.20),big)*(.7+.5*md)*(.8+.35*sm);c=mix(c,vec3(.50,.47,.40)*(.8+.3*sm),smoothstep(.55,.75,fb(wp.xz*.0015+2.))*.7);c=mix(c,vec3(.55,.50,.36),smoothstep(.6,.8,fb(wp.xz*.0002+4.))*.6);float sea=smoothstep(2600.,3400.,wp.x+3000.*sin(wp.z*.00005));c=mix(c,vec3(.10,.24,.34),sea);diffuseColor.rgb=c;`);const me=new T.Mesh(g,m);me.position.y=-2;S.add(me);return me})();
const marks=[];const mark=()=>S.children.length;
// ---------- ZONE M: mountains, Ming wall, towers, gate, kiln, sea ----------
const m0=mark();
pathGround();const SEA=sea(3400,0,0,2600,9000);
// the wall: boxes along the ridge crest, merlons on the north (outside) edge, a low parapet on the south edge
const GX0=1960;const WALLS=[],MER=[],PAR=[],TW=[],TWR=[],TWRU=[];const XS=[];{let x=-1700;while(x<2392){XS.push(x);x+=3.2}}
const ruinAt=x=>x<-1050;
const walk=x=>Math.max(wallY(x)+7.4,6.5);// walkway height
for(let i=0;i<XS.length-1;i++){const a=XS[i],b=XS[i+1];if(ruinAt(a)&&hash(i,7)>.86)continue;if(Math.abs(a-GX0)<15)continue;const ya=walk(a),yb=walk(b),za=zw(a),zb=zw(b);
 const ry=Math.atan2(b-a,zb-za),hl=Math.hypot(b-a,zb-za),rx=-Math.atan2(yb-ya,hl);let top=(ya+yb)/2;const bot=(wallY(a)+wallY(b))/2-2.2;if(ruinAt(a))top=bot+(top-bot)*(.72+.2*hash(i,8));const Hh=top-bot;const cx=(a+b)/2,cz=(za+zb)/2;
 WALLS.push([cx,bot+Hh/2,cz,6.2,Hh,Math.hypot(hl,yb-ya)+.25,ry,rx]);const px=Math.cos(ry),pz=-Math.sin(ry);
 if(!ruinAt(a)||hash(i,9)>.5){const sl=Math.sin(ry),cl=Math.cos(ry);for(const u of[-.8,.8])MER.push([cx+px*2.85+sl*u,top+.65,cz+pz*2.85+cl*u,.5,1.3,.85,ry,rx]);MER.push([cx-px*2.85,top+.5,cz-pz*2.85,.45,1,Math.hypot(hl,yb-ya)+.2,ry,rx])}}
const WALLI=inst(box,wallBM,WALLS);inst(box,wallBM,MER);
const head=x=>Math.atan2(1,(zw(x+1)-zw(x-1))/2);
// towers every ~190 m, a few with small roofed rooms; the far west ones are ruins
const TX=[];for(let x=-1640;x<2250;x+=150+70*hash(x,3))TX.push(x);
const tA=[],tB=[],tR=[];TX.forEach((x,i)=>{if(Math.abs(x-1960)<45)return;const p=[x,walk(x),zw(x),1,1,1,head(x)];if(ruinAt(x))tR.push(p);else if(i%3==1)tB.push(p);else tA.push(p)});
inst(watchtowerG(false),towerBM,tA);inst(watchtowerG(true),towerBM,tB);inst(watchtowerG(false,3.5),towerBM,tR);
// fuel piles on the tower roofs
{const F=[];[...tA,...tB].forEach(p=>{for(let k=0;k<3;k++)F.push([p[0]+(k-1)*2.2*Math.cos(p[6])+3.2*Math.sin(p[6]),p[1]+8.6+.45,p[2]-(k-1)*2.2*Math.sin(p[6])+3.2*Math.cos(p[6]),1.4,.9,1.4,k])});inst(new T.CylinderGeometry(.5,.7,1,7),LM('#6b5236'),F)}
// Shanhai Pass: gate tower in the wall on the coastal plain
const GX=1960;const GATE=gateTower(GX,wallY(GX)-.2,zw(GX),head(GX)-Math.PI/2,gateBM);
// Old Dragon's Head: fortress tip in the sea
{const x=2392,y=walk(2390);sc(mesh(box,wallBM,x+8,y-12,zw(2390)),22,24,22);const M=[];for(let k=-10;k<=10;k+=2.2)for(const s of[-1,1])M.push([x+8+k,y+.75,zw(2390)+s*10.8,1.1,1.5,.6],[x+8+s*10.8,y+.75,zw(2390)+k,.6,1.5,1.1]);inst(box,wallBM,M);mesh(watchtowerG(true),towerBM,x+8,y,zw(2390)).scale.set(.8,.8,.8)}
// construction site on the plain (inside the wall): unfinished wall with its earth core showing, scaffolding, kiln, brick stacks
const SITE=[2080,zw(2080)+95];const sy=terr(...SITE);
{const[x0,z0]=SITE;sc(mesh(box,earthM,x0,sy+3.2,z0),26,6.4,4.2);sc(mesh(box,wallBM,x0-7,sy+1.6,z0+2.35),12,3.2,.5);sc(mesh(box,wallBM,x0-3,sy+4.2,z0+2.35),4,2,.5);sc(mesh(box,wallBM,x0-7,sy+1.6,z0-2.35),12,3.2,.5);
 const P=[];for(let k=0;k<7;k++)for(const s of[-1,1])P.push([x0-12+k*3,sy+4,z0+s*3.6,.14,8,.14]);for(let k=0;k<6;k++)for(const s of[-1,1])P.push([x0-10.5+k*3,sy+3.4,z0+s*3.6,3.2,.12,.14],[x0-10.5+k*3,sy+6.6,z0+s*3.6,3.2,.12,.14]);inst(box,wood,P);
 sc(mesh(box,LM('#7a5a3a'),x0,sy+6.75,z0+3.6),21,.12,1.4);
 mesh(kilnG(),new T.MeshLambertMaterial({vertexColors:true}),x0+6,terr(x0+6,z0+26),z0+26).rotation.y=-.4;mesh(kilnG(),new T.MeshLambertMaterial({vertexColors:true}),x0-16,terr(x0-16,z0+30),z0+30).rotation.y=.5}
const KF=[SITE[0]+6-1.34,terr(SITE[0]+6,SITE[1]+26)+.8,SITE[1]+26+3.35];const kGlow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff8a30',blending:T.AdditiveBlending,depthWrite:false}));kGlow.position.set(KF[0],KF[1],KF[2]);kGlow.scale.setScalar(4);S.add(kGlow);
const MORT=mesh(cyl(.45,.35,.5,0,0,0,12),LM('#cfc6b0'),SITE[0]-2,sy+.25,SITE[1]+5.5);mesh(new T.CircleGeometry(.4,12).rotateX(-Math.PI/2),LM('#f2eee2'),SITE[0]-2,sy+.51,SITE[1]+5.5);
// trees on the slopes, a village on the plain
{const Tl=[];for(let i=0;i<1400;i++){const x=-1700+hash(i,1)*3900,d=(hash(i,2)-.5)*1300;if(Math.abs(d)<22)continue;const z=zw(x)+d,y=terrM(x,z);if(y<2||x>2250)continue;const s=.8+.8*hash(i,3);Tl.push([x,y-.2,z,s,s,s,hash(i,4)*6])}inst(oak,vcM,Tl)}
houses([[1880,zw(1880)+150,9,4,7,.1],[1895,zw(1895)+168,8,4,7,.1],[1915,zw(1915)+150,10,4.5,7,.1],[1935,zw(1935)+172,8,4,6,.1],[1960,zw(1960)+152,9,4,7,0],[1985,zw(1985)+170,8,4,7,0],[2010,zw(2010)+150,10,4,7,0]],'medieval');
marks.push(['M',m0,mark()]);
// ---------- ZONE E: steppe, rammed earth walls of the Warring States and Qin ----------
const e0=mark();
ground('grass',-7000,0,2600,380);
{const W=[];for(let x=-8600;x<-5400;x+=3){const a=x,b=x+3;const ya=terrE(a,wE(a)),yb=terrE(b,wE(b)),za=wE(a),zb=wE(b),ry=Math.atan2(b-a,zb-za),hl=Math.hypot(b-a,zb-za);const er=x<-7300||x>-6400?.45+.25*n2(x*.02,3):1;const h=5*er;W.push([(a+b)/2,(ya+yb)/2+h/2-1,(za+zb)/2,5.5*(1.3-.3*er),h+1,hl+.3,ry,-Math.atan2(yb-ya,hl)])}inst(box,earthM,W)}
// a second, older wall further south: worn down into a long low hill
{const W=[];for(let x=-8000;x<-6000;x+=4){const z=260+30*Math.sin(x/200);W.push([x,terrE(x,z)+.3,z,4.8,2.4,9,Math.PI/2+Math.atan(Math.cos(x/200)*30/200)])}inst(new T.SphereGeometry(.5,10,6),earthM,W)}
// earth towers on the Qin wall
{const P=[];for(let x=-8400;x<-5500;x+=420){const z=wE(x)-6;P.push([x,terrE(x,z)+3.5,z,6,8,6])}inst(box,earthM,P)}
// building site: a wooden frame on top of the half-built wall, workers with rammers
const FX=-6800,FZ=wE(-6800)+40,FY=terrE(FX,FZ);
const FRAME=new T.Group();S.add(FRAME);const FBODY=sc(mesh(box,earthM,FX,FY,FZ),14,1,3);
{for(const s of[-1,1]){sc(mesh(box,wood,0,0,s*1.7,FRAME),14,1.3,.14);for(let k=-6;k<=6;k+=2)sc(mesh(box,LM('#5a3e24'),k,0,s*1.85,FRAME),.16,2.2,.16)}for(let k=-6;k<=6;k+=3)sc(mesh(box,LM('#5a3e24'),k,.55,0,FRAME),.1,.1,3.8);FRAME.position.set(FX,FY,FZ)}
const RAM=[];for(let i=0;i<6;i++){const w=new T.Group();FRAME.add(w);w.position.set(-5+i*2,.65,(i%2?.5:-.5));mesh(person(['#8a7a5a','#6a5a40','#9a8a6a'][i%3],false),vcM,0,0,0,w);const r=new T.Group();w.add(r);mesh(cyl(.05,.05,1.7,0,.85,0,6),wood,0,0,0,r);mesh(cyl(.13,.15,.32,0,.1,0,8),LM('#6a4a2a'),0,0,0,r);r.position.set(0,0,.38);RAM.push([w,r,hash(i,4)*6.28])}
// heap of soil and baskets beside it
mesh(new T.SphereGeometry(4,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,.45,1),earthM,FX+12,FY-.2,FZ+8);
marks.push(['E',e0,mark()]);
// ---------- ZONE D: Gobi desert, Han wall of reeds and gravel, beacon towers ----------
const d0=mark();
ground('sand',9000,0,2600,380);
{const W=[];for(let x=7000;x<11000;x+=3){const ya=terrD(x,0),er=x>9400?.5+.4*n2(x*.01,7):1;const h=3.6*er,ww=3.4;W.push([x+1.5,ya+h/2-.6,0,3.1,h+.6,ww*(.9+.1*er),0,0]);}inst(box,reedM,W.map(w=>[w[0],w[1],w[2],w[6+0]*0+3.1,w[4],w[5]*0+3.05,Math.PI/2]))}
const BX=[7600,8800,10000,11200];inst(beaconTowerG(),earthVM,BX.map(x=>[x,terrD(x,-30)-.2,-30,1,1,1,0]));
// a few reed bundles sticking out of the near wall face
{const R=[];for(let i=0;i<400;i++){const x=8300+hash(i,1)*400,l=Math.floor(hash(i,2)*10);R.push([x,terrD(x,0)-.6+.34*l+.3,1.55+.12*hash(i,3),.04,.03,.6,hash(i,4)])}inst(box,LM('#a8894e'),R)}
// donkey caravan of traders on the road south of the wall
const CAR=[];for(let i=0;i<10;i++)CAR.push([0,0,0,0,1]);crowd(donkeyG,CAR,['#fff']);const CARM=crowds[crowds.length-1][0];
const TRAD=[];for(let i=0;i<5;i++)TRAD.push([0,0,0,0,1]);crowd(person('#7a5a3a',true),TRAD,['#8a5a3a','#5a6a7a','#9a7a4a']);const TRADM=crowds[crowds.length-1][0];
marks.push(['D',d0,mark()]);
// ---------- people and riders that move between zones ----------
function army(geo,n,cols){const g=geo.clone(),ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,5)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,CO.set(cols[i%cols.length]).multiplyScalar(.85+.3*hash(i,9)));S.add(m);m.visible=false;return m}
function swing(m,v){const a=m.geometry.attributes.ph;for(let i=0;i<a.count;i++)a.array[i*2+1]=v;a.needsUpdate=true}
function place(m,n,fn){m.visible=true;for(let i=0;i<n;i++){const[x,y,z,h,s=1]=fn(i);E.set(0,h,0);Q.setFromEuler(E);m.setMatrixAt(i,M4.compose(V.set(x,y,z),Q,SC.set(s,s,s)))}m.instanceMatrix.needsUpdate=true}
const RIDE=army(horseG,60,['#fff','#e8d8c8','#d8c8b8']);
const SOLD=army(person('#5a5048',false),700,['#ffffff','#e0d8d0','#d0c4b8']);
const BAN=new T.InstancedMesh(new T.PlaneGeometry(1,1.4).translate(.5,0,0),LM('#fff',{side:T.DoubleSide}),80);BAN.frustumCulled=false;S.add(BAN);BAN.visible=false;
const POLE=new T.InstancedMesh(new T.CylinderGeometry(.04,.04,4.2,5).translate(0,2.1,0),wood,80);POLE.frustumCulled=false;S.add(POLE);POLE.visible=false;
const WORK=army(person('#9a8a6a',false),40,['#ffffff','#e8dcc8','#d8c8b0','#c8c0b0']);
const TOUR=army(person('#ffffff',false),90,['#d0493b','#3c7fd0','#f0c030','#4a9a5a','#f8f2e8','#9a5ac0']);
const ARCH=army(person('#8a3a2a',false),24,['#ffffff','#e8d8d0']);
// smoke columns: pool of sprites; smoke(i,x,y,z,a) places column i
const PUFF=[];const NP=16;for(let c=0;c<16;c++)for(let j=0;j<NP;j++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#d8d2c8',transparent:true,depthWrite:false,opacity:.8}));s.visible=false;S.add(s);PUFF.push(s)}
function smoke(c,x,y,z,t,a=1,col='#a8a298',sz=1){for(let j=0;j<NP;j++){const s=PUFF[c*NP+j];const k=((t*.11+j/NP+hash(c,j)*.02)%1);s.visible=a>0;s.position.set(x+(Math.sin(j*2.1+t*.3)*k*3+k*k*14)*sz,y+1+k*55*sz,z+Math.cos(j*1.7)*k*3*sz);s.scale.setScalar((2.5+k*13)*sz);s.material.opacity=a*.85*(1-k)*Math.min(1,k*8);s.material.color.set(col)}}
const FIRE=[];for(let c=0;c<12;c++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffa040',blending:T.AdditiveBlending,depthWrite:false}));s.visible=false;S.add(s);FIRE.push(s)}
const MOON=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#fff4dc',fog:false,depthWrite:false}));MOON.scale.setScalar(900);S.add(MOON);const MOOND=mesh(new T.CircleGeometry(150,32),new T.MeshBasicMaterial({color:'#f6f0e0',fog:false}),0,0,0);MOOND.castShadow=false;
const zoneObjs=Object.fromEntries(marks.map(([k,a,b])=>[k,S.children.slice(a,b)]));
function showZone(z){for(const k in zoneObjs)for(const o of zoneObjs[k])o.visible=(k==z)}
// ---------- lighting moods ----------
const ENV={day:{sun:[.55,.62,.35],si:3.8,sc:'#fff1dc',hi:.75,hc:'#cfe0ff',h0:.6,ex:1.0,fog:.00028,fc:'#c3d3e0'},
 gold:{sun:[-.75,.22,.45],si:3.6,sc:'#ffc890',hi:.7,hc:'#ffd8b0',h0:.55,ex:1.0,fog:.0003,fc:'#e6cfae'},
 dusk:{sun:[-.85,.1,.3],si:2.2,sc:'#ff9a60',hi:.8,hc:'#9fb0e0',h0:.5,ex:1.08,fog:.0004,fc:'#b89aa0'},
 grey:{sun:[.3,.5,.4],si:1.7,sc:'#e8ecf0',hi:.95,hc:'#d0d8e0',h0:.7,ex:1.05,fog:.0005,fc:'#a9b3bb'},
 desert:{sun:[.45,.7,.3],si:4.2,sc:'#fff0d0',hi:.7,hc:'#e0d8c8',h0:.6,ex:.98,fog:.00025,fc:'#e2d4b8'},
 night:{sun:[.3,.55,-.4],si:1.1,sc:'#a8c0ff',hi:1.25,hc:'#7890c8',h0:.8,ex:1.5,fog:.0005,fc:'#3a4868'},
 high:{sun:[.55,.62,.35],si:3.4,sc:'#fff1dc',hi:.8,hc:'#cfe0ff',h0:.6,ex:1.0,fog:.0000035,fc:'#b8cce0'}};
function setEnv(k,alt=0){const e=ENV[k];sunD.set(...e.sun).normalize();sun.intensity=e.si;sun.color.set(e.sc);hemi.intensity=e.hi;hemi.color.set(e.hc);H0.intensity=e.h0;R.toneMappingExposure=e.ex;S.fog.density=k=='high'?mix(.00026,.0000035,clamp(alt/20000)):e.fog;S.fog.color.set(e.fc);FOG.set(e.fc);seas.forEach(m=>m.uniforms.fc.value=FOG);
 const sk=S.userData.sky;sk.material.uniforms.sd.value=sunD;MOON.visible=MOOND.visible=(k=='dusk'||k=='night')}
// ---------- shots: [mood, camera from, look from, camera to, look to, place, fov] ----------
const G=(x,z,h)=>[x,terr(x,z)+h,z];
const N=(x,off,h)=>{const z=zw(x),a=head(x);return[x+Math.cos(a)*off,walk(x)+h,z-Math.sin(a)*off]};// point beside the wall: off>0 = north (outside)
const NG=(x,off,h)=>{const z=zw(x),a=head(x),px=x+Math.cos(a)*off,pz=z-Math.sin(a)*off;return[px,terr(px,pz)+h,pz]};
const SP={
a1:['gold',N(285,-14,7),N(345,0,4),N(300,-12,6.5),N(355,0,4),'M'],
a2:['gold',N(-300,-180,120),N(100,0,10),N(-150,-160,110),N(250,0,10),'M'],
a3:['day',N(560,-16,6),TXn(560),N(585,-15,9),TXn(560),'M'],
a4:['gold',N(GX,90,25),[GX,wallY(GX)+14,zw(GX)],N(GX,70,18),[GX,wallY(GX)+15,zw(GX)],'M'],
a5:['gold',N(-700,-900,600),N(900,0,0),N(-500,-800,560),N(1200,0,0),'M',50],
a6:['gold',N(55,-1,3.4),N(100,0,1.6),N(66,-1,3.4),N(110,0,1.6),'M'],
a7:['gold',[2330,30,zw(2330)-160],[2380,12,zw(2380)],[2300,26,zw(2300)-140],[2380,12,zw(2380)],'M'],
b1:['day',N(-200,-6,2.2),N(-120,0,9),N(-185,-6,2.4),N(-105,0,12),'M'],
b2:['dusk',N(-420,-30,14),N(-200,0,30),N(-380,-30,14),N(-160,0,34),'M'],
b3:['day',N(300,9,3),N(312,0,1.4),N(300,9,3.2),N(314,0,1.4),'M'],
b4:['high',N(300,-60,120),N(300,0,0),N(300,-300,1000),N(300,0,0),'M'],
b5:['high',N(300,-300,1000),N(300,0,0),N(310,-900,10000),N(310,0,0),'M'],
b6:['high',N(310,-900,10000),N(310,0,0),N(320,-6000,60000),N(320,0,0),'M',40],
b7:['day',N(700,-120,60),N(800,0,5),N(740,-110,50),N(840,0,5),'M'],
c1:['gold',G(-7500,-70,25),G(-7100,wE(-7100),2),G(-7420,-60,22),G(-7000,wE(-7000),2),'E'],
c2:['day',G(-6600,-70,20),G(-6900,0,4),G(-6560,-60,18),G(-6850,0,4),'E'],
c3:['gold',G(-6300,-160,14),G(-6400,-40,3),G(-6250,-150,12),G(-6350,-30,3),'E'],
c4:['day',[FX-10,FY+5,FZ+11],[FX-1,FY+1.5,FZ],[FX-7,FY+4.6,FZ+12],[FX+1,FY+1.5,FZ],'E'],
c5:['day',[FX+12,FY+6,FZ+10],[FX,FY+2,FZ],[FX+10,FY+7,FZ+13],[FX,FY+2.6,FZ],'E'],
c6:['gold',G(-7700,330,12),G(-7300,265,2),G(-7600,335,10),G(-7200,262,2),'E'],
c7:['day',G(-7150,wE(-7150)+9,2.4),G(-7150,wE(-7150),2.2),G(-7144,wE(-7144)+8.5,2.2),G(-7144,wE(-7144),2.2),'E'],
c8:['gold',G(-8600,-100,70),G(-7000,0,0),G(-8300,-90,60),G(-6700,0,0),'E'],
d1:['day',G(-6560,40,22),G(-6690,-20,3),G(-6580,50,20),G(-6700,-10,3),'E'],
d2:['grey',G(-7600,-60,12),G(-7700,0,4),G(-7580,-50,11),G(-7680,0,4),'E'],
d3:['gold',G(-6880,-40,8),G(-6895,-150,2),G(-6885,-45,7.5),G(-6900,-140,2),'E'],
d4:['day',G(-6600,95,13),G(-6680,30,1),G(-6590,92,12),G(-6670,36,1),'E'],
d5:['grey',G(-6200,30,7),G(-6250,wE(-6250),3),G(-6215,28,6.6),G(-6265,wE(-6265),3),'E'],
d6:['dusk',G(-5900,60,10),G(-6000,wE(-6000),3),G(-5880,55,9),G(-5980,wE(-5980),3),'E'],
d7:['day',G(-8400,120,60),G(-7600,0,0),G(-8300,100,50),G(-7500,0,0),'E'],
d8:['dusk',G(-5700,-40,25),G(-6300,0,5),G(-5720,-30,22),G(-6350,0,5),'E'],
e1:['desert',[7100,40,90],[7900,4,0],[7250,34,80],[8100,4,0],'D'],
e2:['desert',[8215,5,34],[8250,2,12],[8240,5,36],[8262,2,12],'D'],
e3:['desert',[8600,2.4,-12],[8640,2,0],[8620,2.4,-11],[8670,2,0],'D'],
e4:['desert',[8495,4.4,7],[8500,3.6,1.5],[8505,4.1,6.5],[8510,3.4,1.5],'D'],
e5:['desert',[9600,6,14],[9640,3,0],[9620,5,13],[9660,3,0],'D'],
e6:['desert',[8770,10,-58],[8800,8,-30],[8830,9,-60],[8800,9,-30],'D'],
e7:['dusk',[7000,40,-160],[8600,10,-30],[7200,36,-150],[8900,10,-30],'D',50],
e8:['dusk',[9900,30,-90],[9400,4,0],[9850,26,-80],[9300,4,0],'D'],
f1:['gold',N(-100,-260,140),N(300,0,0),N(0,-240,120),N(400,0,0),'M'],
f2:['day',NG(1750,330,30),NG(1830,170,0),NG(1775,320,26),NG(1850,150,0),'M'],
f3:['grey',NG(1680,110,8),NG(1725,185,1),NG(1690,105,7),NG(1730,170,1),'M'],
f4:['day',[SITE[0]-30,sy+16,SITE[1]+26],[SITE[0],sy+3,SITE[1]],[SITE[0]-20,sy+13,SITE[1]+30],[SITE[0]+4,sy+3,SITE[1]],'M'],
f5:['day',[SITE[0]+18,sy+4.5,SITE[1]+9],[SITE[0]+13,sy+3,SITE[1]],[SITE[0]+19,sy+4,SITE[1]+6],[SITE[0]+13,sy+3,SITE[1]],'M'],
f6:['day',[SITE[0]+18,sy+5,SITE[1]+40],[SITE[0]+7,sy+2,SITE[1]+26],[SITE[0]+14,sy+4,SITE[1]+42],[SITE[0]+6,sy+2,SITE[1]+26],'M'],
f7:['day',[SITE[0]-4,sy+2.6,SITE[1]+8],[SITE[0]-2,sy+.5,SITE[1]+5.5],[SITE[0]-6,sy+2.8,SITE[1]+7],[SITE[0]-4,sy+1.4,SITE[1]+2.4],'M'],
f8:['day',[SITE[0]-9,sy+3.4,SITE[1]+6.5],[SITE[0]-6,sy+2,SITE[1]+2.4],[SITE[0]-12,sy+3.2,SITE[1]+7],[SITE[0]-8,sy+2,SITE[1]+2.4],'M'],
f9:['day',N(462,48,0),N(478,0,-3),N(492,46,-1),N(500,0,-3),'M'],
g1:['day',N(800,-300,180),N(1000,0,0),N(900,-280,160),N(1100,0,0),'M'],
g2:['day',TXo(1,14,4),TXo(1,0,6),TXo(1,13,6),TXo(1,0,8),'M'],
g3:['day',TXo(1,-22,-3),TXo(1,0,3),TXo(1,-19,-2),TXo(1,0,4),'M'],
g4:['day',TXo(1,10,14),TXo(1,0,9),TXo(1,12,13),TXo(1,0,9),'M'],
g5:['day',TXo(2,-40,10),TXo(2,0,18),TXo(2,-34,8),TXo(2,0,26),'M'],
g6:['dusk',TXo(2,-60,4),TXo(2,0,30),TXo(2,-52,3),TXo(2,0,36),'M'],
g7:['day',N(-250,-420,230),N(500,0,30),N(-150,-400,210),N(700,0,30),'M',50],
h1:['day',NG(1525,40,10),NG(1585,105,1),NG(1535,38,9),NG(1590,95,1),'M'],
h2:['grey',N(1200,40,30),N(1300,0,5),N(1240,40,28),N(1330,0,5),'M'],
h3:['grey',[1760,34,zw(1760)+330],[1820,3,zw(1820)+235],[1775,30,zw(1775)+325],[1830,3,zw(1830)+228],'M'],
h4:['grey',N(GX-200,-200,60),N(GX,0,0),N(GX-160,-170,50),N(GX,0,0),'M'],
h5:['grey',NG(GX+70,170,22),NG(GX,40,0),NG(GX+50,160,20),NG(GX,30,0),'M'],
h6:['grey',N(GX+4,40,4),N(GX,0,-3),N(GX+3,34,3),N(GX,0,-3),'M'],
h7:['gold',N(GX-60,-70,20),N(GX,0,-4),N(GX-40,-60,18),N(GX,0,-4),'M'],
h8:['gold',N(GX+150,-260,90),N(GX,0,0),N(GX+180,-230,80),N(GX+60,0,0),'M'],
i1:['gold',N(200,6,2.6),N(230,0,1.4),N(225,6,2.4),N(255,0,1.4),'M'],
i2:['day',N(-600,-200,150),N(-200,0,0),N(-500,-180,140),N(-100,0,0),'M'],
i3:['day',N(900,-12,6),N(940,0,1),N(930,-12,6),N(970,0,1),'M'],
i4:['day',N(-1000,-500,320),N(700,0,0),N(-850,-460,300),N(900,0,0),'M',50],
i5:['desert',[10400,40,-80],[9600,3,0],[10300,36,-70],[9500,3,0],'D'],
i6:['day',G(-5600,-120,60),G(-6800,0,0),G(-5700,-110,55),G(-6900,0,0),'E'],
i7:['high',N(300,-1400,1800),N(500,0,0),N(300,-1700,2600),N(600,0,0),'M',58],
i8:['high',N(300,-1700,2600),N(600,0,0),N(500,-1500,2200),N(1200,0,0),'M',58],
j1:['desert',[10150,5,10],[10200,2,0],[10180,4.6,9],[10230,2,0],'D'],
j2:['grey',N(-1300,-60,25),N(-1200,0,0),N(-1270,-55,22),N(-1170,0,0),'M'],
j3:['day',N(600,-30,12),N(650,0,2),N(630,-28,11),N(680,0,2),'M'],
j4:['gold',N(100,-2,3.2),N(130,0,1.8),N(120,-2,3.2),N(150,0,1.8),'M'],
j5:['gold',N(1300,-500,300),N(2300,0,0),N(1500,-480,280),N(2350,0,0),'M',52],
j6:['gold',N(300,-40,30),N(345,0,4),N(286,-15,7.5),N(345,0,4),'M']};
function TXn(x){const t=TX.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a);return[t,walk(t)+5,zw(t)]}
function TXo(k,off,h){const ref=[560,770,1000][k]??560;const t=TX.reduce((a,b)=>Math.abs(b-ref)<Math.abs(a-ref)?b:a);return N(t,off,h)}
const Lid=Object.keys(L);
const SH=Lid.map(id=>{const s=SP[id];return[L[id].start-(id=='a1'?L[id].start:.35),s[1],s[2],s[3],s[4],s[0],id,s[5],s[6]||58]});
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};window.SHT=SH.map((s,i)=>[s[0],i+1<SH.length?SH[i+1][0]:DUR]);
const LA=new T.Vector3(),CP=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5;let k=(t-s[0])/(e-s[0]);k=s[6].startsWith('b')&&['b4','b5','b6'].includes(s[6])?ss(0,1,k):k*.3+.7*ss(0,1,k);
 if(['b4','b5','b6'].includes(s[6])){const lg=(a,b)=>Math.exp(mix(Math.log(Math.max(a,1)),Math.log(Math.max(b,1)),k));CP.set(mix(s[1][0],s[3][0],k),lg(s[1][1],s[3][1]),mix(s[1][2],s[3][2],k))}
 else CP.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));
 C.position.copy(CP);{const g=terr(CP.x,CP.z)+1.6;if(C.position.y<g)C.position.y=g}C.position.y+=Math.sin(t*1.3)*.04;C.lookAt(LA);if(C.fov!=s[8]){C.fov=s[8];C.updateProjectionMatrix()}
 C.near=C.position.y>3000?20:.3;C.updateProjectionMatrix();C.updateMatrixWorld();S.userData.sky.position.copy(C.position)}
// ---------- per frame ----------
const off=m=>{m.visible=false};
function update(t,i){const s=SH[i],id=s[6],zn=s[7];pU.tm.value=t;cam(t,i);setEnv(s[5],C.position.y);showZone(zn);FAR.visible=true;if(C.position.y>7000){for(const o of zoneObjs.M)o.visible=false}
 [RIDE,SOLD,WORK,TOUR,ARCH,BAN,POLE].forEach(off);PUFF.forEach(off);FIRE.forEach(off);trav_.visible=false;
 if(MOON.visible){const p=C.position;MOON.position.set(p.x+5200,p.y+1700,p.z-1600);MOOND.position.copy(MOON.position);MOOND.lookAt(p)}
 const sh=C.position.distanceTo(LA);aimShadows(LA.x*.7+C.position.x*.3,LA.y,LA.z*.7+C.position.z*.3,clamp(sh*1.1,30,700));
 // the traveler
 const T_=(x,pace=0,off2=-1.2,h2)=>{const p=N(x,off2,0);moveTraveler(t,p[0],p[1],p[2],h2??head(x),pace)};
 if(['a1','j6'].includes(id))T_(330+(t-s[0])*.4,.5,-1.5);
 else if(['a6','j4','i1'].includes(id))T_((id=='a6'?72:id=='j4'?132:236)+(t-s[0])*.9,.9,-.8);
 else if(['a3','b1','f9'].includes(id))T_(id=='a3'?570:id=='b1'?-112:478,0,-1.6,head(id=='a3'?570:0)+(id=='f9'?Math.PI:0));
 else if(id=='b3')T_(306,0,-1.9);
 else if(id=='i3')T_(945+(t-s[0])*.8,.8,-.5);
 else if(['c4','c5'].includes(id))moveTraveler(t,FX-3,FY,FZ+5,Math.PI*.9,0);
 else if(id=='c7')moveTraveler(t,-7146,terrE(-7146,wE(-7146)+3.6),wE(-7146)+3.6,0,0);
 else if(id=='e5'||id=='j1'){const x=id=='e5'?9644:10206;moveTraveler(t,x,terrD(x,2.6),2.6,Math.PI,0)}
 else if(id=='e2')moveTraveler(t,8330+(t-s[0])*1.1,terrD(8330,12),12,Math.PI/2,1);
 else if(id=='e6')moveTraveler(t,8806,terrD(8806,-24),-24,Math.PI,0);
 else if(['f4','f5','f6','f7','f8'].includes(id))moveTraveler(t,SITE[0]+2,sy,SITE[1]+8,Math.PI*.9,0);
 else if(id=='g2'||id=='g4'){const q=TXo(1,0,0),p=N(q[0]+3,1.5,8.6);moveTraveler(t,p[0],p[1],p[2],head(q[0])+Math.PI/2,0)}
 else if(id=='h6'){const p=N(GX+9,22,0);moveTraveler(t,p[0],terr(p[0],p[2]),p[2],head(GX)+Math.PI,0)}
 swing(RIDE,['b3','h5'].includes(id)?.04:1);swing(ARCH,.04);swing(WORK,1);
 // horses side by side on the walkway (b3), riders on the steppe and the plain
 if(id=='b3')place(RIDE,5,k=>{const p=N(316,(k-2)*1.15,0);return[p[0],p[1],p[2],head(316)+Math.PI,1]});
 if(['c3','d3'].includes(id))place(RIDE,40,k=>{const x=-6420+(k%10)*6+hash(k,1)*4-(t-s[0])*6*(id=='d3'?-1:1)*0,zz=-190+(t-s[0])*9+Math.floor(k/10)*6+hash(k,2)*3;return[x+(id=='d3'?-500:0),terrE(x+(id=='d3'?-500:0),zz)-.05,zz,0,1]});
 if(['f2','f3','h1','h5'].includes(id)){const n=id=='h5'?60:45;place(RIDE,n,k=>{const x=(id=='f2'?1810:id=='f3'?1700:id=='h1'?1560:GX-20)+(k%12)*5+hash(k,1)*3,zz=zw(x)-(id=='h1'?120:id=='h5'?70:200)-Math.floor(k/12)*6+(id=='h5'?0:(t-s[0])*(id=='h1'?5:7));return[x,terrM(x,zz)-.05,zz,id=='h5'?0:0,1]})}
 // soldiers: Qin army (black banners), rebels on the plain, the Manchu army through the gate, archers on the tower
 if(id=='d4'||id=='d1'){const n=id=='d4'?700:300;place(SOLD,n,k=>{const x=-6700+(k%35)*2.2-(t-s[0])*1.4*0,zz=10+Math.floor(k/35)*2.4+(t-s[0])*1.3;return[x+(hash(k,3)-.5)*.6,terrE(x,zz),zz-(id=='d1'?40:0),0,1]});
  BAN.visible=POLE.visible=true;for(let j=0;j<40;j++){const x=-6700+(j%8)*10,zz=10+Math.floor(j/8)*11+(t-s[0])*1.3-(id=='d1'?40:0),y=terrE(x,zz);put(POLE,j,x+.6,y,zz,1,1,1);E.set(0,.4*Math.sin(t*2+j),0);Q.setFromEuler(E);BAN.setMatrixAt(j,M4.compose(V.set(x+.6,y+3.4,zz),Q,SC.set(1,1,1)));BAN.setColorAt(j,CO.set('#1a1a1e'))}POLE.instanceMatrix.needsUpdate=BAN.instanceMatrix.needsUpdate=true;if(BAN.instanceColor)BAN.instanceColor.needsUpdate=true}
 if(id=='h3')place(SOLD,300,k=>{const x=1790+(k%25)*2.4,zz=zw(x)+260-Math.floor(k/25)*2.4-(t-s[0])*1.3;return[x,terrM(x,zz),zz,Math.PI,1]});
 if(id=='h7'){const g=GATE.g;place(SOLD,300,k=>{const lane=k%6,row=Math.floor(k/6);const zz=-60+((t-s[0])*1.4+row*2.2)%110;const w=new T.Vector3((lane-2.5)*.75,0,zz).applyAxisAngle(new T.Vector3(0,1,0),g.rotation.y);const x=GX+w.x,z=zw(GX)+w.z;return[x,Math.max(terrM(x,z),wallY(GX)-.2),z,g.rotation.y,1]})}
 if(['d5','f4','f6','f8','d6'].includes(id)){const ez=id[0]=='d';place(WORK,ez?24:30,k=>{if(ez){const x=-6260+k*3+Math.sin(t*.4+k)*1.5,zz=wE(x)+6+(k%3)*2;return[x,terrE(x,zz),zz,Math.PI/2+(k%2?Math.PI:0),1]}
  const x=SITE[0]-14+(k%10)*3+Math.sin(t*.5+k)*2,zz=SITE[1]+(k<10?5:k<20?-5:14)+Math.cos(t*.3+k);return[x,terr(x,zz),zz,(k%2?1:-1)*Math.PI/2,1]})}
 if(['g2','g3','g4','g5'].includes(id)){const p=TXo(1,0,0),a=head(p[0]);place(ARCH,8,k=>{const u=(k%4-1.5)*2.4,v=k<4?4.6:-4.6;return[p[0]+Math.sin(a)*u+Math.cos(a)*v,p[1]+8.6,p[2]+Math.cos(a)*u-Math.sin(a)*v,a+(k<4?-Math.PI/2:Math.PI/2),1]});}
 if(id=='j3')place(TOUR,90,k=>{const x=560+k*1.4+((t*.8+k*7)%10)*(k%2?1:-1),p=N(x,(hash(k,2)-.5)*4,0);return[p[0],p[1],p[2],head(x)+(k%2?0:Math.PI),1]});
 // building the earth wall: layers grow, the frame steps up
 FRAME.visible=FBODY.visible=zn=='E';if(zn=='E'){let lv=0;if(id=='c5')lv=ss(L.c5.start,L.c5.end,t)*2.4;else if(id=='c4')lv=ss(L.c4.start+4,L.c4.end,t)*.5;else if(['c6','c7','c8'].includes(id))lv=2.4;FBODY.scale.y=2+lv;FBODY.position.y=FY+FBODY.scale.y/2-.1;FRAME.position.y=FY+FBODY.scale.y+.55;
  RAM.forEach(([w,r,p])=>{r.position.y=.9+.55*Math.max(0,Math.sin(t*3.2+p))})}
 // caravan in the desert
 if(zn=='D'){CAR.forEach((p,k)=>{p[0]=8240+(t-L.e1.start)*1.1-k*3.2;p[2]=12+Math.sin(k)*.4;p[1]=terrD(p[0],p[2]);p[3]=Math.PI/2;p[4]=0});TRAD.forEach((p,k)=>{p[0]=8243+(t-L.e1.start)*1.1-k*6.5;p[2]=13.2;p[1]=terrD(p[0],p[2]);p[3]=Math.PI/2;p[4]=0});
  [CARM,TRADM].forEach((m,j)=>{const l=j?TRAD:CAR;l.forEach((p,k)=>{E.set(0,p[3],0);Q.setFromEuler(E);m.setMatrixAt(k,M4.compose(V.set(p[0],p[1],p[2]),Q,SC.set(1,1,1)))});m.instanceMatrix.needsUpdate=true;m.visible=true})}
 // smoke and fire signals
 if(id=='e6')smoke(0,8800,terrD(8800,-30)+10,-30,t,ss(L.e6.start+2,L.e6.start+4,t));
 if(id=='e7')BX.forEach((x,k)=>{const a=ss(L.e7.start+.5+k*1.3,L.e7.start+1+k*1.3,t);const f=FIRE[k];f.visible=a>0;f.position.set(x,terrD(x,-30)+11.5,-30);f.scale.setScalar(a*(28+3*Math.sin(t*9+k)))});
 if(['g4','g5','g6'].includes(id)){const p=TXo(id=='g4'?1:2,0,8.6);smoke(0,p[0],p[1],p[2],t,id=='g4'?0:1,'#8e8880',1.6)}
 if(id=='g7'){let c=0;for(let k=0;k<TX.length&&c<14;k++){const x=TX[k];if(x<-200||x>1300)continue;const p=N(x,0,8.6);smoke(c,p[0],p[1],p[2],t+k*3,ss(L.g7.start+c*.5,L.g7.start+c*.5+.8,t),'#7e7870',3);c++}}
 if(id=='h2'||id=='h4')for(let c=0;c<3;c++){const x=1700+c*140;const p=N(x,0,8.6);smoke(c,p[0],p[1],p[2],t+c*4,.8,'#8a8580')}
 if(zn=='M'){kGlow.scale.setScalar(3.5+.5*Math.sin(t*7));smoke(15,SITE[0]+6,KF[1]+4,SITE[1]+26,t,['f4','f6'].includes(id)?.7:0,'#9a948c')}
 // the gate opens
 const op=id=='h6'?ss(L.h6.start+2,L.h6.end-.5,t):(id=='h7'||id=='h8')?1:0;GATE.doors.forEach((d,j)=>d.rotation.y=(j?-1:1)*op*1.7)}
// ---------- overlay ----------
const CH={b1:['PART 1','THE SPACE MYTH'],c1:['PART 2','WALLS OF EARTH'],d1:['PART 3','THE FIRST EMPEROR'],e1:['PART 4','INTO THE DESERT'],f1:['PART 5','THE BRICK WALL'],g1:['PART 6','SMOKE AND FIRE'],h1:['PART 7','THE OPEN GATE'],i1:['PART 8','HOW LONG IS IT?'],j1:['PART 9','TODAY']};
const yr=y=>y<0?(-y)+' BC':'AD '+y;
function hud(t){const s=id=>L[id].start-.3;
 if(t>=s('b4')&&t<s('b7')){const h=C.position.y;return['HEIGHT',h<1000?Math.round(h/10)*10+' M':(h/1000).toFixed(h<10000?1:0)+' KM']}
 if(t>=s('i4')&&t<s('j1')){const k=[[L.i4.start,0],[at('i4','8850')+.1,8850],[L.i5.start,8850],[L.i6.start,15400],[at('i7','21196'),21196]];return['LENGTH COUNTED',Math.round(kf(k,t)).toLocaleString('en-US')+' KM',t>at('i6','43721')?'SITES':null,t>at('i6','43721')?'43,721':'']}
 if(t<s('b1'))return['LENGTH','21,196 KM'];
 if(t<s('c1'))return['WALKWAY','6 M WIDE'];
 if(t<s('d1')){return['YEAR',yr(Math.round(kf([[L.c1.start,-700],[L.c8.end,-260]],t)/10)*10)]}
 if(t<s('e1'))return['YEAR',yr(Math.round(kf([[L.d1.start,-221],[L.d8.start,-221],[L.d8.end,-206]],t)))];
 if(t<s('f1')){let v=Math.round(kf([[L.e1.start,-200],[L.e7.end,-100],[L.e8.start+3,-100],[L.e8.end,220]],t)/10)*10;if(v==0)v=10;return['YEAR',yr(v)]}
 if(t<s('g1'))return['YEAR',yr(Math.round(kf([[L.f1.start,1368],[L.f2.end,1368],[L.f3.start+3,1449],[L.f8.end,1500],[L.f9.start+2,1505]],t)))];
 if(t<s('h1'))return['YEAR','AD 1500s'];
 if(t<s('i1'))return['YEAR',yr(Math.round(kf([[L.h1.start,1550],[L.h2.start+3,1644]],t)))];
 if(t<s('i4'))return['YEAR',yr(Math.round(kf([[L.i1.start,1650],[L.i3.start,1980],[L.i3.end,2007]],t)))];
 return['MING WALL LEFT','~8% INTACT']}
const TAGS={a3:['MING TOWER · 1500s',()=>TXn(560),.6],a4:['SHANHAI PASS',()=>[GX,wallY(GX)+26,zw(GX)],.6],a7:["OLD DRAGON'S HEAD",()=>[2400,walk(2390)+4,zw(2390)],.6],b3:['6 M',()=>N(316,0,2.6),.6],
 c4:['RAMMED EARTH',()=>[FX,FY+1,FZ],.6],c6:['WORN-DOWN WALL',()=>G(-7400,268,2),.6],c7:['LAYERS',()=>G(-7147,wE(-7147)+2.6,2),.6],d7:['QIN WALL (EARTH)',()=>G(-7400,wE(-7400),4),.6],
 e4:['REEDS AND GRAVEL',()=>[8503,3.2,1.6],.6],e6:['BEACON TOWER',()=>[8800,terrD(8800,-30)+9,-30],.6],f5:['EARTH CORE',()=>[SITE[0]+13,sy+5,SITE[1]],.6],f6:['BRICK KILN',()=>[SITE[0]+6,sy+5,SITE[1]+26],.6],f7:['LIME + STICKY RICE',()=>[SITE[0]-2,sy+.6,SITE[1]+5.5],.6],
 f9:['7.8 M',()=>N(485,4.6,-4),.6],g3:['ARCHER WINDOWS',()=>TXo(1,-5.4,3.6),.6],g4:['FUEL',()=>TXo(1,3.2,9.3),.6],h4:['SHANHAI PASS',()=>[GX,wallY(GX)+24,zw(GX)],.6],h6:['THE GATE',()=>[GX,wallY(GX)+7,zw(GX)],.6],j2:['RUINS',()=>N(-1200,0,0),.6],j3:['RESTORED',()=>N(660,0,2),.6]};
function graphics(t){const i=shotAt(t),id=SH[i][6];const h=hud(t);counter(h[0],h[1],h[2],h[3]);
 for(const k in CH){const a=L[k].start;chapter(CH[k][0],CH[k][1],fade(t,a,a+3.4,.35,.35))}
 if(t<L.b1.start)chapter('','THE GREAT WALL',fade(t,L.a7.start+.2,L.a7.end+1.2,.4,.4));
 callouts([[L.a2.start,L.a2.end,'2,000+',' YEARS'],[L.a3.start,L.a3.end,'1,700+',' YEARS YOUNGER'],[L.b2.start,L.b2.end,'1932',' "SEEN FROM THE MOON"'],[L.b6.start,L.b6.end,'~400 KM',' SPACE STATION'],[L.b7.start,L.b7.end,'MYTH',' BUSTED'],
  [L.c2.start,L.c2.end,'7TH CENTURY',' BC'],[L.d1.start,L.d1.end,'221 BC',' CHINA UNITED'],[L.d4.start,L.d4.end,'300,000',' MEN'],[L.d6.start,L.d6.end,'NO BODIES',' FOUND IN THE WALL'],[L.d8.start,L.d8.end,'15',' YEARS OF QIN'],
  [L.e4.start,L.e4.end,'LAYER',' BY LAYER'],[L.e5.start,L.e5.end,'2,000+',' YEARS STANDING'],[L.f3.start,L.f3.end,'1449',' EMPEROR CAPTURED'],[L.f7.start,L.f7.end,'STICKY',' RICE'],[L.f8.start,L.f8.end,'STILL',' DEBATED'],
  [L.g5.start,L.g5.end,'1 SMOKE + 1 SHOT',' = ~100 ENEMIES'],[L.g6.start,L.g6.end,'"WOLF SMOKE"',' · DEBATED'],[L.h2.start,L.h2.end,'1644',' MING FALLS'],[L.h6.start,L.h6.end+1.5,'GATE',' OPENED'],[L.h8.start,L.h8.end,'268',' YEARS OF QING'],
  [L.i3.start,L.i3.end,'5-YEAR',' SURVEY'],[L.i8.start,L.i8.end,'>50%',' OF EARTH\'S CIRCUMFERENCE'],[L.j2.start,L.j2.end,'~1,960 KM',' VANISHED'],[L.j4.start,L.j4.end,'3',' MYTHS BUSTED']],t);
 const tg=TAGS[id];if(tg)tag(tg[0],tg[1](),fade(t,L[id].start+.4,L[id].end+.2),150)}
window.thumb=()=>{const t=L.a1.start+3;const i=shotAt(t);update(t,i);C.fov=52;C.updateProjectionMatrix();const p=N(150,-34,24);C.position.set(...p);C.lookAt(...N(360,0,6));C.updateMatrixWorld();S.userData.sky.position.copy(C.position);R.render(S,C);X.drawImage(R.domElement,0,0);
 const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(.5,'rgba(4,8,20,0)');g.addColorStop(1,'rgba(4,8,20,.85)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('3 MYTHS ABOUT THE GREAT WALL',960,1000,'800 128px BC',YE,'center',24);return cv.toDataURL('image/jpeg',.94)};
