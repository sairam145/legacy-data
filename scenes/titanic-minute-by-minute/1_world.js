// axes: the Titanic lies along z, bow at +z (134 m), waterline y=0, starboard = -x
function terr(){return -999}
C.fov=40;C.near=.2;C.far=9000;C.updateProjectionMatrix();
const hemi=S.children.find(o=>o.isHemisphereLight);sun.shadow.mapSize.set(2048,2048);trav_.visible=false;birds.visible=false;
const WARM='vec3(1.,.74,.40)';
// ---------- environment: one sky for night, day and dawn ----------
const skyU={md:{value:0},tm:pU.tm,sd:{value:sunD},zen:{value:new T.Color()},hor:{value:new T.Color()},st:{value:1}};
S.userData.sky.material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform vec3 sd,zen,hor;uniform float md,tm,st;${NOISE}
float sl(vec2 p,float k){vec2 i=floor(p),f=fract(p)-.5;float h=h21(i);vec2 o=(vec2(h21(i+3.7),h21(i+8.1))-.5)*.7;return step(k,h)*smoothstep(.16*h,.0,length(f-o))*(.45+.55*h21(i+1.3));}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(hor,zen,pow(smoothstep(0.,.62,y),.6));
 if(st>0.){vec2 q=vec2(atan(n.z,n.x)*26.,asin(clamp(n.y,-1.,1.))*26.);q.x*=mix(1.,.35,smoothstep(.5,1.,y));float s=sl(q,.80)+.8*sl(q*2.1+9.,.80)+.45*sl(q*4.3+3.,.74);float mw=exp(-pow((n.x*.7+n.y*.55-n.z*.35-.22+.12*fb(n.xz*4.))*4.2,2.));c+=st*vec3(.10,.12,.20)*mw*(.35+.9*fb(n.xz*7.+n.y*5.));c+=st*vec3(.95,.97,1.)*s*(1.+mw*.6)*smoothstep(-.01,.05,n.y);}
 if(md>.5){float s=max(dot(n,sd),0.);c+=vec3(1.,.72,.40)*(pow(s,8.)*.20+pow(s,400.)*1.2);vec2 q=n.xz/(n.y+.16)*1.5;float k=fb(q*1.3+fb(q*2.2)*.7);float cl=smoothstep(.50,.74,k)*smoothstep(.02,.16,n.y);c=mix(c,mix(vec3(1.,.97,.93),hor*.9,smoothstep(.5,.9,fb(q*1.3+.2))),cl*.8);}
 gl_FragColor=vec4(c,1.);
 }`});
const seaU={tm:pU.tm,sd:{value:sunD},fc:{value:S.fog.color},fd:{value:.0005},deep:{value:new T.Color()},hor:skyU.hor,zen:skyU.zen,md:skyU.md,amp:{value:1},ship:{value:0},lit:{value:1},th:{value:0},pz:{value:0},sy:{value:0},spd:{value:0},hs:{value:new T.Vector2(1,1)},off:{value:0},glow:{value:new T.Vector4(0,0,0,0)}};
const seaMat=new T.ShaderMaterial({uniforms:seaU,vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
fragmentShader:`varying vec3 wp;uniform float tm,fd,md,amp,ship,lit,th,pz,sy,spd,off;uniform vec3 sd,fc,deep,hor,zen;uniform vec4 glow;uniform vec2 hs;${NOISE}
vec2 gr(vec2 p,float s){return vec2(fb(p+vec2(s,0.))-fb(p+vec2(.33+s,0.)),fb(p*1.1+vec2(4.,s))-fb(p*1.1+vec2(4.,.33+s)));}
void main(){vec3 v=wp-cameraPosition;float D=length(v);v/=D;vec2 P=vec2(wp.x,wp.z+off);float k=1./(1.+D*.005);vec2 g=gr(P*.16,tm*.22)*1.3;float nk=1.-smoothstep(10.,90.,D);if(nk>0.)g+=nk*.6*gr(P*1.3,tm*.6);g*=amp;vec3 n=normalize(vec3(g.x*k*1.5,1.,g.y*k*1.5));vec3 r=reflect(v,n);r.y=abs(r.y);
 float F=.03+.97*pow(1.-max(dot(-v,n),0.),4.5);vec3 sk=mix(hor,zen,pow(smoothstep(0.,.62,r.y),.6));
 vec3 c=mix(deep*(.75+.5*fb(P*.05)),sk,clamp(F,0.,.92));
 if(ship>0.){float sx=wp.x>0.?14.:-14.;float t=ship<.9?-1.:(sx-wp.x)/(abs(r.x)<.001?.001:r.x);if(t>0.){vec3 h=wp+r*t;float yl=h.y+(h.z-pz)*th-sy,z=h.z;if(z>-134.&&z<132.&&yl>-1.&&yl<20.5&&h.y>0.){float sup=step(11.3,yl);float ok=mix(step(abs(z),133.),step(-88.,z)*step(z,80.),sup);if(yl>13.8)ok*=step(-68.,z)*step(z,70.);float rows=sup*smoothstep(.25,.4,fract((yl-11.3)/2.75))*smoothstep(.85,.7,fract((yl-11.3)/2.75))+(1.-sup)*.16*smoothstep(.5,.2,abs(fract((yl-.8)/2.8)-.5));rows*=.55+.6*h21(vec2(floor(z/1.9),floor(yl/2.75)));
   c=mix(c,mix(vec3(.012,.014,.02),vec3(.10,.11,.13),sup),ok*clamp(F*1.5,.25,.9)*(md>.5?.5:1.));c+=ok*rows*lit*vec3(1.,.66,.30)*clamp(F*2.,.18,1.)*1.15;}}
  float q=length(vec2(max(abs(wp.x)-14.,0.),max(abs(wp.z)-125.,0.)));if(ship>.9)c+=lit*vec3(1.,.6,.25)*.10*exp(-q*.045);vec3 wo=wp;vec3 wp=vec3(wo.x/hs.x,wo.y,wo.z/hs.y);
  float ta=clamp((132.5-wp.z)/46.,0.,1.);float hb=14.1*pow(sin(ta*1.57),.85)*step(-128.,wp.z);float e=abs(wp.x)-hb;if(spd>0.){float nf=fb(P*.55+vec2(0.,tm*.2));float w=1.2+(133.-wp.z)*.03;float f=exp(-max(e,0.)/w)*step(wp.z,134.)*step(-128.,wp.z);float wk=step(wp.z,-120.)*exp(-pow(wp.x/(13.+(-120.-wp.z)*.035),4.))*exp((wp.z+120.)*.0022);float bw=exp(-pow((e-(133.-wp.z)*.22)/2.2,2.))*step(wp.z,130.)*exp(-(133.-wp.z)*.012);c=mix(c,(md>.5?vec3(.9,.95,1.):vec3(.36,.43,.54)),spd*smoothstep(.36,.75,nf*(f+wk+bw*.8)+.18*(f+wk))*.85);}}
 if(glow.w>0.){float q=length(wp.xz-glow.xz);c+=glow.w*vec3(1.,.62,.28)*exp(-q*.10)*(.6+.6*fb(P*1.2+tm*.3));}
 if(md>.5)c+=vec3(1.,.78,.5)*pow(max(dot(r,sd),0.),90.)*.9;
 c=mix(c,fc,1.-exp(-D*D*fd*fd));gl_FragColor=vec4(c,1.);}`});
const seaW=new T.Mesh(new T.PlaneGeometry(14000,14000).rotateX(-Math.PI/2),seaMat);S.add(seaW);
const ENV={ // [sky zenith, horizon, fog, fog density, hemi sky, hemi ground, hemi power, sun colour, sun power, sea deep, stars, day flag, sun dir]
 night:['#081131','#233a6c','#182a52',.00042,'#8fabee','#2c3c60',1.5,'#a9c1fa',1.35,'#06142a',1,0,[-.55,.6,.45]],
 day:['#2f6fb5','#cfe0ea','#cfdde6',.00035,'#b5d2f2','#8f8674',1.0,'#ffe3b5',3.9,'#0b4a63',0,1,[-.62,.55,.42]],
 dawn:['#4a6fae','#ffc9a0','#f2c3a4',.00045,'#b9b8e0','#8a7f90',.95,'#ffb478',2.7,'#15405a',0,1,[.75,.16,-.62]],
 under:['#0d4a66','#0d4a66','#08384f',.0095,'#5fb8d8','#0a2c40',1.35,'#a9e8ff',1.3,'#06202e',0,0,[-.3,.9,.3]],
 abyss:['#01060c','#01060c','#020b14',.0125,'#3f7696','#0a2230',1.0,'#9fd8ff',.6,'#01060c',0,0,[-.4,.8,.5]],
 inside:['#05070c','#05070c','#1b140e',.006,'#ffe1b8','#6b4a30',.95,'#ffdba8',.55,'#05070c',0,0,[-.45,.75,.5]],
 studio:['#0a1830','#17365c','#12294a',.0006,'#d5e4ff','#5f6f8c',1.35,'#fff1d8',2.2,'#0a2a4a',0,0,[-.7,.55,.45]]};
let envN='';function env(n){const e=ENV[n];envN=n;skyU.zen.value.set(e[0]);skyU.hor.value.set(e[1]);S.fog.color.set(e[2]);S.fog.density=e[3];seaU.fd.value=e[3];hemi.color.set(e[4]);hemi.groundColor.set(e[5]);hemi.intensity=e[6];sun.color.set(e[7]);sun.intensity=e[8];seaU.deep.value.set(e[9]);skyU.st.value=e[10];skyU.md.value=e[11];sunD.set(...e[12]).normalize();seaU.amp.value=n=='night'?.32:n=='dawn'?.5:1}
// ---------- ship material: everything in ship metres, so it stays sharp however the ship is tilted ----------
const nameT=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,128);x.fillStyle='#fff';x.font='800 112px BC, sans-serif';x.textAlign='center';x.textBaseline='middle';try{x.letterSpacing='34px'}catch(e){}x.fillText('TITANIC',528,68);return new T.CanvasTexture(c)});
await document.fonts.load('800 112px BC');
const shU={lit:{value:1},rust:{value:0},nm:{value:nameT()},tm:pU.tm,ice:{value:0}};
const shipM=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});shipM.onBeforeCompile=s=>{Object.assign(s.uniforms,shU);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float limb;varying float kd;varying vec3 lp;varying vec3 ln;').replace('#include <begin_vertex>','#include <begin_vertex>\nkd=limb;lp=position;ln=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float kd;varying vec3 lp;varying vec3 ln;uniform float lit,rust,tm;uniform sampler2D nm;vec3 em;\n'+NOISE).replace('#include <color_fragment>',`#include <color_fragment>
 {em=vec3(0.);vec3 q=lp;float K=floor(kd+.5);vec3 c=diffuseColor.rgb;float fw=length(vec2(length(dFdx(q)),length(dFdy(q))));float nr=1.-smoothstep(.05,.5,fw);float uu=abs(ln.z)>.7?q.x:q.z;
 if(K==1.){float y=q.y;c=mix(vec3(.30,.055,.04),vec3(.028,.030,.040),step(-.5,y));c=mix(c,vec3(.80,.80,.78),step(11.0,y));c=mix(c,vec3(.75,.55,.15),step(10.75,y)*step(y,11.)*(.4+.6*nr));vec2 pl=vec2(q.z/9.,y/2.2);pl.x+=.5*mod(floor(pl.y),2.);vec2 pf=fract(pl);float e=min(min(pf.x,1.-pf.x)*9.,min(pf.y,1.-pf.y)*2.2);c*=mix(1.,mix(.72,1.06,smoothstep(0.,.10,e)),nr);c*=.88+.22*fb(vec2(q.z,y)*.35);
  float on=0.;for(int i=0;i<3;i++){float ry=i==0?2.3:i==1?5.1:7.9;float ce=floor(q.z/2.6);float d=length(vec2((fract(q.z/2.6)-.5)*2.6,y-ry));float h=step(.30,h21(vec2(ce,ry)));float m=smoothstep(.40+fw,.40-fw,d);on+=h*mix(m,.09*smoothstep(1.2,.2,abs(y-ry)),smoothstep(.5,1.6,fw))*step(abs(q.z),116.);}em+=on*lit*${WARM}*1.5;c=mix(c,vec3(.55,.52,.42),on*.6);
  if(y>8.4&&y<10.4&&q.z>103.&&q.z<123.){float u=(q.z-103.)/20.;if(q.x>0.)u=1.-u;float a=texture2D(nm,vec2(u,(y-8.4)/2.)).r;c=mix(c,vec3(.95,.80,.42),a);em+=a*.10*vec3(1.,.85,.5);}}
 else if(K==2.){float lv=(q.y-11.3)/2.75;vec2 f=vec2(fract(uu/1.9),fract(lv));float w=smoothstep(.24,.24+fw,f.x)*smoothstep(.78,.78-fw,f.x)*smoothstep(.34,.34+fw,f.y)*smoothstep(.80,.80-fw,f.y);w=mix(w,.26,smoothstep(.6,1.6,fw));float h=.45+.55*step(.22,h21(vec2(floor(uu/1.9),floor(lv))));w*=step(abs(ln.y),.5);c*=.93+.1*fb(q.zy*.6);c=mix(c,vec3(.22,.20,.17),w*.9);em+=w*h*lit*${WARM}*1.25;c*=1.-.25*smoothstep(.94,.98,f.y)*nr;em+=lit*vec3(1.,.7,.4)*.05;}
 else if(K==3.){c=mix(vec3(.80,.50,.22),vec3(.030,.030,.035),step(36.6,q.y))*(.85+.25*fb(q.zy*.7));float rr=fract(q.y/2.4);c*=1.-.22*smoothstep(.93,.97,rr)*nr;em+=lit*vec3(1.,.55,.2)*.10*smoothstep(27.,18.,q.y);}
 else if(K==4.){float p=fract(q.x/.42);c=vec3(.56,.40,.25)*mix(1.,.82+.2*smoothstep(0.,.12,p),nr)*(.80+.25*h21(vec2(floor(q.x/.42),floor(q.z/5.))))*(.85+.25*fb(q.xz*.5));em+=lit*vec3(1.,.6,.3)*.075*c;}
 else if(K==5.){float lv=fract((q.y+10.5)/2.75);c=mix(vec3(.05,.035,.03),vec3(.32,.17,.10),smoothstep(.84,.9,lv)+.6*step(.9,fract(q.x/3.3+.3*fb(q.xy))))*(.5+.9*fb(q.xy*1.3));em+=vec3(.9,.35,.1)*.10*step(.82,h21(floor(q.xy*vec2(.6,.36))))*lit;c+=rust*vec3(.10,.07,.05);}
 else if(K==6.){float yy=fract(q.y*.0+kd)*0.;float a=step(fract(q.z/1.6),.07+fw*.4)+step(.5,h21(vec2(1.)))*0.;float b=1.1;a+=step(abs(ln.y),-1.);float hh=diffuseColor.r*1.2;a+=step(abs(hh-1.1),.06+fw)+step(abs(hh-.72),.035+fw)+step(abs(hh-.36),.035+fw);if(a<.5||fw>.55)discard;c=vec3(.86);}
 else if(K==7.){em+=c*lit*1.5;}
 if(rust>0.&&K!=6.){float r1=fb(vec2(q.z*.35+q.x*.2,q.y*.18)),r2=fb(vec2(q.z*.9+q.x*.7,q.y*.8));vec3 rc=mix(vec3(.24,.10,.045),vec3(.66,.31,.10),r2);rc=mix(rc,vec3(.22,.24,.20),smoothstep(.55,.75,r1));float dr=smoothstep(.45,.75,fb(vec2(q.z*3.+q.x*2.,q.y*.12)));rc*=.72+.45*dr;c=mix(c*.4,rc,rust*(K==4.?.75:K==5.?.25:.93));}
 diffuseColor.rgb=c;}`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=em;')};
shipM.customProgramCacheKey=()=>'ship';
// ---------- hull ----------
const topY=z=>z>95?13.6+Math.pow((z-95)/39,2)*1.3:z>80?11.0:z>-88?11.3:z>-102?11.0:13.6+Math.pow((-z-102)/33,2)*.8;
function halfB(z,y){const zb=134.3-Math.max(0,-y)*.35,zs=mix(-121,-134,ss(-5,4,y));const tb=clamp((zb-z)/mix(60,44,ss(-8,10,y))),ts=clamp((z-zs)/mix(52,26,ss(-6,6,y)));const wb=Math.pow(Math.sin(tb*Math.PI/2),.88),wst=Math.pow(1-(1-ts)*(1-ts),mix(1.5,.55,ss(-6,5,y)));const v=clamp((y+10.5)/5);const bilge=Math.pow(1-Math.pow(1-v,2.6),.5);return 14.1*Math.max(0,wb*wst)*mix(bilge*.97+.03,1,ss(0,1,v))}
function hullGeo(z0,z1,sides=[1,-1]){const Z=[];for(let z=z0;z<z1-.01;z+=(Math.abs(z)>80?1.6:3.4))Z.push(z);Z.push(z1);for(const b of[95,80,-88,-102])if(b>z0&&b<z1)Z.push(b-.01,b+.01);Z.sort((a,b)=>a-b);const Y=[0,.03,.09,.18,.3,.42,.54,.66,.78,.9,1],P=[];const pt=(s,z,v)=>{const y=mix(-10.5,topY(z),v);return[s*halfB(z,y),y,z]};
 for(const s of sides)for(let i=0;i<Z.length-1;i++)for(let j=0;j<Y.length-1;j++){const a=pt(s,Z[i],Y[j]),b=pt(s,Z[i+1],Y[j]),c=pt(s,Z[i+1],Y[j+1]),d=pt(s,Z[i],Y[j+1]);s>0?P.push(a,c,b,a,d,c):P.push(a,b,c,a,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P.flat()),3));// smooth normals by position
 const N={},key=p=>p.map(q=>q.toFixed(2)).join();for(let i=0;i<P.length;i+=3){const[a,b,c]=[P[i],P[i+1],P[i+2]].map(p=>new T.Vector3(...p));const n=b.clone().sub(a).cross(c.clone().sub(a));for(const p of[P[i],P[i+1],P[i+2]]){(N[key(p)]??=new T.Vector3()).add(n)}}const nn=P.flatMap(p=>{const n=N[key(p)].clone().normalize();return[n.x,n.y,n.z]});g.setAttribute('normal',new T.BufferAttribute(new Float32Array(nn),3));return g}
const deckGeo=(z0,z1,f,w=1)=>{const P=[];const n=Math.ceil((z1-z0)/2.5);for(let i=0;i<n;i++){const a=mix(z0,z1,i/n),b=mix(z0,z1,(i+1)/n),ya=f(a),yb=f(b),xa=halfB(a,ya)*w,xb=halfB(b,yb)*w;P.push([-xa,ya,a],[xb,yb,b],[xa,ya,a],[-xa,ya,a],[-xb,yb,b],[xb,yb,b])}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P.flat()),3));g.computeVertexNormals();return g};
// rails: colour red channel carries the height above the deck
const railGeo=(pts)=>{const P=[],Cc=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];const q=[[a,0],[b,0],[b,1.2],[a,0],[b,1.2],[a,1.2]];for(const[p,h]of q){P.push(p[0],p[1]+h,p[2]);Cc.push(h/1.2,0,0)}}const g=new T.BufferGeometry(),n=P.length/3;g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(Array.from({length:n},()=>[1,0,0]).flat()),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(Cc),3));g.setAttribute('limb',new T.BufferAttribute(new Float32Array(n).fill(6),1));return g};
const CUT=-21;const bar=(a,b,r,s=6)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),L=A.distanceTo(B);const g=new T.CylinderGeometry(r,r,L,s,1);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize()));g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);return g};
const WHT='#d9dad6',GRY='#8e9296';
function bx(L,x0,x1,y0,y1,z0,z1,c=WHT,k=2){L.push([new T.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),c,k])}
// builds the Titanic in two halves so that she can break
function titanic(){const root=new T.Group(),H=[[],[]],put2=(f,z0,z1)=>{if(z1>CUT)f(H[0],Math.max(z0,CUT),z1);if(z0<CUT)f(H[1],z0,Math.min(z1,CUT))},at_=z=>H[z>CUT?0:1];
 put2((L,a,b)=>L.push([hullGeo(a,b),'#fff',1]),-134,134.3);
 put2((L,a,b)=>L.push([deckGeo(a,b,z=>topY(z)-.05),'#fff',4]),-133,134);
 for(const z of[95,-102])bx(at_(z),-halfB(z,11),halfB(z,11),10.9,13.6,z-.1,z+.1);
 put2((L,a,b)=>bx(L,-13.9,13.9,11.3,14.05,a,b),-88,80);put2((L,a,b)=>bx(L,-13.4,13.4,14.05,16.8,a,b),-70,70);put2((L,a,b)=>bx(L,-14.1,14.1,16.8,17.1,a,b,'#fff',4),-70,71);
 put2((L,a,b)=>bx(L,-7,7,17.1,19.9,a,b),-60,59);bx(H[0],-14.3,14.3,17.1,18.3,62,66.5,WHT,0);bx(H[0],-9,9,17.1,20,59.5,66,WHT,2);for(const s of[-1,1])bx(H[0],s>0?11.6:-14.4,s>0?14.4:-11.6,17.1,19.9,61.5,66.5,WHT,2);bx(H[0],-9.6,9.6,20,20.25,59,67,WHT,0);
 for(const[a,b,w]of[[24,34,9],[-6,10,9],[-34,-24,9],[-56,-44,9]])put2((L,p,q)=>bx(L,-w/2,w/2,19.9,21.4,p,q,WHT,0),a,b);
 {const d=new T.SphereGeometry(4.2,18,9,0,7,0,1.5).scale(1,.5,1.2).translate(0,20,33);H[0].push([d,'#ffe9b0',7]);H[1].push([d.clone().translate(0,0,-76),'#ffe9b0',7])}
 for(const z of[48,21,-7,-37]){const L=at_(z);const f=new T.CylinderGeometry(3,3.15,23,28,1,false).scale(1,1,1.22);const p=f.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)-p.getY(i)*.10);f.translate(0,31,z);const fl=[f,'#fff',3];(funL[z]??=[]).push(fl);for(const s of[-1,1])for(const o of[-9,9])L.push([bar([s*2.6,39,z-.8],[s*11,17.2,z+o],.05,4),GRY,0])}
 H[0].push([bar([0,11,100],[0,61,96],.42,8),'#7a5a38',0],[cyl(1.05,.8,1.3,0,30,99.6,16),'#5a4128',0],[bar([0,28,98.5],[0,12,112],.07,4),GRY,0]);H[1].push([bar([0,11,-94],[0,60,-98],.4,8),'#7a5a38',0]);
 for(const s of[-1,1]){H[0].push([bar([0,58,96],[s*13,11,86],.05,4),GRY,0],[bar([0,58,96],[s*12,11,91],.05,4),GRY,0]);H[1].push([bar([0,57,-98],[s*13,11,-90],.05,4),GRY,0]);H[0].push([bar([s*1.5,59,96],[s*1.5,59,CUT],.045,4),GRY,0]);H[1].push([bar([s*1.5,59,CUT],[s*1.5,58,-98],.045,4),GRY,0])}
 H[0].push([bar([0,59,96],[0,15.4,133],.05,4),GRY,0]);H[1].push([bar([0,58,-98],[0,15,-133],.05,4),GRY,0]);
 bx(H[0],-3,3,11,12.1,84,91,'#7a6248',0);bx(H[0],-2.4,2.4,13.8,14.8,101,107,'#7a6248',0);bx(H[1],-3,3,11,12,-98,-92,'#7a6248',0);H[0].push([bar([0,14.5,120],[0,18.5,127],.22,6),GRY,0],[cyl(1,1.1,1.2,-3,14.6,114,12),GRY,0],[cyl(1,1.1,1.2,3,14.6,114,12),GRY,0]);bx(H[1],-5,5,13.7,16.2,-118,-108,WHT,2);bx(H[1],-11,11,17.8,18.2,-113.5,-111.5,WHT,0);for(const s of[-1,1])H[1].push([cyl(.15,.15,4,s*9,15.9,-112.5,6),GRY,0]);
 for(let i=0;i<26;i++){const z=56-i*4.4,L=at_(z);for(const s of[-1,1])if(hash(i,s)>.35)L.push([cyl(.38,.45,1.6,s*(5+hash(i,3)*1.2),20.6,z,8),WHT,0],[new T.SphereGeometry(.62,8,6).translate(s*5.6,21.6,z),WHT,0])}
 // rudder, propellers
 bx(H[1],-.35,.35,-10,2,-131,-125.5,'#4d120c',0);H[1].push([bar([0,-5,-118],[0,-5,-123],.9,10),'#4d120c',0]);for(const s of[-1,1])H[1].push([bar([s*5.5,-5,-104],[s*5.5,-5,-117],.8,10),'#4d120c',0]);
 const props=[];for(const[x,z,r]of[[0,-123.4,2.6],[-5.5,-117.6,3.6],[5.5,-117.6,3.6]]){const g=merge([[new T.SphereGeometry(.8,10,8),'#b8843c',0],...[0,1,2].map(i=>[new T.BoxGeometry(r*.42,r,.25).rotateY(.5).translate(0,r*.6,0).rotateZ(i*2.094),'#c9953f',0])]);const m=new T.Mesh(g,vcM);m.position.set(x,-5,z);props.push(m)}
 // rails
 const edge=(z0,z1,f)=>{const r=[];for(const s of[-1,1]){const a=[];for(let z=z0;z<=z1+.01;z+=(z1-z0)/Math.ceil((z1-z0)/4)){const y=f(z);a.push([s*(halfB(z,y)-.15),y,z])}r.push(a)}return r};
 const R0=[...edge(95.2,133.9,topY),...edge(80.2,94.8,()=>11)],R1=[...edge(-133.6,-102.2,topY),...edge(-101.8,-88.2,()=>11)];for(const s of[-1,1]){R0.push([[s*13.95,17.1,CUT],[s*13.95,17.1,61]]);R1.push([[s*13.95,17.1,-70],[s*13.95,17.1,CUT]])}R1.push([[-13.9,17.1,-70],[13.9,17.1,-70]],[[-13.9,14.05,-88],[13.9,14.05,-88]]);R0.push([[-13.9,14.05,80],[13.9,14.05,80]]);
 // torn faces
 const torn=d=>{const P=[];const n=24;for(let i=0;i<n;i++){const y0=mix(-10.5,17,i/n),y1=mix(-10.5,17,(i+1)/n);const w=y=>y<11.3?halfB(CUT,y):13.6;const j=(y,s)=>CUT+d*(1.2+3.5*hash(Math.round(y*3),s));P.push([-w(y0),y0,j(y0,1)],[w(y1),y1,j(y1,2)],[w(y0),y0,j(y0,2)],[-w(y0),y0,j(y0,1)],[-w(y1),y1,j(y1,1)],[w(y1),y1,j(y1,2)])}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P.flat()),3));g.computeVertexNormals();return g};
 const tearM=[];const G=H.map((L,i)=>{const g=new T.Group();const m=new T.Mesh(merge(L),shipM);m.castShadow=m.receiveShadow=true;g.add(m);for(const r of(i?R1:R0)){const q=new T.Mesh(railGeo(r),shipM);g.add(q)}const tq=new T.Mesh(merge([[torn(i?1:-1),'#fff',5]]),shipM);tq.visible=false;tearM.push(tq);g.add(tq);root.add(g);return g});
 for(const p of props)G[1].add(p);const fun={};for(const z of[48,21,-7,-37]){const g=new T.Group();g.position.set(0,19.5,z);const geo=merge(funL[z]);const m=new T.Mesh(geo,shipM);m.position.set(0,-19.5,-z);m.castShadow=true;g.add(m);G[z>CUT?0:1].add(g);fun[z]=g}
 // lamps along the decks
 const lampM=new T.PointsMaterial({map:glowT,color:'#ffc27a',size:3.4,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.75});G.forEach((g,i)=>{const p=[];for(let z=-64;z<64;z+=7.5)if((z>CUT)==!i)for(const s of[-1,1])p.push(s*7.3,19.2,z);if(!i)p.push(0,42,97.3,0,12.5,81,-6,15,80.4,6,15,80.4);else p.push(0,18.6,-111,-5,12.6,-88.4,5,12.6,-88.4,0,15.5,-133);const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.add(new T.Points(q,lampM))});
 S.add(root);return{root,G,fun,props,tearM,lampM}}
const funL={};const TT=titanic();
function setHalf(i,th,pz,py=0,roll=0,yaw=0,x=0,z=0){const g=TT.G[i];g.rotation.set(th,yaw,roll,'YXZ');const v=new T.Vector3(0,0,pz).applyEuler(g.rotation);g.position.set(x-v.x,py-v.y,pz-v.z+z)}
// trim of the ship as minutes after 11:40 pass
const PIT=[[0,0],[10,.8],[25,1.8],[35,2.3],[65,3.2],[95,4.3],[125,5.6],[145,7.2],[152,9.5],[155,12.5],[158,20]].map(a=>[a[0],a[1]*Math.PI/180]),PZ=[[0,0],[145,-2],[155,-16],[158,-28]];
function trim(m,extra=0){const th=kf(PIT,m)+extra,pz=kf(PZ,m);setHalf(0,th,pz);setHalf(1,th,pz);seaU.th.value=Math.tan(th);seaU.pz.value=pz;seaU.sy.value=0;return[th,pz]}
const onShip=(x,y,z,half=0)=>TT.G[half].localToWorld(new T.Vector3(x,y,z));
// smoke from the funnels (sprites)
const smo=[];for(let i=0;i<42;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,opacity:0}));S.add(s);smo.push(s)}
function smoke(t,on,col,drift=9,z0=0,fun=[48,21,-7],src=null){smo.forEach((s,i)=>{s.visible=on>0;if(!on)return;const f=fun[i%fun.length],u=((t*.11+hash(i,7)+i*.0238*fun.length)%1+1)%1;const p=src?new T.Vector3(...src):TT.G[f>CUT?0:1].localToWorld(new T.Vector3(0,42.5,f-1));s.position.set(p.x+Math.sin(i*2.1+t*.3)*u*9,p.y+u*26+3*Math.sin(u*3),p.z-u*drift*11+z0);s.scale.setScalar(5+u*34);s.material.color.set(col);s.material.opacity=on*Math.min(1,u*9)*Math.pow(1-u,1.3)*.5;s.material.rotation=i+u})}
