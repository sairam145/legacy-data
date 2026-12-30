// ---------- Mohenjo-daro, the city of wells. One world in metres, x = east, z = south.
// CITADEL mound in the west, centre (-270,0), top at y 12: Great Bath (-270,-30), "granary" (-312,-30), college hall (-232,-85), later Buddhist stupa (-270,-140).
// LOWER TOWN x -40..520, z -360..360, flat at y 0. Main streets N-S at x 80, 260, 420 and E-W at z -150, 60, 250 (9 m wide) with covered drains.
// Hero house (211,-166) on the north side of the street z=-150; public well in a small square (170,45). Indus river east, x 740..1260.
// Modes: full (about 2500 BC) | buried (before 1922) | dig:x:z:r0:r1 (excavation growing) | ruin (today) | part:r (part dug, rest buried) ----------
const H0=S.children.find(o=>o.isHemisphereLight);const hemi=new T.HemisphereLight('#cfe0ff','#8a6a48',.4);S.add(hemi);
C.far=20000;C.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);
const CX=-270,CTY=12,BB=[-270,-30],BF=14.6,GR=[-312,-30],CL=[-232,-85],ST=[-270,-140],HH=[211,-166],PW=[170,45],RX0=740,RX1=1260;
const MSX=[80,260,420],MSZ=[-150,60,250],SW=9,TX=[-40,520],TZ=[-360,360];
function terr(x,z){let y=-.6+.5*n2(x*.01,z*.01)+.2*n2(x*.05,z*.05);
 const inT=ss(14,0,Math.max(TX[0]-x,x-TX[1],TZ[0]-z,z-TZ[1]));y=mix(y,0,inT);
 const cd=Math.max(Math.abs(x-CX)-110,Math.abs(z)-190);y=Math.max(y,CTY*ss(16,0,cd)+(cd<0?.12*n2(x*.1,z*.1):0));
 if(x>660){const d=Math.min(x-RX0,RX1-x);y=mix(y,-4.5,ss(-60,10,d))}return y}
// ---------- materials ----------
const brickTone=(c,sz='.28,.075')=>`vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));float u=abs(nn.x)>abs(nn.z)?wp.z:wp.x;float v=wp.y;if(abs(nn.y)>.7){u=wp.x;v=wp.z;}
 float D=length(wp-cameraPosition);vec2 sz=vec2(${sz});vec2 q=vec2(u,v)/sz;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float e=min(min(f.x,1.-f.x)*sz.x/sz.y,min(f.y,1.-f.y));
 float jn=mix(mix(.72,1.,smoothstep(.0,.22,e)),.96,smoothstep(14.,90.,D));vec3 c=vec3(${c})*(.88+.2*h21(floor(q)))*jn*(.8+.32*fb(vec2(u,v)*.15));
 c*=1.-.16*smoothstep(.5,.85,fb(vec2(u*.2,v*.6)+3.));`;
// walls: cut at "top" (+ragged edge), only inside the dug circle when dig>0, salt crust and mud caps today
const WU={top:{value:999},rag:{value:0},dig:{value:0},dc:{value:new T.Vector2()},today:{value:0},tout:{value:0}};
const cutCode=`float bse=step(wp.x,-140.)*${BF.toFixed(1)};float tp=bse+top;if(rag>0.)tp+=rag*(1.6*fb(wp.xz*.07)+.7*fb(wp.xz*.5+wp.y));
 if(dig>0.){float dd=length(wp.xz-dc)-dig-8.*fb(wp.xz*.04);if(dd>0.)discard;if(tout>0.)tp=min(tp,bse+top*smoothstep(0.,-14.,dd));}
 if(wp.y>tp)discard;`;
const wallBody=c=>`float bse=step(wp.x,-140.)*${BF.toFixed(1)};${brickTone(c)}if(!gl_FrontFacing)c*=.9;
 if(today>0.){float sl=(1.-smoothstep(.2,1.1+.6*fb(wp.xz*.3),wp.y-bse))*smoothstep(.35,.6,fb(vec2(u,v)*1.7));c=mix(c,vec3(.86,.84,.78),sl*.7);}diffuseColor.rgb*=c*1.12;`;
const U='uniform float top,rag,dig,today,tout;uniform vec2 dc;';
const brickW=mat({color:'#fff'},wallBody('.70,.45,.33'),U);brickW.userData.u=WU;
const roofM2=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.50,.40,.30)*(.8+.35*fb(wp.xz*.4))*(.9+.15*fb(wp.xz*4.));`,U);roofM2.userData.u=WU;
const doorM=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.12,.08,.06);`,U);doorM.userData.u=WU;
const woodM2=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.42,.29,.18)*(.8+.3*fb(wp.xy*3.+wp.z));`,U);woodM2.userData.u=WU;
const floorM=mat({color:'#fff'},brickTone('.52,.35,.26','.28,.14')+'diffuseColor.rgb*=c;');
const edgeM=mat({color:'#fff'},brickTone('.66,.44,.33','.075,.28')+'diffuseColor.rgb*=c*1.1;');
const mudM=mat({color:'#fff'},`${brickTone('.62,.50,.37','.4,.1')}diffuseColor.rgb*=c;`);
const stupaU={top:{value:999},rag:{value:0}};const stupaM=mat({color:'#fff'},`if(wp.y>top+rag*4.*fb(wp.xz*.15+wp.y*.1))discard;${brickTone('.64,.50,.37','.4,.1')}diffuseColor.rgb*=c*1.05;`,'uniform float top,rag;');stupaM.userData.u=stupaU;
// round wells of wedge bricks (local cylinder coords)
const WLU={dig:{value:0},dc:{value:new T.Vector2()}};
const wellBody=`if(dig>0.&&length(wp.xz-dc)-dig-8.*fb(wp.xz*.04)>0.)discard;float a=atan(lp.z,lp.x)/6.2832*16.;float v=wp.y/.075;a+=.5*mod(floor(v),2.);vec2 f=fract(vec2(a,v));float e=min(min(f.x,1.-f.x)*3.5,min(f.y,1.-f.y));
 float D=length(wp-cameraPosition);vec3 c=vec3(.72,.47,.34)*(.86+.22*h21(floor(vec2(a,v))))*mix(mix(.7,1.,smoothstep(0.,.22,e)),.95,smoothstep(12.,70.,D))*(.85+.25*fb(wp.xz*2.+wp.y));if(lp.y>.499)c=vec3(.08,.06,.05);diffuseColor.rgb*=c;`;
const wellM=mat({color:'#fff'},wellBody,'uniform float dig;uniform vec2 dc;');wellM.userData.u=WLU;
const wellG=new T.CylinderGeometry(.62,.66,1,20);
// ---------- ground ----------
ground('dry',150,0,3200,440);
const FAR=(()=>{const g=new T.PlaneGeometry(60000,60000,1,1);g.rotateX(-Math.PI/2);const m=mat({color:'#fff'},`float big=fb(wp.xz*.0004),md=fb(wp.xz*.004);vec3 c=mix(vec3(.50,.43,.26),vec3(.62,.54,.36),big)*(.75+.4*md);c=mix(c,vec3(.26,.36,.14),smoothstep(.55,.8,fb(wp.xz*.0012+3.))*.7);diffuseColor.rgb=c;`);const me=new T.Mesh(g,m);me.position.y=-9;S.add(me);return me})();
const RIVER=sea((RX0+RX1)/2,-1.8,0,RX1-RX0+80,12000);
// floor of the lower town, streets of beaten earth (slightly lighter)
const STREETS=[];STREETS.push(sc(mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),mat({color:'#fff'},`diffuseColor.rgb*=vec3(.50,.41,.30)*(.82+.3*fb(wp.xz*.08))*(.9+.15*fb(wp.xz*1.3));`),(TX[0]+TX[1])/2,.015,0),TX[1]-TX[0]+6,1,TZ[1]-TZ[0]+6));STREETS[0].castShadow=false;
// the low mound that covered the lower town before the excavations
const MOUND=(()=>{const g=new T.PlaneGeometry(1,1,90,110);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=(TX[0]+TX[1])/2+p.getX(i)*(TX[1]-TX[0]+120),z=p.getZ(i)*(TZ[1]-TZ[0]+120);const e=Math.max(Math.abs(x-(TX[0]+TX[1])/2)/((TX[1]-TX[0])/2+60),Math.abs(z)/((TZ[1]-TZ[0])/2+60));p.setXYZ(i,x,Math.max(terr(x,z)-.3,(6.5*ss(1,.55,e)+1.2*n2(x*.02,z*.02))*ss(1,.9,e)+terr(x,z)*0),z)}g.computeVertexNormals();
 const m=new T.Mesh(g,mat({color:'#fff'},`diffuseColor.rgb*=mix(vec3(.62,.52,.36),vec3(.70,.60,.43),fb(wp.xz*.02))*(.82+.3*fb(wp.xz*.3));`));m.receiveShadow=true;S.add(m);return m})();
for(const x of MSX)STREETS.push(sc(mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),LM('#8a7254'),x,.03,0),SW,1,TZ[1]-TZ[0]));
for(const z of MSZ)STREETS.push(sc(mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),LM('#8a7254'),(TX[0]+TX[1])/2,.035,z),TX[1]-TX[0],1,SW));
// ---------- LOWER TOWN: courtyard houses ----------
const W_=[],RF=[],DR=[],WL=[],UP=[];const wells=[];const free=(x,z,w,d)=>!((Math.abs(x-HH[0])<(w/2+11.5)&&Math.abs(z-HH[1])<(d/2+11.5))||(Math.abs(x-PW[0])<(w/2+10)&&Math.abs(z-PW[1])<(d/2+9)));
const ivals=(a,b,ms)=>{const r=[];let s=a;for(const m of ms){r.push([s,m-SW/2]);s=m+SW/2}r.push([s,b]);return r};
let hn=0;
for(const[x0,x1]of ivals(TX[0],TX[1],MSX))for(const[z0,z1]of ivals(TZ[0],TZ[1],MSZ)){
 const nx=Math.max(1,Math.round((x1-x0)/44)),nz=Math.max(1,Math.round((z1-z0)/44)),lw=3;const cw=(x1-x0-lw*(nx-1))/nx,cd=(z1-z0-lw*(nz-1))/nz;
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const ax=x0+i*(cw+lw),az=z0+j*(cd+lw);
  for(let a=0;a<2;a++)for(let b=0;b<2;b++){const w=cw/2-.3,d=cd/2-.3,cx=ax+cw/4+a*cw/2,cz=az+cd/4+b*cd/2;hn++;if(!free(cx,cz,w,d))continue;
   const s=hn,h=4.2+2.4*hash(s,1),t=.9;const k=CO.setHSL(.04+.02*hash(s,2),.45,.42+.08*hash(s,3)).clone();
   W_.push([cx,h/2,cz-d/2+t/2,w,h,t],[cx,h/2,cz+d/2-t/2,w,h,t],[cx-w/2+t/2,h/2,cz,t,h,d-2*t],[cx+w/2-t/2,h/2,cz,t,h,d-2*t]);
   const qw=w*(.32+.1*hash(s,4)),qd=d*(.32+.1*hash(s,5)),ox=(hash(s,6)-.5)*(w-qw-6),oz=(hash(s,7)-.5)*(d-qd-6),qx=cx+ox,qz=cz+oz;
   W_.push([qx,h/2,qz-qd/2,qw+.8,h,.8],[qx,h/2,qz+qd/2,qw+.8,h,.8],[qx-qw/2,h/2,qz,.8,h,qd],[qx+qw/2,h/2,qz,.8,h,qd]);
   const L0=cx-w/2,R0=cx+w/2,N0=cz-d/2,S0=cz+d/2,ql=qx-qw/2,qr=qx+qw/2,qn=qz-qd/2,qs=qz+qd/2;
   RF.push([cx,h+.15,(N0+qn)/2,w,.4,qn-N0],[cx,h+.15,(qs+S0)/2,w,.4,S0-qs],[(L0+ql)/2,h+.15,qz,ql-L0,.4,qd],[(qr+R0)/2,h+.15,qz,R0-qr,.4,qd]);
   // parapet on the roof edge
   RF.push([cx,h+.55,N0+.2,w,.5,.4],[cx,h+.55,S0-.2,w,.5,.4]);
   if(hash(s,8)>.5){const uh=3;UP.push([cx,h+uh/2,(N0+qn)/2,w,uh,qn-N0]);RF.push([cx,h+uh+.15,(N0+qn)/2,w+.2,.4,qn-N0+.2])}
   // door on the side facing a lane (east or west), dark doorway
   const sd=hash(s,9)>.5?1:-1;DR.push([cx+sd*(w/2-.45),1.15,cz+(hash(s,10)-.5)*d*.5,1.05,2.3,1.3]);
   if(hash(s,11)<.42){const p=[qx+qw/2-1.6,qz-qd/2+1.6];wells.push(p)}
  }}}
const wallsI=inst(box,brickW,[...W_,...UP],i=>CO.setHSL(.035+.025*hash(i,2),.42,.47+.1*hash(i,3)));const roofI=inst(box,roofM2,RF);const doorI=inst(box,doorM,DR,null,false);
// public wells along the main streets (in little niches) + the square
for(let i=0;i<26;i++){const x=MSX[i%3]+(i%2?1:-1)*(SW/2-1.1),z=-340+hash(i,21)*680;if(Math.abs(z-HH[1])<20)continue;if(MSZ.some(m=>Math.abs(z-m)<8))continue;wells.push([x,z])}
wells.push(PW);
const nearW=(x,z)=>wells.reduce((b,w)=>Math.hypot(w[0]-x,w[1]-z)<Math.hypot(b[0]-x,b[1]-z)?w:b);const W4=nearW(216,-86);
const WELLS_LOW=inst(wellG,wellM,wells.map(([x,z])=>[x,.42,z,1,.85,1]));
const WELLS_TALL=inst(wellG,wellM,wells.map(([x,z],i)=>{const h=(x==PW[0]&&z==PW[1])?6.2:2.8+4.2*hash(i,31);return[x,h/2,z,1,h,1]}));
// rope frames over a few wells (wooden posts and beam), pots
{const P=[],B=[];wells.forEach(([x,z],i)=>{if(hash(i,33)>.35)return;P.push([x-.9,1.1,z,.12,2.2,.12],[x+.9,1.1,z,.12,2.2,.12]);B.push([x,2.15,z,2,.14,.14])});var FR1=inst(box,woodM2,P),FR2=inst(box,woodM2,B)}
// ---------- covered street drains ----------
const DC=[],DW=[],DG=[];{const add=(x,z,alongX,len)=>{const n=Math.floor(len/.8);for(let k=0;k<n;k++){if(k%26==13)continue;const u=-len/2+(k+.5)*.8;DC.push(alongX?[x+u,.06,z,.76,.12,.5]:[x,.06,z+u,.5,.12,.76])}DW.push(alongX?[x,.0,z,len,.1,.7]:[x,.0,z,.7,.1,len]);DG.push(alongX?[x,.13,z,len,.01,.08]:[x,.13,z,.08,.01,len])};
 for(const x of MSX)for(const[z0,z1]of ivals(TZ[0],TZ[1],MSZ))for(const s of[-1,1])add(x+s*(SW/2-.6),(z0+z1)/2,false,z1-z0);
 for(const z of MSZ)for(const[x0,x1]of ivals(TX[0],TX[1],MSX))for(const s of[-1,1]){if(z==MSZ[0]&&s<0&&x0>150&&x0<260){/* hero street: open stretch built separately */}add((x0+x1)/2,z+s*(SW/2-.6),true,x1-x0)}}
const coverI=inst(box,edgeM,DC,i=>CO.setHSL(.04,.4,.46+.12*hash(i,4)),false);const dkI=inst(box,LM('#1c140e'),DW,null,false);
const GLOW=inst(box,new T.MeshBasicMaterial({color:'#4FE3F5',transparent:true,opacity:0,depthWrite:false,fog:false}),DG.map(a=>[a[0],.3,a[2],Math.max(a[3],.7),.3,Math.max(a[5],.7)]),null,false);
// ---------- HERO HOUSE: courtyard, well, stairs, bathroom with sloping floor, toilet, chute to the street drain ----------
const HG=new T.Group();S.add(HG);const hb=(m,x,y,z,sx,sy,sz,p=HG)=>{const k=new T.Mesh(box,m);k.position.set(HH[0]+x,y,HH[1]+z);k.scale.set(sx,sy,sz);k.castShadow=k.receiveShadow=true;p.add(k);return k};
{const h=3.2,t=.9;hb(brickW,0,h/2,-11+t/2,22,h,t);hb(brickW,-6.5,h/2,11-t/2,9,h,t);hb(brickW,6.5,h/2,11-t/2,9,h,t);hb(brickW,0,h/2+1.8,11-t/2,4,h-3.6,t);hb(doorM,0,1.0,11-t/2,4,.02,t*.9);
 hb(brickW,-11+t/2,h/2,0,t,h,22);hb(brickW,11-t/2,h/2,-3.5,t,h,15);hb(brickW,11-t/2,h/2,9.2,t,h,3.6);hb(doorM,11-t/2,1.15,5.8,t*1.4,2.3,1.2);
 // rooms on the north: roofed
 hb(brickW,0,h/2,-5,21,h,.7);hb(brickW,-4,h/2,-8,.7,h,5.6);hb(brickW,4.5,h/2,-8,.7,h,5.6);hb(roofM2,0,h+.15,-8,22,.4,7);
 // bathroom (south-east) and side room (south-west): roofless cutaway
 hb(brickW,4,h/2,7,.7,h,7);hb(brickW,7.5,h/2,3.4,7,h,.7);hb(brickW,-4.5,h/2,7,.7,h,7);hb(brickW,-7.5,h/2,3.4,7,h,.7);
 hb(doorM,4,1.1,5,.9,2.2,1.1);hb(doorM,-4.5,1.1,5,.9,2.2,1.1)}
// courtyard floor, bathroom floor (sloping), toilet, chute, pots, stairs, well, seal workbench
const HF=hb(floorM,0,.04,0,20,.08,20);
const BATH=hb(floorM,7.4,.12,7.3,6.2,.14,6.2);BATH.rotation.x=-.02;const bathEdge=hb(edgeM,7.4,.25,4.3,6.2,.16,.3);
const TOI=hb(edgeM,6.2,.45,8.4,1.5,.6,.9);const toiH=new T.Mesh(new T.CylinderGeometry(.2,.2,.05,14),LM('#140d08'));toiH.position.set(HH[0]+6.2,.76,HH[1]+8.4);HG.add(toiH);
const chute=hb(edgeM,6.2,.18,10.3,.4,.2,2.8);const chuteW=hb(new T.MeshLambertMaterial({color:'#6a8a8c',emissive:'#203a3c'}),6.2,.29,10.3,.22,.02,2.8);hb(edgeM,8.2,.18,10.3,.4,.2,2.8);
{const pg=merge([[new T.SphereGeometry(.32,12,9).scale(1,1.1,1).translate(0,.36,0),'#9a5a38'],[cyl(.14,.2,.16,0,.75,0,12),'#8a4e30']]);for(const[x,z]of[[8.8,5.2],[9.4,5.6],[-2,-3.5],[-1.3,-3.8],[3.5,3.2]]){const k=new T.Mesh(pg,vcM);k.position.set(HH[0]+x,.1,HH[1]+z);k.castShadow=true;HG.add(k)}}
for(let i=0;i<8;i++)hb(edgeM,-9.4,.2+i*.38,-3.2+i*.42,1.6,.4,.5);
const HW=new T.Mesh(wellG,wellM);HW.position.set(HH[0]+3,.45,HH[1]-2);HW.scale.set(1,.9,1);HW.castShadow=true;HG.add(HW);hb(woodM2,2.1,1.1,-2,.12,2.2,.12);hb(woodM2,3.9,1.1,-2,.12,2.2,.12);hb(woodM2,3,2.15,-2,2,.14,.14);
const ROPE=new T.Mesh(cyl(.012,.012,1.6,0,-.8,0,5),LM('#b09060'));ROPE.position.set(HH[0]+3,2.1,HH[1]-2);HG.add(ROPE);
const TBL=hb(woodM2,-4,.3,-1,1.6,.6,1,HG);
// open stretch of the street drain in front of the house, with flowing water
const OD=[HH[0]+9.5,-153.9];{sc(mesh(box,edgeM,OD[0],-.05,OD[1]-.32),8,.4,.12);sc(mesh(box,edgeM,OD[0],-.05,OD[1]+.32),8,.4,.12);sc(mesh(box,LM('#1c140e'),OD[0],-.28,OD[1]),8,.06,.6)}
const DWATER=sea(OD[0],-.12,OD[1],8,.5);
// soak pit at the corner of the crossing
const SPT=[251.5,-153];{const g=new T.CylinderGeometry(1.1,1.1,.5,20,1,true);mesh(g,wellM,SPT[0],.05,SPT[1]);mesh(new T.CircleGeometry(1.05,20).rotateX(-Math.PI/2),LM('#2a2016'),SPT[0],-.15,SPT[1]);const j=new T.Mesh(new T.SphereGeometry(.35,10,8),LM('#8a4e30'));j.position.set(SPT[0]+.3,-.05,SPT[1]-.2);S.add(j)}
// ---------- the seal (3 cm square), unicorn and five signs, a stone tool, more seals ----------
const SEAL=new T.Group();{const st=LM('#d8ccb4'),dk=LM('#6e5a44');const a=(g,m,x,y,z,sx=1,sy=1,sz=1,rz=0)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.scale.set(sx,sy,sz);k.rotation.z=rz;k.castShadow=true;SEAL.add(k);return k};
 a(box,st,0,0,0,1,1,.28);a(cyl(.12,.16,.2,0,0,0,10).rotateX(Math.PI/2),dk,0,0,-.22);
 const R=(x,y,sx,sy,rz=0)=>a(box,dk,x,y,.15,sx,sy,.05,rz);const RC=(x,y,r,l,rz)=>{const k=a(new T.CylinderGeometry(r,r*.8,l,8),dk,x,y,.15,1,1,1,rz);k.scale.z=.35};
 // body, hump, neck, head, horn, legs, tail
 a(new T.SphereGeometry(.2,14,10),dk,-.03,-.12,.15,1.15,.55,.25);RC(.2,-.03,.055,.2,-.9);a(new T.SphereGeometry(.07,10,8),dk,.29,.05,.15,1.3,.75,.4);
 a(new T.ConeGeometry(.025,.22,6),dk,.31,.17,.15,1,1,.6,-.55);for(const[x,s]of[[-.17,.04],[-.1,-.03],[.06,.04],[.12,-.03]])RC(x,-.27,.022,.16,s);RC(-.27,-.15,.012,.14,.6);
 // the "manger" stand in front
 a(box,dk,.32,-.27,.15,.03,.12,.05);a(box,dk,.32,-.2,.15,.1,.03,.05);
 // a line of five signs along the top
 for(let i=0;i<5;i++){const x=-.32+i*.15;const k=i%3;if(k==0){R(x,.36,.02,.14);R(x,.36,.09,.02)}else if(k==1){R(x-.03,.36,.02,.13);R(x+.03,.36,.02,.13)}else{R(x,.33,.08,.02);R(x,.39,.08,.02);R(x,.36,.02,.1)}}
 a(box,dk,0,0,.13,.94,.94,.01)}
SEAL.scale.setScalar(.03);SEAL.rotation.x=-Math.PI/2;SEAL.position.set(HH[0]-4.1,.612,HH[1]-1.05);S.add(SEAL);
const SEALS=[];for(let i=0;i<6;i++){const k=SEAL.clone();k.position.set(HH[0]-4.6+i*.12-(i>2?.35:0),.612,HH[1]-.75-(i>2?.1:0));k.rotation.z=hash(i,1)-.5;k.scale.setScalar(.025+.006*hash(i,2));S.add(k);SEALS.push(k)}
// ---------- CITADEL ----------
const CIT=new T.Group();S.add(CIT);const cb=(m,x,y,z,sx,sy,sz,p=CIT)=>{const k=new T.Mesh(box,m);k.position.set(x,y,z);k.scale.set(sx,sy,sz);k.castShadow=k.receiveShadow=true;p.add(k);return k};
// Great Bath: platform with the sunken pool (7 m E-W x 12 m N-S x 2.4 m deep), stairs north and south, colonnade, rooms on the east, well room, drain
const [bx,bz]=BB;
{const y0=CTY,P=BF-CTY;cb(brickW,bx,y0+P/2,bz,33,P,55);}
// the platform above is solid; cut the pool as four boxes instead
CIT.children.pop();
const PL=[];{const y0=CTY,P=BF-CTY,h=P/2+y0;PL.push(cb(brickW,bx-10,h,bz,13,P,55),cb(brickW,bx+10,h,bz,13,P,55),cb(brickW,bx,h,bz-6-21.5/2,7,P,21.5),cb(brickW,bx,h,bz+6+21.5/2,7,P,21.5))}
// pool walls: bricks laid on edge
cb(edgeM,bx,BF-2.4-.1,bz,7,.2,12);for(const s of[-1,1]){cb(edgeM,bx+s*3.45,BF-1.2,bz,.12,2.4,12);cb(edgeM,bx,BF-1.2,bz+s*5.95,7,2.4,.12)}
for(const s of[-1,1])for(let i=0;i<8;i++){const y=BF-.3-i*.3;cb(edgeM,bx,y-.15+.02,bz+s*(5.9-.15-i*.27),2.4,.3*(i+1)>2.4?2.4:.3,.28)}
// ledge at the foot of each stair
for(const s of[-1,1])cb(edgeM,bx,BF-2.4+.35,bz+s*3.4,7,.7,.6);
const WATER=sea(bx,BF-.55,bz,6.9,11.9);
// paved courtyard floor round the pool, colonnade, outer walls, rooms
for(const q of[-1,1]){cb(floorM,bx+q*10,BF+.02,bz,13,.04,55);cb(floorM,bx,BF+.02,bz+q*16.75,7,.04,21.5)}
const COL=[];for(let i=-3;i<=3;i++){COL.push([bx+i*3.2,BF+1.6,bz-10.5],[bx+i*3.2,BF+1.6,bz+10.5])}for(let j=-2;j<=2;j++){COL.push([bx-9.6,BF+1.6,bz+j*3.6],[bx+9.6,BF+1.6,bz+j*3.6])}
for(const[x,y,z]of COL)cb(brickW,x,y,z,1.2,3.2,1.2);
const VER0=[cb(roofM2,bx,BF+3.35,bz-10.5,21,.3,3),cb(roofM2,bx,BF+3.35,bz+10.5,21,.3,3),cb(roofM2,bx-9.6,BF+3.35,bz,3,.3,18),cb(roofM2,bx+9.6,BF+3.35,bz,3,.3,18)];
for(const s of[-1,1]){cb(brickW,bx,BF+2,bz+s*26.75,33,4,1.5);cb(brickW,bx+s*15.75,BF+2,bz,1.5,4,55)}
for(let i=0;i<5;i++)cb(brickW,bx+12.5,BF+2,bz-18+i*8,4.6,4,.8);cb(brickW,bx+10.4,BF+2,bz-2,.8,4,36);
const BW=new T.Mesh(wellG,wellM);BW.position.set(bx+13,BF+.45,bz-14);CIT.add(BW);
// drain: outlet at the south-west corner, covered drain running west off the platform
cb(LM('#120c08'),bx-3.3,BF-2.1,bz+5.5,.25,.5,.6);for(let i=0;i<14;i++)cb(edgeM,bx-4-i*.9,BF+.08,bz+5.5,.8,.14,.6);
// bitumen layer (shown as a cut-away in f5): dark band behind the east wall of the pool
const BIT=cb(new T.MeshLambertMaterial({color:'#1a1612',transparent:true,opacity:0}),bx+3.9,BF-1.2,bz,.35,2.4,12.6);BIT.castShadow=false;
// the "granary": brick platform with blocks and air channels
cb(brickW,GR[0],CTY+2,GR[1],46,4,27);{for(let i=0;i<9;i++)for(let j=0;j<3;j++)cb(brickW,GR[0]-19+i*4.75,CTY+5.5,GR[1]-8.4+j*8.4,3.9,3,7)}
// college hall and a block of rooms
{const[x,z]=CL;for(const s of[-1,1]){cb(brickW,x,CTY+2.6,z+s*12,70,5.2,1)}for(const s of[-1,1])cb(brickW,x+s*35,CTY+2.6,z,1,5.2,24);for(let i=-3;i<=3;i++)cb(brickW,x+i*9,CTY+2.6,z-6,.8,5.2,12);cb(brickW,x,CTY+2.6,z,70,5.2,.8);cb(roofM2,x,CTY+5.35,z-6,70,.4,13)}
// other citadel buildings
{const L=[];for(let i=0;i<14;i++){const x=CX-90+hash(i,41)*180,z=40+hash(i,42)*130;const w=14+10*hash(i,43),d=12+10*hash(i,44),h=4+2*hash(i,45);for(const s of[-1,1]){L.push([x,CTY+h/2,z+s*d/2,w,h,.9],[x+s*w/2,CTY+h/2,z,.9,h,d])}}inst(box,brickW,L)}
// later Buddhist stupa (2nd century AD) on the north of the citadel, monks' cells around it
const STU=new T.Group();S.add(STU);{const[x,z]=ST;const a=(g,yy,xx=0,zz=0)=>{const k=new T.Mesh(g,stupaM);k.position.set(x+xx,yy,z+zz);k.castShadow=k.receiveShadow=true;STU.add(k);return k};
 a(new T.BoxGeometry(26,5,26),CTY+2.5);a(new T.BoxGeometry(6,3,8),CTY+1.5,0,16);a(new T.CylinderGeometry(9.2,9.6,3.2,32),CTY+6.6);a(new T.SphereGeometry(9,32,16,0,Math.PI*2,0,Math.PI/2).scale(1,.85,1),CTY+8.2);a(new T.BoxGeometry(3,2,3),CTY+16.4);
 for(const s of[-1,1]){a(new T.BoxGeometry(56,3,7),CTY+1.5,0,s*24.5);a(new T.BoxGeometry(7,3,42),CTY+1.5,s*24.5,0)}}
// ---------- the dig: spoil heaps, tents, baskets (1920s) ----------
const SPOIL=inst(new T.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2),LM('#9c8460'),Array.from({length:30},(_,i)=>[0,-50,0,4+4*hash(i,1),1.5+2*hash(i,2),3+3*hash(i,3),hash(i,4)*6]));SPOIL.frustumCulled=false;
const TENT=inst(prism(),LM('#e8e0cc'),Array.from({length:5},(_,i)=>[0,-50,0,4,2.6,5,0]));TENT.frustumCulled=false;
function placeDig(cx,cz,r,y0){for(let i=0;i<30;i++){const a=i/30*6.283+hash(i,7),rr=r+8+6*hash(i,8);put(SPOIL,i,cx+Math.cos(a)*rr,terr(cx+Math.cos(a)*rr,cz+Math.sin(a)*rr)-.2,cz+Math.sin(a)*rr,2.5+2*hash(i,1),1+1.2*hash(i,2),2+2*hash(i,3),hash(i,4)*6)}SPOIL.instanceMatrix.needsUpdate=true;
 for(let i=0;i<5;i++){const x=cx+r+26+i*7,z=cz-14+(i%2)*6;put(TENT,i,x,terr(x,z)+1.3,z,4,2.6,5,0)}TENT.instanceMatrix.needsUpdate=true}
// ---------- ghosts: the Priest-King bust and the Dancing Girl, as glowing reconstructions ----------
const ghostM=new T.MeshBasicMaterial({color:'#7fe8ff',transparent:true,opacity:.5,depthWrite:false});const ghostG=new T.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:.5,depthWrite:false});
const PK=new T.Group();S.add(PK);{const a=(g,x,y,z,sx=1,sy=1,sz=1,rx=0,rz=0)=>{const k=new T.Mesh(g,ghostM);k.position.set(x,y,z);k.scale.set(sx,sy,sz);k.rotation.set(rx,0,rz);PK.add(k);return k};
 a(new T.CylinderGeometry(3.4,4.2,6,20),0,3,0,1,1,.7);a(new T.SphereGeometry(2,20,14),0,8.3,0,.95,1.15,1);a(new T.CylinderGeometry(1.1,1.3,1.4,14),0,6.3,0);
 a(new T.ConeGeometry(1.4,2.2,14),0,6.6,.9,1,1,.6,Math.PI);a(new T.TorusGeometry(1.95,.12,8,28),0,8.9,0,1,1,1,Math.PI/2-.1);
 for(let i=0;i<9;i++){const an=i*.7-2.8;a(new T.TorusGeometry(.38,.08,6,12),Math.sin(an)*2.9,2.2+(i%3)*1.4,Math.cos(an)*2.1,1,1,1,0,0)}
 a(new T.BoxGeometry(7.6,.4,.4),0,5.6,1.2,1,1,1,0,-.55)}PK.scale.setScalar(1.1);PK.visible=false;
const DG_=new T.Group();S.add(DG_);{const a=(g,x,y,z,rz=0)=>{const k=new T.Mesh(g,ghostG);k.position.set(x,y,z);k.rotation.z=rz;DG_.add(k);return k};
 a(new T.CylinderGeometry(.55,.4,4.2,10),-.35,2.1,0,.08);a(new T.CylinderGeometry(.55,.4,4.2,10),.35,2.1,0,-.05);a(new T.CylinderGeometry(.75,.6,3.4,12),0,5.8,0);a(new T.SphereGeometry(.72,14,10),0,8.2,0);
 a(new T.CylinderGeometry(.22,.18,2.6,8),-1.05,5.6,0,.9);a(new T.CylinderGeometry(.2,.16,2,8),-1.5,4.3,0,-.5);a(new T.CylinderGeometry(.2,.17,3.8,8),1.05,5,0,-.12);
 for(let i=0;i<10;i++)a(new T.TorusGeometry(.26,.07,6,12).rotateX(Math.PI/2),1.02+i*.03,6.3-i*.35,0)}DG_.visible=false;
// ---------- cyan markers on the wells (counting), height bar, depth bar, brick ratio ----------
const lineM=new T.MeshBasicMaterial({color:'#4FE3F5',transparent:true,depthWrite:false,fog:false});
const WMK=new T.InstancedMesh(new T.CylinderGeometry(.9,.9,1,10),lineM,wells.length);WMK.frustumCulled=false;S.add(WMK);wells.forEach(([x,z],i)=>put(WMK,i,x,6,z,1,12,1));WMK.visible=false;
const WORD=wells.map((w,i)=>i).sort((a,b)=>hash(a,77)-hash(b,77));
function edgeBars(w,h,d,th){const g=new T.Group();const e=(x,y,z,sx,sy,sz)=>{const k=new T.Mesh(box,lineM);k.position.set(x,y,z);k.scale.set(sx,sy,sz);g.add(k)};
 for(const a of[-1,1])for(const b of[-1,1]){e(0,a*h/2,b*d/2,w+th,th,th);e(a*w/2,0,b*d/2,th,h+th,th);e(a*w/2,b*h/2,0,th,th,d+th)}S.add(g);return g}
const BRICK=edgeBars(2.8,.7,1.4,.05);BRICK.position.set(259.2,2.4,-104);
const BRICKF=new T.Mesh(box,new T.MeshBasicMaterial({color:'#e8a070',transparent:true,opacity:.45,depthWrite:false}));BRICKF.scale.set(2.8,.7,1.4);BRICK.add(BRICKF);
const HBAR=new T.Mesh(box,lineM);S.add(HBAR);HBAR.visible=false;
// rising ground round the public well (d7, d8): earth layer + extra rings
const FILL=new T.Mesh(new T.BoxGeometry(18,1,16),mat({color:'#fff'},`diffuseColor.rgb*=vec3(.58,.47,.33)*(.8+.3*fb(wp.xz*.6+wp.y));float l=fract(wp.y/.5);diffuseColor.rgb*=.9+.12*step(.5,l);`));FILL.position.set(PW[0],-5,PW[1]);FILL.castShadow=FILL.receiveShadow=true;S.add(FILL);
const RINGS=[];for(let i=0;i<14;i++){const k=new T.Mesh(wellG,wellM);k.scale.set(1,.42,1);k.position.set(PW[0],.85+.21+i*.42,PW[1]);k.castShadow=true;k.visible=false;S.add(k);RINGS.push(k)}
// flood water over the town (i4) and puddles today (j6)
const FLOOD=new T.Mesh(new T.PlaneGeometry(900,900).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:'#7d6c4c',emissive:'#2a2214'}));FLOOD.position.set(250,.6,0);S.add(FLOOD);FLOOD.visible=false;
const PUD=inst(new T.CircleGeometry(1,16).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:'#7d8c90',emissive:'#2a3436'}),Array.from({length:60},(_,i)=>[PW[0]-30+hash(i,1)*60,.06,PW[1]-6+hash(i,2)*24,1+2*hash(i,3),1,.6+1.2*hash(i,4)]),null,false);PUD.visible=false;
// ---------- river boats, palms, fields ----------
const BOATS=[ship('#e8dcc0'),ship('#d8c8a0'),ship('#efe4cc')];BOATS.forEach((b,i)=>{b.position.set(860+i*120,-1.8,-200+i*260);b.rotation.y=i%2?0:Math.PI;b.scale.setScalar(.8)});
{const P=[];for(let i=0;i<420;i++){const s=hash(i,1)>.5?1:-1,z=-1600+hash(i,2)*3200,x=(s>0?RX1+20:RX0-24)+s*hash(i,3)*60;P.push([x,z,.8+.5*hash(i,4)])}for(let i=0;i<140;i++){const x=-700+hash(i,11)*1400,z=-900+hash(i,12)*1800;if(x>TX[0]-25&&x<TX[1]+25&&Math.abs(z)<TZ[1]+25)continue;if(Math.abs(x-CX)<135&&Math.abs(z)<215)continue;P.push([x,z,.9+.3*hash(i,13)])}palms(P)}
{const F=[];for(let i=0;i<70;i++){const x=-900+hash(i,61)*1600,z=(hash(i,62)>.5?1:-1)*(420+hash(i,63)*700);F.push([x,terr(x,z)+.05,z,60+60*hash(i,64),1,40+50*hash(i,65),hash(i,66)*.3])}inst(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),LM('#fff'),F,i=>CO.set(['#6f7f34','#8a8a40','#a09450','#5f7030'][i%4]),false)}
// ---------- people ----------
function army(geo,n,cols){const g=geo.clone(),ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,5)*6.28;ph[i*2+1]=1}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;for(let i=0;i<n;i++)m.setColorAt(i,CO.set(cols[i%cols.length]).multiplyScalar(.85+.3*hash(i,9)));S.add(m);m.visible=false;return m}
function swing(m,v){const a=m.geometry.attributes.ph;for(let i=0;i<a.count;i++)a.array[i*2+1]=v;a.needsUpdate=true}
function place(m,n,fn){m.visible=true;m.count=n;for(let i=0;i<n;i++){const[x,y,z,h,s=1]=fn(i);E.set(0,h,0);Q.setFromEuler(E);m.setMatrixAt(i,M4.compose(V.set(x,y,z),Q,SC.set(s,s,s)))}m.instanceMatrix.needsUpdate=true}
const TOWN=army(person('#ffffff',true),420,['#e8dcc0','#c8a070','#8a5a3a','#d0c4a4','#a8503a','#6a7a8a','#d8c8a0','#c86a3a']);
const DIG=army(person('#ffffff',false),70,['#efe8d8','#d8d0bc','#b8a888']);
const EX=army(person('#ffffff',true),160,['#c8b08a','#9a8a6a','#e0d4b8','#a8503a','#6a5a4a']);
const TOUR=army(person('#ffffff',false),30,['#d0493b','#3c7fd0','#f0c030','#4a9a5a','#f8f2e8','#222']);
const BATHERS=army(person('#f2ece0',true),10,['#f4ead0','#e8dcc0']);
const OXC=inst(cartG,vcM,[[0,-50,0,1,1,1,0],[0,-50,0,1,1,1,0]]);OXC.frustumCulled=false;
// ---------- lighting moods ----------
const ENV={day:{sun:[-.45,.62,.55],si:3.8,sc:'#fff1dc',hi:.75,hc:'#cfe0ff',h0:.6,ex:1.0,fog:.00032,fc:'#d6cdb8'},
 gold:{sun:[.8,.26,.45],si:3.5,sc:'#ffc890',hi:.75,hc:'#ffd8b0',h0:.58,ex:1.03,fog:.00036,fc:'#e6cfae'},
 dawn:{sun:[.85,.2,-.3],si:3.2,sc:'#ffc08a',hi:.8,hc:'#ffd2b8',h0:.6,ex:1.05,fog:.0004,fc:'#e8cdb4'},
 dusk:{sun:[-.85,.14,.35],si:2.5,sc:'#ff9a60',hi:.9,hc:'#b0b4e0',h0:.6,ex:1.1,fog:.00042,fc:'#c8a69a'},
 haze:{sun:[-.3,.6,.5],si:2.7,sc:'#fff0d8',hi:.95,hc:'#e0e0e0',h0:.7,ex:1.02,fog:.0006,fc:'#d8ccb4'},
 storm:{sun:[-.2,.7,.4],si:1.6,sc:'#e0e4ea',hi:1.2,hc:'#b8c0c8',h0:.8,ex:1.1,fog:.0007,fc:'#9aa2a8'},
 today:{sun:[.4,.7,.5],si:4.0,sc:'#fff6e6',hi:.75,hc:'#dfe8f4',h0:.6,ex:.98,fog:.00028,fc:'#dcd6c8'}};
function setEnv(k){const e=ENV[k];sunD.set(...e.sun).normalize();sun.intensity=e.si;sun.color.set(e.sc);hemi.intensity=e.hi;hemi.color.set(e.hc);H0.intensity=e.h0;R.toneMappingExposure=e.ex;S.fog.density=e.fog;S.fog.color.set(e.fc);FOG.set(e.fc);seas.forEach(m=>m.uniforms.fc.value=FOG);S.userData.sky.material.uniforms.sd.value=sunD}
// ---------- shots: [mood, camera from, look from, camera to, look to, mode, fov, traveler] ----------
// traveler: [x,y,z,heading,pace,dx,dz]; y null = on the ground. heading 0 faces +z (south), PI faces north, PI/2 faces east, -PI/2 faces west
const SP={
a1:['dawn',[338,4.6,61],[-270,8,40],[328,4.5,60.8],[-270,8,40],'full',58,[312,null,61.2,-Math.PI/2,.9,-.9,0]],
a2:['dawn',[420,70,330],[150,0,40],[370,140,300],[120,0,20],'full',55,[300,null,61,-Math.PI/2,.9,-.9,0]],
a3:['today',[300,30,-30],[230,0,-110],[282,26,-50],[230,0,-125],'ruin',55,[262,null,-80,Math.PI,.8,0,-.8]],
a4:['gold',[1000,330,640],[50,0,-20],[920,300,560],[30,0,-20],'full',50,[260.5,null,0,Math.PI,0]],
a5:['gold',[-170,46,60],[-270,14,-30],[-185,40,42],[-270,15,-30],'full',55,[-252,BF,-18,-Math.PI*.7,.8,-.6,-.4]],
a6:['day',[262.2,3.4,-14],[260,2.6,-200],[262.2,3.5,-50],[260,2.6,-240],'full',58,[260.4,null,-22,Math.PI,.9,0,-.95]],
b1:['haze',[260,46,360],[-270,10,-80],[220,40,320],[-270,10,-80],'buried',52,[150,null,230,Math.PI*1.2,.8,-.4,-.6]],
b2:['haze',[-110,7,70],[-270,14,-100],[-118,8,52],[-270,14,-110],'buried',55,[-132,null,48,-Math.PI*.7,.8,-.6,-.4]],
b3:['gold',[-218,24,-92],[-270,18,-140],[-224,22,-98],[-270,18,-140],'buried',55,[-240,CTY,-118,-Math.PI*.75,.6,-.3,-.3]],
b4:['day',[-196,34,-46],[-250,12,-100],[-202,31,-54],[-250,13,-100],'dig:-248:-96:10:28',55,[-232,CTY,-80,-Math.PI*.75,0]],
b5:['day',[-210,30,-40],[-260,13,-80],[-214,28,-46],[-262,13,-80],'dig:-250:-80:30:70',55,[-226,CTY,-66,-Math.PI*.75,0]],
b6:['day',[330,80,40],[200,0,-110],[312,72,20],[200,0,-110],'dig:200:-120:40:150',55,[250,null,-40,Math.PI,0]],
b7:['gold',[-720,420,720],[120,0,0],[-650,380,650],[120,0,0],'full',50,[0,null,0,0,0]],
b8:['gold',[82.2,4.5,30],[80,3,-140],[82.2,4.6,10],[80,3,-160],'full',58,[80.6,null,20,Math.PI,.9,0,-.95]],
c1:['day',[560,60,520],[120,0,0],[500,230,470],[100,0,0],'full',55,[0,null,0,0,0]],
c2:['day',[-80,15,130],[-240,8,10],[-92,19,108],[-240,9,0],'full',55,[-150,null,90,-Math.PI*.6,.8,-.6,-.3]],
c3:['day',[220,330,720],[220,0,30],[220,300,640],[220,0,10],'full',50,[0,null,0,0,0]],
c4:['day',[170,440,140],[170,0,-20],[150,450,110],[150,0,-30],'full',45,[0,null,0,0,0]],
c5:['day',[340,46,-270],[290,0,-200],[322,42,-250],[290,0,-190],'full',55,[0,null,0,0,0]],
c6:['day',[262.6,3,-96],[257,2,-104],[262.4,2.9,-99],[257,2,-105],'full',55,[262.5,null,-112,Math.PI,0]],
c7:['gold',[-420,320,-540],[160,0,20],[-380,300,-500],[160,0,20],'full',50,[0,null,0,0,0]],
c8:['gold',[-118,8,-205],[-200,9,-140],[-126,9,-196],[-200,9,-140],'full',55,[-150,null,-200,-Math.PI*.6,.8,-.5,.3]],
c9:['day',[104,3.2,59],[50,1.6,60],[98,3.3,59.5],[44,1.6,60],'full',58,[90,null,61.5,-Math.PI/2,.9,-.9,0]],
d1:['day',[200,26,96],[170,1,45],[186,9,72],[170,1,45],'full',55,[175,null,62,Math.PI,.9,0,-.9]],
d2:['day',[173.6,2.3,48.8],[170,.6,45],[173.8,2.2,48.3],[170,.6,45],'full',50,[167.6,null,46.8,Math.PI*.7,0]],
d4:['day',[W4[0]+3,26,W4[1]+6],[W4[0],0,W4[1]],[W4[0]+2,22,W4[1]+4.5],[W4[0],0,W4[1]],'full',50,[0,null,0,0,0]],
d5:['day',[360,300,260],[180,0,-20],[340,320,230],[170,0,-20],'full',50,[0,null,0,0,0]],
d6:['gold',[480,34,-320],[260,0,-150],[460,30,-300],[250,0,-150],'full',55,[0,null,0,0,0]],
d7:['day',[181,4.5,55],[170,1.5,45],[180,5,54],[170,2,45],'fill:0:1.6',55,[173.5,'fill',41,-Math.PI*.6,0]],
d8:['day',[180,6,54],[170,2.6,45],[180.5,7,55],[170,3.2,45],'fill:1.6:3.8',55,[173.5,'fill',41,-Math.PI*.6,0]],
d9:['today',[186,5.5,58],[170,3.5,45],[189,6.2,60],[168,3.5,44],'ruin',55,[176,null,50,-Math.PI*.7,0]],
e1:['day',[248,34,-120],[211,0,-166],[230,18,-142],[211,0,-166],'full',55,[211,null,-160,Math.PI*.3,0]],
e2:['day',[212.5,9.5,-158],[211,.5,-167],[212,8.2,-160],[211,.5,-167.5],'full',50,[209,null,-166,Math.PI*.4,.7,.5,0]],
e3:['day',[218.4,9.4,-153.2],[218.2,0,-159.4],[218.2,9,-153.6],[218.2,0,-159.4],'full',50,[215,null,-162,Math.PI*.1,0]],
e4:['day',[217.4,6.6,-162.4],[217.2,.4,-157.8],[217.3,6.3,-162],[217.2,.4,-157.8],'full',46,[215,null,-162,Math.PI*.1,0]],
e5:['day',[205,2.5,-148.5],[220,0,-154],[209,2.4,-148.5],[221,-.1,-154],'full',55,[214,null,-151,Math.PI/2,.7,.4,0]],
e6:['day',[290,28,-118],[220,0,-150],[280,24,-112],[215,0,-150],'full',55,[0,null,0,0,0]],
e7:['day',[245.5,3.4,-147],[251.5,0,-153],[246,3.3,-147.8],[251.5,-.1,-153],'full',52,[254.5,null,-149,Math.PI*1.2,0]],
e9:['gold',[520,90,-420],[220,0,-120],[500,84,-400],[210,0,-120],'full',55,[0,null,0,0,0]],
f1:['day',[-138,10,-8],[-200,13,-30],[-146,13.5,-18],[-210,14,-30],'full',55,[-162,null,-26,-Math.PI/2,.9,-.7,0]],
f2:['day',[-254,27,-12],[-270,13,-30],[-258,25,-16],[-270,13,-30],'full',55,[-258,BF,-16,-Math.PI*.75,.6,-.3,-.2]],
f3:['day',[-262,19.5,-16],[-270,13,-30],[-263,19,-18],[-270,13,-30],'full',55,[-264,BF,-22,-Math.PI*.6,0]],
f4:['day',[-270.5,18.6,-50],[-270,13,-36],[-269.5,18.4,-48],[-270,13,-36],'full',55,[-268,BF,-40,0,.5,0,.3]],
f5:['day',[-260,17,-26],[-266.5,13.5,-30],[-260.5,16.8,-28],[-266.5,13.5,-31],'full',55,[-262,BF,-20,Math.PI*1.2,0]],
f6:['day',[-267,19.5,-12],[-273.3,12.6,-24.5],[-267.5,19.2,-12.8],[-273.3,12.6,-24.5],'full',55,[-278,BF,-17,Math.PI*.6,0]],
f7:['gold',[-170,64,96],[-270,14,-30],[-180,58,84],[-270,14,-30],'full',55,[-250,BF,-6,-Math.PI*.7,0]],
f8:['gold',[-332,28,12],[-312,15,-30],[-338,26,4],[-312,15,-30],'full',55,[-300,CTY,-8,Math.PI*1.1,0]],
g1:['gold',[-560,170,340],[-40,0,0],[-520,150,300],[-40,0,0],'full',50,[0,null,0,0,0]],
g2:['day',[640,120,-320],[200,0,0],[600,110,-290],[200,0,0],'full',52,[0,null,0,0,0]],
g3:['dusk',[-60,100,-460],[120,0,0],[-40,90,-430],[120,0,0],'full',52,[0,null,0,0,0]],
g4:['gold',[-186,34,-36],[-232,32,-85],[-192,34,-42],[-232,32,-85],'full',55,[-205,CTY,-60,-Math.PI*.75,0]],
g5:['gold',[-206,42,-60],[-232,36,-85],[-209,41,-64],[-232,36,-85],'full',55,[-218,CTY,-72,-Math.PI*.75,0]],
g6:['gold',[-178,30,-24],[-212,27,-58],[-182,29,-28],[-212,27,-58],'full',55,[-196,CTY,-40,-Math.PI*.75,0]],
g7:['dusk',[82.4,3.4,-126],[80,2.5,-200],[82.4,3.5,-136],[80,2.5,-210],'full',58,[82,null,-140,Math.PI,.9,0,-.9]],
h1:['day',[208,8.5,-160],[207,.6,-167],[207.5,7.5,-161],[207,.6,-167],'full',50,[205.2,null,-166.4,Math.PI/2,0]],
h2:['day',[206.62,2.7,-164.4],[SEALS[1].position.x,.62,SEALS[1].position.z],[205.7,2.55,-164.75],[SEALS[1].position.x,.62,SEALS[1].position.z],'full',1.9,null],
h3:['day',[208.42,2.5,-165.4],[SEALS[1].position.x,.62,SEALS[1].position.z],[208.1,2.6,-164.6],[SEALS[1].position.x,.62,SEALS[1].position.z],'full',1.7,null],
h4:['day',[208.6,2.8,-164.5],[206.75,.62,-166.85],[207.6,2.9,-164.2],[206.65,.62,-166.85],'full',6,null],
h5:['day',[206.62,2.7,-164.4],[SEALS[1].position.x,.62,SEALS[1].position.z-.006],[207.45,2.62,-164.55],[SEALS[1].position.x,.62,SEALS[1].position.z-.006],'full',1.1,null],
h6:['gold',[-300,140,-420],[150,0,0],[-260,130,-390],[150,0,0],'full',52,[0,null,0,0,0]],
h7:['gold',[690,26,120],[960,0,-20],[705,24,80],[960,0,-40],'full',55,[700,null,90,Math.PI/2,0]],
h8:['dusk',[330,34,90],[220,0,10],[318,30,80],[215,0,10],'full',55,[0,null,0,0,0]],
h9:['dusk',[-250,40,24],[200,0,-60],[-246,38,20],[200,0,-70],'full',55,[-256,BF,-2,Math.PI/2,0]],
i1:['haze',[540,150,460],[100,0,0],[510,140,430],[100,0,0],'full',50,[0,null,0,0,0]],
i2:['haze',[120,7,420],[80,0,330],[116,7.5,408],[80,0,320],'half',55,[86,null,380,0,.9,0,.9]],
i3:['haze',[310,64,-40],[200,0,-130],[300,60,-50],[200,0,-130],'aband',55,[0,null,0,0,0]],
i4:['storm',[620,130,-320],[260,0,0],[600,120,-300],[260,0,0],'flood',52,[0,null,0,0,0]],
i5:['day',[170,40,-196],[100,0,-262],[164,36,-204],[100,0,-262],'dig:100:-262:50:60',55,[130,null,-232,-Math.PI*.75,0]],
i6:['day',[136,14,-226],[100,0,-258],[132,13,-230],[100,0,-260],'dig:100:-262:60:60',55,[118,null,-240,-Math.PI*.75,0]],
i7:['day',[-180,32,58],[-250,13,10],[-186,30,52],[-250,13,10],'dig:-250:0:70:90',55,[-210,CTY,30,-Math.PI*.7,0]],
i8:['haze',[256,30,-76],[200,0,-130],[250,28,-84],[200,0,-132],'aband',55,[0,null,0,0,0]],
i9:['gold',[420,80,320],[-100,0,-50],[400,76,300],[-100,0,-50],'buried',52,[0,null,0,0,0]],
j1:['today',[360,92,-360],[160,0,-100],[340,86,-340],[160,0,-100],'ruin',55,[0,null,0,0,0]],
j2:['today',[262.2,3.2,-56],[260,2,-200],[262.2,3.3,-86],[260,2,-230],'ruin',58,[260.4,null,-64,Math.PI,.9,0,-.9]],
j3:['today',[-214,30,-98],[-270,17,-140],[-220,28,-104],[-270,17,-140],'ruin',55,[-244,CTY,-114,-Math.PI*.75,.5,-.3,-.3]],
j4:['today',[-620,300,520],[-80,0,-20],[-580,280,490],[-80,0,-20],'ruin',50,[0,null,0,0,0]],
j5:['today',[262.4,2.1,-119],[255.6,.7,-124],[262.2,2,-121],[255.6,.7,-125],'ruin',55,[261,null,-128,-Math.PI/2,0]],
j6:['storm',[186,10,72],[170,0,45],[182,9,66],[170,0,45],'ruin',55,[176,null,54,-Math.PI*.75,0]],
j7:['today',[760,230,560],[120,0,0],[720,220,530],[120,0,0],'part:150:-60:210',50,[0,null,0,0,0]],
j8:['gold',[460,7,330],[300,3,200],[450,7.2,320],[290,3,190],'part:150:-60:210',55,[440,null,316,-Math.PI*.75,.6,-.4,-.4]],
j9:['gold',[186,5,58],[170,3.5,45],[184,5.4,56],[170,3.5,45],'ruin',55,[176,null,50,-Math.PI*.7,0]],
j10:['gold',[262.4,2.8,-108],[256,1.2,-140],[262.4,2.9,-120],[257,1.2,-160],'ruin',58,[261,null,-116,Math.PI,.8,0,-.8]],
j11:['dawn',[328,4.5,62.2],[-270,8,40],[352,22,70],[-270,8,40],'full',58,[312,null,61.2,-Math.PI/2,.9,-.9,0]]};
const Lid=Object.keys(L);
const SH=Lid.map(id=>{const s=SP[id];if(!s)throw new Error('no shot '+id);return[L[id].start-(id=='a1'?L[id].start:.35),s[1],s[2],s[3],s[4],s[0],id,s[5],s[6],s[7]]});
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};window.SHT=SH.map((s,i)=>[s[0],i+1<SH.length?SH[i+1][0]:DUR]);
const LA=new T.Vector3(),CP=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5;let k=(t-s[0])/(e-s[0]);k=k*.3+.7*ss(0,1,k);
 CP.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));C.position.copy(CP);
 {const g=terr(CP.x,CP.z)+1.4;if(C.position.y<g)C.position.y=g}C.position.y+=Math.sin(t*1.3)*(s[8]<8?.0004:.03);C.lookAt(LA);if(C.fov!=s[8]){C.fov=s[8];C.updateProjectionMatrix()}C.updateMatrixWorld();S.userData.sky.position.copy(C.position);return k}
// shadows must use the same cut as the walls
function cutDepth(){const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,WU);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;').replace('#include <project_vertex>','vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nwp=(modelMatrix*wq).xyz;\n#include <project_vertex>');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;'+U+NOISE).replace('void main() {','void main() {\n'+cutCode)};return m}
// ruins and digs: walls are lowered (or hidden) by changing their instance heights, which is much faster than cutting pixels
const CUT=[];{const cutMats=new Set([brickW,roofM2,doorM,woodM2]);S.traverse(o=>{if(!o.isMesh||!cutMats.has(o.material))return;if(o.isInstancedMesh){const n=o.count,a=new Float32Array(n*10);for(let i=0;i<n;i++){o.getMatrixAt(i,M4);M4.decompose(V,Q,SC);a.set([V.x,V.y,V.z,Q.x,Q.y,Q.z,Q.w,SC.x,SC.y,SC.z],i*10)}CUT.push([o,a])}else{o.updateMatrixWorld();const w=new T.Vector3();o.getWorldPosition(w);CUT.push([o,null,o.position.clone(),o.scale.clone(),w])}})}
let cutKey='';const PV=new T.Vector3(),PQ=new T.Quaternion(),PS=new T.Vector3();
function cutTop(x,z){const bse=x<-140?BF:0;if(WU.top.value>900&&WU.dig.value<=0)return 1e9;let tp=bse+WU.top.value+WU.rag.value*(1.6*n2(x*.07,z*.07)+.7*n2(x*.5,z*.5));
 if(WU.dig.value>0){const dd=Math.hypot(x-WU.dc.value.x,z-WU.dc.value.y)-WU.dig.value-8*n2(x*.04,z*.04);if(dd>0)return -1e9;if(WU.tout.value>0&&WU.top.value<900)tp=Math.min(tp,bse+WU.top.value*ss(0,-14,dd))}return tp}
function applyCut(){const key=[WU.top.value,WU.rag.value,WU.dig.value.toFixed(1),WU.dc.value.x,WU.dc.value.y,WU.tout.value].join();if(key==cutKey)return;cutKey=key;
 for(const[o,a,p0,s0,w0]of CUT){if(a){for(let i=0;i<o.count;i++){const j=i*10,x=a[j],y=a[j+1],z=a[j+2],sy=a[j+8];const tp=cutTop(x,z),b=y-sy/2;let h=Math.min(sy,tp-b);PQ.set(a[j+3],a[j+4],a[j+5],a[j+6]);
   if(h<.03)M4.compose(PV.set(x,-60,z),PQ,PS.set(0,0,0));else M4.compose(PV.set(x,b+h/2,z),PQ,PS.set(a[j+7],h,a[j+9]));o.setMatrixAt(i,M4)}o.instanceMatrix.needsUpdate=true}
  else{const tp=cutTop(w0.x,w0.z),dy=w0.y-p0.y,b=w0.y-s0.y/2;const h=Math.min(s0.y,tp-b);if(h<.03){o.visible=false}else{o.visible=true;o.position.set(p0.x,b+h/2-dy,p0.z);o.scale.set(s0.x,h,s0.z)}}}}
// ---------- per frame ----------
const off=m=>{m.visible=false};
function update(t,i){const s=SH[i],id=s[6],md0=s[7],mode=md0.split(':')[0];pU.tm.value=t;const k=cam(t,i);setEnv(s[5]);
 [TOWN,DIG,EX,TOUR,BATHERS].forEach(off);trav_.visible=false;const st=L[id].start,en=L[id].end;
 aimShadows(LA.x*.7+C.position.x*.3,LA.y*.6,LA.z*.7+C.position.z*.3,clamp(C.position.distanceTo(LA)*1.05,14,520));
 // the state of the city
 const full=mode=='full'||mode=='fill',ruin=mode=='ruin'||mode=='part',buried=mode=='buried';
 WU.top.value=999;WU.rag.value=0;WU.dig.value=0;WU.today.value=0;WU.tout.value=0;WLU.dig.value=0;
 if(ruin||mode=='aband'||mode=='half'){WU.top.value=mode=='half'?3.6:mode=='aband'?2.6:1.9;WU.rag.value=mode=='half'?1.4:1;WU.today.value=ruin?1:0}
 if(buried){WU.top.value=-50}
 if(mode=='dig'){const[,x,z,r0,r1]=md0.split(':').map(Number);WU.top.value=1.9;WU.rag.value=1;const r=mix(r0,r1,ss(st,en+.5,t));WU.dig.value=r;WU.dc.value.set(x,z);WLU.dig.value=r;WLU.dc.value.set(x,z);placeDig(x,z,r,0);WU.tout.value=1}
 if(mode=='part'){const[,x,z,r]=md0.split(':').map(Number);WU.dig.value=r;WU.dc.value.set(x,z);WLU.dig.value=r;WLU.dc.value.set(x,z);WU.tout.value=1}
 applyCut();
 SPOIL.visible=TENT.visible=mode=='dig';MOUND.visible=buried;STREETS.forEach(m=>m.visible=!buried);
 const lowWells=full||mode=='half';WELLS_LOW.visible=lowWells;WELLS_TALL.visible=!lowWells&&!buried;FR1.visible=FR2.visible=full;
 coverI.visible=dkI.visible=!buried;GLOW.visible=id=='e6';if(GLOW.visible)GLOW.material.opacity=.85*ss(st+.5,st+2,t)*(.7+.3*Math.sin(t*6));
 HG.visible=!buried&&mode!='dig'||(mode=='dig');HF.visible=full;BATH.visible=TOI.visible=toiH.visible=!buried;ROPE.visible=full;HW.visible=full;TBL.visible=full;
 SEAL.visible=full&&['h1','h2','h3','h4','h5'].includes(id);SEALS.forEach(k=>k.visible=SEAL.visible);
 STU.visible=!full;stupaU.top.value=ruin||buried||mode=='dig'||mode=='aband'?CTY+13.5:999;stupaU.rag.value=1;if(mode=='half'||mode=='aband')STU.visible=false;
 WATER.visible=full;VER0.forEach(v=>v.visible=false);DWATER.visible=full;chuteW.visible=full;
 BIT.material.opacity=id=='f5'?.85*ss(st+1.5,st+3,t):0;PL[1].material=id=='f5'?brickW:brickW;
 PK.visible=['g4','g5'].includes(id);PK.position.set(CL[0],CTY+14,CL[1]);PK.rotation.y=.6+t*.08;DG_.visible=id=='g6';DG_.position.set(-212,CTY+6,-58);DG_.rotation.y=.4+t*.1;
 FLOOD.visible=mode=='flood';if(FLOOD.visible){FLOOD.position.y=mix(.15,1.3,ss(st,en,t))}PUD.visible=id=='j6';
 // walls drawn even in flood mode as abandoned-ish
 if(mode=='flood'){WU.top.value=999}
 // rising ground at the public well
 FILL.visible=mode=='fill';RINGS.forEach(r=>r.visible=false);if(mode=='fill'){const[,a,b]=md0.split(':').map(Number);const h=mix(a,b,ss(st+.4,en,t));FILL.scale.y=Math.max(.01,h);FILL.position.y=h/2-.02;const n=Math.floor(clamp(h-.2,0,9)/.42+.3);for(let q=0;q<Math.min(n,RINGS.length);q++)RINGS[q].visible=true}
 // well markers (counting up to about 700)
 WMK.visible=id=='d5';if(WMK.visible){const f=ss(st+.5,at('d5','700')+.1,t);const n=Math.floor(f*wells.length);WMK.count=wells.length;wells.forEach(([x,z],j)=>{const on=WORD.indexOf(j)<n;put(WMK,j,x,on?15:-60,z,3,30,3)});WMK.instanceMatrix.needsUpdate=true}
 // brick ratio and citadel height bar
 BRICK.visible=id=='c6';if(BRICK.visible){lineM.opacity=ss(st+.3,st+1.5,t)}
 HBAR.visible=id=='c2';if(HBAR.visible){const h=12*ss(st+.8,st+5,t);HBAR.position.set(-158,h/2,96);HBAR.scale.set(3,Math.max(.01,h),1.2);lineM.opacity=.9}
 if(id=='d5')lineM.opacity=.8;
 // boats drifting
 BOATS.forEach((b,j)=>{b.position.z=-200+j*260+(j%2?1:-1)*t*1.4%400;b.position.y=-1.8+Math.sin(t*1.2+j)*.08});
 // the traveler
 const tv=s[9];if(tv&&(tv[0]||tv[2])){let[x,y,z,h,pace,dx=0,dz=0]=tv;const u=t-st;x+=dx*Math.max(0,u);z+=dz*Math.max(0,u);if(y===null)y=terr(x,z);else if(y=='fill')y=FILL.visible?FILL.scale.y:0;moveTraveler(t,x,y,z,h,pace)}
 // townspeople: along the main streets and lanes (busy city)
 if(full&&!['h2','h3','h5'].includes(id)){place(TOWN,420,q=>{const lane=q%2?1:-1,o=(t*1.1*(lane)+q*13.7)%700;const kind=q%4;
   if(kind<2){const x=MSX[q%3]+lane*(1.4+hash(q,2)*2.2);const z=((o%720)+720)%720-360;return[x,0,z,lane>0?0:Math.PI,1]}
   if(kind==2){const z=MSZ[q%3]+lane*(1.4+hash(q,2)*2.2);const x=TX[0]+((o%560)+560)%560;return[x,0,z,lane>0?Math.PI/2:-Math.PI/2,1]}
   const a=hash(q,3)*6.283,r=6+hash(q,4)*16;return[CX+(hash(q,6)-.5)*120,CTY,-30+(hash(q,7)-.5)*120+Math.sin(t*.2+q)*3,a,hash(q,8)>.5?1:.04]});swing(TOWN,1)}
 // bathers on the steps of the Great Bath
 if(['f2','f3','f4','f7'].includes(id)){place(BATHERS,8,q=>{const sd=q%2?1:-1,d=q>>1;return[BB[0]-1.6+d*1.1,BF-.3-d*.3,BB[1]+sd*(5.7-d*.27),sd>0?Math.PI:0,.04]});swing(BATHERS,.04)}
 // diggers
 if(mode=='dig'){const[,x,z]=md0.split(':').map(Number);const r=WU.dig.value;place(DIG,60,q=>{const a=hash(q,1)*6.283+t*.02*(q%2?1:-1),rr=r*(.3+.65*hash(q,2));const px=x+Math.cos(a)*rr,pz=z+Math.sin(a)*rr;return[px,terr(px,pz),pz,a+Math.PI/2,1]});swing(DIG,1)}
 // people leaving, slowly
 if(id=='i2'){place(EX,140,q=>{const lane=q%5,row=Math.floor(q/5);return[78+lane*1.2+hash(q,1),0,300+(t-st)*1.0+row*2.6,0,1]});swing(EX,1);place(OXC,0,()=>[0,0,0,0]);OXC.visible=true;put(OXC,0,80,0,330+(t-st)*1.0,1,1,1,0);put(OXC,1,82,0,350+(t-st)*1.0,1,1,1,0);OXC.instanceMatrix.needsUpdate=true}else OXC.visible=false;
 // visitors today
 if(ruin){place(TOUR,30,q=>{if(q<10){const x=262+(q%2?-1.8:1.8),z=-60-((t*.7+q*9)%120);return[x,0,z,Math.PI,1]}if(q<18){const a=q/8*6.283+t*.03;return[ST[0]+Math.cos(a)*20,CTY+5,ST[1]+Math.sin(a)*20,a+Math.PI/2,1]}const x=PW[0]-12+(q-18)*2.2,z=PW[1]+8+((t*.5+q)%5);return[x,0,z,q%2?Math.PI/2:-Math.PI/2,.04]});swing(TOUR,1)}
 updateBirds(t,C.position.x*.6+LA.x*.4,40,C.position.z*.6+LA.z*.4)}
// ---------- overlay ----------
const CH={b1:['PART 1','THE MOUND OF THE DEAD'],c1:['PART 2','A CITY ON A GRID'],d1:['PART 3','THE CITY OF WELLS'],e1:['PART 4','WHERE THE WATER WENT'],f1:['PART 5','THE GREAT BATH'],g1:['PART 6','NO PALACE, NO KING?'],h1:['PART 7','WORDS NO ONE CAN READ'],i1:['PART 8','THE SLOW END'],j1:['PART 9','TODAY']};
const yr=y=>y<0?(-y)+' BC':'AD '+y;
function hud(t){const s=id=>L[id].start-.3;
 if(t<s('a3'))return['MOHENJO-DARO','~2500 BC'];
 if(t<s('a4'))return['YEAR','TODAY'];
 if(t<s('b1'))return['MOHENJO-DARO','~2500 BC'];
 if(t<s('c1')){return['YEAR',t<at('b3','second')?'~1700 BC →':t<at('b4','1922')?'AD ~150':'AD 1922']}
 if(t<s('c2'))return['YEAR','~2500 BC'];
 if(t<s('c3'))return['CITADEL',Math.round(12*ss(L.c2.start+.5,L.c2.start+5,t))+' M',t>L.c2.start+5?'HIGH':null,''];
 if(t<s('c9'))return['AREA','200+ HA'];
 if(t<s('d1'))return['PEOPLE','~40,000?'];
 if(t<s('d5'))return['WELLS','1'];
 if(t<s('e1')){const v=Math.round(700*ss(L.d5.start+.5,at('d5','700')+.1,t));return['WELLS',(t>=at('d5','700')?'~':'')+v]}
 if(t<s('f1'))return['YEAR','~2500 BC'];
 if(t<s('g1')){if(t>=L.f3.start&&t<s('f5')){const d=kf([[L.f3.start+.5,0],[at('f3','twelve'),0],[at('f3','twelve')+.1,12]],t),w=t>=at('f3','seven')?7:null,dp=t>=at('f3','two')?2.4:null;return['GREAT BATH',`${d||12} × ${w||'?'} M`,'DEPTH',dp?'2.4 M':'…']}return['GREAT BATH','12 × 7 M','DEPTH','2.4 M']}
 if(t<s('h1'))return['KINGS NAMED','0'];
 if(t<s('i1')){if(t>=L.h4.start&&t<s('h6'))return['SIGNS',t<L.h5.start?'~400':'~5',t<L.h5.start?null:'AVERAGE PER TEXT','']; return['DECIPHERED','NOT YET']}
 if(t<s('j1')){const v=kf([[L.i1.start,-1900],[at('i1','1900'),-1900],[L.i3.start,-1900],[at('i3','1700'),-1700],[L.i5.start,-1700],[at('i5','1940s'),1944],[L.i7.start,1944],[at('i7','1960s'),1964]],t);return['YEAR',t<L.i5.start?'~'+yr(Math.round(v/10)*10):t<L.i7.start?'1940s':'1960s']}
 if(t>=at('j4','1980')-.2&&t<s('j5'))return['YEAR','1980'];if(t>=at('j6','2022')-.2&&t<s('j7'))return['YEAR','2022'];return['YEAR','TODAY']}
const TAGS={a3:['WELLS LEFT STANDING',()=>[230,4,-110]],a5:['GREAT BATH',()=>[BB[0],BF,BB[1]]],b3:['BUDDHIST STUPA',()=>[ST[0],CTY+16,ST[1]]],b4:['THE DIG, 1922',()=>[-248,13,-96]],b7:['INDUS RIVER',()=>[1000,0,-200]],
 c2:['CITADEL',()=>[-210,13,0]],c4:['MAIN STREET',()=>[MSX[1],0,-60]],c6:['4 : 2 : 1',()=>[259.2,2.8,-104]],c8:['BRICK PLATFORM',()=>[-160,7,-160]],d2:['WEDGE-SHAPED BRICKS',()=>[170,.8,45.6]],d4:['WELL IN A COURTYARD',()=>[W4[0],1,W4[1]]],
 d8:['NEW RINGS',()=>[PW[0],3.4,PW[1]]],d9:['STREET LEVEL THEN',()=>[PW[0],5.8,PW[1]]],e3:['BATHING FLOOR',()=>[HH[0]+7.4,.3,HH[1]+7.3]],e4:['TOILET',()=>[HH[0]+6.2,.8,HH[1]+8.4]],e5:['COVERED DRAIN',()=>[226,.15,-153.9]],
 e6:['MAIN DRAINS',()=>[230,0,-153.9]],e7:['SOAK PIT',()=>[SPT[0],0,SPT[1]]],f2:['GREAT BATH',()=>[BB[0],BF-1,BB[1]]],f4:['STAIRS',()=>[BB[0],BF-1,BB[1]-5]],f5:['BITUMEN',()=>[BB[0]+3.9,BF-.8,BB[1]]],
 f6:['DRAIN',()=>[BB[0]-3.3,BF-2,BB[1]+5.5]],f8:['"GRANARY"?',()=>[GR[0],CTY+7,GR[1]]],g4:['"PRIEST-KING"',()=>[CL[0],CTY+24,CL[1]]],g6:['"DANCING GIRL"',()=>[-212,CTY+15,-58]],
 h2:['UNICORN',()=>[SEALS[1].position.x,.625,SEALS[1].position.z]],h7:['RIVER BOATS',()=>[BOATS[0].position.x,4,BOATS[0].position.z]],i5:['UPPER LEVELS',()=>[100,1,-262]],
 j3:['STUPA, 2ND CENTURY AD',()=>[ST[0],CTY+15,ST[1]]],j5:['SALT',()=>[255.8,.5,-124]],j7:['NOT YET EXCAVATED',()=>[430,0,260]]};
function graphics(t){const i=shotAt(t),id=SH[i][6];const h=hud(t);counter(h[0],h[1],h[2],h[3]);
 for(const k in CH){const a=L[k].start;chapter(CH[k][0],CH[k][1],fade(t,a,a+3.4,.35,.35))}
 if(t<L.b1.start)chapter('','THE CITY OF WELLS',fade(t,L.a6.start+.2,L.a6.end+.4,.4,.4));
 callouts([[L.a1.start,L.a1.end,'4,500',' YEARS AGO'],[L.a3.start,L.a3.end,'SCRIPT',' STILL UNREAD'],[L.a5.start,L.a5.end,'NO PALACE',' FOUND'],
  [L.b2.start,L.b2.end,'"MOUND',' OF THE DEAD"'],[L.b4.start,L.b4.end,'1922',' R. D. BANERJI'],[L.b7.start,L.b7.end,'INDUS',' CIVILIZATION'],
  [L.c4.start,L.c4.end,'RIGHT',' ANGLES'],[L.c6.start,L.c6.end,'4 : 2 : 1',' BRICKS'],[L.c9.start,L.c9.end,'ESTIMATE',' STILL DEBATED'],
  [L.d6.start,L.d6.end,'CITY',' OF WELLS'],[L.d7.start,L.d7.end,'GROUND',' RISES'],[L.e4.start,L.e4.end,'TOILETS',' 4,500 YEARS AGO'],[L.e7.start,L.e7.end,'SOAK',' PITS'],
  [L.f5.start,L.f5.end,'BITUMEN',' = NATURAL TAR'],[L.f7.start,L.f7.end,'PURPOSE',' STILL DEBATED'],[L.f8.start,L.f8.end,'GRANARY?',' STILL DEBATED'],
  [L.g5.start,L.g5.end,'PRIEST? KING?',' NO EVIDENCE'],[L.g6.start,L.g6.end,'1926',' BRONZE'],[L.g7.start,L.g7.end,'WHO RULED?',' STILL DEBATED'],
  [L.h5.start,L.h5.end,'LONGEST',' UNDER 30 SIGNS'],[L.h6.start,L.h6.end,'NO',' BILINGUAL TEXT'],[L.h7.start,L.h7.end,'FOUND IN',' MESOPOTAMIA'],[L.h8.start,L.h8.end,'STILL',' UNDECIPHERED'],
  [L.i4.start,L.i4.end,'CAUSE',' STILL DEBATED'],[L.i8.start,L.i8.end,'MASSACRE?',' A MYTH'],[L.j4.start,L.j4.end,'1980',' UNESCO'],[L.j6.start,L.j6.end,'2022',' RECORD RAINS']],t);
 const tg=TAGS[id];if(tg)tag(tg[0],tg[1](),fade(t,L[id].start+.5,L[id].end+.2),140)}
window.thumb=()=>{const t=L.a1.start+2;update(t,0);C.fov=56;C.updateProjectionMatrix();C.position.set(338,4.2,61);C.lookAt(-270,10,40);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);moveTraveler(t,326,0,60.4,-Math.PI/2,0);R.render(S,C);X.drawImage(R.domElement,0,0);
 const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(0,'rgba(4,8,20,.75)');g.addColorStop(.4,'rgba(4,8,20,0)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('4,500 YEARS AGO,',960,150,'800 110px BC',WH,'center',22);tx('IT HAD TOILETS',960,280,'800 130px BC',YE,'center',24);return cv.toDataURL('image/jpeg',.94)};
