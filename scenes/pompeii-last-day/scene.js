// ---------- Pompeii, the last day. Layout in metres: town plateau centred 0,0 at y=20, main street along x at z=0 · Vesuvius crater at -1500,-7500 (1270 m) · coast at x=coastX(z), sea to the west · Herculaneum platform at -4350,-3500 · Stabiae villa near -330,3600 · Misenum headland -14000,-1200 ----------
const hemi=new T.HemisphereLight('#cfe0ff','#7a6a48',.4);S.add(hemi);const BZ=-2.5;
const CR=[-1500,-7500],HER=[-4350,-3500],STB=[-330,3600],MIS=[-14000,-1200],TY=20;
const coastX=z=>-1200-.9*Math.max(0,-z)+.25*Math.max(0,z)+120*Math.sin((z+3500)*.0013)+60*Math.sin((z+3500)*.004);
function terr(x,z){const dc=Math.hypot(x-CR[0],z-CR[1]);let y=10+22*n2(x*.0006+3,z*.0006)+5*n2(x*.004,z*.004);
 const va=Math.atan2(z-CR[1],x-CR[0]),vv=Math.max(0,1-dc/5600);y+=1270*Math.pow(vv,1.6)-170*ss(380,120,dc)+vv*(1-vv)*4*(30*Math.sin(va*37+3*n2(x*.001,z*.001))+14*Math.sin(va*91));
 y+=380*Math.pow(Math.max(0,1-Math.hypot(x-CR[0]+300,z-CR[1]+1500)/2600),1.4)*ss(900,1600,dc); // old Somma ridge to the north
 const pt=ss(600,430,Math.abs(x))*ss(400,270,Math.abs(z));y=mix(y,TY,pt);
 const s=x-coastX(z);y=s>0?mix(y,1.5,ss(180,0,s)):1.5-34*ss(0,-260,s);
 const dh=Math.hypot(x-HER[0],z-HER[1]);y=mix(y,Math.min(y,12),ss(500,300,dh));
 if(((x-300)/68)**2+((z-150)/52)**2<.92)y=TY-6.5;
 return y}
// ground with ash cover and the modern red zone tint
const GU={ash:{value:0},red:{value:0},ashC:{value:new T.Color('#8d857a')}};
const groundM=mat({color:'#fff'},`float D=length(wp-cameraPosition);float nr=1.-smoothstep(60.,600.,D);float big=fb(wp.xz*.004),md=fb(wp.xz*.05),fi=mix(.5,fb(wp.xz*1.7),nr);
 vec3 c=mix(vec3(.24,.33,.12),vec3(.43,.45,.19),big)*(.72+.42*md+.3*(fi-.3));
 float vy=smoothstep(.5,.7,fb(wp.xz*.0016+4.));float rows=step(.45,fract(wp.x*.33))*(1.-smoothstep(120.,600.,D));c=mix(c,vec3(.36,.40,.16)*(.75+.4*rows),vy*.6);
 c=mix(c,vec3(.55,.47,.36),1.-smoothstep(1.6,4.,wp.y));c=mix(c,vec3(.17,.24,.10)*(.8+.4*md),smoothstep(250.,520.,wp.y)*(1.-smoothstep(700.,900.,wp.y))*.7);c=mix(c,vec3(.36,.31,.27)*(.75+.5*md),smoothstep(780.,1080.,wp.y));
 c=mix(c,ashC*(.82+.3*md+.12*fi),ash);
 float dc=length(wp.xz-vec2(-1500.,-7500.));float rz=red*(1.-smoothstep(7300.,7500.,dc));c=mix(c,vec3(.8,.2,.15)*(.7+.5*md),rz*.4);c=mix(c,vec3(.95,.15,.1),red*(1.-smoothstep(25.,60.,abs(dc-7400.))));
 diffuseColor.rgb=c;`,'uniform float ash,red;uniform vec3 ashC;');groundM.userData.u=GU;
{const n=560,size=26000,g=new T.PlaneGeometry(1,1,n,n),p=g.attributes.position;const f=a=>Math.sign(a)*(Math.abs(a)*.12+Math.pow(Math.abs(a),3)*.88)*size;for(let i=0;i<p.count;i++){const x=f(p.getX(i)*2),z=f(-p.getY(i)*2);p.setXYZ(i,x,terr(x,z),z)}g.computeVertexNormals();const me=new T.Mesh(g,groundM);me.receiveShadow=true;me.frustumCulled=false;S.add(me)}
const SEA=sea(0,0,0,120000,120000);const seaDim=new T.Mesh(new T.PlaneGeometry(120000,120000).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#0b0d14',transparent:true,opacity:.6}));seaDim.position.y=.05;S.add(seaDim);
C.far=95000;C.updateProjectionMatrix();
// ---------- the town ----------
const XS=[-350,-280,-210,-140,-70,0,70,140,210,280,350],ZS=[-230,-150,-75,0,75,150,230];
const skipBlock=(x0,z0)=>(x0==-280&&z0<0&&z0>=-150)||(x0>=210&&z0>=75)||(x0==-280&&z0==-230);
const special={'0,-75':'S','-70,0':'N','70,-75':'S'}; // edges kept free for the bakery, the house with the atrium and the house under repair
const HL=[];
for(let i=0;i+1<XS.length;i++)for(let j=0;j+1<ZS.length;j++){const x0=XS[i],x1=XS[i+1],z0=ZS[j],z1=ZS[j+1];if(skipBlock(x0,z0))continue;const sp=special[x0+','+z0];
 const bx0=x0+(i==0?6:4.5),bx1=x1-4.5,bz0=z0+(z0==0?7:4.5),bz1=z1-(z1==0?7:4.5);let k=0;
 for(const side of['N','S']){if(sp==side)continue;let x=bx0;while(x<bx1-4){const a=Math.min(bx1-x,7+hash(i*31+j,k++)*8),d=11+hash(i,j*7+k)*6,h=5.5+hash(j,i*5+k)*3.5;HL.push([x+a/2,side=='N'?bz0+d/2:bz1-d/2,a-.2,h,d,0,side=='N'?-1:1]);x+=a}}
 if(!sp)for(const side of['W','E']){let z=bz0+14;while(z<bz1-17){const a=Math.min(bz1-17-z,7+hash(i*13+j,k++)*7),d=10+hash(i,j*3+k)*5,h=5.5+hash(j,i*9+k)*3;HL.push([side=='W'?bx0+d/2:bx1-d/2,z+a/2,a-.2,h,d,Math.PI/2,side=='W'?-1:1]);z+=a}}}
const PL=['#e8d9b8','#d9b48a','#e9e2d0','#c98f66','#dcc7a0','#b9694a'];
function buildHouses(list){const w=[],lo=[],rf=[],dk=[],rw=[];
 list.forEach(([x,z,a,h,d,r,s,yy],i)=>{const y=yy??terr(x,z);const at2=(u,y2,o,sx,sy,sz)=>[x+Math.cos(r)*u+Math.sin(r)*o*s,y+y2,z-Math.sin(r)*u+Math.cos(r)*o*s,sx,sy,sz,r];
  w.push([x,y+h/2-.3,z,a,h+.6,d,r]);lo.push(at2(0,h*.17,.02,a*1.004,h*.34,d*1.01));rf.push([x,y+h+.9,z,a*1.08,1.9,d*1.2,r]);
  dk.push(at2((hash(i,3)-.5)*a*.4,1.15,d/2+.05,1.2,2.3,.12));if(a>9)dk.push(at2(a*.3,1.25,d/2+.05,2.4,2.5,.12));const n=Math.max(1,Math.floor(a/3.2));for(let k=0;k<n;k++)if(hash(i,k+9)>.35)dk.push(at2((k+.5)/n*a-a/2,h*.74,d/2+.05,.6,.8,.1));
  for(const[u,o,len,rot]of[[0,d/2,a,0],[0,-d/2,a,0],[a/2,0,d,1],[-a/2,0,d,1]]){const rh=h*(.3+.45*hash(i,u*3+o+7));const q=at2(u,rh/2-.3,o*s,rot?.45:len,rh+.6,rot?len:.45);rw.push(q)}});
 const W=inst(box,plaster,w,i=>CO.set(PL[Math.floor(hash(i,4)*6)]));const LO=inst(box,LM('#fff'),lo,i=>CO.set(['#8f3324','#7a2b20','#b5803a','#6e3a2a'][Math.floor(hash(i,5)*4)]));
 const RF=inst(prism(),roofM,rf,i=>CO.set(['#b4583a','#a44d33','#c06a45'][i%3]));const DK=inst(box,dark,dk);const RW=inst(box,plaster,rw,i=>CO.set(PL[Math.floor(hash(Math.floor(i/4),4)*6)]).multiplyScalar(.92));RW.visible=false;
 return{intact:[W,LO,RF,DK],ruin:[RW],roofs:RF}}
const TOWN=buildHouses(HL);
const RC=[];{const m=new T.Matrix4();HL.forEach((h,i)=>{if(Math.hypot(h[0]+130,h[1]-60)<28){TOWN.roofs.getMatrixAt(i,m);RC.push([i,m.clone(),h])}})}
function collapse(k){const m=new T.Matrix4(),q=new T.Matrix4();RC.forEach(([i,m0,h],j)=>{const kk=clamp(k*1.6-j*.15);q.makeRotationZ(.35*kk*(j%2?1:-1));m.copy(m0);m.multiply(q);m.elements[13]-=(h[3]-1.5)*kk;TOWN.roofs.setMatrixAt(i,m)});TOWN.roofs.instanceMatrix.needsUpdate=true}
// streets: paving, kerbs, cart ruts, stepping stones
const paveM=mat({color:'#fff'},`vec2 q=wp.xz*vec2(1.25,1.05);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float D=length(wp-cameraPosition);
 float rut=(1.-smoothstep(.06,.16,abs(abs(wp.z)-.75)))*step(abs(wp.z),3.)*(1.-smoothstep(150.,400.,D));
 diffuseColor.rgb=vec3(.47,.45,.42)*(.78+.3*h21(floor(q)))*mix(1.,mix(.55,1.,smoothstep(.02,.1,e)),1.-smoothstep(30.,140.,D))*(1.-.35*rut);`);
{const P=[];P.push([new T.BoxGeometry(820,.3,9).translate(0,TY+.05,0),'#fff']);for(const z of ZS)if(z)P.push(z==150?[new T.BoxGeometry(610,.3,6).translate(-95,TY+.05,z),'#fff']:[new T.BoxGeometry(800,.3,6).translate(0,TY+.05,z),'#fff']);for(const x of XS)P.push(x>=210?[new T.BoxGeometry(6,.3,325).translate(x,TY+.05,-87.5),'#fff']:[new T.BoxGeometry(6,.3,500).translate(x,TY+.05,0),'#fff']);mesh(merge(P),paveM).receiveShadow=true;
 const K=[];for(const s of[-1,1])K.push([new T.BoxGeometry(820,.55,1.6).translate(0,TY+.27,s*5.6),'#b9ad98']);mesh(merge(K),vcM)}
const STEPS=inst(box,LM('#8f8a80'),XS.flatMap(x=>[-2.2,0,2.2].map(z=>[x+5,TY+.3,z,1.1,.45,.9,0])));
// city wall with towers and gates
{const P=[];const seg=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0);P.push([new T.BoxGeometry(l,9,4).rotateY(-Math.atan2(z1-z0,x1-x0)).translate((x0+x1)/2,TY+4.5,(z0+z1)/2),'#9a8a72'])};
 seg(-412,-252,412,-252);seg(-412,252,412,252);seg(-412,-252,-412,-7);seg(-412,7,-412,252);seg(412,-252,412,-7);seg(412,7,412,252);
 for(let x=-400;x<=400;x+=100)for(const z of[-252,252])P.push([new T.BoxGeometry(9,13,9).translate(x,TY+6.5,z),'#a3937a']);for(const z of[-200,-100,100,200])for(const x of[-412,412])P.push([new T.BoxGeometry(9,13,9).translate(x,TY+6.5,z),'#a3937a']);
 for(const x of[-412,412])P.push([new T.BoxGeometry(6,4,16).translate(x,TY+11,0),'#9a8a72']);const m=mesh(merge(P),vcM);m.castShadow=true}
// the forum, its colonnades and the temple of Jupiter, with Vesuvius behind it
{const P=[[new T.BoxGeometry(62,.4,150).translate(-245,TY+.1,-80),'#d6ccb8']];for(const x of[-273,-217])for(let z=-150;z<=-12;z+=4)P.push([cyl(.38,.45,7,x,TY+3.6,z,10),'#e9e1d0']);for(const x of[-273,-217])P.push([new T.BoxGeometry(1.4,1,140).translate(x,TY+7.5,-81),'#e2d8c4'],[new T.BoxGeometry(6,.5,140).translate(x+(x<-245?-2.6:2.6),TY+8.1,-81),'#a85a3c'],[new T.BoxGeometry(.6,8,140).translate(x+(x<-245?-5.5:5.5),TY+4,-81),'#d9c9a8']);
 const Z0=-162;P.push([new T.BoxGeometry(17,3.2,37).translate(-245,TY+1.6,Z0),'#d8ccb4']);for(let i=0;i<6;i++)P.push([new T.BoxGeometry(12,.3*(6-i),.6).translate(-245,TY+.15*(6-i),Z0+18.8+i*.6),'#d8ccb4']);
 for(let i=0;i<6;i++)for(let j=0;j<3;j++)P.push([cyl(.6,.7,10,-252.5+i*3,TY+3.2+5,Z0+16-j*3.4,12),'#eee6d6']);P.push([new T.BoxGeometry(13,10,22).translate(-245,TY+3.2+5,Z0-6),'#e4dccb'],[new T.BoxGeometry(17,1.4,37).translate(-245,TY+13.9,Z0),'#e4dccb']);
 const tri=new T.Shape();tri.moveTo(-8.6,0);tri.lineTo(8.6,0);tri.lineTo(0,3.8);tri.closePath();P.push([new T.ExtrudeGeometry(tri,{depth:37,bevelEnabled:false}).translate(-245,TY+14.6,Z0-18.5),'#c96a48']);
 P.push([new T.BoxGeometry(2,4,2).translate(-245,TY+2,-60),'#c9c0b0'],[cyl(.4,.5,1.2,-245,TY+4.6,-60,8),'#7a6a4a']);const m=mesh(merge(P),vcM);m.castShadow=true}
// amphitheatre (135 x 104 m), arena sunk 6 m
const AMP=[300,150];{const A=34,B=18;const ring=(r0,y0,r1,y1,c,seg=1)=>{const g=new T.CylinderGeometry(1,1,1,72,seg,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),u=p.getY(i)+.5,r=mix(r0,r1,u),y=mix(y0,y1,u);p.setXYZ(i,(A+r)*Math.cos(a),y,(B+r)*Math.sin(a))}g.computeVertexNormals();return[g,c]};
 const P=[ring(0,-6,0,-3.5,'#b9a98a'),ring(0,-3.5,34,9,'#c8b898',12),ring(34,9,34,0,'#b59f80'),ring(34,0,40,-1,'#a99878')];const ag=new T.CircleGeometry(1,48).rotateX(-Math.PI/2).scale(A,1,B).translate(0,-5.9,0);P.push([ag,'#cdb58e']);
 const m=mesh(merge(P),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),AMP[0],TY,AMP[1]);m.receiveShadow=true;
 const st=[];for(let i=0;i<64;i++){const a=i/64*6.283;st.push([AMP[0]+(A+34.2)*Math.cos(a),TY+4,AMP[1]+(B+34.2)*Math.sin(a),2.6,6.5,.3,-a+Math.PI/2])}inst(box,dark,st)}
// ---------- new models ----------
const millPos=[[18,-15.5],[23,-15.5],[28,-15.5],[33,-15.5]];const MILLS=millPos.map(([x,z])=>mesh(millG,vcM,x,TY,z));
// bakery: courtyard with mills, domed oven, shop front on the main street
{const P=[[new T.BoxGeometry(32,6,.5).translate(25,TY+3,-28),'#d9c4a0'],[new T.BoxGeometry(.5,6,24).translate(9,TY+3,-16),'#d9c4a0'],[new T.BoxGeometry(.5,6,24).translate(41,TY+3,-16),'#d9c4a0'],[new T.BoxGeometry(32,.2,24).translate(25,TY+.1,-16),'#8a8070'],[new T.BoxGeometry(10,4.2,.5).translate(14,TY+2.1,-4.5),'#e3d2b0'],[new T.BoxGeometry(10,4.2,.5).translate(36,TY+2.1,-4.5),'#e3d2b0'],[new T.BoxGeometry(32,1.4,.5).translate(25,TY+5.3,-4.5),'#efe6cf'],[new T.BoxGeometry(6,1,.8).translate(14,TY+.5,-5.4),'#c9b898']];
 const ov=new T.SphereGeometry(2.6,20,10,0,6.283,0,Math.PI/2);P.push([ov.translate(25,TY+1.2,-23),'#a8624a'],[new T.BoxGeometry(6,1.2,6).translate(25,TY+.6,-23),'#9a8a72'],[new T.BoxGeometry(1.2,1,.4).translate(25,TY+1.6,-20.3),'#1a120c'],[new T.BoxGeometry(5,.9,1.4).translate(32,TY+.45,-24),'#8a6a48']);
 for(const x of[9,41])P.push([new T.BoxGeometry(.6,8.5,.6).translate(x,TY+4.2,-4.5),'#e3d2b0']);mesh(merge(P),vcM,0,0,BZ).castShadow=true;
 const loaves=[];for(let i=0;i<14;i++)loaves.push([12+i*.35,TY+1.08,-7.9,.28,.1,.28,0]);inst(new T.CylinderGeometry(.5,.5,1,10),LM('#8a5226'),loaves)}
const ovenSmoke=new T.Group();S.add(ovenSmoke);for(let i=0;i<8;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#d8d2c8',transparent:true,opacity:.45,depthWrite:false}));ovenSmoke.add(s)}
// painted sign and charcoal note as canvas panels
function panel(lines,w,h,bg,ink,font){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);for(let i=0;i<300;i++){x.fillStyle=`rgba(90,70,50,${.04*hash(i,2)})`;x.fillRect(hash(i,3)*c.width,hash(i,4)*c.height,30*hash(i,5),20*hash(i,6))}x.fillStyle=ink;x.textAlign='center';lines.forEach((l,i)=>{x.font=font;x.fillText(l,c.width/2,c.height*(i+1)/(lines.length+.6))});const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t}))}
const SIGN=panel(['AEDILEM · O · V · F'],6,1.1,'#f1e9d6','#a3261c','bold 150px serif');SIGN.position.set(36,TY+3,-6.7);S.add(SIGN);
const NOTE=panel(['XVI K NOV'],3,1.4,'#e9dfc8','#2a2622','italic 170px serif');NOTE.position.set(105,TY+2.1,-7.15);S.add(NOTE);
// the house under repair, with scaffolding, next to the note
{const P=[[new T.BoxGeometry(40,7,.6).translate(105,TY+3.5,-5),'#e5d6b6'],[new T.BoxGeometry(.6,7,20).translate(85,TY+3.5,-15),'#e5d6b6'],[new T.BoxGeometry(.6,7,20).translate(125,TY+3.5,-15),'#e5d6b6'],[new T.BoxGeometry(2,2.3,.2).translate(97,TY+1.15,-4.65),'#2b241d'],[new T.BoxGeometry(40,.5,.9).translate(105,TY+7.2,-5),'#a44d33']];
 for(let i=0;i<7;i++)P.push([cyl(.07,.07,9,113+i*1.9,TY+4.5,-3.6,5),'#8a6a40']);for(let k=1;k<4;k++)P.push([new T.BoxGeometry(12,.1,.7).translate(118.7,TY+k*2.3,-3.6),'#9a7a4a']);for(let i=0;i<10;i++)P.push([new T.BoxGeometry(.4,.35,.6).translate(120+hash(i,1)*5,TY+.2+(i%3)*.35,-2.4),'#c9b08a']);mesh(merge(P),vcM,0,0,-2.5).castShadow=true}
const builders=[[116,TY+2.4,-6.1,0],[121,TY+4.7,-6.1,3.1],[122,TY+.55,-5,2]].map(([x,y,z,r],i)=>{const o=mesh(person(['#b89a6a','#8a6a48','#d9c9a8'][i],false),vcM,x,y,z);o.rotation.y=r;return o});
const painter=mesh(person('#c9a06a',false),vcM,35,TY+.55,-5.6);painter.rotation.y=Math.PI;
// house with an atrium: open roof over a rain pool, columns, garden behind (about 22 x 34 m)
const DOM=[-35,30];{const[x0,z0]=DOM,P=[];const wall=(x,z,a,d,h=6.5)=>P.push([new T.BoxGeometry(a,h,d).translate(x0+x,TY+h/2,z0+z),'#e6d3b0']);
 wall(0,-17,22,.5);wall(0,17,22,.5);wall(-11,0,.5,34);wall(11,0,.5,34);wall(-6.5,-6,9,.4,5);wall(6.5,-6,9,.4,5);wall(-6.5,3,9,.4,5);wall(6.5,3,9,.4,5);P.push([new T.BoxGeometry(1.6,2.6,.6).translate(x0,TY+1.3,z0-17),'#2b241d']);
 const rs=(x,z,a,d,rx,rz)=>P.push([new T.BoxGeometry(a,.35,d).rotateX(rx).rotateZ(rz).translate(x0+x,TY+6.2,z0+z),'#b4583a']);rs(0,-14.5,22,5.4,.32,0);rs(0,-7.5,22,3.2,-.32,0);rs(-8.2,-11,5.8,4.4,0,-.32);rs(8.2,-11,5.8,4.4,0,.32);
 P.push([new T.BoxGeometry(22,.15,15).translate(x0,TY+.08,z0-10),'#d2c6ae'],[new T.BoxGeometry(5.4,.3,3.6).translate(x0,TY+.1,z0-11),'#e6dcc8']);for(const[a,b]of[[-2.9,-12.9],[2.9,-12.9],[-2.9,-9.1],[2.9,-9.1]])P.push([cyl(.22,.26,5.8,x0+a,TY+2.9,z0+b,10),'#efe6d4']);
 for(let i=0;i<10;i++){const a=i/10*6.283;P.push([cyl(.22,.25,4.2,x0+Math.cos(a)*6.5,TY+2.1,z0+10+Math.sin(a)*4.6,10),'#efe6d4'])}P.push([new T.BoxGeometry(22,.15,13).translate(x0,TY+.08,z0+10),'#5a6a32']);for(let i=0;i<9;i++)P.push([new T.SphereGeometry(.6+.3*hash(i,2),8,6).translate(x0-4+hash(i,3)*8,TY+.5,z0+7+hash(i,4)*6),'#3f6a28']);
 rs(0,4.4,22,3,.3,0);rs(0,15.6,22,3,-.3,0);mesh(merge(P),vcM).castShadow=true;
 const wtr=mesh(new T.PlaneGeometry(4.8,3).rotateX(-Math.PI/2),LM('#3d6f86',{emissive:'#0c2430'}),x0,TY+.27,z0-11);wtr.receiveShadow=true;
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#e9e2d2';x.fillRect(0,0,512,512);x.fillStyle='#1d1b19';for(let i=0;i<16;i++)for(let j=0;j<16;j++)if((i+j)%2&&(i<2||i>13||j<2||j>13))x.fillRect(i*32,j*32,32,32);x.strokeStyle='#1d1b19';x.lineWidth=10;x.strokeRect(100,100,312,312);const mo=mesh(new T.PlaneGeometry(9,6).rotateX(-Math.PI/2),new T.MeshLambertMaterial({map:new T.CanvasTexture(c)}),x0,TY+.17,z0-3);mo.position.z=z0-15.2+3.1;mo.scale.set(.9,1,.4)}
// a cart in the street
const CART=mesh(cartG,vcM,-118,TY+.2,.75);CART.rotation.y=Math.PI/2;
// vineyards and farms on the lower slopes
{const v=[];for(let r=0;r<70;r++)for(let k=0;k<90;k++){const x=-1100+k*4+(r%2)*1.5,z=-2050-r*3.2;v.push([x,terr(x,z)+.7,z,.7,1.4,.7,hash(r,k)])}inst(new T.IcosahedronGeometry(.8,0),LM('#3f6626'),v,null,false);
 const st=[];for(let r=0;r<70;r+=1)st.push([-1100+178,terr(-922,-2050-r*3.2)+.9,-2050-r*3.2,360,.05,.05,0]);
 trees(oak,160,-2600,2200,7,320,5200,(x,z)=>Math.hypot(x,z)>520&&Math.hypot(x-HER[0],z-HER[1])>420&&terr(x,z)<500&&!(x>-1150&&x<-700&&z<-1800&&z>-2300));trees(cyp,90,-1600,1800,11,320,3000,(x,z)=>Math.hypot(x,z)>520&&terr(x,z)<400)}
const villas=buildHouses([[-800,-1700,18,6,14,0,1],[-780,-1730,10,7,10,.3,1],[600,-1500,16,6,14,.5,1],[900,-2400,14,6,12,-.4,1],[-1700,-2600,16,6,12,.2,1],[-2300,-1500,12,6,12,0,1]]);
// ---------- Herculaneum: a seaside terrace with boat sheds in its sea wall ----------
const HG=new T.Group();HG.position.set(HER[0],0,HER[1]);S.add(HG);const HTOP=18;
{const P=[[new T.BoxGeometry(286,HTOP+14,420).translate(169,(HTOP-14)/2,0),'#7d7466'],[new T.BoxGeometry(14,5,420).translate(19,HTOP-2.5,0),'#7d7466'],[new T.BoxGeometry(34,1.2,420).translate(-5,.6,0),'#8a7a62']];mesh(merge(P),vcM,0,0,0,HG).receiveShadow=true;
 const sh=new T.Shape([new T.Vector2(-40,0),new T.Vector2(40,0),new T.Vector2(40,HTOP),new T.Vector2(-40,HTOP)]);for(let i=0;i<12;i++){const c=-33+i*6;const h=new T.Path();h.moveTo(c-2,.6);h.lineTo(c-2,4.2);h.absarc(c,4.2,2,Math.PI,0,true);h.lineTo(c+2,.6);h.lineTo(c-2,.6);sh.holes.push(h)}
 const fw=mesh(new T.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:false,curveSegments:10}),grey,12,0,0,HG);fw.rotation.y=-Math.PI/2;
 const vaults=[];for(let i=0;i<12;i++)vaults.push([20,3.1,-33+i*6,13,5.2,4,0]);const V=inst(box,new T.MeshLambertMaterial({color:'#2a241f',side:T.BackSide}),vaults);HG.add(V);S.remove(V)}
const hHouses=buildHouses([...Array(26)].map((_,i)=>{const r=Math.floor(i/6),c=i%6;return[HER[0]+30+r*26,HER[1]-120+c*38+hash(i,2)*6,14+hash(i,3)*8,6+hash(i,4)*3,12,0,r%2?1:-1,HTOP]}));
const boats=[0,1,2].map(i=>{const b=new T.Group();mesh(merge([[new T.BoxGeometry(1.6,.6,6).translate(0,.3,0),'#5a3a22'],[new T.BoxGeometry(1.3,.1,5.6).translate(0,.55,0),'#8a6a40']]),vcM,0,0,0,b);b.position.set(HER[0]-14-i*7,.1,HER[1]-20+i*16);b.rotation.y=.3*i;S.add(b);return b});
const HASH=new T.Mesh(new T.BoxGeometry(320,1,460),mat({color:'#fff'},`diffuseColor.rgb=vec3(.52,.48,.42)*(.7+.5*fb(wp.xz*.08));`));HASH.position.set(HER[0]+140,0,HER[1]);HASH.visible=false;S.add(HASH);
// ---------- Stabiae villa and Misenum ----------
{const P=[[new T.BoxGeometry(110,10,60).translate(0,5,0),'#8f8270']];for(let i=0;i<20;i++)P.push([cyl(.35,.4,4.5,-48+i*5,12.3,-28,10),'#efe6d4']);P.push([new T.BoxGeometry(104,.6,6).translate(0,14.8,-27),'#b4583a']);mesh(merge(P),vcM,STB[0]+40,0,STB[1]).castShadow=true}
const stabV=buildHouses([[STB[0]+20,STB[1]+5,30,6,18,0,-1,10],[STB[0]+60,STB[1]+8,24,7,16,0,-1,10],[STB[0]+40,STB[1]+22,40,6,10,0,1,10]]);
const MG=new T.Group();MG.position.set(MIS[0],0,MIS[1]);S.add(MG);
{const P=[[new T.CylinderGeometry(260,330,60,40).translate(0,10,0),'#6f6658'],[new T.CylinderGeometry(255,262,1.5,40).translate(0,40.75,0),'#5d7a34']];mesh(merge(P),vcM,0,0,0,MG).receiveShadow=true}
const misH=buildHouses([[MIS[0]+60,MIS[1]-40,16,6,12,0,-1,41],[MIS[0]+90,MIS[1]+10,12,7,10,.5,1,41],[MIS[0]+30,MIS[1]+80,20,6,12,0,1,41],[MIS[0]-60,MIS[1]+60,14,6,12,.2,1,41]]);
const PLINY=mesh(person('#efe9dc',true),vcM,MIS[0]+232,41.5,MIS[1]+40);PLINY.rotation.y=Math.atan2(CR[0]-MIS[0],CR[1]-MIS[1]);
const tablet=mesh(new T.BoxGeometry(.32,.02,.24),LM('#c49a5a'),0,0,0);
const moored=[0,1].map(i=>{const b=ship('#e8dcc0');b.position.set(MIS[0]+300+i*40,0,MIS[1]+180+i*30);b.rotation.y=.4;return b});
const fleet=[0,1,2,3].map(i=>ship('#e8dcc0',true));
// ---------- the eruption column: lumpy puffs, a dark trunk that spreads into an umbrella. Also in kit/parts.js as eruptionColumn ----------
const lumpG=(()=>{const g=new T.SphereGeometry(1,22,14),p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.09*Math.sin(v.x*2.6+v.y*1.9)+.06*Math.sin(v.y*3.7-v.z*2.9)+.04*Math.sin(v.z*5.3+v.x*2.2);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}g.computeVertexNormals();return g})();
const colM=new T.MeshLambertMaterial({color:'#fff'});const NC=900;const COL=new T.InstancedMesh(lumpG,colM,NC);COL.frustumCulled=false;S.add(COL);
for(let i=0;i<NC;i++)COL.setColorAt(i,CO.set(i<600?'#6c645c':'#b3aba2').multiplyScalar(.8+.35*hash(i,8)));
const DRIFT=new T.Vector2(.25,1).normalize();
function column(t,H,spread,lean=0){COL.visible=H>10;if(!COL.visible)return;for(let i=0;i<NC;i++){let x,y,z,s;if(i<600){const u=hash(i,1),a=hash(i,2)*6.283,r=(100+u*.06*H)*Math.pow(hash(i,3),.7);y=u*H*.86;const d=u*u*spread*.25;x=CR[0]+Math.cos(a+t*.2)*r+DRIFT.x*d;z=CR[1]+Math.sin(a+t*.2)*r+DRIFT.y*d;s=(220+u*.06*H)*(.45+.85*hash(i,4)*hash(i,9))}
 else{const a=hash(i,2)*6.283,r=spread*Math.sqrt(hash(i,3)),f=r/spread;y=H*(.84+.14*hash(i,5))-f*H*.12;const d=spread*.6*f;x=CR[0]+Math.cos(a)*r*.7+DRIFT.x*(d+spread*.25);z=CR[1]+Math.sin(a)*r*.7+DRIFT.y*(d+spread*.25);s=(.04*H+.12*spread)*(.5+.6*hash(i,4))*(1-.4*f)}
 const w=1+.06*Math.sin(t*.7+i);put(COL,i,x,TY+1100+y-lean*y*y/H,z,s*w,s*w*.85,s*w,hash(i,6)*6)}COL.instanceMatrix.needsUpdate=true}
// pyroclastic surge: low grey clouds racing from the crater toward a target
const NSU=520;const SUR=new T.InstancedMesh(lumpG,new T.MeshLambertMaterial({color:'#fff'}),NSU);SUR.frustumCulled=false;S.add(SUR);for(let i=0;i<NSU;i++)SUR.setColorAt(i,CO.set('#8a8278').multiplyScalar(.75+.4*hash(i,3)));
function surge(to,p,width,on){SUR.visible=on&&p>0;if(!SUR.visible)return;const dx=to[0]-CR[0],dz=to[1]-CR[1],L0=Math.hypot(dx,dz),nx=-dz/L0,nz=dx/L0;for(let i=0;i<NSU;i++){const u=Math.pow(hash(i,1),.55)*p,o=(hash(i,2)-.5)*width*(.4+.8*u);const x=CR[0]+dx*u+nx*o,z=CR[1]+dz*u+nz*o;const fr=1-clamp((p-u)/.25);const s=(50+150*u)*(.5+.7*hash(i,4))*(.7+.5*fr);put(SUR,i,x,terr(x,z)+s*.45+hash(i,5)*120*(1-fr),z,s,s*.75,s,hash(i,6)*6)}SUR.instanceMatrix.needsUpdate=true}
const glow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff7a2a',blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));glow.position.set(CR[0],TY+1150,CR[1]);glow.scale.setScalar(5000);S.add(glow);
// rising pumice inside the walls
const pumU={gr:{value:0},grass:{value:0}};const pumM=mat({color:'#fff'},`float g=fb(wp.xz*5.),p=h21(floor(wp.xz*11.));float D=length(wp-cameraPosition);vec3 c=mix(vec3(.82,.78,.70),vec3(.52,.51,.49),gr)*(.72+.35*g+.18*p*(1.-smoothstep(10.,60.,D)));
 vec3 gc=mix(vec3(.25,.35,.13),vec3(.44,.47,.2),fb(wp.xz*.02))*(.75+.4*fb(wp.xz*.4));diffuseColor.rgb=mix(c,gc,grass);`,'uniform float gr,grass;');pumM.userData.u=pumU;
const PUM=new T.Mesh(new T.PlaneGeometry(836,516,1,1).rotateX(-Math.PI/2),pumM);PUM.receiveShadow=true;S.add(PUM);
// falling pumice around the camera (pure function of t)
const NP=7000,pp=new Float32Array(NP*3);for(let i=0;i<NP*3;i++)pp[i]=hash(i,17);const fallU={tm:pU.tm,on:{value:0},col:{value:new T.Color('#d8d0c0')}};
const FALL=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(pp,3)),new T.ShaderMaterial({uniforms:fallU,transparent:true,depthWrite:false,
 vertexShader:`uniform float tm;varying float a;void main(){vec3 b=position*vec3(60.,36.,60.);vec3 c=cameraPosition;vec3 q=b-vec3(0.,tm*6.5+position.x*3.,0.);q=mod(q-c+vec3(30.,18.,30.),vec3(60.,36.,60.))+c-vec3(30.,18.,30.);vec4 mv=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;float d=-mv.z;gl_PointSize=clamp(90./d,1.,9.);a=clamp(1.-d/32.,0.,1.);}`,
 fragmentShader:`uniform float on;uniform vec3 col;varying float a;void main(){vec2 p=gl_PointCoord-.5;if(dot(p,p)>.25)discard;gl_FragColor=vec4(col,a*on);}`}));FALL.frustumCulled=false;S.add(FALL);
// ---------- people ----------
const TUN=['#e3d4b0','#c9a86a','#b5794a','#d8c39a','#8a5a3a','#efe6cf','#9a3a2a','#6a7a4a'];
const mkCrowd=(list,cols)=>{crowd(person('#fff',true),list,cols);return crowds[crowds.length-1][0]};
const streetW=walkers(70,-330,330,-3,3,21,()=>TY).map((p,i)=>{p[3]=hash(i,4)>.5?Math.PI/2:-Math.PI/2;return p});const CW1=mkCrowd(streetW,TUN);
const lookW=walkers(60,-120,120,-3.4,3.4,31,()=>TY).map(p=>{p[3]=Math.atan2(CR[0]-p[0],CR[1]-p[2])+(hash(p[0],2)-.5)*.6;p[4]=0;return p});const CW2=mkCrowd(lookW,TUN);
const fleeW=walkers(110,-330,330,-3,3,41,()=>TY).map(p=>{p[3]=Math.PI/2+(hash(p[0],3)-.5)*.2;p[4]=1;return p});const CW3=mkCrowd(fleeW,TUN);
const topW=walkers(14,-220,120,-3,3,51,()=>TY+2.6).map(p=>{p[3]=Math.PI/2;p[4]=1;return p});const CW4=mkCrowd(topW,['#6a5f52','#7a6a58','#5a5048']);
const touW=[...walkers(70,-330,330,-3,3,61,()=>TY),...walkers(60,-272,-218,-140,-14,62,()=>TY+.3)];const CW5=mkCrowd(touW,['#2a5fa8','#d43a3a','#f2f2f2','#2e8b57','#f0b030','#555555','#e07aa0']);
const herW=walkers(40,HER[0]-20,HER[0]-8,HER[1]-60,HER[1]+60,71,()=>1.3).map(p=>{p[3]=-Math.PI/2+(hash(p[2],1)-.5);p[4]=0;return p});const CW6=mkCrowd(herW,TUN);
const CWS=[CW1,CW2,CW3,CW4,CW5,CW6];
const lamps=[];for(let i=0;i<14;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffb050',blending:T.AdditiveBlending,depthWrite:false,transparent:true}));s.scale.setScalar(1.6);S.add(s);lamps.push(s)}
// people at Stabiae with pillows tied on their heads
const pillowP=[0,1,2,3,4].map(i=>{const g=new T.Group();mesh(person(TUN[i],true),vcM,0,0,0,g);mesh(new T.BoxGeometry(.55,.18,.45),LM('#e9e0cc'),0,1.95,0,g);g.position.set(STB[0]+65+i*4,1.5,STB[1]-38+hash(i,2)*4);g.rotation.y=-.3+hash(i,3)*.6;S.add(g);return g});
// diggers of 1748 and spoil heaps
const diggers=[0,1,2,3].map(i=>{const o=mesh(person(['#5a4a3a','#7a5a3a','#3a3a4a','#8a7a5a'][i],false),vcM,-30+i*5,TY+2.5,-6+hash(i,2)*3);o.rotation.set(-.4,i*1.3,0);return o});
const heaps=inst(new T.SphereGeometry(1,10,6).scale(1,.45,1),LM('#6a5a46'),[[-40,TY+2.5,-14,6,6,6],[-20,TY+2.5,-16,5,5,5],[10,TY+2.5,12,7,7,7]]);
// plaster casts in a glass case (simplified, respectful shapes)
const plasterC='#d3cdc2';const body=(x,z,ry,curl,sc=1)=>{const P=[[new T.CapsuleGeometry(.2,.75,4,10).rotateZ(Math.PI/2).translate(0,.24,0),plasterC],[new T.SphereGeometry(.14,12,10).translate(.62,.3,0),plasterC],[new T.CapsuleGeometry(.09,.5,4,8).rotateZ(Math.PI/2-curl).translate(-.55,.2,.12),plasterC],[new T.CapsuleGeometry(.09,.5,4,8).rotateZ(Math.PI/2-curl*1.3).translate(-.5,.22,-.12),plasterC],[new T.CapsuleGeometry(.07,.42,4,8).rotateY(curl).translate(.35,.36,.15),plasterC]];const g=merge(P);g.scale(sc,sc,sc);g.rotateY(ry);g.translate(x,0,z);return g};
const CASE=new T.Group();S.add(CASE);CASE.position.set(-245,TY+.3,-40);
{mesh(new T.BoxGeometry(9,.8,4),LM('#6a625a'),0,.4,0,CASE);const m=mesh(merge([[body(-2.6,0,.2,.9),''],[body(-2.4,.35,-.1,1.1,.55),''],[body(.4,-.2,2.9,.7),''],[body(.9,.3,3.4,.9),''],[body(3,0,.6,1.2),'']].map(([g])=>[g,plasterC])),LM(plasterC),0,.8,0,CASE);
 const gl=mesh(new T.BoxGeometry(9.2,2.4,4.2),new T.MeshLambertMaterial({color:'#cfe6ee',transparent:true,opacity:.16,depthWrite:false}),0,2,0,CASE);gl.castShadow=false;
 for(const[x,z]of[[-4.6,-2.1],[4.6,-2.1],[-4.6,2.1],[4.6,2.1]])mesh(new T.BoxGeometry(.08,2.4,.08),LM('#3a3a3a'),x,2,z,CASE);mesh(new T.BoxGeometry(9.2,.08,4.2),LM('#3a3a3a'),0,3.2,0,CASE)}
// modern towns on the slopes (visible in the present day)
const modern=[];for(let i=0;i<5200&&modern.length<2600;i++){const x=-7000+hash(i,81)*9500,z=-9000+hash(i,82)*12500;const dc=Math.hypot(x-CR[0],z-CR[1]);if(dc<2300||x<coastX(z)+60||Math.abs(x)<700&&Math.abs(z)<500)continue;const y=terr(x,z);if(y>650)continue;const h=6+hash(i,83)*16;modern.push([x,y+h/2-1,z,14+hash(i,84)*16,h,12+hash(i,85)*14,hash(i,86)*3])}
const MOD=inst(box,LM('#fff'),modern,i=>CO.set(['#e8e2d6','#d9c7a8','#c98f6e','#efeae0','#bfb6a8'][i%5]),false);
// ---------- environment presets ----------
const ENV={morning:{sun:[.75,.3,.45],si:3.8,sc:'#ffd9a8',hi:.75,hc:'#cfe0ff',ex:1.0,fog:.00004,fc:'#d9c9b0',sky:1},
 day:{sun:[.4,.7,.5],si:4.0,sc:'#fff2dc',hi:.8,hc:'#cfe0ff',ex:1.0,fog:.00003,fc:'#c3d2e2',sky:1},
 hazy:{sun:[.5,.45,.6],si:2.6,sc:'#ffc890',hi:.75,hc:'#e0cdb0',ex:1.0,fog:.00004,fc:'#b8a890',sky:1},
 dark:{sun:[.3,.6,.5],si:.9,sc:'#ffb070',hi:1.25,hc:'#c8b49a',ex:1.15,fog:.006,fc:'#5a4a3c',sky:0,bg:'#4a3c30'},
 night:{sun:[-.4,.5,.6],si:.9,sc:'#ff8a4a',hi:.75,hc:'#7a86b0',ex:1.1,fog:.00004,fc:'#1c1a24',sky:0,bg:'#14131c'},
 nightTown:{sun:[-.4,.5,.6],si:.7,sc:'#ff8a4a',hi:1.1,hc:'#8a7a70',ex:1.2,fog:.007,fc:'#2a2420',sky:0,bg:'#221c18'},
 dawn:{sun:[.6,.25,.5],si:1.3,sc:'#d89a6a',hi:1.15,hc:'#b8a690',ex:1.15,fog:.0045,fc:'#7a6a58',sky:0,bg:'#6a5a4a'},
 dawnWide:{sun:[.6,.25,.5],si:1.4,sc:'#d89a6a',hi:1.1,hc:'#b8a690',ex:1.15,fog:.0003,fc:'#7a6a58',sky:0,bg:'#6a5a4a'},
 greyWide:{sun:[.4,.6,.5],si:1.5,sc:'#d8ccc0',hi:1.1,hc:'#c0b8b0',ex:1.05,fog:.00006,fc:'#8a847c',sky:0,bg:'#8a847c'},
 grey:{sun:[.4,.6,.5],si:1.4,sc:'#d8ccc0',hi:1.1,hc:'#c0b8b0',ex:1.05,fog:.0011,fc:'#8a847c',sky:0,bg:'#8a847c'},
 dusk:{sun:[-.6,.15,.5],si:2.8,sc:'#ffb070',hi:.65,hc:'#e0b0a0',ex:.95,fog:.00003,fc:'#e2b28c',sky:1}};
function setEnv(k){const e=ENV[k];FOG.set(e.fc);S.userData.sky.visible=!!e.sky;S.background=e.sky?null:new T.Color(e.bg);sunD.set(...e.sun).normalize();sun.intensity=e.si;sun.color.set(e.sc);hemi.intensity=e.hi*.5;hemi.color.set(e.hc);R.toneMappingExposure=e.ex;S.fog.density=e.fog;S.fog.color.set(e.fc);seaDim.visible=!e.sky;seaDim.material.color.set(e.fc).multiplyScalar(.6);
 colM.emissive.set(k=='night'||k=='nightTown'?'#4a1c08':k=='dark'||k=='dawn'?'#1a120c':'#2a2622')}
// ---------- story clock and pumice depth ----------
// clock in hours from midnight of day 1; pumice falls about 0.15 m per hour from 13:30 and stops at 2.8 m
const Lid=Object.keys(L);
const CLK=()=>[[L.a1.start,8],[L.b10.end,12.6],[at('c1','one'),13],[L.d1.start,13.5],[L.d3.start,15.5],[L.d7.start,20],[L.d9.end,23.2],[L.e5.end,24.6],[L.f8.end,29.6],[L.g1.start,30.0],[L.g3.start,31.1],[at('g5','28'),32.17]];
let CK_=null;const clock=t=>{CK_=CK_||CLK();return kf(CK_,t)};
const depth=t=>Math.min(2.8,Math.max(0,.15*(clock(t)-13.5)));
const hm=h=>{const d=Math.floor(h/24),q=h-24*d;const H=Math.floor(q),M=Math.floor((q-H)*60/5)*5;return String(H).padStart(2,'0')+':'+String(M).padStart(2,'0')+(d?'  DAY 2':'  DAY 1')};
// column height (m) and umbrella radius over the story
const colH=t=>t<at('c1','explodes')?0:kf([[at('c1','explodes'),300],[L.c2.end,15000],[L.c4.start,30000],[L.f1.start,32000],[L.f2.start,24000],[L.g5.end,26000],[L.g6.start,6000],[L.g7.start,0]],t);
const colS=t=>kf([[at('c1','explodes'),200],[L.c2.end,3500],[L.c5.start,11000],[L.f1.start,16000],[L.g5.end,22000]],t);
// ---------- shots ----------
const P3=(x,z,dy=0)=>[x,terr(x,z)+dy,z],T3=(x,z,dy=0)=>[x,TY+dy,z],H3=(x,z,dy)=>[HER[0]+x,dy,HER[1]+z],M3=(x,z,dy)=>[MIS[0]+x,dy,MIS[1]+z];
const CRT=[CR[0],1300,CR[1]],COLUMN=(h)=>[CR[0],TY+1100+h,CR[1]+3000];
const SP={
a1:['morning',T3(-139.6,44,2.0),T3(-142,-60,9),T3(-139.6,36,2.2),T3(-146,-60,14)],
a2:['morning',T3(14,3.6,3.2),T3(28,-13,1.2),T3(19,3.6,2.8),T3(33,-9,2.2)],
a3:['morning',T3(120,60,25),T3(-200,-200,20),T3(60,40,90),[-900,400,-5000]],
a4:['morning',[600,500,900],[-200,0,-500],[300,700,700],[-700,300,-4000]],
a5:['morning',[500,160,700],[-300,0,-300],[300,240,600],[-1500,700,-7500]],
b1:['day',[2600,2200,4200],[-1200,0,-2500],[2200,1900,3700],[-1200,0,-2800]],
b2:['day',T3(-104,3.5,2),T3(-75,0,.3),T3(-98,3.5,2),T3(-64,0,.3)],
b2b:['day',T3(-108,-3.4,2.2),T3(-118,.6,.8),T3(-112,-3.2,2.1),T3(-120,.6,.8)],
b3:['day',T3(250,0,30),T3(-100,0,5),T3(60,0,24),T3(-260,-60,8)],
b3b:['day',T3(DOM[0]+1,DOM[1]-19,19),T3(DOM[0],DOM[1]-11,0),T3(DOM[0]+.5,DOM[1]-16,16),T3(DOM[0],DOM[1]-11,0)],
b4:['day',T3(-245,-75,3.5),T3(-245,-160,12),T3(-245,-95,4),T3(-245,-160,16)],
b5:['day',P3(-860,-1900,9),P3(-960,-2150,1),P3(-900,-1960,8),[-1500,900,-7500]],
b6:['day',T3(250,180,70),T3(0,0,0),T3(200,150,60),T3(0,0,0)],
b7:['day',T3(126,3.6,3.4),T3(116,-6.5,3),T3(121,3.6,3),T3(114,-6.5,3)],
b8:['day',T3(-60,3,2.2),T3(-120,0,2),T3(-70,2.5,2.2),T3(-130,0,2)],
b9:['day',T3(-245,-120,30),T3(-245,-20,0),T3(-245,-100,22),T3(-245,-10,0)],
b10:['day',T3(103.5,-3.6,2.5),T3(105,-7.1,2.1),T3(104.6,-4.6,2.3),T3(105,-7.1,2.1)],
c1:['day',T3(-245,-45,3),[-1500,1400,-7500],T3(-245,-60,4),[-1500,3000,-7500]],
c2:['day',T3(-240,-20,6),[-1500,5000,-7500],T3(-250,-40,10),[-1500,14000,-7000]],
c2b:['day',P3(-300,-3200,40),[-1500,1500,-7500],P3(-200,-3000,80),[-1500,6000,-7000]],
c3:['day',[14000,6000,14000],[-1500,13000,-6000],[16000,7000,16000],[-1500,14000,-5000]],
c4:['hazy',M3(225,44,44.2),M3(240,37,42.6),M3(222,46,44.6),[CR[0],2500,CR[1]]],
c5:['hazy',M3(200,10,48),[CR[0],22000,CR[1]],M3(205,20,47),[CR[0],24000,CR[1]+2000]],
c6:['hazy',M3(228.5,43.5,43.6),M3(232,40,42.8),M3(228,44,43.6),M3(232,40,42.8)],
c7:['hazy',T3(30,2,2),T3(-60,-40,10),T3(20,2,2.3),T3(-60,-60,22)],
c8:['hazy',[3000,3500,7000],[-1500,9000,-4000],[2600,3800,6400],[-1500,7000,-2000]],
d1:['hazy',T3(-80,4,2.2),T3(-140,-6,4),T3(-85,4,2.3),T3(-150,-8,8)],
d2:['dark',T3(-160,30,14),T3(-150,50,8),T3(-165,28,14),T3(-150,52,6)],
d2b:['dark',T3(-50,3,3),T3(-90,0,1),T3(-56,3,3),T3(-100,0,1)],
d3:['dark',T3(-20,3.5,3),T3(-40,0,1),T3(-24,3.4,3.1),T3(-46,0,1.2)],
d4:['dark',T3(8,3.6,2.8),T3(-2,-3,1.6),T3(6,3.6,2.8),T3(-4,-3,1.8)],
d5:['dark',T3(150,-3,3),T3(200,1,1.6),T3(160,-3,3),T3(210,1,1.6)],
d6:['dark',T3(330,60,30),T3(250,0,1),T3(340,50,28),T3(290,0,1)],
d7:['dark',T3(-48,3.5,2.9),T3(-60,-7,2),T3(-52,3.5,2.8),T3(-64,-7,2)],
d8:['dark',T3(-150,30,16),T3(-130,60,6),T3(-148,32,14),T3(-130,62,5)],
d8b:['dark',T3(-100,40,20),T3(-80,60,3),T3(-104,36,18),T3(-80,62,3)],
d9:['night',[2000,900,3000],[-500,600,-3500],[1600,800,2600],[-900,800,-5000]],
e1:['dusk',M3(320,120,30),M3(330,190,4),M3(330,110,26),[CR[0],8000,CR[1]]],
e2:['dusk',[-9000,40,-1000],[-9100,4,-1200],[-8800,40,-1000],[-8950,4,-1300]],
e3:['hazy',[-3500,30,-1800],[-3800,4,-2100],[-3400,26,-1700],[-3700,4,-2100]],
e4:['nightTown',[STB[0]+5,35,STB[1]-30],[STB[0]+40,10,STB[1]+5],[STB[0]+10,32,STB[1]-25],[STB[0]+40,10,STB[1]+8]],
e4b:['nightTown',[STB[0]+67,4,STB[1]-50],[STB[0]+73,2,STB[1]-37],[STB[0]+71,4,STB[1]-49],[STB[0]+74,2,STB[1]-37]],
e5:['dawn',[STB[0]+35,6,STB[1]-80],[STB[0]+65,2,STB[1]-38],[STB[0]+41,5,STB[1]-70],[STB[0]+65,2,STB[1]-38]],
f1:['night',[6000,2500,9000],[CR[0],8000,CR[1]],[5000,2200,7600],[CR[0],5000,CR[1]]],
f2:['night',[2500,1800,-1500],CRT,[2000,1500,-1000],[-2600,100,-5000]],
f2b:['night',[-1800,350,-3500],[-2600,200,-5200],[-2000,300,-3400],[-2900,200,-4600]],
f3:['night',H3(-500,300,120),H3(0,0,10),H3(-420,240,100),H3(0,0,10)],
f4:['night',H3(-46,10,4),H3(-12,0,2),H3(-42,8,4),H3(-12,-4,2)],
f5:['night',H3(-30,-12,5),H3(12,0,3),H3(-26,-10,4.4),H3(12,0,3)],
f6:['night',H3(-1500,500,220),H3(100,0,40),H3(-1400,450,200),H3(100,0,40)],
f7:['night',H3(-300,-200,150),H3(80,0,0),H3(-250,-160,120),H3(80,0,0)],
f8:['nightTown',T3(-30,3.5,4.4),T3(-70,0,3),T3(-34,3.4,4.4),T3(-80,0,3.2)],
g1:['dawn',T3(60,120,30),T3(-60,0,4),T3(40,100,26),T3(-80,0,4)],
g2:['dawn',T3(-40,2.5,5),T3(-90,0,3.6),T3(-46,2.5,5),T3(-100,0,3.6)],
g3:['dawnWide',[1300,260,700],[-400,0,-600],[1200,240,640],[-300,0,-500]],
g4:['dawnWide',[2100,380,1500],[-300,0,-300],[2000,360,1400],[-200,0,-200]],
g5:['grey',T3(160,140,50),T3(-60,-30,0),T3(140,120,44),T3(-60,-30,0)],
g5b:['greyWide',[4000,3000,6000],[-1500,0,-2500],[3500,3200,5000],[-1500,0,-2500]],
g6:['grey',T3(-12,3.5,9),T3(-30,-6,3),T3(-16,3.5,8),T3(-30,-6,3)],
g7:['day',T3(200,200,40),T3(0,0,8),T3(160,160,30),T3(0,0,8)],
h1:['day',T3(-6,14,10),T3(-25,-6,2),T3(-8,12,9),T3(-28,-6,2)],
h1b:['day',H3(-200,-150,80),H3(60,0,10),H3(-160,-120,60),H3(60,0,10)],
h2:['day',T3(-235,-28,3.4),T3(-245,-40,1.4),T3(-237,-30,3.2),T3(-245,-40,1.2)],
h3:['day',T3(-250,-34,3.4),T3(-246,-40,1.3),T3(-249,-34.6,3.2),T3(-246.6,-40,1.3)],
h3b:['day',T3(-232,-30,6),T3(-245,-40,1),T3(-228,-28,7),T3(-245,-40,1)],
h4:['day',T3(-247.5,-35.5,2.8),T3(-247.6,-40,1.2),T3(-247.8,-35.8,2.7),T3(-247.6,-40,1.2)],
h5:['day',T3(-247.8,-35.6,2.7),T3(-247.6,-40,1.2),T3(-247.2,-35.8,2.6),T3(-247.6,-40,1.2)],
h6:['day',T3(-244.4,-35.6,2.6),T3(-244.4,-40,1.2),T3(-244,-35.8,2.6),T3(-244.4,-40,1.2)],
h7:['day',T3(-245,-6,5),T3(-245,-120,6),T3(-245,-24,4),T3(-245,-140,10)],
h8:['day',T3(500,300,200),T3(0,0,0),T3(420,260,160),T3(-100,0,0)],
i1:['day',[1500,3500,-1500],CRT,[1000,3000,-2500],CRT],
i1b:['day',P3(-200,-3600,60),P3(-800,-4500,0),P3(-300,-3700,50),P3(-900,-4700,0)],
i2:['day',[3500,4200,4500],[-1500,0,-4500],[3000,4800,4000],[-1500,0,-4500]],
i3:['day',[1500,6500,4500],[-2500,0,-4000],[1000,7000,4200],[-2500,0,-4000]],
i4:['day',[-2500,5000,5000],[-1500,0,-4500],[-3200,4800,4600],[-1500,0,-4500]],
i4b:['day',[4500,3000,2500],[-1500,0,-4000],[4000,2800,2000],[-1500,0,-4000]],
i5:['day',T3(-139.6,42,2.3),T3(-140,30,1.6),T3(-139.6,40,2.3),[-1500,1000,-7500]],
i6:['dusk',[2500,600,3500],CRT,[2000,500,3000],CRT],
i7:['morning',T3(-139.6,38,2.2),T3(-146,-60,14),T3(-139.6,46,2.0),T3(-142,-60,9)]};
const SH=Lid.map(id=>{const s=SP[id]||SP.b1;return[id=='a1'?0:L[id].start-.35,s[1],s[2],s[3],s[4],s[0],id]});
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};window.SHT=SH.map((s,i)=>[s[0],i+1<SH.length?SH[i+1][0]:DUR]);
const LA=new T.Vector3();let shake=0;
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));C.position.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));
 if(shake){C.position.x+=Math.sin(t*37)*shake;C.position.y+=Math.sin(t*41+1)*shake*.6}C.lookAt(LA);const g=terr(C.position.x,C.position.z)+1.4;if(C.position.y<g)C.position.y=g;
 const h=C.position.y;C.near=h>2000?20:h>300?2:.3;C.updateProjectionMatrix();C.updateMatrixWorld();S.userData.sky.position.copy(C.position)}
const IN=(id,...a)=>a.includes(id);
function update(t,i){const id=SH[i][6];setEnv(SH[i][5]);shake=IN(id,'b6')?.12*ss(L.b6.start,L.b6.start+1,t)*(1-ss(L.b6.end-1,L.b6.end,t)):IN(id,'b8')?.02:0;cam(t,i);pU.tm.value=t;
 const ch=id[0],past=ch=='h'||ch=='i',burial=IN(id,'g6','g7','h1','h1b')||ch=='g'&&id>='g5';
 // town state
 const dp=past?0:depth(t);TOWN.intact.forEach(m=>m.visible=!past&&id!='g7');TOWN.ruin.forEach(m=>m.visible=past);
 PUM.visible=dp>.01&&!past||IN(id,'g7','h1');PUM.position.y=TY+(id=='g7'?7.5:id=='h1'?3:dp);pumU.gr.value=ss(L.d2b.start,L.d3.start,t);pumU.grass.value=IN(id,'g7','h1')?1:0;
 GU.ash.value=past?0:Math.min(1,dp/.4)*.95;GU.red.value=IN(id,'i2','i3','i4','i4b')?ss(L.i2.start,L.i2.start+2,t):0;
 MOD.visible=IN(id,'h8')||ch=='i';STEPS.visible=true;
 // roof collapse in d8: a few roofs sink and tilt
 const rc=IN(id,'d8','d8b')?ss(L.d8.start+1,L.d8.start+3.5,t):id>'d8'&&ch=='d'||ch=='f'||ch=='g'?1:0;
 collapse(rc);
 // bakery, people, props
 MILLS.forEach((m,k)=>m.rotation.y=t*.8+k);ovenSmoke.visible=ch=='a'||ch=='b';ovenSmoke.children.forEach((s,k)=>{const u=((t*.25+k/8)%1);s.position.set(25+u*2,TY+3+u*9,-25.5+u*1.5);s.scale.setScalar(1+u*4);s.material.opacity=.4*(1-u)});
 painter.visible=SIGN.visible=!past;NOTE.visible=!past||IN(id,'h7');builders.forEach(o=>o.visible=ch=='b');CART.visible=!past;
 CASE.visible=IN(id,'h2','h3','h3b','h4','h5','h6');diggers.forEach(o=>o.visible=IN(id,'h1','g6'));heaps.visible=IN(id,'h1','g6');pillowP.forEach(o=>o.visible=IN(id,'e4b','e5'));
 HASH.visible=IN(id,'f7')&&t>L.f7.start+1||IN(id,'h1b');HASH.position.y=IN(id,'h1b')?HTOP+2:mix(0,HTOP+20,ss(L.f7.start+1,L.f7.start+4,t));
 // crowds
 updateCrowds(t,1e9);const vis=[ch=='a'||IN(id,'b2','b3','b8'),IN(id,'c7'),IN(id,'d1','d3','d4','d5','d6'),IN(id,'g2'),IN(id,'h7','h8','i5'),IN(id,'f4')];CWS.forEach((m,k)=>m.visible=vis[k]);
 lamps.forEach((s,k)=>{s.visible=IN(id,'d4','d5','d6');const p=fleeW[k*3];const o=((t*1.15+k*3*3.1)%14-7);s.position.set(p[0]+Math.sin(p[3])*o+.3,TY+1.4,p[2]+Math.cos(p[3])*o)});
 // ships
 const sail=clamp((t-L.e2.start)/(L.e3.end-L.e2.start));fleet.forEach((b,k)=>{b.visible=IN(id,'e2','e3');const x=mix(-9000,-3700,sail)+k*30-(k%2)*60,z=mix(-1200,-2000,sail)+k*45;b.position.set(x,.2+.2*Math.sin(t+k),z);b.rotation.y=Math.atan2(5300,-800)*0+1.75-(id=='e3'?ss(L.e3.start+3,L.e3.end,t)*1.4:0);rowShip(b,t+k)});
 if(IN(id,'e2','e3')){const f=fleet[1].position,k=(t-L[id].start)/(L[id].end-L[id].start);C.position.set(f.x-70+40*k,22-6*k,f.z+60-20*k);C.lookAt(f.x+30,4,f.z-20);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);LA.set(f.x,4,f.z)}
 moored.forEach(b=>b.visible=IN(id,'c4','c5','c6','e1'));
 // eruption
 const H=colH(t),SPR=colS(t);column(t,H,SPR,IN(id,'f1','f2')?.15:0);COL.visible=H>10&&!past&&!IN(id,'d2','d2b','d3','d4','d7','d8','d8b','f8','g2','g6');
 glow.material.opacity=IN(id,'d9','f1','f2','f3','f6','f7','e1')?.9:0;
 const sk=(a,b,p0,p1)=>mix(p0,p1,clamp((t-L[a].start)/(L[b].end-L[a].start)));const fp=id=='f2'?sk('f2','f2',.02,.3):id=='f2b'?sk('f2b','f2b',.3,.55):id=='f3'?sk('f3','f3',.6,.92):id=='f6'?sk('f6','f6',.92,1):0;
 const gp=id=='g3'?sk('g3','g3',.5,.9):id=='g4'?sk('g4','g4',.9,1):0;
 if(gp>0)surge([-200,800],gp,1300,true);else surge([HER[0]+60,HER[1]],fp,1400,fp>0);
 fallU.on.value=IN(id,'d1')?ss(L.d1.start+2,L.d1.end,t):IN(id,'d2','d2b','d3','d4','d5','d7','d8','d8b','e3','e4','e4b','f8','g1','g2')?1:0;fallU.col.value.set(id>='d2b'&&id<'e'||id>='f'?'#a8a29a':'#e2dbcc');
 // traveler
 trav_.visible=false;const tv={a1:[-140,30,Math.PI,1],a2:[16,4,2.4,0],b2:[-96,1.2,Math.PI/2,1],b8:[-66,2.5,-Math.PI/2,0],c7:[22,2.4,-2.9,0],d1:[-88,3.2,-1.6,0],d3:[-26,3,-1.6,.6],d4:[1,4.6,-2.6,0],d7:[-55,3.4,-1.8,0],f8:[-38,3,-1.6,0],g2:[-56,1.5,-1.6,.8],i5:[-139.4,31,-2.95,0],i7:[-139.4,31,-2.95,0]}[id];
 if(tv)moveTraveler(t,tv[0],TY+(IN(id,'d3','d4','d7','f8','g2')?dp:0),tv[1],tv[2],tv[3]);
 if(IN(id,'c4','c5','c6'))moveTraveler(t,MIS[0]+235,41.5,MIS[1]+44,PLINY.rotation.y,0);if(IN(id,'e4b','e5'))moveTraveler(t,STB[0]+57,1.5,STB[1]-42,.3,0);if(IN(id,'h3','h3b'))moveTraveler(t,-240,TY+.3,-36,-2.5,0);if(id=='f3'||id=='f4')moveTraveler(t,HER[0]-22,1.2,HER[1]+30,-1.6,0);
 tablet.visible=id=='c6';tablet.position.set(MIS[0]+232+Math.sin(PLINY.rotation.y)*.3,42.6,MIS[1]+40+Math.cos(PLINY.rotation.y)*.3);
 // shadows
 const far=C.position.distanceTo(LA);aimShadows(LA.x,LA.y,LA.z,clamp(far*1.1,30,400))}
const CH={b1:['PART 1','THE TOWN'],c1:['PART 2','1 PM: THE BLAST'],d1:['PART 3','THE STONES FALL'],e1:['PART 4','THE ADMIRAL'],f1:['PART 5','THE NIGHT'],g1:['PART 6','THE MORNING'],h1:['PART 7','FOUND'],i1:['PART 8','TODAY']};
function graphics(t){const i=shotAt(t),id=SH[i][6],ch=id[0];
 if(ch!='h'&&ch!='i')counter('PUMICE ON POMPEII',depth(t).toFixed(2)+' M','TIME',hm(clock(t)));
 else{const y=t<L.h1b.start?'1748':t<L.h3.start?'1738':t<L.h5.start?'1800s':t<L.h8.start?'2024':t<L.i1b.start?'1944':'TODAY';counter('BURIED UNDER','2.80 M','YEAR',y)}
 for(const k in CH){const a=L[k].start;chapter(CH[k][0],CH[k][1],fade(t,a,a+3.4,.35,.35))}
 chapter('AD 79','POMPEII',fade(t,L.a4.start,L.a4.start+3.6,.4,.4));
 callouts([[L.b1.start,L.b1.end,'~10,000-20,000',' PEOPLE'],[at('b6','fifth'),L.b6.end,'5 FEB 62',' EARTHQUAKE'],[L.b9.start,L.b9.end,'24 AUGUST?',' OLD LETTERS'],[L.b10.start,L.b10.end,'MID OCTOBER?',' NOTE FOUND 2018'],[L.c2.start+3,L.c2.end,'30+ KM',' HIGH'],[L.c2b.start,L.c2b.end,'NO LAVA',' REACHED POMPEII'],[L.c4.start,L.c4.end,'PLINY, 17',' AT MISENUM'],
  [L.d2.start,L.d2.end,'~15 CM',' AN HOUR'],[L.d6.start,L.d6.end,'~1,000+',' FOUND HERE'],[L.e1.start,L.e1.end,'PLINY THE ELDER',' ADMIRAL'],[L.f5.start,L.f5.end,'~300',' SKELETONS'],[L.f6.start,L.f6.end,'HUNDREDS',' OF DEGREES'],[L.f7.start,L.f7.end,'~20 M',' OF ROCK'],[L.g3.start,L.g3.end,'~7 AM',' SURGE'],[L.g5b.start,L.g5b.end,'~19',' HOURS'],
  [L.h5.start+3,L.h5.end,'DNA',' 2024'],[L.i1.start+2,L.i1.end,'LAST ERUPTION',' 1944'],[L.i3.start,L.i3.end,'700,000+',' PEOPLE'],[L.i4.start,L.i4.end,'72 HOURS',' TO EVACUATE']],t);
 const tg=(s,p,a,b,up=150)=>tag(s,p,fade(t,a,b),up,CY,52,300);
 if(id=='a2')tg('MILLS',T3(28,-13,1.7),L.a2.start+.5,L.a2.end);if(id=='b2')tg('STEPPING STONES',T3(-65,0,.5),L.b2.start+.5,L.b2.end);if(id=='b2b')tg('CART RUTS',T3(-116,.75,.2),L.b2b.start+.5,L.b2b.end,140);
 if(id=='b3b')tg('RAIN POOL',T3(DOM[0],DOM[1]-11,.3),L.b3b.start+1,L.b3b.end,180);if(id=='b4')tg('TEMPLE OF JUPITER',T3(-245,-160,16),L.b4.start+.5,L.b4.start+4.5,120);if(id=='b4')tg('VESUVIUS',[-1500,1250,-7500],L.b4.start+4.6,L.b4.end,120);
 if(id=='b10')tg('XVI K NOV',T3(105,-7.1,2.6),L.b10.start+1,L.b10.end,160);if(id=='c3')tg('PASSENGER JET ~11 KM',[CR[0]+2500,11000,CR[1]],L.c3.start+.3,L.c3.end,60);if(id=='c5')tg('UMBRELLA PINE',[CR[0],TY+1100+28000,CR[1]+3000],L.c5.start+.5,L.c5.end,60);
 if(id=='e4b')tg('PILLOWS',[STB[0]+73,3.5,STB[1]-37],L.e4b.start+.5,L.e4b.end,120);if(id=='e3')tg('STABIAE',[STB[0],10,STB[1]],L.e3.start+3,L.e3.end,120);if(id=='f3')tg('HERCULANEUM',H3(80,0,30),L.f3.start+2,L.f3.end,140);if(id=='f5')tg('BOAT SHEDS',H3(12,0,5),L.f5.start+.5,L.f5.end,150);
 if(id=='h4')tg('"MOTHER AND CHILD"',[-247.6,TY+1.4,-40],L.h4.start+2,L.h4.end,150);if(id=='h5')tg('ADULT MAN · UNRELATED CHILD',[-247.6,TY+1.4,-40],L.h5.start+5,L.h5.end,150);if(id=='h6')tg('AT LEAST ONE MAN',[-244.4,TY+1.4,-40],L.h6.start+.5,L.h6.end,150);
 if(id=='i3')tg('NAPLES',[-6500,60,-6000],L.i3.start+.5,L.i3.end,120);if(id=='i3'||id=='i2')tg('RED ZONE',[-1500,900,-6000],L.i2.start+1.5,L.i3.end,120)}
window.thumb=()=>{const t=L.c8.end-.5;update(t,shotAt(t));setEnv('hazy');GU.ash.value=0;C.position.set(420,150,620);C.lookAt(-1000,2100,-6000);C.fov=72;C.near=1;C.updateProjectionMatrix();C.updateMatrixWorld();S.userData.sky.position.copy(C.position);R.render(S,C);X.drawImage(R.domElement,0,0);
 const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(0,'rgba(4,8,20,.7)');g.addColorStop(.35,'rgba(4,8,20,0)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('POMPEII: THE LAST DAY',960,170,'800 160px BC',YE,'center',26);C.fov=58;C.updateProjectionMatrix();return cv.toDataURL('image/jpeg',.94)};
