// ---------- US strike on Cuba, 28 Dec 2026: what happened ----------
// World in metres: x east, z south, origin = mouth of Havana harbour. One map from Natural Earth 1:10m (see make_map.py):
// Florida, the Florida Straits and Cuba at real size. The harbour, castle, shipyard, embassy and city are illustrations at about
// real size; positions are approximate. The strike site is drawn on the east side of the harbour channel (Casablanca), as photo captions say.
const w=(id,x,n=0)=>at(id,x,n);
const LON0=-82.357,LAT0=23.1566,KX=101830,KZ=110700,ll=(lo,la)=>[(lo-LON0)*KX,-(la-LAT0)*KZ];
const GB=[-370966,-735424.38,494588+370966,238735.62+735424.38],LB=[-7000,-6000,16000,16000];
const DIR='../../scenes/cuba-strike-what-happened/';
const [gT,gM,lT,lM]=await Promise.all(['map_g.jpg','map_gm.png','map_l.jpg','map_lm.png'].map(f=>new T.TextureLoader().loadAsync(DIR+f)));
for(const t of[gT,lT])t.colorSpace=T.SRGBColorSpace;for(const t of[gT,gM,lT,lM]){t.anisotropy=8;t.flipY=false;t.needsUpdate=true}
const MK=(()=>{const im=lM.image,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);return{d:x.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height}})();
const land=(x,z)=>{const i=Math.floor((x-LB[0])/LB[2]*MK.w),j=Math.floor((z-LB[1])/LB[3]*MK.h);if(i<0||j<0||i>=MK.w||j>=MK.h)return 0;return MK.d[(j*MK.w+i)*4]/255};
function terr(x,z){return 0}
const CZ={};const coastZ=x=>{const k=Math.round(x/4)*4;if(CZ[k]!==undefined)return CZ[k];let z=-1500;while(z<3000&&land(k,z)<.5)z+=2;return CZ[k]=z};
// key places
const TP0=(()=>{let x=300;while(land(x+12,960)>.5)x+=2;return[x-4,1.6,960]})();   // the traveler's spot on the west quay of the channel
const KP=ll(-82.1294,24.5508),CP=ll(-82.0322,23.1999);   // nearest points of the Florida Keys and of Cuba (about 93 miles apart)
const M90=[(KP[0]+CP[0])/2,0,(KP[1]+CP[1])/2],FLA=ll(-81.2,25.35);
// ---------- look: early morning ----------
sunD.set(.82,.46,.34).normalize();sun.color.set('#ffd2a0');sun.intensity=3.6;R.toneMappingExposure=1.08;
S.children.forEach(o=>{if(o.isHemisphereLight){o.color.set('#b3c6ea');o.groundColor.set('#77705e');o.intensity=1.05}});
S.fog.color.set('#ddd8d4');
{const m=S.userData.sky.material;m.fragmentShader=m.fragmentShader.replace('vec3(.93,.83,.66)','vec3(1.,.80,.64)').replace('vec3(.56,.72,.88)','vec3(.68,.74,.88)').replace('vec3(.20,.42,.74)','vec3(.26,.40,.70)');m.needsUpdate=true;S.userData.sky.renderOrder=-1}
// ---------- the map: one flat ground, colour and land mask from two textures (whole region + Havana close-up) ----------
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
 diffuseColor.rgb=c*.92+gl*vec3(1.,.86,.66)*.55;`,'uniform sampler2D gT,gM,lT,lM;uniform vec4 gb,lb;uniform float tm;uniform vec3 sd;');
groundM.userData.u={gT:{value:gT},gM:{value:gM},lT:{value:lT},lM:{value:lM},gb:{value:new T.Vector4(...GB)},lb:{value:new T.Vector4(...LB)},tm:pU.tm,sd:{value:sunD}};
{const g=new T.PlaneGeometry(6e6,6e6,64,64);g.rotateX(-Math.PI/2);const m=mesh(g,groundM,60000,0,-250000);m.castShadow=false}
// ---------- materials ----------
const stoneY=wallM('.70,.60,.44','.84,.75,.58',['.55','1.1']),rockM=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.55,.50,.44)*(.75+.5*fb(vec2(wp.x+wp.z,wp.y)*.25))*(.85+.3*fb(wp.xz*.9));`);
const conc=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.70,.69,.66)*(.85+.25*fb(wp.xz*.08))*(.92+.1*h21(floor(wp.xz*.25)));`);
const bldM=mat({color:'#ffffff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));float D=length(wp-cameraPosition);
 if(abs(n.y)<.5){float u=abs(n.x)>.5?wp.z:wp.x;vec2 q=vec2(u/3.3,wp.y/3.4);vec2 f=fract(q);float win=step(.3,f.x)*step(f.x,.72)*step(.32,f.y)*step(f.y,.82)*step(2.,wp.y);
  diffuseColor.rgb*=mix(1.,.45,win*(1.-smoothstep(250.,1600.,D)))*(.9+.12*fb(vec2(u,wp.y)*.2));}
 else diffuseColor.rgb*=.82+.12*h21(floor(wp.xz*.4));`);
const steel=LM('#9aa0a6'),yell=LM('#d9a62e'),glassM=LM('#27333f',{emissive:'#0d141b'}),waterM=LM('#2f6f78');
// ---------- El Morro castle and lighthouse on the east point of the harbour mouth ----------
function morro(x,z,rot){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;S.add(g);
 const sh=pts=>new T.Shape(pts.map(([a,b])=>new T.Vector2(a,b)));const up=(geo,y)=>{geo.rotateX(-Math.PI/2);geo.translate(0,y,0);return geo};
 const rk=[];for(let i=0;i<28;i++){const a=i/28*6.283,r=(i%7==0?118:100)+14*Math.sin(a*3+1)+8*hash(i,3);rk.push([Math.cos(a)*r*1.25,Math.sin(a)*r*.8])}
 mesh(up(new T.ExtrudeGeometry(sh(rk),{depth:9,bevelEnabled:true,bevelSize:6,bevelThickness:5,bevelSegments:2}),-5),rockM,0,0,0,g);
 const out=[[-118,8],[-70,-58],[10,-72],[70,-46],[112,-62],[128,-8],[96,46],[30,62],[-40,58],[-96,40]],inn=[[-78,10],[-48,-28],[50,-26],[82,4],[60,30],[-50,32]];
 const s=sh(out);s.holes.push(new T.Path(inn.map(([a,b])=>new T.Vector2(a,b))));
 const wall=mesh(up(new T.ExtrudeGeometry(s,{depth:12,bevelEnabled:false}),4),stoneY,0,0,0,g);
 mesh(up(new T.ShapeGeometry(sh(inn)),9),conc,0,0,0,g);
 const cr=[];for(let i=0;i<out.length;i++){const a=out[i],b=out[(i+1)%out.length],L2=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(L2/4.2),r=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<n;k+=2){const u=(k+.5)/n;cr.push([a[0]+(b[0]-a[0])*u,16.9,-(a[1]+(b[1]-a[1])*u),2.1,1.8,2.4,r])}}
 const ci=new T.InstancedMesh(box,stoneY,cr.length);cr.forEach((c,i)=>put(ci,i,...c));ci.castShadow=ci.receiveShadow=true;g.add(ci);
 // lighthouse at the tip facing the sea
 const LH=new T.Group();LH.position.set(-108,16,-8);g.add(LH);
 mesh(cyl(4.2,5,2.5,0,1.25,0,20),stoneY,0,0,0,LH);mesh(cyl(2.6,3.6,24,0,14.5,0,20),LM('#efe6d6'),0,0,0,LH);mesh(cyl(3.6,3.6,.6,0,26.8,0,20),LM('#5b5f63'),0,0,0,LH);
 mesh(cyl(1.9,1.9,3.2,0,28.7,0,16),LM('#fff2c4',{emissive:'#a08440'}),0,0,0,LH);mesh(new T.SphereGeometry(2.1,16,8,0,6.3,0,1.6),LM('#3f4a52'),0,30.3,0,LH);
 const gl=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffe0a0',blending:T.AdditiveBlending,depthWrite:false,opacity:.6}));gl.position.set(0,28.7,0);gl.scale.setScalar(16);LH.add(gl);
 return{g,top:()=>LH.localToWorld(new T.Vector3(0,30,0))}}
const MOR=morro(305,32,.32);
// La Cabaña: long fortress along the east bank
{const g=new T.Group();g.position.set(660,0,520);g.rotation.y=-.94;S.add(g);const P=[];
 P.push([new T.BoxGeometry(560,14,104).translate(0,4,0),'#c7b28c']);for(const s of[-1,1])P.push([new T.BoxGeometry(48,15,48).rotateY(.78).translate(s*286,4.5,0),'#c7b28c']);
 for(let i=0;i<6;i++)P.push([new T.BoxGeometry(60,8,26).translate(-200+i*80,15,-10),'#d9cfbd'],[new T.BoxGeometry(60,1,28).translate(-200+i*80,19.5,-10),'#a35a3a']);
 const m=mesh(merge(P),vcM,0,0,0,g);mesh(new T.BoxGeometry(560,1.4,104),stoneY,0,11.7,0,g).scale.set(1.002,1,1.02)}
// ---------- the shipyard on the east bank of the channel ----------
const SY0=[1240,1188],SYR=2.40,SYc=Math.cos(SYR),SYs=Math.sin(SYR);const toW=(lx,lz,y=0)=>[SY0[0]+lx*SYc+lz*SYs,y,SY0[1]-lx*SYs+lz*SYc];
const SYG=new T.Group();SYG.position.set(SY0[0],0,SY0[1]);SYG.rotation.y=SYR;S.add(SYG);
function shipG(L,B,H,hullC,sup){const s=new T.Shape();s.moveTo(-B/2,-L/2);s.lineTo(B/2,-L/2);s.lineTo(B/2,L*.28);s.quadraticCurveTo(B/2,L*.44,0,L/2);s.quadraticCurveTo(-B/2,L*.44,-B/2,L*.28);s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:H,bevelEnabled:false,curveSegments:8});g.rotateX(-Math.PI/2);g.rotateY(Math.PI);const P=[[g,hullC],[new T.BoxGeometry(B*1.01,H*.16,L*.74).translate(0,H*.08-.1,-L*.1),'#8e2f25']];
 const dk=new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false,curveSegments:8});dk.rotateX(-Math.PI/2);dk.rotateY(Math.PI);dk.scale(.96,1,.97);P.push([dk.translate(0,H,0),'#8c8f8c']);
 for(const[x,y,z,a,b,c,col]of sup)P.push([new T.BoxGeometry(a,b,c).translate(x,H+y+b/2,z),col]);return merge(P)}
const patrolG=shipG(62,10,5,'#7f878c',[[0,0,-4,8,4,14,'#9aa2a6'],[0,4,-2,6,3,8,'#aab1b4'],[0,7,-1,.6,7,.6,'#5a5f62'],[0,0,16,3,1.5,3,'#6c7276']]);
const cargoG=shipG(140,22,9,'#2d3a48',[[0,0,-52,20,12,16,'#e9e6de'],[0,12,-54,14,4,10,'#e9e6de'],[0,0,-30,20,6,18,'#b5523a'],[0,0,-8,20,6,18,'#3d6e8c'],[0,0,14,20,6,18,'#c69a3a'],[0,0,36,20,6,18,'#6f8a4a']]);
const tugG=shipG(26,8,3.2,'#2e2e30',[[0,0,-2,6,3.5,8,'#d24a2a'],[0,3.5,-3,4,2,5,'#f0f0f0']]);
{const P=[],Lq=440,Dq=300,dw=40,dl=200;   // quay slabs around a flooded dry dock that opens to the channel
 P.push([new T.BoxGeometry((Lq-dw)/2,1.6,Dq).translate(-(Lq+dw)/4,.8,Dq/2-6),'#fff'],[new T.BoxGeometry((Lq-dw)/2,1.6,Dq).translate((Lq+dw)/4,.8,Dq/2-6),'#fff'],[new T.BoxGeometry(dw,1.6,Dq-dl).translate(0,.8,dl+(Dq-dl)/2-6),'#fff']);
 mesh(merge(P),conc,0,0,0,SYG);mesh(new T.BoxGeometry(dw,.2,dl),waterM,0,.35,dl/2-6,SYG);
 const pv=mesh(patrolG,vcM,0,.4,dl/2-10,SYG);
 // gantry crane straddling the dock
 const C2=[];for(const z of[60,74])for(const s of[-1,1])C2.push([new T.BoxGeometry(1.6,44,1.6).translate(s*25,23,z),'#d9a62e']);C2.push([new T.BoxGeometry(60,4,18).translate(0,46,67),'#d9a62e'],[new T.BoxGeometry(8,5,7).translate(-6,41.5,67),'#c45a2a'],[new T.BoxGeometry(.3,18,.3).translate(-6,30,67),'#333'],[new T.BoxGeometry(56,1.2,1.2).translate(0,1.2,60),'#7a6a50'],[new T.BoxGeometry(56,1.2,1.2).translate(0,1.2,74),'#7a6a50']);
 mesh(merge(C2),vcM,0,0,0,SYG);
 // four long warehouses with curved roofs behind the dock
 const WH=[];for(const lx of[-150,-60,60,150]){WH.push([new T.BoxGeometry(32,8,66).translate(lx,4.8,232),'#b9b2a4'],[cyl(16.4,16.4,66,0,0,0,18).rotateX(Math.PI/2).scale(1,.32,1).translate(lx,8.8,232),'#8f979c'],[new T.BoxGeometry(9,6,.4).translate(lx,4,198.8),'#4d5459']);}
 mesh(merge(WH),vcM,0,0,0,SYG);
 // stores: fuel tanks, containers, an office block, small cranes on the quay edge
 const SP=[];for(let i=0;i<5;i++)SP.push([cyl(7,7,9,-185+i*17,6.1,120,18),'#d8d6cf']);SP.push([new T.BoxGeometry(46,14,20).translate(165,8.6,120),'#e3dccb'],[new T.BoxGeometry(46,1,20).translate(165,15.8,120),'#8a4d38']);
 for(let i=0;i<36;i++){const c=['#b5523a','#3d6e8c','#c69a3a','#6f8a4a','#7d7f84'][Math.floor(hash(i,8)*5)];SP.push([new T.BoxGeometry(2.5,2.6,12).translate(-120+(i%9)*3,2.9+Math.floor(i/18)*2.6,40+(Math.floor(i/9)%2)*13),c])}
 for(const lx of[-120,120]){SP.push([new T.BoxGeometry(2,26,2).translate(lx,14.6,8),'#c9922b'],[new T.BoxGeometry(2,2,30).translate(lx,26,-4).rotateX(0),'#c9922b']);}
 const sm=mesh(merge(SP),vcM,0,0,0,SYG)}
const SYW=toW(0,232,10);
const QY=(()=>{const Q=[],P=[];for(let z=640;z<1300;z+=24){let x=-200;while(x<900&&land(x,z)>.5)x+=2;Q.push([x,z])}
 for(let i=0;i<Q.length-1;i++){const[a,b]=[Q[i],Q[i+1]],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),r=Math.atan2(-dz,dx);P.push([(a[0]+b[0])/2-12*dz/l,.7,(a[1]+b[1])/2+12*dx/l,l+1,1.4,26,r]);P.push([(a[0]+b[0])/2-1*dz/l,1.8,(a[1]+b[1])/2+1*dx/l,l+1,.9,.5,r])}
 return inst(box,conc,P)})();
// air and sea drones shown as large glowing icons above the warehouses
const iconM=new T.MeshBasicMaterial({color:'#bff6ff'}),iconM2=new T.MeshBasicMaterial({color:'#4fe3f5',transparent:true,opacity:.35,depthWrite:false});
const airG=(()=>{const s=new T.Shape([[0,1.6],[1.6,-1.0],[.4,-.7],[0,-1.1],[-.4,-.7],[-1.6,-1.0]].map(([a,b])=>new T.Vector2(a,b)));const g=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false});g.rotateX(-Math.PI/2);return merge([[g,'#fff'],[cyl(.1,.1,.5,0,0,0,8).translate(0,.2,-.9),'#fff']])})();
const seaG=merge([[cyl(.35,.35,3,0,0,0,14).rotateX(Math.PI/2),'#fff'],[new T.SphereGeometry(.35,14,8).translate(0,0,1.5),'#fff'],[new T.ConeGeometry(.35,.7,14).rotateX(-Math.PI/2).translate(0,0,-1.85),'#fff'],[new T.BoxGeometry(1.4,.06,.4).translate(0,0,-1.6),'#fff'],[new T.BoxGeometry(.06,1.2,.4).translate(0,0,-1.6),'#fff']]);
const AIR=new T.Mesh(airG,iconM),SEA=new T.Mesh(seaG,iconM);S.add(AIR,SEA);const halo=[0,1].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#4fe3f5',blending:T.AdditiveBlending,depthWrite:false}));S.add(s);return s});
// smoke from the strike site: many separate puffs
const SMK=[];for(let i=0;i<26;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#8f8c88',transparent:true,depthWrite:false,opacity:0}));S.add(s);SMK.push(s)}
// ---------- ships in the harbour and off the coast ----------
const SHIPS=[[cargoG,2180,2600,.9],[cargoG,-1400,-2600,1.35],[tugG,900,1240,2.6],[tugG,2500,2050,-.4],[patrolG,3000,1500,2.2]].map(([g,x,z,r])=>{const m=mesh(g,vcM,x,0,z);m.rotation.y=r;return m});
// ---------- the Malecón: sea wall, promenade and road ----------
const MAL=[];for(let x=-3900;x<-56;x+=10)MAL.push([x,coastZ(x)]);
{const wl=[],sw=[],rd=[];for(let i=0;i<MAL.length-1;i++){const[a,b]=[MAL[i],MAL[i+1]];const dx=b[0]-a[0],dz=b[1]-a[1],L2=Math.hypot(dx,dz),r=Math.atan2(-dz,dx),nx=-dz/L2,nz=dx/L2,cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2;
  wl.push([cx+nx*1.2,.6,cz+nz*1.2,L2+.6,1.2,.8,r]);sw.push([cx+nx*5,.12,cz+nz*5,L2+.6,.24,7.6,r]);rd.push([cx+nx*16,.08,cz+nz*16,L2+.6,.16,14,r])}
 inst(box,LM('#d8d0c0'),wl);inst(box,LM('#bdb6a8'),sw,null,false);inst(box,LM('#46484b'),rd,null,false)}
const malAt=x=>{const z=coastZ(x),z2=coastZ(x+8);const L2=Math.hypot(8,z2-z);return{z,nx:-(z2-z)/L2,nz:8/L2,dx:8/L2,dz:(z2-z)/L2}};
// ---------- the U.S. Embassy on the Malecón (a 1950s office block; drawn simply) ----------
const EX=-3279,EM=malAt(EX),EMB=[EX+EM.nx*95,0,EM.z+EM.nz*95],EMR=Math.atan2(-EM.dz,EM.dx);
{const g=new T.Group();g.position.set(...EMB);g.rotation.y=EMR;S.add(g);const emM=mat({color:'#fff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));float b=fract((wp.y-4.)/3.6);float band=step(.18,b)*step(b,.72)*step(4.6,wp.y)*step(wp.y,26.5);diffuseColor.rgb*=abs(n.y)>.5?vec3(.75):mix(vec3(.92,.91,.88),vec3(.22,.28,.34),band);`);
 mesh(new T.BoxGeometry(64,27,20),emM,0,13.5,0,g);mesh(new T.BoxGeometry(80,4.5,32),LM('#cfcac0'),0,2.25,2,g);mesh(new T.BoxGeometry(66,1,22),LM('#8e9399'),0,27.5,0,g);
 for(let i=-7;i<=7;i++)mesh(new T.BoxGeometry(.5,22,1.2),LM('#e7e3da'),i*4.2,16,-10.4,g);
 const fp=mesh(cyl(.12,.15,18,0,9,0,8),LM('#ddd'),-30,0,-24,g);
 const c=document.createElement('canvas');c.width=190;c.height=100;const x=c.getContext('2d');for(let i=0;i<13;i++){x.fillStyle=i%2?'#f4f4f4':'#b22234';x.fillRect(0,i*100/13,190,100/13+.5)}x.fillStyle='#3c3b6e';x.fillRect(0,0,76,54);x.fillStyle='#fff';for(let i=0;i<5;i++)for(let j=0;j<6;j++)x.fillRect(5+j*12,4+i*10,3,3);
 const ft=new T.CanvasTexture(c);ft.colorSpace=T.SRGBColorSpace;const fg=new T.PlaneGeometry(3.8,2,10,1);const flag=mesh(fg,new T.MeshLambertMaterial({map:ft,side:T.DoubleSide}),-28.1,16.9,-24,g);flag.castShadow=false;S.userData.flag=flag;
 palms([[EMB[0]-50,EMB[2]-12],[EMB[0]+48,EMB[2]-14,1.1],[EMB[0]-58,EMB[2]+8,.9],[EMB[0]+60,EMB[2]+6]])}
// ---------- the city: blocks of houses on a street grid, taller towers in Vedado ----------
{const fortD=(x,z)=>Math.hypot((x-900)/900,(z-350)/650),list=[];
 for(let bx=-4300;bx<4200;bx+=95)for(let bz=-400;bz<5600;bz+=80){const cx=bx+52+20*Math.sin(bz/900),cz=bz+44;
  const cf=clamp((6200-Math.hypot((cx-600)*.8,cz-2600))/900);if(cf<.5||fortD(cx,cz)<1.15)continue;if(Math.hypot(cx-1350,cz-1060)<420)continue;if(Math.hypot(cx-600,cz-1500)>4700)continue;
  if(Math.hypot(cx-EMB[0],cz-EMB[2])<95||Math.hypot(cx-TP0[0],cz-TP0[2])<110)continue;if(hash(bx*.37,bz*.11)>.93)continue;
  const ved=cx<-1700,old=cx>-1300;
  for(let k=0;k<4;k++){const ox=(k%2?1:-1)*20,oz=(k<2?1:-1)*16,x=cx+ox,z=cz+oz,s=hash(bx+k,bz);
   if(land(x-20,z-18)<.5||land(x+20,z+18)<.5||land(x+20,z-18)<.5||land(x-20,z+18)<.5)continue;
   if(x<-50&&z<coastZ(x)+42)continue;
   let h=old?7+8*s:8+9*s;if(ved&&hash(bx,bz+k*3)>.94)h=28+40*hash(k,bx);if(!ved&&!old&&hash(bx,bz+k*3)>.985)h=24+14*s;
   list.push([x,h/2,z,34+4*hash(k,bz),h,28+4*hash(bz,k),0])}}
 inst(box,bldM,list,i=>CO.set(['#e3d6bd','#d6bc9c','#ece6d8','#c9a18e','#bfcfc8','#dcc88f','#b4c3cf','#d4b2a8','#efece4'][Math.floor(hash(i,4)*9)]))}
// people on the promenade: early walkers and fishermen
{const P=[];for(let i=0;i<70;i++){const near=i<40,x=near?-700+hash(i,1)*640:EX-260+hash(i,1)*520,m=malAt(x),o=3+hash(i,2)*4,mv=hash(i,3)>.45;P.push([x+m.nx*o,0,m.z+m.nz*o,Math.atan2(m.dx,m.dz)+(hash(i,4)>.5?0:Math.PI),mv?1.1:0])}
 crowd(person('#fff',false),P,['#e7e2d6','#3d5a80','#c8553d','#e9c46a','#2a9d8f','#f1faee','#6d597a'])}
// red marker on Havana for the map views
const RING=new T.Mesh(new T.RingGeometry(.72,1,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#ff3b30',transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}));RING.renderOrder=5;S.add(RING);
const DOT=new T.Mesh(new T.CircleGeometry(.28,32).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#ff3b30',fog:false,transparent:true,depthWrite:false}));DOT.renderOrder=5;S.add(DOT);
// ---------- camera: target, distance, heading (0 = north, PI = south), pitch (down) ----------
const kFrom=(c,g)=>{const dx=g[0]-c[0],dy=g[1]-c[1],dz=g[2]-c[2],d=Math.hypot(dx,dy,dz);return[...g,d,Math.atan2(dx,-dz),Math.asin(-dy/d)]};
const SMK0=toW(30,232,0);
const VD=(()=>{const dx=SMK0[0]-TP0[0],dz=SMK0[2]-TP0[2],l=Math.hypot(dx,dz);return[dx/l,dz/l]})();
const HV=(()=>{const a=-.05,c=Math.cos(a),q=Math.sin(a);return[VD[0]*c-VD[1]*q,VD[0]*q+VD[1]*c]})();
const C0=[TP0[0]-HV[0]*9.5-HV[1]*1.6,TP0[1]+1.7,TP0[2]-HV[1]*9.5+HV[0]*1.6],HT0=[TP0[0]+HV[0]*900,-46,TP0[2]+HV[1]*900];
const CK=[
 [0,...kFrom(C0,HT0)],
 [2.5,...kFrom([C0[0]+HV[0]*2.4,C0[1]+2.5,C0[2]+HV[1]*2.4],[HT0[0],-40,HT0[2]])],
 [w('cross','90')+.1,M90[0],0,M90[2],330000,Math.PI,.98],
 [L.port.start-.05,M90[0]-3000,0,M90[2]+6000,305000,Math.PI-.03,.97],
 [13.9,700,0,1100,3400,2.75,.58],
 [17.6,SYW[0],10,SYW[2],720,2.5,.55],
 [L.us.start-.2,SYW[0],10,SYW[2],540,2.05,.46],
 [25.2,42000,0,-112000,150000,3.0,.95],
 [L.cuba.start-.3,8000,0,-2000,130000,3.05,.9],
 [34.2,-2000,0,1200,22000,3.0,.62],
 [L.ties.start-.4,EMB[0],15,EMB[2],900,2.95,.38],
 [L.two.start-.3,EMB[0],14,EMB[2],190,2.75,.14],
 [47.9,-2000,0,1400,16000,2.95,.85],
 [DUR+.3,M90[0],0,M90[2],330000,Math.PI,.98]];
const CKl=CK.map(k=>[k[0],[k[1],k[2],k[3],Math.log(k[4]),k[5],k[6]]]);
function cam(t){const v=cr(CKl,1,t);let tx=v[0],ty=v[1],tz=v[2];const ld=v[3];let i=1;while(i<CK.length-1&&t>CK[i][0])i++;const A=CK[i-1],B=CK[i];
 if(Math.abs(Math.log(B[4]/A[4]))>2){const d=Math.exp(ld),wgt=clamp((d-A[4])/(B[4]-A[4]));tx=mix(A[1],B[1],wgt);ty=mix(A[2],B[2],wgt);tz=mix(A[3],B[3],wgt)}
 return{g:[tx,ty,tz],d:Math.exp(ld),yaw:v[4],p:v[5]}}
// ---------- per frame ----------
let CAM;
function update(t){
 CAM=cam(t);const{g,d,yaw,p}=CAM,cp=Math.cos(p);
 C.position.set(g[0]-d*cp*Math.sin(yaw),g[1]+d*Math.sin(p),g[2]+d*cp*Math.cos(yaw));if(C.position.y<1.4)C.position.y=1.4;C.lookAt(g[0],g[1],g[2]);
 const h=C.position.y;C.near=clamp(h*.004,.3,3000);C.far=Math.max(12000,d*8,h*40);C.updateProjectionMatrix();C.updateMatrixWorld();S.userData.sky.position.copy(C.position);S.userData.sky.scale.setScalar(Math.max(1,C.far/9000));
 S.fog.density=1.6/clamp(h*9+d*.8,9000,5e6);
 // the traveler: on the Malecón at the start, then near the embassy
 if(t<9){const k=t*1.0;moveTraveler(t,TP0[0]-1.5,TP0[1],TP0[2]+k*.55-1.5,0.25,.6)}
 else{const m=malAt(EX-48),k=(t-38)*1.05,x=EX-48+m.dx*k;const mm=malAt(x);moveTraveler(t,x+mm.nx*5.2,0,mm.z+mm.nz*5.2,Math.atan2(mm.dx,mm.dz),.9)}
 updateCrowds(t,6000);
 SHIPS[0].position.x=2180+t*.8;SHIPS[2].position.set(900+t*2.4,0,1240+t*1.6);SHIPS[1].position.set(-1400+t*3,0,-2600-t*2.1);
 // flag ripple
 {const f=S.userData.flag,pg=f.geometry.attributes.position;for(let i=0;i<pg.count;i++){const u=pg.getX(i)+1.9;pg.setZ(i,Math.sin(u*2.2-t*6)*.16*u/3.8)}pg.needsUpdate=true}
 // drone icons above the site
 {const a=fade(t,w('drones','drones')-.5,L.us.start+.6,.4,.6);[AIR,SEA].forEach((m,i)=>{m.visible=a>0;const s=11*(a>0?ss(0,1,a):0);m.scale.setScalar(Math.max(.001,s));const[x,,z]=toW(i?60:-60,232);m.position.set(x,62+3*Math.sin(t*1.5+i),z);m.rotation.y=t*.6+i*2;halo[i].position.copy(m.position);halo[i].scale.setScalar(80*s/11);halo[i].material.opacity=.55*a;halo[i].visible=a>0})}
 // smoke: separate puffs, rising and drifting west with the morning wind
 SMK.forEach((s,i)=>{const life=11,age=((t+i*life/SMK.length)%life),k=age/life;s.position.set(SMK0[0]+(hash(i,2)-.5)*16-k*k*120,8+age*26,SMK0[2]+(hash(i,3)-.5)*16+k*30);s.scale.setScalar(22+k*120);s.material.opacity=.55*ss(0,.08,k)*(1-ss(.55,1,k))});
 // Havana marker size follows the camera
 {const sc=d*.022;RING.position.set(400,30,1000);DOT.position.set(400,31,1000);const pu=.75+.25*Math.sin(t*5);RING.scale.setScalar(sc*pu);DOT.scale.setScalar(sc);const v=ss(15000,40000,d);RING.material.opacity=v*.95;DOT.material.opacity=v;RING.visible=DOT.visible=v>0}
 aimShadows(g[0],g[1],g[2],clamp(d*.75,60,1400))}
// ---------- overlay ----------
const l3=(a,b,k,y)=>[[a[0],y,a[1]],[mix(a[0],b[0],k),y,mix(a[1],b[1],k)]];
function graphics(t){
 const n90=w('cross','90');
 if(t<3)counter('MONDAY','DEC 28','BEFORE','DAWN');
 else if(t<n90+.05)counter('OPEN SEA',Math.round(kf([[3,0],[n90+.05,90]],t))+' MI','ABOUT','');
 else counter('TO FLORIDA','~90 MI','DATE','MON 28 DEC');
 callouts([[.15,L.cross.start-.05,'U.S. STRIKES',' CUBA'],[L.cross.start,L.port.start-.05,'FLORIDA',' STRAITS'],[L.port.start,L.drones.start-.05,'PORT OF',' HAVANA'],[L.drones.start,L.us.start-.05,'U.S.',' SAYS'],
  [L.us.start,w('us','the')-.1,'U.S.:',' DRONES, MISSILES'],[w('us','the')-.1,L.cuba.start-.1,'TRUMP:',' A SUCCESS'],
  [L.cuba.start,w('cuba','says')-.1,'CUBA:',' "FALSE"'],[w('cuba','says')-.1,w('cuba','and')-.05,'CUBA:',' NO THREAT'],[w('cuba','and')-.05,L.ties.start-.05,'CUBA SAYS:',' 1 INJURED'],
  [L.ties.start,L.two.start-.05,'CUBA:',' TIES CUT'],[L.two.start,w('two','or')-.05,'U.S.:',' THREAT STOPPED'],[w('two','or')-.05,L.end.start-.05,'CUBA:',' ILLEGAL'],[L.end.start,DUR+1,'90 MILES',' APART']],t);
 // tags
 tag('STRIKE SITE',[SMK0[0],40,SMK0[2]],fade(t,.25,2.6),180,620);
 tag('LA CABAÑA FORT',[660,16,520],fade(t,2.6,3.9),160,620);
 {const k=ss(3,n90+.05,t),a=fade(t,4.9,L.port.start,.25,.3);if(a>0){line3(l3(KP,CP,k,300),a);if(k>.98)tag('~90 MI',[M90[0],300,M90[2]],a,150,640);else tag('FLORIDA KEYS',[KP[0],300,KP[1]],a,150,640)}}
 tag('CUBA',[CP[0]-40000,0,CP[1]+30000],fade(t,w('cross','coast')-.1,L.port.start),140,760);
 tag('PORT OF HAVANA',[2000,0,2300],fade(t,w('port','port'),w('port','military')-.1),170,640);
 tag('NAVAL SHIPYARD',toW(0,70,46),fade(t,w('port','military')-.1,w('drones','f35')-.15),170,640);
 {const a=fade(t,w('drones','destroyed'),w('drones','drones')-.2);if(a>0){const R2=[[-170,196],[170,196],[170,268],[-170,268]].map(([x,z])=>toW(x,z,12));line3(R2,a,true);tag('STRIKE SITE',toW(0,232,14),a,170,640)}}
 tag('AIR DRONES',AIR.position.toArray(),fade(t,w('drones','drones')-.1,w('drones','and')),130,620);
 tag('SEA DRONES',SEA.position.toArray(),fade(t,w('drones','and'),L.us.start+.3),130,620);
 tag('KEY WEST, U.S.',[...(([x,z])=>[x,0,z])(ll(-81.78,24.555))],fade(t,L.us.start+1.2,w('us','warned')),150,700);
 tag('HAVANA',[400,0,1000],fade(t,w('cuba','tells'),w('cuba','reports')),150,700);
 tag('U.S. EMBASSY',[EMB[0],30,EMB[2]],fade(t,w('ties','cutting')-.3,L.two.start+.6),170,640);
 {const a=fade(t,w('end','90')-.6,DUR+1,.3,.01);if(a>0){line3(l3(KP,CP,1,300),a);tag('~90 MI',[M90[0],300,M90[2]],a,150,640)}}}
