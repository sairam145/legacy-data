// San Clemente, Rome: a cutaway of the ground. Cut face at z = 0, everything real sits at z < 0.
// A wide excavation pit in front (z > 0) lets the camera go down beside the layers.
// Levels (y, metres): street 0 | lower church -10..-1.4 | Roman rooms -16.5..-11 | burned walls of 64 AD -19.4..-16.9 | stream -20.9..-19.95
const PX0=-30,PX1=37,PZ=90,PIT=-22.3;
function terr(x,z){return (x>PX0&&x<PX1&&z>0&&z<PZ)?PIT:0}
S.fog.density=.00034;R.toneMappingExposure=1.04;
const HEMI=S.children.find(o=>o.isHemisphereLight);HEMI.intensity=.95;
const w=(l,x,n=0)=>at(l,x,n);
// ---------- materials ----------
const soilM=mat({color:'#fff'},`float D=length(wp-cameraPosition);float y=wp.y+.9*fb(wp.xz*.12+wp.y*.03);float band=floor(y*.9);float r=h21(vec2(band,3.1));
 vec3 c=mix(vec3(.44,.32,.21),vec3(.62,.50,.35),r);c=mix(c,vec3(.66,.58,.46),smoothstep(.75,.95,r)*.6);
 float ash=smoothstep(-18.2,-17.6,y)*smoothstep(-16.4,-17.,y);c=mix(c,vec3(.17,.14,.12),ash*.85);
 float peb=smoothstep(.62,.8,fb(vec2(wp.x+wp.z,wp.y)*3.1))*(1.-smoothstep(20.,80.,D));c=mix(c,vec3(.72,.66,.56),peb*.45);
 float fine=fb(vec2(wp.x+wp.z,wp.y*3.)*1.7);diffuseColor.rgb=c*(.8+.32*fine);`);
const dirtM=mat({color:'#fff'},`diffuseColor.rgb=mix(vec3(.38,.29,.2),vec3(.5,.4,.29),fb(wp.xz*.4))*(.85+.25*fb(wp.xz*3.));`);
const paveM=mat({color:'#fff'},`float D=length(wp-cameraPosition);float nn=1.-smoothstep(15.,90.,D);vec2 q=wp.xz*1.6;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
 vec3 c=mix(vec3(.34,.32,.30),vec3(.46,.43,.39),fb(wp.xz*.05))*(.85+.3*h21(floor(q)));c*=mix(1.,mix(.55,1.,smoothstep(.02,.1,e)),nn);diffuseColor.rgb=c;`);
const cosM=mat({color:'#fff'},`vec2 u=wp.xz/1.6;vec2 f=fract(u)-.5;float d=length(f);vec2 ci=floor(u);
 vec3 c=vec3(.88,.85,.78);float ring=smoothstep(.36,.34,d)*smoothstep(.27,.29,d);float disc=smoothstep(.25,.23,d);
 vec3 por=vec3(.52,.16,.13),ser=vec3(.18,.36,.25);c=mix(c,mod(ci.x+ci.y,2.)<.5?por:ser,disc);c=mix(c,vec3(.95,.93,.88),ring);
 vec2 g=fract(u*6.);float chk=step(.5,g.x)*step(.5,g.y)+step(g.x,.5)*step(g.y,.5);c=mix(c,mix(vec3(.22,.2,.18),vec3(.85,.8,.7),chk),(1.-smoothstep(.36,.38,d))*0.+step(.36,d)*step(max(abs(f.x),abs(f.y)),.5)*.0);
 float band=step(.46,max(abs(f.x),abs(f.y)));c=mix(c,mix(por,vec3(.9,.87,.8),chk),band);diffuseColor.rgb=c*(.9+.15*fb(wp.xz*2.));`);
const plasterW=mat({color:'#fff'},`diffuseColor.rgb*=vec3(.93,.89,.80)*(.86+.2*fb(vec2(wp.x+wp.z,wp.y)*.6));`);
const oldPlaster=mat({color:'#fff'},`float b=fb(vec2(wp.x+wp.z,wp.y)*.9);float st=smoothstep(.55,.75,fb(vec2(wp.x-wp.z,wp.y)*.4+2.));diffuseColor.rgb*=vec3(.82,.74,.60)*(.8+.3*b)-st*.12;`);
// lower church frescoes: framed panels with faded standing figures
const frescoM=mat({color:'#fff'},`float u=wp.x/4.2,v=wp.y;float pu=fract(u);float pid=floor(u);
 vec3 c=vec3(.84,.74,.56)*(.82+.3*fb(wp.xy*.8));float fr=step(pu,.05)+step(.95,pu)+step(abs(v+5.6),.12)+step(abs(v+2.3),.1);
 float inP=step(v,-2.45)*step(-5.45,v);float fx=(pu-.5)*4.2;
 float body=smoothstep(.55,.45,length(vec2(fx*1.5,(v+4.4)*.55)))*inP;float head=smoothstep(.24,.2,length(vec2(fx,v+3.1)));float halo=smoothstep(.42,.38,length(vec2(fx,v+3.05)))-head;
 float f2=h21(vec2(pid,4.));vec3 robe=f2>.5?vec3(.55,.2,.14):vec3(.25,.33,.42);c=mix(c,robe,body*.75);c=mix(c,vec3(.78,.6,.45),head*.85);c=mix(c,vec3(.86,.68,.3),max(halo,0.)*.7);
 c=mix(c,vec3(.62,.22,.14),clamp(fr,0.,1.));float lost=smoothstep(.55,.72,fb(wp.xy*.45+3.));c=mix(c,vec3(.7,.64,.52)*(.8+.3*fb(wp.xy*3.)),lost*.85);
 c=mix(c,vec3(.55,.2,.14)*.9,step(v,-7.6)*.7);diffuseColor.rgb=c;`);
const brickM=mat({color:'#fff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));vec2 u=vec2(abs(n.x)>.6?wp.z:wp.x,wp.y)*vec2(2.3,13.);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u);float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y)*1.);
 float D=length(wp-cameraPosition);vec3 c=mix(vec3(.55,.29,.19),vec3(.71,.42,.27),h21(floor(u)));c=mix(vec3(.74,.69,.6),c,mix(1.,smoothstep(.05,.22,e),1.-smoothstep(8.,40.,D)));diffuseColor.rgb=c*(.82+.3*fb(wp.xy*.7+wp.z));`);
const charM=mat({color:'#fff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));vec2 u=vec2(abs(n.x)>.6?wp.z:wp.x,wp.y)*vec2(2.3,13.);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u);float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y));
 vec3 c=mix(vec3(.5,.27,.18),vec3(.64,.38,.25),h21(floor(u)));c=mix(vec3(.6,.56,.5),c,smoothstep(.05,.22,e));float soot=smoothstep(-19.2,-17.4,wp.y)*.7+.3*fb(wp.xy*1.3+wp.z);c=mix(c,vec3(.09,.08,.07),clamp(soot,0.,.92));diffuseColor.rgb=c;`);
const tufaM=wallM('.62,.56,.40','.75,.68,.50',['.85','1.7']);
const mosaicFloor=mat({color:'#fff'},`vec2 u=wp.xz*3.;vec2 f=fract(u);float k=mod(floor(u.x)+floor(u.y),2.);vec2 b=fract(wp.xz/2.4)-.5;float bd=step(.42,max(abs(b.x),abs(b.y)));diffuseColor.rgb=mix(vec3(.88,.85,.78),vec3(.16,.15,.14),bd*.9+ (1.-bd)*k*.0)*(.85+.2*fb(wp.xz*4.))*(.92+.1*k);`);
const apseM=mat({color:'#fff',side:T.DoubleSide,emissive:'#3a2a08'},`float a=atan(wp.z,wp.x+22.);float y=wp.y;vec3 c=vec3(.92,.72,.3)*(.85+.25*h21(floor(vec2(a*60.,y*9.))));
 float s1=sin(a*9.+sin((y-10.)*1.3)*2.4+y*.8);float s2=sin(length(vec2(a*5.,y-11.))*5.);float vine=smoothstep(.86,.97,s1)+smoothstep(.9,.98,s2)*step(9.6,y);
 c=mix(c,vec3(.14,.42,.22),clamp(vine,0.,1.)*.9);c=mix(c,vec3(.12,.22,.52),step(y,9.6)*step(8.7,y));c=mix(c,vec3(.95,.94,.9),step(y,8.7)*step(8.3,y));
 float lambs=step(y,8.3)*step(7.,y);c=mix(c,vec3(.9,.86,.78)*(.6+.5*smoothstep(.3,.1,length(vec2(fract(a*6.)-.5,(y-7.6)*.7)))),lambs);
 c=mix(c,vec3(.75,.7,.62),step(y,7.));float cr=step(abs(a+1.75),.03)*step(y,14.5)*step(10.3,y)+step(abs(y-13.3),.07)*step(abs(a+1.75),.12);c=mix(c,vec3(.35,.12,.1),clamp(cr,0.,1.));diffuseColor.rgb=c;`);
const coffM=mat({color:'#fff'},`vec2 u=wp.xz/1.8;vec2 f=fract(u);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));diffuseColor.rgb=mix(vec3(.95,.92,.84),vec3(.82,.62,.24),smoothstep(.12,.16,e))*(.9+.1*fb(wp.xz));`);
const tileM=mat({color:'#fff'},`float q=fract(wp.x*2.2);diffuseColor.rgb*=vec3(.66,.33,.22)*(.72+.35*smoothstep(0.,.5,q)*smoothstep(1.,.6,q))*(.85+.3*fb(wp.xz*.7));`);
const winM=LM('#fff6dc',{emissive:'#b8a77e'}),greyMarble=LM('#b9b4ab'),colM=LM('#d8d2c4');
// ---------- helpers ----------
const B=(m,x0,x1,y0,y1,z0,z1,cs=false)=>{const k=mesh(box,m,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);k.scale.set(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));k.castShadow=cs;return k};
// a flat piece drawn in (u = -z, v = y), extruded th along +x from x
const zy=(pts,x,th,m)=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const g=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false});g.rotateY(Math.PI/2);const k=mesh(g,m,x,0,0);k.castShadow=true;return k};
const room=(x0,x1,y0,y1,zb,wall,floor,ceil,side=wall)=>{B(floor,x0-.4,x1+.4,y0-.3,y0,-.98,zb-.4);B(ceil,x0-.4,x1+.4,y1,y1+.4,-.98,zb-.4);B(wall,x0,x1,y0,y1,zb-.4,zb);B(side,x0-.4,x0,y0,y1,-.98,zb);B(side,x1,x1+.4,y0,y1,-.98,zb)};
const lamp=(x,y,z,c,I,dist=18)=>{const l=new T.PointLight(c,I,dist,1.6);l.position.set(x,y,z);S.add(l);return l};
const glow=(x,y,z,c,s,o=.75)=>{const k=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,blending:T.AdditiveBlending,depthWrite:false,opacity:o}));k.position.set(x,y,z);k.scale.setScalar(s);S.add(k);return k};
// ---------- the street level, with a hole for the pit ----------
{const s=new T.Shape([new T.Vector2(-1500,-1500),new T.Vector2(1500,-1500),new T.Vector2(1500,1500),new T.Vector2(-1500,1500)]);const h=new T.Path();h.moveTo(PX0,0);h.lineTo(PX1,0);h.lineTo(PX1,-PZ);h.lineTo(PX0,-PZ);h.lineTo(PX0,0);s.holes.push(h);
 const g=new T.ShapeGeometry(s);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,paveM);m.receiveShadow=true;S.add(m)}
// pit walls and floor
B(soilM,PX0-3,PX0,PIT,0,0,PZ);B(soilM,PX1,PX1+3,PIT,0,0,PZ);B(soilM,PX0-3,PX1+3,PIT,0,PZ,PZ+3);B(dirtM,PX0,PX1,PIT-.4,PIT,0,PZ);
// excavation gear on the pit floor: boards, buckets, ladders against the cut, work lamps
{const pl=[];for(let i=0;i<14;i++)pl.push([-24+i*3.9+hash(i,70),PIT+.04,2.4+3*hash(i,71),3.6,.08,.32,.1*(hash(i,72)-.5)]);inst(box,wood,pl);
 const bk=[];for(let i=0;i<7;i++)bk.push([-20+i*6.5+2*hash(i,73),PIT+.22,1.6+2*hash(i,74),1,1,1]);inst(cyl(.24,.19,.44,0,0,0,10),LM('#6b5a48'),bk);
 for(const x of[18.5]){const lg=new T.Group();lg.position.set(x,PIT,1.1);lg.rotation.x=-.12;S.add(lg);for(const dx of[-.3,.3])sc(mesh(box,wood,dx,10.6,0,lg),.08,21.2,.08);for(let k=0;k<40;k++)sc(mesh(box,wood,0,.4+k*.52,0,lg),.6,.05,.06)}
 for(const x of[-22,24]){mesh(cyl(.04,.05,2.2,0,1.1,0,6),dark,x,PIT,3.2);glow(x,PIT+2.25,3.2,'#ffe0a0',1.1,.8)}}
// railing on the street side of the pit
{const p=[],r=[];for(let z=1;z<PZ;z+=2.2)p.push([PX1+.25,.55,z,.08,1.1,.08]);inst(box,dark,p);B(dark,PX1+.2,PX1+.3,1.05,1.12,.5,PZ-.5)}
// ---------- the cut face with its openings ----------
const HOLES={low:[-24,16,-10,-1.4],mith:[-15.1,-8.9,-16.5,-10.6],dom:[-7,15,-16.5,-11.2],fire:[-16,14,-19.4,-16.9],chan:[-26,26,-21.6,-19.75]};
{const s=new T.Shape([new T.Vector2(PX0,PIT),new T.Vector2(PX1,PIT),new T.Vector2(PX1,0),new T.Vector2(PX0,0)]);
 for(const k in HOLES){const[x0,x1,y0,y1]=HOLES[k];const h=new T.Path();if(k=='mith'){const c=(x0+x1)/2,r=(x1-x0)/2,ys=y1-r;h.moveTo(x0,y0);h.lineTo(x1,y0);h.lineTo(x1,ys);for(let i=1;i<24;i++){const a=i/24*Math.PI;h.lineTo(c+r*Math.cos(a),ys+r*Math.sin(a))}h.lineTo(x0,ys);h.lineTo(x0,y0)}else{h.moveTo(x0,y0);h.lineTo(x1,y0);h.lineTo(x1,y1);h.lineTo(x0,y1);h.lineTo(x0,y0)}s.holes.push(h)}
 const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:1});g.translate(0,0,-1);const m=new T.Mesh(g,soilM);m.receiveShadow=true;S.add(m)}
// soil behind the openings, so the gaps between levels look solid when seen at an angle
B(soilM,PX0,PX1,PIT,0,-14,-13.2);
// ================= UPPER CHURCH (begun 1108) =================
const UZ=-11.6;
B(cosM,-22,18.6,0,.1,0,UZ);B(marble,-28.2,-22,.1,.55,0,-6.2);for(let i=0;i<2;i++)B(marble,-22.6+i*.0,-22+i*.0,.1,.33+i*.22,-.0,-6.2);
// apse with its gold mosaic
{const a=new T.Mesh(new T.CylinderGeometry(6,6,9,28,1,true,Math.PI,Math.PI/2).translate(0,5.05,0),apseM);a.position.set(-22,0,0);S.add(a);a.receiveShadow=true;
 const d=new T.Mesh(new T.SphereGeometry(6,28,12,1.5*Math.PI,Math.PI/2,0,Math.PI/2),apseM);d.position.set(-22,9.55,0);S.add(d);
 const ex=new T.Mesh(new T.CylinderGeometry(6.6,6.6,9.6,28,1,true,Math.PI,Math.PI/2).translate(0,4.8,0),brickM);ex.position.set(-22,0,0);S.add(ex);
 const ed=new T.Mesh(new T.SphereGeometry(6.65,28,12,1.5*Math.PI,Math.PI/2,0,Math.PI/2),tileM);ed.position.set(-22,9.5,0);S.add(ed);
 // wall around the apse arch
 const P=[[0,16.1],[6.2,16.1],[6.2,9.55]];for(let i=16;i>=0;i--){const a=i/16*Math.PI/2;P.push([6*Math.sin(a),9.55+6*Math.cos(a)])}zy(P,-22.6,.6,plasterW);
 zy([[6,0],[UZ*-1,0],[-UZ,16.1],[6,16.1]],-22.6,.6,plasterW);zy([[0,16.1],[-UZ+.6,16.1],[-UZ+.6,16.6],[0,16.6]],-22.6,.6,plasterW)}
// canopy over the altar, cut in half
{const x=-20;for(const z of[-2.1])for(const dx of[-1.4,1.4])mesh(cyl(.16,.18,3.6,0,1.8,0,10),greyMarble,x+dx,.55,z);B(marble,x-1.9,x+1.9,4.15,4.75,0,-2.5,true);zy([[0,4.75],[2.5,4.75],[0,6.2]],x-1.9,3.8,marble);mesh(new T.BoxGeometry(2,1.05,1.1).translate(0,.52,0),marble,x,.55,-.6)}
// schola cantorum: low marble enclosure in the nave, and the pulpit
{const y=.1;B(cosM,-13,-3,y,y+1.25,-3.1,-3.4,true);B(marble,-13,-3,y+1.25,y+1.37,-3.05,-3.45,true);B(cosM,-13.3,-13,y,y+1.25,0,-3.4,true);B(cosM,-3,-2.7,y,y+1.25,0,-3.4,true);
 B(marble,-5.2,-3.6,y,2.3,-3.5,-5,true);B(marble,-5.4,-3.4,2.3,2.45,-3.4,-5.1,true);mesh(cyl(.1,.12,2.2,0,1.1,0,8),greyMarble,-8.2,y,-3.3);mesh(new T.SphereGeometry(.18,10,8),gold,-8.2,y+2.3,-3.3)}
// arcade on columns, clerestory with windows, coffered ceiling, roof
{const a=archWall(-20,16,9,0,4.55,7.6,.62,.7,plasterW);a.position.z=-7;a.castShadow=true;const cols=[];for(let i=0;i<=9;i++){const x=-20+i*4;cols.push([x,2.3,-7,1,1,1])}
 inst(new T.CylinderGeometry(.3,.34,4.6,14),greyMarble,cols);inst(box,marble,cols.map(c=>[c[0],4.62,-7,.85,.3,.85]));inst(box,marble,cols.map(c=>[c[0],.2,-7,.8,.4,.8]));
 B(plasterW,-22,18.6,7.6,15.3,-6.6,-7.4,true);const wn=[];for(let i=0;i<9;i++)wn.push([-18+i*4,11.4,-6.58,1.3,2.6,.05]);inst(box,winM,wn,null,false);
 const wf=[];for(let i=0;i<9;i++)wf.push([-18+i*4,12.75,-6.57,1.3,.15,.05],[-18+i*4,10.08,-6.57,1.5,.15,.05]);inst(box,marble,wf,null,false);
 B(coffM,-22,18.6,15.3,15.7,0,-7.4);const rf=mesh(box,tileM,-1.7,17.25,-3.75);rf.scale.set(41,.32,8.25);rf.rotation.x=-.398;
 zy([[0,15.7],[7.4,15.7],[7.4,15.3],[0,18.75]],18.6,.6,plasterW);
 // side aisle: outer wall with windows, lean-to roof
 B(plasterW,-22,18.6,0,8.4,UZ,UZ-.6,true);const aw=[];for(let i=0;i<9;i++)aw.push([-18+i*4,5.1,UZ+.02,1.1,2,.05]);inst(box,winM,aw,null,false);
 const ar=mesh(box,tileM,-1.7,8.35,-9.6);ar.scale.set(41,.3,5.6);ar.rotation.x=.21;B(LM('#6b4a30'),-22,18.6,7.5,7.7,-7.4,UZ);
 // wall between nave and atrium, with the door
 B(plasterW,18.6,19.2,0,15.7,-4.6,UZ-.6,true);B(plasterW,18.6,19.2,4.6,15.7,0,-4.6,true);B(plasterW,18.6,19.2,0,4.6,0,-1.3,true);B(dark,18.55,18.62,0,4.4,-1.4,-4.5);
 zy([[0,15.7],[UZ*-1+.6,15.7],[UZ*-1+.6,7.9],[7.4,15.3],[0,18.75]],18.6,.6,plasterW)}
// atrium: courtyard with portico and fountain, gate to the street
{B(paveM,19.2,34,0,.08,0,UZ);B(plasterW,19.2,34.6,0,6.6,UZ,UZ-.6,true);const pc=[];for(let i=0;i<6;i++)pc.push([20.8+i*2.6,2.1,-8.3,1,1,1]);inst(new T.CylinderGeometry(.22,.25,4.2,12),greyMarble,pc);
 B(marble,19.2,34,4.2,4.8,-7.9,-8.7,true);const pr=mesh(box,tileM,26.6,5.55,-10);pr.scale.set(15.4,.25,3.7);pr.rotation.x=.3;
 mesh(cyl(1.35,1.15,.8,0,.4,0,20),marble,26.5,0,-3.6);mesh(new T.CylinderGeometry(1.15,1.15,.05,20),LM('#6fa3b0',{emissive:'#1c3a42'}),26.5,.78,-3.6);mesh(cyl(.18,.25,1.4,0,.7,0,10),marble,26.5,.8,-3.6);mesh(new T.SphereGeometry(.28,12,8),marble,26.5,2.3,-3.6);
 // gate wall with door and small porch
 B(plasterW,34,34.7,0,8.2,-4.8,UZ-.6,true);B(plasterW,34,34.7,4.8,8.2,0,-4.8,true);B(plasterW,34,34.7,0,4.8,0,-1.2,true);
 for(const z of[-1,-4.6])mesh(cyl(.2,.24,4.2,0,2.1,0,12),greyMarble,36.3,0,z);B(marble,34.7,36.8,4.2,4.8,0,-5.2,true);zy([[0,4.8],[5.2,4.8],[5.2,4.9],[0,6.3]],34.7,2.1,tileM);
 B(LM('#c9b38a'),34.7,36.8,0,.12,0,-5.2)}
// bell tower behind
{const x=14,z=-15;B(brickM,x-1.7,x+1.7,0,19.5,z-1.7,z+1.7,true);const op=[];for(const y of[14.2,17.2])for(const s of[-.6,.6])op.push([x+s,y,z+1.72,.5,1.6,.05],[x+1.72,y,z+s,.05,1.6,.5]);inst(box,dark,op,null,false);
 for(const y of[12.8,15.8,18.8])B(marble,x-1.8,x+1.8,y,y+.2,z-1.8,z+1.8,true);const c=mesh(new T.ConeGeometry(2.6,2.4,4),tileM,x,20.7,z);c.rotation.y=Math.PI/4}
// people in the upper church
crowd(person('#4a5a6e',false),[[-8,.1,-1.6,1.4,0],[-6.6,.1,-1.2,-1.8,0],[4,.1,-2.4,-1.6,0],[9,.1,-5.2,3,0],[-15,.1,-4.5,1.2,0],[12,.1,-1.5,-1.2,0]],['#47586b','#7a4a3a','#e0d5bf','#3c4c3a','#a77d4f']);
// ================= LOWER CHURCH (4th century) =================
{const[x0,x1,y0,y1]=HOLES.low;room(x0,x1,y0,y1,-11,frescoM,LM('#8b7d68'),oldPlaster,oldPlaster);
 const a=archWall(-21,14,8,y0,-5.3,y1,.66,.6,oldPlaster);a.position.z=-6.4;const cols=[];for(let i=0;i<=8;i++)cols.push([-21+i*4.375,-7.65,-6.4,1,1,1]);
 inst(new T.CylinderGeometry(.3,.35,4.7,14),LM('#cfc6b5'),cols);inst(box,LM('#d8cfbf'),cols.map(c=>[c[0],-5.25,-6.4,.8,.28,.8]));
 // frescoes on the arcade too
 B(frescoM,-21,14,-3.6,-1.4,-6.08,-6.1);
 // rubble that once filled the whole church
 const rb=[];for(let i=0;i<700;i++){const a=hash(i,31)*6.28,r=Math.sqrt(hash(i,32))*1.02,x=10.8+Math.cos(a)*r*5.52,z=-4.8+Math.sin(a)*r*3.36;if(z>-1.1||z<-10.6)continue;const h=2.016*Math.sqrt(Math.max(0,1-r*r));const s=.18+.42*hash(i,33);rb.push([x,y0+h+s*.15,z,s*1.4,s*.8,s*1.1,hash(i,35)*3])}
 inst(box,LM('#fff'),rb,i=>CO.set(['#8c8174','#a39684','#6f655a','#9a6a4c','#b9ad98'][i%5]));
 const hp=new T.Mesh(new T.SphereGeometry(4.8,20,10,0,Math.PI*2,0,Math.PI/2),soilM);hp.scale.set(1.15,.42,.7);hp.position.set(10.8,y0,-4.8);hp.receiveShadow=true;S.add(hp);
 // excavation tools
 const sh=mesh(box,wood,6.2,y0+.85,-2.2);sh.scale.set(.06,1.7,.06);sh.rotation.z=.35;const bl=mesh(box,LM('#5a5a5a'),5.88,y0+.12,-2.2);bl.scale.set(.25,.32,.04);bl.rotation.z=.35;
 mesh(cyl(.32,.26,.5,0,.25,0,12),wood,7.1,y0,-1.8);
 crowd(person('#6b5a44',false),[[-14,y0,-3.2,1.2,0],[-12.8,y0,-2.4,-1.7,0]],['#6b5a44','#3f4f60'])}
const LL=[lamp(-12,-3.6,-3,'#ffd9a0',38),lamp(4,-3.6,-3,'#ffd9a0',38)];
// ================= ROMAN LEVEL (1st century) and the temple of Mithras (about 200 AD) =================
const MI=mithraeum(-12,-16.5,-1,6,9.6);
lamp(-12,-14.6,-5,'#ffb066',26,14);
{const[x0,x1,y0,y1]=HOLES.dom;room(x0,x1,y0,y1,-10,brickM,LM('#7d6d58'),LM('#6e5a44'),brickM);
 // dividing walls with doorways
 for(const x of[-.4,7.6]){B(brickM,x-.3,x+.3,y0,y1,-1,-2.8);B(brickM,x-.3,x+.3,y0,y1,-5,-10);B(brickM,x-.3,x+.3,y0+2.6,y1,-2.8,-5)}
 // arched doorway in the back wall
 {const d=mesh(new T.CircleGeometry(.9,18,0,Math.PI),dark,3.6,y0+2.1,-9.58);B(dark,2.7,4.5,y0,y0+2.1,-9.58,-9.6)}
 // black and white mosaic floor in the first room
 B(mosaicFloor,-6.9,-.7,y0,y0+.02,-1,-9.8);
 // big tufa blocks: the older building next door
 B(tufaM,7.9,15,y0,y1,-9.2,-10);for(let i=0;i<3;i++){const k=mesh(amphoraG,LM('#b77450'),9.2+i*.8,y0,-8.2+i*.3);k.scale.setScalar(.95);k.rotation.z=i==2?.25:0}
 // wall paintings: red panels
 B(LM('#8f3a26'),-6.9,-.7,y0+.3,y0+1.4,-9.58,-9.6);B(LM('#a8823f'),.0,7.2,y0+.3,y0+1.1,-9.58,-9.6)}
lamp(3,-12.6,-4,'#ffcf8a',26,14);
// ================= BURNED WALLS (fire of 64 AD) =================
{const[x0,x1,y0,y1]=HOLES.fire;room(x0,x1,y0,y1,-8,soilM,LM('#2d2925'),soilM,soilM);
 const W=[];const wall=(xa,xb,za,zb,hmax,sd)=>{const L=Math.hypot(xb-xa,zb-za),n=Math.ceil(L/.7);for(let i=0;i<n;i++){const u=(i+.5)/n,h=hmax*(.35+.65*hash(i,sd)),x=mix(xa,xb,u),z=mix(za,zb,u);W.push([x,y0+h/2,z,xb==xa?.55:L/n+.02,h,za==zb?.55:L/n+.02])}};
 wall(-14,-3,-6.5,-6.5,2.1,1);wall(-9,-9,-1.4,-6.5,1.7,2);wall(-1,10,-5.2,-5.2,2.2,3);wall(4,4,-1.4,-5.2,1.4,4);wall(10,13,-3,-3,1.2,5);inst(box,charM,W);
 const bm=[];for(let i=0;i<9;i++)bm.push([-12+i*3+hash(i,40),y0+.2+.5*hash(i,41),-2-3*hash(i,42),3.2,.28,.3,hash(i,43)*3]);inst(box,LM('#1b1612'),bm);
 const as=[];for(let i=0;i<60;i++)as.push([x0+hash(i,50)*(x1-x0),y0+.05,-1.5-hash(i,51)*6,.4+.6*hash(i,52),.12,.4+.6*hash(i,53),hash(i,54)*3]);inst(box,LM('#3b3530'),as,null,false)}
lamp(-2,-17.4,-2.5,'#ff9a50',20,14);
// ================= THE STREAM =================
{const[x0,x1,y0,y1]=HOLES.chan;room(x0,x1,y0,y1,-2.8,brickM,brickM,brickM,brickM);}
const WAT=sea(0,-21.05,-1.9,52,1.9);{const m=seas[0];m.uniforms.dim={value:.8};m.fragmentShader=m.fragmentShader.replace('uniform float tm,fd;','uniform float tm,fd,dim;').replace('gl_FragColor=vec4(c,1.);','gl_FragColor=vec4(c*dim,1.);');m.uniforms.fd.value=.0003}
lamp(-8,-20.2,-.6,'#9fd8ff',22,12);lamp(6,-20.2,-.6,'#9fd8ff',22,12);
const GL=[];for(let i=0;i<26;i++)GL.push(glow(0,-21,-1.2,'#cfefff',.35+.3*hash(i,61),.55));
// ================= the city around =================
colosseum(-120,-360);
{const h=[];for(let i=0;i<16;i++){h.push([-60+i*11,-34-6*hash(i,7),9,9+6*hash(i,8),12]);h.push([-70+i*12,-62-8*hash(i,9),10,12+8*hash(i,10),14])}
 for(let i=0;i<8;i++)h.push([56+6*hash(i,12),-60+i*16,9,10+7*hash(i,13),12,Math.PI/2]);houses(h)}
trees(cyp,24,-160,140,7,60,160,(x,z)=>z<-24&&Math.abs(x+120)>110);
crowd(person('#fff',false),[...walkers(14,39,47,-30,60,11,()=>0)].map((p,i)=>[p[0],0,p[2],i%2?0:Math.PI,1]),['#e8e0cf','#3f5b7a','#a8452f','#556b3f','#d3b48a']);
// ---------- camera ----------
const CK=[[0,[1,-2,64],[1,-8,-4]],[w('hook','church',1),[2,-1.5,58],[1,-7,-4]],
 [w('place','clemente'),[14,13,46],[0,4,-30]],[w('place','colosseum'),[18,26,34],[-70,14,-330]],[w('place','the',1),[12,18,30],[-40,10,-160]],
 [w('place','church'),[6,9,22],[-3,6,-6]],[w('place','1108'),[1,6.5,15],[-5,5.2,-6]],
 [w('dig','priest'),[2,3,15],[-1,1,-6]],[w('dig','dug'),[2,-3.4,14],[0,-5.5,-6]],[w('dig','found'),[-1,-4.6,13.5],[-3,-6,-7]],[w('dig','rubble'),[5,-5.2,11.5],[10,-7.8,-4]],
 [w('lower','centuries'),[-3,-5,11],[-7,-6,-8]],[w('lower','392'),[-10,-5,10.5],[-14,-5.6,-9]],[w('lower','debated'),[-8,-6.5,13],[-8,-8.5,-6]],
 [w('roman','roman'),[2,-12.4,13],[4,-13.8,-6]],[w('roman','century'),[-1,-13.2,11],[1,-14.2,-6]],[w('roman','one'),[-10,-13.3,10],[-12,-13.8,-6]],[w('roman','mithras'),[-12,-13.6,6.8],[-12,-14.6,-8]],
 [w('fire','still'),[-7,-15.6,10],[-3,-18.4,-4]],[w('fire','great'),[1,-17.7,8.5],[1,-18.6,-4]],[w('fire','64')+.3,[3,-17.6,7.5],[0,-18.5,-4]],
 [w('depth','street'),[14,-11,30],[8,-10,-2]],[w('depth','down'),[15,-7.5,48],[6,-9.5,-2]],[w('depth','rubble'),[2,-15,32],[-8,-18,-2]],
 [w('water','bottom'),[-14,-19.4,7],[-4,-20.9,-1.6]],[w('water','stream'),[-21,-20.4,4],[-5,-21,-1.6]],[w('water','dark'),[-23,-20.5,3.6],[-9,-21,-1.6]],
 [w('end','floor'),[2,-9,32],[5,-3,-3]],[w('end','just'),[2,-1.5,60],[1,-7,-4]],[DUR+.5,[1,-2,64],[1,-8,-4]]];
// ---------- traveler ----------
const TU=[[0,[9,-1.3]],[w('dig','dug'),[-1.6,-1.4]]];
const TL=[[w('dig','dug'),[1.5,-3]],[w('dig','rubble'),[4.6,-3.2]],[w('lower','why'),[-6,-3.3]],[w('lower','debated')+.4,[-7.5,-3.6]]];
const TR=[[w('roman','below'),[3,-3.6]],[w('roman','century'),[-3,-3.4]],[w('roman','one'),[-7.5,-3.4]],[w('roman','temple'),[-12,-1.8]],[w('roman','mithras')+.4,[-12,-3.2]]];
const TF=[[w('fire','still'),[-15,-2.6]],[w('fire','64'),[1.5,-2.6]],[DUR,[2,-2.6]]];
const TE=[[w('water','stream'),[10,-1.3]],[DUR,[10,-1.3]]];
function travel(t){let K,y;if(t<w('dig','dug'))K=TU,y=.1;else if(t<w('roman','below'))K=TL,y=-10;else if(t<w('fire','still'))K=TR,y=-16.5;else if(t<w('water','stream'))K=TF,y=-19.4;else K=TE,y=0;
 const P=u=>[kf(K.map(k=>[k[0],k[1][0]]),u),kf(K.map(k=>[k[0],k[1][1]]),u)];const p=P(t),q=P(t+.15);const sp=Math.hypot(q[0]-p[0],q[1]-p[1])/.15;
 let hd=sp>.05?Math.atan2(q[0]-p[0],q[1]-p[1]):(K==TE?.15:K==TR?Math.PI:.4);moveTraveler(t,p[0],y,p[1],hd,clamp(sp/1.25))}
function update(t){moveCamera(CK,t);const G=cr(CK,2,t);aimShadows(clamp(G[0],-40,40),clamp(G[1],-21,10),clamp(G[2],-30,10),48);
 travel(t);updateCrowds(t);updateBirds(t,0,40,-40);flickerMithraeum(MI,t);GL.forEach((g,i)=>{const u=((t*1.3+hash(i,62)*52)%52)-26;g.position.set(u,-21+.02,-.5-hash(i,63)*2.6);g.material.opacity=.5*Math.abs(Math.sin(t*3+i))});for(const l of LL)l.intensity=38*(1+.04*Math.sin(t*9+l.position.x))}
// ---------- overlay ----------
const YR=t=>Math.round(kf([[0,2026],[w('place','begun'),2026],[w('place','1108'),1108],[w('lower','wrote'),1108],[w('lower','392'),392],[w('roman','around'),392],[w('roman','200'),200],[w('fire','fire')-.2,200],[w('fire','64'),64]],t));
const DP=t=>Math.round(kf([[w('depth','from'),0],[w('depth','20'),20]],t));
function levelMarks(a){if(a<=0)return;for(const[s,y]of[['1100s',3],['300s',-5.6],['ROMAN',-13.6],['64 AD',-18.2]]){const q=proj(0,y,0.2);if(!q[2])continue;X.globalAlpha=a;tx(s,Wd-50,q[1]+18,'800 54px BC',CY,'right',9);X.globalAlpha=1}}
function graphics(t){const y=YR(t);const dOn=t>=w('depth','from')-.1;
 counter('YEAR',y<1000?y+' AD':String(y),dOn?'DEPTH':null,dOn?(t<w('depth','20')+.05?DP(t)+' M':'ABOUT 20 M'):null);
 callouts([[.1,w('place','this')-.1,'2 CHURCHES,',' STACKED'],[w('place','this')-.1,w('place','the',1)-.1,'NEAR THE',' COLOSSEUM'],[w('place','the',1)-.1,w('dig','in')-.1,'BEGUN',' 1108'],
  [w('dig','in')-.1,w('dig','and')-.1,'DUG IN',' 1857'],[w('dig','and')-.1,w('lower','saint')-.1,'A CHURCH',' UNDER A CHURCH'],[w('lower','saint')-.1,w('lower','why')-.1,'WRITTEN ABOUT',' IN 392'],[w('lower','why')-.1,w('roman','below')-.1,'WHY BURIED?',' STILL DEBATED'],
  [w('roman','below')-.1,w('roman','around')-.1,'ROMAN ROOMS,',' 1ST CENTURY'],[w('roman','around')-.1,w('fire','deeper')-.1,'TEMPLE OF',' MITHRAS'],[w('fire','deeper')-.1,w('depth','from')-.1,'GREAT FIRE,',' 64 AD'],
  [w('depth','from')-.1,w('water','and')-.1,'ABOUT 20 M',' DOWN'],[w('water','and')-.1,w('end','so')-.1,'STILL',' FLOWING'],[w('end','so')-.1,DUR+1,'THE NEWEST',' LAYER']],t);
 levelMarks(Math.max(fade(t,-1,w('hook','church',1)+.4,.01,.4),fade(t,w('end','just')+.3,DUR+2,.5,.01)));
 tag('SAN CLEMENTE',[4,18.8,-4],fade(t,.3,w('place','clemente')+.9),150,600);
 tag('COLOSSEUM',[-120,50,-360],fade(t,w('place','colosseum')-.3,w('place','the',1)+.3),150,600);
 tag('UPPER CHURCH',[-8,8,-5],fade(t,w('place','church')+.2,w('dig','dug')),160,600);
 tag('OLDER CHURCH',[clamp(cr(CK,2,t)[0],-20,10),-4.5,-6.2],fade(t,w('dig','found')+.1,w('lower','why')),150,600);
 tag('RUBBLE',[10.8,-8,-4.5],fade(t,w('dig','rubble')-.3,w('lower','centuries')),170,600);
 tag('ROMAN ROOMS',[3.5,-12.4,-6],fade(t,w('roman','roman')-.1,w('roman','around')),150,600);
 tag('MITHRAS TEMPLE',[-12,-15.1,-9],fade(t,w('roman','one')+.2,w('fire','deeper')),190,620);
 tag('BURNED IN 64 AD',[-1,-17.8,-5.2],fade(t,w('fire','burned')-.1,w('depth','from')),170,620);
 tag('STREAM',[-12,-21,-1.6],fade(t,w('water','underground')-.1,w('end','so')),170,640);
 tag('YOU ARE HERE',[10,1.9,-1.3],fade(t,w('end','stand')-.1,DUR+2),150,600);
 // depth ruler along the cut face
 {const a=fade(t,w('depth','from')-.2,w('water','very'),.3,.4);if(a>0){const d=Math.max(.01,DP(t)+(t>w('depth','20')?0:.0));line3([[17.6,0,.4],[17.6,-d,.4]],a);for(let m=0;m<=d;m+=5){const q=proj(17.6,-m,.4);if(!q[2])continue;X.globalAlpha=a;X.fillStyle=CY;X.fillRect(q[0]-22,q[1]-3,44,6);tx(m+' M',q[0]+34,q[1]+16,'800 46px BC',CY,'left',8);X.globalAlpha=1}}}}
