import * as T from 'three';
const Wd=1080,Ht=1920;
const timing=await (await fetch('out/timing.json')).json();
const L=Object.fromEntries(timing.lines.map(l=>[l.id,l])); const DUR=timing.duration;
const at=(id,word,n=0)=>L[id].words.filter(w=>w[0].toLowerCase().replace(/[^a-z0-9]/g,'').startsWith(word))[n][1];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const hash=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7+17.3)*43758.5453;return s-Math.floor(s)};
// ---------- constants (metres) ----------
const H=146.6,W0=115.15,NC=120,HC=H/NC,TOPC=117; const hw=y=>W0*(1-y/H);
const RX=30,RMAX=43,BL=2.2;
// ---------- height over time: hits each number exactly as it is spoken ----------
const N={m1:at('m1','1'),m10:at('m10','10'),m30:at('m30','30'),m43:at('m43','43'),m100:at('m100','100'),m146:at('m146','146')};
const tCap=at('m146','goes'),tDress=at('m146','smoothed')-.5,tWhite=at('m146','white')+.3,tGone=at('end','white'),tEndB=at('end','but');
const HK=[[0,H],[.45,H],[3.15,0],[N.m1-.25,0],[N.m1+.15,1.22],[at('m1','longer'),2.0],[N.m10-1.2,4.2],[N.m10+.15,10],[at('m10','every'),12.6],[N.m30-1.6,16],[N.m30+.15,30],[at('m30','already'),31.5],[N.m43-.5,38],[N.m43+.2,43],[at('m43','granite'),43.3],[L.m43.end-.5,44.5],[N.m100+.1,100],[at('m100','but'),102],[L.m100.end-.5,112],[N.m146+1.1,H],[tGone-.1,H],[tEndB+.5,138.5],[DUR+1,138.5]];
const kf=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return mix(K[i-1][1],K[i][1],(t-K[i-1][0])/(K[i][0]-K[i-1][0]));return K[K.length-1][1]};
const hAt=t=>kf(HK,t);
// ---------- renderer ----------
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(Wd,Ht);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
const S=new T.Scene(),C=new T.PerspectiveCamera(58,Wd/Ht,.5,9000);
const FOG=new T.Color('#e3cfae');S.fog=new T.FogExp2(FOG,.00042);
const sunD=new T.Vector3(.80,.50,.36).normalize();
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
// ---------- terrain ----------
const WY=-35;
const n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return mix(mix(hash(i,j),hash(i+1,j),f),mix(hash(i,j+1),hash(i+1,j+1),f),g)};
const nileX=z=>1120+90*Math.sin(z*.0016)+40*Math.sin(z*.005);
const inHarbor=(x,z)=>(x>470&&x<610&&z>-90&&z<130)||(x>=600&&x<1150&&Math.abs(z-20-(x-600)*.1)<26);
function terr(x,z){const e=ss(330,455,x+40*n2(z*.01,3)-20);let y=mix(0,WY+1.6,e);
 const r=Math.max(Math.abs(x)/340,Math.abs(z)/620);const f=ss(1,1.9,r)*(1-e);
 y+=f*(n2(x*.004,z*.004)*46+n2(x*.013,z*.013)*13-14+ss(-500,-2200,x)*50);y+=e*(1-e)*4*(n2(x*.05,z*.03)-.5)*9;
 if(e>.98){const d=Math.abs(x-nileX(z));if(d<150)y=mix(WY-6,y,ss(105,150,d));if(inHarbor(x,z))y=WY-5}return y}
{const g=new T.PlaneGeometry(1,1,560,560);const p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)*2,v=p.getY(i)*2;const s=a=>Math.sign(a)*(Math.abs(a)*900+Math.pow(Math.abs(a),3)*3800);const x=s(u)+250,z=s(-v);p.setXYZ(i,x,terr(x,z),z)}
 g.computeVertexNormals();const m=mat({color:'#ffffff'},`
 float nr=1.-smoothstep(120.,900.,length(wp-cameraPosition));float big=fb(wp.xz*.006),md=fb(wp.xz*.06),fi=mix(.5,fb(wp.xz*1.7),nr);
 vec3 sand=mix(vec3(.52,.35,.19),vec3(.70,.51,.30),smoothstep(.25,.75,big));sand*=.66+.46*md+.34*(fi-.2);float nn=1.-smoothstep(20.,110.,length(wp-cameraPosition));vec2 pq=wp.xz*4.+vn(wp.xz*3.)*.8;vec2 pc=floor(pq);float pb=h21(pc);float pr=length(fract(pq)-.5-.25*(vec2(h21(pc+5.),h21(pc+9.))-.5));sand*=1.-nn*.3*step(.86,pb)*smoothstep(.22*pb+.04,.1,pr);sand*=1.+nn*.16*(sin(wp.x*5.+wp.z*2.2+6.*fb(wp.xz*.5))*smoothstep(.4,.65,md));sand*=1.-.16*smoothstep(.5,.75,fb(wp.xz*.35+9.));
 float rk=smoothstep(.55,.72,fb(wp.xz*.021+4.));sand=mix(sand,vec3(.52,.41,.29)*(.8+.4*md),rk*.45);
 vec2 tr=wp.xz;float path=smoothstep(13.,5.,abs(tr.x-30.+3.*sin(tr.y*.05)))*step(100.,tr.y);sand=mix(sand,vec3(.76,.62,.43)*(.85+.25*fi),path*.6);
 vec2 fp=mat2(.97,.24,-.24,.97)*wp.xz;vec2 cs=vec2(74.,46.);vec2 fc=floor(fp/cs+vec2(0.,0.));fc.x=floor(fp.x/cs.x+.5*mod(fc.y,2.));vec2 ff=fract(vec2(fp.x/cs.x+.5*mod(fc.y,2.),fp.y/cs.y));
 float hh=h21(fc+3.);vec3 gr=hh<.35?vec3(.19,.30,.09):hh<.6?vec3(.28,.36,.11):hh<.8?vec3(.47,.43,.16):vec3(.33,.24,.13);
 gr*=.8+.35*fb(wp.xz*.09)+.12*sin(fp.y*2.2)*nr;float ed=min(min(ff.x,1.-ff.x)*cs.x,min(ff.y,1.-ff.y)*cs.y);gr=mix(vec3(.37,.31,.17),gr,smoothstep(.8,2.2,ed));
 float lo=1.-smoothstep(-32.6,-29.,wp.y+3.*(md-.5));vec3 col=mix(sand,gr,lo);col=mix(col,vec3(.30,.22,.13),1.-smoothstep(-35.4,-33.7,wp.y));diffuseColor.rgb=col;`);
 const me=new T.Mesh(g,m);me.receiveShadow=true;me.frustumCulled=false;S.add(me)}
// water
const wU={tm:{value:0}};{const g=new T.PlaneGeometry(2400,9000);g.rotateX(-Math.PI/2);const m=new T.ShaderMaterial({uniforms:{...wU,sd:{value:sunD},fc:{value:FOG}},
 vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
 fragmentShader:`varying vec3 wp;uniform float tm;uniform vec3 sd,fc;${NOISE}void main(){vec3 v=wp-cameraPosition;float D=length(v);v/=D;float k=1./(1.+D*.004);
 vec2 p=wp.xz*.22;vec2 g=vec2(fb(p+vec2(tm*.35,0.))-fb(p+vec2(.35+tm*.35,0.)),fb(p*1.1+vec2(0.,tm*.3))-fb(p*1.1+vec2(0.,.35+tm*.3)));
 vec3 n=normalize(vec3(g.x*1.5*k,1.,g.y*1.5*k));vec3 r=reflect(v,n);float F=.04+.96*pow(1.-max(dot(-v,n),0.),4.);
 vec3 sk=mix(vec3(.86,.78,.64),vec3(.33,.53,.78),smoothstep(0.,.5,r.y));vec3 c=mix(vec3(.10,.22,.21),sk,clamp(F+.12,0.,1.));c+=vec3(1.,.85,.6)*pow(max(dot(r,sd),0.),160.)*1.4;
 c=mix(c,fc,1.-exp(-D*D*.00042*.00042));gl_FragColor=vec4(c,1.);}`});const w=new T.Mesh(g,m);w.position.set(1640,WY,0);S.add(w)}
// ---------- pyramid ----------
const box=new T.BoxGeometry(1,1,1);const M4=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),SC=new T.Vector3(),E=new T.Euler(),CO=new T.Color();
const stoneBody=`float a=.60+.40*smoothstep(-.5,-.15,lp.y);vec3 an=abs(lp);float up=step(.499,lp.y);a=mix(a,1.06,up);
 float nr=1.-smoothstep(60.,420.,length(wp-cameraPosition));float g=fb(vec2(wp.x+wp.z,wp.y*1.3+wp.x*.3)*1.1);a*=mix(1.,.72+.55*g,.35+.65*nr);diffuseColor.rgb*=a;`;
const stoneM=mat({color:'#ffffff'},stoneBody);
const put=(m,i,x,y,z,sx,sy,sz,ry=0,rx=0)=>{E.set(rx,ry,0,'YXZ');Q.setFromEuler(E);m.setMatrixAt(i,M4.compose(V.set(x,y,z),Q,SC.set(sx,sy,sz)))};
const stoneCol=(s,b=1)=>{const r=hash(s,3.1),q=hash(s,9.7);return CO.setRGB((.66+.12*r)*b,(.52+.10*r+.02*q)*b,(.335+.07*r+.03*q)*b)};
const ring=[],start=[];for(let k=0;k<TOPC;k++){start.push(ring.length);const w=hw((k+1)*HC),n=Math.max(1,Math.round(2*w/BL)),bw=2*w/n;
 for(let f=0;f<4;f++)for(let i=0;i<n;i++){const u=-w+(i+.5)*bw,j=.22*hash(i+f*999,k),d=w-1.3-j;const[x,z,ry]=f==0?[u,d,0]:f==1?[d,-u,Math.PI/2]:f==2?[-u,-d,0]:[-d,u,Math.PI/2];ring.push([x,(k+.5)*HC,z,bw*.975,HC*.985,2.6,ry])}}
start.push(ring.length);
const ringM=new T.InstancedMesh(box,stoneM,ring.length);ring.forEach((r,i)=>{put(ringM,i,...r);ringM.setColorAt(i,stoneCol(i,.94+.12*hash(Math.floor(r[1]/HC))))});ringM.castShadow=ringM.receiveShadow=true;ringM.frustumCulled=false;S.add(ringM);
const topM=new T.Mesh(box,mat({color:'#ffffff'},`vec2 q=wp.xz/2.2;vec2 c=floor(q),f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float h=h21(c);
 float d=length(wp-cameraPosition);float jn=mix(.72,1.,smoothstep(.02,.07+d*.0006,e));jn=mix(jn,.93,smoothstep(150.,500.,d));
 diffuseColor.rgb=mix(vec3(.64,.50,.32),vec3(.78,.63,.43),h)*jn*(.8+.4*fb(wp.xz*1.3));`));topM.receiveShadow=true;S.add(topM);
const fillM=new T.InstancedMesh(box,stoneM,12000);fillM.castShadow=fillM.receiveShadow=true;fillM.frustumCulled=false;S.add(fillM);for(let i=0;i<12000;i++)fillM.setColorAt(i,stoneCol(i*7+1,1.04));
const caseU={top:{value:999},low:{value:999},dis:{value:0}};
const pyr=(w,h)=>{const g=new T.ConeGeometry(w*Math.SQRT2,h,4,1,true);g.rotateY(Math.PI/4);g.translate(0,h/2,0);const q=g.toNonIndexed();q.computeVertexNormals();return q};
const caseM=mat({color:'#ffffff'},`if(wp.y>top||wp.y<low)discard;float u=abs(wp.x)>abs(wp.z)?wp.z:wp.x;float r=floor(wp.y/1.22);vec2 q=vec2(u/2.4+.5*mod(r,2.)+h21(vec2(r,1.))*.3,wp.y/1.22);vec2 f=fract(q);float d=length(wp-cameraPosition);
 float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y));float jn=mix(mix(.74,1.,smoothstep(.0,.05+d*.0006,e)),.97,smoothstep(100.,420.,d));
 if(dis>0.){float k=fb(vec2(u,wp.y)*.07)*.65+h21(floor(q))*.22+(1.-wp.y/146.6)*.13;if(k<dis)discard;}
 float ed=low>0.?1.+.35*smoothstep(5.,0.,wp.y-low):1.;diffuseColor.rgb=vec3(.93,.89,.80)*(.93+.1*h21(floor(q)))*(.94+.1*fb(vec2(u,wp.y)*.05))*jn*ed;`,'uniform float top,low,dis;');
caseM.userData.u=caseU;const casing=new T.Mesh(pyr(W0+.25,H+.3),caseM);casing.receiveShadow=true;S.add(casing);
const capM=new T.Mesh(pyr(hw(TOPC*HC)+.1,H-TOPC*HC),new T.MeshLambertMaterial({color:'#f0e6cf'}));capM.castShadow=true;S.add(capM);
// king's chamber (granite, true size: 10.5 x 5.2 x 5.8 m)
const KC=new T.Group();{const gm=mat({color:'#ffffff'},`diffuseColor.rgb=mix(vec3(.40,.20,.15),vec3(.60,.36,.28),fb((wp.xz+wp.y)*2.2))*(.8+.4*h21(floor((wp.xz+wp.yy)*9.)));vec3 an=abs(lp);diffuseColor.rgb*=.72+.28*smoothstep(-.5,-.2,lp.y);`);
 const b=(x,y,z,sx,sy,sz)=>{const m=new T.Mesh(box,gm);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=m.receiveShadow=true;KC.add(m);return m};
 for(let r=0;r<5;r++){for(let i=0;i<4;i++){b(-4.9+i*3.27,.58+r*1.16,3.4,3.2,1.12,1.6);b(-4.9+i*3.27,.58+r*1.16,-3.4,3.2,1.12,1.6)}for(const s of[-1,1])for(let i=0;i<2;i++)b(s*6.1,.58+r*1.16,-1.3+i*2.6,1.6,1.12,2.55)}
 b(-3.6,.55,0,2.3,1.05,1);KC.userData.beams=[];for(let i=0;i<9;i++)KC.userData.beams.push(b(-5.7+i*1.42,6.6,0,1.34,1.7,8.4));S.add(KC)}
// ---------- ramps ----------
const mudBody=`float g=fb(wp.xz*.5+wp.y*.4);vec3 c=mix(vec3(.50,.36,.22),vec3(.66,.50,.32),g);float s=abs(fract(wp.y/.9)-.5);c*=mix(1.,.84+.3*smoothstep(0.,.2,s),step(.3,abs(normalize(cross(dFdx(wp),dFdy(wp))).x)+.0));diffuseColor.rgb=c*(.82+.36*fb(wp.xz*2.1+wp.y));`;
const mudM=mat({color:'#fff',side:T.DoubleSide},mudBody);
const rampG=new T.BufferGeometry();rampG.setAttribute('position',new T.BufferAttribute(new Float32Array(6*5*3),3));const ramp=new T.Mesh(rampG,mudM);ramp.castShadow=ramp.receiveShadow=true;ramp.frustumCulled=false;S.add(ramp);
const RSL=8;const rampZ1=hr=>hw(hr)+RSL*hr+6;
function setRamp(hr){ramp.visible=hr>.4;if(!ramp.visible)return;const z0=Math.max(0,hw(hr)-6),za=hw(hr),z1=rampZ1(hr),w=8,b=w+hr*.35,p=[];const q=(a,b,c,d)=>p.push(...a,...b,...c,...a,...c,...d);const l=RX-w,r=RX+w,L2=RX-b,R2=RX+b;
 q([l,hr+.05,z0],[l,hr+.05,za],[r,hr+.05,za],[r,hr+.05,z0]);q([l,hr+.05,za],[l,0,z1],[r,0,z1],[r,hr+.05,za]);
 q([L2,0,z0],[L2,0,za],[l,hr+.05,za],[l,hr+.05,z0]);q([r,hr+.05,z0],[r,hr+.05,za],[R2,0,za],[R2,0,z0]);
 p.push(L2,0,za,l,0,z1,l,hr+.05,za, r,hr+.05,za,r,0,z1,R2,0,za);const a=rampG.attributes.position;a.array.set(p);a.needsUpdate=true;rampG.computeVertexNormals()}
const spir=[];{let y=RMAX,f=0,u=RX;const n=[[0,1],[1,0],[0,-1],[-1,0]],t=[[1,0],[0,-1],[-1,0],[0,1]];while(y<134){const d=hw(y)+2.1;spir.push([n[f][0]*d+t[f][0]*u,y,n[f][1]*d+t[f][1]*u,Math.atan2(-t[f][1],t[f][0]),f]);u+=3;y+=3*.085;if(u>d){u=-d;f=(f+1)%4}}}
const spM=new T.InstancedMesh(box,mudM,spir.length);spir.forEach((s,i)=>{E.set(0,s[3],Math.atan(.085),'YXZ');Q.setFromEuler(E);spM.setMatrixAt(i,M4.compose(V.set(s[0],s[1]-2.5,s[2]),Q,SC.set(3.4,5,5.2)))});spM.castShadow=spM.receiveShadow=true;spM.frustumCulled=false;S.add(spM);
// ---------- people ----------
function merge(parts){const P=[],NN=[],CC=[],LB=[];for(let[g,c,l]of parts){g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=g.attributes.normal;c=new T.Color(c);for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));NN.push(n.getX(i),n.getY(i),n.getZ(i));CC.push(c.r,c.g,c.b);LB.push(l||0)}}const g=new T.BufferGeometry();const A=(n,a,k)=>g.setAttribute(n,new T.BufferAttribute(new Float32Array(a),k));A('position',P,3);A('normal',NN,3);A('color',CC,3);A('limb',LB,1);return g}
const cyl=(a,b,h,x,y,z,s=7)=>new T.CylinderGeometry(a,b,h,s).translate(x,y,z);const skin='#8a5230',lin='#efe6d2',hair='#1d1512';
const manG=merge([[cyl(.085,.065,.85,-.11,.43,0),skin,1],[cyl(.085,.065,.85,.11,.43,0),skin,-1],[cyl(.17,.27,.48,0,.86,0,9),lin],[cyl(.23,.17,.55,0,1.3,0,9).scale(1,1,.72),skin],[cyl(.055,.045,.6,-.28,1.26,0),skin,-2],[cyl(.055,.045,.6,.28,1.26,0),skin,2],[cyl(.06,.07,.12,0,1.6,0),skin],[new T.SphereGeometry(.125,9,7).translate(0,1.73,0),skin],[new T.SphereGeometry(.14,9,6,0,7,0,1.7).translate(0,1.755,-.015),hair]]);
const NM=1500;const ph=new Float32Array(NM*2);for(let i=0;i<NM;i++){ph[i*2]=hash(i,5)*6.28}
manG.setAttribute('ph',new T.InstancedBufferAttribute(ph,2));
const pU={tm:{value:0}};const limbV=`float sw=sin(tm*7.+ph.x)*ph.y;if(abs(limb)>.5){float piv=abs(limb)<1.5?.86:1.5;float an=sign(limb)*sw*(abs(limb)<1.5?.5:.4);if(abs(limb)>1.5)an=mix(-1.25,an,step(0.,ph.y));float yy=transformed.y-piv;transformed.y=piv+yy*cos(an)-transformed.z*sin(an);transformed.z=yy*sin(an)+transformed.z*cos(an);}`;
const manM=new T.MeshLambertMaterial({vertexColors:true});const addLimb=m=>{m.onBeforeCompile=s=>{s.uniforms.tm=pU.tm;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float limb;attribute vec2 ph;uniform float tm;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+limbV)}};addLimb(manM);
const men=new T.InstancedMesh(manG,manM,NM);men.castShadow=true;men.frustumCulled=false;S.add(men);const md=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});addLimb(md);men.customDepthMaterial=md;
for(let i=0;i<NM;i++){const b=.8+.45*hash(i,8);men.setColorAt(i,CO.setRGB(b,b,b))}
let nm=0;const man=(x,y,z,ry,walk,lean=0)=>{if(nm>=NM)return;E.set(lean,ry,0,'YXZ');Q.setFromEuler(E);const s=1+.1*(hash(nm,2)-.5);men.setMatrixAt(nm,M4.compose(V.set(x,y,z),Q,SC.set(s,s,s)));ph[nm*2+1]=walk;nm++};
const NT=70,slM=new T.InstancedMesh(box,new T.MeshLambertMaterial({color:'#5d4027'}),NT*3),blM=new T.InstancedMesh(box,stoneM,NT);slM.castShadow=blM.castShadow=blM.receiveShadow=true;slM.frustumCulled=blM.frustumCulled=false;S.add(slM,blM);for(let i=0;i<NT;i++)blM.setColorAt(i,i%9==4?CO.setRGB(.62,.36,.29):stoneCol(i,1.15));
const ropeM=new T.InstancedMesh(box,new T.MeshLambertMaterial({color:'#b59a6a'}),NT*2);ropeM.frustumCulled=false;S.add(ropeM);
let nt=0;const teamPos=[];
function team(P,d,walk=1){ // P(d)->[x,y,z,heading,pitch]
 const put2=(m,i,p,dx,dy,dz,sx,sy,sz)=>{E.set(-p[4],p[3],0,'YXZ');Q.setFromEuler(E);const o=new T.Vector3(dx,dy,dz).applyQuaternion(Q);m.setMatrixAt(i,M4.compose(V.set(p[0]+o.x,p[1]+o.y,p[2]+o.z),Q,SC.set(sx,sy,sz)))};
 if(nt>=NT)return;const p=P(d);put2(blM,nt,p,0,.98,0,1.35,1.15,2.1);put2(slM,nt*2,p,-.5,.2,.15,.2,.35,3.3);put2(slM,nt*2+1,p,.5,.2,.15,.2,.35,3.3);const q=P(d+8);for(const s of[0,1])put2(ropeM,nt*2+s,P(d+8.2),s?.12:-.12,1.0,0,.05,.05,13);
 for(let i=0;i<7;i++)for(const s of[-1,1]){const a=P(d+3.2+i*1.75+(s>0?.4:0));const c=Math.cos(a[3]),n=Math.sin(a[3]);man(a[0]+c*s*.52,a[1],a[2]-n*s*.52,a[3],walk,.3)}
 for(const s of[-1,1]){const a=P(d-1.75);man(a[0]+Math.cos(a[3])*s*.45,a[1],a[2]-Math.sin(a[3])*s*.45,a[3],-1,.38)}
 teamPos.push(p);nt++}
// ---------- village, palms, boats, stone yard ----------
{const hM=mat({color:'#fff'},`diffuseColor.rgb=mix(vec3(.58,.43,.28),vec3(.72,.56,.38),h21(floor(wp.xz*.11)))*(.82+.36*fb(vec2(wp.x+wp.z,wp.y)*1.6))*(.7+.3*smoothstep(-.5,-.2,lp.y));if(lp.y<.0&&lp.y>-.5&&abs(lp.x)<.09&&lp.z>.49)diffuseColor.rgb*=.25;`);
 const hs=[];for(let i=0;i<200;i++){const x=150+hash(i,1)*190,z=255+hash(i,2)*260;if(hs.every(h=>Math.abs(h[0]-x)>10||Math.abs(h[1]-z)>9))hs.push([x,z,5+4*hash(i,3),2.6+1.6*hash(i,4),5+3*hash(i,5),i])}
 const m=new T.InstancedMesh(box,hM,hs.length*2);hs.forEach((h,i)=>{const r=(hash(h[5],9)-.5)*.2;put(m,i*2,h[0],terr(h[0],h[1])+h[3]/2-.2,h[1],h[2],h[3],h[4],r);put(m,i*2+1,h[0]+h[2]*.2,terr(h[0],h[1])+h[3]+.5,h[1]-h[4]*.15,h[2]*.5,1.6,h[4]*.6,r)});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m);
 const AW=new T.Group();S.add(AW);S.userData.aw=AW;const aw=[['#e9dfc8'],['#c9a873'],['#b5573b']].map(c=>new T.MeshLambertMaterial({color:c[0],side:T.DoubleSide}));for(let i=0;i<26;i++){const x=138+hash(i,21)*60,z=-60+hash(i,22)*300;const g=new T.Mesh(new T.BoxGeometry(5,.12,4),aw[i%3]);g.position.set(x,2.5,z);g.rotation.set(.12,hash(i,3)*3,.05);g.castShadow=true;AW.add(g);for(const a of[-1,1])for(const b of[-1,1]){const p=new T.Mesh(box,slM.material);p.scale.set(.1,2.6,.1);p.position.set(x,1.25,z).add(new T.Vector3(a*2.2,0,b*1.7).applyEuler(g.rotation));AW.add(p)}}
 // loose stone yard
 const yb=[];for(let i=0;i<620;i++){const a=hash(i,31),b=hash(i,32);const s=i%2?[55+a*85,130+b*150]:[-25-a*90,130+b*210];yb.push([...s,1+hash(i,33)*.9,.9+hash(i,34)*.5,1.3+hash(i,35)*1.1,hash(i,36)*.5])}
 const y=new T.InstancedMesh(box,stoneM,yb.length);yb.forEach((b,i)=>{put(y,i,b[0],b[3]/2-.05,b[1],b[2],b[3],b[4],b[5]);y.setColorAt(i,stoneCol(i+50,1.1))});y.castShadow=y.receiveShadow=true;y.frustumCulled=false;S.add(y);
 {const N=2600,k=new T.InstancedMesh(new T.IcosahedronGeometry(.5,0),stoneM,N);for(let i=0;i<N;i++){const a=hash(i,51)*6.28,q=Math.pow(hash(i,52),.7);let x=Math.cos(a)*(120+q*330),z=Math.sin(a)*(120+q*330);const s=.18+Math.pow(hash(i,53),5)*2.1;if(Math.max(Math.abs(x),Math.abs(z))<119||Math.abs(x-RX)<14&&z>0){x+=200}put(k,i,x,terr(x,z)+s*.08,z,s*1.3,s*.8,s,hash(i,54)*6);k.setColorAt(i,stoneCol(i+9,.85))}k.castShadow=k.receiveShadow=true;k.frustumCulled=false;S.add(k)}
 // palms
 const fr=[];for(let k=0;k<11;k++){const g=new T.PlaneGeometry(.75,4.4,2,5);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i)/4.4+.5,x=p.getX(i);p.setXYZ(i,x*(1.1-v*.85),Math.sin(v*2.5)*1.15-v*v*2.1-Math.abs(x)*.35,v*3.7)}g.computeVertexNormals();g.rotateY(k*.571+.2*hash(k));g.translate(0,8.6,0);fr.push([g,k%2?'#4c6b25':'#3c5a20'])}
 const pg=merge([[new T.CylinderGeometry(.16,.28,8.8,6).translate(0,4.3,0),'#7c603f'],...fr]);const ps=[];for(let i=0;i<5200&&ps.length<1100;i++){const x=400+hash(i,41)*1500,z=-1500+hash(i,42)*3000;const y=terr(x,z);if(y>WY+.6&&y<WY+6&&n2(x*.012,z*.012)>.52)ps.push([x,y,z])}
 const pm=new T.InstancedMesh(pg,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),ps.length);ps.forEach((p,i)=>{const s=.8+.6*hash(i,43);put(pm,i,p[0],p[1]-.2,p[2],s,s,s,hash(i,44)*6)});pm.castShadow=true;pm.frustumCulled=false;S.add(pm);
 // quay
 for(const[x,z,a,b]of[[469,20,4,224],[540,-92,146,4],[540,132,146,4]]){const q=new T.Mesh(box,mudM);q.position.set(x,WY+.6,z);q.scale.set(a,4.5,b);q.castShadow=q.receiveShadow=true;S.add(q)}}
const boats=[];{const hull=()=>{const g=new T.BoxGeometry(1,1,1,4,2,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=p.getZ(i)*2,y=p.getY(i)+.5,x=p.getX(i);const w=Math.pow(1-Math.pow(Math.abs(v),2.6),.6);p.setXYZ(i,x*5.4*w*(.55+.45*y),y*1.7+Math.pow(Math.abs(v),3.2)*3.1-.5,v*13)}g.computeVertexNormals();return g};
 const wood=new T.MeshLambertMaterial({color:'#8b5f36'}),dk=new T.MeshLambertMaterial({color:'#b88a55'}),sail=new T.MeshLambertMaterial({color:'#f1e7d0',emissive:'#8a7c62',side:T.DoubleSide});const gr=mat({color:'#fff'},`diffuseColor.rgb=mix(vec3(.42,.21,.16),vec3(.62,.38,.30),fb((wp.xz+wp.y)*2.))*(.8+.2*lp.y);`);
 for(let i=0;i<15;i++){const b=new T.Group();const h=new T.Mesh(hull(),wood);b.add(h);const d=new T.Mesh(box,dk);d.scale.set(3.9,.2,17);d.position.y=1.15;b.add(d);const m=new T.Mesh(new T.CylinderGeometry(.12,.18,12,6),wood);m.position.set(0,6.5,2.5);b.add(m);
  if(i>3){const g=new T.PlaneGeometry(9,7.5,8,1),p=g.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,1.5*(1-Math.pow(p.getX(k)/4.5,2)));g.computeVertexNormals();const s=new T.Mesh(g,sail);s.position.set(0,8.3,2.7);b.add(s);for(const y of[4.6,12]){const r=new T.Mesh(box,wood);r.scale.set(9.4,.14,.14);r.position.set(0,y,2.7);b.add(r)}}
  const c=new T.Mesh(box,gr);c.scale.set(2,1.7,6.2);c.position.set(0,2.1,-3.4);b.add(c);b.traverse(o=>{o.castShadow=o.receiveShadow=true});S.add(b);boats.push(b)}}
// birds
const bG=new T.BufferGeometry();bG.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,.5,-1.6,.5,-.2,0,0,-.4,0,0,.5,0,0,-.4,1.6,.5,-.2]),3));bG.computeVertexNormals();const birds=new T.InstancedMesh(bG,new T.MeshBasicMaterial({color:'#4b4a4c',side:T.DoubleSide}),26);birds.frustumCulled=false;S.add(birds);
// dust
const dT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(232,208,168,1)');g.addColorStop(1,'rgba(232,208,168,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const dust=[];for(let i=0;i<46;i++){const s=new T.Sprite(new T.SpriteMaterial({map:dT,transparent:true,opacity:.2,depthWrite:false}));S.add(s);dust.push(s)}
// ---------- camera path: [time, pos, target] ----------
const w43=at('m43','chamber'),wG=at('m43','800'),tT=L.tall.start,tE=L.end.start;
const CK=[[0,[345,50,300],[0,58,0]],[1.2,[322,46,280],[0,52,0]],[3.3,[196,15,176],[60,4,40]],[N.m1+.3,[131,3.6,133],[60,2.2,84]],[at('m1','square')+.4,[127,6.5,127],[40,1,40]],[at('m1','longer'),[285,132,120],[40,0,0]],[at('m1','fields')+.2,[285,150,110],[40,0,0]],
 [N.m10,[78,24,246],[28,9,150]],[at('m10','two'),[57,15,196],[27,7,150]],[at('m10','to'),[50,22,160],[16,11,90]],[at('m10','every'),[58,32,120],[8,11,40]],[at('m10','hours'),[96,48,138],[0,13,20]],
 [N.m30+.1,[350,118,300],[0,52,0]],[at('m30','half'),[400,120,262],[0,52,0]],[at('m30','place'),[392,122,215],[0,50,0]],
 [N.m43+.35,[120,92,86],[0,44,0]],[w43,[34,62,31],[1,45.5,2]],[at('m43','from')+.1,[33,61,20],[1,45.5,1]],[wG-.15,[118,66,-8],[430,-22,14]],[at('m43','kilometers')+.25,[378,8,-30],[545,-31,24]],[31.85,[386,17,-42],[600,-14,235]],[32.22,[392,30,-60],[410,5,300]],[32.65,[400,45,-85],[110,30,260]],[N.m100+.1,[408,62,-118],[0,56,0]],
 [N.m100+.9,[330,105,-150],[0,74,0]],[at('m100','left'),[205,126,-96],[0,94,0]],[at('m100','highest'),[118,124,26],[0,100,0]],[L.m100.end,[104,142,84],[0,112,0]],
 [tCap-.3,[26,155,27],[0,144.2,0]],[tCap+.65,[22,153,33],[0,143.5,0]],[tDress+.4,[78,156,132],[0,122,0]],[tWhite-.3,[300,92,268],[0,64,0]],
 [tT+1.2,[372,24,232],[0,72,0]],[L.tall.end,[392,14,150],[0,74,0]],[tEndB,[330,24,215],[0,60,0]],[at('end','started'),[190,13,186],[18,32,18]],[DUR+.2,[176,6,182],[0,44,0]]];
function cr(K,j,t){let i=1;while(i<K.length-1&&t>K[i][0])i++;const a=K[i-1],b=K[i],p=K[i-2]||a,n=K[i+1]||b;const u=clamp((t-a[0])/(b[0]-a[0])),dt=b[0]-a[0];return a[j].map((_,k)=>{
 const mono=(d0,d1)=>d0*d1<=0?0:2*d0*d1/(d0+d1);const s=(b[j][k]-a[j][k])/dt,s0=a===p?0:(a[j][k]-p[j][k])/(a[0]-p[0]),s1=b===n?0:(n[j][k]-b[j][k])/(n[0]-b[0]);const m0=mono(s0,s)*dt,m1=mono(s,s1)*dt;const u2=u*u,u3=u2*u;return a[j][k]*(2*u3-3*u2+1)+m0*(u3-2*u2+u)+b[j][k]*(3*u2-2*u3)+m1*(u3-u2)})}
// ---------- per-frame state ----------
const ZQ=520;
const O={};
function update(t){const h=hAt(t),hook=t<3.2,today=t>tGone;nm=0;nt=0;teamPos.length=0;pU.tm.value=t;wU.tm.value=t;
 // pyramid
 const hb=Math.min(h,TOPC*HC),K=Math.min(TOPC,Math.floor(hb/HC+1e-6)),fr=K>=TOPC?0:hb/HC-K;ringM.count=start[K];ringM.visible=K>0;
 const kt=K*HC,wt=K>0?hw(kt):0;topM.visible=K>0;topM.position.set(0,kt/2-.02,0);const tw=Math.max(.1,(K>0?hw(kt):1)-1.2);topM.scale.set(tw*2,Math.max(.01,kt),tw*2);if(K>0){/* only the lid may show */topM.position.y=kt-.62;topM.scale.y=1.18}
 const w=hw(kt+HC),n=Math.max(1,Math.round(2*w/BL)),bw=2*w/n;let c=0;const filled=(i,j)=>{const o=(1-j/n)*.82+hash(i+j*131,K)*.16;return fr-o};
 if(fr>0&&K<TOPC)for(let j=0;j<n;j++)for(let i=0;i<n;i++){const d=filled(i,j);if(d>0&&c<12000){const dr=hook?0:Math.max(0,1-d/.025)*2.2;put(fillM,c++,-w+(i+.5)*bw,kt+HC/2+dr,-w+(j+.5)*bw,bw*.984,HC*(.97+.03*hash(i,j)),bw*.984)}}
 fillM.count=c;fillM.visible=c>0;fillM.instanceMatrix.needsUpdate=true;
 const surfY=(x,z)=>{if(Math.abs(x)>w||Math.abs(z)>w)return kt;const i=Math.floor((x+w)/bw),j=Math.floor((z+w)/bw);return filled(i,j)>0?kt+HC:kt};
 // casing
 const dress=t>tDress?mix(H,-1,ss(0,1,(t-tDress)/(tWhite-tDress))):999;casing.visible=hook||t>tDress;caseU.top.value=hook?h:999;caseU.low.value=hook?-9:dress;const dz=ss(tGone-.25,tGone+1.9,t);caseU.dis.value=dz;if(dz>=1)casing.visible=false;
 capM.visible=(hook&&h>H-.3)||(t>tCap-1.2&&!today);capM.position.y=TOPC*HC+(hook||t>tCap+.5?0:4.2*(1-ss(tCap-.5,tCap+.5,t)));
 // chamber
 KC.visible=h>=42.9&&h<54&&t>N.m43-.2&&t<N.m100;KC.position.set(0,43.0,0);KC.userData.beams.forEach((b,i)=>{const q=at('m43','from')-.5+i*.14;b.visible=t>q;b.position.y=6.6+3*(1-ss(q,q+.35,t))});
 // ramps
 const building=!hook&&t<tWhite+.2;const hr=hook||!building?0:Math.min(h,RMAX)*(1-ss(tDress+1.2,tWhite-.3,t));setRamp(hr);
 let sc=0;if(building){while(sc<spir.length&&spir[sc][1]<Math.min(h-2.5,dress-3))sc++}spM.count=sc;spM.visible=sc>0;
 // teams on ground + main ramp
 const z1=rampZ1(hr),za=hw(hr);const alive=t<tDress&&t>2.6;
 const path=(x)=>d=>{const z=ZQ+90-d;let y=0,p=0;if(hr>.4&&z<z1){if(z>za){y=hr*(z1-z)/(z1-za);p=Math.atan(hr/(z1-za))}else y=Math.max(hr,kt)}if(Math.abs(z)<w&&h<RMAX+1)y=Math.max(y,surfY(x,z));return[x+(z>z1?Math.sin(z*.03)*Math.min(3,(z-z1)*.03):0),y,z,Math.PI,p]};
 if(alive){const len=ZQ+90-(h<RMAX?za-Math.min(40,za*.5):za+16),sp=33;for(let i=0;i<Math.ceil(len/sp);i++){const d=(i*sp+t*2.6)%(Math.ceil(len/sp)*sp);if(d<len-14)team(path(RX+3.6),d)}
  for(let i=0;i<60;i++){const d=(i*9.7+hash(i,61)*6-t*1.7+9000)%len;const p=path(RX-4+hash(i,62)*2.5)(d);man(p[0],p[1],p[2],0,1)}
  if(t<N.m10-.5)for(const o of[-70,-42,-14]){const PP=d=>[o+176-d,0,122.6+Math.sin(d*.05),-Math.PI/2,0];team(PP,(t-3)*3.2+14)}
  // spiral teams
  if(sc>30){const sl=(sc-8)*3;const sp2=d=>{const q=clamp(d/3,0,sc-1.01),i=Math.floor(q),f=q-i,a=spir[i],b=spir[Math.min(i+1,sc-1)];if(a[4]!=b[4])return[a[0],a[1],a[2],a[3]+Math.PI/2,.085];return[mix(a[0],b[0],f),mix(a[1],b[1],f)+.08,mix(a[2],b[2],f),a[3]+Math.PI/2,.085]};const cnt=Math.floor(sl/40);for(let i=Math.max(0,cnt-24);i<cnt;i++)team(sp2,i*40+((t*2.2)%40)*.8)}
  // crews on the platform
  if(h>.3){const cn=Math.min(260,Math.floor(10+w*w*.028));for(let i=0;i<cn;i++){let x=(hash(i,71)*2-1)*(w-2.5),z=(hash(i,72)*2-1)*(w-2.5);const a=hash(i,73)*6.28,mv=hash(i,74)>.45;if(mv){x+=Math.sin(a)*((t*1.3+i)%8-4);z+=Math.cos(a)*((t*1.3+i)%8-4)}const m=w-1;x=clamp(x,-m,m);z=clamp(z,-m,m);if(KC.visible&&Math.abs(x)<9&&Math.abs(z)<7)continue;man(x,surfY(x,z),z,a,mv?1:.05)}}
  if(KC.visible)for(let i=0;i<26;i++){const a=i/26*6.28+hash(i)*.2,r=1+.25*hash(i,4);const x=Math.cos(a)*11*r,z=Math.sin(a)*8.5*r;man(x,surfY(x,z),z,Math.atan2(-x,-z),i%3?.1:-1)}}
 const cap=t>tCap-1.6&&t<tDress+.6;if(cap)for(let i=0;i<9;i++){const a=i/9*6.28+.2;const k=TOPC-3-(i%3),ww=hw(k*HC)-.25;const f=i%4;const u=(hash(i,5)-.5)*3;const q=[[u,ww],[ww,u],[u,-ww],[-ww,u]][f];man(q[0],k*HC,q[1],Math.atan2(-q[0],-q[1]),-1)}
 // people round the site
 const site=!today?1:1-ss(tGone,tGone+1,t);if(t>1.5&&site>0)for(let i=0;i<330*site;i++){const g=i%3;let x,z;if(g==0){x=124+hash(i,81)*60;z=-70+hash(i,82)*330}else if(g==1){x=48+hash(i,81)*90;z=124+hash(i,82)*150}else{x=-20-hash(i,81)*90;z=125+hash(i,82)*200}const a=hash(i,83)*6.28,mv=hash(i,84)>.4;if(mv){x+=Math.sin(a)*((t*1.3+i*3)%16-8);z+=Math.cos(a)*((t*1.3+i*3)%16-8)}if(Math.max(Math.abs(x),Math.abs(z))<117)continue;man(x,0,z,a,mv?1:.05)}
 if(t>26&&t<36)for(let i=0;i<60;i++){const x=468+(hash(i,91)-.5)*3,z=-85+hash(i,92)*210;man(x,WY+2.85,z,hash(i,93)*6.28,.05)}
 men.count=nm;men.instanceMatrix.needsUpdate=true;manG.attributes.ph.needsUpdate=true;blM.count=nt;slM.count=nt*2;ropeM.count=nt*2;blM.visible=slM.visible=ropeM.visible=nt>0;blM.instanceMatrix.needsUpdate=slM.instanceMatrix.needsUpdate=ropeM.instanceMatrix.needsUpdate=true;
 boats.forEach((b,i)=>{const bob=Math.sin(t*1.3+i)*.12;if(i<4){b.position.set(482+i%2*1,WY+.1+bob,-64+i*48);b.rotation.y=.03*i}else if(i<8){b.position.set(525+(i-4)*52-t*1.6+46,WY+.1+bob,[8,44,-18,30][i-4]);b.rotation.y=-Math.PI/2+.1*(i-6)}else{const z=-900+(i-8)*260+t*3;b.position.set(nileX(z)-30+hash(i)*60,WY+.1+bob,z);b.rotation.y=0}});
 for(let i=0;i<26;i++){const g=i<14?0:1,a=t*.12+g*2+hash(i,3)*.9,r=(g?150:90)+hash(i,4)*60;put(birds,i,Math.cos(a)*r+(g?250:60),95+g*30+hash(i,5)*30+Math.sin(t+i)*2,Math.sin(a)*r+60,1,.4+1.7*Math.abs(Math.sin(t*5+i*1.7)),1,-a)}birds.instanceMatrix.needsUpdate=true;
 dust.forEach((s,i)=>{const p=teamPos.length?teamPos[i%teamPos.length]:null;const u=(t*.35+hash(i,6))%1;s.visible=!!p&&t>3;if(p){const c=Math.sin(p[3]),k=Math.cos(p[3]);s.position.set(p[0]-c*(2+u*5)+(hash(i,7)-.5)*3,p[1]+.5+u*1.8,p[2]-k*(2+u*5));const q=2+u*5;s.scale.set(q,q*.7,1);s.material.opacity=.2*Math.sin(u*Math.PI)}});
 S.userData.aw.visible=t<tGone+.7;
 // camera
 const P=cr(CK,1,t),G=cr(CK,2,t);const j=.25;C.position.set(P[0]+Math.sin(t*.9)*j,P[1]+Math.sin(t*1.3+1)*j*.6,P[2]+Math.cos(t*.7)*j);C.lookAt(G[0],G[1],G[2]);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);
 // shadow box follows what the camera looks at
 const D=C.position.distanceTo(V.set(...G)),r=clamp(D*.75,34,330);const f=V.set(...G).clone().lerp(C.position,r<120?.18:.1);if(r>200)f.set(G[0]*.6,40,G[2]*.6);const tx=2*r/4096;f.set(Math.round(f.x/tx)*tx,Math.round(f.y/tx)*tx,Math.round(f.z/tx)*tx);
 sun.target.position.copy(f);sun.position.copy(f).addScaledVector(sunD,700);const q=sun.shadow.camera;q.left=q.bottom=-r;q.right=q.top=r;q.near=100;q.far=1400;q.updateProjectionMatrix();sun.shadow.normalBias=r*.0016;
 O.h=h;O.t=t;O.hr=hr}
// ---------- overlay ----------
const cv=document.getElementById('o');cv.width=Wd;cv.height=Ht;const X=cv.getContext('2d');
const YE='#FFDD33',WH='#fff',CY='#4FE3F5';
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(C);return[(v.x*.5+.5)*Wd,(-v.y*.5+.5)*Ht,v.z<1&&v.z>-1]};
function tx(s,x,y,font,col,al='left',o=10){X.font=font;X.textAlign=al;X.lineJoin='round';X.lineWidth=o;X.strokeStyle='rgba(12,12,18,.92)';X.strokeText(s,x,y);X.fillStyle=col;X.fillText(s,x,y)}
function line3(pts,a,close){ // world polyline clipped to the near plane
 X.globalAlpha=a;const cam=p=>V.set(...p).clone().applyMatrix4(C.matrixWorldInverse);const P2=[];const L3=close?[...pts,pts[0]]:pts;X.lineCap='round';for(const[cw,cs]of[[11,'rgba(10,20,28,.55)'],[5,CY]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();for(let i=1;i<L3.length;i++){let a0=cam(L3[i-1]),b0=cam(L3[i]);if(a0.z>-1&&b0.z>-1)continue;if(a0.z>-1)a0.lerp(b0,(-1-a0.z)/(b0.z-a0.z));if(b0.z>-1)b0.lerp(a0,(-1-b0.z)/(a0.z-b0.z));const s=v=>{const q=v.applyMatrix4(C.projectionMatrix);return[(q.x*.5+.5)*Wd,(-q.y*.5+.5)*Ht]};X.moveTo(...s(a0));X.lineTo(...s(b0))}X.stroke()}X.globalAlpha=1}
const fade=(t,a,b,i=.25,o=.25)=>Math.min(ss(a,a+i,t),1-ss(b-o,b,t));
function tag(s,p,a,up=190,yMin=420){if(a<=0)return;const q=proj(...p);if(!q[2])return;X.globalAlpha=a;X.font='800 82px BC';const w=X.measureText(s).width;const x=clamp(q[0],w/2+70,Wd-w/2-70),y=clamp(q[1]-up,yMin,1180);
 for(const[cw,cs]of[[10,'rgba(10,20,28,.55)'],[4,CY]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();X.moveTo(x,y+26);X.lineTo(q[0],mix(y+26,q[1],a));X.stroke();const l=x-w/2-24,r=x+w/2+24,T0=y-78,B=y+22,k=22;X.beginPath();X.moveTo(l+k,T0);X.lineTo(l,T0);X.lineTo(l,T0+k);X.moveTo(r-k,T0);X.lineTo(r,T0);X.lineTo(r,T0+k);X.moveTo(l+k,B);X.lineTo(l,B);X.lineTo(l,B-k);X.moveTo(r-k,B);X.lineTo(r,B);X.lineTo(r,B-k);X.stroke()}
 X.fillStyle=CY;X.beginPath();X.arc(q[0],mix(y+26,q[1],a),9,0,7);X.fill();tx(s,x,y,'800 82px BC',CY,'center');X.globalAlpha=1}
// caption groups: up to 4 words / 24 characters, broken at punctuation
const caps=[];for(const l of timing.lines){let g=[];const fl=()=>{if(g.length)caps.push(g);g=[]};for(const w of l.words){if(g.length>=4||(g.map(a=>a[0]).join(' ')+' '+w[0]).length>24)fl();g.push(w);if(/[.,?!]$/.test(w[0]))fl()}fl()}
caps.forEach((g,i)=>{g.s=g[0][1]-.04;const n=caps[i+1];g.e=n?Math.min(n[0][1]-.04,g[g.length-1][2]+.45):g[g.length-1][2]+.5});
const right=[ // top-right stat callouts [from,to,yellow part,white part]
 [at('m1','230')-.05,L.m1.end+.15,'230 M',' PER SIDE'],[at('m10','20'),at('m10','set'),'20',' YEARS TO BUILD'],[at('m10','set')+.05,L.m10.end+.2,'315',' BLOCKS A DAY'],[at('m30','half')-.05,L.m30.end+.2,'50%',' OF ALL STONE PLACED'],
 [at('m100','only')-.05,at('m100','but'),'97%',' OF STONE PLACED'],[at('m100','how')-.1,L.m100.end+.2,'RAMPS:',' STILL DEBATED'],[at('tall','nothing'),L.tall.end+.1,'TALLEST',' ON EARTH'],[at('end','still'),DUR+2,'~4,600',' YEARS OLD']];
function overlay(t){const g=X.createLinearGradient(0,0,0,420);g.addColorStop(0,'rgba(10,20,45,.36)');g.addColorStop(1,'rgba(10,20,45,0)');X.fillStyle=g;X.fillRect(0,0,Wd,420);
 // in-world graphics
 const m=ss(at('m1','230'),at('m1','meters')+.1,t),a1=fade(t,at('m1','230')-.1,L.m1.end+.35);if(a1>0){line3([[119,1,-115+230*(1-m)],[119,1,115]],a1);const a2=fade(t,at('m1','longer'),L.m1.end+.35);if(a2>0)for(const s of[0,1]){const z=-114+s*114,y=1,x0=127,x1=176,k=ss(s*.25,s*.25+.5,t-at('m1','longer'));if(k<=0)continue;line3([[x0,y,z],[x1,y,z],[x1,y,z+110],[x0,y,z+110]],a2*k,1);for(let j=1;j<11;j++)line3([[x0,y,z+j*10],[x1,y,z+j*10]],a2*k*.4)}
  if(a2<.5)tag('230 M',[119,1,0],a1*(1-a2*2),170);tag('2 FOOTBALL FIELDS',[152,1,0],a2,230)}
 {const tp=teamPos.filter(p=>p[2]>130&&p[2]<190).sort((a,b)=>Math.abs(a[2]-160)-Math.abs(b[2]-160));const a=fade(t,at('m10','blocks'),at('m10','to')+.1);if(a>0){O.tp=O.tp&&teamPos.find(p=>Math.abs(p[2]-O.tp[2])<1.5)||tp[0];if(O.tp)tag('~2.5 TONS',[O.tp[0],O.tp[1]+1.6,O.tp[2]],a,190)}else O.tp=null}
 const gA=Math.max(fade(t,N.m30-.2,L.m30.end+.3),fade(t,at('m100','only')-.2,at('m100','highest')+.3));if(gA>0){const w=hw(O.h)+.5,y=O.h;const c=[[w,y,w],[w,y,-w],[-w,y,-w],[-w,y,w]];for(const p of c)line3([p,[0,H,0]],gA*.9);line3(c,gA*.9,1)}
 tag('LAST 3%',[0,H-12,0],fade(t,at('m100','three'),at('m100','highest')),150,470);
 tag("KING'S CHAMBER",[0,48.6,0],fade(t,at('m43',"king"),at('m43','shipped')),250);
 {const b=boats[1].position;tag('ASWAN GRANITE: 800 KM',[b.x,b.y+3.5,b.z-3],fade(t,wG+.1,at('m43','down')+.05),240)}
 tag('CAPSTONE',[0,H-1,0],fade(t,at('m146','capstone'),at('m146','then')+.2),260);
 {const a=fade(t,tWhite-.35,tWhite+1.5,.5,1);if(a>0){const q=proj(0,H,0);X.save();X.translate(q[0],q[1]);X.globalCompositeOperation='lighter';X.globalAlpha=a;const g=X.createRadialGradient(0,0,0,0,0,230);g.addColorStop(0,'rgba(255,246,220,.95)');g.addColorStop(.15,'rgba(255,226,160,.45)');g.addColorStop(1,'rgba(255,210,130,0)');X.fillStyle=g;X.fillRect(-230,-230,460,460);for(let i=0;i<4;i++){X.rotate(Math.PI/4);const l=i%2?330:190;const k=X.createLinearGradient(-l,0,l,0);k.addColorStop(0,'rgba(255,240,200,0)');k.addColorStop(.5,'rgba(255,250,230,.9)');k.addColorStop(1,'rgba(255,240,200,0)');X.fillStyle=k;X.beginPath();X.moveTo(-l,0);X.lineTo(0,-5);X.lineTo(l,0);X.lineTo(0,5);X.fill()}X.restore()}}
 // counter
 const h=O.h,today=t>tEndB-.2;const lab=today?'HEIGHT TODAY':'HEIGHT';tx(lab,86,170,'800 50px BC',WH,'left',9);X.font='800 50px BC';const lw=X.measureText(lab).width;X.fillStyle=YE;X.fillRect(86,182,lw,5);
 const s=h>146.4||today&&h<138.7?h.toFixed(1):String(Math.round(h));tx(s+' M',84,298,'800 124px BC',YE,'left',15);
 if(t>tT+.2&&t<L.tall.end+.2){X.globalAlpha=fade(t,tT+.2,L.tall.end+.2);tx('FOR ',86,364,'800 56px BC',WH,'left',9);X.font='800 56px BC';const a=X.measureText('FOR ').width;tx('3,800+ YEARS',86+a,364,'800 56px BC',YE,'left',9);X.globalAlpha=1}
 for(const[a,b,y,w]of right){const k=fade(t,a,b,.2,.2);if(k<=0)continue;X.globalAlpha=k;X.font='800 54px BC';const w1=X.measureText(y).width,w2=X.measureText(w).width,r=Wd-70,o=(1-k)*30;tx(w,r+o,172,'800 54px BC',WH,'right',9);tx(y,r-w2+o,172,'800 54px BC',YE,'right',9);X.fillStyle=YE;X.fillRect(r-w1-w2+o,186,w1+w2,5);X.globalAlpha=1}
 // captions
 const c=caps.find(g=>t>=g.s&&t<g.e);if(c){let fs=70;X.font=`700 ${fs}px OS`;const sp=.27;let ws=c.map(w=>X.measureText(w[0].replace(/[.]$/,'')).width),tot=ws.reduce((a,b)=>a+b)+sp*fs*(c.length-1);if(tot>900){fs*=900/tot;ws=ws.map(w=>w*900/tot);tot=900}let x=(Wd-tot)/2;let on=0;c.forEach((w,i)=>{if(t>=w[1]-.03)on=i});
  c.forEach((w,i)=>{tx(w[0].replace(/[.]$/,''),x,1480,`700 ${fs}px OS`,i==on?YE:WH,'left',13);x+=ws[i]+sp*fs})}}
window.renderAt=t=>{update(t);R.render(S,C);X.drawImage(R.domElement,0,0);overlay(t);return true};
window.frame=t=>{renderAt(t);return cv.toDataURL('image/jpeg',.93)};window.DUR=DUR;
await document.fonts.load('800 50px BC');await document.fonts.load('700 50px OS');window.ready=true;
if(!navigator.webdriver){const t0=performance.now();(function l(){renderAt(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(l)})()}
