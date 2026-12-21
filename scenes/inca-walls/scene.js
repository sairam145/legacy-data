// ---------- layout: three zigzag terrace walls facing +z around x 0 · esplanade in front · work site at x 34 z 26 · drag ramp at x -34 z 30 · mountains beyond ----------
const hemi=new T.HemisphereLight('#cfe0ff','#7a6a48',.85);S.add(hemi);
const A=3.2,P=10,NS=10,X0=-50;
const zz=x=>{const u=(x-X0)/P,f=u-Math.floor(u),s=Math.floor(u)%2==0?1:-1;return s*A*(1-2*f)};
const TIER=[[0,0,5.2,2.3],[1,-11,4.4,1.6],[2,-21,3.6,1.2]]; // index, front z, height, stone size
const tierBase=k=>k*4.6;
function terr(x,z){const q=z-zz(x);let y=q>-3.2?0:q>-14.2?4.6:q>-24.2?9.2:13.4;y+=q>0?-.12*ss(60,420,z)*Math.min(z,420)*.8-ss(60,420,z)*30:0;if(q<-30)y+=ss(-30,-200,q)*20;const far=Math.hypot(x,z);return y+ss(260,1400,far)*(n2(x*.004,z*.004)*420+n2(x*.016,z*.016)*80-40)+.25*n2(x*.08,z*.08)}
const GR=ground('grass',0,0,3000,460);
// ---------- polygon stones: Voronoi cells of a wall face, pillow-shaped ----------
function clipPoly(poly,px,py,nx,ny,d){const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];const da=(a[0]-px)*nx+(a[1]-py)*ny-d,db=(b[0]-px)*nx+(b[1]-py)*ny-d;if(da<=0)out.push(a);if(da*db<0){const t=da/(da-db);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
function cells(len,h,size,seed,top=0){const pts=[];const nx=Math.max(1,Math.round(len/size)),ny=Math.max(1,Math.round(h/(size*.8)));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const sx=len/nx,sy=h/ny;pts.push([(i+.5+(hash(i+seed,j)-.5)*.75)*sx,(j+.5+(hash(j+seed*3,i+7)-.5)*.7)*sy])}
 return pts.map((p,i)=>{let poly=[[0,0],[len,0],[len,h+top],[0,h+top]];pts.forEach((q,j)=>{if(i==j)return;const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);poly=clipPoly(poly,mx,my,dx/l,dy/l,0)});return{poly,c:p}})}
function stoneGeo(poly,gap,dep,col){const cx=poly.reduce((s,p)=>s+p[0],0)/poly.length,cy=poly.reduce((s,p)=>s+p[1],0)/poly.length;const sh=new T.Shape();poly.forEach((p,i)=>{const dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy),k=Math.max(0,l-gap)/l;const x=cx+dx*k,y=cy+dy*k;i?sh.lineTo(x,y):sh.moveTo(x,y)});
 const g=new T.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:true,bevelThickness:.25,bevelSize:.13,bevelSegments:3,curveSegments:1});g.translate(0,0,-dep);const n=g.attributes.position.count,c=new Float32Array(n*3),C0=new T.Color(col);for(let i=0;i<n;i++){c[i*3]=C0.r;c[i*3+1]=C0.g;c[i*3+2]=C0.b}g.setAttribute('color',new T.BufferAttribute(c,3));return g}
const STC=['#a19b8d','#8f8a7e','#b0a998','#979a8f','#a39684','#8b8576','#9a9384'];
const stones=[];let KN=null;
TIER.forEach(([k,fz,h,size])=>{const merged=[];for(let i=0;i<NS;i++){const x0=X0+i*P,x1=x0+P,z0=fz+zz(x0),z1=fz+zz(x1+(i==NS-1?-1e-3:0)),len=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(z1-z0,x1-x0);const cl=cells(len,h,size,i*13+k*101,0);
  {const f=new T.BoxGeometry(len,4.6,3.2).translate(len/2,tierBase(k)+2.3-.15,-2.6);const o=new T.Object3D();o.position.set(x0,0,z0);o.rotation.y=-ang;o.updateMatrixWorld();const n=f.attributes.position.count,cc=new Float32Array(n*3),C0=new T.Color('#6f7f3e');for(let q=0;q<n;q++){cc[q*3]=C0.r;cc[q*3+1]=C0.g;cc[q*3+2]=C0.b}f.setAttribute('color',new T.BufferAttribute(cc,3));merged.push(f.applyMatrix4(o.matrixWorld))}
  cl.forEach((c,j)=>{const g=stoneGeo(c.poly,k==0?.03:.045,1.0,STC[(i*7+j*3+k)%STC.length]);const o=new T.Group();o.position.set(x0,tierBase(k)-.15,z0);o.rotation.y=-ang;
   if(k==0){const m=new T.Mesh(g,vcM);m.castShadow=m.receiveShadow=true;o.add(m);S.add(o);o.userData={base:o.position.clone(),ph:hash(i,j)*6};stones.push(o);
    if(i==5&&!KN&&Math.abs(c.c[1]-1.6)<1&&Math.abs(c.c[0]-len/2)<2){let best=0,bi=0;c.poly.forEach((p,q)=>{const r=c.poly[(q+1)%c.poly.length],l=Math.hypot(r[0]-p[0],r[1]-p[1]);const vert=Math.abs(r[1]-p[1])/l;if(l*vert>best&&Math.max(p[1],r[1])<2.6){best=l*vert;bi=q}});const p=c.poly[bi],r=c.poly[(bi+1)%c.poly.length];const mid=new T.Vector3((p[0]+r[0])/2,(p[1]+r[1])/2,.22);o.updateMatrixWorld();KN={p:mid.applyMatrix4(o.matrixWorld),n:new T.Vector3(0,0,1).applyAxisAngle(new T.Vector3(0,1,0),-ang),dir:new T.Vector3(r[0]-p[0],r[1]-p[1],0).normalize().applyAxisAngle(new T.Vector3(0,1,0),-ang),ang}}}
   else{o.updateMatrixWorld();merged.push(g.applyMatrix4(o.matrixWorld))}})}
 if(merged.length){const m=new T.Mesh(mergeG(merged),vcM);m.castShadow=m.receiveShadow=true;S.add(m)}});
function mergeG(list){let n=0,ix=0;list.forEach(g=>{const gi=g.index?g.toNonIndexed():g;g.userData.ni=gi;n+=gi.attributes.position.count});const pos=new Float32Array(n*3),col=new Float32Array(n*3),nor=new Float32Array(n*3);list.forEach(g=>{const gi=g.userData.ni;gi.computeVertexNormals();pos.set(gi.attributes.position.array,ix*3);col.set(gi.attributes.color.array,ix*3);nor.set(gi.attributes.normal.array,ix*3);ix+=gi.attributes.position.count});const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(pos,3));G.setAttribute('color',new T.BufferAttribute(col,3));G.setAttribute('normal',new T.BufferAttribute(nor,3));return G}
// ---------- the knife ----------
const KF=new T.Group();S.add(KF);mesh(new T.BoxGeometry(.006,.05,.42).translate(0,0,-.21),new T.MeshPhongMaterial({color:'#d8dde2',specular:'#ffffff',shininess:120}),0,0,0,KF);mesh(new T.BoxGeometry(.03,.06,.22).translate(0,0,.11),LM('#3a2414'),0,0,0,KF);
// ---------- work site: a short wall with one gap, the block that must fit it ----------
const WK=new T.Group();WK.position.set(34,0,22);WK.rotation.y=-.35;S.add(WK);
const wcl=cells(8,3.2,1.25,77,0);let gi=0,gy=-1;wcl.forEach((c,j)=>{if(Math.abs(c.c[0]-4)<1.6&&c.c[1]>gy){gy=c.c[1];gi=j}});
wcl.forEach((c,j)=>{if(j==gi)return;mesh(stoneGeo(c.poly,.006,.9,STC[j%STC.length]),vcM,0,0,0,WK).castShadow=true});
const BLK=new T.Group();WK.add(BLK);const blk=mesh(stoneGeo(wcl[gi].poly,.006,.9,'#a8a090'),vcM,0,0,0,BLK);blk.castShadow=true;const gc=wcl[gi].c;blk.position.set(-gc[0],-gc[1],0);BLK.position.set(gc[0],gc[1],0);
// A-frame and rope over the gap
mesh(merge([[cyl(.09,.09,6.4,-1.2,3.1,-1.8,6).rotateZ(.18).translate(4.6,0,0),'#6a4a2a'],[cyl(.09,.09,6.4,1.2,3.1,-1.8,6).rotateZ(-.18).translate(3.4,0,0),'#6a4a2a'],[cyl(.07,.07,1.2,0,0,0,6).rotateX(Math.PI/2).translate(4,6.1,-1.2),'#6a4a2a']]),vcM,0,0,0,WK);
const ropeK=mesh(new T.CylinderGeometry(.025,.025,1,5),LM('#c8a46a'),0,0,0,WK),ropeP=mesh(new T.CylinderGeometry(.025,.025,1,5),LM('#c8a46a'),0,0,0,WK);
function rodTo(o,a,b){const d=b.clone().sub(a);o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,d.length(),1);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
const inca=c=>person(c,false);const CL=['#b03a2e','#d9a441','#3a6a8a','#6b4a2a','#e0d6c0','#8a2a3a'];
const pullers=[0,1,2].map(i=>{const o=mesh(inca(CL[i]),vcM,7.4+i*.8,0,1.6+i*.25,WK);o.rotation.y=-Math.PI/2;return o});
// pounding team around a second rough block
const RB=mesh(new T.DodecahedronGeometry(1.1,0),LM('#5a554c'),-2.6,.75,3.2,WK);RB.scale.set(1.3,.7,1);RB.castShadow=true;
const pounders=[[-4,3.2,Math.PI/2],[-1.2,3.4,-Math.PI/2],[-2.6,4.8,Math.PI],[-2.6,1.6,0]].map(([x,z,r],i)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;WK.add(g);mesh(inca(CL[(i+2)%6]),vcM,0,0,0,g);const h=mesh(new T.SphereGeometry(.16,10,8),LM('#5a5a58'),0,1.4,.45,g);g.userData.h=h;return g});
const dust=[];for(let i=0;i<50;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,color:'#d8cbb0'}));s.visible=false;S.add(s);dust.push(s)}
// drag team: a huge block pulled up a dirt ramp, no wheels
const DR=new T.Group();DR.position.set(-36,0,30);DR.rotation.y=.5;S.add(DR);mesh(new T.BoxGeometry(5,.3,22),LM('#8a6a48'),0,.0,0,DR).receiveShadow=true;
const BIG=mesh(new T.DodecahedronGeometry(1.6,0),LM('#555046'),0,1.3,4,DR);BIG.scale.set(1.5,.9,1.3);BIG.castShadow=true;
const dragM=[];for(let r=0;r<2;r++)for(let i=0;i<7;i++){const o=mesh(inca(CL[(i+r)%6]),vcM,(r?1:-1)*.9,0,-1-i*1.1,DR);o.rotation.y=Math.PI;dragM.push(o)}
const dropes=[-1,1].map(s=>mesh(new T.CylinderGeometry(.03,.03,1,5),LM('#c8a46a'),0,0,0,DR));
// llamas
function llama(c){const P=[[new T.SphereGeometry(1,12,10).scale(.32,.32,.6).translate(0,1.05,0),c],[cyl(.11,.13,.75,0,1.55,.42,8).rotateX(-.15),c],[new T.SphereGeometry(1,10,8).scale(.11,.12,.2).translate(0,1.95,.58),c],[new T.ConeGeometry(.04,.14,5).translate(-.06,2.1,.5),c],[new T.ConeGeometry(.04,.14,5).translate(.06,2.1,.5),c]];for(const[x,z]of[[-.15,.4],[.15,.4],[-.15,-.4],[.15,-.4]])P.push([cyl(.05,.045,.8,x,.4,z,6),c]);return merge(P)}
const LL=[['#f2ead8',8,12,.4],['#6b4a2a',10,13.4,-.6],['#e0d0b0',6.4,14.6,2.2]].map(([c,x,z,r])=>{const o=mesh(llama(c),vcM,x,terr(x,z),z);o.rotation.y=r;o.castShadow=true;return o});
// a few people on the esplanade for scale

// ---------- timing ----------
const KP=KN.p,KNn=KN.n,KD=KN.dir;const side=new T.Vector3().crossVectors(KNn,new T.Vector3(0,1,0)).normalize();
const vadd=(a,...l)=>{const v=a.clone();for(let i=0;i<l.length;i+=2)v.addScaledVector(l[i],l[i+1]);return v.toArray()};
const UP=new T.Vector3(0,1,0);
const wkP=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(WK.matrixWorld).toArray();WK.updateMatrixWorld();
const gapW=wkP(gc[0],gc[1],0);
const SH=[[0,vadd(KP,KNn,3.2,side,1.6,UP,.9),KP.toArray(),vadd(KP,KNn,1.15,side,.4,UP,.2),KP.toArray()],[at('hook','and')-.1,vadd(KP,KNn,.5,side,4,UP,.6),vadd(KP,side,-4,UP,.3),vadd(KP,KNn,.45,side,2.6,UP,.4),vadd(KP,side,-5,UP,.3)],
 [L.where.start,[26,24,70],[0,6,-6],[18,18,52],[0,6,-6]],[at('where','built')-.1,[-26,6,22],[0,6,-10],[-18,4.6,16],[4,6,-10]],
 [L.size.start,vadd(KP,KNn,6.2,side,-2.4,UP,.2),vadd(KP,UP,1.2),vadd(KP,KNn,5.2,side,-1.6,UP,.1),vadd(KP,UP,1.2)],[at('size','the',1)-.1,[-28,5,48],[-36,1,30],[-31,3.8,42],[-36,1.2,30]],
 [L.how.start,wkP(-2.6,2.2,9),wkP(-2.6,.8,3.2),wkP(-1.6,1.8,7.6),wkP(-2.6,.8,3.2)],[at('how','tried')-.1,wkP(gc[0]+1.4,gc[1]+1.6,5.8),wkP(gc[0],gc[1]+.5,0),wkP(gc[0]+.8,gc[1]+1.2,5),wkP(gc[0],gc[1]+.4,0)],[at('how','until')-.1,wkP(gc[0]+1.3,gc[1]+.7,3.4),wkP(gc[0],gc[1],0),wkP(gc[0]+.9,gc[1]+.5,2.7),wkP(gc[0],gc[1],0)],
 [L.quake.start,vadd(KP,KNn,13,side,5,UP,2.4),vadd(KP,UP,2,side,-1),vadd(KP,KNn,10,side,3,UP,1.8),vadd(KP,UP,2,side,-1)],[at('quake','these')-.1,[-58,10,26],[10,7,-10],[-50,12,30],[14,7,-10]],[L.end.start,[14,8,30],[2,7,-6],[34,22,74],[0,8,-8]]];
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};
const LA=new T.Vector3();const qk=t=>ss(at('quake','earthquake')-.1,at('quake','hits')+.1,t)*(1-ss(at('quake','settle'),at('quake','place'),t));
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));C.position.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));const q=qk(t)*.12;C.position.x+=q*Math.sin(t*41);C.position.y+=q*Math.sin(t*37+1);C.lookAt(LA)}
function update(t,i){cam(t,i);pU.tm.value=t;
 // knife slides in, stops at the joint, wobbles
 const kin=ss(.3,1.6,t);KF.visible=i<=1;const base=KP.clone().addScaledVector(KNn,.42+.9*(1-kin)-.42*kin*0-.42*kin);KF.position.copy(base);KF.lookAt(KP.clone().addScaledVector(KNn,-1));KF.rotateZ(Math.atan2(KD.y,Math.hypot(KD.x,KD.z))+Math.PI/2);if(t>1.6&&t<2.8)KF.position.addScaledVector(KNn,.004*Math.sin(t*40));
 // earthquake: every stone of the front wall shakes, then sits back
 const q=qk(t);stones.forEach(o=>{const u=o.userData;o.position.set(u.base.x+q*.05*Math.sin(t*33+u.ph),u.base.y+q*.035*Math.abs(Math.sin(t*29+u.ph*2)),u.base.z+q*.04*Math.sin(t*27+u.ph*3))});
 // the block: lowered (too rough), lifted, trimmed, lowered again: fits
 const t1=at('how','tried'),t2=at('how','lifted'),t3=at('how','trimmed'),t4=at('how','tried',1),t5=at('how','until');
 let lift=2.2;if(t>t1-.4)lift=mix(2.2,.35,ss(t1-.4,t2-.1,t));if(t>t2-.1)lift=mix(.35,1.4,ss(t2-.1,t3-.2,t));if(t>t4-.2)lift=mix(1.4,0,ss(t4-.2,t5+.3,t));const rough=1-ss(t3,t4-.3,t);
 BLK.position.set(gc[0],gc[1]+lift,0);blk.scale.setScalar(1+.07*rough);blk.position.set(-gc[0]*(1+.07*rough),-gc[1]*(1+.07*rough),0);
 rodTo(ropeK,new T.Vector3(gc[0],gc[1]+lift+1.1,.3),new T.Vector3(4,6.1,-1.2));rodTo(ropeP,new T.Vector3(4,6.1,-1.2),new T.Vector3(7.2,1.2,1.6));
 pullers.forEach((o,j)=>o.position.x=7.4+j*.8+.15*Math.sin(t*2+j));
 pounders.forEach((g,j)=>{g.userData.h.position.y=1.15+.35*Math.abs(Math.sin(t*5.5+j*1.3))});
 // drag: the block creeps up the ramp
 const dz=mix(4,6,ss(L.size.start,L.how.start,t));BIG.position.z=dz;dragM.forEach((o,j)=>{o.position.z=dz-5-(j%7)*1.1+.0;o.position.x=(j<7?-1:1)*1.1;o.rotation.x=-.25});[-1,1].forEach((s,j)=>rodTo(dropes[j],new T.Vector3(s*.8,1.1,dz-1.4),new T.Vector3(s*1.1,1.1,dz-12.8)));
 // dust: pounding, trimming, landing, quake
 let n=0;dust.forEach(s=>s.visible=false);const puff=(p,v,sz)=>{if(n>=dust.length||v<0||v>1)return;const s=dust[n++];s.visible=true;s.position.copy(p);s.position.y+=v*.8;s.scale.setScalar(sz*(.5+v));s.material.opacity=.55*(1-v)};
 if(i==6)pounders.forEach((g,j)=>{const v=((t*5.5/Math.PI+j*.41)%1);puff(new T.Vector3(...wkP(g.position.x*.6-1.04,1.0,g.position.z*.6+1.28)),v,.9)});
 if(t>t3-.1&&t<t4)for(let k=0;k<6;k++)puff(new T.Vector3(...wkP(gc[0]+(k-2.5)*.35,gc[1]+lift-.2,.4)),((t-t3)*1.6+k*.17)%1,.8);
 if(q>.05)for(let k=0;k<16;k++)puff(KP.clone().addScaledVector(side,(k-8)*1.2).addScaledVector(UP,-1.4+hash(k)*.5).addScaledVector(KNn,.6),(t*.9+hash(k,2))%1,2.4*q);
 updateCrowds&&updateCrowds(t,200);updateBirds(t,0,40,0);
 trav_.visible=false;if(i==2||i==3||i==10)moveTraveler(t,-3,0,7,-2.8,0);else if(i==4)moveTraveler(t,...vadd(KP,KNn,1.3,side,-.6).map((v,j)=>j==1?0:v),KN.ang+Math.PI*0+3.3,0);else if(i==11)moveTraveler(t,4,0,9,-2.6,0);
 aimShadows(C.position.x*.5,4,C.position.z*.5,C.position.y>15?90:40)}
function graphics(t){const i=shotAt(t);counter('ALTITUDE','3,700 M');
 callouts([[.15,at('hook','and')-.2,'NO',' CEMENT'],[at('where','sacsayhuaman')-.1,at('where','built')-.2,'CUSCO,',' PERU'],[at('where','1400s')-.1,L.where.end+.2,'1400S',''],[at('size','hundred')-.2,at('size','the',1)-.2,'100+',' TONS'],[at('size','iron')-.1,L.size.end+.3,'NO IRON,',' NO WHEELS'],[at('how','tried')-.1,at('how','until')-.2,'TRY, TRIM,',' REPEAT'],[at('quake','survived')-.2,L.quake.end+.2,'500+',' YEARS']],t);
 tag('SACSAYHUAMAN',[0,14,-8],fade(t,at('where','sacsayhuaman')-.1,at('where','built')-.2),230,560);tag('HAMMERSTONES',wkP(-2.6,2.2,3.2),fade(t,at('how','hammerstones')-.4,at('how','tried')-.2),230,560);tag('NO GAP',KP.toArray(),fade(t,at('hook','you'),at('hook','and')-.2),150,560)}
window.thumb=null;
