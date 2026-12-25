// ---------- layout: a mountain ledge path winds along +x, climbing to a pass at x=150, then down toward the plains of Italy (x>500, y=-120).
// the mountain rises on the -z side of the path, the drop is on the +z side (camera side). path height hy(x), centre line hz(x), half width 2.6 m
const hy=x=>x<150?.16*(x+250):x<300?64-.22*(x-150):Math.max(-120,31-.35*(x-300));
const hz=x=>14*Math.sin(x*.018)+6*Math.sin(x*.047+1),hzd=x=>14*.018*Math.cos(x*.018)+6*.047*Math.cos(x*.047+1);
const HW=2.6,rn=(x,z)=>1-Math.abs(2*n2(x,z)-1),peaks=(x,z)=>.55*rn(x*.006,z*.006)**2+.3*rn(x*.014+5,z*.014+2)**2+.15*n2(x*.05,z*.05);
function terr(x,z){const b=hy(x),d=z-hz(x);if(Math.abs(d)<=HW)return b;let h;
 if(d<0){const e=-d-HW;h=b+e*.62+(10*n2(x*.05,z*.05)-5)*ss(0,12,e)+520*peaks(x,z)*ss(70,420,e)}
 else{const e=d-HW;h=b-.6*ss(0,1.2,e)-72*ss(0,42,e)+8*n2(x*.06,z*.06)*ss(4,30,e)+ss(110,260,e)*(e-110)*.85+420*peaks(x+900,z)*ss(130,420,e)}
 const w=ss(340,760,x);if(w>0){const pl=-120+6*n2(x*.01,z*.01)+420*peaks(x,z)*ss(240,600,Math.abs(d));h=mix(h,Math.min(h,pl),w)}return Math.max(h,-128)}
const PP=(x,dy=0,dd=0)=>[x,hy(x)+dy,hz(x)+dd];
S.fog.color.set('#cdd8e6');S.fog.density=.00038;R.toneMappingExposure=.9;sun.intensity=3.1;sun.color.set('#fff3e2');S.children.filter(o=>o.isHemisphereLight).forEach(o=>{o.color.set('#bcd2f2');o.groundColor.set('#8e98aa');o.intensity=1.0});
// ---------- snowy terrain: a fine grid that follows the path, and a coarse one for the far mountains ----------
const snowM=mat({color:'#fff'},`vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));float up=abs(nn.y);float g1=fb(wp.xz*.05),g2=fb(wp.xz*.7+wp.y*.1);
 vec3 sn=vec3(.88,.92,.98)*(.86+.12*g1+.07*g2);vec3 rk=vec3(.36,.34,.33)*(.65+.6*fb(vec2(wp.x+wp.z,wp.y)*.15));vec3 c=mix(rk,sn,smoothstep(.5,.78,up+.28*(g1-.5)));
 float gr=smoothstep(-55.,-95.,wp.y);vec3 gs=mix(vec3(.24,.37,.14),vec3(.42,.47,.22),g1)*(.8+.3*g2);c=mix(c,mix(rk,gs,smoothstep(.6,.85,up)),gr);
 float pd=abs(wp.z-(14.*sin(wp.x*.018)+6.*sin(wp.x*.047+1.)));float onp=(1.-smoothstep(2.35,2.75,pd))*(1.-smoothstep(700.,760.,wp.x));
 vec3 tr=mix(vec3(.50,.46,.42),vec3(.80,.81,.84),smoothstep(.35,.7,fb(wp.xz*vec2(1.6,3.))));c=mix(c,tr,onp*.85);diffuseColor.rgb=c;`);
{const D=[];for(let d=-220;d<-40;d+=5)D.push(d);for(let d=-40;d<-6;d+=1.5)D.push(d);for(let d=-6;d<6.01;d+=.4)D.push(+d.toFixed(2));D.push(-2.6,-2.7,2.6,2.7);for(let d=7.5;d<40;d+=1.5)D.push(d);for(let d=40;d<=230;d+=5)D.push(d);D.sort((a,b)=>a-b);
 const X=[];for(let x=-340;x<=820;x+=1.2)X.push(x);const P=new Float32Array(X.length*D.length*3);let k=0;for(const x of X)for(const d of D){const z=hz(x)+d;P[k++]=x;P[k++]=terr(x,z);P[k++]=z}
 const I=[];for(let i=0;i<X.length-1;i++)for(let j=0;j<D.length-1;j++){const a=i*D.length+j,b=a+D.length;I.push(a,a+1,b,b,a+1,b+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,snowM);m.receiveShadow=true;m.frustumCulled=false;S.add(m)}
{const g=new T.PlaneGeometry(1,1,320,320),p=g.attributes.position;const f=a=>Math.sign(a)*(Math.abs(a)*.1+Math.pow(Math.abs(a),3)*.9)*5000;for(let i=0;i<p.count;i++){const x=240+f(p.getX(i)*2),z=f(-p.getY(i)*2);p.setXYZ(i,x,terr(x,z)-2.5,z)}g.computeVertexNormals();const m=new T.Mesh(g,snowM);m.frustumCulled=false;S.add(m)}
// rocks along the path edges
{const L2=[];for(let i=0;i<260;i++){const x=-300+hash(i,1)*560,s=hash(i,2)>.5&&(x<140||x>205)?1:-1,d=s*(2.9+hash(i,3)*(s>0?1.8:4));const r=.3+hash(i,4)*.9;L2.push([x,terr(x,hz(x)+d)+r*.2,hz(x)+d,r,r*.7,r,hash(i,5)*6])}inst(new T.DodecahedronGeometry(1,0),LM('#55504b'),L2)}
// ---------- the army: soldiers with round shields and spears, 37 elephants, pack mules ----------
const soldG=(()=>{const P=[[cyl(.075,.06,.85,-.1,.43,0),skin,1],[cyl(.075,.06,.85,.1,.43,0),skin,-1],[cyl(.19,.28,.55,0,.83,0,10),'#fff'],[cyl(.22,.19,.5,0,1.28,0,10).scale(1,1,.72),'#fff'],[cyl(.06,.05,.6,-.27,1.24,0),skin,-2],[cyl(.06,.05,.6,.27,1.24,0),skin,2],[cyl(.06,.07,.12,0,1.58,0),skin],[new T.SphereGeometry(.125,10,8).translate(0,1.72,0),skin],
  [new T.SphereGeometry(.15,10,7,0,7,0,1.6).translate(0,1.76,0),'#b08a3c'],[new T.CylinderGeometry(.4,.4,.06,16).rotateZ(Math.PI/2).translate(-.34,1.15,.05),'#8a5a2a'],[new T.SphereGeometry(.09,8,6).translate(-.38,1.15,.05),'#d9b04a'],[cyl(.02,.02,2.5,.3,1.25,.12,5),'#6b4a2a'],[new T.ConeGeometry(.04,.22,5).translate(.3,2.6,.12),'#c9c3b8'],[new T.CylinderGeometry(.24,.4,.6,10,1,true).translate(0,1.25,-.06),'#7a2a22']];return merge(P)})();
const UN=[],EL=[],MU=[];{const ex=[];for(let k=0;k<37;k++)ex.push(-150+6*k);ex.forEach(x=>EL.push([x,0]));for(let x=-158;x>-236;x-=5.2)MU.push([x,hash(x,1)*.6-.3]);MU.push([-66.9,1.75]);
 for(let x=85;x>-240;x-=1.25){if(ex.some(e=>Math.abs(x-e)<2.3)||MU.some(m=>Math.abs(x-m[0])<1.3))continue;for(const s of[-1,1])UN.push([x+hash(x,s+3)*.3,s*.72+hash(x,s)*.2])}}
const SOL=(()=>{const g=soldG.clone(),n=UN.length,ph=new Float32Array(n*2);for(let i=0;i<n;i++){ph[i*2]=hash(i,5)*6.28;ph[i*2+1]=.55}g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;const cols=['#c9b28a','#8c3a2c','#d9d0bc','#6b7a5a','#a8743e'];for(let i=0;i<n;i++)m.setColorAt(i,CO.set(cols[i%5]).multiplyScalar(.85+.3*hash(i,9)));S.add(m);return m})();
const ELH=herd(elephantG,37),DEH=herd(elephantG,37),MUH=herd(muleG,MU.length);
const VEL=.9,along=x=>[hz(x),Math.atan2(1,hzd(x)),-Math.atan(x<150?.16:x<300?-.22:-.35)];
// tribesmen on the slope above, and their boulders
const TRB=[];for(let i=0;i<6;i++){const x=-68+i*4.2+hash(i,1)*2,d=-30-hash(i,2)*6,z=hz(x)+d;TRB.push([x,terr(x,z),z,1,1,1,Math.PI*.05+hash(i,3)])}inst(person('#fff',false),manM,TRB,()=>new T.Color('#4a3a2c'));
const BLD=[[-62,15.5],[-54,15.8],[-47,16.2],[-58,16.6]].map(([x,t0],i)=>{const r=1+.4*hash(i,7);const m=mesh(new T.DodecahedronGeometry(r,1),LM('#6a625a'));m.userData={x,t0,r};return m});
// ---------- the landslide near the top: loose boulders and one big rock that splits ----------
const RX=128.5,RY=hy(RX),RZ=hz(RX),RH=along(RX)[1];
const rockM=new T.MeshLambertMaterial({color:'#7a726a',emissive:'#ff5a10',emissiveIntensity:0});
const half=s=>{const g=new T.SphereGeometry(2.5,28,18,s>0?0:Math.PI,Math.PI);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.3*(n2(x*.9+5,y*.9+z)-.5)+.1*(n2(x*3,z*3+y)-.5);p.setXYZ(i,x*k,y*k*.82,z*k)}g.rotateY(Math.PI/2);g.computeVertexNormals();const G=new T.Group();const m=mesh(g,rockM,0,0,0,G);const c=new T.Mesh(new T.CircleGeometry(1.9,24),LM('#8d8378'));c.rotation.y=s>0?-Math.PI/2:Math.PI/2;c.scale.y=.82;G.add(c);return G};
const ROCK=new T.Group();ROCK.position.set(RX,RY,RZ);ROCK.rotation.y=RH;S.add(ROCK);const HA=half(1),HB=half(-1);ROCK.add(HA,HB);
const LSL=[];for(let i=0;i<9;i++){const r=.5+hash(i,11)*.8,x=RX-1+hash(i,12)*8,d=-2.4-hash(i,13)*3;const m=mesh(new T.DodecahedronGeometry(r,0),LM('#6d655e'));m.userData={x,d,r,t0:i*.07};LSL.push(m)}
// fire against the rock, a jar of sour wine, steam
const FIRE=new T.Group();ROCK.add(FIRE);FIRE.position.set(0,0,-2.6);
{for(let i=0;i<5;i++){const m=mesh(cyl(.09,.09,1.4,0,.12,0,6),LM('#4a3020'),0,0,0,FIRE);m.rotation.set(Math.PI/2,0,i*1.26)}}
const FL=[];for(let i=0;i<7;i++){const m=new T.Mesh(new T.ConeGeometry(.28+.12*hash(i,1),1.2+hash(i,2)*.8,7),new T.MeshBasicMaterial({color:i%2?'#ffb02e':'#ff6a1a',transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}));m.position.set((hash(i,3)-.5)*.9,.6,(hash(i,4)-.5)*.9);FIRE.add(m);FL.push(m)}
const FG=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff9a40',blending:T.AdditiveBlending,depthWrite:false,opacity:.8}));FG.scale.setScalar(2.6);FG.position.y=1;FIRE.add(FG);
const FPL=new T.PointLight('#ff8a3a',0,26,1.4);FPL.position.set(0,1.4,-.6);FIRE.add(FPL);
const JAR=new T.Group();ROCK.add(JAR);{const pts=[[0,0],[.18,.02],[.3,.25],[.32,.5],[.24,.78],[.1,.9],[.09,1.05],[.14,1.1]].map(p=>new T.Vector2(...p));mesh(new T.LatheGeometry(pts,14),LM('#a8582e'),0,0,0,JAR);JAR.position.set(1.45,-.75,-2.3)}
const STREAM=mesh(cyl(.05,.035,1,0,-.5,0,6),new T.MeshBasicMaterial({color:'#6a1420'}),0,0,0,ROCK);
const STM=[];for(let i=0;i<12;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));ROCK.add(s);STM.push(s)}
// engineers waiting by the rock
const ENGM=new T.InstancedMesh(soldG,vcM,3);ENGM.castShadow=true;ROCK.add(ENGM);[[2.2,-2.0,-1.3],[2.4,-3.5,-1.0],[2.0,1.4,-2.2]].forEach((e,i)=>{put(ENGM,i,e[0],-1.9,e[1],1,1,1,e[2]);ENGM.setColorAt(i,CO.set(['#c9b28a','#8c3a2c','#d9d0bc'][i]))});
// ---------- falling snow around the camera ----------
const FN=4000,flk=(()=>{const p=new Float32Array(FN*3);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.Points(g,new T.PointsMaterial({color:'#ffffff',size:.38,map:glowT,transparent:true,depthWrite:false,opacity:.9}));m.frustumCulled=false;S.add(m);return m})();
const snowK=t=>Math.max(.35*(1-ss(L.attack.start-.5,L.attack.start+.5,t)),ss(L.snow.start-.4,at('snow','fresh'),t)*(1-.35*ss(at('wine','lit'),at('wine','fires'),t)*(1-ss(L.italy.start,L.eleph.start,t)))+.0*t)*(1-.55*ss(L.end.start,L.end.start+1.5,t));
const w=(id,x,n=0)=>at(id,x,n);
// ---------- camera ----------
const CK=[[0,PP(-139,4.2,8),PP(-104,4,-3)],[2.6,PP(-134,4.6,9.5),PP(-99,4.5,-4)],[w('army','more'),PP(-127,6,14),PP(-80,12,-6)],[w('army','hannibal'),PP(-122,15,32),PP(-40,16,-8)],[w('army','mountains'),PP(-116,32,66),PP(0,20,-18)],
 [L.count.start+.8,PP(-100,38,76),PP(20,20,-26)],[w('count','46'),PP(-90,30,58),PP(-30,14,-20)],[L.attack.start,PP(-74,14,30),PP(-54,13,-20)],[w('attack','rolled'),PP(-74,15,32),PP(-56,7,-20)],[w('attack','them'),PP(-70,13,28),PP(-54,5,-16)],
 [w('attack','pack'),PP(-61,6,17),PP(-50,1.2,1)],[w('attack','all')+.3,PP(-57,5.5,17.5),PP(-48,-1.5,3)],[L.snow.start+.2,PP(-12,20,40),PP(45,10,-10)],[w('snow','old'),PP(70,10,24),PP(112,5,-6)],
 [w('snow','landslide'),PP(100,6,14),PP(128,4,-4)],[w('snow','down'),PP(108,5,11),PP(128,3,0)],[w('wine','lit'),PP(113,3.8,9.5),PP(127,1.4,0)],[w('wine','poured'),PP(115,3.4,9),PP(127,1.6,0)],
 [w('wine','cracked'),PP(114,4.2,10.5),PP(129,1.6,0)],[w('wine','historians'),PP(118,9,14),PP(140,2,-2)],[L.italy.start,PP(132,12,14),PP(220,-10,0)],[w('italy','italy'),PP(150,18,18),PP(320,-40,0)],
 [w('italy','26'),PP(152,14,16),PP(262,-20,0)],[L.eleph.start,PP(152,8,13),PP(205,-5,0)],[w('eleph','killed'),PP(158,8,11),PP(173,1,0)],[L.end.start+.4,[178,hy(178)+7,hz(172)+12.5],[172,hy(172)+1.2,hz(172)]],
 [w('end','path'),[189,hy(189)+6,hz(174)+9.5],[165,hy(165)+1.5,hz(174)-5.5]],[DUR+.5,[191,hy(191)+6.8,hz(174)+10.5],[163,hy(163)+2.5,hz(174)-6.5]]];
const VIS0=w('wine','apart');
function update(t){moveCamera(CK,t);
 // column walks up the path
 const M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),s1=new T.Vector3(1,1,1);
 UN.forEach((u,i)=>{const x=u[0]+VEL*t,[zc,ry]=along(x);e.set(0,ry,0,'YXZ');q.setFromEuler(e);const k=.95+.1*hash(i,2);SOL.setMatrixAt(i,M.compose(v.set(x,hy(x),zc+u[1]),q,s1.set(k,k,k)))});SOL.instanceMatrix.needsUpdate=true;
 EL.forEach((u,i)=>{const x=u[0]+VEL*t,[zc,ry,rx]=along(x);ELH.set(i,x,hy(x)+.04*Math.abs(Math.sin(x*2.6)),zc,ry,rx,x/2.4,.3)});ELH.done();
 MU.forEach((u,i)=>{let x=u[0]+VEL*t,[zc,ry,rx]=along(x),y=hy(x),z=zc+u[1],rz=0;MUH.set(i,x,y,z,ry,rx,x/1.3,.35);});
 {const i=MU.length-1,ts=w('attack','slipped');if(t>ts){const k=t-ts,x=MU[i][0]+VEL*ts,[zc,ry]=along(x),dd=MU[i][1]+2.4*k+1.2*k*k;const y=hy(x)-(dd>HW?4.9*Math.max(0,k-.45)**2:0);e.set(0,ry,-Math.min(2.6,k*k*1.6),'YXZ');q.setFromEuler(e);const MB=new T.Matrix4().compose(v.set(x,y<hy(x)-60?-500:y,zc+dd),q,s1.set(1,1,1));MUH.body.setMatrixAt(i,MB);muleG.hips.forEach((h,j)=>MUH.legs.setMatrixAt(i*4+j,MB.clone().multiply(new T.Matrix4().makeTranslation(h[0],h[1],h[2])).multiply(new T.Matrix4().makeRotationX(Math.sin(k*9+j)*.6))))}}MUH.done();
 // boulders roll down across the path and over the edge
 BLD.forEach(m=>{const{x,t0,r}=m.userData,k=Math.max(0,t-t0),d=-36+16*k,z=hz(x)+d;const y=terr(x,z)+r*.8;m.position.set(x,d>6?y-30*(d-6)/13:y,z);m.visible=d<14;m.rotation.set(13*k/r,0,0)});
 // landslide: rocks fall on the path, fire, wine, the split
 const ls=w('snow','landslide');LSL.forEach(m=>{const{x,d,r,t0}=m.userData,k=clamp((t-ls-t0)/.7);const z=hz(x)+d,y0=terr(x,z)+r*.6;m.position.set(x,mix(y0+22,y0,k*k),z-mix(18,0,k));m.rotation.set(k*4,k*2,0);m.visible=t>ls+t0-.1});
 {const k=clamp((t-ls)/.75);ROCK.position.set(RX,RY+1.9+mix(24,0,k*k),RZ-mix(20,0,k));ROCK.visible=t>ls-.1;
  const fk=ss(w('wine','lit')-.1,w('wine','fires')+.2,t)*(1-ss(w('wine','apart'),w('wine','historians'),t));FIRE.visible=fk>0;FL.forEach((m,i)=>{const fl=.75+.35*Math.sin(t*(11+i*2.3)+i)*Math.sin(t*7.1+i*3.7);m.scale.set(fk,fk*fl,fk);m.position.y=.55*fk*fl});FPL.intensity=fk*(16+5*Math.sin(t*13));FG.material.opacity=.75*fk;
  rockM.emissiveIntensity=.07*ss(w('wine','fires'),w('wine','poured'),t)*(1-ss(w('wine','poured'),w('wine','apart'),t));
  const pk=ss(w('wine','poured')-.3,w('wine','poured'),t)*(1-ss(w('wine','it'),w('wine','cracked'),t));JAR.visible=pk>0;JAR.rotation.z=0;JAR.rotation.x=.3+1.5*pk;STREAM.visible=pk>.6;STREAM.position.set(1.4,-.55,-1.6);STREAM.scale.set(1,1.3,1);
  const sk=ss(w('wine','poured'),w('wine','sour'),t)*(1-ss(w('wine','historians'),L.italy.start,t));STM.forEach((s,i)=>{const ph=(t*.45+i/12)%1;s.position.set(-1.2+(hash(i,1)-.5)*1.5,1+ph*4.5,-1.7+(hash(i,2)-.5)*1.4);s.scale.setScalar(.8+ph*2.6);s.material.opacity=.55*sk*Math.sin(ph*Math.PI)});
  const ck=ss(w('wine','cracked'),w('wine','apart')+.3,t);HA.position.set(.03+ck*1.3,ck*.1,0);HA.rotation.z=-ck*.25;HB.position.set(-.03-ck*4,-ck*ck*ck*26,0);HB.rotation.z=ck*1.4;HB.visible=ck<.99}
 // the elephants that come down into Italy, and vanish one by one that winter
 const v0=w('eleph','after')-.2,v1=w('eleph','one')+.1;for(let k=0;k<37;k++){const x=160+6*k+VEL*(t-VIS0),[zc,ry,rx]=along(x);const tk=mix(v0,v1-.6,(36-k)/36),g=k==0?1:1-ss(tk,tk+.45,t);DEH.set(k,x,t<VIS0?-500:hy(x)-(1-g)*.6,zc,ry,rx,x/2.4,.3,Math.max(.001,g))}DEH.done();
 // the traveler
 if(t<L.attack.start){const x=-121.5+.9*t;moveTraveler(t,x,hy(x),hz(x)+1.9,along(x)[1],1)}
 else if(t<L.snow.start+1.5)moveTraveler(t,-52.5,hy(-52.5),hz(-52.5)+2,Math.PI*.95,0);
 else if(t<L.italy.start+.8)moveTraveler(t,121.5,hy(121.5),hz(121.5)+1.6,along(121.5)[1]+.2,0);
 else{const x=164+VEL*(t-VIS0)-2.5;moveTraveler(t,x,hy(x),hz(x)+1.8,along(x)[1],1)}
 // snow
 const sk=snowK(t),P=flk.geometry.attributes.position;for(let i=0;i<FN;i++){const x=(hash(i,1)*60+t*.6)%60-30,y=((hash(i,2)*40-t*(1.4+hash(i,4)))%40+40)%40-20,z=(hash(i,3)*60+Math.sin(t*.5+i)*.8)%60-30;P.setXYZ(i,C.position.x+x,C.position.y+y,C.position.z+z)}P.needsUpdate=true;flk.material.opacity=.9*sk;flk.visible=sk>.02;
 S.fog.density=.00034+.0005*sk;updateBirds(t,-60,hy(-60)+60,-40);
aimShadows(C.position.x+18,hy(C.position.x+18),hz(C.position.x+18),t<L.attack.start?60:45)}
function graphics(t){
 const dy=Math.round(1+14*ss(L.count.start,w('italy','fifteen')+.2,t));
 if(t<w('count','46')-.7)counter('ELEPHANTS','37');
 else if(t<L.eleph.start){const up=.87+.13*ss(w('count','46')-.7,w('count','46')+.3,t),dn=ss(w('attack','rolled'),w('italy','26')+.3,t);const v=Math.round((46000*up-20000*dn)/100)*100;counter('ARMY','~'+v.toLocaleString('en-US'),'DAY',String(dy))}
 else{const k=Math.round(37-36*ss(w('eleph','after')-.2,w('eleph','one')+.1,t));counter('ELEPHANTS',String(k))}
 callouts([[.2,L.army.start-.15,'OVER',' THE ALPS'],[w('army','more')-.1,w('army','hannibal')-.15,'218',' BC'],[w('army','hannibal')-.1,L.army.end+.2,'HANNIBAL',' OF CARTHAGE'],
  [w('attack','rolled')-.2,w('attack','pack')-.2,'ROCKS',' FROM ABOVE'],[w('attack','pack')-.1,L.attack.end+.2,'PACK ANIMALS',' LOST'],[w('snow','fresh')-.2,w('snow','then')-.15,'FRESH SNOW',' ON ICE'],[w('snow','landslide')-.1,L.snow.end+.25,'PATH',' BLOCKED'],
  [w('wine','lit')-.1,w('wine','historians')-.15,'FIRE +',' SOUR WINE'],[w('wine','historians')-.1,L.wine.end+.3,'STILL',' DEBATED'],[w('italy','fifteen')-.15,w('italy','only')-.15,'15 DAYS',' IN THE ALPS'],[w('italy','only')-.1,L.italy.end+.3,'~26,000',' LEFT'],
  [w('eleph','killed')-.2,L.eleph.end+.3,'1 OF 37',' LEFT'],[w('end','nobody')-.1,DUR+2,'WHICH',' PASS?']],t);
 const e0=-150+6*5+VEL*t;tag('WAR ELEPHANT',[e0,hy(e0)+3.2,hz(e0)],fade(t,.25,L.army.start-.1),200,600);
 tag("HANNIBAL'S ARMY",PP(-60+VEL*t,2,0),fade(t,w('army','hannibal'),L.army.end),220,620);
 tag('TRIBESMEN',[TRB[2][0],TRB[2][1]+2,TRB[2][2]],fade(t,w('attack','mountain')-.1,w('attack','pack')-.2),170,600);
 const mx=MU[MU.length-1][0]+VEL*Math.min(t,w('attack','slipped'));tag('PACK MULE',PP(mx,2,1.5),fade(t,w('attack','pack')-.1,w('attack','slipped')+.4),180,640);
 tag('LANDSLIDE',[RX,RY+4.6,RZ],fade(t,w('snow','landslide')+.4,L.snow.end+.1),200,600);
 tag('FIRE',[RX-2.4,RY+1.2,RZ+.6],fade(t,w('wine','fires'),w('wine','poured')-.1),170,620);tag('SOUR WINE',[RX-1.6,RY+2.6,RZ+.2],fade(t,w('wine','poured'),w('wine','cracked')-.1),180,620);
 tag('ITALY',[720,-118,hz(720)],fade(t,w('italy','into')-.2,w('italy','only')),160,640);
 const lx=160+VEL*(t-VIS0);tag('THE LAST ONE',[lx,hy(lx)+3.3,hz(lx)],fade(t,w('eleph','all')-.1,L.eleph.end+.1),190,620);
 tag('THE PASS',PP(150,3,0),fade(t,w('end','which'),w('end','still')),190,600)}
