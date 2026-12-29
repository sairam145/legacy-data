// ---------- Cuba and the United States, 1959 to 2026: the whole story to the strike on Havana ----------
// World in metres: x east, z south, origin = mouth of Havana harbour. The map (Florida, the Straits, Cuba) comes from the
// Natural Earth textures made for cuba-strike-what-happened (see its make_map.py). Harbour, forts, shipyard, embassy and city
// are illustrations at about real size; positions approximate. New here: 1950s cars, warships, a tanker, a cruise ship,
// a Soviet missile site, a spy plane, fighter jets, landing boats, a power plant, and city lights that can go dark.
const LON0=-82.357,LAT0=23.1566,KX=101830,KZ=110700,ll=(lo,la)=>[(lo-LON0)*KX,-(la-LAT0)*KZ];
const GB=[-370966,-735424.38,494588+370966,238735.62+735424.38],LB=[-7000,-6000,16000,16000];
const DIR='../../scenes/cuba-strike-what-happened/';
const [gT,gM,lT,lM]=await Promise.all(['map_g.jpg','map_gm.png','map_l.jpg','map_lm.png'].map(f=>new T.TextureLoader().loadAsync(DIR+f)));
for(const t of[gT,lT])t.colorSpace=T.SRGBColorSpace;for(const t of[gT,gM,lT,lM]){t.anisotropy=8;t.flipY=false;t.needsUpdate=true}
const rd=im=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);return{d:x.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height}};
const MK=rd(lM.image),MG=rd(gM.image);
const land=(x,z)=>{const i=Math.floor((x-LB[0])/LB[2]*MK.w),j=Math.floor((z-LB[1])/LB[3]*MK.h);if(i<0||j<0||i>=MK.w||j>=MK.h)return 0;return MK.d[(j*MK.w+i)*4]/255};
const landG=(x,z)=>{const i=Math.floor((x-GB[0])/GB[2]*MG.w),j=Math.floor((z-GB[1])/GB[3]*MG.h);if(i<0||j<0||i>=MG.w||j>=MG.h)return 0;return MG.d[(j*MG.w+i)*4]/255};
function terr(x,z){return 0}
const CZ={};const coastZ=x=>{const k=Math.round(x/4)*4;if(CZ[k]!==undefined)return CZ[k];let z=-1500;while(z<3000&&land(k,z)<.5)z+=2;return CZ[k]=z};
const TP0=(()=>{let x=300;while(land(x+12,960)>.5)x+=2;return[x-4,1.6,960]})();
const KP=ll(-82.1294,24.5508),CP=ll(-82.0322,23.1999),M90=[(KP[0]+CP[0])/2,0,(KP[1]+CP[1])/2],HAV=[400,0,1000];
const KW=ll(-81.78,24.555),MIA=ll(-80.19,25.77),BPG=ll(-81.03,22.06),SCR=ll(-83.06,22.73),CEN=ll(-80.8,23.2);
// ---------- light: several looks, chosen per shot ----------
const hemi=S.children.find(o=>o.isHemisphereLight);
const skyM=S.userData.sky.material;skyM.uniforms.c0={value:new T.Color()};skyM.uniforms.c1={value:new T.Color()};skyM.uniforms.c2={value:new T.Color()};
skyM.fragmentShader=skyM.fragmentShader.replace('uniform vec3 sd;','uniform vec3 sd,c0,c1,c2;').replace('vec3(.93,.83,.66)','c0').replace('vec3(.56,.72,.88)','c1').replace('vec3(.20,.42,.74)','c2');skyM.needsUpdate=true;S.userData.sky.renderOrder=-1;
const ENV={
 dawn:{s:[.82,.30,.34],sc:'#ffc08a',si:3.2,h:['#a9b8e0','#6f6658',1.05],x:1.12,f:'#e8d2c4',k:['#ffb27a','#c9b3c4','#4b5d93']},
 day:{s:[-.5,.62,.55],sc:'#fff0d8',si:4.0,h:['#a8c4ee','#7d7660',.95],x:1.0,f:'#dfe6ee',k:['#f0e4cf','#9cc0e6','#2f62a8']},
 old:{s:[.6,.55,.45],sc:'#ffe2b0',si:3.9,h:['#bcc6dc','#86745a',.95],x:1.02,f:'#e6dccb',k:['#f2dfbf','#b4c6dc','#4a6a9a']},
 dusk:{s:[-.85,.16,.4],sc:'#ff9e5e',si:2.6,h:['#8d98cc','#5e4e4a',1.25],x:1.25,f:'#c9a9a2',k:['#ff9a62','#a58aa6','#2c3a72']},
 night:{s:[.3,.5,-.6],sc:'#9fb4ff',si:1.2,h:['#6f86c8','#3c3a48',1.45],x:1.45,f:'#5a6788',k:['#4c5e92','#2c3c74','#141d44']}};
let envNow='';function setEnv(n){if(n==envNow)return;envNow=n;const e=ENV[n];sunD.set(...e.s).normalize();sun.color.set(e.sc);sun.intensity=e.si;hemi.color.set(e.h[0]);hemi.groundColor.set(e.h[1]);hemi.intensity=e.h[2];R.toneMappingExposure=e.x;S.fog.color.set(e.f);skyM.uniforms.c0.value.set(e.k[0]);skyM.uniforms.c1.value.set(e.k[1]);skyM.uniforms.c2.value.set(e.k[2]);NU.nite.value=n=='night'?1:n=='dusk'?.55:0}
// ---------- the map ground ----------
const groundM=mat({color:'#fff'},`
 vec2 ug=(wp.xz-gb.xy)/gb.zw,ul=(wp.xz-lb.xy)/lb.zw;vec3 c=texture2D(gT,ug).rgb;float m=texture2D(gM,ug).r;
 float e=min(min(ul.x,1.-ul.x),min(ul.y,1.-ul.y));float k=smoothstep(.0,.07,e);
 if(k>0.){c=mix(c,texture2D(lT,ul).rgb,k);m=mix(m,texture2D(lM,ul).r,k);}
 float D=length(wp-cameraPosition),wat=1.-smoothstep(.35,.65,m),nr=1.-smoothstep(150.,5000.,D);
 float rp=fb(wp.xz*.045+vec2(tm*.30,tm*.18))*.6+fb(wp.xz*.21-vec2(tm*.5,tm*.1))*.4;
 c*=mix(1.,.86+.28*rp,wat*nr);
 float far=wat*smoothstep(2000.,20000.,D);float cur=fb(wp.xz*.000035+vec2(fb(wp.xz*.00002)*1.6,0.));float st=fb(vec2(wp.x*.00004,wp.z*.00016));
 c=mix(c,c*(1.25+.55*cur)+vec3(.03,.08,.12)*(.6+.8*st),far);
 vec3 V=normalize(wp-cameraPosition);vec3 Rf=reflect(V,normalize(vec3((rp-.5)*.12*nr,1.,(rp-.45)*.12*nr)));float gl=pow(max(dot(Rf,sd),0.),40.)*wat;
 c*=mix(1.,.84+.32*fb(wp.xz*.11),(1.-wat)*(1.-smoothstep(200.,2500.,D)));
 c*=1.-.45*nite*(1.-wat)*.6;
 diffuseColor.rgb=c*.92+gl*vec3(1.,.86,.66)*.55;`,'uniform sampler2D gT,gM,lT,lM;uniform vec4 gb,lb;uniform float tm,nite;uniform vec3 sd;');
const NU={nite:{value:0},dark:{value:0}};
groundM.userData.u={gT:{value:gT},gM:{value:gM},lT:{value:lT},lM:{value:lM},gb:{value:new T.Vector4(...GB)},lb:{value:new T.Vector4(...LB)},tm:pU.tm,sd:{value:sunD},nite:NU.nite};
{const g=new T.PlaneGeometry(6e6,6e6,64,64);g.rotateX(-Math.PI/2);const m=mesh(g,groundM,60000,0,-250000);m.castShadow=false}
// local ground patches for close views far from Havana (the map alone is too coarse there): fields, or a beach facing south
const PBODY=`vec2 q=wp.xz-pc;float r=length(q)/pr;float bch=kind>.5?smoothstep(-40.,-10.,q.y)-smoothstep(10.,40.,q.y):0.;float sea=kind>.5?smoothstep(20.,40.,q.y):0.;
 vec3 g=mix(vec3(.30,.42,.19),vec3(.52,.48,.30),smoothstep(.45,.7,fb(wp.xz*.02)))*(.8+.3*fb(wp.xz*.3));g=mix(g,vec3(.74,.62,.38)*(.85+.2*fb(wp.xz*.8)),step(.62,fb(wp.xz*.006+3.))*(1.-kind));
 g=mix(g,vec3(.86,.80,.64)*(.9+.12*fb(wp.xz*.5)),bch);vec3 w=vec3(.18,.52,.58)*(.85+.25*fb(wp.xz*.05+vec2(tm*.2,0.)));g=mix(g,w,sea);
 diffuseColor.rgb=g;diffuseColor.a=1.-smoothstep(.7,1.,r);`,PEXT='uniform vec2 pc;uniform float pr,kind,tm;';
function patch(x,z,r,kind){const m=mat({color:'#fff',transparent:true,depthWrite:false},PBODY,PEXT);m.userData.u={pc:{value:new T.Vector2(x,z)},pr:{value:r},kind:{value:kind},tm:pU.tm};
 const k=mesh(new T.CircleGeometry(r,64).rotateX(-Math.PI/2),m,x,.15,z);k.castShadow=false;k.renderOrder=1;return k}
// ---------- materials ----------
const stoneY=wallM('.70,.60,.44','.84,.75,.58',['.55','1.1']),rockM=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.55,.50,.44)*(.75+.5*fb(vec2(wp.x+wp.z,wp.y)*.25))*(.85+.3*fb(wp.xz*.9));`);
const conc=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.70,.69,.66)*(.85+.25*fb(wp.xz*.08))*(.92+.1*h21(floor(wp.xz*.25)));`);
// buildings: painted walls with windows; at dusk and night the windows glow, except in blocks the blackout has reached
const bldM=mat({color:'#ffffff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));float D=length(wp-cameraPosition);winE=vec3(0.);
 if(abs(n.y)<.5){float u=abs(n.x)>.5?wp.z:wp.x;vec2 q=vec2(u/3.3,wp.y/3.4);vec2 f=fract(q);float win=step(.3,f.x)*step(f.x,.72)*step(.32,f.y)*step(f.y,.82)*step(2.,wp.y);
  diffuseColor.rgb*=mix(1.,.45,win*(1.-smoothstep(250.,1600.,D)))*(.9+.12*fb(vec2(u,wp.y)*.2));
  float blk=h21(floor(wp.xz/180.)+.37);float on=step(dark,blk)*step(.35,h21(floor(q)+floor(wp.xz/40.)));winE=vec3(1.,.72,.38)*win*on*nite*1.25*(1.-smoothstep(900.,9000.,D))+vec3(1.,.72,.38)*on*nite*.5*smoothstep(700.,3000.,D)*step(2.,wp.y);}
 else diffuseColor.rgb*=.82+.12*h21(floor(wp.xz*.4));`,'uniform float nite,dark;vec3 winE;');
bldM.userData.u=NU;{const ob=bldM.onBeforeCompile;bldM.onBeforeCompile=s=>{ob(s);s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=winE;')}}
const steel=LM('#9aa0a6'),glassM=LM('#27333f',{emissive:'#0d141b'}),waterM=LM('#2f6f78');
const glowS=(c,s,o=.7)=>{const g=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,blending:T.AdditiveBlending,depthWrite:false,opacity:o,fog:false}));g.scale.setScalar(s);S.add(g);return g};
// ---------- El Morro castle with its lighthouse, and La Cabaña ----------
function morro(x,z,rot){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;S.add(g);
 const sh=pts=>new T.Shape(pts.map(([a,b])=>new T.Vector2(a,b)));const up=(geo,y)=>{geo.rotateX(-Math.PI/2);geo.translate(0,y,0);return geo};
 const rk=[];for(let i=0;i<28;i++){const a=i/28*6.283,r=(i%7==0?118:100)+14*Math.sin(a*3+1)+8*hash(i,3);rk.push([Math.cos(a)*r*1.25,Math.sin(a)*r*.8])}
 mesh(up(new T.ExtrudeGeometry(sh(rk),{depth:9,bevelEnabled:true,bevelSize:6,bevelThickness:5,bevelSegments:2}),-5),rockM,0,0,0,g);
 const out=[[-118,8],[-70,-58],[10,-72],[70,-46],[112,-62],[128,-8],[96,46],[30,62],[-40,58],[-96,40]],inn=[[-78,10],[-48,-28],[50,-26],[82,4],[60,30],[-50,32]];
 const s=sh(out);s.holes.push(new T.Path(inn.map(([a,b])=>new T.Vector2(a,b))));
 mesh(up(new T.ExtrudeGeometry(s,{depth:12,bevelEnabled:false}),4),stoneY,0,0,0,g);mesh(up(new T.ShapeGeometry(sh(inn)),9),conc,0,0,0,g);
 const cr=[];for(let i=0;i<out.length;i++){const a=out[i],b=out[(i+1)%out.length],L2=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(L2/4.2),r=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<n;k+=2){const u=(k+.5)/n;cr.push([a[0]+(b[0]-a[0])*u,16.9,-(a[1]+(b[1]-a[1])*u),2.1,1.8,2.4,r])}}
 const ci=new T.InstancedMesh(box,stoneY,cr.length);cr.forEach((c,i)=>put(ci,i,...c));ci.castShadow=ci.receiveShadow=true;g.add(ci);
 const LH=new T.Group();LH.position.set(-108,16,-8);g.add(LH);
 mesh(cyl(4.2,5,2.5,0,1.25,0,20),stoneY,0,0,0,LH);mesh(cyl(2.6,3.6,24,0,14.5,0,20),LM('#efe6d6'),0,0,0,LH);mesh(cyl(3.6,3.6,.6,0,26.8,0,20),LM('#5b5f63'),0,0,0,LH);
 mesh(cyl(1.9,1.9,3.2,0,28.7,0,16),LM('#fff2c4',{emissive:'#a08440'}),0,0,0,LH);mesh(new T.SphereGeometry(2.1,16,8,0,6.3,0,1.6),LM('#3f4a52'),0,30.3,0,LH);
 g.updateMatrixWorld(true);return{g,top:LH.localToWorld(new T.Vector3(0,28.7,0))}}
const MOR=morro(305,32,.32),LHP=MOR.top.toArray();
const BEAM=new T.Mesh(new T.ConeGeometry(14,420,24,1,true).rotateZ(Math.PI/2).translate(210,0,0),new T.MeshBasicMaterial({color:'#fff0c0',transparent:true,opacity:.12,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));BEAM.position.copy(MOR.top);S.add(BEAM);
const LHG=glowS('#ffe0a0',18,.6);LHG.position.copy(MOR.top);
{const g=new T.Group();g.position.set(660,0,520);g.rotation.y=-.94;S.add(g);const P=[];
 P.push([new T.BoxGeometry(560,14,104).translate(0,4,0),'#c7b28c']);for(const s of[-1,1])P.push([new T.BoxGeometry(48,15,48).rotateY(.78).translate(s*286,4.5,0),'#c7b28c']);
 for(let i=0;i<6;i++)P.push([new T.BoxGeometry(60,8,26).translate(-200+i*80,15,-10),'#d9cfbd'],[new T.BoxGeometry(60,1,28).translate(-200+i*80,19.5,-10),'#a35a3a']);
 mesh(merge(P),vcM,0,0,0,g);mesh(new T.BoxGeometry(560,1.4,104),stoneY,0,11.7,0,g).scale.set(1.002,1,1.02)}
// ---------- ships: hull shape shared by the harbour craft ----------
function shipG(L,B,H,hullC,sup){const s=new T.Shape();s.moveTo(-B/2,-L/2);s.lineTo(B/2,-L/2);s.lineTo(B/2,L*.28);s.quadraticCurveTo(B/2,L*.44,0,L/2);s.quadraticCurveTo(-B/2,L*.44,-B/2,L*.28);s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:H,bevelEnabled:false,curveSegments:8});g.rotateX(-Math.PI/2);g.rotateY(Math.PI);const P=[[g,hullC],[new T.BoxGeometry(B*1.01,H*.16,L*.74).translate(0,H*.08-.1,-L*.1),'#8e2f25']];
 const dk=new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false,curveSegments:8});dk.rotateX(-Math.PI/2);dk.rotateY(Math.PI);dk.scale(.96,1,.97);P.push([dk.translate(0,H,0),'#8c8f8c']);
 for(const[x,y,z,a,b,c,col]of sup)P.push([new T.BoxGeometry(a,b,c).translate(x,H+y+b/2,z),col]);return merge(P)}
const patrolG=shipG(62,10,5,'#7f878c',[[0,0,-4,8,4,14,'#9aa2a6'],[0,4,-2,6,3,8,'#aab1b4'],[0,7,-1,.6,7,.6,'#5a5f62']]);
const cargoG=shipG(140,22,9,'#2d3a48',[[0,0,-52,20,12,16,'#e9e6de'],[0,12,-54,14,4,10,'#e9e6de'],[0,0,-30,20,6,18,'#b5523a'],[0,0,-8,20,6,18,'#3d6e8c'],[0,0,14,20,6,18,'#c69a3a'],[0,0,36,20,6,18,'#6f8a4a']]);
const freightG=shipG(150,20,10,'#3a3530',[[0,0,-48,18,10,18,'#e8e2d2'],[0,10,-50,12,4,10,'#e8e2d2'],[0,14,-46,3,6,3,'#2a2a2a'],[0,0,-10,12,4,14,'#6b6b55'],[0,0,22,12,4,14,'#6b6b55'],[0,4,0,.8,16,.8,'#5a554e'],[0,4,40,.8,14,.8,'#5a554e']]);
const tugG=shipG(26,8,3.2,'#2e2e30',[[0,0,-2,6,3.5,8,'#d24a2a'],[0,3.5,-3,4,2,5,'#f0f0f0']]);
// NEW: oil tanker, about 180 m: long flat deck with a pipe run, white bridge block at the stern, black funnel
const tankerG=(()=>{const L=180,B=30,H=13;const P0=shipG(L,B,H,'#7b2a22',[[0,0,-76,26,14,18,'#f1efe9'],[0,14,-77,20,4,12,'#f1efe9'],[0,18,-77,22,1,8,'#3a3d40'],[0,4,-90,6,14,6,'#1f2224'],[0,0,10,2,2,130,'#9da3a8'],[0,0,10,22,1,1.5,'#9da3a8'],[0,0,70,14,3,12,'#7b2a22']]);
 const P=[[P0,'#fff']];for(let i=0;i<7;i++)P.push([new T.CylinderGeometry(.9,.9,26,8).rotateZ(Math.PI/2).translate(0,H+1,-40+i*18),'#b9bec2']);return merge([[P0,'#fff'],...P.slice(1)])})();
// NEW: cruise ship, about 250 m: white decks with window bands, blue funnel
const cruiseG=(()=>{const L=250,B=32,H=12,P=[[shipG(L,B,H,'#f4f4f2',[]),'#fff']];for(let d=0;d<8;d++){const w=B*(.96-d*.035),l=L*(.8-d*.05);P.push([new T.BoxGeometry(w,2.6,l).translate(0,H+1.3+d*3,-L*.06),'#f7f7f4'],[new T.BoxGeometry(w+.1,.9,l-2).translate(0,H+1.6+d*3,-L*.06),d%2?'#33546e':'#2b4458'])}
 P.push([new T.BoxGeometry(10,12,18).translate(0,H+30,-L*.3),'#1f5ba8'],[new T.BoxGeometry(10.2,2,18.2).translate(0,H+36,-L*.3),'#f4f4f2'],[new T.BoxGeometry(20,1,30).translate(0,H+25,L*.05),'#5fb7d6']);return merge(P)})();
const warG=warshipG(120),warG2=warshipG(150,'#727b82');
// NEW: landing craft for 1961, about 15 m
const lcG=merge([[new T.BoxGeometry(4,1.6,14).translate(0,.5,0),'#4d5a45'],[new T.BoxGeometry(4.1,1.4,.3).translate(0,1.2,7).rotateX(0),'#55634c'],[new T.BoxGeometry(2,1.6,2).translate(0,2,-5.6),'#3f4a39']]);
// ---------- the shipyard on the east bank (the 2026 target) ----------
const SY0=[1240,1188],SYR=2.40,SYc=Math.cos(SYR),SYs=Math.sin(SYR);const toW=(lx,lz,y=0)=>[SY0[0]+lx*SYc+lz*SYs,y,SY0[1]-lx*SYs+lz*SYc];
const SYG=new T.Group();SYG.position.set(SY0[0],0,SY0[1]);SYG.rotation.y=SYR;S.add(SYG);
const WHM=[];
{const P=[],Lq=440,Dq=300,dw=40,dl=200;
 P.push([new T.BoxGeometry((Lq-dw)/2,1.6,Dq).translate(-(Lq+dw)/4,.8,Dq/2-6),'#fff'],[new T.BoxGeometry((Lq-dw)/2,1.6,Dq).translate((Lq+dw)/4,.8,Dq/2-6),'#fff'],[new T.BoxGeometry(dw,1.6,Dq-dl).translate(0,.8,dl+(Dq-dl)/2-6),'#fff']);
 mesh(merge(P),conc,0,0,0,SYG);mesh(new T.BoxGeometry(dw,.2,dl),waterM,0,.35,dl/2-6,SYG);mesh(patrolG,vcM,0,.4,dl/2-10,SYG);
 const C2=[];for(const z of[60,74])for(const s of[-1,1])C2.push([new T.BoxGeometry(1.6,44,1.6).translate(s*25,23,z),'#d9a62e']);C2.push([new T.BoxGeometry(60,4,18).translate(0,46,67),'#d9a62e'],[new T.BoxGeometry(8,5,7).translate(-6,41.5,67),'#c45a2a']);
 mesh(merge(C2),vcM,0,0,0,SYG);
 // the four warehouses: whole, or broken (roof gone, walls blackened) after the strike
 for(const lx of[-150,-60,60,150]){const w=mesh(merge([[new T.BoxGeometry(32,8,66).translate(0,4.8,0),'#b9b2a4'],[cyl(16.4,16.4,66,0,0,0,18).rotateX(Math.PI/2).scale(1,.32,1).translate(0,8.8,0),'#8f979c'],[new T.BoxGeometry(9,6,.4).translate(0,4,-33.2),'#4d5459']]),vcM,lx,0,232,SYG);
  const b=mesh(merge([[new T.BoxGeometry(32,4.5,66).translate(0,3,0),'#4a4540'],[new T.BoxGeometry(1.2,7,66).translate(-15.4,4.6,0),'#5a524a'],[new T.BoxGeometry(32,6,1.2).translate(0,4,32.4),'#57504a'],[new T.BoxGeometry(14,2,20).translate(4,6,6).rotateZ(.3),'#3a3632']]),vcM,lx,0,232,SYG);b.visible=false;WHM.push([w,b])}
 const SP=[];for(let i=0;i<5;i++)SP.push([cyl(7,7,9,-185+i*17,6.1,120,18),'#d8d6cf']);SP.push([new T.BoxGeometry(46,14,20).translate(165,8.6,120),'#e3dccb'],[new T.BoxGeometry(46,1,20).translate(165,15.8,120),'#8a4d38']);
 for(let i=0;i<36;i++){const c=['#b5523a','#3d6e8c','#c69a3a','#6f8a4a','#7d7f84'][Math.floor(hash(i,8)*5)];SP.push([new T.BoxGeometry(2.5,2.6,12).translate(-120+(i%9)*3,2.9+Math.floor(i/18)*2.6,40+(Math.floor(i/9)%2)*13),c])}
 mesh(merge(SP),vcM,0,0,0,SYG)}
const SYW=toW(0,232,10),SMK0=toW(30,232,0);
{const Q=[],P=[];for(let z=640;z<1300;z+=24){let x=-200;while(x<900&&land(x,z)>.5)x+=2;Q.push([x,z])}
 for(let i=0;i<Q.length-1;i++){const[a,b]=[Q[i],Q[i+1]],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),r=Math.atan2(-dz,dx);P.push([(a[0]+b[0])/2-12*dz/l,.7,(a[1]+b[1])/2+12*dx/l,l+1,1.4,26,r]);P.push([(a[0]+b[0])/2-1*dz/l,1.8,(a[1]+b[1])/2+1*dx/l,l+1,.9,.5,r])}
 inst(box,conc,P)}
// drone icons above the warehouses (as described by U.S. officials; not real pictures)
const iconM=new T.MeshBasicMaterial({color:'#bff6ff'});
const airG=(()=>{const s=new T.Shape([[0,1.6],[1.6,-1.0],[.4,-.7],[0,-1.1],[-.4,-.7],[-1.6,-1.0]].map(([a,b])=>new T.Vector2(a,b)));const g=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false});g.rotateX(-Math.PI/2);return merge([[g,'#fff']])})();
const seaG=merge([[cyl(.35,.35,3,0,0,0,14).rotateX(Math.PI/2),'#fff'],[new T.SphereGeometry(.35,14,8).translate(0,0,1.5),'#fff'],[new T.ConeGeometry(.35,.7,14).rotateX(-Math.PI/2).translate(0,0,-1.85),'#fff'],[new T.BoxGeometry(1.4,.06,.4).translate(0,0,-1.6),'#fff']]);
const AIR=new T.Mesh(airG,iconM),SEA=new T.Mesh(seaG,iconM);S.add(AIR,SEA);const halo=[0,1].map(()=>glowS('#4fe3f5',1,.4));
// smoke and fire: many separate puffs
const PUFFS=[];for(let i=0;i<60;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#8f8c88',transparent:true,depthWrite:false,opacity:0}));S.add(s);PUFFS.push(s)}
let puffN=0;function smoke(x,y,z,t,n,size,rise,col,op,drift=[-1,0]){for(let i=0;i<n&&puffN<PUFFS.length;i++){const s=PUFFS[puffN++];const life=10,age=((t+i*life/n)%life),k=age/life;s.visible=true;s.material.color.set(col);
 s.position.set(x+(hash(i,2)-.5)*size*.6+drift[0]*k*k*size*5,y+age*rise,z+(hash(i,3)-.5)*size*.6+drift[1]*k*k*size*5);s.scale.setScalar(size*(1+k*5));s.material.opacity=op*ss(0,.08,k)*(1-ss(.5,1,k))}}
const FL=[0,1,2,3,4,5].map(()=>glowS('#ff8a3a',30,.8));
// ---------- ships in the harbour ----------
const SHIPS=[[cargoG,2180,2600,.9],[tugG,900,1240,2.6],[tugG,2500,2050,-.4],[patrolG,3000,1500,2.2]].map(([g,x,z,r])=>{const m=mesh(g,vcM,x,0,z);m.rotation.y=r;return m});
const CRU=mesh(cruiseG,vcM,0,0,0);CRU.visible=false;
const TANK=mesh(tankerG,vcM,0,0,0);const WAR=[0,1,2,3,4,5,6].map(i=>{const m=mesh(i?warG:warG2,vcM,0,0,0);m.visible=false;return m});
const FRT=[0,1,2].map(()=>{const m=mesh(freightG,vcM,0,0,0);m.visible=false;return m});
// ---------- the Malecón ----------
const MAL=[];for(let x=-3900;x<-56;x+=10)MAL.push([x,coastZ(x)]);
{const wl=[],sw=[],rd=[];for(let i=0;i<MAL.length-1;i++){const[a,b]=[MAL[i],MAL[i+1]];const dx=b[0]-a[0],dz=b[1]-a[1],L2=Math.hypot(dx,dz),r=Math.atan2(-dz,dx),nx=-dz/L2,nz=dx/L2,cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2;
  wl.push([cx+nx*1.2,.6,cz+nz*1.2,L2+.6,1.2,.8,r]);sw.push([cx+nx*5,.12,cz+nz*5,L2+.6,.24,7.6,r]);rd.push([cx+nx*16,.08,cz+nz*16,L2+.6,.16,14,r])}
 inst(box,LM('#d8d0c0'),wl);inst(box,LM('#bdb6a8'),sw,null,false);inst(box,LM('#46484b'),rd,null,false)}
const malAt=x=>{const z=coastZ(x),z2=coastZ(x+8);const L2=Math.hypot(8,z2-z);return{z,nx:-(z2-z)/L2,nz:8/L2,dx:8/L2,dz:(z2-z)/L2}};
const malP=(x,o,y=0)=>{const m=malAt(x);return[x+m.nx*o,y,m.z+m.nz*o]};
// street lamps along the promenade: they glow at dusk unless the power is off
const LAMPS=[];{const P=[];for(let x=-1500;x<-80;x+=40){const p=malP(x,9.5);P.push([cyl(.08,.1,5,p[0],2.5,p[2],6),'#3b3e40'],[new T.BoxGeometry(.5,.25,.5).translate(p[0],5.1,p[2]),'#3b3e40']);LAMPS.push([p[0],4.9,p[2]])}mesh(merge(P),vcM,0,0,0)}
const LG=LAMPS.map(p=>{const g=glowS('#ffc070',5,.9);g.position.set(...p);return g});
// NEW: 1950s cars on the coast road, both directions
const CARS=['#5fb7a6','#e8504a','#f2c14e','#7cb0e8','#f4f1e8','#c0558f','#88c057','#2f4f8f'].map((c,i)=>{const m=new T.Mesh(oldCarG(c,i%3?'#f3efe6':c),vcM);m.castShadow=true;S.add(m);return m});
function moveCars(t,x0,x1,on=true){CARS.forEach((m,i)=>{m.visible=on;if(!on)return;const dir=i%2?1:-1,sp=9+hash(i,4)*4,span=x1-x0;let u=((t*sp+hash(i,5)*span)%span+span)%span;const x=dir>0?x0+u:x1-u;const m2=malAt(x),o=dir>0?20:13;m.position.set(x+m2.nx*o,0,m2.z+m2.nz*o);m.rotation.y=Math.atan2(m2.dx*dir,m2.dz*dir)})}
// ---------- the U.S. Embassy on the Malecón ----------
const EX=-3279,EM=malAt(EX),EMB=[EX+EM.nx*95,0,EM.z+EM.nz*95],EMR=Math.atan2(-EM.dz,EM.dx);let FLAG,FLAGP;
{const g=new T.Group();g.position.set(...EMB);g.rotation.y=EMR;S.add(g);const emM=mat({color:'#fff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));float b=fract((wp.y-4.)/3.6);float band=step(.18,b)*step(b,.72)*step(4.6,wp.y)*step(wp.y,26.5);diffuseColor.rgb*=abs(n.y)>.5?vec3(.75):mix(vec3(.92,.91,.88),vec3(.22,.28,.34),band);`);
 mesh(new T.BoxGeometry(64,27,20),emM,0,13.5,0,g);mesh(new T.BoxGeometry(80,4.5,32),LM('#cfcac0'),0,2.25,2,g);mesh(new T.BoxGeometry(66,1,22),LM('#8e9399'),0,27.5,0,g);
 for(let i=-7;i<=7;i++)mesh(new T.BoxGeometry(.5,22,1.2),LM('#e7e3da'),i*4.2,16,-10.4,g);
 mesh(cyl(.12,.15,18,0,9,0,8),LM('#ddd'),-30,0,-24,g);
 const c=document.createElement('canvas');c.width=190;c.height=100;const x=c.getContext('2d');for(let i=0;i<13;i++){x.fillStyle=i%2?'#f4f4f4':'#b22234';x.fillRect(0,i*100/13,190,100/13+.5)}x.fillStyle='#3c3b6e';x.fillRect(0,0,76,54);x.fillStyle='#fff';for(let i=0;i<5;i++)for(let j=0;j<6;j++)x.fillRect(5+j*12,4+i*10,3,3);
 const ft=new T.CanvasTexture(c);ft.colorSpace=T.SRGBColorSpace;FLAG=mesh(new T.PlaneGeometry(3.8,2,10,1),new T.MeshLambertMaterial({map:ft,side:T.DoubleSide}),-28.1,16.9,-24,g);FLAG.castShadow=false;
 palms([[EMB[0]-50,EMB[2]-12],[EMB[0]+48,EMB[2]-14,1.1],[EMB[0]-58,EMB[2]+8,.9],[EMB[0]+60,EMB[2]+6]])}
// ---------- the city ----------
const PP=(()=>{let x=-5200,z=0;while(land(x,z-60)<.5||land(x,z-160)<.5)z+=10;z+=40;return[x,0,z]})();
const RF=(()=>{let best=[3900,3600];for(let a=0;a<40;a++){const x=3300+hash(a,1)*1400,z=3000+hash(a,2)*1400;if(land(x,z)>.5&&land(x+120,z+120)>.5&&land(x-120,z-120)>.5){best=[x,z];break}}return[best[0],0,best[1]]})();
{const fortD=(x,z)=>Math.hypot((x-900)/900,(z-350)/650),list=[];
 for(let bx=-4300;bx<4200;bx+=95)for(let bz=-400;bz<5600;bz+=80){const cx=bx+52+20*Math.sin(bz/900),cz=bz+44;
  const cf=clamp((6200-Math.hypot((cx-600)*.8,cz-2600))/900);if(cf<.5||fortD(cx,cz)<1.15)continue;if(Math.hypot(cx-1350,cz-1060)<420)continue;if(Math.hypot(cx-600,cz-1500)>4700)continue;
  if(Math.hypot(cx-RF[0],cz-RF[2])<230||Math.hypot(cx-PP[0],cz-PP[2])<230)continue;if(Math.hypot(cx-EMB[0],cz-EMB[2])<95||Math.hypot(cx-TP0[0],cz-TP0[2])<110)continue;if(hash(bx*.37,bz*.11)>.93)continue;
  const ved=cx<-1700,old=cx>-1300;
  for(let k=0;k<4;k++){const ox=(k%2?1:-1)*20,oz=(k<2?1:-1)*16,x=cx+ox,z=cz+oz,s=hash(bx+k,bz);
   if(land(x-20,z-18)<.5||land(x+20,z+18)<.5||land(x+20,z-18)<.5||land(x-20,z+18)<.5)continue;if(x<-50&&z<coastZ(x)+42)continue;
   let h=old?7+8*s:8+9*s;if(ved&&hash(bx,bz+k*3)>.94)h=28+40*hash(k,bx);if(!ved&&!old&&hash(bx,bz+k*3)>.985)h=24+14*s;
   list.push([x,h/2,z,34+4*hash(k,bz),h,28+4*hash(bz,k),0])}}
 inst(box,bldM,list,i=>CO.set(['#e3d6bd','#d6bc9c','#ece6d8','#c9a18e','#bfcfc8','#dcc88f','#b4c3cf','#d4b2a8','#efece4'][Math.floor(hash(i,4)*9)]))}
// NEW: the power plant west of the city: turbine hall, boiler house, three striped chimneys, fuel tanks
{const P=[[new T.BoxGeometry(130,26,46).translate(0,13,0),'#c9c4b8'],[new T.BoxGeometry(130,2,46).translate(0,27,0),'#8b5a44'],[new T.BoxGeometry(60,40,40).translate(-20,20,44),'#b9b3a6'],[new T.BoxGeometry(60,2,40).translate(-20,41,44),'#7c7f82']];
 for(let i=0;i<3;i++){const x=-50+i*24;for(let k=0;k<8;k++)P.push([cyl(4.6-k*.25,4.6-(k+1)*.25,12,x,6+k*12,72,16),k%2?'#d33a2c':'#f2efe8'])}
 for(let i=0;i<4;i++)P.push([cyl(14,14,16,40+(i%2)*32,8,60+Math.floor(i/2)*34,24),'#dcd8cf']);mesh(merge(P),vcM,PP[0],0,PP[2])}
const STACK=[0,1,2].map(i=>[PP[0]-50+i*24,100,PP[2]+72]);
// NEW: oil refinery on the south-east shore of the bay: tanks, distillation columns, a flare
{const P=[];for(let i=0;i<10;i++)P.push([cyl(13,13,14,(i%5)*32-64,7,Math.floor(i/5)*34-17,24),'#e2ded5'],[cyl(13.2,13.2,.6,(i%5)*32-64,14.2,Math.floor(i/5)*34-17,24),'#9ea3a6']);
 for(let i=0;i<4;i++)P.push([cyl(2.4,2.6,30+i*6,-40+i*14,15+i*3,46,12),'#a9adb1'],[new T.BoxGeometry(8,1,8).translate(-40+i*14,12,46),'#7c8084']);P.push([cyl(.8,1,46,60,23,50,8),'#7c8084']);mesh(merge(P),vcM,RF[0],0,RF[2])}
const FLARE=glowS('#ffa040',14,.9);FLARE.position.set(RF[0]+60,47,RF[2]+50);
// NEW: Soviet missile site in western Cuba, 1962: erectors with missiles (about 21 m), fuel trucks, tents, in a clearing
const MS=[SCR[0],0,SCR[1]];patch(MS[0],MS[2],1400,0);
const misG=merge([[cyl(.82,.82,18,0,9,0,16),'#dfe3dc'],[new T.ConeGeometry(.82,3.4,16).translate(0,19.7,0),'#c8ccc4'],...[0,1,2,3].map(i=>[new T.BoxGeometry(.08,1.6,1.2).translate(0,.8,.9).rotateY(i*Math.PI/2),'#8d968a'])]);
const ERECT=[];{const trl=merge([[new T.BoxGeometry(3,1,16).translate(0,1.4,0),'#556148'],...[-6,-4,4,6].flatMap(z=>[-1,1].map(s=>[new T.CylinderGeometry(.55,.55,.4,12).rotateZ(Math.PI/2).translate(s*1.5,.55,z),'#1d1d1d'])),[new T.BoxGeometry(2.6,2.4,2.4).translate(0,2.6,7.4),'#4c5741']]);
 for(let i=0;i<4;i++){const x=MS[0]-90+i*60,z=MS[2]+(i%2)*30;const b=mesh(trl,vcM,x,0,z);b.rotation.y=.4;const p=new T.Group();p.position.set(x+Math.sin(.4)*-6,2.2,z+Math.cos(.4)*-6);p.rotation.y=.4;S.add(p);const m=mesh(misG,vcM,0,0,0,p);ERECT.push(p)}
 const tr=merge([[new T.BoxGeometry(2.4,2.2,3).translate(0,1.6,3),'#4f5a44'],[cyl(1.1,1.1,6,0,0,0,12).rotateX(Math.PI/2).translate(0,1.9,-1.5),'#7d846f'],...[-3,0,3].flatMap(z=>[-1,1].map(s=>[new T.CylinderGeometry(.5,.5,.3,10).rotateZ(Math.PI/2).translate(s*1.2,.5,z),'#1d1d1d']))]);
 const TL=[];for(let i=0;i<10;i++)TL.push([MS[0]-140+hash(i,1)*280,0,MS[2]+60+hash(i,2)*80,1,1,1,hash(i,3)*6]);inst(tr,vcM,TL);
 const tent=prism();const TN=[];for(let i=0;i<18;i++)TN.push([MS[0]-200+(i%6)*24+hash(i,4)*6,1.6,MS[2]-90-Math.floor(i/6)*18,6,3.2,8,.3]);inst(tent,LM('#6f7458'),TN);
 const PL=[];for(let i=0;i<220;i++){const a=hash(i,7)*6.283,r=260+hash(i,8)*900;const s=.8+.6*hash(i,9);PL.push([MS[0]+Math.cos(a)*r,0,MS[2]+Math.sin(a)*r,s,s,s,hash(i,6)*6])}inst(oak,vcM,PL)}
// NEW: U-2 spy plane (about 19 m long, 31 m wings), black
const U2=mesh(merge([[cyl(.7,.5,19,0,0,0,12).rotateX(Math.PI/2),'#25272b'],[new T.ConeGeometry(.7,2,12).rotateX(Math.PI/2).translate(0,0,10.4),'#25272b'],[new T.BoxGeometry(31,.25,2.2).translate(0,.2,1),'#2c2f33'],[new T.BoxGeometry(7,.2,1.6).translate(0,.4,-8.6),'#2c2f33'],[new T.BoxGeometry(.25,3.4,2.2).translate(0,1.8,-8.6),'#2c2f33'],[new T.BoxGeometry(.9,.6,2).translate(0,.7,5.5),'#3d4a55']]),vcM,0,0,0);U2.visible=false;
// NEW: stealth fighter jet (about 15.7 m long, 10.7 m wings)
const jetG=(()=>{const w=new T.Shape([[0,4.4],[5.35,-2.2],[5.0,-3.4],[1.4,-2.8],[0,-3.2],[-1.4,-2.8],[-5.0,-3.4],[-5.35,-2.2]].map(([a,b])=>new T.Vector2(a,b)));const wg=new T.ExtrudeGeometry(w,{depth:.25,bevelEnabled:false});wg.rotateX(-Math.PI/2);wg.rotateY(Math.PI);
 const P=[[wg,'#6a7178'],[cyl(.95,.85,13,0,.35,0,10).rotateX(Math.PI/2).scale(1.25,.8,1).translate(0,.35,-.5),'#727980'],[new T.ConeGeometry(.9,3.2,10).rotateX(Math.PI/2).scale(1.2,.7,1).translate(0,.4,7.4),'#727980'],[new T.SphereGeometry(.6,10,8).scale(.9,.6,2.2).translate(0,1.05,3.4),'#c9a24a']];
 for(const s of[-1,1])P.push([new T.BoxGeometry(.15,2.4,2.2).rotateZ(s*.42).translate(s*1.5,1.5,-5.6),'#666d74'],[new T.BoxGeometry(2.6,.15,1.8).translate(s*2.4,.35,-6.4),'#666d74']);return merge(P)})();
const JETS=[0,1,2,3].map(()=>{const m=mesh(jetG,vcM,0,0,0);m.visible=false;return m});const JG=JETS.map(()=>glowS('#ffb066',3,.8));
// ---------- people: crowds on the Malecón, at the embassy, and the landing at the Bay of Pigs ----------
const P1=person('#fff',false);
const CRWD=(()=>{const P=[];for(let i=0;i<260;i++){const x=-1500+hash(i,1)*1300,m=malAt(x),o=3+hash(i,2)*20,mv=hash(i,3)>.5;P.push([x+m.nx*o,0,m.z+m.nz*o,Math.atan2(m.dx,m.dz)+(hash(i,4)>.5?0:Math.PI),mv?1.1:0])}crowd(P1,P,['#e7e2d6','#3d5a80','#c8553d','#e9c46a','#2a9d8f','#f1faee','#6d597a','#f4f1e8']);return crowds[crowds.length-1][0]})();
const EMC=(()=>{const P=[];for(let i=0;i<220;i++){const a=hash(i,6)*3.14+3.3,r=40+hash(i,7)*55;const x=EMB[0]+Math.cos(a)*r*1.4,z=EMB[2]+Math.sin(a)*r*.6-50;P.push([x,0,z,Math.atan2(EMB[0]-x,EMB[2]-z),hash(i,8)>.8?1.1:0])}crowd(P1,P,['#f1faee','#c8553d','#3d5a80','#e9c46a','#e63946','#ffffff']);return crowds[crowds.length-1][0]})();
const BPP=[BPG[0],0,BPG[1]];patch(BPP[0],BPP[2],1600,1);
const BPS=(()=>{const P=[];for(let i=0;i<140;i++)P.push([BPP[0]-160+hash(i,1)*320,.15,BPP[2]-18+hash(i,2)*30,Math.PI+(hash(i,3)-.5),1.1]);crowd(person('#5a6b4a',false),P,['#5a6b4a','#6b7a55','#4f5c40']);return crowds[crowds.length-1][0]})();
const LCS=[];for(let i=0;i<6;i++){const m=mesh(lcG,vcM,BPP[0]-150+i*60,0,BPP[2]+70+hash(i,3)*40);m.rotation.y=Math.PI+.1*(hash(i,4)-.5);LCS.push(m)}
{const P=[[new T.BoxGeometry(40,8,22).translate(0,4,0),'#e9e4d6'],[new T.BoxGeometry(42,1,24).translate(0,8.5,0),'#a3563a'],[new T.BoxGeometry(14,5,.4).translate(0,3,11.2),'#2c3a44'],[cyl(.15,.15,10,26,5,8,6),'#ddd'],[new T.BoxGeometry(6,3,2).translate(-28,1.5,14),'#4d5a45']];mesh(merge(P),vcM,BPP[0]+40,.15,BPP[2]-110);palms([[BPP[0]+10,BPP[2]-90],[BPP[0]+75,BPP[2]-92,1.1],[BPP[0]-20,BPP[2]-120,.9]])}
const BPF=[0,1].map(i=>{const m=mesh(freightG,vcM,BPP[0]-300+i*520,0,BPP[2]+1100);m.rotation.y=1.5;return m});
// red marker for map views
const RING=new T.Mesh(new T.RingGeometry(.72,1,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#ff3b30',transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}));RING.renderOrder=5;S.add(RING);
const DOT=new T.Mesh(new T.CircleGeometry(.28,32).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#ff3b30',fog:false,transparent:true,depthWrite:false}));DOT.renderOrder=5;S.add(DOT);
// ---------- shots: one per line. g = what the camera looks at, d = distance, y = heading (0 = looking north), p = pitch down ----------
const TV0=[TP0[0]-1.5,TP0[1],TP0[2]-1.5];
const VD=Math.atan2(SMK0[0]-TV0[0],-(SMK0[2]-TV0[2])),HD0=Math.atan2(SMK0[0]-TV0[0],SMK0[2]-TV0[2]);
const QC=(back,side,up)=>{const dx=SMK0[0]-TV0[0],dz=SMK0[2]-TV0[2],l=Math.hypot(dx,dz),fx=dx/l,fz=dz/l;return[TV0[0]-fx*back-fz*side,TV0[1]+up,TV0[2]-fz*back+fx*side]};
const MX=-700,MV=malP(MX,5),MH=Math.atan2(malAt(MX).dx,malAt(MX).dz);
const EMV=[EMB[0],14,EMB[2]];
const RD=[ll(-87.6,21.3),ll(-79.0,24.6)];
const LINE=k=>[[KP[0]+260000,0,-270000+k*40000]];
const QL=[ll(-78.6,25.9),ll(-75.5,23.6)];   // drawn quarantine line north-east of Cuba (simplified)
const QD=(()=>{const dx=QL[1][0]-QL[0][0],dz=QL[1][1]-QL[0][1],l=Math.hypot(dx,dz);return[dx/l,dz/l]})(),QN=[QD[1],-QD[0]],Q0=[mix(QL[0][0],QL[1][0],.4),mix(QL[0][1],QL[1][1],.4)];
const QS=(i,o=0)=>[Q0[0]+QD[0]*i*450+QN[0]*o,0,Q0[1]+QD[1]*i*450+QN[1]*o];
const SP={
 a1:{e:'dawn',smk:1,g:[SMK0[0],22,SMK0[2]],cam:[QC(7.5,1.8,2.3),QC(5.8,1.4,2.6)],tv:[TV0,HD0,0],jets:'over'},
 a2:{e:'dawn',g:[900,0,1100],d:[2600,4200],y:[2.55,2.85],p:[.32,.42],smk:1},
 a3:{e:'day',g:[M90[0]+20000,0,M90[2]+30000],d:[400000,340000],y:[-.04,.03],p:[1.1,1.0]},
 a4:{e:'dusk',g:[LHP[0],LHP[1]-6,LHP[2]],d:[150,110],y:[3.6,3.1],p:[.12,.16],lamps:1},
 a5:{e:'day',g:'trav',d:[16,11],y:[MH+2.2,MH+2.6],p:[.12,.1],tv:['mal',MX,1],cars:1,crowd:1},
 b1:{e:'old',g:[-900,0,1600],d:[4200,3000],y:[Math.PI-.1,Math.PI+.12],p:[.28,.22]},
 b2:{e:'old',g:malP(-900,12,3),d:[90,60],y:[MH+2.3,MH+2.9],p:[.25,.18],cars:1,crowd:2},
 b3:{e:'old',g:EMV,d:[260,190],y:[EMR+3.6,EMR+3.3],p:[.2,.16],flag:1,cars:1},
 b4:{e:'old',g:[RF[0],10,RF[2]],d:[420,300],y:[2.2,2.6],p:[.3,.24],flare:1},
 b5:{e:'old',g:'tank',d:[520,400],y:[1.2,.8],p:[.16,.13],tanker:'in'},
 b6:{e:'old',g:EMV,d:[110,80],y:[EMR+3.2,EMR+3.35],p:[.1,.08],flag:'down',cars:1},
 b7:{e:'old',g:[(HAV[0]+MIA[0])/2,0,(HAV[2]+MIA[1])/2+30000],d:[470000,420000],y:[-.06,.02],p:[1.05,.98],route:1},
 c1:{e:'old',g:[BPP[0],0,BPP[2]],d:[320000,60000],y:[.1,.02],p:[1.1,.95]},
 c2:{e:'old',g:[BPP[0],2,BPP[2]+20],d:[420,300],y:[3.0,3.3],p:[.3,.24],bp:1},
 c3:{e:'old',g:[BPP[0],1,BPP[2]],d:[160,120],y:[.2,-.15],p:[.25,.2],bp:2},
 c4:{e:'old',g:[HAV[0]+60000,0,HAV[2]-120000],d:[380000,330000],y:[0,.04],p:[1.12,1.05]},
 c5:{e:'old',g:[BPP[0]+40,4,BPP[2]-100],d:[220,160],y:[.6,.3],p:[.2,.16]},
 c6:{e:'old',g:'frt',d:[480,380],y:[1.3,.9],p:[.15,.12],frt:1},
 c7:{e:'old',g:[CEN[0],0,CEN[1]-60000],d:[340000,390000],y:[.03,-.03],p:[1.0,1.08]},
 d1:{e:'old',g:'u2',d:[90,70],y:[1.1,1.6],p:[.35,.45],u2:1},
 d2:{e:'old',g:[MS[0]-30,8,MS[2]],d:[260,170],y:[2.7,2.3],p:[.28,.2],mis:1},
 d3:{e:'old',g:QS(0),d:[1600,1200],y:[.9,1.2],p:[.22,.18],quar:1},
 d4:{e:'old',g:QS(3),d:[600,420],y:[2.0,2.3],p:[.12,.1],quar:2},
 d5:{e:'old',g:[MS[0]-30,8,MS[2]],d:[190,240],y:[-.8,-.4],p:[.2,.26],mis:2},
 d6:{e:'old',g:'trav',d:[26,32],y:[MH+3.6,MH+3.3],p:[.26,.3],tv:['mal',MX+30,.0,Math.PI],ships:1,cars:1},
 e1:{e:'day',g:[2200,0,2400],d:[2200,1600],y:[.1,-.2],p:[.35,.3]},
 e2:{e:'day',g:[CEN[0],0,CEN[1]-60000],d:[330000,390000],y:[-.03,.03],p:[1.0,1.1]},
 e3:{e:'dusk',g:[-1000,0,1400],d:[2400,1800],y:[Math.PI+.2,Math.PI-.1],p:[.22,.18],dark:[.2,.75]},
 e4:{e:'day',g:EMV,d:[360,260],y:[EMR+2.9,EMR+3.2],p:[.22,.18],cars:1},
 e5:{e:'day',g:[LHP[0],LHP[1]-10,LHP[2]],d:[420,320],y:[2.5,3.0],p:[.18,.14]},
 e6:{e:'day',g:[M90[0],0,M90[2]],d:[340000,300000],y:[-.08,.06],p:[1.0,.95]},
 e7:{e:'day',g:[-500,0,1500],d:[1600,1300],y:[Math.PI+.4,Math.PI+.1],p:[.25,.2]},
 e8:{e:'day',g:[-1800,0,1600],d:[1500,1200],y:[Math.PI-.3,Math.PI-.5],p:[.22,.2],cars:1},
 f1:{e:'day',g:EMV,d:[300,220],y:[EMR+3.5,EMR+3.2],p:[.2,.16],flag:'up',cars:1},
 f2:{e:'day',g:[EMB[0]-28,14,EMB[2]-24],d:[70,50],y:[EMR+3.0,EMR+3.25],p:[.1,.08],flag:'up2'},
 f3:{e:'day',g:[300,0,1500],d:[5200,3800],y:[Math.PI+.25,Math.PI-.05],p:[.35,.3]},
 f4:{e:'day',g:[120,12,-140],d:[420,330],y:[2.1,2.6],p:[.14,.12],cruise:1,cars:1,crowd:1},
 f4b:{e:'day',g:[(HAV[0]+MIA[0])/2,0,(HAV[2]+MIA[1])/2+30000],d:[450000,400000],y:[.05,-.02],p:[1.02,.98],route:2},
 f5:{e:'day',g:[M90[0],0,M90[2]],d:[300000,340000],y:[0,.06],p:[.98,1.02]},
 f6:{e:'dusk',g:[PP[0],40,PP[2]+40],d:[460,340],y:[2.6,2.9],p:[.16,.12],stacks:1},
 g1:{e:'day',g:[HAV[0]+80000,0,HAV[2]-60000],d:[330000,400000],y:[.05,0],p:[1.05,1.15],ven:1},
 g2:{e:'day',g:[-600,8,-1800],d:[700,520],y:[2.4,2.9],p:[.12,.1],tanker:'out'},
 g3:{e:'day',g:[CEN[0]-40000,0,CEN[1]-60000],d:[400000,360000],y:[0,0],p:[1.08,1.02],routes:1},
 g4:{e:'day',g:[-600,8,-4200],d:[900,700],y:[1.5,1.9],p:[.1,.09],tanker:'turn',war:1},
 g5:{e:'day',g:[-400,0,1300],d:[2000,1600],y:[Math.PI-.15,Math.PI+.1],p:[.3,.25]},
 h1:{e:'dusk',g:[PP[0],30,PP[2]+40],d:[600,480],y:[3.2,2.9],p:[.12,.1],stacks:'stop',dark:[.25,.85]},
 h2:{e:'night',g:'trav',d:[18,13],y:[MH+2.4,MH+2.7],p:[.12,.1],tv:['mal',MX,.6],dark:[.85,.9]},
 h3:{e:'night',g:[-900,0,1400],d:[3000,2400],y:[Math.PI+.2,Math.PI-.05],p:[.2,.17],dark:[.75,.95]},
 h4:{e:'dusk',g:[-1200,6,-12000],d:[900,700],y:[2.6,3.0],p:[.08,.07],war:2},
 h5:{e:'night',g:[LHP[0],LHP[1],LHP[2]],d:[200,150],y:[2.8,3.3],p:[.1,.12],dark:[.9,.9]},
 i1:{e:'dawn',g:'jet',d:[70,55],y:[.4,.7],p:[.12,.1],jets:'in'},
 i2:{e:'dawn',g:[SYW[0],10,SYW[2]],d:[700,520],y:[2.5,2.2],p:[.45,.38],strike:1,jets:'run'},
 i3:{e:'dawn',g:[SYW[0],10,SYW[2]],d:[300,240],y:[2.0,1.8],p:[.4,.35],strike:2,icons:1},
 i4:{e:'dawn',g:[900,0,1200],d:[2400,2000],y:[2.7,2.5],p:[.3,.27],strike:3,jets:'out'},
 i5:{e:'dawn',g:[SMK0[0],40,SMK0[2]],cam:[QC(9,-2,2.4),QC(7,-1.6,2.2)],strike:3,tv:[TV0,HD0,0]},
 i6:{e:'day',g:[SYW[0],10,SYW[2]],d:[420,360],y:[1.6,1.9],p:[.35,.3],strike:4},
 i7:{e:'day',g:[SYW[0],10,SYW[2]],d:[420,320],y:[2.8,2.5],p:[.36,.32],strike:4,icons:2},
 j1:{e:'day',g:[400,0,1200],d:[3600,3000],y:[Math.PI-.4,Math.PI-.2],p:[.3,.26],strike:5},
 j2:{e:'day',g:EMV,d:[320,240],y:[EMR+3.6,EMR+3.3],p:[.24,.2],cars:1},
 j3:{e:'day',g:[EMB[0],4,EMB[2]-40],d:[140,100],y:[EMR+2.9,EMR+3.2],p:[.2,.16],emc:1},
 j4:{e:'day',g:[M90[0],0,M90[2]],d:[330000,380000],y:[0,.04],p:[1.1,1.2],board:1},
 j5:{e:'day',g:[M90[0],0,M90[2]],d:[380000,400000],y:[.04,.07],p:[1.2,1.2],board:2},
 j6:{e:'day',g:[KW[0],0,KW[1]-60000],d:[300000,360000],y:[0,.05],p:[1.0,1.05]},
 j7:{e:'day',g:[700,0,900],d:[3000,2600],y:[2.9,2.6],p:[.3,.28],strike:5},
 k1:{e:'day',g:[SYW[0],6,SYW[2]],d:[260,200],y:[2.4,2.1],p:[.35,.32],strike:6,icons:2},
 k2:{e:'day',g:'jetfar',d:[110,80],y:[-.9,-.5],p:[.15,.1],jets:'far'},
 k3:{e:'day',g:[SYW[0],6,SYW[2]],d:[500,420],y:[1.7,2.0],p:[.3,.28],strike:6},
 k4:{e:'dusk',g:'trav',d:[60,40],y:[MH+2.0,MH+2.4],p:[.15,.12],tv:['mal',MX,.8],crowd:1,dark:[.6,.6],lamps:0},
 k5:{e:'dusk',g:[M90[0],0,M90[2]],d:[300000,340000],y:[0,.06],p:[.95,1.0]},
 z1:{e:'dusk',g:malP(-500,10,2),d:[220,160],y:[MH+2.9,MH+3.2],p:[.18,.14],cars:1,crowd:1,dark:[.6,.6]},
 z2:{e:'dusk',g:[LHP[0],LHP[1],LHP[2]],d:[260,200],y:[2.6,3.2],p:[.08,.1],dark:[.6,.6],lamps:1},
 z3:{e:'dawn',g:[SMK0[0],22,SMK0[2]],cam:[QC(40,6,9),QC(7.5,1.8,2.3)],tv:[TV0,HD0,0]}};
const Lid=Object.keys(L);
// traveler spots on the Malecón
function travAt(t,tv,st){if(!tv)return;if(tv[0]=='mal'){const x=tv[1]+(t-st)*tv[2]*1.1,m=malAt(x);moveTraveler(t,x+m.nx*5,0,m.z+m.nz*5,Math.atan2(m.dx,m.dz)+(tv[3]||0),tv[2]);return}moveTraveler(t,tv[0][0],tv[0][1],tv[0][2]+(t-st)*tv[2],tv[1],tv[2])}
const travPos=(t,tv,st)=>{const x=tv[1]+(t-st)*tv[2]*1.1,m=malAt(x);return[x+m.nx*5,1.2,m.z+m.nz*5]};
// moving targets
const u2At=t=>{const k=t-L.d1.start;return[SCR[0]-9000+k*190,19000,SCR[1]-3000]};
const jetAt=(t,j=0)=>{const k=t-L.i1.start;return[1800-j*30+(j%2)*22,600-k*14+j*8,-14000+k*260+j*40]};
const shotCam=(id,u)=>{const s=SP[id],k=u*.3+.7*ss(0,1,u),st=L[id].start,en=L[id].end;const t=mix(st,en+.4,u);let g=s.g=='jetfar'?[M90[0]-6000+(t-st)*240+160,2210,M90[2]+20000-(t-st)*60+60]:s.g=='tank'?[-270+(t-st)*6,14,-1180+(t-st)*14]:s.g=='frt'?[-260+(t-st)*5.5,14,-1150+(t-st)*13]:s.g=='u2'?u2At(t):s.g=='jet'?jetAt(t):s.g=='trav'?travPos(t,s.tv,st):s.g;
 if(s.cam){const c=s.cam[0].map((v,j)=>mix(v,s.cam[1][j],k));return[c,g,Math.hypot(c[0]-g[0],c[1]-g[1],c[2]-g[2])]}
 const d=Math.exp(mix(Math.log(s.d[0]),Math.log(s.d[1]),k)),yw=mix(s.y[0],s.y[1],k),p=mix(s.p[0],s.p[1],k),cp=Math.cos(p);return[[g[0]-d*cp*Math.sin(yw),g[1]+d*Math.sin(p),g[2]+d*cp*Math.cos(yw)],g,d]};
const SH=Lid.map((id,i)=>{const a=shotCam(id,0),b=shotCam(id,1);return[i?L[id].start-.35:0,a[0],a[1],b[0],b[1],id]});
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};window.SHT=SH.map((s,i)=>[s[0],i+1<SH.length?SH[i+1][0]:DUR]);
// ---------- per frame ----------
const off=m=>{m.visible=false};let CAMD=100;
function update(t,i){const id=SH[i][5],s=SP[id],st=L[id].start,en=L[id].end,e=i+1<SH.length?SH[i+1][0]:DUR+.5;pU.tm.value=t;setEnv(s.e);
 const u=clamp((t-SH[i][0])/(e-SH[i][0]));const[cp,g,d]=shotCam(id,u);CAMD=d;C.position.set(...cp);if(C.position.y<1.4)C.position.y=1.4;C.lookAt(...g);
 const h=C.position.y;C.near=clamp(Math.min(h,d)*.004,.08,3000);C.far=Math.max(14000,d*8,h*40);C.fov=s.fov||52;C.updateProjectionMatrix();C.updateMatrixWorld();S.userData.sky.position.copy(C.position);S.userData.sky.scale.setScalar(Math.max(1,C.far/9000));
 S.fog.density=(s.e=='night'?1.1:1.6)/clamp(h*9+d*.8,9000,5e6);
 // things that only some shots show
 [CRU,U2,TANK,...WAR,...FRT,...JETS,AIR,SEA,...JG,...halo,...FL,FLARE,BEAM,LHG].forEach(off);PUFFS.forEach(off);puffN=0;trav_.visible=false;
 moveCars(t,-1600,-60,!!s.cars||s.e=='old');
 NU.dark.value=s.dark?mix(s.dark[0],s.dark[1],ss(st+.4,en,t)):0;
 const lampsOn=s.lamps!==undefined?s.lamps:(s.e=='dusk'||s.e=='night')&&NU.dark.value<.5;LG.forEach(l=>{l.visible=!!lampsOn&&(s.e=='dusk'||s.e=='night')});
 if(s.e=='dusk'||s.e=='night'){BEAM.visible=LHG.visible=true;BEAM.rotation.y=t*.9;LHG.material.opacity=.7}
 travAt(t,s.tv,st);
 updateCrowds(t,1e7);CRWD.visible=!!s.crowd;EMC.visible=!!s.emc;BPS.visible=!!s.bp;LCS.forEach(m=>m.visible=!!s.bp);
 SHIPS[0].position.x=2180+t*.8;SHIPS[1].position.set(900+(t%60)*2.4,0,1240+(t%60)*1.6);
 // flag ripple and height (lowered in 1961, raised in 2015)
 {const pg=FLAG.geometry.attributes.position;for(let q=0;q<pg.count;q++){const uu=pg.getX(q)+1.9;pg.setZ(q,Math.sin(uu*2.2-t*6)*.16*uu/3.8)}pg.needsUpdate=true;
  let fy=16.9;if(s.flag=='down')fy=mix(16.9,1.8,ss(st+1,en-.5,t));if(s.e=='old'&&['c1','c2','c3','c4','d1','d2','d3','d4','d5','d6'].includes(id))fy=1.8;if(s.flag=='up'||s.flag=='up2')fy=mix(1.8,16.9,ss(st+(s.flag=='up'?2:0),en-(s.flag=='up'?0:1),t));
  const lost=['e1','e2','e3','e4','e5','e6','e7','e8'].includes(id)||(s.e=='old'&&id>'b6');FLAG.position.y=fy;FLAG.visible=!lost&&!(['j2','j3','j4','j5','j6','j7','k1','k2','k3','k4','z1','z2','z3'].includes(id)&&false)}
 // tanker: arriving with Soviet oil (1960), leaving empty, turned back at sea (2026)
 if(s.tanker){TANK.visible=true;const k=t-st;if(s.tanker=='in'){TANK.position.set(-270+k*6,0,-1180+k*14);TANK.rotation.y=.405}
  else if(s.tanker=='out'){TANK.position.set(-300-k*3,0,-1500-k*9);TANK.rotation.y=Math.PI+.32}
  else{const a=mix(Math.PI+.15,.2,ss(st+.5,en,t));TANK.rotation.y=a;TANK.position.set(-600+Math.sin(a)*k*4,0,-4200+Math.cos(a)*k*4)}}
 if(s.war){const n=s.war==1?1:2;for(let q=0;q<n;q++){const m=WAR[q];m.visible=true;const k=t-st;if(s.war==1)m.position.set(-300,0,-4000+q*500),m.rotation.y=-1.1;else{m.position.set(-1200+q*900-k*3,0,-12000-q*700);m.rotation.y=-Math.PI/2}}}
 // the 1962 quarantine line: warships in a row, Soviet freighters that stop short of it
 if(s.quar){for(let q=0;q<7;q++){const m=WAR[q],p=QS(q-1);m.visible=true;m.position.set(p[0],0,p[2]);m.rotation.y=Math.atan2(QD[0],QD[1])}
  FRT.forEach((m,q)=>{m.visible=true;const k=ss(st-.5,en,t),o=s.quar==2?mix(1500,700,k)+q*120:2600+q*300-(t-st)*6,p=QS(q*2+.5,o);m.position.set(p[0],0,p[2]);m.rotation.y=Math.atan2(-QN[0],-QN[1])})}
 // missile site: erectors raised (d2) or lowered (d5)
 if(s.mis){const a=s.mis==1?mix(.2,1.45,ss(st,st+4,t)):mix(1.45,0,ss(st+1,en,t));ERECT.forEach(p=>p.children[0].rotation.x=(Math.PI/2-a));}
 if(s.frt){const m=FRT[0],k=t-st;m.visible=true;m.position.set(-260+k*5.5,0,-1150+k*13);m.rotation.y=.405}
 if(s.u2){U2.visible=true;U2.position.set(...u2At(t));U2.rotation.y=Math.PI/2}
 // fighter jets
 if(s.jets){const n=s.jets=='over'?2:4;for(let q=0;q<n;q++){const m=JETS[q];m.visible=true;let p;
   if(s.jets=='over'){const k=t-.5-q*.7;p=[SMK0[0]+(q-.5)*60-180+k*20,300-q*20,SMK0[2]-900+k*230]}
   else if(s.jets=='in')p=jetAt(t,q);else if(s.jets=='run'){const k=t-st;p=[SYW[0]-2600+k*250+q*40,700-q*30,SYW[2]-5200+k*420+q*30]}
   else if(s.jets=='out'){const k=t-st;p=[600+q*40-k*30,900+q*30+k*12,600-k*320-q*40]}else{const k=t-st;p=[M90[0]-6000+k*240+q*160,2200+q*40,M90[2]+20000-k*60+q*60]}
   m.position.set(...p);const dir=s.jets=='out'?Math.PI:s.jets=='far'?Math.PI/2:s.jets=='run'?Math.atan2(250,420):0;m.rotation.set(0,dir,0);JG[q].visible=true;JG[q].position.set(p[0]-Math.sin(dir)*8,p[1]+.4,p[2]-Math.cos(dir)*8);JG[q].scale.setScalar(s.jets=='far'?60:6)}}
 // the strike: warehouses broken, flashes, smoke drifting west
 const sk=s.strike||0;WHM.forEach(([w,b],q)=>{const hit=sk>=2||(sk==1&&t>st+3+q*.6);w.visible=!hit;b.visible=hit});
 if(sk){const big=sk<=3?1:sk==4?.8:sk==5?.6:.35;[-150,-60,60,150].forEach((lx,q)=>{const p=toW(lx,232,0);smoke(p[0],10,p[2],t+q*2.3,sk==5?3:8,sk==5?40:22,sk==5?40:22,'#7f7b76',.6*big)});
  if(sk<=3){FL.forEach((f,q)=>{const lx=[-150,-60,60,150,-100,100][q],p=toW(lx,232,6);f.visible=true;f.position.set(...p);f.scale.setScalar((sk==1?ss(st+3+q*.6,st+3.4+q*.6,t):1)*(26+8*Math.sin(t*9+q))*(sk==3?.6:1));f.material.opacity=.85})}}
 if(s.smk)smoke(SMK0[0],10,SMK0[2],t,8,24,22,'#85817b',.5);
 // icons for the drones the U.S. says were stored there
 if(s.icons){const a=s.icons==1?ss(st+1,st+2,t):.6;[AIR,SEA].forEach((m,q)=>{m.visible=true;const sc=11*a;m.scale.setScalar(Math.max(.001,sc));const[x,,z]=toW(q?60:-60,232);m.position.set(x,62+3*Math.sin(t*1.5+q),z);m.rotation.y=t*.6+q*2;halo[q].visible=true;halo[q].position.copy(m.position);halo[q].scale.setScalar(80*a);halo[q].material.opacity=.4*a})}
 // power station smoke: running, then stopping
 if(s.stacks){const run=s.stacks=='stop'?1-ss(st+1,st+5,t):1;STACK.forEach((p,q)=>smoke(p[0],p[1],p[2],t+q*3,6,14,10,'#cfc8c0',.5*run,[1,.2]))}
 if(s.flare||s.e!='old'){FLARE.visible=CAMD<5000;FLARE.scale.setScalar(12+3*Math.sin(t*11))}
 // Havana marker in map views
 {const sc=d*.022;RING.position.set(HAV[0],30,HAV[2]);DOT.position.set(HAV[0],31,HAV[2]);const pu=.75+.25*Math.sin(t*5);RING.scale.setScalar(sc*pu);DOT.scale.setScalar(sc);const v=ss(15000,40000,d);RING.material.opacity=v*.95;DOT.material.opacity=v;RING.visible=DOT.visible=v>0}
 updateBirds(t,g[0],g[1]+60,g[2]);birds.visible=d<3000&&s.e!='night';
 aimShadows(g[0],Math.max(0,g[1]-20),g[2],clamp(d*.75,40,1400))}
// ---------- overlay ----------
const CH={b1:['PART 1','THE REVOLUTION'],c1:['PART 2','THE BAY OF PIGS'],d1:['PART 3','THIRTEEN DAYS'],e1:['PART 4','THE EMBARGO'],f1:['PART 5','THE THAW'],g1:['PART 6','THE FUEL BLOCKADE'],i1:['PART 7','28 DECEMBER'],j1:['PART 8','TWO VERSIONS'],k1:['PART 9','WHAT WE DON\'T KNOW']};
const w=(id,x,n=0)=>at(id,x,n);
function hud(t){const s=id=>L[id].start-.3;
 if(t<s('b1'))return['HAVANA','DEC 28','',''];
 const Y=[[s('b1'),1959],[w('b6','1960'),1960],[w('b6','1961'),1961],[w('c1','1961'),1961],[w('c6','1962'),1962],[w('d1','1962'),1962],[w('e1','1962'),1962],[s('e2'),1962],[w('e2','1990s'),1990],[w('e4','1996'),1996],[s('f1'),1996],[w('f1','2014'),2014],[w('f2','2015'),2015],[w('f3','2016'),2016],[w('f5','2017'),2017],[w('f6','2020'),2020],[s('g1'),2020],[w('g1','2026'),2026]];
 const v=Math.round(kf(Y,t));let sub=null,sv='';
 if(t>=w('e2','1990s')&&t<w('e4','1996'))return['YEAR','1990s'];
 if(t>=s('d1')&&t<s('e1')){sub='OCTOBER';sv=t<w('d3','twenty')?'14':t<w('d4','two')?'22':t<w('d5','twenty')?'24':'28'}
 if(t>=w('g1','2026')&&t<s('i1')){sub='';sv=t<s('g3')?'JAN 3':t<s('h4')?'2026':'DECEMBER'}
 if(t>=s('i1'))return['YEAR','2026','DEC 28',t<s('j1')?'BEFORE DAWN':'MONDAY'];
 return['YEAR',''+v,sub,sv]}
const TAGS={a1:['STRIKE SITE',()=>[SMK0[0],30,SMK0[2]]],a4:['EL MORRO LIGHTHOUSE',()=>[LHP[0],LHP[1]+2,LHP[2]]],a5:['THE MALECÓN',()=>malP(MX-12,1,1)],
 b3:['U.S. EMBASSY',()=>[EMB[0],28,EMB[2]]],b4:['OIL REFINERY',()=>[RF[0]-30,16,RF[2]]],b5:['OIL TANKER',()=>[TANK.position.x,26,TANK.position.z]],b6:['U.S. FLAG',()=>FLAG.getWorldPosition(new T.Vector3()).toArray()],b7:['MIAMI',()=>[MIA[0],0,MIA[1]]],
 c1:['BAY OF PIGS',()=>[BPP[0],0,BPP[2]]],c5:['MUSEUM AT PLAYA GIRÓN',()=>[BPP[0]+40,10,BPP[2]-110]],c6:['FREIGHTER',()=>[FRT[0].position.x,24,FRT[0].position.z]],c2:['LANDING CRAFT',()=>[LCS[2].position.x,3,LCS[2].position.z]],
 d1:['U-2 SPY PLANE',()=>[U2.position.x,U2.position.y+3,U2.position.z]],d2:['MISSILE ON ERECTOR',()=>[ERECT[1].position.x,14,ERECT[1].position.z]],d3:['QUARANTINE LINE',()=>{const p=QS(1);return[p[0],30,p[2]]}],d4:['SOVIET FREIGHTER',()=>[FRT[1].position.x,24,FRT[1].position.z]],
 e1:['PORT OF HAVANA',()=>[2100,0,2300]],e4:['U.S. INTERESTS SECTION',()=>[EMB[0],28,EMB[2]]],e5:['EL MORRO',()=>[LHP[0],LHP[1],LHP[2]]],
 f2:['FLAG RAISED AGAIN',()=>FLAG.getWorldPosition(new T.Vector3()).toArray()],f4:['CRUISE SHIP',()=>[CRU.position.x,45,CRU.position.z]],f6:['POWER STATION',()=>[PP[0],60,PP[2]]],
 g2:['TANKER',()=>[TANK.position.x,26,TANK.position.z]],g4:['TURNED BACK',()=>[TANK.position.x,26,TANK.position.z]],
 h1:['POWER STATION',()=>[PP[0],60,PP[2]]],h4:['U.S. WARSHIP',()=>[WAR[0].position.x,22,WAR[0].position.z]],
 i1:['F-35',()=>[JETS[0].position.x,JETS[0].position.y+2,JETS[0].position.z]],i2:['NAVAL SHIPYARD',()=>toW(0,70,46)],i3:['WAREHOUSES',()=>toW(0,232,14)],i5:['STRIKE SITE',()=>[SMK0[0],40,SMK0[2]]],
 j2:['U.S. EMBASSY',()=>[EMB[0],28,EMB[2]]],j3:['PROTEST',()=>[EMB[0],3,EMB[2]-60]],j6:['KEY WEST, U.S.',()=>[KW[0],0,KW[1]]],k1:['STRIKE SITE',()=>toW(0,232,10)]};
const CO_={a1:['U.S. STRIKES',' HAVANA'],a2:['67 YEARS',' IN THE MAKING'],a5:['~90 MILES',' TO FLORIDA'],b1:['1 JAN 1959',' BATISTA FLEES'],b2:['REBELS',' TAKE HAVANA'],b4:['TAKEN OVER',' BY THE STATE'],b5:['SOVIET',' OIL'],b6:['1961',' TIES CUT'],b7:['EXILES',' TO MIAMI'],
 c1:['~1,400',' EXILES'],c3:['1,000+',' CAPTURED'],c4:['FAILED',' INVASION'],c6:['~$53 MILLION',' FOOD + MEDICINE'],c7:['CLOSER TO',' MOSCOW'],f4b:['2016',' FLIGHTS RESUME'],i7:['1962 MISSILES,',' 2026 DRONES'],k5:['DEMANDS',' NOT PUBLIC'],d2:['NUCLEAR',' MISSILES'],d3:['NAVAL',' QUARANTINE'],d4:['13',' DAYS'],d5:['MISSILES',' REMOVED'],
 e1:['FEB 1962',' FULL EMBARGO'],e3:['THE',' SPECIAL PERIOD'],e4:['HELMS-BURTON',' 1996'],e5:['UN VOTES',' SINCE 1992'],e7:['U.S.:',' DEMOCRACY'],e8:['CUBA:',' "BLOCKADE"'],
 f1:['DEC 2014',' TIES RESTORED'],f2:['2015',' EMBASSY OPENS'],f3:['FIRST VISIT',' IN 88 YEARS'],f4:['EMBARGO',' STAYS'],f5:['2017',' ROLLED BACK'],f6:['RECORD',' EXODUS'],
 g1:['3 JAN',' MADURO SEIZED'],g2:['VENEZUELAN OIL',' STOPS'],g3:['TARIFFS',' ON SUPPLIERS'],g4:['SHIPS',' TURNED AWAY'],g5:['PRESSURE',' ON HAVANA'],
 h1:['GRID',' COLLAPSES'],h2:['FOOD, MEDICINE',' SHORT'],h3:['TALKS?',' DENIED'],h4:['WARSHIPS',' OFF THE COAST'],h5:['OFFER TO',' MEDIATE'],
 i2:['F-35',' JETS'],i3:['U.S.:',' DRONES'],i4:['U.S.:',' "A SUCCESS"'],i5:['CUBA:',' 1 INJURED'],i6:['EVIDENCE',' NOT PUBLIC'],
 j1:['CUBA:',' "UNJUSTIFIED"'],j2:['CUBA',' CUTS TIES'],j3:['PROTEST +',' CELEBRATION'],j6:['CONGRESS',' WAR POWERS VOTE?'],j7:['TWO',' VERSIONS'],
 k1:['1. THE',' EVIDENCE'],k2:['2. MORE',' STRIKES?'],k3:['3. THE',' DAMAGE'],k4:['4. WHAT',' COMES NEXT'],z2:['~90 MILES',' APART']};
// small helpers drawn on the canvas
function lineW(a,b,al,n=40){const P=[];for(let i=0;i<=n;i++){const k=i/n;P.push([mix(a[0],b[0],k),400+Math.sin(k*Math.PI)*Math.hypot(b[0]-a[0],b[1]-a[1])*.05,mix(a[1],b[1],k)])}line3P(P,al)}
function line3P(pts,a,col=CY){X.globalAlpha=a;X.lineCap='round';const P=pts.map(p=>proj(...p));for(const[cw,cs]of[[10,'rgba(10,20,28,.55)'],[4,col]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();let on=false;for(const q of P){if(!q[2]){on=false;continue}on?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]);on=true}X.stroke()}X.globalAlpha=1}
function card(x,y,head,rows,col,a){if(a<=0)return;X.globalAlpha=a;X.fillStyle='rgba(8,12,22,.66)';X.fillRect(x,y,520,70+rows.length*62);X.fillStyle=col;X.fillRect(x,y,10,70+rows.length*62);tx(head,x+34,y+52,'800 40px BC',col,'left',7);rows.forEach((r,i)=>tx(r,x+34,y+118+i*62,'800 46px BC',WH,'left',8));X.globalAlpha=1}
function votes(a){if(a<=0)return;X.globalAlpha=a;const x=620,y=300,W=680;X.fillStyle='rgba(8,12,22,.66)';X.fillRect(x-30,y-80,W+60,400);tx('UN GENERAL ASSEMBLY, OCT 2026',x,y-24,'800 40px BC',WH,'left',7);
 [['FOR ENDING IT',130,'#4FE3F5'],['AGAINST',17,'#ff6b5a'],['ABSTAINED',25,'#d0d0d0']].forEach(([l,v,c],i)=>{const k=ss(0,1,clamp(a*1.4-i*.2));X.fillStyle=c;X.fillRect(x,y+30+i*95,W*.62*(v/130)*k,58);tx(l,x,y+20+i*95,'800 34px BC',WH,'left',6);tx(''+Math.round(v*k),x+W*.62*(v/130)*k+20,y+76+i*95,'800 52px BC',c,'left',8)});X.globalAlpha=1}
function graphics(t){const i=shotAt(t),id=SH[i][5],s=SP[id];
 // the early years look like old photographs
 const old=fade(t,L.b1.start-.6,L.e1.start-.2,.6,.6);if(old>0){X.globalCompositeOperation='color';X.globalAlpha=old*.55;X.fillStyle='#8a6d4a';X.fillRect(0,0,Wd,Ht);X.globalCompositeOperation='source-over';X.globalAlpha=1}
 const h=hud(t);counter(h[0],h[1],h[2],h[3]);
 for(const k in CH){const a=L[k].start;chapter(CH[k][0],CH[k][1],fade(t,a,a+3.4,.35,.35))}
 if(t<L.b1.start)chapter('','CUBA AND THE U.S.: 67 YEARS',fade(t,L.a4.start+.2,L.a4.end+.6,.4,.4));
 callouts(Object.entries(CO_).filter(([k])=>L[k]).map(([k,v])=>[L[k].start+.2,L[k].end+.3,v[0],v[1]]),t);
 const tg=TAGS[id];if(tg)tag(tg[0],tg[1](),fade(t,L[id].start+.5,L[id].end+.2),150);
 // map lines
 if(s.route){const a=fade(t,L[id].start+.6,L[id].end+.3);if(a>0)lineW([HAV[0],HAV[2]],MIA,a)}
 if(id=='a3'||id=='a5'||id=='z2'){const a=id=='a3'?fade(t,L.a3.start+.4,L.a3.end+.3):0;if(a>0){lineW([CP[0],CP[1]],KP,a);tag('~90 MI',[M90[0],400,M90[2]],a,150)}}
 if(id=='c4'){const a=fade(t,L.c4.start+.5,L.c4.end+.3);if(a>0){tag('FLORIDA',[MIA[0]-80000,0,MIA[1]-100000],a,150);tag('CUBA',[CEN[0],0,CEN[1]+20000],a,150)}}
 if(id=='d2'){const a=fade(t,L.d2.start+4,L.d2.end+.3);if(a>0){X.globalAlpha=a;tx('WASHINGTON WITHIN RANGE',Wd/2,770,'800 52px BC',YE,'center',9);X.globalAlpha=1}}
 if(id=='d3'){const a=fade(t,L.d3.start+.4,L.d3.end+.3);if(a>0)line3P([QS(-3),QS(10)].map(p=>[p[0],30,p[2]]),a,'#ff6b5a')}
 if(id=='c7'){const a=fade(t,L.c7.start+.6,L.c7.end+.3);if(a>0){tag('CUBA',[CEN[0],0,CEN[1]],a,150);X.globalAlpha=a;tx('MOSCOW →',Wd-120,560,'800 60px BC',YE,'right',9);X.globalAlpha=1}}
 if(id=='e2'){const a=fade(t,L.e2.start+.6,L.e2.end+.3);if(a>0){tag('CUBA',[CEN[0],0,CEN[1]],a,150);X.globalAlpha=a;tx('SOVIET OIL →',Wd-120,560,'800 60px BC',YE,'right',9);X.globalAlpha=1}}
 if(id=='e6')votes(fade(t,L.e6.start+.3,L.e6.end+.6,.5,.4));
 if(id=='f5'){const a=fade(t,L.f5.start+.4,L.f5.end+.3);if(a>0){lineW([CP[0],CP[1]],KP,a);tag('SANCTIONS',[M90[0],400,M90[2]],a,150)}}
 if(id=='g1'){const a=fade(t,L.g1.start+1.2,L.g1.end+.3);if(a>0){tag('CUBA',[CEN[0],0,CEN[1]],a,150);X.globalAlpha=a;tx('↓ VENEZUELA',Wd/2,820,'800 60px BC',YE,'center',9);X.globalAlpha=1}}
 if(id=='g3'){const a=fade(t,L.g3.start+.4,L.g3.end+.3);if(a>0){for(const p of[ll(-86,21.4),ll(-79,21.3),ll(-77.5,24.2)]){lineW(p,[HAV[0],HAV[2]],a);const q=proj(p[0],0,p[1]);if(q[2])tx('✕',q[0],q[1]+20,'800 70px BC','#ff6b5a','center',9)}}}
 if(s.board==1){const a=fade(t,L.j4.start+.3,L.j5.end+.4,.4,.4);card(130,300,'CONDEMNED',['UN SECRETARY-GENERAL','MEXICO · BRAZIL','CHINA · RUSSIA'],'#ff6b5a',a);card(1270,300,'QUESTIONED LEGALITY',['EU LEADERS','UK · GERMANY'],'#d0d0d0',ss(L.j5.start,L.j5.start+.5,t)*a)}
 if(s.board==2){const a=fade(t,L.j5.start-.4,L.j5.end+.4,.01,.4);card(130,300,'CONDEMNED',['UN SECRETARY-GENERAL','MEXICO · BRAZIL','CHINA · RUSSIA'],'#ff6b5a',a);card(1270,300,'QUESTIONED LEGALITY',['EU LEADERS','UK · GERMANY'],'#d0d0d0',ss(L.j5.start,L.j5.start+.6,t)*a);card(700,640-160,'SUPPORTED',['ARGENTINA','COLOMBIA'],'#7ee081',ss(w('j5','presidents')-.2,w('j5','presidents')+.4,t)*a)}
 if(id=='z2'){const a=fade(t,L.z2.start+3,DUR+1,.5,.01);if(a>0){X.globalAlpha=a;tx('CUBA',Wd*.25,300,'800 64px BC',WH,'center',9);tx('FLORIDA ↑ ~90 MI',Wd*.72,300,'800 64px BC',YE,'center',9);X.globalAlpha=1}}}
window.thumb=()=>{const t=L.a1.start+3.2;update(t,0);C.fov=50;C.updateProjectionMatrix();R.render(S,C);X.drawImage(R.domElement,0,0);
 const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(.45,'rgba(4,8,20,0)');g.addColorStop(1,'rgba(4,8,20,.85)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);
 tx('CUBA vs. U.S.',960,860,'800 120px BC',WH,'center',22);tx('67 YEARS TO THE STRIKE',960,1000,'800 120px BC',YE,'center',22);return cv.toDataURL('image/jpeg',.94)};
