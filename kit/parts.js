// ready-made parts. Every function takes a position, so one line places a whole building.
// 188 x 156 x 48 m amphitheatre, centre x,z
function colosseum(X0,Z0){const A=94,B=78,n=80;const per=[],pts=[];for(let i=0;i<n;i++){const a=i/n*6.2832;pts.push([X0+A*Math.cos(a),Z0+B*Math.sin(a),a])}const sh=new T.Shape([new T.Vector2(-.5,0),new T.Vector2(.5,0),new T.Vector2(.5,1),new T.Vector2(-.5,1)]);const h=new T.Path();h.moveTo(-.29,0);h.lineTo(-.29,.52);h.absarc(0,.52,.29,Math.PI,0,true);h.lineTo(.29,0);h.lineTo(-.29,0);sh.holes.push(h);const ag=new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false,curveSegments:10});
 const ar=[],cl=[],at_=[],win=[],mast=[];for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n];const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,w=Math.hypot(q[0]-p[0],q[1]-p[1]);const nx=(x-X0)/A/A,nz=(z-Z0)/B/B,ry=Math.atan2(nx,nz);for(let l=0;l<3;l++){ar.push([x,l*11.6,z,w*1.02,11.6,2.6,ry]);cl.push([p[0]+Math.sin(ry)*2.6,l*11.6+5.2,p[1]+Math.cos(ry)*2.6,1,10.4,1])}at_.push([x+Math.sin(ry)*1.2,41.3,z+Math.cos(ry)*1.2,w*1.03,13,2.4,ry]);if(i%2)win.push([x+Math.sin(ry)*2.42,40,z+Math.cos(ry)*2.42,1.6,2.2,.1,ry]);mast.push([p[0]+Math.sin(ry)*2,50,p[1]+Math.cos(ry)*2,.35,7,.35])}
 inst(ag,trav,ar);inst(new T.CylinderGeometry(.5,.58,1,10),trav,cl);inst(box,trav,at_);inst(box,dark,win);inst(box,wood,mast);
 const ring=(r0,y0,r1,y1,m,s=T.DoubleSide)=>{const g=new T.CylinderGeometry(1,1,1,80,1,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),u=p.getY(i)>0,r=u?r1:r0;p.setXYZ(i,(A+r)*Math.cos(a),u?y1:y0,(B+r)*Math.sin(a))}g.computeVertexNormals();return mesh(g,m,X0,0,Z0)};for(const y of[11.6,23.2,34.8,47.6]){ring(3.4,y-.55,3.8,y+.55,travD);ring(3.8,y+.55,-1,y+.56,travD);ring(3.4,y-.55,-1,y-.56,travD)}ring(-7,0,-7,38,LM('#3c2f22',{side:T.DoubleSide}));ring(-52,4,-5,42,wallM2);
}
// 70 x 31 m Greek temple on steps, long side along x, ground height Y
function temple(PX,Y,PZ){for(let i=0;i<3;i++)sc(mesh(box,marble,PX,Y+.25+i*.52,PZ),72-i*1.5,.55,34-i*1.5);const y=Y+1.6;
 const cg=new T.CylinderGeometry(.74,.95,10.4,20).toNonIndexed();cg.computeVertexNormals();const cols=[],cap=[],drum=[];for(let i=0;i<17;i++)for(let j=0;j<8;j++)if(i==0||i==16||j==0||j==7){const x=PX-34+i*4.25,z=PZ-14.6+j*4.17;const short=1;cols.push([x,y+5.2*short,z,1,short,1]);if(short==1)cap.push([x,y+10.65,z,2,.5,2])}
 inst(cg,marble,cols);inst(box,marble,cap);const b=(x,yy,z,a,h,c)=>sc(mesh(box,marble,x,yy,z),a,h,c);b(PX-8.5,y+11.9,PZ+14.6,52.5,1.9,1.9);b(PX,y+11.9,PZ-14.6,70,1.9,1.9);b(PX-34,y+11.9,PZ,1.9,1.9,31);b(PX+34,y+11.9,PZ-3,1.9,1.9,25);b(PX-10,y+13.5,PZ+14.6,48,1.3,1.8);b(PX-34,y+13.5,PZ,1.8,1.3,31);b(PX-2,y+5,PZ+8.6,46,10,1);b(PX-2,y+5,PZ-8.6,46,10,1);b(PX-25,y+5,PZ,1,10,17);
 const tri=[];for(let i=0;i<24;i++)tri.push([PX-33+i*2.1,y+13.5,PZ+15.55,.8,1.2,.15]);inst(box,LM('#4d6f9c'),tri);
 const ped=new T.Shape([new T.Vector2(-16,0),new T.Vector2(16,0),new T.Vector2(0,4.3)]);const pd=mesh(new T.ExtrudeGeometry(ped,{depth:1.6,bevelEnabled:false}),marble,PX-34.8,y+14.1,PZ);pd.rotation.y=Math.PI/2;
}
// 100 m lighthouse on a rock, base height SEA
function lighthouse(LX,SEA,LZ){const rk=mesh(new T.CylinderGeometry(34,48,12,24),grey,LX,SEA+2,LZ);sc(mesh(box,marble,LX,SEA+11,LZ),40,7,40);const t1=mesh(new T.CylinderGeometry(10.5*1.414,13*1.414,52,4),marble,LX,SEA+40,LZ);t1.rotation.y=Math.PI/4;sc(mesh(box,trav,LX,SEA+66.5,LZ),23,1.6,23);mesh(new T.CylinderGeometry(7.5,8.5,24,8),marble,LX,SEA+79,LZ);mesh(new T.CylinderGeometry(4.2,4.6,9,14),marble,LX,SEA+95,LZ);mesh(new T.ConeGeometry(5,5,14),gold,LX,SEA+106,LZ);const w=[];for(let i=0;i<24;i++)w.push([LX-5+(i%3)*5,SEA+22+Math.floor(i/3)*5.6,LZ+12.6-Math.floor(i/3)*.27,1,1.8,.6]);inst(box,dark,w);
 const fs=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffb347',blending:T.AdditiveBlending,depthWrite:false}));fs.position.set(LX,SEA+101.5,LZ);fs.scale.setScalar(34);S.add(fs);const fi=mesh(new T.SphereGeometry(2.2,10,8),new T.MeshBasicMaterial({color:'#ffd27a'}),LX,SEA+101.5,LZ)}
// grey castle, k = size (1.2 small, 2.1 huge)
function castle(x,z,k=1.5){const bx=[],tw=[],cn=[],fl=[];const y=terr(x,z)-1,W=34*k,HH=13*k;const wall=(cx,cz,l,r)=>{bx.push([cx,y+HH/2,cz,l,HH,2.6*k,r]);const m=Math.round(l/(2.2*k));for(let i=0;i<m;i+=1)if(i%2==0){const o=(i+.5)/m*l-l/2;bx.push([cx+Math.cos(r)*o,y+HH+.7*k,cz-Math.sin(r)*o,l/m,1.5*k,2.6*k,r])}};wall(x,z+W/2,W,0);wall(x,z-W/2,W,0);wall(x+W/2,z,W,Math.PI/2);wall(x-W/2,z,W,Math.PI/2);
  for(const a of[-1,1])for(const b of[-1,1]){tw.push([x+a*W/2,y+HH*.75,z+b*W/2,4.2*k,HH*1.5,4.2*k]);cn.push([x+a*W/2,y+HH*1.5+4*k,z+b*W/2,5*k,8*k,5*k]);fl.push([x+a*W/2+1.6*k,y+HH*1.5+9.2*k,z+b*W/2,3*k,1.6*k,.1])}
  bx.push([x-3*k,y+HH*1.1,z-4*k,15*k,HH*2.2,13*k,0]);tw.push([x+6*k,y+HH*1.45,z-6*k,3.6*k,HH*2.9,3.6*k]);cn.push([x+6*k,y+HH*2.9+5*k,z-6*k,4.4*k,10*k,4.4*k]);fl.push([x+8*k,y+HH*2.9+11*k,z-6*k,4*k,2*k,.1]);bx.push([x,y+HH*.65,z+(z<0?1:-1)*(W/2+1),9*k,HH*1.3,5*k,0]);inst(box,grey,bx);inst(new T.CylinderGeometry(1,1.08,1,16),grey,tw);inst(new T.ConeGeometry(1,1,16),LM('#35506b'),cn);inst(box,red,fl)}
// white pyramid, half-width 115 m, 146.6 m high at scale 1
function pyramid(x,z,k=1){const c=new T.Mesh(pyr(W0,H),caseM);c.position.set(x,terr(x,z)-.5,z);c.scale.setScalar(k);c.castShadow=c.receiveShadow=true;S.add(c);return c}
// houses along a street: list of [x,z,width,height,depth,turn]; style 'roman' | 'medieval'. Doors and windows face the road side (dir = +1 or -1 in z)
function houses(list,style='roman',dir=z=>z<0?1:-1){const w=[],lo=[],rf=[],dk=[];list.forEach(([x,z,a,h,d,r=0],i)=>{const y=terr(x,z),s=dir(z);const at2=(u,yy,o,sx,sy,sz)=>[x+Math.cos(r)*u+Math.sin(r)*o*s,y+yy,z-Math.sin(r)*u+Math.cos(r)*o*s,sx,sy,sz,r];w.push([x,y+h/2-.3,z,a,h+.6,d,r]);lo.push(at2(0,h*.17,.02,a*1.004,h*.34,d*1.01));rf.push([x,y+h+(style=='roman'?.9:1.6),z,a*1.1,style=='roman'?1.9:3.4,d*1.22,r]);dk.push(at2((hash(i,3)-.5)*a*.5,1.15,d/2+.05,1.25,2.3,.12));const n=Math.max(2,Math.floor(a/2.4));for(let k=0;k<n;k++)if(hash(i,k+9)>.2)dk.push(at2((k+.5)/n*a-a/2,h*.72,d/2+.05,.75,1.1,.1))});
 inst(box,plaster,w,i=>CO.set(['#e8d9b8','#d9b48a','#e9e2d0','#c98f66','#dcc7a0','#b9694a'][Math.floor(hash(i,4)*6)]));if(style=='roman')inst(box,LM('#fff'),lo,i=>CO.set(['#8f3324','#7a2b20','#b5803a','#6e3a2a'][Math.floor(hash(i,5)*4)]));inst(prism(),roofM,rf,i=>CO.set(style=='roman'?['#b4583a','#a44d33','#c06a45'][i%3]:['#6a4a34','#7d3f2e','#5a4b40'][i%3]));inst(box,dark,dk)}
const plaster=mat({color:'#fff'},`diffuseColor.rgb*=.72+.5*fb(vec2(wp.x+wp.z,wp.y)*.8)-.12*smoothstep(.55,.75,fb(vec2(wp.x-wp.z,wp.y*.6)*.35+3.));`);
const roofM=mat({color:'#fff'},`float q=fract((abs(normalize(cross(dFdx(wp),dFdy(wp))).x)>.5?wp.z:wp.x)*2.2);float D=length(wp-cameraPosition);diffuseColor.rgb*=mix(1.,.72+.4*smoothstep(0.,.5,q)*smoothstep(1.,.6,q),1.-smoothstep(30.,120.,D))*(.8+.35*fb(wp.xz*.9));`);
// wooden ship; returns a group to move each frame. Add oars with oars=true, then call rowShip(ship,t)
function ship(sailColor='#f1e7d0',oars=false){const b=new T.Group();mesh(hull(),wood,0,0,0,b);sc(mesh(box,LM('#b88a55'),0,1.15,0,b),3.9,.2,17);mesh(new T.CylinderGeometry(.12,.18,12,6),wood,0,6.5,2,b);const g=new T.PlaneGeometry(10,7.5,8,1),p=g.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,1.6*(1-Math.pow(p.getX(k)/5,2)));g.computeVertexNormals();mesh(g,LM(sailColor,{side:T.DoubleSide,emissive:new T.Color(sailColor).multiplyScalar(.32)}),0,8.2,2.2,b);b.userData.oars=[];if(oars)for(const s of[-1,1])for(let i=0;i<12;i++){const o=new T.Group();o.position.set(s*2.3,1.1,-7+i*1.2);sc(mesh(box,wood,s*2.4,-.35,0,o),5,.1,.12);sc(mesh(box,wood,s*4.9,-.4,0,o),1,.08,.36);b.add(o);b.userData.oars.push([o,s])}S.add(b);return b}
function rowShip(b,t){for(const[o,s]of b.userData.oars){o.rotation.z=s*(-.12+.16*Math.sin(t*2.6));o.rotation.y=.38*Math.cos(t*2.6)*s}}
// sea or river surface: centre, size, height
const seas=[];function sea(x,y,z,w,d){const g=new T.PlaneGeometry(w,d);g.rotateX(-Math.PI/2);const m=new T.ShaderMaterial({uniforms:{tm:pU.tm,sd:{value:sunD},fc:{value:FOG},fd:{value:.001}},vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:`varying vec3 wp;uniform float tm,fd;uniform vec3 sd,fc;${NOISE}void main(){vec3 v=wp-cameraPosition;float D=length(v);v/=D;float k=1./(1.+D*.006);vec2 p=wp.xz*.3;vec2 g=vec2(fb(p+vec2(tm*.35,0.))-fb(p+vec2(.35+tm*.35,0.)),fb(p*1.1+vec2(0.,tm*.3))-fb(p*1.1+vec2(0.,.35+tm*.3)));float nk=1.-smoothstep(8.,60.,D);vec2 w=wp.xz*2.1;g+=nk*.55*vec2(fb(w+vec2(tm*.9,0.))-fb(w+vec2(.3+tm*.9,0.)),fb(w+vec2(5.,tm*.8))-fb(w+vec2(5.,.3+tm*.8)));vec3 n=normalize(vec3(g.x*1.6*k,1.,g.y*1.6*k));vec3 r=reflect(v,n);float F=.04+.96*pow(1.-max(dot(-v,n),0.),4.);vec3 c=mix(vec3(.03,.27,.36),mix(vec3(.86,.80,.68),vec3(.33,.55,.82),smoothstep(0.,.45,r.y)),clamp(F+.08,0.,1.));c+=vec3(1.,.85,.6)*pow(max(dot(r,sd),0.),120.);c=mix(c,fc,1.-exp(-D*D*fd*fd));gl_FragColor=vec4(c,1.);}`});const w2=new T.Mesh(g,m);w2.position.set(x,y,z);S.add(w2);seas.push(m);return w2}
// ground from your terr(x,z). kind: 'sand' | 'grass' | 'dry' | 'snow' | 'paved'. Detail is finest near the centre
function ground(kind='sand',cx=0,cz=0,size=3000,n=420){const g=new T.PlaneGeometry(1,1,n,n),p=g.attributes.position;const f=a=>Math.sign(a)*(Math.abs(a)*.12+Math.pow(Math.abs(a),3)*.88)*size;for(let i=0;i<p.count;i++){const x=cx+f(p.getX(i)*2),z=cz+f(-p.getY(i)*2);p.setXYZ(i,x,terr(x,z),z)}g.computeVertexNormals();const pal={sand:['.54,.37,.20','.72,.53,.31'],grass:['.20,.33,.10','.36,.46,.15'],dry:['.46,.42,.20','.62,.53,.29'],snow:['.74,.80,.88','.93,.95,.98'],paved:['.46,.43,.38','.62,.58,.51']}[kind];
 const m=mat({color:'#fff'},`float D=length(wp-cameraPosition);float nr=1.-smoothstep(60.,500.,D),nn=1.-smoothstep(12.,70.,D);float big=fb(wp.xz*.008),md=fb(wp.xz*.07),fi=mix(.5,fb(wp.xz*1.9),nr);vec3 c=mix(vec3(${pal[0]}),vec3(${pal[1]}),big)*(.68+.45*md+.35*(fi-.3));${kind=='paved'?`vec2 q=vec2(wp.x*.8,wp.z*.8+.5*mod(floor(wp.x*.8),2.));vec2 f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));c*=mix(1.,mix(.5,1.,smoothstep(.02,.12,e))*(.85+.3*h21(floor(q))),nn);`:''}diffuseColor.rgb=c;`);const me=new T.Mesh(g,m);me.receiveShadow=true;me.frustumCulled=false;S.add(me);return me}
function palms(list){return inst(pg,palmM,list.map(([x,z,k=1],i)=>[x,terr(x,z)-.1,z,k,k,k,hash(i,45)*6]))}
// woolly mammoth geometry (feet at 0, faces +z): new T.Mesh(mamG,furM)
const furM=new T.MeshLambertMaterial({vertexColors:true});const mamG=(()=>{const F='#4a2f1c',F2='#5d3d25',I='#eadfc4';const s=(r,x,y,z,a,b,c,col,l)=>[new T.SphereGeometry(r,14,10).scale(a,b,c).translate(x,y,z),col,l];
 const tube=(pts,r,r2)=>{const cv=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));const g=new T.TubeGeometry(cv,14,1,7);const p=g.attributes.position,q=new T.Vector3();for(let i=0;i<=14;i++){cv.getPointAt(i/14,q);const k=mix(r,r2,i/14);for(let j=0;j<=7;j++){const n=i*8+j;p.setXYZ(n,q.x+(p.getX(n)-q.x)*k,q.y+(p.getY(n)-q.y)*k,q.z+(p.getZ(n)-q.z)*k)}}g.computeVertexNormals();return g};
 const P=[s(1,0,2.15,-.2,.88,.95,1.45,F),s(.75,0,2.75,.55,.9,.75,.8,F2),s(1.05,0,1.65,-.2,.8,.6,1.35,'#38230f'),s(.62,0,2.95,1.55,.85,1.05,.8,F2),s(.36,0,3.45,1.5,1,.9,.9,F),s(.3,-.55,2.95,1.35,.35,1,.8,F),s(.3,.55,2.95,1.35,.35,1,.8,F),
  [tube([[0,2.8,1.95],[0,2.1,2.3],[0,1.2,2.3],[0,.6,2.15],[0,.45,2.4]],.27,.1),F2],[tube([[-.28,2.5,1.95],[-.55,1.7,2.5],[-.75,1.35,3.2],[-.5,1.7,3.8],[-.15,2.2,3.8]],.12,.03),I],[tube([[.28,2.5,1.95],[.55,1.7,2.5],[.75,1.35,3.2],[.5,1.7,3.8],[.15,2.2,3.8]],.12,.03),I]];
 for(const[x,z,l]of[[-.45,.75,1],[.45,.75,-1],[-.45,-1.05,-1],[.45,-1.05,1]])P.push([cyl(.3,.27,1.5,x,.75,z,9),F,l]);for(let i=0;i<46;i++){const a=i/46*6.28;P.push([new T.ConeGeometry(.17,.95,5).rotateX(Math.PI).translate(Math.cos(a)*.78,1.25+.1*hash(i),-.2+Math.sin(a)*1.32),i%2?F:'#3b2413'])}return merge(P)})();

// Pantheon in Rome at real size: rotunda (inner radius 21.65 m, height to the oculus 43.3 m), coffered dome, 9 m oculus, portico with 16 granite columns facing +z. Returns {g,R,H}.
function pantheon(x0=0,z0=0){const g=new T.Group();g.position.set(x0,0,z0);S.add(g);const R=21.65,H=21.65,RO=27.6,TH=Math.asin(4.5/R),DW=7.4,DH=12.2,gap=2*Math.asin(DW/2/R)*1.02;
 const marbleM=new T.MeshLambertMaterial({color:'#e9dfcc',side:T.BackSide}),brick=LM('#c9a57a');
 // inner wall with the door gap, and the part above the door
 mesh(new T.CylinderGeometry(R,R,H,72,1,true,gap/2,2*Math.PI-gap),marbleM,0,H/2,0,g).receiveShadow=true;
 mesh(new T.CylinderGeometry(R,R,H-DH,8,1,true,-gap/2,gap),marbleM,0,DH+(H-DH)/2,0,g);
 {const P=[];for(let k=1;k<8;k++){const a=k*Math.PI/4,cx=Math.sin(a)*(R-.02),cz=Math.cos(a)*(R-.02);P.push([new T.BoxGeometry(9.5,.5,.3).rotateY(a).translate(Math.sin(a)*(R-.3),12.6,Math.cos(a)*(R-.3)),'#d8c9a8']);for(const s of[-1,1]){const px=Math.sin(a)*(R-1.4)+Math.cos(a)*s*2.6,pz=Math.cos(a)*(R-1.4)-Math.sin(a)*s*2.6;P.push([cyl(.55,.6,10.6,px,5.6,pz,12),'#e6cf9a'],[new T.BoxGeometry(1.4,.6,1.4).translate(px,11.2,pz),'#f0e6d2'])}}
  for(let k=1;k<8;k++){const a=k*Math.PI/4;P.push([new T.BoxGeometry(8.6,10.6,.2).rotateY(a).translate(Math.sin(a)*(R-.12),5.6,Math.cos(a)*(R-.12)),k%2?'#5a4e40':'#7a6a54'])}
  P.push([new T.TorusGeometry(R-.25,.35,4,72).rotateX(Math.PI/2).translate(0,H-.2,0),'#d8c9a8'],[new T.TorusGeometry(R-.2,.25,4,72).rotateX(Math.PI/2).translate(0,15.6,0),'#cdbd9c']);mesh(merge(P),vcM,0,0,0,g)}
 // marble floor: squares and circles
 {const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#c8b89a';x.fillRect(0,0,1024,1024);const n=10,s=1024/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=(i+j)%2?'#8a7a68':'#b7a48a';x.fillRect(i*s+4,j*s+4,s-8,s-8);if((i+j)%2==0){x.fillStyle='#7a2e24';x.beginPath();x.arc(i*s+s/2,j*s+s/2,s*.32,0,7);x.fill()}else{x.fillStyle='#5f6a6a';x.fillRect(i*s+s*.2,j*s+s*.2,s*.6,s*.6)}}const tx=new T.CanvasTexture(c);const m=mesh(new T.CircleGeometry(R,72),new T.MeshLambertMaterial({map:tx}),0,.02,0,g);m.rotation.x=-Math.PI/2;m.receiveShadow=true}
 // coffered dome: smooth shell plus rings and ribs of the coffers
 mesh(new T.SphereGeometry(R,72,36,0,2*Math.PI,TH,Math.PI/2-TH),new T.MeshLambertMaterial({color:'#cdbfa4',side:T.BackSide}),0,H,0,g);
 {const P=[],E=[8,18.5,29,39.5,50,60.5].map(d=>d*Math.PI/180);E.forEach(e=>P.push([new T.TorusGeometry(R*Math.cos(e)-.25,.4,4,72).rotateX(Math.PI/2).translate(0,H+R*Math.sin(e),0),'#e6dcc6']));
  for(let j=0;j<28;j++){const tg=new T.TorusGeometry(R-.25,.38,4,10,E[5]-E[0]);tg.rotateZ(E[0]);tg.rotateY(j*2*Math.PI/28+Math.PI/28);P.push([tg.translate(0,H,0),'#e6dcc6'])}
  for(let k=0;k<5;k++)for(let j=0;j<28;j++){const e=(E[k]+E[k+1])/2,a=j*2*Math.PI/28,rr=(R-.05)*Math.cos(e);const b=new T.BoxGeometry(2.6*Math.cos(e)+.6,1.9,.06);b.rotateX(-e);b.rotateY(a);P.push([b.translate(Math.sin(a)*rr,H+(R-.05)*Math.sin(e),Math.cos(a)*rr),'#b3a488'])}
  P.push([new T.TorusGeometry(4.6,.45,6,40).rotateX(Math.PI/2).translate(0,H+R*Math.cos(TH),0),'#c9a46a']);mesh(merge(P),vcM,0,0,0,g)}
 // outside: brick drum with cornices, stepped rings and a lead-grey dome
 {const og=2*Math.asin((DW/2+.4)/RO);const P=[[new T.CylinderGeometry(RO,RO,H+4,72,1,true,og/2,2*Math.PI-og),'#c9a57a'],[new T.CylinderGeometry(RO,RO,H+4-DH,6,1,true,-og/2,og).translate(0,DH/2,0),'#c9a57a'],[new T.TorusGeometry(RO+.1,.5,4,72).rotateX(Math.PI/2).translate(0,12.4-(H+4)/2,0),'#e0d2b8'],[new T.TorusGeometry(RO+.15,.6,4,72).rotateX(Math.PI/2).translate(0,(H+4)/2-.4,0),'#e0d2b8']];const m=mesh(merge(P),vcM,0,(H+4)/2,0,g);m.castShadow=true;
  const Q=[];[[26.6,1.6],[25.4,1.5],[24.2,1.4]].forEach(([r,h],i)=>{Q.push([new T.CylinderGeometry(r,r,h,72,1,true).translate(0,H+4+i*1.5+h/2,0),'#d6ccb6'],[new T.RingGeometry(r-1.3,r,72).rotateX(-Math.PI/2).translate(0,H+4+i*1.5+h,0),'#d6ccb6'])});const top=new T.SphereGeometry(R+1.9,72,30,0,2*Math.PI,TH*.95,Math.PI/2-TH*.95);top.scale(1,.8,1);Q.push([top.translate(0,H+5,0),'#a9a69e'],[new T.TorusGeometry(4.8,.6,6,40).rotateX(Math.PI/2).translate(0,H+5+.8*(R+1.9)*Math.cos(TH),0),'#bfb8a6']);const d=mesh(merge(Q),vcM,0,0,0,g);d.castShadow=true}
 // the block between rotunda and portico, with a corridor for the bronze doors
 {const P=[],z1=R-1,z2=RO+4,zc=(z1+z2)/2,dz=z2-z1;P.push([new T.BoxGeometry(13,27,dz).translate(-DW/2-6.5,13.5,zc),'#c9a57a'],[new T.BoxGeometry(13,27,dz).translate(DW/2+6.5,13.5,zc),'#c9a57a'],[new T.BoxGeometry(DW,27-DH,dz).translate(0,DH+(27-DH)/2,zc),'#c9a57a'],[new T.BoxGeometry(DW,.3,dz).translate(0,.15,zc),'#b9a888']);
  for(const s of[-1,1])P.push([new T.BoxGeometry(.2,DH-.4,DW/2-.1).translate(s*(DW/2-.2),DH/2,z2-DW/4-.1),'#6a4a2a']);
  // portico: floor, steps, 16 columns, beam with inscription, pediment
  const pz0=z2,pz1=z2+16,pc=(pz0+pz1)/2;P.push([new T.BoxGeometry(34,1,16).translate(0,.5,pc),'#d8ccb4']);for(let i=0;i<3;i++)P.push([new T.BoxGeometry(34,.33*(3-i),.8).translate(0,.165*(3-i),pz1+.4+i*.8),'#d8ccb4']);
  const cols=[];for(let i=0;i<8;i++)cols.push([-14.7+i*4.2,pz1-1.2]);for(const z of[pz1-6,pz1-11])for(const i of[1,2,5,6])cols.push([-14.7+i*4.2,z]);
  cols.forEach(([x,z],k)=>P.push([cyl(.72,.8,11.8,x,1+.6+5.9,z,16),k<8?'#8f8c88':'#a8857a'],[new T.BoxGeometry(1.9,.6,1.9).translate(x,1.3,z),'#eee4d2'],[new T.BoxGeometry(2,1.2,2).translate(x,13.6+.0,z),'#eee4d2']));
  P.push([new T.BoxGeometry(34.4,2.4,16.4).translate(0,15.4,pc),'#e4d8c2']);const tri=new T.Shape();tri.moveTo(-17.4,0);tri.lineTo(17.4,0);tri.lineTo(0,7);tri.closePath();const pd=new T.ExtrudeGeometry(tri,{depth:1.2,bevelEnabled:false});P.push([pd.translate(0,16.6,pz1-1),'#e4d8c2']);const rf=new T.ExtrudeGeometry(tri,{depth:15,bevelEnabled:false});P.push([rf.translate(0,16.7,pz0),'#b8a890']);
  const m=mesh(merge(P),vcM,0,0,0,g);m.castShadow=true;m.receiveShadow=true;
  const c=document.createElement('canvas');c.width=2048;c.height=128;const x=c.getContext('2d');x.fillStyle='#e4d8c2';x.fillRect(0,0,2048,128);x.fillStyle='#4a3a28';x.font='bold 84px serif';x.textAlign='center';x.fillText('M·AGRIPPA·L·F·COS·TERTIVM·FECIT',1024,98);mesh(new T.PlaneGeometry(28,1.75),new T.MeshLambertMaterial({map:new T.CanvasTexture(c)}),0,15.4,pz1+.21,g)}
 return{g,R,H}}
// Roman bakery mill and two-wheeled cart, made for pompeii-last-day. Use: mesh(millG,vcM,x,y,z), mesh(cartG,vcM,x,y,z) (cart faces +z)
// Roman bakery mill: hourglass catillus turning on a cone, lava stone (about 1.7 m tall)
const millG=(()=>{const b=new T.LatheGeometry([[0,0],[.62,0],[.62,.5],[.44,.55],[.42,.62],[.05,1.3]].map(p=>new T.Vector2(p[0],p[1])),18);
 const c=new T.LatheGeometry([[.12,.62],[.56,.7],[.62,1.05],[.22,1.18],[.22,1.26],[.62,1.38],[.56,1.72],[.1,1.74]].map(p=>new T.Vector2(p[0],p[1])),18);
 return merge([[b,'#4a4642'],[c,'#3d3a37'],[new T.BoxGeometry(1.7,.12,.14).translate(0,1.2,0),'#6b4a2a']])})();
// Roman two-wheeled cart with spoked wheels (box bed, shafts)
const cartG=(()=>{const P=[[new T.BoxGeometry(1.5,.5,2.4).translate(0,1.05,0),'#7a5532'],[new T.BoxGeometry(1.6,.08,2.5).translate(0,.8,0),'#5e3f22']];for(const s of[-1,1]){P.push([new T.TorusGeometry(.55,.05,6,20).rotateY(Math.PI/2).translate(s*.88,.58,0),'#4a3420'],[cyl(.1,.1,.2,0,0,0,8).rotateZ(Math.PI/2).translate(s*.88,.58,0),'#3a2a18']);for(let k=0;k<8;k++)P.push([new T.BoxGeometry(.04,1.08,.04).rotateX(k*Math.PI/8).translate(s*.88,.58,0),'#5a4028']);P.push([new T.BoxGeometry(.08,.08,2.6).translate(s*.45,.9,2.5),'#6b4a2a'])}return merge(P)})();
// ---------- made for pharos-lighthouse ----------
// add an instanced mesh to a group instead of the scene
const instIn=(p,g,m,list)=>{const k=new T.InstancedMesh(g,m,list.length);list.forEach((a,i)=>put(k,i,...a));k.castShadow=k.receiveShadow=true;k.computeBoundingSphere();p.add(k);return k};
// Triton statue blowing a conch, fish tail curled behind (about 4.6 m tall, faces +z). Use mesh(tritonG,bronzeMaterial,...)
const tritonG=(()=>{const cv=new T.CatmullRomCurve3([[0,1.9,0],[0,1.1,-.25],[0,.45,-.55],[0,.3,-1.2],[0,.75,-1.6],[0,1.35,-1.45]].map(p=>new T.Vector3(...p)));const tg=new T.TubeGeometry(cv,24,1,9);const p=tg.attributes.position,q=new T.Vector3();for(let i=0;i<=24;i++){cv.getPointAt(i/24,q);const k=mix(.42,.07,i/24);for(let j=0;j<=9;j++){const n=i*10+j;p.setXYZ(n,q.x+(p.getX(n)-q.x)*k,q.y+(p.getY(n)-q.y)*k,q.z+(p.getZ(n)-q.z)*k)}}tg.computeVertexNormals();
 const fin=new T.ConeGeometry(.5,.9,3).scale(1,1,.25).rotateX(-.4).translate(0,1.7,-1.4);
 return merge([[tg,'#fff'],[fin,'#fff'],[cyl(.42,.36,1.5,0,2.6,0,12).scale(1,1,.8),'#fff'],[new T.SphereGeometry(.47,12,9).scale(1.2,.7,.85).translate(0,3.35,0),'#fff'],[cyl(.14,.17,.3,0,3.65,0,8),'#fff'],[new T.SphereGeometry(.3,12,10).translate(0,3.98,0),'#fff'],[new T.SphereGeometry(.33,10,6,0,7,0,1.5).translate(0,4.02,-.04),'#fff'],
  [cyl(.11,.09,1,-.42,3.6,.3,7).rotateX(-1.1).translate(0,.9,-.9),'#fff'],[cyl(.11,.09,1,.42,3.6,.3,7).rotateX(-1.1).translate(0,.9,-.9),'#fff'],[new T.ConeGeometry(.2,1.1,10).rotateX(Math.PI/2).translate(0,3.95,.95),'#fff']])})();
// pack donkey with baskets and a bundle of fuel (faces +z, legs swing with manM like people). Use as crowd geometry or InstancedMesh with an 'ph' attribute
const donkeyG=(()=>{const g='#7d746b',b='#5a524b',P=[];for(const[x,z,l]of[[-.15,.4,1],[.15,.4,-1],[-.15,-.42,-1],[.15,-.42,1]])P.push([cyl(.065,.05,.86,x,.43,z,7),b,l]);
 P.push([new T.SphereGeometry(.3,14,10).scale(.95,1,2.05).translate(0,1.0,0),g],[cyl(.11,.16,.6,0,0,0,8).rotateX(.9).translate(0,1.28,.62),g],[new T.SphereGeometry(.14,10,8).scale(1,1.05,2.1).rotateX(.5).translate(0,1.42,.92),g],[new T.SphereGeometry(.09,8,6).translate(0,1.29,1.12),'#cfc6b8'],
  [new T.ConeGeometry(.05,.32,5).translate(-.07,1.68,.78),b],[new T.ConeGeometry(.05,.32,5).translate(.07,1.68,.78),b],[cyl(.03,.015,.6,0,.86,-.66,5).rotateX(-.35),b],
  [new T.BoxGeometry(.24,.42,.6).translate(-.38,1.0,0),'#a7864c'],[new T.BoxGeometry(.24,.42,.6).translate(.38,1.0,0),'#a7864c'],[new T.BoxGeometry(.9,.06,.55).translate(0,1.29,0),'#6b4a2a']);
 for(let i=0;i<5;i++)P.push([cyl(.055,.055,.95,0,0,0,6).rotateZ(Math.PI/2).translate(0,1.38+(i%2)*.1,-.2+i*.1),'#5a3c22']);return merge(P)})();
// Lighthouse of Alexandria at real size (estimates): podium 4 m, square tier 30 m wide to 70 m, cornice, eight-sided tier to 89 m,
// round tier, lantern with the fire at about 100 m, dome and statue on top (113 m). Arched entrance ramp faces +z, door at 16 m.
// Returns {g,sq,oct,top,fire,mirror,mats,hw}: groups to animate; heights are above ground G. hw(y) = half width of the square tier.
function pharos(x0=0,z0=0,G=0){const stone=wallM('.78,.71,.58','.94,.90,.81',['.42','.85']),bronze=LM('#a07a3e',{emissive:'#3a250c'}),dk=LM('#2a221b'),mats=[stone,bronze,dk];
 const flat=g=>{g=g.toNonIndexed();g.computeVertexNormals();return g};const g=new T.Group();g.position.set(x0,G,z0);S.add(g);const sq=new T.Group(),oct=new T.Group(),top=new T.Group();g.add(sq);sq.add(oct);oct.position.y=71.2;oct.add(top);top.position.y=18.6;
 const hw=y=>15-2*(y-4)/66,M=(geo,m,x,y,z,p)=>mesh(geo,m,x,y,z,p);
 M(new T.BoxGeometry(44,4,44),stone,0,2,0,sq);{const P=[];for(const s of[-1,1]){P.push([new T.BoxGeometry(44,1,.7).translate(0,4.5,s*21.65),'#fff'],[new T.BoxGeometry(.7,1,44).translate(s*21.65,4.5,0),'#fff'])}M(merge(P),stone,0,0,0,sq)}
 M(flat(new T.CylinderGeometry(13*Math.SQRT2,15*Math.SQRT2,66,4,1).rotateY(Math.PI/4).translate(0,37,0)),stone,0,0,0,sq);
 {const P=[];for(const y of[26,48])P.push([flat(new T.CylinderGeometry((hw(y)+.35)*Math.SQRT2,(hw(y)+.35)*Math.SQRT2,.8,4,1).rotateY(Math.PI/4).translate(0,y,0)),'#fff']);
  P.push([new T.BoxGeometry(31.6,1.2,31.6).translate(0,70.6,0),'#fff']);for(let i=0;i<4;i++){const a=i*Math.PI/2;for(let k=-7;k<=7;k++){if(Math.abs(k)>6)continue;P.push([new T.BoxGeometry(1.1,.9,.6).translate(k*2.1,71.65,15.4).rotateY(a),'#fff'])}}M(merge(P),stone,0,0,0,sq)}
 {const W=[];for(let f=0;f<4;f++){const a=f*Math.PI/2;for(let y=14;y<67;y+=6.5)for(const u of[-8.5,-3,3,8.5]){if(f==0&&Math.abs(u)<4&&(y<26||y>52))continue;const d=hw(y)-.08;W.push([Math.sin(a)*d+Math.cos(a)*u,y,Math.cos(a)*d-Math.sin(a)*u,.9,1.8,.4,a])}}instIn(sq,box,dk,W)}
 // door and the arched entrance ramp
 M(new T.BoxGeometry(3,4.4,.6),dk,0,18.2,hw(18)-.15,sq);M(new T.CylinderGeometry(1.5,1.5,.6,16).rotateX(Math.PI/2),dk,0,20.4,hw(20.4)-.15,sq);
 {const Lr=52,Hr=16,sh=new T.Shape([new T.Vector2(0,-1),new T.Vector2(Lr,-1),new T.Vector2(Lr,0),new T.Vector2(0,Hr)]);const vd=u=>Hr-Hr*u/Lr;
  for(let uc=9;uc<48;uc+=5.5){const tp=vd(uc+1.7)-1.2,sp=tp-1.7,bs=uc<8.5?4:-.2;if(sp-bs<.8)continue;const h=new T.Path();h.moveTo(uc-1.7,bs);h.lineTo(uc-1.7,sp);h.absarc(uc,sp,1.7,Math.PI,0,true);h.lineTo(uc+1.7,bs);h.lineTo(uc-1.7,bs);sh.holes.push(h)}
  const rg=new T.ExtrudeGeometry(sh,{depth:5,bevelEnabled:false,curveSegments:10});rg.rotateY(-Math.PI/2);rg.translate(2.5,0,hw(16)-.2);M(rg,stone,0,0,0,sq);
  const ang=Math.atan(Hr/Lr),len=Math.hypot(Lr,Hr);for(const s of[-1,1]){const p=M(new T.BoxGeometry(.4,.9,len),stone,s*2.3,Hr/2+.45,hw(16)+Lr/2,sq);p.rotation.x=ang}}
 // Tritons on the corners
 for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const m=mesh(tritonG,bronze,a*14.2,71.2,b*14.2,sq);m.rotation.y=Math.atan2(a,b)}
 // eight-sided tier with windows and cornice, terrace parapet
 M(flat(new T.CylinderGeometry(8.12,8.88,17.8,8,1).rotateY(Math.PI/8).translate(0,8.9,0)),stone,0,0,0,oct);
 {const W=[];for(let f=0;f<8;f++){const a=f*Math.PI/4;for(const y of[4,10.5,15]){const d=8.2-(y/17.8)*.7;W.push([Math.sin(a)*d,y,Math.cos(a)*d,.8,1.6,.4,a])}}instIn(oct,box,dk,W)}
 M(new T.CylinderGeometry(9.5,9.2,.8,8).rotateY(Math.PI/8).translate(0,18.2,0),stone,0,0,0,oct);
 // round tier, lantern, dome and statue
 M(new T.CylinderGeometry(4.2,4.4,8.8,28).translate(0,4.4,0),stone,0,0,0,top);M(new T.CylinderGeometry(4.9,4.9,.5,28).translate(0,9.05,0),stone,0,0,0,top);
 {const P=[];for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;P.push([cyl(.28,.32,5.4,Math.sin(a)*4.1,12,Math.cos(a)*4.1,10),'#fff'])}P.push([new T.CylinderGeometry(4.8,4.8,.7,28).translate(0,15,0),'#fff'],[cyl(1.3,1.6,1.6,0,10.1,0,14),'#fff']);M(merge(P),stone,0,0,0,top)}
 M(new T.SphereGeometry(4.7,28,12,0,Math.PI*2,0,Math.PI/2).scale(1,.5,1).translate(0,15.3,0),stone,0,0,0,top);
 {const st=mesh(person('#fff',true),bronze,0,17.6,0,top);st.scale.setScalar(3.6);mesh(cyl(.1,.1,8,1.15*3.6*.3,21.5,.1,7),bronze,0,0,0,top);M(cyl(1.1,1.3,1.3,0,17,0,12),stone,0,0,0,top)}
 // the fire: flames, glow and light (local origin on the fire bowl, about 100 m up)
 const fire=new T.Group();fire.position.y=10.9;top.add(fire);fire.userData.fl=[];for(let i=0;i<9;i++){const m=new T.Mesh(new T.ConeGeometry(.45+.2*hash(i,1),1.8+hash(i,2),7),new T.MeshBasicMaterial({color:i%2?'#ffb02e':'#ff6a1a',transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));m.position.set((hash(i,3)-.5)*1.4,.9,(hash(i,4)-.5)*1.4);fire.add(m);fire.userData.fl.push(m)}
 const gw=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffa040',blending:T.AdditiveBlending,depthWrite:false,opacity:.9}));gw.scale.setScalar(13);gw.position.y=1.2;fire.add(gw);fire.userData.gw=gw;const pl=new T.PointLight('#ff9a40',30,40,1.3);pl.position.y=1.5;fire.add(pl);fire.userData.pl=pl;
 // bronze mirror on a turning frame inside the lantern
 const mirror=new T.Group();mirror.position.y=10.2;top.add(mirror);const mm=LM('#e8c070',{emissive:'#6a4a14'});mats.push(mm);mesh(new T.CylinderGeometry(1.5,1.5,.12,30).rotateX(Math.PI/2).translate(0,1.6,-2.6),mm,0,0,0,mirror);mesh(new T.TorusGeometry(1.5,.1,6,30).translate(0,1.6,-2.62),bronze,0,0,0,mirror);mesh(cyl(.08,.1,1.6,0,.3,-2.7,6),bronze,0,0,0,mirror);mirror.userData.m=mm;
 return{g,sq,oct,top,fire,mirror,mats,hw}}
// Citadel of Qaitbay (built 1477 on the lighthouse's foundations): keep with round corner towers and a small minaret, inside a walled court with round towers. Returns the group (centre at ground G); gate faces +z.
function qaitbay(x0=0,z0=0,G=0){const st=wallM('.76,.66,.50','.90,.82,.66',['.55','1.1']),g=new T.Group();g.position.set(x0,G,z0);S.add(g);const P=[],w='#fff';
 const mer=(x,z,len,y,rot)=>{const n=Math.floor(len/1.6);for(let i=0;i<n;i+=2){const o=(i+.5)/n*len-len/2;P.push([new T.BoxGeometry(len/n,1.1,1.2).rotateY(rot).translate(x+Math.cos(rot)*o,y+.55,z-Math.sin(rot)*o),w])}};
 P.push([new T.BoxGeometry(30,17,30).translate(0,8.5,0),w]);for(const s of[-1,1]){mer(0,s*14.6,30,17,0);mer(s*14.6,0,30,17,Math.PI/2)}
 for(const a of[-1,1])for(const b of[-1,1]){P.push([cyl(4.6,5,20,a*15,10,b*15,24),w]);for(let i=0;i<12;i+=2){const an=i/12*6.283;P.push([new T.BoxGeometry(1.5,1.1,.9).rotateY(an).translate(a*15+Math.sin(an)*4.3,20.55,b*15+Math.cos(an)*4.3),w])}}
 P.push([cyl(1.8,2.1,10,0,22,0,14),w],[cyl(2.4,2.4,.6,0,27.2,0,14),w],[cyl(1.2,1.4,4,0,29.5,0,12),w],[new T.SphereGeometry(1.4,12,8,0,7,0,1.6).translate(0,31.4,0),w]);
 const W=48,HW=9;for(const s of[-1,1]){P.push([new T.BoxGeometry(W*2,HW,3).translate(0,HW/2,s*W),w],[new T.BoxGeometry(3,HW,W*2).translate(s*W,HW/2,0),w]);mer(0,s*W,W*2,HW,0);mer(s*W,0,W*2,HW,Math.PI/2)}
 for(const[a,b]of[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]])P.push([cyl(5,5.5,12,a*W,6,b*W,20),w]);
 const m=mesh(merge(P),st,0,0,0,g);mesh(new T.BoxGeometry(3.4,5,.8),LM('#2a221b'),0,2.5,W+1.2,g);mesh(new T.BoxGeometry(2.6,4,.8),LM('#2a221b'),0,2,15.2,g);
 {const D=[];for(const s of[-1,1])for(let k=-2;k<=2;k++)D.push([k*5,11,s*15.1,.8,1.6,.4,0],[s*15.1,11,k*5,.8,1.6,.4,Math.PI/2]);instIn(g,box,LM('#2a221b'),D)}g.userData.m=st;return g}
// ---------- made for vasa-warship ----------
// 17th-century diving bell (open at the bottom, about 2.3 m tall, rim at y=0). Use mesh(bellG,LM('#4a4038',{side:T.DoubleSide}),x,y,z)
const bellG=new T.LatheGeometry([[0,2.3],[.5,2.28],[1.05,2.0],[1.25,1.2],[1.4,.05],[1.48,0]].map(p=>new T.Vector2(p[0],p[1])),20);
// 1950s helmet diver: canvas suit, brass helmet, weighted boots (faces +z; limbs swing with manM: add an 'ph' InstancedBufferAttribute like crowd())
const diverG=merge([[cyl(.09,.08,.85,-.12,.43,0,7),'#c8c0ae',1],[cyl(.09,.08,.85,.12,.43,0,7),'#c8c0ae',-1],[cyl(.24,.3,.6,0,.95,0,9),'#d8d0be'],[cyl(.26,.24,.55,0,1.35,0,9),'#d8d0be'],[cyl(.07,.06,.62,-.32,1.3,0,6),'#c8c0ae',-2],[cyl(.07,.06,.62,.32,1.3,0,6),'#c8c0ae',2],[new T.SphereGeometry(.3,14,10).translate(0,1.86,0),'#f0c060'],[new T.CylinderGeometry(.1,.1,.06,10).rotateX(Math.PI/2).translate(0,1.86,.29),'#2a3a44'],[new T.BoxGeometry(.5,.12,.4).translate(0,.04,.06),'#2a2a2a']]);
// windmill tower with conical cap (about 12 m); windmill sails (spin with rotation.z, place 9 m up and 3 m in front): mesh(windmG,vcM,...), mesh(sailG,vcM,...)
const windmG=merge([[cyl(2.2,2.8,9,0,4.5,0,8),'#d8cdb6'],[new T.ConeGeometry(3,3.2,8).translate(0,10.6,0),'#5a4434'],[cyl(.3,.3,1.6,0,9,2.6,6).rotateX(Math.PI/2).translate(0,9,-9),'#4a3828']]);
const sailG=merge([0,1,2,3].map(k=>[new T.BoxGeometry(1.6,9,.15).translate(0,4.5,0).rotateZ(k*Math.PI/2),'#efe3c6']));
// ---------- made for gobekli-tepe-older-than-farming ----------
// carved relief from a 2D outline [[u,v],...] (about 1 m across at s=1), raised d off a flat face. face: 'x+','x-' (side faces, u runs along z) or 'z+' (front face, u runs along x); o = face offset
function relief(pts,s,face,o,u0,v0,d=.045,mir=1){const g=new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1]))),{depth:d,bevelEnabled:false}).toNonIndexed(),p=g.attributes.position,a=p.array;
 const f=face=='x+'?(x,y,z)=>[o+z,v0+s*y,u0+mir*s*x]:face=='x-'?(x,y,z)=>[-o-z,v0+s*y,u0-mir*s*x]:(x,y,z)=>[u0+mir*s*x,v0+s*y,o+z];
 const q=[f(1,0,0),f(0,1,0),f(0,0,1)].map((v,i)=>v.map((c,j)=>c-f(0,0,0)[j]));const det=new T.Vector3(...q[0]).dot(new T.Vector3(...q[1]).cross(new T.Vector3(...q[2])));
 for(let i=0;i<p.count;i++){const r=f(a[i*3],a[i*3+1],a[i*3+2]);a[i*3]=r[0];a[i*3+1]=r[1];a[i*3+2]=r[2]}
 if(det<0)for(let i=0;i<p.count;i+=3)for(let j=0;j<3;j++){const t=a[(i+1)*3+j];a[(i+1)*3+j]=a[(i+2)*3+j];a[(i+2)*3+j]=t}
 g.computeVertexNormals();return g}
const FOXR=[[-.85,.18],[-.6,.1],[-.42,.06],[-.48,-.18],[-.6,-.36],[-.5,-.38],[-.36,-.18],[-.3,-.06],[.12,-.08],[.24,-.3],[.3,-.42],[.38,-.4],[.32,-.22],[.32,-.04],[.42,.06],[.62,.02],[.66,.06],[.48,.18],[.46,.32],[.4,.22],[.34,.3],[.3,.16],[.1,.16],[-.4,.18],[-.62,.24],[-.86,.26]],
 BOARR=[[-.6,0],[-.62,.18],[-.5,.32],[-.3,.38],[-.1,.42],[.1,.44],[.25,.4],[.4,.28],[.55,.14],[.68,.05],[.7,-.03],[.6,-.06],[.62,.06],[.5,0],[.42,-.08],[.36,-.1],[.34,-.36],[.27,-.36],[.24,-.14],[-.3,-.14],[-.34,-.36],[-.41,-.36],[-.44,-.1],[-.56,-.06]],
 VULR=[[0,.5],[.08,.42],[.1,.3],[.3,.38],[.55,.36],[.7,.25],[.5,.18],[.6,.08],[.4,.05],[.45,-.05],[.15,0],[.12,-.25],[.2,-.42],[0,-.34],[-.2,-.42],[-.12,-.25],[-.15,0],[-.45,-.05],[-.4,.05],[-.6,.08],[-.5,.18],[-.7,.25],[-.55,.36],[-.3,.38],[-.1,.3],[-.08,.42]];
// Göbekli Tepe T-shaped limestone pillar, h metres tall (central pillars of Enclosure D are about 5.5 m). Front (narrow edge, the "face") looks +z, base at y=0 (0.3 m more below).
// kind: 'human' (arms, hands, belt, fox-pelt loincloth, fox on the side, like Pillar 18), 'fox', 'boar', 'snake', 'vulture', 'plain'. Use mesh(tPillar(5.5,'human'),pillarM,x,0,z)
function tPillar(h=5.5,kind='human'){const k=h/5.5,P=[],B='#c4b28e',Rc='#f6eedb',sh=h-1.25*k,tw=.42*k,sw=1.25*k,ox=tw/2,oz=sw/2,d=.045*k;
 P.push([new T.BoxGeometry(tw,sh+.3,sw).translate(0,(sh-.3)/2,0),B],[new T.BoxGeometry(tw*1.12,1.25*k,2.05*k).translate(0,sh+.625*k,.28*k),B],[new T.BoxGeometry(tw*1.05,.08*k,1.9*k).translate(0,sh+.02,.24*k),'#c9bc9e']);
 const bar=(sx,a,b,w)=>{const dy=b[1]-a[1],dz=b[0]-a[0],L=Math.hypot(dy,dz);return[new T.BoxGeometry(d*1.2,w,L+w*.6).rotateX(Math.atan2(-dy,dz)).translate(sx*(ox+d*.5),(a[1]+b[1])/2,(a[0]+b[0])/2),Rc]};
 const R=(pts,s,face,u0,v0,mir=1)=>P.push([relief(pts,s,face,face=='z+'?oz:ox,u0,v0,d,mir),Rc]);
 const snake=(sx,u0,v0,n)=>{const c=[];for(let i=0;i<n;i++)c.push(new T.Vector3(sx*(ox+.012),v0-i*.13*k,u0+.11*k*Math.sin(i*1.25)));P.push([new T.TubeGeometry(new T.CatmullRomCurve3(c),n*6,.034*k,5),Rc],[new T.SphereGeometry(.07*k,8,6).scale(.5,1,1.3).translate(sx*(ox+.01),v0+.05*k,u0),Rc])};
 if(kind=='human'){for(const sx of[-1,1]){const S0=[-.42*k,sh-.12*k],E0=[-.32*k,sh-1.15*k],H0=[.5*k,sh-1.55*k];P.push(bar(sx,S0,E0,.15*k),bar(sx,E0,H0,.14*k));
   for(let f=0;f<4;f++)P.push([new T.BoxGeometry(.15*k,.035*k,d).translate(sx*.11*k,sh-1.47*k-f*.05*k,oz+d*.5),Rc])}
  P.push([new T.BoxGeometry(tw+2*d,.15*k,sw+2*d).translate(0,sh-1.85*k,0),Rc]);for(const u of[-.1,0,.1])P.push([new T.BoxGeometry(.05*k,.09*k,d*1.6).translate(u*k,sh-1.85*k,oz+d),'#d3c6a8']);
  R([[-.12,0],[.12,0],[.1,-.5],[.06,-.72],[0,-.9],[-.06,-.72],[-.1,-.5]],k,'z+',0,sh-1.93*k);R(FOXR,.9*k,'x+',0,sh-2.55*k,-1);}
 else if(kind=='fox'){R(FOXR,.95*k,'x+',0,sh*.55,-1);R(FOXR,.95*k,'x-',0,sh*.55,-1)}
 else if(kind=='boar'){R(BOARR,1.0*k,'x+',0,sh*.42,-1);R(BOARR,1.0*k,'x-',0,sh*.42,-1);R(FOXR,.6*k,'x+',0,sh*.82,-1)}
 else if(kind=='snake'){for(const sx of[-1,1])for(const u of[-.32,0,.32])snake(sx,u*k,sh*.92-Math.abs(u)*.4,9)}
 else if(kind=='vulture'){R(VULR,.9*k,'x+',0,sh*.62);R(VULR,.9*k,'x-',0,sh*.62);R([[-.22,0],[.22,0],[.18,.12],[0,.2],[-.18,.12]],k,'x+',0,sh*.25)}
 return merge(P)}
// goitered gazelle (shoulder about 0.75 m, faces +z; legs swing with manM like people: add an 'ph' attribute, see crowd())
const gazelleG=(()=>{const c='#b98a58',w='#efe6d6',dk='#4a3526',P=[];for(const[x,z,l]of[[-.1,.32,1],[.1,.32,-1],[-.1,-.3,-1],[.1,-.3,1]])P.push([cyl(.035,.022,.66,x,.36,z,6),c,l],[cyl(.024,.02,.06,x,.02,z,5),dk,l]);
 P.push([new T.SphereGeometry(.2,14,10).scale(.8,.9,2.2).translate(0,.76,0),c],[new T.SphereGeometry(.17,12,8).scale(.78,.5,2).translate(0,.66,0),w],[new T.BoxGeometry(.012,.05,.6).translate(.16,.72,0),dk],[new T.BoxGeometry(.012,.05,.6).translate(-.16,.72,0),dk],
  [cyl(.05,.08,.42,0,0,0,7).rotateX(.55).translate(0,.98,.42),c],[new T.SphereGeometry(.07,10,8).scale(1,1,2).rotateX(.4).translate(0,1.17,.56),c],[new T.SphereGeometry(.04,8,6).translate(0,1.12,.68),dk],
  [new T.ConeGeometry(.02,.34,5).rotateX(-.45).translate(-.04,1.36,.48),dk],[new T.ConeGeometry(.02,.34,5).rotateX(-.45).translate(.04,1.36,.48),dk],[new T.ConeGeometry(.025,.12,4).rotateZ(.9).translate(-.08,1.24,.5),c],[new T.ConeGeometry(.025,.12,4).rotateZ(-.9).translate(.08,1.24,.5),c],[cyl(.025,.012,.16,0,.8,-.46,5).rotateX(-.3),dk]);return merge(P)})();
// clump of wild wheat, about 0.9 m tall (seven stalks with ears). Instance it with vcM: inst(wheatG,vcM,list)
const wheatG=(()=>{const P=[];for(let i=0;i<7;i++){const a=i*2.4,r=i?.07+.03*hash(i,7):0,x=Math.cos(a)*r,z=Math.sin(a)*r,h=.7+.22*hash(i,8),lean=(hash(i,9)-.5)*.3;P.push([cyl(.006,.009,h,0,h/2,0,3).rotateZ(lean).translate(x,0,z),'#b79a52'],[new T.BoxGeometry(.025,.13,.018).rotateZ(lean).translate(x-Math.sin(lean)*h,h+.05,z),'#d8b866'],[new T.BoxGeometry(.06,.006,.012).rotateZ(.6).translate(x-Math.sin(lean)*h,h+.1,z),'#e2c77a'])}return merge(P)})();
// ---------- made for pont-du-gard-one-drop ----------
// one tier of an arched bridge or aqueduct: wall from x0 to x1 with n equal arches, base yb, arch springing ys, top yt, piers 'pier' wide,
// 'depth' thick (centred on z = 0). Returns the mesh (move/rotate it). Pont du Gard: archWall(-71,71,6,-4,11,22,5.8,6.4,m) etc.
function archWall(x0,x1,n,yb,ys,yt,pier,depth,m){const s=new T.Shape();s.moveTo(x0,yb);const sp=(x1-x0)/n;
 for(let i=0;i<n;i++){const L=x0+i*sp+pier/2,R=x0+(i+1)*sp-pier/2,c=(L+R)/2,r=(R-L)/2;s.lineTo(L,yb);s.lineTo(L,ys);for(let k=1;k<16;k++){const a=Math.PI-k/16*Math.PI;s.lineTo(c+r*Math.cos(a),ys+r*Math.sin(a))}s.lineTo(R,ys);s.lineTo(R,yb)}
 s.lineTo(x1,yb);s.lineTo(x1,yt);s.lineTo(x0,yt);const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:1});g.translate(0,0,-depth/2);g.computeVertexNormals();return mesh(g,m)}
// thin round rod from point a to point b (pipes, poles). r = radius
function rod(a,b,r,m,seg=8){const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length();const g=new T.CylinderGeometry(r,r,l,seg);g.rotateX(Math.PI/2);const k=mesh(g,m,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);k.lookAt(b[0],b[1],b[2]);return k}
// Roman castellum divisorium (water distribution basin, like the one at Nîmes): round basin 5.5 m across and 1 m deep, the aqueduct
// channel enters from -x through a 1.2 m gap, ten 40 cm outlets in the wall facing +x feed lead pipes. G = level of the paving around it.
// Returns {water: y of the water surface, holes: [[x,y,z,angle]] outlet centres on the outer wall}
function castellum(cx,cz,G,stone){const gap=.52;const pr=[[2.75,-1.02],[2.75,.38],[2.9,.45],[3.4,.45],[3.5,.38],[3.5,-1.8]].map(p=>new T.Vector2(p[0],p[1]));
 const g=new T.LatheGeometry(pr,64,-Math.PI/2+gap/2,Math.PI*2-gap);mesh(g,stone,cx,G,cz).material.side=T.DoubleSide;
 mesh(new T.CircleGeometry(2.76,40).rotateX(-Math.PI/2),LM('#9a8a70'),cx,G-1.0,cz);
 // paving and a low parapet with an opening to the east, where the pipes leave
 const P=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=i*1.9,z=j*1.9;if(Math.hypot(x,z)<3.6||(x>2&&Math.abs(z)<4.4))continue;P.push([cx+x,G-.12,cz+z,1.86,.26,1.86,0])}
 inst(box,stone,P,(i)=>CO.setRGB(.86+.1*hash(i,3),.8+.08*hash(i,3),.66+.06*hash(i,4)));
 const W=[];for(const s of[-1,1])W.push([cx-.6,G+.45,cz+s*6.6,13.2,.9,.5,0]);W.push([cx-6.9,G+.45,cz-3.7,.5,.9,5.8,0],[cx-6.9,G+.45,cz+3.7,.5,.9,5.8,0]);inst(box,stone,W);
 const holes=[];const dk=new T.MeshBasicMaterial({color:'#15110d'});for(let k=0;k<10;k++){const a=(k-4.5)*.13;holes.push([cx+3.5*Math.cos(a),G-.72,cz+3.5*Math.sin(a),a]);
  const h=mesh(new T.CircleGeometry(.2,14),dk,cx+2.74*Math.cos(a),G-.72,cz+2.74*Math.sin(a));h.lookAt(cx,G-.72,cz)}
 return{water:G-.3,holes}}
// Roman baths: plastered hall with a domed hot room, an apse and tiled roofs (about 30 x 18 m, 15 m to the dome top), long side along x
function bathhouse(x,z,y){const pl=LM('#e7d9bd'),tl=LM('#a8502e'),dk=LM('#2a211a');sc(mesh(box,pl,x,y+4,z),30,8.6,18);sc(mesh(prism(),tl,x-5,y+9,z),20,2,19);
 mesh(cyl(6.6,6.6,3,0,0,0,24),pl,x+8,y+9.6,z);mesh(new T.SphereGeometry(6.4,24,12,0,6.3,0,1.57),LM('#cfc3aa'),x+8,y+11,z);mesh(cyl(1,1,.6,0,0,0,12),pl,x+8,y+17.3,z);
 const ap=mesh(new T.CylinderGeometry(5,5,7,20,1,false,0,Math.PI),pl,x+15,y+3.5,z);mesh(new T.SphereGeometry(5,20,8,0,Math.PI,0,1.57),tl,x+15,y+7,z).rotation.y=Math.PI/2;
 const L2=[];for(let i=0;i<7;i++)for(const s of[-1,1])L2.push([x-12+i*4,y+5.5,z+s*9.05,1.4,2.6,.15,0]);inst(new T.BoxGeometry(1,1,1),dk,L2);
 for(let i=0;i<5;i++)sc(mesh(cyl(.35,.4,1,0,.5,0,10),pl,x-13+i*3,y,z+11),1,5.2,1);sc(mesh(box,tl,x-7,y+5.6,z+11),15,.5,3.2)}
// ---------- made for great-wall-whole-story ----------
// hip roof with a ridge: w along x, d along z, h tall, eaves overhang o, base centre at x,y,z. Returns parts for merge([...]): merge([...hipRoof(10,6,3)])
function hipRoof(w,d,h,o=1.2,x=0,y=0,z=0){const W=w/2+o,D=d/2+o,r=Math.max(0,W-D);const P=[[-W,0,-D],[W,0,-D],[W,0,D],[-W,0,D],[-r,h,0],[r,h,0]];const F=[[0,4,5],[0,5,1],[1,5,2],[2,5,4],[2,4,3],[3,4,0]];const a=[];
 for(const f of F)for(const i of f)a.push(...P[i]);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(a),3));g.computeVertexNormals();
 const e=new T.BoxGeometry(2*W+.4,.35,2*D+.4).translate(0,-.1,0);return[[g.translate(x,y,z),'#3b3d42'],[e.translate(x,y,z),'#2c2d31']]}
// horse with rider (faces +z, hooves at y=0, about 2.5 m to the rider's head). Legs swing like people (limb attribute): use it with crowd() or army()
const horseG=((coat='#6b4a2e',cloth='#5a3424')=>{const P=[],dk='#2a1d14';
 for(const[x,z,l]of[[-.2,.62,1],[.2,.62,-1],[-.2,-.62,-1],[.2,-.62,1]])P.push([cyl(.08,.055,1.02,x,.52,z,7),coat,l],[cyl(.065,.07,.1,x,.04,z,7),dk,l]);
 P.push([new T.SphereGeometry(.45,14,10).scale(.78,.8,1.75).translate(0,1.22,0),coat],[cyl(.17,.26,.8,0,0,0,9).rotateX(.75).translate(0,1.55,.72),coat],[new T.SphereGeometry(.17,10,8).scale(.8,.9,1.9).rotateX(.6).translate(0,1.86,1.08),coat],
  [new T.BoxGeometry(.06,.5,.55).rotateX(.75).translate(0,1.72,.68),dk],[cyl(.07,.03,.75,0,1.0,-.85,6).rotateX(.35),dk],[new T.ConeGeometry(.05,.18,4).translate(-.07,2.08,.92),coat],[new T.ConeGeometry(.05,.18,4).translate(.07,2.08,.92),coat],
  [new T.BoxGeometry(.7,.12,.8).translate(0,1.58,-.05),'#4a3020'],
  [cyl(.19,.23,.62,0,1.98,-.08,9),cloth],[cyl(.075,.065,.66,-.3,1.48,-.02,6).rotateZ(.35).translate(-.48,.5,0),cloth],[cyl(.075,.065,.66,.3,1.48,-.02,6).rotateZ(-.35).translate(.48,.5,0),cloth],
  [cyl(.055,.05,.5,-.24,2.02,.15,6).rotateX(-1.0).translate(0,.1,-.05),cloth],[cyl(.055,.05,.5,.24,2.02,.15,6).rotateX(-1.0).translate(0,.1,-.05),cloth],
  [new T.SphereGeometry(.13,10,8).translate(0,2.44,-.06),skin],[new T.ConeGeometry(.19,.24,10).translate(0,2.6,-.06),'#3a2a1c']);return merge(P)})();
// Ming brick watchtower (merged geometry, colours per vertex). Origin = centre of the wall walkway; the wall runs along z. 11 x 11 m, rises 8.6 m above the walkway
// and 7.5 m below it into the wall. roof=true adds a small roofed room on top. Use with a brick material that has vertexColors.
function watchtowerG(roof=false,ruin=0){const P=[],B='#bdb7ad',D='#1d1a17',H=ruin?8.6-ruin:8.6;P.push([new T.BoxGeometry(11,H+7.5,11).translate(0,(H-7.5)/2,0),B],[new T.BoxGeometry(11.6,.4,11.6).translate(0,H-.2,0),'#a9a399']);
 for(let f=0;f<4;f++){const a=f*Math.PI/2;for(const u of[-3.2,0,3.2]){if(ruin&&u>0)continue;const isDoor=(f%2==0)&&u==0;const w=isDoor?1.5:1,h=isDoor?2.5:1.7,y=isDoor?1.25:3.6;
  P.push([new T.BoxGeometry(w,h,.3).translate(u,y,5.42).rotateY(a),D],[new T.CylinderGeometry(w/2,w/2,.3,10,1,false,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2).translate(u,y+h/2,5.42).rotateY(a),D])}
  if(!ruin)for(let k=-5;k<=5;k+=2)P.push([new T.BoxGeometry(1.1,1.3,.55).translate(k,H+.6,5.25).rotateY(a),B])}
 if(roof&&!ruin){P.push([new T.BoxGeometry(4.5,2.6,4.5).translate(0,H+1.3,0),'#a8392c'],...hipRoof(4.5,4.5,1.8,.8,0,H+2.6,0))}
 return merge(P)}
// Ming gate tower over a pass (like Shanhai Pass): brick platform 30 x 16 x 13 m with an arched tunnel along z, two-storey hall with red columns and hip roofs.
// Returns {g,doors:[left,right]}: groups to swing open (rotation.y). Gate faces -z (outside). Use: const G=gateTower(x,y,z,ry,brickMaterial)
function gateTower(x,y,z,ry,bm){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;S.add(g);const B='#c2bcb2',D='#141210',RD='#9a2d22',P=[];
 for(const s of[-1,1])P.push([new T.BoxGeometry(12.5,13,16).translate(s*8.75,6.5,0),B]);P.push([new T.BoxGeometry(5,4.2,16).translate(0,10.9,0),B]);
 for(const s of[-1,1])P.push([new T.CylinderGeometry(2.5,2.5,16,14,1,true,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2).translate(0,6.3,0),D]);
 for(const s of[-1,1])for(let k=-14;k<=14;k+=2.2)P.push([new T.BoxGeometry(1.2,1.3,.6).translate(k,13.65,s*7.7),B]);
 const m=mesh(merge(P),bm,0,0,0,g);
 const Q=[[new T.BoxGeometry(5,6.3,15.6).translate(0,3.15,0),D]];
 Q.push([new T.BoxGeometry(22,.6,11).translate(0,13.3,0),'#8a8378'],[new T.BoxGeometry(19,6.5,8).translate(0,16.85,0),RD],...hipRoof(19,8,3.4,2.2,0,20.1,0),[new T.BoxGeometry(15,4.2,6).translate(0,22.3,0),RD],...hipRoof(15,6,3.6,2,0,24.4,0));
 for(const s of[-1,1])for(let k=-8.5;k<=8.5;k+=2.4)Q.push([cyl(.28,.3,6.5,k,16.85,s*4.3,8),'#7a1f18']);
 for(const s of[-1,1])for(let k=-7.2;k<=7.2;k+=2.4)Q.push([new T.BoxGeometry(1.2,1.6,.2).translate(k,17.5,s*4.05),'#2a1a14'],[new T.BoxGeometry(1,1.2,.2).translate(k*.95,22.4,s*3.05),'#2a1a14']);
 Q.push([new T.BoxGeometry(4.2,1.3,.2).translate(0,21.6,-3.15),'#1d2a3a'],[new T.BoxGeometry(4.2,1.3,.2).translate(0,21.6,3.15),'#1d2a3a']);
 mesh(merge(Q),new T.MeshLambertMaterial({vertexColors:true}),0,0,0,g);
 const doors=[];for(const s of[-1,1]){const d=new T.Group();d.position.set(s*2.45,0,-7.9);g.add(d);const dm=mesh(new T.BoxGeometry(2.45,6,.25).translate(-s*1.22,3,0),LM('#5a2e1a'),0,0,0,d);const st=[];for(let i=0;i<5;i++)for(let j=0;j<6;j++)st.push([-s*(.3+i*.47),.6+j*.95,-.16,.12,.12,.06]);instIn(d,box,LM('#c9a24a',{emissive:'#3a2a08'}),st);doors.push(d)}
 return{g,doors}}
// Han dynasty beacon tower of rammed earth and reed layers: 8 m square at the base, 6 m at the top, 9 m tall, with a parapet and a ladder. Origin at ground centre.
function beaconTowerG(){const P=[],E='#c9b08a';const tw=new T.CylinderGeometry(3*Math.SQRT2,4*Math.SQRT2,9,4,1).rotateY(Math.PI/4).translate(0,4.5,0).toNonIndexed();tw.computeVertexNormals();P.push([tw,E]);
 for(let f=0;f<4;f++){const a=f*Math.PI/2;P.push([new T.BoxGeometry(6,1.1,.45).translate(0,9.55,2.78).rotateY(a),E])}
 P.push([new T.BoxGeometry(2.4,2,2.4).translate(-1.2,10,-1.2),'#b89c74'],[new T.BoxGeometry(.1,9.5,.5).rotateX(-.45).translate(0,4.6,5.7),'#5a4028']);for(let k=0;k<12;k++)P.push([new T.BoxGeometry(.6,.06,.06).translate(0,.5+k*.75,4.15+k*.33),'#5a4028']);return merge(P)}
// brick kiln: domed clay mound 7 m across with a fire mouth facing +z and a chimney; stacks of fired bricks beside it. Origin at ground centre.
function kilnG(){const P=[[new T.SphereGeometry(3.6,18,10,0,Math.PI*2,0,Math.PI/2).scale(1,.85,1),'#9a6a44'],[cyl(3.7,3.9,.8,0,.4,0,18),'#86593a'],[new T.BoxGeometry(1.3,1.3,.6).translate(0,.75,3.45),'#1a0f08'],[cyl(.5,.65,2.4,1.4,3.6,-1,8),'#7a5236']];
 for(let s=0;s<3;s++)for(let i=0;i<4;i++)for(let j=0;j<5;j++)P.push([new T.BoxGeometry(.4,.1,.2).translate(5+s*1.4+(j%2)*.02,.06+i*.11+j*0,-1+j*.21+(i%2)*.05),i%2?'#8d8b86':'#9a9792']);
 for(let s=0;s<3;s++)P.push([new T.BoxGeometry(1.2,.8,1.1).translate(5+s*1.4,.4,2.2),'#93908a']);return merge(P)}
// ---------- made for carthage-hidden-harbor ----------
// Punic war galley (quinquereme-like): about 40 m long, 5 m beam (6.6 m over the oar boxes), bronze ram at the bow (+z), stern curling up at -z.
// Waterline at y=0. Merged geometry with vertex colours: mesh(galleyG,vcM,...) or inst(galleyG,vcM,list)
const galleyG=(()=>{const g=new T.BoxGeometry(1,1,1,4,3,30),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getZ(i)*2,y=p.getY(i)+.5,x=p.getX(i);const w=Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.4)),.55);
  p.setXYZ(i,x*5*w*(.35+.65*y),y*3.1-1.3+(u>0?1.1*Math.pow(u,3):2.6*Math.pow(-u,4)),u*19)}g.computeVertexNormals();
 const P=[[g,'#4a3322'],[new T.BoxGeometry(6.4,.9,26).translate(0,1.35,.5),'#6e4a2c'],[new T.BoxGeometry(6.5,.22,26.4).translate(0,1.85,.5),'#a8352a'],[new T.BoxGeometry(3.6,.25,30).translate(0,1.95,0),'#9a7650'],
  [new T.ConeGeometry(.55,3.4,8).rotateX(Math.PI/2).translate(0,-.25,20.3),'#a77d36'],[new T.BoxGeometry(.9,.5,1.6).translate(0,.25,18.6),'#a77d36'],
  [new T.SphereGeometry(.32,10,8).translate(.95,1.15,16.6),'#efe8d8'],[new T.SphereGeometry(.32,10,8).translate(-.95,1.15,16.6),'#efe8d8'],[new T.SphereGeometry(.15,8,6).translate(1.2,1.15,16.75),'#111'],[new T.SphereGeometry(.15,8,6).translate(-1.2,1.15,16.75),'#111'],
  [new T.TorusGeometry(1.5,.28,6,14,Math.PI*1.1).rotateY(Math.PI/2).translate(0,4.3,-19.4),'#4a3322'],[new T.BoxGeometry(2.6,1.2,4).translate(0,2.6,-15),'#7a5a3a'],[new T.CylinderGeometry(.18,.22,7,6).translate(0,5.3,4),'#5b4126'],
  [new T.BoxGeometry(.5,.5,6).translate(-2,2.1,3),'#e9dcc0'],[new T.BoxGeometry(.12,1.6,.12).translate(1.4,1.2,-17.5).rotateX(.4),'#3a2618']];return merge(P)})();
// a galley that moves: returns a group; oars (2 banks x 24 per side) rowed by rowGalley(g,t,strength)
function galley(){const b=new T.Group();mesh(galleyG,vcM,0,0,0,b);const og=new T.BoxGeometry(1,1,1).translate(.5,0,0);const m=new T.InstancedMesh(og,LM('#8a6640'),96);m.castShadow=true;b.add(m);b.userData.oars=m;S.add(b);return b}
function rowGalley(b,t,k=1){const m=b.userData.oars;let n=0;for(const s of[-1,1])for(let r=0;r<2;r++)for(let i=0;i<24;i++){const ph=t*3.2;const sw=k*.42*Math.sin(ph),tl=-.42-r*.12+k*.14*Math.cos(ph);
  E.set(0,(s>0?0:Math.PI)+s*sw,tl,'YXZ');Q.setFromEuler(E);m.setMatrixAt(n++,M4.compose(V.set(s*3.2,1.2+r*.35,-11+i*1.05+r*.5),Q,SC.set(7.2-r*.8,.1,.12)))}m.instanceMatrix.needsUpdate=true}
// roofed ship sheds of Carthage's war harbour. list = [[x,z,ry],...]: centre of the open front, ry turns the shed so it runs from the front back along +z.
// Each shed: W wide, L deep, slipway from the water (front, y=-1.2) up to the back (y=2.2), two Ionic columns at the front, a warehouse storey above, gabled roof.
// Returns {roof, ms}: roof = InstancedMesh of the roofs (one per shed, recolour to highlight); ms = every mesh (scale them to make the sheds vanish)
function shipSheds(list,m,L=30,W=6){const ms=[],A=(lx,ly,lz,sx,sy,sz)=>list.map(([x,z,r])=>[x+Math.cos(r)*lx+Math.sin(r)*lz,ly,z-Math.sin(r)*lx+Math.cos(r)*lz,sx,sy,sz,r]);const add=(g,mm,l,c)=>{const k=inst(g,mm,l,c);ms.push(k);return k};
 const colG=merge([[cyl(.42,.48,6.6,0,3.5,0,12),'#fff'],[cyl(.62,.66,.4,0,.2,0,12),'#fff'],[new T.BoxGeometry(1.5,.38,.82).translate(0,6.95,0),'#fff'],[new T.CylinderGeometry(.22,.22,.82,10).rotateX(Math.PI/2).translate(.62,6.86,0),'#fff'],[new T.CylinderGeometry(.22,.22,.82,10).rotateX(Math.PI/2).translate(-.62,6.86,0),'#fff']]);
 const colM=new T.MeshLambertMaterial({vertexColors:true,color:'#efe6d2'});
 add(box,m,A(-W/2,5,L/2,.7,10,L));add(box,m,A(0,5,L,W,10,.6));add(box,m,A(0,8.2,.2,W,1.1,1.3));add(box,m,A(0,10.3,.25,W,3.1,.5));
 add(box,LM('#8f7a5c'),A(0,.5,L/2-2,W-.7,.5,L+5).map((a,i)=>a.concat([-.11])));
 add(colG,colM,[...A(-1.35,0,.9,1,1,1),...A(1.35,0,.9,1,1,1)]);
 add(box,dark,[...A(-1.5,10.5,0,.8,1,.1),...A(1.5,10.5,0,.8,1,.1)]);
 const roof=add(prism().rotateY(Math.PI/2),roofM,A(0,12.6,L/2,W+.25,1.6,L+.6),i=>CO.set(['#b4583a','#a44d33','#c06a45'][i%3]));return{roof,ms}}
// round admiral's tower on a podium: 7 m radius, about 24 m to the roof point, open colonnade at the top. Origin at ground centre.
const towerG=(()=>{const P=[[cyl(9,9.6,2.4,0,1.2,0,32),'#cdb892'],[cyl(7,7.3,15,0,9.9,0,28),'#e3d3b0'],[cyl(7.7,7.7,.8,0,17.7,0,28),'#cdb892'],[cyl(7.2,7.2,.5,0,18.3,0,28),'#cdb892'],[cyl(6.4,6.4,.5,0,22.6,0,28),'#cdb892'],
  [new T.ConeGeometry(7.4,4,28).translate(0,25.1,0),'#a44d33'],[cyl(.08,.08,4,0,28.5,0,6),'#5b4126'],[new T.BoxGeometry(.05,1.2,2).translate(0,30,1),'#7a2a7a'],[new T.BoxGeometry(2.4,3.2,.4).translate(0,4.2,7.1),'#3a2a1e']];
 for(let i=0;i<12;i++){const a=i/12*6.283;P.push([cyl(.32,.36,4,Math.cos(a)*6.4,20.5,Math.sin(a)*6.4,8),'#efe6d2'])}for(let i=0;i<14;i++){const a=i/14*6.283+.2;P.push([new T.BoxGeometry(.9,1.4,.3).rotateY(-a+Math.PI/2).translate(Math.cos(a)*7.1,13,Math.sin(a)*7.1),'#3a2a1e'])}return merge(P)})();
// transport amphora about 1.1 m tall (Punic torpedo-shaped jar), base at y=0
const amphoraG=(()=>{const pts=[[0,0],[.08,.05],[.16,.25],[.2,.55],[.19,.85],[.12,.98],[.07,1.02],[.08,1.1],[0,1.1]].map(([r,y])=>new T.Vector2(r,y));return merge([[new T.LatheGeometry(pts,10),'#c27a4c'],[new T.TorusGeometry(.07,.025,5,8,Math.PI).translate(.13,.95,0),'#b06a40']])})();
// chain link geometry (about 0.5 m long) for harbour chains: instance it along a catenary
const linkG=new T.TorusGeometry(.2,.06,5,10).scale(1.3,1,1);
// ziggurat (Etemenanki-style stepped tower, metres): stages [width, depth, height], south stairs on +z.
// ziggurat(m, templeM) -> group with feet at y 0 (all stage boxes, pilasters and stairs use m; the top temple uses templeM)
const ZIG_ST=[[91,91,33],[78,78,18],[60,60,6],[51,51,6],[42,42,6],[33,33,6],[24,21,15]];
const ZIG_Y=ZIG_ST.reduce((a,s,i)=>{a.push(a[i]+s[2]);return a},[0]);
function ziggurat(m,templeM,o={}){const g=new T.Group(),bx=(x,y,z,sx,sy,sz)=>{const k=new T.Mesh(box,m);k.position.set(x,y,z);k.scale.set(sx,sy,sz);k.castShadow=k.receiveShadow=!o.ghost;g.add(k);return k},L=[];
 ZIG_ST.slice(0,6).forEach(([w,d,h],i)=>{bx(0,ZIG_Y[i]+h/2,0,w,h,d);if(i<2)for(let s=0;s<4;s++)for(let u=-w/2+3;u<=w/2-3;u+=5.5){if(s==0&&Math.abs(u)<7)continue;const a=s*Math.PI/2,c=Math.round(Math.cos(a)),n=Math.round(Math.sin(a)),r=w/2+.45;L.push([c*u+n*r,ZIG_Y[i]+h/2,-n*u+c*r,c?2:1,h,c?1:2])}});
 // main stair straight out from the south face, two side stairs along the face, all reaching the top of stage 1
 const sh=.3,N=Math.round(33/sh);for(let k=0;k<N;k++){const y=(k+1)*sh,zz=45.5+50*(1-(k+.5)/N);L.push([0,y/2,zz,9.5,y,50/N+.02]);
  for(const s of[-1,1])L.push([s*(45-37*(k+.5)/N),y/2,49.5,37/N+.02,y,8])}
 for(const s of[-1,1])for(let k=0;k<24;k++){const zz=45.5+50*(1-(k+.5)/24),y=33*(k+1)/24;L.push([s*5.4,y/2+.5,zz,1.3,y+1,50/24+.05])}
 // gatehouse where the stairs meet
 L.push([0,33+4,42,12,8,6.5]);
 // smaller stairs on each terrace, running along the south face of the next stage
 for(let i=1;i<6;i++){const w=ZIG_ST[i][0],d=ZIG_ST[i][1],h=ZIG_ST[i][2],y0=ZIG_Y[i],n=Math.round(h/sh),run=w/2-3;for(let k=0;k<n;k++){const y=(k+1)*sh;L.push([run-(k+.5)/n*run,y0+y/2,d/2+1.6,run/n+.02,y,3.2])}}
 const I=new T.InstancedMesh(box,m,L.length);L.forEach((a,i)=>put(I,i,a[0],a[1],a[2],a[3],a[4],a[5]));I.castShadow=I.receiveShadow=!o.ghost;g.add(I);
 // temple on top: walls round a roofed court, doors on the south, a crown of battlements
 const[tw,td,th]=ZIG_ST[6],y6=ZIG_Y[6],tb=(x,y,z,sx,sy,sz)=>{const k=new T.Mesh(box,templeM);k.position.set(x,y6+y,z);k.scale.set(sx,sy,sz);k.castShadow=k.receiveShadow=!o.ghost;g.add(k)};
 tb(0,th/2-.5,-td/2+2,tw,th-1,4);tb(-tw/2+2,th/2-.5,0,4,th-1,td);tb(tw/2-2,th/2-.5,0,4,th-1,td);tb(-7,th/2-.5,td/2-2,10,th-1,4);tb(7,th/2-.5,td/2-2,10,th-1,4);tb(0,th-1.5,td/2-2,4,3,4);tb(0,th-.6,0,tw-.2,.8,td-.2);
 for(let u=-tw/2+1;u<tw/2;u+=2.4)for(const zz of[-td/2+.6,td/2-.6])tb(u,th+.6,zz,1.2,1.4,1.2);for(let u=-td/2+3;u<td/2-1;u+=2.4)for(const xx of[-tw/2+.6,tw/2-.6])tb(xx,th+.6,u,1.2,1.4,1.2);
 return g}
// ---------- made for cuba-only-90-miles ----------
// painted concrete marker buoy like the one at Key West's southernmost point (about 3.7 m tall, 2.1 m wide). Text faces -z before you turn it.
// Returns the mesh; base at x,y,z. lines = text on the bands from top to bottom
function southBuoy(x,y,z,lines=['THE','SOUTHERNMOST POINT','CONTINENTAL U.S.A.','90 MILES TO CUBA','KEY WEST, FL']){
 const pr=[[0,0],[1.12,0],[1.16,.1],[1.12,.32],[1.08,.8],[1.05,1.3],[1.03,1.8],[1.02,2.3],[1.0,2.62],[.96,2.9],[.84,3.18],[.62,3.45],[.34,3.62],[0,3.68]].map(([r,h])=>new T.Vector2(r,h));
 const g=new T.LatheGeometry(pr,64);const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)uv.setY(i,p.getY(i)/3.68);
 const c=document.createElement('canvas');c.width=2048;c.height=1024;const x2=c.getContext('2d');const band=(a,b,col)=>{x2.fillStyle=col;x2.fillRect(0,(1-b)*1024,2048,(b-a)*1024)};
 band(0,.17,'#b8272a');band(.17,.27,'#151515');band(.27,.75,'#f0c52e');band(.75,.84,'#151515');band(.84,1,'#b8272a');
 x2.save();x2.textAlign='center';x2.fillStyle='#151515';const cx=1024;
 x2.font='bold 52px sans-serif';x2.fillText(lines[0],cx,330);x2.font='bold 74px sans-serif';x2.fillText(lines[1],cx,420);x2.font='bold 52px sans-serif';x2.fillText(lines[2],cx,490);
 x2.font='bold 82px sans-serif';x2.fillStyle='#151515';x2.fillText(lines[3],cx,640);x2.fillStyle='#f0e8d8';x2.font='bold 46px sans-serif';x2.fillText(lines[4],cx,780);
 // conch shell outline
 x2.strokeStyle='#151515';x2.lineWidth=8;x2.beginPath();x2.moveTo(cx-60,560);x2.quadraticCurveTo(cx,500,cx+70,545);x2.quadraticCurveTo(cx+20,585,cx-60,560);x2.stroke();x2.restore();
 const tx2=new T.CanvasTexture(c);tx2.colorSpace=T.SRGBColorSpace;tx2.anisotropy=8;
 const m=mesh(g,new T.MeshLambertMaterial({map:tx2}),x,y,z);sc(mesh(new T.CylinderGeometry(1.5,1.6,.18,32),grey,x,y+.02,z),1,1,1);return m}
// soft white foam texture (V-shaped wake) shared by ships and boats
function steelFoam(){if(steelFoam.t)return steelFoam.t;const c=document.createElement('canvas');c.width=128;c.height=512;const x=c.getContext('2d');for(let i=0;i<2600;i++){const v=hash(i,1),s=(hash(i,2)-.5)*2,spread=.12+.85*v;const px=64+s*spread*60,py=v*512;x.fillStyle=`rgba(255,255,255,${(1-v)*.5*hash(i,3)})`;x.beginPath();x.arc(px,py,2+5*hash(i,4)*(1-v*.5),0,7);x.fill()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return steelFoam.t=t}
// steel ship at real size, bow toward +z, waterline at y = 0. kind: 'destroyer' (119 m, grey, guns), 'freighter' (150 m, cranes and
// long canvas-covered deck cargo unless cargo=false), 'tanker' (183 m, pipes on deck, superstructure aft). Returns the group; it also trails a foam wake.
function steelShip(kind='destroyer',cargo=true){
 const K={destroyer:[119,12.5,4.4,5.5,[.47,.50,.54]],freighter:[150,20,8,7,[.16,.18,.2]],tanker:[183,32,10,6,[.30,.11,.10]]}[kind];const[Ln,B,D,fb,hc]=K;
 const g=new T.BoxGeometry(1,1,1,6,4,40),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const u=p.getZ(i),yy=p.getY(i)+.5,xx=p.getX(i);let wd=1;if(u>.18)wd=Math.pow(Math.cos((u-.18)/.32*Math.PI/2),kind=='tanker'?.55:.8);if(u<-.42)wd*=.86+.14*Math.cos((-.42-u)/.08*Math.PI/2);
  wd*=.78+.22*Math.sqrt(yy);const sh=yy>.9?Math.pow(Math.max(0,u),2)*fb*1.4+Math.pow(Math.max(0,-u-.2),2)*fb*.5:0;p.setXYZ(i,xx*B*wd,mix(-D,fb,yy)+sh,u*Ln)}
 g.computeVertexNormals();const hm=mat({color:'#fff'},`vec3 b=vec3(${hc.join(',')});float n=.85+.3*fb(vec2(wp.x+wp.z,wp.y*3.)*.15);diffuseColor.rgb=(wp.y<.7?vec3(.48,.13,.11):b)*n*(wp.y<1.3&&wp.y>.7?.7:1.);`);
 const G=new T.Group();mesh(g,hm,0,0,0,G);
 const P=[];const bx=(w,h,d,x,y,z,c)=>P.push([new T.BoxGeometry(w,h,d).translate(x,y,z),c]);const cy=(r,h,x,y,z,c,rx=0,s=10)=>P.push([new T.CylinderGeometry(r,r,h,s).rotateX(rx).translate(x,y,z),c]);
 bx(B*.9,.3,Ln*.86,0,fb+.15,-Ln*.03,kind=='tanker'?'#7a3a2c':kind=='destroyer'?'#6b7077':'#5f5a52');
 if(kind=='destroyer'){const gc='#8d939b';bx(8,5,16,0,fb+2.8,16,gc);bx(6,3,8,0,fb+6.5,19,gc);bx(6.6,1.2,1,0,fb+7.2,23.4,'#22303a');bx(7,3.5,26,0,fb+2,-14,gc);
  cy(1.4,8,0,fb+8,6,'#7d838b');cy(1.4,7,0,fb+7.5,-8,'#7d838b');bx(3,.6,3,0,fb+12.1,6,'#222');bx(3,.6,3,0,fb+11.1,-8,'#222');cy(.35,20,0,fb+16,14,'#666',0,6);bx(7,.25,.25,0,fb+21,14,'#666');bx(3,.6,.6,0,fb+18,14,'#555');
  for(const z of[38,30,-40])P.push([new T.CylinderGeometry(2.4,2.6,2.2,14).translate(0,fb+1.2,z),gc],[new T.BoxGeometry(3.2,1.6,3.6).translate(0,fb+2.5,z),gc]),cy(.18,7,0,fb+2.6,z+(z>0?4:-4),'#444',Math.PI/2,6)}
 if(kind=='freighter'){bx(15,9,14,0,fb+4.8,-8,'#e9e5dc');bx(17,2.6,9,0,fb+10.2,-6,'#e9e5dc');bx(16,1,1,0,fb+10.6,-1.4,'#25313a');cy(2.2,7,0,fb+12,-14,'#b8272a');cy(2.25,1.2,0,fb+15,-14,'#1b1b1b');bx(B*.7,1.2,10,0,fb+.9,-62,'#e9e5dc');
  for(const z of[48,24,-34])bx(B*.7,1.4,14,0,fb+.9,z,'#3d4a3a');for(const z of[36,12,-24])cy(.4,14,B*.3,fb+7,z,'#c9b04a',0,6),cy(.4,14,-B*.3,fb+7,z,'#c9b04a',0,6),bx(B*.6,.5,.5,0,fb+13.5,z,'#c9b04a');
  if(cargo)for(const[x,z]of[[-4.5,40],[4.5,40],[0,20],[-4.5,-40],[4.5,-40]])P.push([new T.CylinderGeometry(1.2,1.2,21,12).rotateX(Math.PI/2).translate(x,fb+1.8,z),'#5d6b4a'],[new T.BoxGeometry(2.8,.8,22).translate(x,fb+.7,z),'#3a3a34'])}
 if(kind=='tanker'){bx(B*.86,14,16,0,fb+7.2,-Ln*.42+12,'#ecebe6');bx(B*.95,3,13,0,fb+15.6,-Ln*.42+12,'#ecebe6');bx(B*.8,1.4,1,0,fb+15.8,-Ln*.42+18.6,'#25313a');bx(5,9,6,0,fb+19,-Ln*.42+5,'#2d2d2d');bx(B*.85,2.5,10,0,fb+1.4,Ln*.43,'#7a3a2c');
  for(const x of[-3,-1.5,0,1.5,3])cy(.32,Ln*.6,x,fb+1.1,8,'#c9c4b8',Math.PI/2,6);bx(10,4,3,0,fb+2.2,0,'#c9c4b8');cy(.35,12,0,fb+6,0,'#c9c4b8',0,6);bx(2,.8,2,0,fb+1,40,'#d2c46a');bx(2,.8,2,0,fb+1,-30,'#d2c46a')}
 mesh(merge(P),vcM,0,0,0,G);
 // foam wake: soft white V behind the stern
 const wk=new T.Mesh(new T.PlaneGeometry(B*2.2,Ln*1.1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:steelFoam(),transparent:true,depthWrite:false,opacity:.75}));wk.position.set(0,.08,-Ln*1.02);wk.rotation.y=Math.PI;G.add(wk);
 S.add(G);return G}
// 1960s landing craft (LCVP, about 11 x 3.3 m) with a bow ramp and ten seated soldiers; bow toward +z. Returns the group
function landingCraft(seed=0){const G=new T.Group();const P=[];const c='#56604c';
 P.push([new T.BoxGeometry(3.3,1.9,9.4).translate(0,.5,-.6),c],[new T.BoxGeometry(3.3,1.9,.25).translate(0,.6,4.25),'#4d5644'],[new T.BoxGeometry(3,.15,9).translate(0,.9,-.5),'#2f3329'],[new T.BoxGeometry(1.6,1.3,1.4).translate(0,1.95,-4.4),'#4a5340'],[new T.BoxGeometry(.12,.6,.12).translate(.5,2.9,-4.4),'#333']);
 const mg=new T.Mesh(merge(P),vcM);mg.castShadow=mg.receiveShadow=true;G.add(mg);
 const cols=['#5b6a43','#6d7a4f','#4e5a3a','#717b58'];const pg2=person('#5b6a43',false,'#2b2b22');for(let i=0;i<10;i++){const m=new T.Mesh(pg2,new T.MeshLambertMaterial({color:cols[(i+seed)%4],vertexColors:true}));m.position.set(((i%2)-.5)*1.4,.15,2.4-Math.floor(i/2)*1.45);m.scale.setScalar(.92+.08*hash(i,seed));m.rotation.y=(hash(i,seed+3)-.5)*.6;m.castShadow=true;G.add(m);const hl=new T.Mesh(new T.SphereGeometry(.17,10,6,0,7,0,1.5),LM('#4b5638'));hl.position.set(0,1.79,0);m.add(hl)}
 // spray at the bow
 const sp=new T.Mesh(new T.PlaneGeometry(4.5,7).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:steelFoam(),transparent:true,depthWrite:false,opacity:.7}));sp.position.set(0,-.05,-8.5);sp.rotation.y=Math.PI;G.add(sp);
 S.add(G);return G}
// sea fort on a rock like Havana's El Morro: sloping stone bastions in a wedge pointing to sea (+z), a keep, and a round
// lighthouse tower about 25 m tall with a gallery and lantern. x,z = centre, y = height of the rock top. Returns the group
function morroFort(x,z,y){const G=new T.Group();G.position.set(x,y,z);S.add(G);const st=wallM('.70,.62,.48','.82,.74,.58',['.35','.8']);
 const wall=(x0,z0,x1,z1,h,th)=>{const l=Math.hypot(x1-x0,z1-z0),g=new T.BoxGeometry(l,h,th);const pp=g.attributes.position;for(let i=0;i<pp.count;i++)if(pp.getY(i)>0)pp.setZ(i,pp.getZ(i)*.55);g.computeVertexNormals();const m=mesh(g,st,(x0+x1)/2,h/2-3,(z0+z1)/2,G);m.rotation.y=-Math.atan2(z1-z0,x1-x0);return m};
 const pts=[[-70,-20],[-30,40],[10,52],[40,30],[55,-25],[0,-45]];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];wall(a[0],a[1],b[0],b[1],13,7)}
 sc(mesh(box,st,-5,4,0,G),70,6,60);sc(mesh(box,st,-10,9,-5,G),30,8,26);sc(mesh(box,st,-10,14,-5,G),20,4,16);
 const tw=new T.Group();tw.position.set(8,6,42);G.add(tw);mesh(new T.CylinderGeometry(2.6,3.4,24,20),LM('#d8ccb2'),0,12,0,tw);mesh(new T.CylinderGeometry(3.6,3.6,.5,20),LM('#c9bda3'),0,24.2,0,tw);
 mesh(new T.CylinderGeometry(1.9,1.9,3,14),new T.MeshLambertMaterial({color:'#fff4c0',emissive:'#c9a84a'}),0,26,0,tw);mesh(new T.ConeGeometry(2.3,2.2,14),LM('#5a4a3a'),0,28.6,0,tw);
 for(let i=0;i<5;i++)sc(mesh(box,dark,Math.sin(i*1.3)*2.95,4+i*4,Math.cos(i*1.3)*2.95,tw),.6,1.2,.6);return G}
// 1950s American car (about 5.4 x 2 x 1.5 m), the kind still driven on the streets of Havana. Origin at ground centre, front on +z.
function oldCarG(c='#5fb7a6',top='#f3efe6'){const ch='#d9dde0',P=[[new T.BoxGeometry(2,.62,5.3).translate(0,.62,0),c],[new T.BoxGeometry(1.96,.16,5.36).translate(0,.95,0),c],
 [new T.BoxGeometry(1.72,.56,2.3).translate(0,1.3,-.25),top],[new T.BoxGeometry(1.76,.46,.06).translate(0,1.27,.92).rotateX(0),'#2c3a44'],[new T.BoxGeometry(1.76,.42,.06).translate(0,1.27,-1.42),'#2c3a44'],
 [new T.BoxGeometry(.06,.4,2.0).translate(.87,1.3,-.25),'#2c3a44'],[new T.BoxGeometry(.06,.4,2.0).translate(-.87,1.3,-.25),'#2c3a44'],
 [new T.BoxGeometry(2.1,.18,.16).translate(0,.45,2.68),ch],[new T.BoxGeometry(2.1,.18,.16).translate(0,.45,-2.68),ch],[new T.BoxGeometry(1.5,.22,.05).translate(0,.72,2.66),ch],
 [new T.BoxGeometry(2.02,.05,5.2).translate(0,.78,0),ch]];
 for(const s of[-1,1]){P.push([prism().scale(.14,.34,1.1).translate(s*.9,1.16,-2.1),c],[new T.SphereGeometry(.13,8,6).translate(s*.7,.75,2.66),'#fff6d0'],[new T.BoxGeometry(.12,.12,.04).translate(s*.85,.8,-2.67),'#c8231f']);
  for(const z of[-1.65,1.6])P.push([cyl(.36,.36,.26,s*.92,.36,z,14).rotateZ(0),'#1c1c1e'],[new T.CylinderGeometry(.36,.36,.26,14).rotateZ(Math.PI/2).translate(s*.92,.36,z),'#1c1c1e'],[new T.CylinderGeometry(.2,.2,.28,10).rotateZ(Math.PI/2).translate(s*.92,.36,z),ch])}
 return merge(P)}
// steel warship (destroyer type, L metres long, about 1/10 as wide). Origin at the waterline centre, bow on +z.
function warshipG(L=120,c='#7b838a'){const B=L*.105,H=L*.06,s=new T.Shape();s.moveTo(-B/2,-L/2);s.lineTo(B/2,-L/2);s.lineTo(B/2,L*.2);s.quadraticCurveTo(B/2,L*.42,0,L/2);s.quadraticCurveTo(-B/2,L*.42,-B/2,L*.2);s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:H,bevelEnabled:false,curveSegments:10});g.rotateX(-Math.PI/2);g.rotateY(Math.PI);g.translate(0,-H*.35,0);const dk=new T.ShapeGeometry(s,10);dk.rotateX(-Math.PI/2);dk.rotateY(Math.PI);dk.translate(0,H*.66,0);
 const P=[[g,c],[dk,'#5d6266'],[new T.BoxGeometry(B*1.01,H*.18,L*.8).translate(0,-H*.27,-L*.06),'#3b3f44']],y=H*.65,bx=(x,yy,z,a,b,cc,col=c)=>P.push([new T.BoxGeometry(a,b,cc).translate(x,y+yy+b/2,z),col]);
 bx(0,0,L*.12,B*.62,H*.5,L*.13);bx(0,H*.5,L*.15,B*.5,H*.34,L*.07,'#8d959b');bx(0,H*.84,L*.165,B*.52,H*.06,L*.05,'#3a4046');bx(0,0,-L*.12,B*.55,H*.38,L*.2);
 for(const z of[L*.01,-L*.09])P.push([cyl(B*.11,B*.13,H*.9,0,y+H*.75,z,12),'#6a7076'],[cyl(B*.115,B*.115,H*.08,0,y+H*1.2,z,12),'#2b2e31']);
 P.push([cyl(.35,.5,H*1.5,0,y+H*1.35,L*.11,6),'#5f656a'],[new T.BoxGeometry(B*.5,.3,.3).translate(0,y+H*1.7,L*.11),'#5f656a'],[new T.BoxGeometry(B*.3,.6,1.2).translate(0,y+H*2.1,L*.11),'#d9dcdf']);
 for(const z of[L*.33,-L*.36]){const d=z>0?1:-1;P.push([cyl(B*.2,B*.22,H*.32,0,y+H*.16,z,14),'#6f767c'],[new T.CylinderGeometry(.22,.26,L*.07,8).rotateX(Math.PI/2).translate(0,y+H*.22,z+d*L*.05),'#3a3f44'])}
 for(const s2 of[-1,1])P.push([new T.BoxGeometry(.25,H*.25,L*.5).translate(s2*B*.46,y+H*.12,-L*.03),'#9aa1a6']);
 return merge(P)}
// Norse turf building (L'Anse aux Meadows style): thick turf walls with a turf roof, wooden door on the side facing -z (before turning).
// x,y,z = centre on the ground, L along x, W across, H to the ridge. Needs a material named turfM in the scene, or pass one.
function turfHouse(x,y,z,L,W,H,ry=0,m=typeof turfM!='undefined'?turfM:LM('#5a4a30')){const grp=new T.Group();const g=new T.BoxGeometry(1,1,1,20,8,12),p=g.attributes.position,hw=Math.min(1.9,H*.42);
 for(let i=0;i<p.count;i++){const xn=p.getX(i),yn=p.getY(i)+.5,zn=p.getZ(i);const u=Math.abs(2*xn),ax=Math.abs(2*zn);const bw=W/2*(1-.13*u*u),He=H-.9*Math.pow(u,4);
  const top=hw+(He-hw)*(1-Math.pow(ax,1.35));const yy=yn*top+.12*(n2(xn*9+x,zn*7+z)-.5)*yn;const xx=xn*L*(1-.06*yn);p.setXYZ(i,xx,yy,Math.sign(zn)*ax*bw*(1-.1*yn))}
 g.computeVertexNormals();mesh(g,m,0,0,0,grp);
 // door frame and dark doorway on the long side
 const dz=-W/2*(1-.13*.0)+.25;sc(mesh(box,LM('#1a120c'),L*.12,.85,dz-.05,grp),.9,1.7,.6);for(const s of[-1,1])sc(mesh(box,wood,L*.12+s*.52,.9,dz-.3,grp),.14,1.8,.18);sc(mesh(box,wood,L*.12,1.85,dz-.3,grp),1.2,.16,.2);
 // smoke hole on the ridge
 sc(mesh(box,LM('#1f1812'),0,H-.05,0,grp),.7,.12,.5);grp.position.set(x,y,z);grp.rotation.y=ry;S.add(grp);return grp}
// Norse cargo ship (knarr), about 16 m long, bow at +z, waterline near y 0.55. Clinker strakes, curled stem and stern posts, striped square sail.
function knarr(sailC='#b3352a'){const b=new T.Group(),Ln=16,B=4.6,D=1.9;const hm=typeof hullM!='undefined'?hullM:LM('#4a3220',{side:T.DoubleSide}),sm=typeof sailM!='undefined'?sailM:LM(sailC,{side:T.DoubleSide});
 const g=new T.BoxGeometry(1,1,1,8,7,32),p=g.attributes.position;for(let i=0;i<p.count;i++){const xn=p.getX(i),yn=p.getY(i)+.5,v=p.getZ(i)*2,av=Math.abs(v);const wd=Math.pow(Math.max(0,1-Math.pow(av,2.2)),.55);
  p.setXYZ(i,xn*B*wd*(.2+.8*Math.pow(yn,.55)),mix(.45*av*av,D+1.1*Math.pow(av,2.6),yn),v*Ln/2)}g.computeVertexNormals();
 const inv=new T.MeshBasicMaterial({visible:false});mesh(g,[hm,hm,inv,hm,hm,hm],0,0,0,b);
 sc(mesh(box,LM('#8a6a45'),0,D*.6,0,b),B*.62,.08,Ln*.62);
 for(const s of[-1,1]){const pts=[[0,D+.4,s*Ln/2*.98],[0,D+1.6,s*(Ln/2+.55)],[0,D+2.9,s*(Ln/2+.45)],[0,D+3.4,s*(Ln/2-.05)],[0,D+3.1,s*(Ln/2-.35)]].map(q=>new T.Vector3(...q));mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.13,7),hm,0,0,0,b)}
 mesh(cyl(.13,.17,10,0,D*.6+5,.6,8),wood,0,0,0,b);const yd=new T.CylinderGeometry(.08,.08,8.2,6);yd.rotateZ(Math.PI/2);mesh(yd,wood,0,D+9,.75,b);
 const sg=new T.PlaneGeometry(7.6,6.2,14,8),q=sg.attributes.position;for(let k=0;k<q.count;k++){const xx=q.getX(k),yy=q.getY(k);q.setZ(k,1.3*(1-Math.pow(xx/3.8,2))*(.55+.45*(1-Math.pow(yy/3.1,2))))}sg.computeVertexNormals();mesh(sg,sm,0,D+5.85,.95,b);
 for(const s of[-1,1])for(const z of[-.8,1.6]){const a=[s*B*.48,D+.1,z],c=[0,D+9.6,.6];const d=new T.Vector3(c[0]-a[0],c[1]-a[1],c[2]-a[2]);const r=new T.Mesh(new T.CylinderGeometry(.02,.02,d.length(),4).rotateX(Math.PI/2),dark);r.position.set((a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2);r.lookAt(new T.Vector3(...c).add(b.position));b.add(r);r.lookAt(c[0],c[1],c[2])}
 for(let i=0;i<5;i++)sc(mesh(box,LM(['#7d6447','#a58a62','#6b5238'][i%3]),(hash(i,3)-.5)*2,D*.6+.4,-4.5+i*.9+(i>2?4.5:0),b),.9,.8,.8);
 // a small crew
 const pp=person('#6e5a42',false);for(const[x2,z2,r]of[[-.9,-5.6,.3],[.8,3.6,2.8],[-.3,-1.6,1.2]]){const m=new T.Mesh(pp,vcM);m.position.set(x2,D*.6+.05,z2);m.rotation.y=r;m.castShadow=true;b.add(m)}
 S.add(b);return b}
// Indus stamp seal (Mohenjo-daro), 3 cm square at scale 1: "unicorn" with a stand and five signs carved on top. Face points up (+y).
function indusSeal(stone='#d8ccb4',relief='#6e5a44'){const g=new T.Group(),st=LM(stone),dk=LM(relief);const a=(geo,m,x,y,z,sx=1,sy=1,sz=1,rz=0)=>{const k=new T.Mesh(geo,m);k.position.set(x,y,z);k.scale.set(sx,sy,sz);k.rotation.z=rz;k.castShadow=true;g.add(k);return k};
 a(box,st,0,0,0,1,1,.28);a(cyl(.12,.16,.2,0,0,0,10).rotateX(Math.PI/2),dk,0,0,-.22);const R=(x,y,sx,sy)=>a(box,dk,x,y,.15,sx,sy,.05);const RC=(x,y,r,l,rz)=>{const k=a(new T.CylinderGeometry(r,r*.8,l,8),dk,x,y,.15,1,1,1,rz);k.scale.z=.35};
 a(new T.SphereGeometry(.2,14,10),dk,-.03,-.12,.15,1.15,.55,.25);RC(.2,-.03,.055,.2,-.9);a(new T.SphereGeometry(.07,10,8),dk,.29,.05,.15,1.3,.75,.4);a(new T.ConeGeometry(.025,.22,6),dk,.31,.17,.15,1,1,.6,-.55);
 for(const[x,s]of[[-.17,.04],[-.1,-.03],[.06,.04],[.12,-.03]])RC(x,-.27,.022,.16,s);RC(-.27,-.15,.012,.14,.6);a(box,dk,.32,-.27,.15,.03,.12,.05);a(box,dk,.32,-.2,.15,.1,.03,.05);
 for(let i=0;i<5;i++){const x=-.32+i*.15,k=i%3;if(k==0){R(x,.36,.02,.14);R(x,.36,.09,.02)}else if(k==1){R(x-.03,.36,.02,.13);R(x+.03,.36,.02,.13)}else{R(x,.33,.08,.02);R(x,.39,.08,.02);R(x,.36,.02,.1)}}
 g.scale.setScalar(.03);g.rotation.x=-Math.PI/2;S.add(g);return g}
// Buddhist stupa on a square terrace with a ring of monks' cells (Mohenjo-daro, about 2nd century AD); x,z centre, y ground, m material
function buddhistStupa(x,y,z,m){const g=new T.Group();const a=(geo,yy,xx=0,zz=0)=>{const k=new T.Mesh(geo,m);k.position.set(x+xx,yy,z+zz);k.castShadow=k.receiveShadow=true;g.add(k);return k};
 a(new T.BoxGeometry(26,5,26),y+2.5);a(new T.BoxGeometry(6,3,8),y+1.5,0,16);a(new T.CylinderGeometry(9.2,9.6,3.2,32),y+6.6);a(new T.SphereGeometry(9,32,16,0,Math.PI*2,0,Math.PI/2).scale(1,.85,1),y+8.2);a(new T.BoxGeometry(3,2,3),y+16.4);
 for(const s of[-1,1]){a(new T.BoxGeometry(56,3,7),y+1.5,0,s*24.5);a(new T.BoxGeometry(7,3,42),y+1.5,s*24.5,0)}S.add(g);return g}
// round well of wedge-shaped bricks: geometry (radius 0.62, height 1) + material; place with inst(indusWellG,indusWellM(),[[x,h/2,z,1,h,1]])
const indusWellG=new T.CylinderGeometry(.62,.66,1,20);
function indusWellM(){return mat({color:'#fff'},`float a=atan(lp.z,lp.x)/6.2832*16.;float v=wp.y/.075;a+=.5*mod(floor(v),2.);vec2 f=fract(vec2(a,v));float e=min(min(f.x,1.-f.x)*3.5,min(f.y,1.-f.y));float D=length(wp-cameraPosition);vec3 c=vec3(.72,.47,.34)*(.86+.22*h21(floor(vec2(a,v))))*mix(mix(.7,1.,smoothstep(0.,.22,e)),.95,smoothstep(12.,70.,D))*(.85+.25*fb(wp.xz*2.+wp.y));if(lp.y>.499)c=vec3(.08,.06,.05);diffuseColor.rgb*=c;`)}
// ---------- made for alexandria-library-never-burned ----------
// papyrus scroll lying with its axis along z (radius .07, length .5), dark rod knobs at both ends. Colour it per instance.
const scrollG=merge([[new T.CylinderGeometry(.07,.07,.5,10).rotateX(Math.PI/2),'#ffffff'],[new T.CylinderGeometry(.018,.018,.56,6).rotateX(Math.PI/2),'#4a3424'],[new T.CylinderGeometry(.03,.03,.03,8).rotateX(Math.PI/2).translate(0,0,.27),'#3a2a1c'],[new T.CylinderGeometry(.03,.03,.03,8).rotateX(Math.PI/2).translate(0,0,-.27),'#3a2a1c']]);
// wooden scroll cabinet (armarium) 2.0 wide, 3.0 tall, .62 deep with cols x rows pigeonholes; feet at y 0, open side faces +z
const armariumG=(cols,rows)=>{const W=2,H=3,D=.62,P=[[new T.BoxGeometry(W,H,.04).translate(0,H/2,-D/2+.02),'#4a2e1a'],[new T.BoxGeometry(W+.16,.16,D+.1).translate(0,H+.08,0),'#6b4426'],[new T.BoxGeometry(W+.24,.07,D+.16).translate(0,H+.2,0),'#7a5030'],[new T.BoxGeometry(W+.1,.2,D+.06).translate(0,.1,0),'#5a3820']];
 for(const s of[-1,1])P.push([new T.BoxGeometry(.06,H,D).translate(s*(W/2-.03),H/2,0),'#6b4426']);const y0=.2,h=(H-.25)/rows;for(let r=0;r<=rows;r++)P.push([new T.BoxGeometry(W-.06,.03,D).translate(0,y0+r*h,0),'#7a5030']);const cw=(W-.06)/cols;for(let c=1;c<cols;c++)P.push([new T.BoxGeometry(.025,H-.25,D-.02).translate(-W/2+.03+c*cw,y0+(H-.25)/2,0),'#6b4426']);return merge(P)};
// cabinets full of scrolls. list of [x,z,turn]; floor height Y; cols x rows cells; per = 1 or 4 scrolls per cell.
// returns [instancedMesh, entries]; each entry [x,y,z,scale,scale,1,turn,0,colour] (use put() to hide or show scrolls)
function scrollShelves(list,Y,cols,rows,per,seed){const g=armariumG(cols,rows),E2=[];const W=2,H=3,cw=(W-.06)/cols,ch=(H-.25)/rows;
 for(const[cx,cz,r]of list){const m=mesh(g,vcM,cx,Y,cz);m.rotation.y=r;const n=per==4?2:1,rad=Math.min(cw,ch)/n*.42,k=rad/.07;
  for(let c=0;c<cols;c++)for(let q=0;q<rows;q++)for(let a=0;a<n;a++)for(let b=0;b<n;b++){if(per==4&&hash(c*31+q*7+a*2+b+cx,seed)<.12)continue;const lx=-W/2+.03+(c+(a+.5)/n)*cw,ly=.2+q*ch+.015+(b+.5)/n*(ch-.03),lz=.09-hash(c+q*3+a,b+seed)*.05;
   E2.push([cx+lx*Math.cos(r)+lz*Math.sin(r),Y+ly,cz-lx*Math.sin(r)+lz*Math.cos(r),k,k,1,r,0,['#e4cf9f','#d8bf8a','#efdcb0','#cdb07a','#e8d6b0'][Math.floor(hash(E2.length,seed+1)*5)]])}}
 const m=new T.InstancedMesh(scrollG,vcM,E2.length);E2.forEach((p,i)=>{put(m,i,...p.slice(0,8));m.setColorAt(i,CO.set(p[8]))});m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;S.add(m);return[m,E2]}
// leather scroll bucket (capsa) with a strap and scrolls standing in it, about .55 m tall, upright
const capsaG=merge([[new T.CylinderGeometry(.17,.15,.42,14).translate(0,.21,0),'#7a4a2a'],[new T.TorusGeometry(.172,.015,5,16).rotateX(Math.PI/2).translate(0,.4,0),'#3a2414'],[new T.TorusGeometry(.155,.015,5,16).rotateX(Math.PI/2).translate(0,.04,0),'#3a2414'],[new T.TorusGeometry(.2,.012,4,14,Math.PI).translate(0,.42,0),'#3a2414'],
 ...[[-.06,-.05],[.06,-.04],[0,.07],[-.08,.06],[.08,.07]].map(([x,z],i)=>[new T.CylinderGeometry(.055,.055,.5,8).translate(x,.3+.03*i,z),i%2?'#e4cf9f':'#d8bf8a'])]);
// Hero of Alexandria's steam toy (aeolipile): bronze cauldron on legs, two pipes holding a ball that spins on a horizontal axis (x) with two bent nozzles.
// about 1.2 m tall, feet at y 0. Spin it with g.userData.ball.rotation.x = t*6; the ball centre is at y .95
function aeolipile(){const g=new T.Group(),br=LM('#b0813e',{emissive:'#3a250c'}),P=[[new T.SphereGeometry(.28,18,12,0,7,Math.PI*.35,Math.PI*.65).translate(0,.42,0),'#b0813e'],[new T.CylinderGeometry(.27,.27,.04,18).translate(0,.52,0),'#9a6e32']];
 for(let i=0;i<3;i++){const a=i*2.09;P.push([cyl(.018,.018,.36,Math.sin(a)*.2,.16,Math.cos(a)*.2,6),'#6a4a24'])}
 for(const s of[-1,1])P.push([cyl(.025,.025,.48,s*.2,.76,0,8),'#9a6e32'],[new T.CylinderGeometry(.025,.025,.08,8).rotateZ(Math.PI/2).translate(s*.18,.95,0),'#9a6e32']);mesh(merge(P),vcM,0,0,0,g);
 const ball=new T.Group();ball.position.y=.95;g.add(ball);mesh(new T.SphereGeometry(.15,18,12),br,0,0,0,ball);for(const s of[-1,1]){mesh(cyl(.016,.016,.12,0,0,s*.2,6).rotateX(Math.PI/2),br,0,0,0,ball);mesh(cyl(.016,.016,.09,0,-s*.04,s*.25,6),br,0,0,0,ball)}
 const fl=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ff9a40',blending:T.AdditiveBlending,depthWrite:false,opacity:.8}));fl.position.y=.12;fl.scale.setScalar(.5);g.add(fl);g.userData.ball=ball;return g}
// Hellenistic library hall at real size: podium with steps in front (+z), floor at height Y, 48 x 18 m inside (x -24..24, z -14..4 around x0,z0),
// painted walls, a front colonnade of 9 columns 10 m tall open to the plaza, coffered ceiling, tiled roof and pediment. Ground height G.
function libraryHall(x0,z0,G,Y){const g=new T.Group();g.position.set(x0,0,z0);S.add(g);const hy=Y-G;
 const paint=mat({color:'#fff'},`float y=wp.y-${Y.toFixed(2)};vec3 c=mix(vec3(.88,.82,.70),vec3(.93,.88,.77),fb(wp.xz*.3+wp.y*.2));if(y<3.4)c=vec3(.52,.17,.13)*(.85+.3*fb(vec2(wp.x+wp.z,wp.y)*.9));if(abs(y-3.5)<.13)c=vec3(.80,.63,.30);if(y>8.4&&y<9.3){float m=fract((wp.x+wp.z)*.5);c=m<.5?vec3(.22,.32,.52):vec3(.80,.63,.30);}if(abs(y-9.4)<.1)c=vec3(.80,.63,.30);diffuseColor.rgb=c;`);
 // podium and steps
 sc(mesh(box,trav,0,G+hy/2,-5),50,hy,21);for(let i=0;i<4;i++)sc(mesh(box,marble,0,G+hy*(i+.5)/4,5.5+(3-i)*.7+.35),50,hy/4,(4-i)*.7+.7);
 // floor: marble squares
 {const c=document.createElement('canvas');c.width=1024;c.height=384;const x=c.getContext('2d');for(let i=0;i<48;i++)for(let j=0;j<18;j++){x.fillStyle=(i+j)%2?'#cbbd9f':'#e9e0cc';x.fillRect(i*21.33,j*21.33,21.33,21.33)}x.strokeStyle='rgba(80,60,40,.35)';x.lineWidth=1;for(let i=0;i<=48;i++){x.beginPath();x.moveTo(i*21.33,0);x.lineTo(i*21.33,384);x.stroke()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const f=mesh(new T.PlaneGeometry(48,18),new T.MeshLambertMaterial({map:t}),0,Y+.01,-5,g);f.rotation.x=-Math.PI/2;f.receiveShadow=true}
 // walls
 mesh(new T.BoxGeometry(49.6,11.4,.8),paint,0,Y+5.7,-13.96,g);for(const s of[-1,1])mesh(new T.BoxGeometry(.8,11.4,18.8),paint,s*24,Y+5.7,-5,g);
 // front colonnade
 {const cg=new T.CylinderGeometry(.5,.58,9.2,20),P=[];for(let i=0;i<9;i++){const x=-24+i*6;P.push([cg.clone().translate(x,Y+.4+4.6,4),'#f1ead8'],[new T.BoxGeometry(1.4,.4,1.4).translate(x,Y+.2,4),'#e6dcc4'],[new T.BoxGeometry(1.5,.45,1.2).translate(x,Y+9.82,4),'#e6dcc4'])}
  mesh(merge(P),vcM,0,0,0,g)}
 // beam, frieze, ceiling, roof, pediment
 mesh(new T.BoxGeometry(49.6,1.3,1.4),marble,0,Y+10.7,4,g);{const tri=[];for(let i=0;i<40;i++)tri.push([-23.4+i*1.2,Y+10.9,4.72,.5,.8,.08]);instIn(g,box,LM('#3e5c8a'),tri)}
 const ce=mesh(new T.BoxGeometry(49.6,.5,19),LM('#8a6a48'),0,Y+11.6,-5,g);ce.castShadow=false;{const B=[];for(let i=0;i<24;i++)B.push([-23+i*2,Y+11.3,-5,.25,.35,18.6]);for(let j=0;j<9;j++)B.push([0,Y+11.25,-13+j*2,49,.3,.25]);const k=instIn(g,box,LM('#6b4a30'),B);k.castShadow=false}
 const rm=roofM.clone();rm.color=new T.Color('#b4583a');const rf=mesh(prism(),rm,0,Y+11.85+2.2,-5,g);rf.scale.set(51,4.4,21.4);rf.castShadow=false;
 return g}
// ---------- shape helpers: a tapered cylinder between two points, an ellipsoid ----------
const Y1_=new T.Vector3(0,1,0),qv_=new T.Quaternion();
function segG(a,b,r0,r1,n=14){const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),l=d.length();const g=new T.CylinderGeometry(r1,r0,l,n,3);g.translate(0,l/2,0);qv_.setFromUnitVectors(Y1_,d.normalize());g.applyQuaternion(qv_);g.translate(...a);return g}
const ellG=(x,y,z,a,b,c,n=18)=>new T.SphereGeometry(1,n,Math.max(8,n*.7|0)).scale(a,b,c).translate(x,y,z);
const lerp3=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
// ---------- the Colossus of Rhodes (Helios), 33 m, faces +z, its right hand shades its eyes, a cloak over the left arm falls to the ground.
// Returns {lo (feet and shins), up (knees up, relative to piv), arm (right forearm and hand, relative to piv), piv (knee point)}: it can snap at the knees.
// spread=1 gives the myth pose, legs wide apart. Use a vertexColors material (bronze).
function colossusGeo(spread=0,H=33){const u=H/8,K=2.1*u,B='#ffffff',Dk='#c9ad86',lo=[],up=[],arm=[];
 for(const s of[-1,1]){const fx=spread?s*2.4*u:s*.43*u,kx=spread?s*1.45*u:s*.47*u,hx=s*.42*u;const an=[fx,.3*u,.02*u],kn=[kx,K,.1*u],hp=[hx,3.95*u,0],cm=lerp3(an,kn,.45),tm=lerp3(kn,hp,.5);
  lo.push([new T.BoxGeometry(.44*u,.3*u,1.05*u).translate(fx,.15*u,.3*u),B],[ellG(fx,.3*u,0,.21*u,.2*u,.24*u),B]);
  for(let k=0;k<5;k++)lo.push([ellG(fx+s*(-.15+k*.075)*u,.1*u,.84*u+(k==0?.03*u:0),.05*u,.07*u,.08*u,8),B]);
  lo.push([segG(an,cm,.19*u,.31*u),B],[segG(cm,[kx,K-.02*u,.08*u],.31*u,.27*u),B]);
  up.push([ellG(kx,K+.02*u,.14*u,.27*u,.3*u,.27*u),B],[segG([kx,K-.05*u,.08*u],tm,.29*u,.47*u),B],[segG(tm,hp,.47*u,.5*u),B])}
 up.push([ellG(0,4.05*u,0,.9*u,.58*u,.58*u),B],[ellG(0,3.98*u,-.28*u,.78*u,.5*u,.42*u),B],[ellG(0,4.85*u,.03*u,.74*u,.8*u,.52*u),B]);
 for(let r=0;r<3;r++)for(const s of[-1,1])up.push([ellG(s*.17*u,(4.62+r*.3)*u,.43*u,.16*u,.14*u,.1*u,10),B]);
 up.push([ellG(0,5.7*u,0,.98*u,.8*u,.62*u),B]);
 for(const s of[-1,1])up.push([ellG(s*.42*u,5.82*u,.36*u,.44*u,.32*u,.24*u),B],[ellG(s*1.02*u,6.13*u,0,.38*u,.41*u,.38*u),B],[ellG(s*.78*u,5.4*u,.1*u,.25*u,.55*u,.4*u),B]);
 up.push([ellG(0,6.35*u,-.12*u,.75*u,.25*u,.42*u),B],[segG([0,6.3*u,0],[0,7.0*u,.06*u],.31*u,.27*u),B]);
 // head: skull, jaw, brow, nose, ears, hair and curls
 up.push([ellG(0,7.47*u,.06*u,.42*u,.52*u,.47*u),B],[ellG(0,7.17*u,.2*u,.3*u,.27*u,.31*u),B],[ellG(0,7.62*u,.4*u,.36*u,.08*u,.12*u),B],[new T.BoxGeometry(.1*u,.24*u,.18*u).translate(0,7.4*u,.52*u),B],[ellG(0,7.64*u,-.05*u,.47*u,.45*u,.49*u),Dk]);
 for(let i=0;i<14;i++){const a=-1.4+i*.2;up.push([ellG(Math.sin(a)*.44*u,(7.8+.05*Math.cos(i*2.1))*u,Math.cos(a)*.38*u-.02*u,.1*u,.09*u,.09*u,8),Dk])}
 for(const s of[-1,1])up.push([ellG(s*.43*u,7.45*u,.02*u,.06*u,.12*u,.08*u,8),B]);
 // crown of sun rays (Helios)
 up.push([new T.TorusGeometry(.47*u,.05*u,6,28).rotateX(Math.PI/2).translate(0,7.74*u,-.02*u),Dk]);
 for(let i=0;i<11;i++){const a=(-1+i/5)*1.5,d=new T.Vector3(Math.sin(a)*.9,Math.cos(a)*.75+.25,-.16).normalize(),c0=[0,7.62*u,-.03*u];up.push([segG(c0.map((v,k)=>v+[d.x,d.y,d.z][k]*.45*u),c0.map((v,k)=>v+[d.x,d.y,d.z][k]*1.42*u),.12*u,.015*u,6),Dk])}
 // right arm raised, hand shading the eyes (forearm and hand are the 'arm' part)
 {const Sh=[-1.02*u,6.13*u,0],El=[-1.62*u,6.9*u,.45*u],Wr=[-.74*u,7.8*u,.8*u],m=lerp3(Sh,El,.5);up.push([segG(Sh,m,.31*u,.3*u),B],[segG(m,El,.3*u,.24*u),B]);
  arm.push([ellG(...El,.24*u,.24*u,.24*u),B],[segG(El,Wr,.25*u,.17*u),B],[new T.BoxGeometry(.5*u,.1*u,.36*u).rotateZ(-.12).translate(-.47*u,7.84*u,.82*u),B]);
  for(let k=0;k<4;k++)arm.push([segG([-.3*u,7.84*u,(.68+k*.09)*u],[-.06*u,7.79*u,(.7+k*.085)*u],.05*u,.04*u,7),B]);arm.push([segG([-.6*u,7.8*u,.98*u],[-.42*u,7.72*u,1.06*u],.06*u,.045*u,7),B])}
 // left arm down, forearm forward, a cloak over it falls to the ground (a support)
 {const Sh=[1.02*u,6.13*u,0],El=[1.28*u,4.98*u,-.1*u],Wr=[1.4*u,4.6*u,.7*u];up.push([segG(Sh,El,.31*u,.24*u),B],[ellG(...El,.24*u,.24*u,.24*u),B],[segG(El,Wr,.23*u,.17*u),B],[ellG(1.42*u,4.55*u,.86*u,.17*u,.2*u,.2*u),B],[ellG(1.42*u,4.64*u,.42*u,.27*u,.18*u,.44*u),Dk]);
  for(let j=0;j<6;j++){const x=(1.22+j*.09)*u,z=(.22+.09*Math.sin(j*1.7)+.05*j)*u,xb=x+(spread?.9*u:.04*u);lo.push([segG([xb,0,z+.06*u],[x,K,z],.15*u,.115*u,9),Dk]);up.push([segG([x,K-.01*u,z],[x+.03*u,4.55*u,z+.16*u],.115*u,.09*u,9),Dk])}
  lo.push([ellG(1.45*u+(spread?.9*u:0),.06*u,.42*u,.38*u,.08*u,.42*u),Dk])}
 // a short cloth around the hips
 up.push([ellG(0,4.05*u,.02*u,.94*u,.34*u,.62*u),Dk],[ellG(0,3.78*u,.42*u,.42*u,.38*u,.15*u),Dk]);
 const piv=[0,K,.1*u],mg=l=>merge(l),U=mg(up),A=mg(arm);U.translate(-piv[0],-piv[1],-piv[2]);A.translate(-piv[0],-piv[1],-piv[2]);return{lo:mg(lo),up:U,arm:A,piv}}
// the Colossus's broken right forearm and open hand, lying palm up on the ground (y = 0), broken end at the origin, hand toward +x.
// Thumb about 0.6 m thick, fingers about 1.8 m long (Pliny: few can hug the thumb, the fingers are larger than most statues). fallenHandG.thumb = thumb tip.
function fallenHandG(H=33){const u=H/8,B='#ffffff',Dk='#8a6a48',P=[];P.push([segG([0,.26*u,0],[1.15*u,.17*u,0],.25*u,.17*u,16),B],[new T.CylinderGeometry(.25*u,.25*u,.02*u,16).rotateZ(Math.PI/2).translate(-.005*u,.26*u,0),'#3a2a1c']);
 for(let i=0;i<7;i++)P.push([ellG(.02*u,(.26+(hash(i,1)-.5)*.3)*u,(hash(i,2)-.5)*.4*u,.06*u,.07*u,.06*u,6),Dk]);
 P.push([new T.BoxGeometry(.5*u,.13*u,.42*u).translate(1.38*u,.1*u,0),B],[ellG(1.62*u,.1*u,0,.06*u,.08*u,.2*u),B]);
 for(let k=0;k<4;k++){const z=(-.15+k*.1)*u,l=[.4,.46,.44,.34][k]*u,a=[1.62*u,.1*u,z],b=[1.62*u+l*.6,.13*u,z*1.15],c=[1.62*u+l,.24*u,z*1.25];P.push([segG(a,b,.068*u,.06*u,10),B],[ellG(...b,.064*u,.064*u,.064*u,8),B],[segG(b,c,.06*u,.05*u,10),B])}
 const t0=[1.3*u,.12*u,.24*u],t1=[1.52*u,.14*u,.44*u];P.push([segG(t0,t1,.08*u,.074*u,10),B],[segG(t1,[1.7*u,.2*u,.52*u],.072*u,.06*u,10),B]);fallenHandG.thumb=[1.62*u,.25*u,.5*u];return merge(P)}
// ---------- the Statue of Liberty, real size: 46 m base to torch, 33.9 m heel to head. Faces +z, torch in the right hand (-x), tablet in the left.
// Stands at y = 0 on her pedestal top. Use a vertexColors copper material; the flame is added by the scene (top of cup at y = 44).
function libertyGeo(){const P=[],C1='#ffffff',C2='#e4eee9';
 const prof=[[6.1,0],[6.35,.8],[6.05,3],[5.6,8],[5.15,13],[4.85,18],[4.6,21.5],[4.75,24],[4.5,26.2],[3.4,27.6],[1.5,28.3],[0,28.4]];
 const g=new T.LatheGeometry(prof.map(([r,y])=>new T.Vector2(r,y)),84);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x);const k=1-ss(23,28,y);const f=1+.085*k*Math.sin(a*13+y*.13+Math.sin(a*3)*1.4)+.035*k*Math.sin(a*31-y*.25);p.setXYZ(i,x*f,y,z*f*.82)}g.computeVertexNormals();P.push([g.toNonIndexed(),C1]);
 // over-robe hanging in a diagonal from the left shoulder, hem, right foot stepping forward
 const cv=new T.CatmullRomCurve3([[3.9,26.6,1.2],[1.6,24.4,3.5],[-1.6,21.4,4.0],[-4.0,18.6,2.6],[-4.9,16.2,0]].map(q=>new T.Vector3(...q)));P.push([new T.TubeGeometry(cv,30,.75,10),C2]);
 const cv2=new T.CatmullRomCurve3([[4.3,26,-.5],[5.0,20,.8],[5.4,14,1.6],[5.6,9,2.0]].map(q=>new T.Vector3(...q)));P.push([new T.TubeGeometry(cv2,20,.9,10),C2]);
 P.push([ellG(-1.6,.55,4.6,1.0,.6,1.7),C1],[ellG(0,25.6,.3,4.5,2.4,3.3),C1]);
 // neck, head (heel to top of head 33.9 m), face, hair, crown with seven rays
 P.push([segG([0,27.2,.3],[0,29.2,.45],1.3,1.18),C1],[ellG(0,31.25,.35,2.1,2.6,2.3),C1],[ellG(0,30.0,.95,1.5,1.3,1.42),C1],[ellG(0,31.75,1.95,1.7,.3,.6),C1],[new T.BoxGeometry(.5,1.15,.8).translate(0,31.05,2.55),C1],[ellG(0,31.6,-.3,2.25,2.3,2.25),C2],[ellG(0,30.5,-2.15,1.1,1.0,.9),C2]);
 P.push([cyl(2.42,2.36,1.05,0,32.65,.15,32),C2]);for(let i=0;i<7;i++){const a=(-1+i/3)*1.2,d=new T.Vector3(Math.sin(a),.42+.55*Math.cos(a),Math.cos(a)*.38).normalize(),b=[d.x*2.2,32.9+d.y*1.2,.3+d.z*2.2];P.push([segG(b,[b[0]+d.x*2.8,b[1]+d.y*2.8,b[2]+d.z*2.8],.42,.04,6),C2])}
 // right arm raised with the torch
 {const Sh=[-3.7,26.2,.2],El=[-4.4,33.4,.7],Wr=[-4.75,39.6,1.0];P.push([ellG(...Sh,1.6,1.6,1.6),C1],[segG(Sh,El,1.45,1.1),C2],[segG(El,Wr,1.0,.85),C1],[ellG(-4.78,40.2,1.05,1.05,1.3,1.05),C1],[segG([-4.78,40.6,1.05],[-4.85,42.7,1.15],.55,.62,12),C1]);
  P.push([new T.LatheGeometry([[0,0],[.7,0],[1.45,.55],[1.75,1.25],[1.55,1.38],[0,1.38]].map(q=>new T.Vector2(q[0],q[1])),20).translate(-4.85,42.65,1.15),C2])}
 // left arm holding the tablet (7.2 x 4.1 m)
 {const Sh=[3.75,26.0,.2],El=[4.9,21.6,.9],Hd=[3.9,22.4,3.0];P.push([ellG(...Sh,1.55,1.55,1.55),C1],[segG(Sh,El,1.2,1.0),C1],[segG(El,Hd,.95,.8),C1],[ellG(...Hd,.85,.9,.85),C1]);
  const tb=new T.BoxGeometry(4.14,7.19,.61);tb.rotateX(.28);tb.rotateZ(.22);tb.translate(4.5,22.7,2.4);P.push([tb,C2])}
 return merge(P)}
// ---------- a harbor tour boat (default 42 m) or a ferry; bow toward +z, waterline y = 0. Returns the group (added to the scene)
function tourBoat(c1='#f4f2ea',c2='#1d5d9b',L=42,B=10){const G=new T.Group(),P=[];const g=new T.BoxGeometry(1,1,1,4,2,18),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const u=p.getZ(i)*2,y=p.getY(i)+.5,x=p.getX(i);const wd=u>.25?Math.pow(Math.max(0,Math.cos((u-.25)/.75*Math.PI/2)),.7):1;p.setXYZ(i,x*B*Math.max(wd,.03)*(.86+.14*y),mix(-1.4,2.0,y)+(u>.45?(u-.45)*1.4:0),u*L/2)}g.computeVertexNormals();P.push([g,c1]);
 const bx=(w,h,d,x,y,z,c)=>P.push([new T.BoxGeometry(w,h,d).translate(x,y,z),c]);
 bx(B*.99,.5,L*.6,0,.35,-L*.12,c2);bx(B*.84,2.6,L*.62,0,3.3,-L*.06,c1);bx(B*.85,1.0,L*.58,0,3.6,-L*.06,'#1c2733');bx(B*.88,.25,L*.66,0,4.7,-L*.06,c2);
 bx(B*.76,2.3,L*.38,0,6.0,-L*.12,c1);bx(B*.77,.9,L*.35,0,6.2,-L*.12,'#1c2733');bx(B*.8,.2,L*.42,0,7.25,-L*.12,c1);bx(B*.5,1.7,3.6,0,8.2,L*.04,c1);bx(B*.51,.7,3.4,0,8.4,L*.04,'#1c2733');
 for(const s of[-1,1])bx(.12,1,L*.5,s*B*.42,7.8,-L*.15,'#dfe3e6');P.push([cyl(.15,.15,4,0,10.6,L*.02,6),'#dfe3e6'],[new T.BoxGeometry(2.2,.2,.4).translate(0,12.2,L*.02),'#333']);
 mesh(merge(P),vcM,0,0,0,G);const wk=new T.Mesh(new T.PlaneGeometry(B*2.4,L*1.2).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:steelFoam(),transparent:true,depthWrite:false,opacity:.7}));wk.position.set(0,.08,-L*1.05);wk.rotation.y=Math.PI;G.add(wk);S.add(G);return G}

// ---------- made for rome-never-fell ----------
// Vandal fire ship cargo: brushwood, pitch barrels and reed bundles to pile on a ship() hull (merged, vertex colours, use vcM)
function fireShipG(){const P=[];for(let i=0;i<16;i++){const a=hash(i,1)*6.28,r=hash(i,2)*1.4;P.push([cyl(.45,.45,1.1,Math.cos(a)*r,1.9+hash(i,3)*.5,-4+i*.55,8),i%3?'#3a2a1c':'#2a1d14'])}
 for(let i=0;i<22;i++)P.push([cyl(.12,.14,3.2,0,0,0,5).rotateZ(Math.PI/2-.4+hash(i,4)*.8).rotateY(hash(i,5)*3).translate((hash(i,6)-.5)*3,2.4+hash(i,7),-6+hash(i,8)*12),'#8a6a3a']);return merge(P)}
// wind pennant: long cloth streamer on a pole h tall (feet at 0); wave it each frame with wavePennant(g,t,angle): angle 0 = streams toward +x
function pennant(h=12,col='#c8392b'){const g=new T.Group();mesh(cyl(.08,.1,h,0,h/2,0,6),wood,0,0,0,g);const pg=new T.PlaneGeometry(6,.9,24,1);pg.translate(3,0,0);pg.userData.b=pg.attributes.position.array.slice();const fm=mesh(pg,LM(col,{side:T.DoubleSide,emissive:'#3a0a06'}),0,h-.6,0,g);g.userData.f=fm;S.add(g);return g}
function wavePennant(g,t,ang){const f=g.userData.f,p=f.geometry.attributes.position,b=f.geometry.userData.b;for(let i=0;i<p.count;i++){const x=b[i*3];p.setXYZ(i,x,b[i*3+1]*(1-x/9)-x*.05,Math.sin(x*1.3-t*9)*.35*x/6)}p.needsUpdate=true;f.geometry.computeVertexNormals();f.rotation.y=ang}
// Roman market stall with an awning of colour c, a counter and five jars (3.6 m wide, faces +z, vcM)
function stallG(c){const P=[[new T.BoxGeometry(3,.9,1.2).translate(0,.45,0),'#7a5532'],[new T.BoxGeometry(3.6,.08,2.6).translate(0,2.6,-.5).rotateX(.12),c]];for(const s of[-1,1])P.push([cyl(.06,.06,2.6,s*1.6,1.3,.6,5),'#5a3c22'],[cyl(.06,.06,2.8,s*1.6,1.4,-1.6,5),'#5a3c22']);
 for(let i=0;i<5;i++)P.push([new T.SphereGeometry(.16,8,6).scale(1,1.1,1).translate(-1.1+i*.55,1.05,0),['#b9694a','#d9b48a','#8f3324','#c98f66','#e8d9b8'][i]]);return merge(P)}
// ---------- archive photos (real, public-domain or CC images in scenes/<slug>/img/) ----------
// In scene.js:  await photos(['a.jpg','b.jpg']);  then in graphics(t):  shot('a.jpg',t,t0,t1,{from:[cx,cy,zoom],to:[cx,cy,zoom],fit:false,bw:false})
// cx,cy = the point of the photo kept in the centre (0..1), zoom 1 = fills the frame. fit:true shows the whole photo on a blurred copy of itself.
// Each shot fades in and out over 0.35 s; overlap shots by 0.35 s for a crossfade. Keep every shot moving (zoom change of 8% or more).
const SLUG=location.pathname.split('/').slice(-2)[0],PH={};
async function photos(list){await Promise.all(list.map(n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{PH[n]=i;ok()};i.onerror=()=>no(new Error('missing photo scenes/'+SLUG+'/img/'+n));i.src='../../scenes/'+SLUG+'/img/'+n})))}
function drawPhoto(im,cx,cy,z,fit,al,filt){if(fit){X.filter='blur(28px) brightness(.45) '+filt;const s0=Math.max(Wd/im.width,Ht/im.height)*1.1;X.globalAlpha=al;X.drawImage(im,(Wd-im.width*s0)/2,(Ht-im.height*s0)/2,im.width*s0,im.height*s0);X.filter=filt||'none';const s=Wd/im.width*z,w=im.width*s,h=im.height*s;X.drawImage(im,Wd/2-cx*w+(z-1)*0,Ht*.42-cy*h+h/2-h/2,w,h);X.filter='none';X.globalAlpha=1;return}
 const s=Math.max(Wd/im.width,Ht/im.height)*z,w=im.width*s,h=im.height*s;const x=clamp(Wd/2-cx*w,Wd-w,0),y=clamp(Ht/2-cy*h,Ht-h,0);X.globalAlpha=al;X.filter=filt||'none';X.drawImage(im,x,y,w,h);X.filter='none';X.globalAlpha=1}
function shot(n,t,a,b,o={}){const im=PH[n];if(!im)return 0;const al=fade(t,a,b,.35,.35);if(al<=0)return 0;const f=o.from||[.5,.5,1],g=o.to||[.5,.5,1.12],k=clamp((t-a)/(b-a)),u=k*k*(3-2*k)*.35+k*.65;
 drawPhoto(im,mix(f[0],g[0],u),mix(f[1],g[1],u),mix(f[2],g[2],u),o.fit,al,(o.bw?'grayscale(1) ':'')+'contrast(1.06) saturate(1.05)');
 // film look: vignette and a little moving grain, so stills never feel frozen
 X.globalAlpha=al;const v=X.createRadialGradient(Wd/2,Ht/2,Ht*.25,Wd/2,Ht/2,Ht*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');X.fillStyle=v;X.fillRect(0,0,Wd,Ht);
 for(let i=0;i<90;i++){const q=hash(i,Math.floor(t*24));X.fillStyle=`rgba(255,255,255,${.03+.05*hash(i,q*7)})`;X.fillRect(hash(i,q)*Wd,hash(q,i)*Ht,2,2)}X.globalAlpha=1;return al}
// ---------- thumbnail: a clean picture (no captions, counter or callouts) with 2-3 short lines of huge text.
// window.thumb=()=>makeThumb(()=>shot('a.jpg',1,0,2,{from:[.5,.4,1.1],to:[.5,.4,1.1]}),['WHY YOUR','PHONE','SAYS 12:00'],[WH,YE,WH]);
// For a 3D picture: makeThumb(()=>{update(T0);R.render(S,C);X.drawImage(R.domElement,0,0)},[...]). Text sits in the top third, never over the main face or object.
function makeThumb(bg,lines,cols=[],y0=Ht*.13){X.clearRect(0,0,Wd,Ht);pU.tm.value=0;bg();const g=X.createLinearGradient(0,0,0,Ht*.5);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht*.5);
 let y=y0;lines.forEach((s,i)=>{let f=Wd>Ht?170:190;X.font=`800 ${f}px BC`;const m=X.measureText(s).width;if(m>Wd*.9)f*=Wd*.9/m;y+=f*.95;tx(s,Wd/2,y,`800 ${f}px BC`,cols[i]||(i%2?YE:WH),'center',Math.round(f*.11))});return cv.toDataURL('image/jpeg',.92)}
