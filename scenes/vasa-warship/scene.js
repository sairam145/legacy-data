// ---------- The Vasa, Stockholm 1628. Layout in metres (simplified): water at y=0 · quay below the castle at x 0, z -45 (north shore) · the voyage runs east along x · Södermalm cliffs on the south shore (z ~ +150) · gap in the cliffs at Tegelviken x ~1240 · wreck site SK=(1300,40) at 32 m · Skeppsholmen with the shipyard at 520,-210 · Beckholmen 1500,-30 · Djurgården (museum) x>1850 · inquest hall far west at -2600,-700 ----------
const H0=S.children.find(o=>o.isHemisphereLight);const hemi=new T.HemisphereLight('#cfe0ff','#7a6a48',.4);S.add(hemi);
const SK=[1300,40],YARD=[425,-205],QY=[0,-21],MUS=[2060,-160],HALL=[-2600,-700];
const zN=x=>-45-330*ss(150,450,x)+20*Math.sin(x*.01)*ss(150,300,x);
const zS=x=>150+30*Math.sin(x*.0045+1)+110*ss(1120,1210,x)*ss(1360,1270,x);
const gapK=x=>ss(1150,1210,x)*ss(1340,1280,x);
function landD(x,z){let d=zN(x)-z;d=Math.max(d,z-zS(x));const sk=1-Math.hypot((x-520)/150,(z+210)/75);d=Math.max(d,sk*70);const bk=1-Math.hypot(x-1500,z+30)/95;d=Math.max(d,bk*90);d=Math.max(d,x-1850-120*Math.sin(z*.004));return d}
function terr(x,z){const d=landD(x,z);const n=n2(x*.01,z*.01);
 let land=3+4*n+2*n2(x*.04,z*.04);
 if(z>0&&x<1850){const ds=z-zS(x);land+=36*ss(4,55,ds)*(1-.8*gapK(x))+6*n2(x*.02,z*.02)*ss(10,60,ds)}
 if(z<0&&x<300)land+=5*ss(0,80,zN(x)-z);
 const sea=-5-27*ss(0,130,-d)-3*n2(x*.006,z*.006);
 let y=mix(sea,land,ss(-6,6,d));
 const ws=Math.hypot(x-SK[0],z-SK[1]);y=mix(y,-32,ss(140,60,ws));
 if(Math.hypot((x-YARD[0])/70,(z-YARD[1])/30)<1)y=mix(y,3.2,ss(1,.8,Math.hypot((x-YARD[0])/70,(z-YARD[1])/30)));
 if(Math.abs(x-MUS[0])<110&&Math.abs(z-MUS[1])<70)y=6;
 if(x<-2000)y=8;
 return y}
// ground: mud under water, sand at the edge, grass, rock on the cliffs
const groundM=mat({color:'#fff'},`float D=length(wp-cameraPosition);vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));float st=1.-abs(nn.y);float nr=1.-smoothstep(60.,600.,D);float big=fb(wp.xz*.004),md=fb(wp.xz*.05),fi=mix(.5,fb(wp.xz*1.7),nr);
 vec3 c=mix(vec3(.22,.32,.12),vec3(.40,.44,.18),big)*(.72+.42*md+.3*(fi-.3));
 c=mix(c,vec3(.45,.42,.36)*(.7+.5*md+.2*fi),smoothstep(.35,.6,st)*step(4.,wp.y));
 c=mix(c,vec3(.58,.52,.40)*(.8+.3*md),1.-smoothstep(.6,2.2,wp.y));
 c=mix(c,vec3(.27,.25,.21)*(.75+.4*md+.2*fi),1.-smoothstep(-1.5,-.2,wp.y));
 diffuseColor.rgb=c;`);
{const n=520,size=9000,g=new T.PlaneGeometry(1,1,n,n),p=g.attributes.position;const f=a=>Math.sign(a)*(Math.abs(a)*.14+Math.pow(Math.abs(a),3)*.86)*size;for(let i=0;i<p.count;i++){const x=650+f(p.getX(i)*2),z=f(-p.getY(i)*2);p.setXYZ(i,x,terr(x,z),z)}g.computeVertexNormals();const me=new T.Mesh(g,groundM);me.receiveShadow=true;me.frustumCulled=false;S.add(me)}
const SEA=sea(0,0,0,60000,60000);C.far=30000;C.updateProjectionMatrix();
const WL=new T.Mesh(new T.PlaneGeometry(3000,3000).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#3f86a8',transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide}));WL.position.y=0;S.add(WL);
const UNDER=new T.Mesh(new T.PlaneGeometry(60000,60000).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#4f9a96',side:T.BackSide}));UNDER.position.y=-.02;S.add(UNDER);
// ---------- the city: castle, old town, churches, Södermalm, windmills ----------
castle(-70,-140,1.9);
{const L2=[];for(let i=0;i<260;i++){const x=-520+hash(i,1)*760,z=-60-hash(i,2)*360;if(Math.hypot(x+70,z+140)<75)continue;if(z>zN(x)-8)continue;L2.push([x,z,7+hash(i,3)*6,7+hash(i,4)*7,8+hash(i,5)*5,Math.round(hash(i,6)*3)*Math.PI/2])}houses(L2,'medieval');
 const S2=[];for(let i=0;i<220;i++){const x=-500+hash(i,11)*1500,z=zS(-500+hash(i,11)*1500)+60+hash(i,12)*260;if(gapK(x)>.3)continue;S2.push([x,z,6+hash(i,13)*5,5+hash(i,14)*4,7+hash(i,15)*4,hash(i,16)*1.5])}houses(S2,'medieval');}
const spireM=LM('#3e5a54');function church(x,z,h){const y=terr(x,z);mesh(box,plaster,x,y+h*.3,z).scale.set(12,h*.6,26);mesh(box,plaster,x,y+h*.35,z-16).scale.set(8,h*.7,8);mesh(new T.ConeGeometry(4.6,h*.6,8),spireM,x,y+h*.7+h*.3,z-16);mesh(prism(),roofM,x,y+h*.6+2.5,z).scale.set(13,5,27)}
church(-230,-250,46);church(60,-260,38);church(400,520,40);church(-200,420,34);
const MILLS=[[200,330],[560,360],[880,300],[-60,340]].map(([x,z])=>{mesh(windmG,vcM,x,terr(x,z),z).rotation.y=-.3;const s=mesh(sailG,vcM,x,terr(x,z)+9,z+3);return s});
trees(oak,420,-600,1900,7,170,420,(x,z)=>z>0&&z>zS(x)+20&&terr(x,z)>4);
trees(oak,160,1850,2600,8,0,500,(x,z)=>x>1900&&terr(x,z)>2);
// quay and pier below the castle
const QUAY=mesh(merge([[new T.BoxGeometry(220,2.2,12).translate(0,.7,-48),'#6d5a44'],...Array.from({length:23},(_,i)=>[cyl(.25,.25,4,-110+i*10,-1,-42.5,6),'#4a3a2a'])]),vcM);
const crates=inst(box,wood,Array.from({length:26},(_,i)=>[-80+hash(i,21)*170,2.2+.4,-50+hash(i,22)*6,1+hash(i,23),.8+hash(i,24)*.6,1+hash(i,25),hash(i,26)]));
// spectators on the quay and along the shore
const SPEC=walkers(120,-100,110,-56,-49,31,(x,z)=>1.8);crowd(person('#5a4a3a',true),SPEC,['#6b4a34','#2e3a5a','#7a2a22','#d8ccb0','#3a4a2a','#1e1e22']);
// ---------- the shipyard on Skeppsholmen ----------
const YG=new T.Group();S.add(YG);
{const P=[];for(let i=0;i<20;i++)P.push([new T.BoxGeometry(1.2,.6,8).translate(-46+i*5,.3,0),'#5a4632']);P.push([new T.BoxGeometry(110,.4,3).translate(0,.1,-5),'#6a5640'],[new T.BoxGeometry(110,.4,3).translate(0,.1,5),'#6a5640']);
 for(let i=0;i<10;i++)for(const s of[-1,1])P.push([new T.BoxGeometry(.4,10,.4).rotateZ(s*.35).translate(-40+i*9,4.5,s*8),'#7a6040']);
 mesh(merge(P),vcM,YARD[0],3.2,YARD[1],YG)}
const LOGS=inst(cyl(.45,.5,1,0,0,0,9).rotateZ(Math.PI/2),LM('#7a5a38'),Array.from({length:60},(_,i)=>[YARD[0]-10+hash(i,41)*60,3.6+Math.floor(i/20)*.9,YARD[1]-26-(i%20)*.95*.5-hash(i,42)*2,8+hash(i,43)*5,1,1,0]));
const SHED=mesh(merge([[new T.BoxGeometry(30,8,12).translate(0,4,0),'#8a6a48'],[prism().scale(32,5,14).translate(0,10.5,0),'#5a4434']]),vcM,YARD[0]+40,3.2,YARD[1]-36);
const SAWP=walkers(26,YARD[0]-40,YARD[0]+50,YARD[1]-30,YARD[1]+22,61,()=>3.2);crowd(person('#9a8a6a',false),SAWP,['#8a7a5a','#6a5a40','#b0a080','#4a4030']);
// ---------- the Vasa ----------
// hull from keel (-4.8) to rail; bow +z, port = +x; waterline y=0
const BM=5.85;
const Ws=s=>s<0?BM*(1-.36*Math.pow(-s,2.6)):BM*Math.pow(Math.max(0,1-Math.pow(s,2.2)),.55);
const topS=s=>5.4+3.0*ss(-.28,-.42,s)+4.6*ss(-.62,-.8,s)+1.8*ss(.5,.66,s);
const ykS=s=>-4.8+2.6*ss(.72,1,s);
const zOf=s=>s<0?s*23:s*24.5;
const wf=(y,top,yk)=>y<0?Math.pow(clamp((y-yk)/(-yk)),.42):1+.05*Math.sin(Math.min(y/2,1)*1.5708)-.25*Math.pow(clamp((y-1.6)/Math.max(top-1.6,1)),1.25);
const hx=(s,y)=>Ws(s)*wf(y,topS(s),ykS(s));
function hullColor(s,y,top){if(y<-.15)return'#2e241b';const t=top-y;if(t<.18||Math.abs(t-1.5)<.1)return'#c9a13a';if(t<1.5)return s<-.85?'#7e2418':'#8e2a1e';if(Math.abs(y-.6)<.22||Math.abs(y-2.55)<.18)return'#2a1f16';return s<-.9&&y>3?'#6e2216':'#5b3f28'}
const hullG=(()=>{const NS=80,NV=30,P=[],Cc=[],I=[];const ring=[];
 for(let i=0;i<NS;i++){const s=-1+2*i/(NS-1),z=zOf(s),top=topS(s),yk=ykS(s);const r=[];for(let j=0;j<=2*NV;j++){const u=j/NV-1,v=Math.abs(u),side=u<0?-1:1;const y=yk+(top-yk)*Math.pow(v,.85);const x=side*Ws(s)*wf(y,top,yk);r.push(P.length/3);P.push(x,y,z);const c=new T.Color(hullColor(s,y,top));Cc.push(c.r,c.g,c.b)}ring.push(r)}
 for(let i=0;i<NS-1;i++)for(let j=0;j<2*NV;j++){const a=ring[i][j],b=ring[i+1][j],c=ring[i+1][j+1],d=ring[i][j+1];I.push(a,b,c,a,c,d)}
 // transom cap at the stern
 const c0=P.length/3;P.push(0,(topS(-1)+ykS(-1))/2,-23);const cc=new T.Color('#5b3f28');Cc.push(cc.r,cc.g,cc.b);for(let j=0;j<2*NV;j++)I.push(c0,ring[0][j+1],ring[0][j]);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(Cc,3));g.setIndex(I);g.computeVertexNormals();return g})();
const AG={aged:{value:0},clipY:{value:99},mud:{value:0}};
const hullM=mat({vertexColors:true,side:T.DoubleSide},`if(lp.y>clipY)discard;float pl=fract(lp.y*2.7);diffuseColor.rgb*=mix(.74,1.,smoothstep(.0,.09,pl))*(.84+.3*fb(vec2(lp.z*.35,lp.y*2.7)));
 vec3 ag=vec3(.17,.13,.095)*(.8+.45*fb(vec2(lp.z*.5,lp.y*.8)));diffuseColor.rgb=mix(diffuseColor.rgb,ag,aged);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.2,.17)*(.8+.4*fb(lp.zx*.6)),mud*smoothstep(-2.,-4.,lp.y));`,'uniform float aged,clipY,mud;');hullM.userData.u=AG;
const decoM=mat({vertexColors:true},`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.12,.09)*(.8+.4*fb(lp.xz*3.)),aged);`,'uniform float aged;');decoM.userData.u=AG;
function vasaShip(){const g=new T.Group(),roll=new T.Group(),hold=new T.Group();g.add(roll);roll.add(hold);S.add(g);const o={g,roll};
 o.hull=mesh(hullG,hullM,0,0,0,roll);
 // frames (the skeleton), used while building
 {const P=[[new T.BoxGeometry(.5,.7,47.5).translate(0,-4.8,.75),'#9a7448'],[cyl(.3,.3,15,0,2.6,-23.2,8),'#9a7448']];for(let i=0;i<46;i++){const s=-.97+1.92*i/45,z=zOf(s),top=topS(s),yk=ykS(s);const pts=[];for(let j=0;j<=24;j++){const u=j/12-1,v=Math.abs(u),y=yk+(top-yk)*Math.pow(v,.85);pts.push(new T.Vector3((u<0?-1:1)*Ws(s)*wf(y,top,yk)*.985,y,z))}P.push([new T.TubeGeometry(new T.CatmullRomCurve3(pts),30,.16,5),'#a8804e'])}
  o.frames=mesh(merge(P),vcM,0,0,0,roll)}
 // decks and bulkheads
 {const P=[];const deck=(s0,s1,y,c)=>{for(let k=0;k<14;k++){const a=s0+(s1-s0)*k/14,b=s0+(s1-s0)*(k+1)/14,m=(a+b)/2;const w=2*Math.min(hx(a,y),hx(b,y))*.99;if(w<.5)continue;P.push([new T.BoxGeometry(w,.25,Math.abs(zOf(b)-zOf(a))+.05).translate(0,y,(zOf(a)+zOf(b))/2),c])}};
  deck(-.43,.64,4.3,'#8a6a45');deck(-.78,-.41,7.3,'#86663f');deck(-.995,-.77,11.6,'#86663f');deck(.63,.95,6.1,'#8a6a45');
  const bh=(s,y0,y1,c)=>{const w=2*hx(s,y1)*.99;P.push([new T.BoxGeometry(w,y1-y0,.3).translate(0,(y0+y1)/2,zOf(s)),c]);for(const d of[-2,2])P.push([new T.BoxGeometry(1.1,1.9,.1).translate(d,y0+1,zOf(s)+.2*(s<0?1:-1)),'#2a1f16'])};
  bh(-.42,4.3,7.4,'#7a2a1e');bh(-.775,7.3,11.7,'#7a2a1e');bh(.635,4.3,6.2,'#7a2a1e');
  // hatches, capstan, ship's boat on deck
  P.push([new T.BoxGeometry(2.4,.4,3).translate(0,4.55,5),'#5a4028'],[new T.BoxGeometry(2.4,.4,2.4).translate(0,4.55,-3),'#5a4028'],[cyl(.6,.7,1.2,0,5,-6.5,10),'#5a4028']);
  o.decks=mesh(merge(P),vcM,0,0,0,roll)}
 // gun ports, open lids, bronze guns
 {const P=[],G=[];const port=(s,y,side)=>{const x=side*hx(s,y),z=zOf(s);P.push([new T.BoxGeometry(.08,.72,.72).translate(x+side*.02,y,z),'#120c08']);const a=1.15;P.push([new T.BoxGeometry(.08,.78,.78).translate(0,-.39,0).rotateZ(side*a).translate(x+side*.05,y+.39,z),'#a8281c'],[new T.SphereGeometry(.15,8,6).translate(0,-.4,0).rotateZ(side*a).translate(x+side*.09,y+.39,z),'#d4ac40']);G.push([cyl(.12,.16,1.7,0,0,0,8).rotateZ(Math.PI/2).translate(x-side*.15,y-.05,z),'#7d6334'],[cyl(.17,.17,.18,0,0,0,8).rotateZ(Math.PI/2).translate(x+side*.62,y-.05,z),'#6a5330'])};
  for(const side of[-1,1]){for(let i=0;i<14;i++)port(-.58+1.08*i/13,1.45,side);for(let i=0;i<12;i++)port(-.53+1.0*i/11+.03,3.55,side)}
  o.ports=mesh(merge(P),decoM,0,0,0,roll);o.guns=mesh(merge(G),decoM,0,0,0,roll)}
 // carved decoration: figures along the rails, stern with royal arms and lanterns, quarter galleries, beakhead with the lion
 {const P=[];const GOLD='#c9a13a',PC=['#c9a13a','#b8902e','#c9a13a','#24447a','#c9a13a','#8a2a1e','#c9a13a','#d4ac40'];
  for(const side of[-1,1])for(let i=0;i<60;i++){const s=-.93+1.58*i/59,top=topS(s),y=top-.78,x=side*(hx(s,y)+.06),z=zOf(s);const c=PC[i%8];P.push([cyl(.09,.13,.6,x,y-.05,z,6),c],[new T.SphereGeometry(.1,7,5).translate(x,y+.33,z),c],[new T.BoxGeometry(.05,.5,.36).translate(x,y,z+.45),'#c9a13a'])}
  const tz=-23.15,tt=topS(-1);P.push([new T.BoxGeometry(7.4,tt-3.5,.35).translate(0,3.6+(tt-3.5)/2-.2,tz),'#7e2418'],[new T.BoxGeometry(7.8,.4,.5).translate(0,tt-.2,tz-.05),GOLD],[new T.BoxGeometry(7.8,.35,.5).translate(0,7.2,tz-.05),GOLD],[new T.BoxGeometry(7.8,.35,.5).translate(0,4,tz-.05),GOLD]);
  for(const x of[-3.7,-1.25,1.25,3.7])P.push([new T.BoxGeometry(.4,tt-3.6,.5).translate(x,3.6+(tt-3.6)/2,tz-.05),GOLD]);
  for(const x of[-2.5,0,2.5])P.push([new T.BoxGeometry(1.1,1.2,.4).translate(x,5.6,tz-.08),'#141a22']);for(const x of[-3,-1.5,1.5,3])P.push([new T.BoxGeometry(.8,1,.4).translate(x,8.4,tz-.08),'#141a22']);
  P.push([new T.CylinderGeometry(1.5,1.5,.4,20).rotateX(Math.PI/2).translate(0,10.2,tz-.2),GOLD],[new T.CylinderGeometry(1.1,1.1,.45,20).rotateX(Math.PI/2).translate(0,10.2,tz-.25),'#2f5aa0'],[new T.TorusGeometry(.6,.14,6,14).rotateX(Math.PI/2).translate(0,11.9,tz-.2),GOLD]);
  for(const s of[-1,1])P.push([new T.SphereGeometry(.55,9,7).scale(.8,1.3,.6).translate(s*2.3,10,tz-.3),GOLD],[new T.SphereGeometry(.38,9,7).translate(s*2.2,11.1,tz-.4),GOLD]);
  for(const x of[-2.6,0,2.6]){P.push([cyl(.5,.35,1.4,x,tt+1.2,tz+.4,8),GOLD],[new T.ConeGeometry(.5,.8,8).translate(x,tt+2.3,tz+.4),GOLD],[cyl(.1,.1,1.2,x,tt,tz+.4,5),GOLD])}
  for(const side of[-1,1]){const s=-.9,x=side*(hx(s,8)+.5),z=zOf(s);P.push([new T.BoxGeometry(1.3,4.5,3.4).translate(x,8.6,z),'#7e2418'],[new T.BoxGeometry(1.5,.35,3.8).translate(x,11,z),GOLD],[new T.BoxGeometry(1.5,.35,3.8).translate(x,6.3,z),GOLD],[new T.ConeGeometry(1.2,1.6,4).translate(x,12,z),GOLD]);for(const dz of[-.8,.8])P.push([new T.BoxGeometry(.2,1,.7).translate(x+side*.6,8.8,z+dz),'#141a22'])}
  // beakhead and lion figurehead
  const bk=new T.BoxGeometry(1,1,1,1,1,6),bp=bk.attributes.position;for(let i=0;i<bp.count;i++){const u=bp.getZ(i)+.5;bp.setXYZ(i,bp.getX(i)*3.2*(1-u*.85),bp.getY(i)*1.2+3.3+u*.9,22.5+u*8.5)}bk.computeVertexNormals();P.push([bk,'#8e2a1e']);
  P.push([new T.SphereGeometry(1,12,9).scale(.75,.8,1.9).rotateX(-.45).translate(0,5.5,31.3),GOLD],[new T.SphereGeometry(.75,12,9).translate(0,6.9,32.9),GOLD],[new T.TorusGeometry(.75,.32,8,14).translate(0,6.8,32.6),GOLD],[cyl(.2,.15,1.6,-.45,4.8,32.3,6).rotateX(.9).translate(0,-2.8,6.2),GOLD],[cyl(.2,.15,1.6,.45,4.8,32.3,6).rotateX(.9).translate(0,-2.8,6.2),GOLD],[new T.ConeGeometry(.25,.6,6).rotateX(Math.PI/2).translate(0,6.8,33.7),'#b23a26']);
  o.deco=mesh(merge(P),decoM,0,0,0,roll)}
 // masts, yards, furled and set sails, rigging, flags
 const MS=[[16,42.2,'f'],[1,47.6,'m'],[-14,34.6,'z']];o.upper=[];o.sails=[];o.furl=[];
 {const P=[],U=[],F=[],LN=[];const spar=(x0,y0,z0,x1,y1,z1,r0,r1,arr,c='#6a4a2c')=>{const a=new T.Vector3(x0,y0,z0),b=new T.Vector3(x1,y1,z1),d=b.clone().sub(a);const g=new T.CylinderGeometry(r1,r0,d.length(),7);g.translate(0,d.length()/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize()));g.translate(x0,y0,z0);arr.push([g,c])};
  for(const[z,H,k]of MS){spar(0,0,z,0,.5*H,z,.62,.5,P);P.push([cyl(2.4,2.4,.45,0,.48*H,z,14),'#3a2a1c']);spar(0,.46*H,z,0,.8*H,z,.36,.27,U);U.push([cyl(1.2,1.2,.25,0,.78*H,z,10),'#3a2a1c']);spar(0,.77*H,z,0,H,z,.19,.09,U);
   const yd=(y,l,arr)=>spar(-l/2,y,z+.7,l/2,y,z+.7,.28,.28,arr);
   if(k!='z'){yd(.42*H,.47*H,P);yd(.7*H,.33*H,U);yd(.92*H,.17*H,U);F.push([cyl(.42,.42,.47*H*.9,0,0,0,8).rotateZ(Math.PI/2).translate(0,.42*H-.5,z+1.05),'#cbb994'],[cyl(.32,.32,.33*H*.9,0,0,0,8).rotateZ(Math.PI/2).translate(0,.7*H-.45,z+1),'#cbb994'])}
   else{spar(0,.25*H,z+9,0,.62*H,z-9,.2,.2,P);spar(-.17*H/2,.7*H,z+.7,.17*H/2,.7*H,z+.7,.2,.2,U)}
   // shrouds
   for(const side of[-1,1])for(let i=0;i<6;i++){const zz=z-2.5+i*.9,s=zz>0?zz/24.5:zz/23,yb=topS(s)+.2;LN.push(side*2.3,.48*H,z,side*(hx(s,yb)+.2),yb,zz);if(i<4)LN.push(side*1.1,.78*H,z,side*2.2,.48*H,z-1+i*.6)}}
  // stays
  LN.push(0,.48*42.2,16,0,13,40, 0,.48*47.6,1,0,7,15.5, 0,.78*47.6,1,0,.78*42.2,16, 0,.48*34.6,-14,0,8,.5, 0,.78*42.2,16,0,15.6,43, 0,42.2,16,0,47.6,1, 0,34.6,-14,0,47.6,1);
  // bowsprit and spritsail yard
  spar(0,5.2,21,0,15.6,43.5,.42,.2,P);spar(-5.5,12.6,37,5.5,12.6,37,.18,.18,P);
  o.masts=mesh(merge(P),vcM,0,0,0,roll);o.top=mesh(merge(U),vcM,0,0,0,roll);o.furled=mesh(merge(F),vcM,0,0,0,roll);
  const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(LN,3));o.rig=new T.LineSegments(lg,new T.LineBasicMaterial({color:'#241a12'}));roll.add(o.rig)}
 // the four sails set on the 10th of August: fore course, fore topsail, main topsail, mizzen lateen
 {const sailM=mat({color:'#e9dcc0',side:T.DoubleSide},`diffuseColor.rgb*=.86+.16*fb(vec2(lp.x*.5,lp.y*.8))-.08*smoothstep(.45,.5,abs(fract(lp.x*.25)-.5));`);
  const sq=(w0,w1,h,b)=>{const g=new T.PlaneGeometry(1,1,10,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i)+.5;const w=mix(w1,w0,v);p.setXYZ(i,u*w,-(1-v)*h,b*Math.sin(Math.PI*(1-v)*.9+.1)*(1-4*u*u*.6))}g.computeVertexNormals();return g};
  const add=(g,x,y,z)=>{const m=mesh(g,sailM,x,y,z,roll);m.castShadow=true;o.sails.push(m);return m};
  add(sq(.47*42.2*.95,.47*42.2,10,2.4),0,.42*42.2-.3,16+1.1);add(sq(.33*42.2*.92,.45*42.2,.27*42.2,2.2),0,.7*42.2-.3,16+1.1);add(sq(.33*47.6*.92,.45*47.6,.27*47.6,2.4),0,.7*47.6-.3,1+1.1);
  const lt=new T.BufferGeometry();lt.setAttribute('position',new T.Float32BufferAttribute([0,.25*34.6,-14+9, 0,.62*34.6,-14-9, 0,.25*34.6-1,-14-9, 0,.25*34.6,-14+9, 0,.25*34.6-1,-14-9, 0,.25*34.6-1,-14+4],3));lt.computeVertexNormals();add(lt,.6,0,0)}
 // flags and pennants
 {const fl=[];for(const[z,H]of MS){const g=new T.PlaneGeometry(9,.7,12,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/9+.5;p.setY(i,p.getY(i)*(1-u*.85));p.setX(i,(u)*9)}g.computeVertexNormals();const m=mesh(g,LM('#c9a13a',{side:T.DoubleSide}),0,H+.2,z,roll);m.rotation.y=Math.PI/2;fl.push(m)}
  const sf=new T.Group();sf.position.set(0,topS(-1)+.3,-24.2);roll.add(sf);mesh(cyl(.08,.08,6,0,3,0,6),wood,0,0,0,sf);const bl=mesh(new T.PlaneGeometry(4.2,2.6),LM('#1f57a8',{side:T.DoubleSide}),0,4.6,-2.15,sf);bl.rotation.y=Math.PI/2;const yc=mesh(merge([[new T.BoxGeometry(4.2,.5,.05).translate(0,0,.03),'#f2c61f'],[new T.BoxGeometry(.5,2.6,.05).translate(-.5,0,.03),'#f2c61f'],[new T.BoxGeometry(4.2,.5,.05).translate(0,0,-.03),'#f2c61f'],[new T.BoxGeometry(.5,2.6,.05).translate(-.5,0,-.03),'#f2c61f']]),vcM,0,4.6,-2.15,sf);yc.rotation.y=Math.PI/2;o.flags=fl;o.sflag=sf}
 // ballast stones in the hold (seen in the cutaway)
 o.ballast=inst(new T.DodecahedronGeometry(1,0),LM('#7a776f'),Array.from({length:160},(_,i)=>{const s=-.5+hash(i,71)*1.0,y=-4.1+hash(i,72)*.9;return[(hash(i,73)-.5)*1.6*hx(s,y),y,zOf(s),.35+hash(i,74)*.3,.3,.35+hash(i,75)*.3,hash(i,76)*6]}));S.remove(o.ballast);hold.add(o.ballast);o.ballast.visible=false;
 // people on deck: thirty runners and the crew (instanced, limbs swing)
 const mk=(n,cols)=>{const g=person('#fff',false).clone(),ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,81)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.customDepthMaterial=md;m.castShadow=true;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,CO.set(cols[i%cols.length]).multiplyScalar(.85+.3*hash(i,82)));roll.add(m);return m};
 o.runners=mk(30,['#d8ccb0','#8a6a4a','#5a4a3a','#b8a888','#3a3a42']);o.crew=mk(26,['#d8ccb0','#2e3a5a','#7a2a22','#5a4a3a','#e8e0d0','#1e1e22']);
 return o}
const VS=vasaShip();
const CREW=Array.from({length:26},(_,i)=>{const s=-.3+hash(i,91)*.85;return[(hash(i,92)-.5)*7*(1-Math.max(0,s-.4)),s>.58?6.2:4.42,zOf(s),hash(i,93)*6.28]});
function setPeople(t,mode){const m=VS.runners;for(let i=0;i<30;i++){let x=0,z=-8+ (i%10)*2.2,r=0;const row=Math.floor(i/10);z=-7+(i%10)*2.1;x=row*1.3-1.3;let y=4.42;
  if(mode=='run'){const T0=L.d5.start;const ph=(t-T0)/2.4;const k=Math.floor(ph),f=ph-k;const dir=k%2?-1:1;const run=ss(0,.75,f);x=dir*(-3.6+7.2*run)+row*.5-.5;r=dir>0?Math.PI/2:-Math.PI/2;if(t<T0){x=-3.6+row*.5-.5;r=Math.PI/2}}
  else if(mode=='stand'){x=-3.6+row*.5-.5+ (i%3)*.2;r=Math.PI/2}
  else{m.setMatrixAt(i,M4.makeScale(0,0,0));continue}
  E.set(0,r,0);Q.setFromEuler(E);m.setMatrixAt(i,M4.compose(V3.set(x,y,z),Q,SC.set(1,1,1)))}m.instanceMatrix.needsUpdate=true;
 const c=VS.crew;CREW.forEach((p,i)=>{if(mode=='none'||mode=='bare'){c.setMatrixAt(i,M4.makeScale(0,0,0));return}E.set(0,p[3]+Math.sin(t*.3+i)*.3,0);Q.setFromEuler(E);c.setMatrixAt(i,M4.compose(V3.set(p[0],p[1],p[2]),Q,SC.set(1,1,1)))});c.instanceMatrix.needsUpdate=true}
const V3=new T.Vector3();
// ship placement and states
const ST={heel:0,y:0};
function placeShip(x,y,z,hd,heel=0,pitch=0){VS.g.position.set(x,y,z);VS.g.rotation.set(0,hd,0);VS.roll.rotation.set(pitch,0,-heel)}
function shipState(k){// k: 'keel','frames','planked','hull','fitted','sail','wreck','raised','museum'
 const B=k=='keel'||k=='frames'||k=='planked';VS.frames.visible=k=='frames'||k=='planked'||k=='keel';VS.hull.visible=!(k=='keel'||k=='frames');AG.clipY.value=k=='planked'?2.2:99;
 for(const o of[VS.decks,VS.ports,VS.guns,VS.deco])o.visible=!B;VS.masts.visible=!B&&k!='hull';VS.top.visible=['fitted','sail'].includes(k);VS.rig.visible=['fitted','sail','museum'].includes(k);VS.furled.visible=k=='fitted';VS.sails.forEach(s=>s.visible=k=='sail');VS.flags.forEach(f=>f.visible=['fitted','sail'].includes(k));VS.sflag.visible=['fitted','sail'].includes(k);VS.guns.visible=['fitted','sail'].includes(k);
 AG.aged.value=k=='wreck'||k=='raised'?.9:k=='museum'?.5:0;AG.mud.value=k=='wreck'?1:0;if(k=='keel')VS.frames.geometry.setDrawRange(0,0);}
// frames drawn in order (keel first, ribs rise one after another)
const FR_TOTAL=VS.frames.geometry.attributes.position.count;
// ---------- salvage props: 1660s diving bell and boat, 1950s pontoons, helmet divers ----------
const BELL=new T.Group();S.add(BELL);{const m=mesh(bellG,LM('#4a4038',{side:T.DoubleSide}),0,0,0,BELL);mesh(new T.TorusGeometry(.25,.07,6,12),dark,0,2.45,0,BELL);mesh(cyl(.04,.04,32,0,18.4,0,4),LM('#b09a70'),0,0,0,BELL);const d=mesh(person('#3a3a3a',false),vcM,.4,-.9,0,BELL);d.rotation.set(.2,0,.1);mesh(cyl(.03,.03,2.4,1.2,-.4,.2,4).rotateZ(.7),wood,0,0,0,BELL)}
const BOAT=new T.Group();S.add(BOAT);{mesh(merge([[new T.BoxGeometry(3.4,1.3,11).translate(0,.2,0),'#5a4030'],[new T.BoxGeometry(3.2,.15,10.6).translate(0,.86,0),'#7a5a3c'],[cyl(.15,.15,7,-1.2,4,0,6).rotateZ(-.35).translate(0,0,0),'#5a4030'],[cyl(.15,.15,7,1.2,4,0,6).rotateZ(.35),'#5a4030'],[cyl(.2,.2,3.2,0,7.2,0,6).rotateZ(Math.PI/2),'#5a4030'],[cyl(.5,.5,1.6,0,1.6,-3,8).rotateZ(Math.PI/2).translate(0,0,0),'#6a4a30']]),vcM,0,0,0,BOAT);const pp=[0,1,2,3].map(i=>{const o=mesh(person(['#5a4a3a','#7a2a22','#2e3a5a','#8a7a5a'][i],false),vcM,(i%2-.5)*1.6,.9,-3+i*1.8,BOAT);o.rotation.y=i;return o})}
const PONT=[0,1].map(i=>{const g=new T.Group();S.add(g);mesh(merge([[new T.BoxGeometry(9,5,46).translate(0,.6,0),'#3a3c40'],[new T.BoxGeometry(9.2,.3,46.2).translate(0,3.2,0),'#55575b'],[new T.BoxGeometry(4,3,5).translate(0,4.6,-16),'#c8c4b8'],[cyl(.25,.25,8,2.8,7,6,6),'#2a2a2a'],[cyl(.25,.25,8,2.8,7,-6,6),'#2a2a2a'],...Array.from({length:6},(_,k)=>[cyl(.5,.5,1.2,(i?-1:1)*-3.6,3.9,-15+k*6,8),'#7a3a2a'])]),vcM,0,0,0,g);return g});
const CABLES=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#1a1a1a'}));S.add(CABLES);
const DIV=[0,1,2].map(i=>{const g=diverG.clone(),ph=new Float32Array([i*2,.6]);g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,1);m.castShadow=true;S.add(m);return m});
// marine snow and sun shafts under water
const SNOW=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:3600},(_,i)=>(hash(i,51)-.5)*60),3)),new T.PointsMaterial({color:'#cfe8e0',size:.09,transparent:true,opacity:.55}));S.add(SNOW);
const SHAFTS=new T.Group();S.add(SHAFTS);{const tx=(()=>{const c=document.createElement('canvas');c.width=16;c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(220,255,240,.5)');g.addColorStop(1,'rgba(220,255,240,0)');x.fillStyle=g;x.fillRect(0,0,16,128);const t=new T.CanvasTexture(c);return t})();for(let i=0;i<14;i++){const m=new T.Mesh(new T.PlaneGeometry(2+hash(i,61)*3,36),new T.MeshBasicMaterial({map:tx,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false,opacity:.35}));m.position.set((hash(i,62)-.5)*70,-18,(hash(i,63)-.5)*70);m.rotation.set(0,hash(i,64)*3,.25);SHAFTS.add(m)}}
// fallen sculptures and mud around the wreck
const DEBRIS=inst(new T.DodecahedronGeometry(1,1),LM('#5a5246'),Array.from({length:90},(_,i)=>{const a=hash(i,101)*6.28,r=9+hash(i,102)*20;return[SK[0]+Math.cos(a)*r*1.6,-31.8,SK[1]+Math.sin(a)*r,.2+hash(i,103)*.35,.15,.2+hash(i,104)*.7,hash(i,105)*6]}));
// water pouring in through the lower ports
const SPLASH=new T.InstancedMesh(new T.SphereGeometry(.35,6,5),new T.MeshLambertMaterial({color:'#e8f2f4',transparent:true,opacity:.8}),180);SPLASH.frustumCulled=false;VS.roll.add(SPLASH);
// rescue boats
const RB=[0,1,2,3,4].map(i=>{const g=new T.Group();S.add(g);mesh(merge([[new T.BoxGeometry(1.8,.8,6).translate(0,.1,0),'#6a4a30'],[new T.BoxGeometry(1.6,.1,5.6).translate(0,.45,0),'#8a6a48']]),vcM,0,0,0,g);for(let k=0;k<3;k++){const o=mesh(person(['#5a4a3a','#7a2a22','#d8ccb0'][k],false),vcM,0,.3,-1.8+k*1.8,g);o.scale.setScalar(.95)}return g});
// ---------- the inquest hall in the castle ----------
const HALLG=new T.Group();HALLG.position.set(HALL[0],8,HALL[1]);S.add(HALLG);
{const P=[];P.push([new T.BoxGeometry(34,.3,18).translate(0,0,0),'#6a5038'],[new T.BoxGeometry(34,9,.4).translate(0,4.5,-9),'#cfc2a6'],[new T.BoxGeometry(.4,9,18).translate(-17,4.5,0),'#cfc2a6'],[new T.BoxGeometry(.4,9,18).translate(17,4.5,0),'#cfc2a6'],[new T.BoxGeometry(34,.4,18).translate(0,9.1,0),'#5a4430'],[new T.BoxGeometry(18,.25,3).translate(0,1.05,-2),'#4a3020'],[new T.BoxGeometry(18.6,.1,3.4).translate(0,1.2,-2),'#2a4a3a']);
 for(let i=-3;i<=3;i++)P.push([new T.BoxGeometry(2.4,4,.1).translate(i*4.6,5,-8.75),'#f2e6c0']);for(let i=-3;i<=3;i++)P.push([new T.BoxGeometry(2.6,.25,.3).translate(i*4.6,7.1,-8.7),'#4a3020']);
 for(let i=0;i<5;i++)P.push([new T.BoxGeometry(.6,2.4,.6).translate(-6+i*3,1.4,-4.6),'#3a2418']);P.push([cyl(.6,.6,.06,0,1.3,-2,10),'#e8e0d0']);
 mesh(merge(P),vcM,0,0,0,HALLG);
 const SEAT=[];for(let i=0;i<17;i++){const side=i<8?-1:i<16?1:0;const k=i%8;SEAT.push(side?[-7.5+k*2.1,.25,-2+side*2.3,side>0?Math.PI:0]:[-10.2,.25,-2,Math.PI/2])}
 SEAT.forEach(([x,y,z,r],i)=>{const o=mesh(person(['#1e1e22','#2a2430','#3a2a22'][i%3],true),vcM,x,y-.3,z,HALLG);o.rotation.y=r;o.scale.setScalar(.95)});
 const cap=mesh(person('#2e3a5a',true),vcM,10.8,0,-2,HALLG);cap.rotation.y=-Math.PI/2;
 const pl=new T.PointLight('#ffd9a0',0,40,1.6);pl.position.set(0,6.5,-2);HALLG.add(pl);HALLG.userData.pl=pl}
// ---------- the Vasa Museum (simplified): a tall dark hall with roof masts ----------
const MUSG=new T.Group();MUSG.position.set(MUS[0],6,MUS[1]);S.add(MUSG);
{const P=[],cl='#3f4a4c',cp='#6f8f86';P.push([new T.BoxGeometry(96,.3,44).translate(0,0,0),'#4a4440'],[new T.BoxGeometry(96,38,.6).translate(0,19,-22),cl],[new T.BoxGeometry(.6,38,44).translate(-48,19,0),cl],[new T.BoxGeometry(.6,38,44).translate(48,19,0),cl],[new T.BoxGeometry(96,12,.6).translate(0,32,22),cl],[new T.BoxGeometry(18,26,.6).translate(-39,13,22),cl],[new T.BoxGeometry(18,26,.6).translate(39,13,22),cl]);
 P.push([prism().scale(98,10,46).translate(0,43,0),cp]);for(const[x,h]of[[-22,28],[2,34],[24,24]]){P.push([cyl(.6,.7,h,x,38+h/2,0,8),'#2d3436'],[cyl(.3,.3,h*.4,x,38+h,0,6),'#2d3436'],[new T.BoxGeometry(14,.4,.4).translate(x,38+h*.8,0),'#2d3436'])}
 for(let i=0;i<14;i++)P.push([new T.BoxGeometry(.8,.8,40).translate(-44+i*6.8,37.5,0),'#2a2e30']);
 for(const s of[-1,1])for(let i=0;i<5;i++)P.push([new T.BoxGeometry(2.6,2.6,1).translate(-14+i*7,1.3,s*0),'#3a3634']);
 mesh(merge(P),LM('#ffffff',{vertexColors:true,side:T.DoubleSide}),0,0,0,MUSG)}
const VIS=walkers(70,MUS[0]-44,MUS[0]+44,MUS[1]-20,MUS[1]+20,141,()=>6.15).filter(p=>Math.abs(p[2]-MUS[1])>10);crowd(person('#fff',false),VIS,['#2a5fa8','#d43a3a','#f2f2f2','#2e8b57','#f0b030','#555555','#1e1e22']);
// rulers (shown in the museum): two Swedish feet with 12 inches, two Amsterdam feet with 11
const RULER=new T.Group();RULER.position.set(MUS[0]+30,7.1,MUS[1]+14);S.add(RULER);
{const P=[[new T.BoxGeometry(1.6,.9,.8).translate(0,-.45,0),'#3a3634'],[new T.BoxGeometry(1.5,.02,.7).translate(0,.01,0),'#22252a']];const ft=[.2969,.2831];for(let r=0;r<4;r++){const f=ft[r>>1],n=r<2?12:11,z=-.24+r*.16;P.push([new T.BoxGeometry(f*4,.02,.07).translate(0,.04,z),'#b08a52']);for(let k=0;k<=n*4;k++){const x=-f*2+k*f/n;P.push([new T.BoxGeometry(.004,.008,k%n==0?.07:.03).translate(x,.054,z-.02),'#2a1a0c'])}}mesh(merge(P),vcM,0,0,0,RULER)}
// ---------- environments ----------
const ENV={day:{sun:[.5,.6,.5],si:3.9,sc:'#fff1dc',hi:.75,hc:'#cfe0ff',h0:.6,ex:1.0,fog:.00022,fc:'#c3d3e0',sky:1},
 gold:{sun:[-.2,.32,.8],si:3.6,sc:'#ffd29a',hi:.7,hc:'#ffe0c0',h0:.6,ex:.96,fog:.00026,fc:'#e8d2b4',sky:1},
 gust:{sun:[-.1,.38,.85],si:2.9,sc:'#ffe2b0',hi:.7,hc:'#c8d4e4',h0:.6,ex:.95,fog:.0003,fc:'#b8c4cc',sky:1},
 grey:{sun:[.3,.5,.4],si:1.8,sc:'#e8ecf0',hi:.95,hc:'#d0d8e0',h0:.7,ex:1.0,fog:.0004,fc:'#a9b3bb',sky:1},
 morning:{sun:[.6,.25,-.3],si:3.2,sc:'#ffd8b0',hi:.75,hc:'#d6e2f0',h0:.6,ex:1.0,fog:.0003,fc:'#d8dce0',sky:1},
 under:{sun:[.2,.9,.3],si:1.1,sc:'#9fe0d0',hi:1.1,hc:'#7fc8c0',h0:.4,ex:1.15,fog:.028,fc:'#2f6f70',sky:0,bg:'#2f6f70'},
 hall:{sun:[.3,.6,.4],si:0,sc:'#fff',hi:.9,hc:'#ffe6c0',h0:.55,ex:1.1,fog:.0003,fc:'#c3d3e0',sky:1},
 museum:{sun:[.3,.6,.4],si:.0,sc:'#fff',hi:1.5,hc:'#ffe2b8',h0:.7,ex:1.3,fog:.0006,fc:'#3a3630',sky:1}};
function setEnv(k){const e=ENV[k];sunD.set(...e.sun).normalize();sun.intensity=e.si;sun.color.set(e.sc);hemi.intensity=e.hi;hemi.color.set(e.hc);H0.intensity=e.h0;R.toneMappingExposure=e.ex;S.fog.density=e.fog;S.fog.color.set(e.fc);FOG.set(e.fc);S.userData.sky.visible=!!e.sky;S.background=e.bg?new T.Color(e.bg):null;
 const u=k=='under';UNDER.visible=u;SNOW.visible=u;SHAFTS.visible=u;HALLG.userData.pl.intensity=k=='hall'?60:0}
// ---------- the voyage: distance d (metres) -> position ----------
const pathP=d=>[QY[0]+d,QY[1]+61*Math.pow(clamp(d/1300),2)];
const pathH=d=>{const a=pathP(Math.max(0,d-2)),b=pathP(d+2);return Math.atan2(b[0]-a[0],b[1]-a[1])};
let DK=null;function dist(t){if(!DK)DK=[[L.e1.start,0],[L.e3.start,15],[L.e4.start+2,45],[at('e5','two'),200],[at('e5','four'),400],[L.e6.start,470],[at('e7','six'),600],[at('e7','eight'),800],[at('e7','thousand'),1000],[L.e8.start+3,1120],[L.e9.start+2,1230],[at('e10','1300'),1300]];return kf(DK,t)}
function heelAt(t){let h=0;const e6=L.e6.start+.8;h+=.42*Math.exp(-Math.pow((t-e6-1.6)/1.8,2));h+=.03*Math.sin(t*.9);const e8=L.e8.start+2.2;h+=ss(e8,e8+4,t)*.62+ss(L.e9.start,L.e10.start,t)*.5;return h}
// world position of a point on the ship (local metres), for a given placement
function onShip(px,py,pz,hd,heel,lx,ly,lz){const v=new T.Vector3(lx,ly,lz);v.applyEuler(new T.Euler(0,0,-heel));v.applyEuler(new T.Euler(0,hd,0));return[v.x+px,v.y+py,v.z+pz]}
const Q0=(lx,ly,lz)=>onShip(QY[0],0,QY[1],Math.PI/2,0,lx,ly,lz);
const Y0=(lx,ly,lz)=>onShip(YARD[0],8.6,YARD[1],-Math.PI/2,0,lx,ly,lz);
const W0_=(lx,ly,lz)=>onShip(SK[0],-27.2,SK[1],Math.PI/2+.2,0,lx,ly,lz);
const M0=(lx,ly,lz)=>onShip(MUS[0],6+7.4,MUS[1],Math.PI/2,0,lx,ly,lz);
const VD=(d,dx,dy,dz)=>{const[x,z]=pathP(d);return[x+dx,dy,z+dz]};
const HP=(x,y,z)=>[HALL[0]+x,8+y,HALL[1]+z];
const P3=(x,z,dy)=>[x,terr(x,z)+dy,z];
// ---------- shots: one per line: [env, camFrom, lookFrom, camTo, lookTo, place, fov] ----------
const SP={
a1:['gold',VD(380,-60,14,-70),VD(380,0,12,0),VD(390,-34,9,-44),VD(392,0,14,0),'sail'],
a2:['gold',[-170,30,60],Q0(0,10,0),[-120,22,30],Q0(0,12,0),'quay'],
a3:['gold',Q0(-14,6,10),Q0(-6,3,10),Q0(-16,9,-12),Q0(-5,6,-18),'quay'],
a4:['gold',[600,220,520],VD(700,0,0,20),[750,180,420],VD(900,0,0,30),'sail700'],
a5:['under',W0_(22,8,10),W0_(0,2,0),W0_(16,5,-6),W0_(0,1,-4),'wreck'],
a6:['gold',VD(900,40,9,-40),VD(900,0,10,0),VD(905,26,6,-30),VD(905,0,12,0),'sail900'],
b1:['day',[-900,700,900],[400,0,-100],[-700,520,700],[400,0,-100],'quay'],
b2:['day',[-40,18,-10],[-70,25,-140],[-20,14,-5],[-70,30,-140],'quay'],
b3:['day',Q0(-30,8,30),Q0(0,8,-10),Q0(-24,6,22),Q0(0,8,-12),'quay'],
b4:['day',Q0(-10,3,4),Q0(0,2.5,0),Q0(-11,3.5,-8),Q0(0,2.5,-4),'quay'],
b5:['day',[-300,60,-120],[-70,30,-140],[-260,45,-60],[-70,30,-140],'quay'],
b6:['grey',Q0(-22,8,-42),Q0(0,6,0),Q0(-28,10,-30),Q0(0,7,2),'quay'],
c1:['day',[270,40,-120],Y0(0,-3,0),[300,30,-150],Y0(0,-3,0),'keel'],
c2:['day',Y0(14,4,12),Y0(0,0,0),Y0(14,6,-6),Y0(0,0,-4),'frames'],
c3:['day',[YARD[0]-30,12,YARD[1]-48],[YARD[0]+10,4,YARD[1]-20],[YARD[0]-10,9,YARD[1]-52],[YARD[0]+20,4,YARD[1]-20],'planked'],
c4:['grey',Y0(18,8,-16),Y0(0,2,0),Y0(22,10,-4),Y0(0,2,2),'planked'],
c5:['day',Y0(-16,5,20),Y0(0,1,6),Y0(-18,7,8),Y0(0,1,0),'planked'],
c6:['day',Q0(-40,10,-30),Q0(0,4,0),Q0(-32,7,-8),Q0(0,4,4),'hull'],
c7:['day',Q0(-16,9,-44),Q0(0,8,-22),Q0(9,10,-42),Q0(0,8,-22),'fitted'],
c8:['gold',Q0(30,30,60),Q0(0,14,0),Q0(40,18,40),Q0(0,14,0),'fitted'],
c9:['day',Q0(3,14,9),Q0(0,-3.5,1),Q0(-3,13,-5),Q0(0,-3.5,-1),'ballast'],
d1:['day',[-110,26,40],Q0(0,10,0),[-80,18,50],Q0(0,10,6),'fitted'],
d2:['day',Q0(-60,12,6),Q0(0,10,6),Q0(-62,14,-6),Q0(0,10,6),'fitted'],
d3:['day',[30,4.2,-52],Q0(4,4,-4),[24,4.4,-50],Q0(4,4,-2),'test0'],
d4:['day',Q0(0,13,-14),Q0(0,4,-1),Q0(4,12,-10),Q0(0,4,0),'test0'],
d5:['day',Q0(0,12,10),Q0(0,4.5,-2),Q0(-2,10,13),Q0(0,4.5,0),'test'],
d6:['day',[-24,3.2,-40],Q0(0,4,0),[-12,3.4,-41],Q0(0,5,0),'test'],
d7:['grey',[-100,8,10],Q0(0,8,0),[-70,7,0],Q0(0,9,0),'fitted'],
d8:['grey',[90,6,40],[-70,22,-140],[70,6,30],[-70,24,-140],'fitted'],
e1:['gold',[-40,6,-36],VD(0,0,6,0),[-60,9,-38],VD(5,0,7,0),'voy'],
e2:['gold','DK',[-3,6.3,-10],[1,6,6],[-2.5,6.5,-6],[1,6.2,8],'voy'],
e3:['gold',[90,40,220],VD(60,0,8,0),[110,34,200],VD(70,0,8,0),'voy'],
e4:['gold',VD(0,-36,22,-34),VD(0,0,18,0),VD(0,-30,26,-22),VD(0,0,20,0),'voy'],
e5:['gold',VD(0,-14,3.5,-10),VD(0,0,2,-3),VD(0,-10,3.4,-16),VD(0,0,2,-2),'voy'],
e6:['gust',VD(0,-70,16,-40),VD(0,0,10,0),VD(0,-58,12,-50),VD(0,0,9,0),'voy'],
e7:['gust','DK',[-3.5,6.4,8],[3,5,-4],[-3,6.6,3],[4,5.5,-6],'voy'],
e8:['gust',VD(0,-80,9,-75),VD(0,60,10,120),VD(0,-60,8,-62),VD(0,0,9,0),'voy'],
e9:['gust',VD(0,-6,3,-22),VD(0,0,0,-3),VD(0,-2,2.6,-20),VD(0,0,0,-3),'voy'],
e10:['gust',VD(0,-90,22,-60),VD(0,0,4,0),VD(0,-70,18,-50),VD(0,0,0,0),'voy'],
e11:['gust',VD(1300,-60,10,-60),VD(1300,0,14,0),VD(1300,-46,7,-46),VD(1300,0,16,0),'masts'],
e12:['grey',VD(1300,-70,12,-60),VD(1300,0,6,0),VD(1300,-55,9,-50),VD(1300,0,8,0),'masts'],
f1:['grey',[-120,40,10],[-70,30,-140],[-90,34,-20],[-70,30,-140],'masts'],
f2:['hall',HP(12,6,6),HP(0,1.5,-2),HP(8,5,6.5),HP(-1,1.5,-2),'hall'],
f3:['hall',HP(13.5,3,2.5),HP(10.8,1.6,-2),HP(13,2.8,3),HP(4,1.4,-2),'hall'],
f4:['hall',HP(-14,3.5,4),HP(-2,1.4,-2),HP(-12,3.2,5),HP(2,1.4,-2),'hall'],
f5:['hall',HP(-2,7,7.5),HP(0,1,-3),HP(2,6.6,7.5),HP(0,1,-3),'hall'],
f6:['grey',VD(1300,-60,40,-120),VD(1300,0,10,0),VD(1300,-30,28,-90),VD(1300,0,8,0),'masts'],
g1:['under',W0_(30,6,-30),W0_(0,0,0),W0_(22,4,-20),W0_(0,0,0),'wreck'],
g2:['under',W0_(10,-2,30),W0_(0,0,26),W0_(9,-1.5,24),W0_(0,0,20),'wreck'],
g3:['day',[SK[0]-70,18,SK[1]-60],[SK[0],2,SK[1]],[SK[0]-40,12,SK[1]-50],[SK[0],2,SK[1]],'bell'],
g4:['under',[SK[0]-14,-24,SK[1]-12],[SK[0]-8,-28,SK[1]-8],[SK[0]-15,-25,SK[1]-9],[SK[0]-8,-27.5,SK[1]-8],'bell'],
g5:['under',W0_(-26,5,8),W0_(0,0,0),W0_(-22,4,-4),W0_(0,0,0),'wreck'],
g6:['under',W0_(16,10,40),W0_(0,-2,0),W0_(12,7,30),W0_(0,-2,0),'wreck'],
h1:['under',W0_(-15,0,22),W0_(-8.5,-2,13),W0_(-14,-.5,19),W0_(-8.5,-2,12),'divers'],
h2:['under',W0_(-17,-1,5),W0_(-7,-4,6),W0_(-16,-1.5,-1),W0_(-7,-4,2),'divers'],
h3:['day',[SK[0]-60,30,SK[1]-70],[SK[0],0,SK[1]],[SK[0]-50,22,SK[1]-40],[SK[0],0,SK[1]],'lift'],
h4:['under',W0_(28,10,0),W0_(0,4,0),W0_(24,14,10),W0_(0,8,0),'lift'],
h5:['under',W0_(-30,14,-20),W0_(0,6,0),W0_(-24,16,-10),W0_(0,10,0),'lift'],
h6:['morning',[SK[0]-40,9,SK[1]-30],[SK[0],2,SK[1]],[SK[0]-30,7,SK[1]-22],[SK[0],3,SK[1]],'raise'],
h7:['morning',[SK[0]-26,15,SK[1]-24],[SK[0],1,SK[1]],[SK[0]-20,14,SK[1]-26],[SK[0],1,SK[1]+2],'raised'],
h8:['morning',[SK[0]+30,14,SK[1]-36],[SK[0],2,SK[1]],[SK[0]+40,12,SK[1]-20],[SK[0],2,SK[1]],'raised'],
i1:['day',Q0(-70,4,0),Q0(0,8,0),Q0(-60,5,-10),Q0(0,8,0),'cut'],
i2:['day',Q0(-46,10,-12),Q0(0,10,0),Q0(-40,4,-4),Q0(0,-2,0),'cut'],
i3:['day',Q0(0,8,60),Q0(0,5,0),Q0(0,10,52),Q0(0,5,0),'cut'],
i4:['museum',[MUS[0]+30,9.3,MUS[1]+16.3],[MUS[0]+30,7.15,MUS[1]+14],[MUS[0]+30.2,9.1,MUS[1]+16.1],[MUS[0]+30,7.15,MUS[1]+14],'museum',16],
i5:['day',Y0(18,10,8),Y0(0,2,0),Y0(14,12,-8),Y0(0,2,0),'planked'],
i6:['museum',M0(-17,8,-26),M0(0,10,0),M0(-15,10,-14),M0(0,10,0),'museum'],
j1:['day',[MUS[0]-80,30,MUS[1]+170],[MUS[0],26,MUS[1]],[MUS[0]-50,24,MUS[1]+130],[MUS[0],26,MUS[1]],'museum'],
j2:['museum',M0(16,4,-20),M0(0,6,-10),M0(16,5,-8),M0(0,6,0),'museum'],
j3:['museum',M0(-17,9,26),M0(0,4,0),M0(-15,7,14),M0(0,5,0),'museum'],
j4:['museum',M0(-14,3,34),M0(0,8,0),M0(-14,5,20),M0(0,10,0),'museum'],
j5:['gold',VD(1300,-200,60,-100),VD(1300,0,0,0),VD(1300,-120,40,-140),VD(1300,0,0,0),'masts'],
j6:['gold',VD(380,-60,14,-70),VD(380,0,12,0),VD(390,-34,9,-44),VD(392,0,14,0),'sail']};
const Lid=Object.keys(L);
const SH=Lid.map(id=>{const s=SP[id];const o=s[1]=='DK'?1:0;return[L[id].start-(id=='a1'?L[id].start:.35),s[1+o],s[2+o],s[3+o],s[4+o],s[0],id,s[5+o],s[6+o]||58,!!o]});
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};window.SHT=SH.map((s,i)=>[s[0],i+1<SH.length?SH[i+1][0]:DUR]);
const LA=new T.Vector3(),CP=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));CP.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));
 if(s[7]=='voy'&&!s[9]){const[x,z]=pathP(dist(t));CP.x+=x-QY[0];CP.z+=z-QY[1];LA.x+=x-QY[0];LA.z+=z-QY[1];CP.y=Math.max(CP.y,LA.y-30)}
 if(s[9]){// on deck: camera points are ship-local (they ride with the ship)
  VS.g.updateMatrixWorld(true);CP.applyMatrix4(VS.roll.matrixWorld);LA.applyMatrix4(VS.roll.matrixWorld)}
 C.position.copy(CP);{const g=terr(CP.x,CP.z)+1.4;if(CP.y>-1.5&&C.position.y<g)C.position.y=g}C.position.y+=Math.sin(t*1.3)*.04;C.lookAt(LA);if(C.fov!=s[8]){C.fov=s[8];C.updateProjectionMatrix()}C.updateMatrixWorld();S.userData.sky.position.copy(C.position)}
// ---------- per frame ----------
function update(t,i){const s=SH[i],id=s[6],pl=s[7];setEnv(s[5]);pU.tm.value=t;
 seas.forEach(m=>m.uniforms.fc.value=FOG);
 let st='fitted',ppl='none';VS.g.visible=true;VS.ballast.visible=false;SPLASH.visible=false;BELL.visible=BOAT.visible=false;PONT.forEach(p=>p.visible=false);CABLES.visible=false;DIV.forEach(d=>d.visible=false);RB.forEach(b=>b.visible=false);DEBRIS.visible=false;
 updateCrowds(t,4000);MILLS.forEach((m,j)=>m.rotation.z=t*.4+j);
 if(pl=='keel'||pl=='frames'||pl=='planked'){st=pl=='keel'?'frames':pl;placeShip(YARD[0],8.6,YARD[1],-Math.PI/2,0,-.03);
  if(pl=='keel'||pl=='frames'){const a=pl=='keel'?L.c1.start:L.c2.start,b=pl=='keel'?L.c1.end:L.c2.end;const k=pl=='keel'?.08*ss(a,b,t):mix(.08,1,ss(a+.5,b,t));VS.frames.geometry.setDrawRange(0,Math.floor(FR_TOTAL*k/3)*3)}else VS.frames.geometry.setDrawRange(0,FR_TOTAL)}
 else if(pl=='hull'){st='hull';placeShip(QY[0],0,QY[1],Math.PI/2)}
 else if(['quay','fitted','test0','test','ballast','cut'].includes(pl)){st='fitted';let h=0;if(pl=='test'){const a=L.d5.start;h=(.04+.1*ss(a,L.d6.start+1,t))*Math.sin((t-a)*2.6)*(1-ss(L.d6.start+2,L.d6.end,t)*.6)}placeShip(QY[0],0,QY[1],Math.PI/2,h);ppl=pl=='test0'?'stand':pl=='test'?'run':'crew';if(pl=='ballast'){VS.ballast.visible=true;ppl='bare'}if(pl=='cut')ppl='bare'}
 else if(pl=='sail'||pl=='sail700'||pl=='sail900'){st='sail';const d=pl=='sail'?385+(t%60)*.6:pl=='sail700'?700:900+(t-L.a6.start)*.8;const[x,z]=pathP(d);placeShip(x,0,z,pathH(d),.05+.03*Math.sin(t*.8));ppl='crew'}
 else if(pl=='voy'){const d=dist(t);const[x,z]=pathP(d);st=t>L.e4.start+1?'sail':'fitted';const h=heelAt(t);const sink=ss(at('e10','goes'),L.e11.start+2,t);placeShip(x,-sink*27.2,z,pathH(d)+.0,h*(1-sink*.75)+(sink>0?.4*sink*(1-sink):0),sink*.06);ppl='crew';
  if(t>L.e9.start-.5&&t<L.e11.start){SPLASH.visible=true;for(let j=0;j<180;j++){const side=1,k=j%14,s=-.58+1.08*k/13;const f=((t*1.7+hash(j,3))%1);const x=side*(hx(s,1.45)+.3+f*1.2),y=1.45-f*1.2+(hash(j,4)-.5)*.6,z=zOf(s)+(hash(j,5)-.5)*.7;put(SPLASH,j,x,y,z,1-f*.5,1-f*.5,1-f*.5)}SPLASH.instanceMatrix.needsUpdate=true}}
 else if(pl=='masts'){st='sail';placeShip(SK[0],-27.2,SK[1],Math.PI/2+.2,.1);ppl='none';if(id=='e12'||id=='e11'){RB.forEach((b,j)=>{b.visible=true;const a=j*1.3+.4,r=30+j*9-(t-L.e11.start)*1.2;b.position.set(SK[0]+Math.cos(a)*r,.2,SK[1]+Math.sin(a)*r*.7-20);b.rotation.y=a+Math.PI/2;b.rotation.z=.04*Math.sin(t+j)})}}
 else if(pl=='wreck'||pl=='bell'||pl=='divers'){st='wreck';placeShip(SK[0],-27.2,SK[1],Math.PI/2+.2,0);DEBRIS.visible=true;if(pl=='bell'){BELL.visible=BOAT.visible=true;BOAT.position.set(SK[0]-8,.2,SK[1]-8);BOAT.rotation.set(.03*Math.sin(t),.6,.03*Math.sin(t*1.3));BELL.position.set(SK[0]-8,-28.2+.3*Math.sin(t*.7),SK[1]-8)}
  if(pl=='divers')DIV.forEach((d,j)=>{d.visible=true;const p=W0_(-8.5-j*.4,j==2?-4.6:-3+j*1.2,13-j*5);E.set(.3,j*1.7+t*.1,0);Q.setFromEuler(E);d.setMatrixAt(0,M4.compose(V3.set(...p),Q,SC.set(1,1,1)));d.instanceMatrix.needsUpdate=true})}
 else if(pl=='lift'||pl=='raise'||pl=='raised'){st='raised';let y=-27.2;if(pl=='lift'){y=-27.2+ (id=='h4'?Math.floor(ss(L.h4.start+3,L.h4.end,t)*3)*.9+ .9*ss(0,1,((ss(L.h4.start+3,L.h4.end,t)*3)%1)):id=='h5'?2.7+ss(L.h5.start,L.h5.end,t)*7:0)}else if(pl=='raise')y=mix(-11.5,-5.5,ss(L.h6.start+2,L.h6.end,t));else y=-2.4;
  placeShip(SK[0],y,SK[1],Math.PI/2+.2,0);PONT.forEach((p,j)=>{p.visible=true;const s=j?1:-1;const v=onShip(SK[0],0,SK[1],Math.PI/2+.2,0,s*11.5,0,0);p.position.set(v[0],.2+(pl=='lift'?0:0),v[2]);p.rotation.y=Math.PI/2+.2});
  const LN=[];for(const s of[-1,1])for(let k=0;k<6;k++){const z=-15+k*6;const a=onShip(SK[0],.2+3.4,SK[1],Math.PI/2+.2,0,s*8.2,0,z),b=onShip(SK[0],y,SK[1],Math.PI/2+.2,0,s*Ws(z/24)*.9,-4.9,z),c=onShip(SK[0],y,SK[1],Math.PI/2+.2,0,0,-5.1,z);LN.push(...a,...b,...b,...c)}CABLES.geometry.setAttribute('position',new T.Float32BufferAttribute(LN,3));CABLES.visible=true}
 else if(pl=='museum'){st='museum';placeShip(MUS[0],6+7.4,MUS[1],Math.PI/2,0)}
 else if(pl=='hall'){VS.g.visible=false}
 if(pl=='quay'&&['b1','b2','b5'].includes(id))st='fitted';
 shipState(st);if(st=='wreck'||st=='raised'){VS.top.visible=false}
 if(st=='museum'){VS.top.visible=false;VS.rig.visible=false}
 if(pl=='ballast')VS.decks.visible=false;SEA.visible=pl!='cut'&&pl!='ballast';WL.visible=pl=='cut';
 if(['b1','b2','b5'].includes(id))VS.g.visible=false;
 cam(t,i);
 VS.flags.forEach((f,j)=>{f.rotation.x=.15*Math.sin(t*3+j)});VS.sails.forEach((m,j)=>m.scale.z=1+.06*Math.sin(t*1.3+j));
 setPeople(t,st=='wreck'||st=='raised'||st=='museum'||pl=='hall'||st=='frames'||st=='planked'?'none':ppl);
 // ship hidden at the quay while it is still being built
 if(['b2','b5','b1'].includes(id)&&false)VS.g.visible=false;
 SNOW.position.copy(C.position);SNOW.position.y=Math.min(C.position.y,-1);SNOW.rotation.y=t*.02;SHAFTS.position.set(C.position.x,-15,C.position.z);
 const far=C.position.distanceTo(LA);aimShadows(LA.x*.7+C.position.x*.3,LA.y,LA.z*.7+C.position.z*.3,clamp(far*1.1,30,600));
 trav_.visible=false;
 if(['a2','a3','b3','b4','d1','d3','d7','d8','e1','c6'].includes(id)){const x=id=='a3'?-24:id=='b4'?-12:-8,z=-46.5;moveTraveler(t,x+(id=='e1'?-(t-L.e1.start)*.3:0),1.8,z,id=='a3'?Math.PI/2:Math.PI,id=='e1'?.5:0)}
 else if(['c1','c2','c3','c5','i5'].includes(id))moveTraveler(t,YARD[0]+12,3.2,YARD[1]+9,-2.3,0);
 else if(['j2','j3','j4','i6'].includes(id))moveTraveler(t,MUS[0]-6+(t%20)*.15,6.15,MUS[1]+11,Math.PI/2+.4,.6);
 else if(id=='i4')moveTraveler(t,MUS[0]+31.2,6.15,MUS[1]+14.3,-Math.PI/2,0);
 else if(['h6','h7','h8','h3'].includes(id)){const v=onShip(SK[0],3.6,SK[1],Math.PI/2+.2,0,-11.5,0,-6);moveTraveler(t,v[0],v[1],v[2],.2,0)}
 else if(['f2','f3','f4','f5'].includes(id))moveTraveler(t,HALL[0]+14,8.15,HALL[1]+3.5,-2.6,0);
 else if(['e12','f1','f6','j5','e11'].includes(id)){const x=SK[0]-60,z=zS(SK[0]-60)+10;moveTraveler(t,x,terr(x,z),z,Math.PI,0)}}
// ---------- overlay ----------
const CH={b1:['PART 1','THE KING\'S ORDER'],c1:['PART 2','THE SHIPYARD'],d1:['PART 3','THE TEST'],e1:['PART 4','THE VOYAGE'],f1:['PART 5','WHO IS TO BLAME?'],g1:['PART 6','333 YEARS DOWN'],h1:['PART 7','THE RAISING'],i1:['PART 8','WHY IT SANK'],j1:['PART 9','TODAY']};
function hud(t){const y=(id,v)=>t>=L[id].start-.3;
 if(t>=L.e1.start-.3&&t<L.f1.start-.3){const d=dist(t);return['DISTANCE SAILED',Math.round(d).toLocaleString('en-US')+' M',t>at('e10','goes')?'DEPTH':null,t>at('e10','goes')?Math.round(32*ss(at('e10','goes'),L.e11.start+2,t))+' M':'']}
 if(t>=L.g1.start-.3&&t<L.i1.start-.3){const k=[[L.g1.start,0],[at('g3','thirtyfive'),35],[L.g5.end,120],[L.g6.end,300],[at('h1','1956'),328],[L.h5.end,332],[at('h6','three'),333]];return['YEARS UNDER WATER',Math.round(kf(k,t)).toString(),'DEPTH','32 M']}
 if(t<L.b1.start-.3)return t>=L.a4.start&&t<L.a6.start?['DISTANCE','1,300 M','YEAR','1628']:['YEAR','1628'];
 if(t<L.c1.start-.3)return['YEAR','1625'];if(t<at('c4','1627'))return['YEAR','1626'];if(t<L.d1.start-.3)return['YEAR','1627'];if(t<L.e1.start-.3)return['YEAR','1628'];
 if(t<L.g1.start-.3)return['YEAR','1628'];if(t<L.j1.start-.3)return['SHIP ORIGINAL','98%'];return['VISITORS A YEAR','1 MILLION+']}
const TAGS={a3:['64 CANNONS',()=>Q0(-6,3.5,-6),.8],b4:['TWO GUN DECKS',()=>Q0(-6.2,2.5,-4),.6],c2:['KEEL',()=>Y0(0,-4.8,8),.6],c3:['OAK',()=>[YARD[0]+10,4.6,YARD[1]-27],.6],c7:['ROYAL ARMS',()=>Q0(0,10.2,-23.4),.6],c9:['120 T OF STONE',()=>Q0(0,-3.6,0),.6],d4:['30 MEN',()=>Q0(0,6,-1),.8],
 e5:['GUN PORTS OPEN',()=>{const[x,z]=pathP(dist(L.e5.start+3));return[x,1.5,z-6]},1],e8:['TEGELVIKEN',()=>[1250,14,zS(1250)+20],.8],e9:['LOWER GUN PORTS',()=>{const[x,z]=pathP(dist(L.e9.start+2));return[x,.6,z-6]},.6],e11:['MAST TOPS',()=>[SK[0],18,SK[1]],.8],
 g4:['DIVING BELL',()=>[SK[0]-8,-26.6,SK[1]-8],.5],h3:['PONTOON',()=>{const v=onShip(SK[0],3.4,SK[1],Math.PI/2+.2,0,11.5,0,8);return v},.6],h1:['DIVER',()=>W0_(-8.5,-.8,13),.6],i3:['MORE WOOD ON THIS SIDE',()=>Q0(5,2,0),.6],i4:['AMSTERDAM FOOT · 11 INCHES',()=>[MUS[0]+30,7.2,MUS[1]+14.16],.5]};
function graphics(t){const i=shotAt(t),id=SH[i][6];const h=hud(t);counter(h[0],h[1],h[2],h[3]);
 for(const k in CH){const a=L[k].start;chapter(CH[k][0],CH[k][1],fade(t,a,a+3.4,.35,.35))}
 if(t<L.b1.start)chapter('','THE VASA',fade(t,L.a6.start+.3,L.a6.start+4,.4,.4));
 callouts([[L.a3.start,L.a3.end,'64',' CANNONS'],[L.b2.start,L.b2.end,'JANUARY 1625',' CONTRACT'],[L.b4.start,L.b4.end,'2',' GUN DECKS'],[L.c4.start,L.c4.end,'1627',' BUILDER DIES'],[L.c9.start,L.c9.end,'~120 T',' BALLAST'],[L.d2.start,L.d2.end,'69 M',' · 1,200+ T'],[L.d5.start,L.d6.end,'30',' MEN RUNNING'],[L.e4.start,L.e4.end,'4 OF 10',' SAILS SET'],[L.e11.start,L.e11.end,'32 M',' DEEP'],[L.e12.start,L.e12.end,'~30',' DEAD'],[L.f2.start,L.f2.end,'17',' JUDGES'],[L.f5.start,L.f5.end,'NOBODY',' PUNISHED'],[L.g3.start,L.g3.end,'1660s',' CANNONS SALVAGED'],[L.h1.start,L.h1.end,'1956',' FOUND'],[L.h2.start,L.h2.end,'6',' TUNNELS'],[L.h5.start,L.h5.end,'18',' LIFTS'],[L.h6.start,L.h6.end,'24 APRIL 1961',' RAISED'],[L.h8.start,L.h8.end,'17',' YEARS OF SPRAYING'],[L.i6.start,L.i6.end,'STILL',' DEBATED'],[L.j2.start,L.j2.end,'98%',' ORIGINAL'],[L.j3.start,L.j3.end,'1 MILLION+',' VISITORS A YEAR']],t);
 const tg=TAGS[id];if(tg)tag(tg[0],tg[1](),fade(t,L[id].start+.4,L[id].end+.2),150);
 if(id=='i4')tag('SWEDISH FOOT · 12 INCHES',[MUS[0]+30,7.2,MUS[1]+13.84],fade(t,L.i4.start+1.4,L.i4.end+.2),330)}
window.thumb=()=>{const t=L.e8.start+5;const i=shotAt(t);update(t,i);const d=dist(t);const[x,z]=pathP(d);C.fov=50;C.updateProjectionMatrix();C.position.set(x-58,10,z-46);C.lookAt(x,13,z);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);R.render(S,C);X.drawImage(R.domElement,0,0);const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(.55,'rgba(4,8,20,0)');g.addColorStop(1,'rgba(4,8,20,.85)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('SANK IN 20 MINUTES',960,1010,'800 150px BC',YE,'center',26);return cv.toDataURL('image/jpeg',.94)};
