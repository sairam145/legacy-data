import * as T from 'three';
const Wd=1080,Ht=1920;
const timing=await (await fetch('timing.json')).json();
const L=Object.fromEntries(timing.lines.map(l=>[l.id,l])); const DUR=timing.duration;
const at=(id,word,n=0)=>L[id].words.filter(w=>w[0].toLowerCase().replace(/[^a-z0-9]/g,'').startsWith(word))[n][1];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const hash=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7+17.3)*43758.5453;return s-Math.floor(s)};
const H=146.6,W0=115.15;const palmM=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
const kf=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],(t-K[i-1][0])/(K[i][0]-K[i-1][0]));return K[K.length-1][1]};
// ---------- renderer ----------
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(Wd,Ht);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
const S=new T.Scene(),C=new T.PerspectiveCamera(58,Wd/Ht,.3,9000);
const FOG=new T.Color('#e3cfae');S.fog=new T.FogExp2(FOG,.00042);
const sunD=new T.Vector3(-.50,.52,.62).normalize();
const sun=new T.DirectionalLight('#ffdcA4',4.3);S.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0004;sun.shadow.normalBias=.12;
S.add(new T.HemisphereLight('#9dbfee','#a67c4c',.78));
const NOISE=`float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08;}`;
// material with world-space procedural detail; body edits diffuseColor.rgb using wp (world pos), lp (local pos), wn
const mats=[];
function mat(opts,body,extra='',cls=T.MeshLambertMaterial){const m=new cls(opts);m.userData.u={};m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;varying vec3 lp;')
  .replace('#include <project_vertex>','vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nwp=(modelMatrix*wq).xyz;lp=position;\n#include <project_vertex>');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;varying vec3 lp;\n'+extra+NOISE)
  .replace('#include <color_fragment>','#include <color_fragment>\n{'+body+'}');};m.customProgramCacheKey=()=>body+extra;return m}
// ---------- sky ----------
{const g=new T.SphereGeometry(7000,48,32),m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{sd:{value:sunD}},
 vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform vec3 sd;${NOISE}void main(){vec3 n=normalize(d);float y=max(n.y,0.);
 vec3 c=mix(vec3(.93,.83,.66),vec3(.56,.72,.88),smoothstep(0.,.2,y));c=mix(c,vec3(.20,.42,.74),smoothstep(.12,.75,y));
 float s=max(dot(n,sd),0.);c+=vec3(1.,.75,.4)*(pow(s,8.)*.16+pow(s,300.)*.9);
 vec2 q=n.xz/(n.y+.16)*1.5;float k=fb(q*1.3+fb(q*2.2)*.7);float cl=smoothstep(.53,.74,k)*smoothstep(.02,.16,n.y);
 float sh=smoothstep(.5,.9,fb(q*1.3+sd.xz*.12+fb(q*2.2)*.7));c=mix(c,mix(vec3(1.,.97,.92),vec3(.76,.77,.82),sh),cl*.85);gl_FragColor=vec4(c,1.);}`});
 const sky=new T.Mesh(g,m);sky.frustumCulled=false;S.add(sky);S.userData.sky=sky}
const n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return mix(mix(hash(i,j),hash(i+1,j),f),mix(hash(i,j+1),hash(i+1,j+1),f),g)};
const box=new T.BoxGeometry(1,1,1);const M4=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),SC=new T.Vector3(),E=new T.Euler(),CO=new T.Color();
const stoneBody=`float a=.60+.40*smoothstep(-.5,-.15,lp.y);vec3 an=abs(lp);float up=step(.499,lp.y);a=mix(a,1.06,up);
 float nr=1.-smoothstep(60.,420.,length(wp-cameraPosition));float g=fb(vec2(wp.x+wp.z,wp.y*1.3+wp.x*.3)*1.1);a*=mix(1.,.72+.55*g,.35+.65*nr);diffuseColor.rgb*=a;`;
const stoneM=mat({color:'#ffffff'},stoneBody);
const put=(m,i,x,y,z,sx,sy,sz,ry=0,rx=0)=>{E.set(rx,ry,0,'YXZ');Q.setFromEuler(E);m.setMatrixAt(i,M4.compose(V.set(x,y,z),Q,SC.set(sx,sy,sz)))};
const stoneCol=(s,b=1)=>{const r=hash(s,3.1),q=hash(s,9.7);return CO.setRGB((.66+.12*r)*b,(.52+.10*r+.02*q)*b,(.335+.07*r+.03*q)*b)};
const caseU={top:{value:999},low:{value:-9},dis:{value:0}};
const pyr=(w,h)=>{const g=new T.ConeGeometry(w*Math.SQRT2,h,4,1,true);g.rotateY(Math.PI/4);g.translate(0,h/2,0);const q=g.toNonIndexed();q.computeVertexNormals();return q};
const caseM=mat({color:'#ffffff'},`if(wp.y>top||wp.y<low)discard;float u=abs(wp.x)>abs(wp.z)?wp.z:wp.x;float r=floor(wp.y/1.22);vec2 q=vec2(u/2.4+.5*mod(r,2.)+h21(vec2(r,1.))*.3,wp.y/1.22);vec2 f=fract(q);float d=length(wp-cameraPosition);
 float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y));float jn=mix(mix(.74,1.,smoothstep(.0,.05+d*.0006,e)),.97,smoothstep(100.,420.,d));
 if(dis>0.){float k=fb(vec2(u,wp.y)*.07)*.65+h21(floor(q))*.22+(1.-wp.y/146.6)*.13;if(k<dis)discard;}
 float ed=low>0.?1.+.35*smoothstep(5.,0.,wp.y-low):1.;diffuseColor.rgb=vec3(.93,.89,.80)*(.93+.1*h21(floor(q)))*(.94+.1*fb(vec2(u,wp.y)*.05))*jn*ed;`,'uniform float top,low,dis;');
caseM.userData.u=caseU;
function merge(parts){const P=[],NN=[],CC=[],LB=[];for(let[g,c,l]of parts){g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=g.attributes.normal;c=new T.Color(c);for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));NN.push(n.getX(i),n.getY(i),n.getZ(i));CC.push(c.r,c.g,c.b);LB.push(l||0)}}const g=new T.BufferGeometry();const A=(n,a,k)=>g.setAttribute(n,new T.BufferAttribute(new Float32Array(a),k));A('position',P,3);A('normal',NN,3);A('color',CC,3);A('limb',LB,1);return g}
const cyl=(a,b,h,x,y,z,s=7)=>new T.CylinderGeometry(a,b,h,s).translate(x,y,z);const skin='#8a5230',lin='#efe6d2',hair='#1d1512';
const manG=merge([[cyl(.085,.065,.85,-.11,.43,0),skin,1],[cyl(.085,.065,.85,.11,.43,0),skin,-1],[cyl(.17,.27,.48,0,.86,0,9),lin],[cyl(.23,.17,.55,0,1.3,0,9).scale(1,1,.72),skin],[cyl(.055,.045,.6,-.28,1.26,0),skin,-2],[cyl(.055,.045,.6,.28,1.26,0),skin,2],[cyl(.06,.07,.12,0,1.6,0),skin],[new T.SphereGeometry(.125,9,7).translate(0,1.73,0),skin],[new T.SphereGeometry(.14,9,6,0,7,0,1.7).translate(0,1.755,-.015),hair]]);
const pU={tm:{value:0}};const limbV=`float sw=sin(tm*7.+ph.x)*ph.y;if(abs(limb)>.5){float piv=abs(limb)<1.5?.86:1.5;float an=sign(limb)*sw*(abs(limb)<1.5?.5:.4);if(abs(limb)>1.5)an=mix(-1.25,an,step(0.,ph.y));float yy=transformed.y-piv;transformed.y=piv+yy*cos(an)-transformed.z*sin(an);transformed.z=yy*sin(an)+transformed.z*cos(an);}`;
const manM=new T.MeshLambertMaterial({vertexColors:true});const addLimb=m=>{m.onBeforeCompile=s=>{s.uniforms.tm=pU.tm;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float limb;attribute vec2 ph;uniform float tm;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+limbV)}};addLimb(manM);
const md=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});addLimb(md);
const fr=[];for(let k=0;k<11;k++){const g=new T.PlaneGeometry(.75,4.4,2,5);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i)/4.4+.5,x=p.getX(i);p.setXYZ(i,x*(1.1-v*.85),Math.sin(v*2.5)*1.15-v*v*2.1-Math.abs(x)*.35,v*3.7)}g.computeVertexNormals();g.rotateY(k*.571+.2*hash(k));g.translate(0,8.6,0);fr.push([g,k%2?'#4c6b25':'#3c5a20'])}
 const pg=merge([[new T.CylinderGeometry(.16,.28,8.8,6).translate(0,4.3,0),'#7c603f'],...fr]);
const hull=()=>{const g=new T.BoxGeometry(1,1,1,4,2,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=p.getZ(i)*2,y=p.getY(i)+.5,x=p.getX(i);const w=Math.pow(1-Math.pow(Math.abs(v),2.6),.6);p.setXYZ(i,x*5.4*w*(.55+.45*y),y*1.7+Math.pow(Math.abs(v),3.2)*3.1-.5,v*13)}g.computeVertexNormals();return g};
 
const bG=new T.BufferGeometry();bG.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,.5,-1.6,.5,-.2,0,0,-.4,0,0,.5,0,0,-.4,1.6,.5,-.2]),3));bG.computeVertexNormals();
const dT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(232,208,168,1)');g.addColorStop(1,'rgba(232,208,168,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();

const rad=(a,b)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,a[0]);g.addColorStop(.35,a[1]);g.addColorStop(1,a[2]);x.fillStyle=g;x.fillRect(0,0,128,128);if(b)for(let i=0;i<26;i++){const an=hash(i,1)*6.28,r=hash(i,2)*34,q=12+hash(i,3)*16;const h=x.createRadialGradient(64+Math.cos(an)*r,64+Math.sin(an)*r,0,64+Math.cos(an)*r,64+Math.sin(an)*r,q);const v=215+40*hash(i,4)|0;h.addColorStop(0,`rgba(${v},${v},${v},.5)`);h.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=h;x.fillRect(0,0,128,128)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const glowT=rad(['rgba(255,255,255,1)','rgba(255,255,255,.35)','rgba(255,255,255,0)']),puffT=rad(['rgba(240,240,240,.9)','rgba(235,235,235,.6)','rgba(230,230,230,0)'],1);const sp2=[];
const prism=()=>{const g=new T.BufferGeometry();const a=[-.5,-.5,.5],b=[.5,-.5,.5],c=[.5,-.5,-.5],d=[-.5,-.5,-.5],e=[-.5,.5,0],f=[.5,.5,0];g.setAttribute('position',new T.BufferAttribute(new Float32Array([a,b,f,a,f,e,c,d,e,c,e,f,a,e,d,b,c,f].flat()),3));g.computeVertexNormals();return g};
function cr(K,j,t){let i=1;while(i<K.length-1&&t>K[i][0])i++;const a=K[i-1],b=K[i],p=K[i-2]||a,n=K[i+1]||b;const u=clamp((t-a[0])/(b[0]-a[0])),dt=b[0]-a[0];return a[j].map((_,k)=>{
 const mono=(d0,d1)=>d0*d1<=0?0:2*d0*d1/(d0+d1);const s=(b[j][k]-a[j][k])/dt,s0=a===p?0:(a[j][k]-p[j][k])/(a[0]-p[0]),s1=b===n?0:(n[j][k]-b[j][k])/(n[0]-b[0]);const m0=mono(s0,s)*dt,m1=mono(s,s1)*dt;const u2=u*u,u3=u2*u;return a[j][k]*(2*u3-3*u2+1)+m0*(u3-2*u2+u)+b[j][k]*(3*u2-2*u3)+m1*(u3-u2)})}
// ---------- helpers ----------
const LM=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
const inst=(g,m,list,col,sh=true)=>{const k=new T.InstancedMesh(g,m,list.length);list.forEach((a,i)=>{put(k,i,...a);if(col)k.setColorAt(i,col(i,a))});k.castShadow=sh;k.receiveShadow=true;k.computeBoundingSphere();S.add(k);return k};
const mesh=(g,m,x=0,y=0,z=0,p=S)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;p.add(k);return k};
const sc=(m,x,y,z)=>{m.scale.set(x,y,z);return m};
const wallM=(a,b,s)=>mat({color:'#fff'},`vec2 u=vec2(abs(normalize(cross(dFdx(wp),dFdy(wp))).x)>.6?wp.z:wp.x,wp.y)*vec2(${s[0]},${s[1]});u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u);float D=length(wp-cameraPosition);float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y));diffuseColor.rgb*=mix(vec3(${a}),vec3(${b}),h21(floor(u)))*mix(.95,mix(.68,1.,smoothstep(.0,.1,e)),1.-smoothstep(40.,160.,D))*(.75+.45*fb(vec2(wp.x+wp.z,wp.y)*.7));`);
const marble=wallM('.86,.82,.73','.95,.92,.85',['.45','.9']),trav=wallM('.74,.64,.49','.86,.77,.62',['.5','1.1']),grey=wallM('.42,.41,.39','.58,.56,.52',['.8','1.6']);
const travD=wallM('.74,.64,.49','.86,.77,.62',['.5','1.1']);travD.side=T.DoubleSide;const wallM2=mat({color:'#fff',side:T.DoubleSide},`float r=fract(wp.y/1.3);diffuseColor.rgb=mix(vec3(.62,.54,.42),vec3(.82,.74,.60),step(.45,r))*(.8+.35*fb(wp.xz*.6));`);
const wood=LM('#7a5230'),dark=LM('#2b241d'),gold=LM('#e0b03c',{emissive:'#4a3306'}),white=LM('#f4efe2'),red=LM('#b3352a',{side:T.DoubleSide});
// people: long or short clothes, colour per instance
const person=(cloth,long,hairC=hair)=>merge([[cyl(.075,.06,.85,-.1,.43,0),skin,1],[cyl(.075,.06,.85,.1,.43,0),skin,-1],[cyl(.19,long?.33:.28,long?.98:.55,0,long?.62:.83,0,10),cloth],[cyl(.22,.19,.5,0,1.28,0,10).scale(1,1,.72),cloth],[cyl(.06,.05,.6,-.27,1.24,0),skin,-2],[cyl(.06,.05,.6,.27,1.24,0),skin,2],[cyl(.06,.07,.12,0,1.58,0),skin],[new T.SphereGeometry(.125,10,8).translate(0,1.72,0),skin],[new T.SphereGeometry(.14,10,7,0,7,0,1.7).translate(0,1.745,-.015),hairC]]);
const crowds=[];function crowd(geo,list,cols){const g=geo.clone(),n=list.length,ph=new Float32Array(n*2);list.forEach((p,i)=>{ph[i*2]=hash(i,5)*6.28;ph[i*2+1]=p[4]?1:.04});g.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));const m=new T.InstancedMesh(g,manM,n);m.castShadow=true;m.customDepthMaterial=md;m.frustumCulled=false;list.forEach((p,i)=>m.setColorAt(i,CO.set(cols?cols[i%cols.length]:'#fff').multiplyScalar(.85+.3*hash(i,9))));S.add(m);crowds.push([m,list,list.reduce((a,p)=>a+p[0],0)/n])}
// p=[x,y,z,heading,speed]
const walkers=(n,x0,x1,z0,z1,sd,f)=>{const r=[];for(let i=0;i<n;i++){const x=x0+hash(i,sd)*(x1-x0),z=z0+hash(i,sd+1)*(z1-z0);const s=hash(i,sd+2)>.4?1.1:0;r.push([x,f?f(x,z):terr(x,z),z,hash(i,sd+3)*6.28,s])}return r};
// cypress + olive + oak
const cyp=merge([[cyl(.15,.2,1,0,.5,0,5),'#5a4330'],[new T.SphereGeometry(1,8,9).scale(.85,4,.85).translate(0,4.6,0),'#2c4420'],[new T.SphereGeometry(1,7,7).scale(.65,3,.65).translate(.15,6,0),'#35502a']]);
const oak=merge([[cyl(.22,.35,2.4,0,1.2,0,6),'#5b4632'],...[[0,4,0,2],[1.2,3.4,.4,1.4],[-1.2,3.5,-.3,1.5],[.2,3.6,1.2,1.4],[-.1,3.3,-1.3,1.3],[.3,5.2,0,1.3]].map(([x,y,z,r],i)=>[new T.IcosahedronGeometry(r,1).translate(x,y,z),['#4b6b27','#557830','#3f5c22'][i%3]])]);
const vcM=new T.MeshLambertMaterial({vertexColors:true});const trees=(g,n,x0,x1,sd,mn=9,mx=230,f=()=>1)=>{const r=[];for(let i=0;i<n*3&&r.length<n;i++){const x=x0+hash(i,sd)*(x1-x0),z=(hash(i,sd+1)>.5?1:-1)*(mn+Math.pow(hash(i,sd+2),1.8)*mx);const y=terr(x,z);if(!f(x,z)||y<-1)continue;const s=.7+.7*hash(i,sd+3);r.push([x,y-.1,z,s,s,s,hash(i,sd+4)*6])}return inst(g,vcM,r)};
// ---------- the traveler (our recurring guide) ----------
const trav_=new T.Group(),legs=[],cl2=LM('#c8392b',{side:T.DoubleSide,emissive:'#360b07'});let cloak,staffG;{const g=new T.CylinderGeometry(.16,.46,1.12,22,7,true);g.userData.b=g.attributes.position.array.slice();cloak=mesh(g,cl2,0,.98,0,trav_);mesh(merge([[cyl(.15,.18,.75,0,1.1,0,10),'#6b4a30'],[cyl(.2,.2,.07,0,1.02,0,12),'#3a2618'],[new T.BoxGeometry(.2,.24,.1).translate(-.27,.92,-.1),'#7a5532']]),vcM,0,0,0,trav_);const hd=new T.SphereGeometry(.185,22,16,Math.PI/2+.72,Math.PI*2-1.44,0,2.3);const hood=mesh(hd,cl2,0,1.68,0,trav_);hood.scale.set(1,1.12,1.1);const tip=mesh(new T.ConeGeometry(.13,.34,12).rotateX(-1.8).translate(0,1.73,-.27),cl2,0,0,0,trav_);const co=mesh(new T.TorusGeometry(.17,.06,8,18).rotateX(Math.PI/2),LM('#e9c14b'),0,1.5,0,trav_);
 mesh(new T.SphereGeometry(.125,16,12),LM('#d39a6b',{emissive:'#5a3a24'}),0,1.68,.04,trav_);for(const q of[-1,1])mesh(new T.SphereGeometry(.016,8,6),new T.MeshBasicMaterial({color:'#1a100a'}),q*.045,1.7,.158,trav_);mesh(merge([[new T.SphereGeometry(.09,12,8).scale(.95,1,.5).translate(0,1.59,.11),'#efe9dc']]),vcM,0,0,0,trav_);
 for(const s of[-1,1]){const l=new T.Group();l.position.set(s*.11,.86,0);mesh(cyl(.075,.065,.72,0,-.36,0,8),LM('#54402f'),0,0,0,l);sc(mesh(box,dark,0,-.79,.05,l),.13,.13,.28);trav_.add(l);legs.push(l)}staffG=new T.Group();mesh(cyl(.025,.03,1.95,0,.98,0,7),wood,0,0,0,staffG);mesh(new T.SphereGeometry(.075,12,9),new T.MeshBasicMaterial({color:'#ffe27a'}),0,2,0,staffG);const gl=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#ffd060',blending:T.AdditiveBlending,depthWrite:false,opacity:.7}));gl.position.y=2;gl.scale.setScalar(.9);staffG.add(gl);staffG.position.set(.42,0,.12);trav_.add(staffG);S.add(trav_)}
const birds=new T.InstancedMesh(bG,new T.MeshBasicMaterial({color:'#4b4a4c',side:T.DoubleSide}),22);birds.frustumCulled=false;S.add(birds);
// ---------- per-frame helpers ----------
// traveler: position, heading (0 = facing +z, PI/2 = facing +x), walking speed 0..1 (above 1 = running)
function moveTraveler(t,x,y,z,heading,pace=1){trav_.visible=true;const w=t*(pace>1?15:7.5);trav_.position.set(x,y+Math.abs(Math.cos(w))*.05*pace,z);trav_.rotation.y=heading;legs[0].rotation.x=Math.sin(w)*.6*pace;legs[1].rotation.x=-Math.sin(w)*.6*pace;staffG.position.z=.12+Math.sin(w)*.16*pace;
 const p=cloak.geometry.attributes.position,b=cloak.geometry.userData.b,f=clamp(pace-1);for(let i=0;i<p.count;i++){const yy=b[i*3+1],k=clamp(.56-yy,0,1.12)/1.12,a=Math.atan2(b[i*3+2],b[i*3]);p.setXYZ(i,b[i*3]*(1+.05*k*Math.sin(a*6+t*3)),yy+f*k*k*.35,b[i*3+2]+k*k*(-.08*Math.min(pace,1)-.75*f)+.035*k*Math.sin(a*5-t*5))}p.needsUpdate=true;cloak.geometry.computeVertexNormals()}
function updateCrowds(t,maxDist=400){for(const[m,l,cx]of crowds){m.visible=Math.abs(cx-C.position.x)<maxDist;if(!m.visible)continue;l.forEach((p,i)=>{const o=p[4]?((t*1.15+i*3.1)%14-7):0;E.set(0,p[3],0);Q.setFromEuler(E);const k=.95+.1*hash(i,2);m.setMatrixAt(i,M4.compose(V.set(p[0]+Math.sin(p[3])*o,p[1],p[2]+Math.cos(p[3])*o),Q,SC.set(k,k,k)))});m.instanceMatrix.needsUpdate=true}}
function updateBirds(t,x,y,z){for(let i=0;i<22;i++){const a=t*.12+(i%2)*2+hash(i,3)*.9,r=40+hash(i,4)*60;put(birds,i,x+Math.cos(a)*r,y+hash(i,5)*26+Math.sin(t+i)*2,z+Math.sin(a)*r,.8,.4+1.3*Math.abs(Math.sin(t*5+i*1.7)),.8,-a)}birds.instanceMatrix.needsUpdate=true}
// camera from keyframes CK=[[t,[px,py,pz],[tx,ty,tz]],...]; never lower than 1.4 m above terr()
function moveCamera(CK,t,dx=0){const P=cr(CK,1,t),G=cr(CK,2,t);C.position.set(dx+P[0]+Math.sin(t*.9)*.05,P[1]+Math.sin(t*1.3+1)*.05,P[2]+Math.cos(t*.7)*.05);const g=terr(C.position.x,C.position.z)+1.4;if(C.position.y<g)C.position.y=g;C.lookAt(dx+G[0],G[1],G[2]);C.updateMatrixWorld();S.userData.sky.position.copy(C.position)}
// sun shadows: centre of interest and radius in metres (30 = close-up, 150 = wide)
function aimShadows(x,y,z,r){const k=2*r/4096;const f=new T.Vector3(Math.round(x/k)*k,Math.round(y/k)*k,Math.round(z/k)*k);sun.target.position.copy(f);sun.position.copy(f).addScaledVector(sunD,700);const q=sun.shadow.camera;q.left=q.bottom=-r;q.right=q.top=r;q.near=100;q.far=1400;q.updateProjectionMatrix();sun.shadow.normalBias=r*.0016}
