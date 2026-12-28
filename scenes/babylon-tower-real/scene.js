// ---------- layout (metres) ----------
// Etemenanki at the origin, its stairs facing south (+z). The Euphrates runs north-south to the west (x about -430).
// Sacred precinct wall: square, half width 270 (illustrative). City of mud-brick houses around it.
const w=(id,x,n=0)=>at(id,x,n);
const RX=-430,RW=75;
function terr(x,z){let h=.4*(n2(x*.012,z*.012)-.5);
 const m=Math.max(Math.abs(x),Math.abs(z));{const k=1-ss(45.5,50,m);h-=k*(5.2-1.6*n2(x*.09+3,z*.09)*ss(30,8,Math.abs(m-25)));}       // the pit left where the tower stood (covered while it stands)
 const r=Math.abs(x-RX-14*Math.sin(z*.004));h=mix(h,-4,1-ss(RW-10,RW+14,r));
 return h}
// ---------- look ----------
sunD.set(.46,.6,.66).normalize();S.fog.color.set('#e8d6b4');S.fog.density=.00036;R.toneMappingExposure=1.04;sun.intensity=4.3;
ground('sand',0,0,3200,440);sea(RX,-1.6,0,RW*2+40,4000);
const brick=mat({color:'#fff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));vec2 u=abs(n.y)>.6?wp.xz*vec2(1.15,2.2):vec2(abs(n.x)>.6?wp.z:wp.x,wp.y)*vec2(1.15,2.7);
 u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u);float D=length(wp-cameraPosition);float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y));
 diffuseColor.rgb*=mix(vec3(.62,.46,.31),vec3(.76,.59,.41),h21(floor(u)))*mix(.96,mix(.66,1.,smoothstep(.0,.14,e)),1.-smoothstep(30.,150.,D))*(.8+.38*fb(vec2(wp.x+wp.z,wp.y)*.3));
 float q=fract((wp.y+.4)/6.);if(abs(n.y)<.6)diffuseColor.rgb*=1.-.32*(1.-smoothstep(.03,.06,q));`);
const mud=mat({color:'#fff'},`vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));vec2 u=vec2(abs(n.x)>.6?wp.z:wp.x,wp.y)*vec2(.85,2.2);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u);
 float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y));diffuseColor.rgb*=mix(vec3(.50,.42,.33),vec3(.60,.51,.40),h21(floor(u)))*mix(.62,1.,smoothstep(.0,.2,e))*(.7+.5*fb(vec2(wp.x+wp.z,wp.y)*.9));`);
const blue=mat({color:'#fff'},`float u=fract((wp.x+wp.z)*1.6);diffuseColor.rgb=mix(vec3(.10,.27,.58),vec3(.16,.36,.70),step(.5,u))*(.85+.25*fb(wp.xz*2.+wp.y));`);
const houseM=mat({color:'#fff'},`diffuseColor.rgb*=.78+.4*fb(vec2(wp.x+wp.z,wp.y)*.7)-.1*smoothstep(.6,.8,fb(vec2(wp.x-wp.z,wp.y*.5)*.3+2.));`);
// ---------- the tower ----------
const Z=ziggurat(brick,mud,blue,true);
// ---------- the sacred precinct wall, with towers and stepped merlons ----------
const OLD=[];const PW=270;{const Wl=[],Tw=[],Me=[];for(let f=0;f<4;f++){const a=f*Math.PI/2;for(let u=-PW;u<PW;u+=18){if(Math.abs(u+9)<14)continue;const c=u+9;
  Wl.push([Math.sin(a)*PW+Math.cos(a)*c,4.5,Math.cos(a)*PW-Math.sin(a)*c,18.05,9,4,a]);Tw.push([Math.sin(a)*PW+Math.cos(a)*u,6,Math.cos(a)*PW-Math.sin(a)*u,6,12,6.4,a]);
  for(let k=0;k<6;k++){const cc=u+1.5+k*3;Me.push([Math.sin(a)*(PW+1.4)+Math.cos(a)*cc,9.6,Math.cos(a)*(PW+1.4)-Math.sin(a)*cc,1.4,1.2,1,a])}}
  for(const s of[-1,1])Tw.push([Math.sin(a)*PW+Math.cos(a)*s*16,8,Math.cos(a)*PW-Math.sin(a)*s*16,9,16,9,a])}
 OLD.push(inst(box,brick,Wl),inst(box,brick,Tw),inst(box,brick,Me))}
// paved court in front of the stairs, and a processional road from the south gate
{const g=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);const pv=mat({color:'#fff'},`vec2 f=fract(wp.xz*.9);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));diffuseColor.rgb*=mix(vec3(.66,.58,.46),vec3(.76,.68,.55),h21(floor(wp.xz*.9)))*mix(.8,1.,smoothstep(0.,.05,e));`);
 OLD.push(sc(mesh(g,pv,0,.08,170),40,1,74),sc(mesh(g,pv,0,.06,235),14,1,60))}
// ---------- the city: mud-brick houses with flat roofs and parapets ----------
const HS=[];for(let i=0;i<9000&&HS.length<1300;i++){const x=-820+hash(i,41)*1700,z=-820+hash(i,42)*1640;
 if(Math.max(Math.abs(x),Math.abs(z))<PW+16)continue;if(Math.abs(x-RX)<RW+24)continue;if(Math.abs(x)<12&&z>0)continue;
 const gx=Math.round(x/13)*13,gz=Math.round(z/13)*13;if(HS.some(c=>c[0]==gx&&c[1]==gz))continue;HS.push([gx,gz,terr(gx,gz),7+hash(i,43)*5,3.5+hash(i,44)*(hash(i,47)>.7?5:2.5),7+hash(i,45)*5])}
const HC=['#cfae84','#bd9a6e','#d8bd94','#ab8a63','#c4a57c'];
OLD.push(inst(box,houseM,HS.map(([x,z,y,a,h,d])=>[x,y+h/2-.6,z,a,h+1.2,d,0]),i=>CO.set(HC[Math.floor(hash(i,46)*5)])));
OLD.push(inst(box,houseM,HS.map(([x,z,y,a,h,d])=>[x,y+h+.35,z,a+.3,.7,d+.3,0]),i=>CO.set(HC[Math.floor(hash(i,46)*5)]).multiplyScalar(.88)));
OLD.push(inst(box,dark,HS.map(([x,z,y,a,h,d],i)=>[x+(hash(i,48)-.5)*a*.4,y+1,z+(z<0?1:-1)*(d/2+.03),1.1,2,.1,0]),null,false));
// palm groves along the river and in gardens
palms(Array.from({length:160},(_,i)=>{const s=hash(i,51)>.5?1:-1,z=-900+hash(i,52)*1800;return[RX+s*(RW+8+hash(i,53)*40),z,.85+hash(i,54)*.45]}).concat(Array.from({length:40},(_,i)=>{const a=hash(i,55)*6.28,r=PW+30+hash(i,56)*200;return[Math.cos(a)*r,Math.sin(a)*r,.9+hash(i,57)*.3]})).filter(([x,z])=>Math.abs(x-RX)>RW-2));
// date palms inside the precinct, along the court
palms([[-34,140],[34,140],[-34,175],[34,175],[-110,90],[110,90],[-120,-120],[120,-120]].map(([x,z])=>[x,z,1.05]));
// ---------- river boats (quffa) with boatmen ----------
const GF=[],GP=[];for(let i=0;i<9;i++){const m=mesh(guffaG,vcM,0,-1.6,0);GF.push(m);GP.push([0,0,0,hash(i,61)*6,0])}
crowd(person('#fff',false),GP,['#e9dfc8','#8a5a3a','#d8c49a']);
const gfAt=(i,t)=>{const z=-500+hash(i,62)*1000-t*(1.1+hash(i,63)*.6),x=RX+(hash(i,64)-.5)*RW*1.3;return[x,z]};
// ---------- people: worshippers in the court, soldiers later ----------
crowd(person('#fff',true),walkers(70,-60,60,120,240,7),['#efe6d2','#3c5f8a','#e2c48d','#8a3a5a','#d9d0bc','#6b4a8a']);
crowd(person('#fff',false),walkers(170,-75,75,58,135,9).concat(walkers(80,52,85,-60,60,11)),['#8a2f22','#a0492b','#6e5a3a','#7b2a20']);const SOLD=crowds[crowds.length-1][0];
// ---------- dust when the stages come down ----------
const DST=[];for(let i=0;i<60;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#c9ad86',transparent:true,depthWrite:false,opacity:0}));S.add(s);DST.push(s)}
// ---------- today: the pit, its pond and reeds ----------
sea(0,-4.75,0,84,84);
{const L=[];for(let i=0;i<220;i++){const x=(hash(i,91)-.5)*92,z=(hash(i,92)-.5)*92;if(Math.max(Math.abs(x),Math.abs(z))<30)continue;const s=.6+hash(i,93)*.9;L.push([x,terr(x,z)-.1,z,s,s*1.6,s,hash(i,94)*6])}
 inst(new T.ConeGeometry(.35,2.4,5).translate(0,1.2,0),LM('#6d7a3a'),L,i=>CO.set(['#6d7a3a','#7f8a45','#5c6a30'][i%3]))}
// ---------- the ghost tower that rises at the end ----------
const GH=new T.Group();S.add(GH);{const gm=new T.MeshBasicMaterial({color:'#ffd27a',transparent:true,opacity:.14,depthWrite:false});
 for(const[h,y0,y1]of ZST)sc(mesh(box,gm,0,(y0+y1)/2,0,GH),2*h,y1-y0,2*h);sc(mesh(box,gm,0,82.5,0,GH),24,15,21);GH.children.forEach(k=>k.castShadow=false)}
GH.visible=false;
// ---------- timing ----------
const TT={n0:L.name.start,et:w('name','etemenanki'),b0:L.base.start,b91:w('base','91'),ins:w('base','inside'),mud:w('base','mud'),bak:w('base','baked'),s0:L.stairs.start,tri:w('stairs','triple'),
 g0:L.stages.start,t0:L.top.start,tem:w('top','temple'),hd:w('top','herodotus'),cou:w('top','couch'),gol:w('top','golden'),h0:L.height.start,h91:w('height','91'),wid:w('height','wide'),deb:w('height','still'),
 x0:L.twist.start,tear:w('twist','tear'),died:w('twist','died'),e0:L.end.start,hole:w('end','hole'),edge:w('end','edge'),ris:w('end','rising')};
const fall=k=>{const a=TT.tear-.1+(6-k)*.5;return[a,a+.9]};  // stage k comes down between these times (temple first)
// ---------- camera: one continuous path ----------
const CK=[[0,[18,3.4,222],[0,40,0]],[2.7,[24,6,204],[0,42,0]],
 [TT.et,[205,100,215],[-10,32,-20]],[L.name.end,[175,62,160],[10,18,20]],
 [TT.b91+.3,[120,24,128],[30,6,10]],[TT.mud,[74,7,44],[45.5,8,19]],[L.base.end-.5,[67,5.5,34],[45.5,9,16]],
 [TT.s0+.5,[78,16,78],[20,18,70]],[TT.tri+.6,[17,21,129],[-4,15,100]],[L.stairs.end,[14,26,124],[0,24,80]],
 [L.stages.start+1.5,[95,72,175],[0,48,0]],[L.stages.end,[44,94,96],[0,78,0]],
 [TT.tem+.4,[13,81,34],[0,81,0]],[TT.hd+.4,[4.5,78.8,20],[0,77.6,0]],[TT.cou-.3,[1.2,78.2,13.6],[0,76.8,-3]],[L.top.end,[1.2,78.3,13.9],[.4,76.8,-2]],
 [TT.h91,[150,58,175],[0,46,0]],[TT.wid+.8,[185,48,118],[0,40,0]],[L.height.end,[205,62,55],[0,40,0]],
 [TT.tear-.4,[235,112,175],[0,32,0]],[L.twist.end,[205,92,220],[0,14,0]],
 [TT.hole+.3,[105,38,132],[0,-3,0]],[TT.edge-.4,[8,4.3,68],[2,-1,8]],[DUR,[8,5,115],[2,34,0]]];
// ---------- traveler ----------
function traveler(t){
 if(t<TT.b0-.1){moveTraveler(t,9,terr(9,192-1.25*t),192-1.25*t,Math.PI,1);return}
 if(t<TT.s0-.3){const z=46-1.2*(t-TT.b0);moveTraveler(t,53.5,terr(53.5,z),z,Math.PI,1);return}
 if(t<L.stages.start+1){const z=112-1.05*(t-TT.s0+.3),y=(133-z)*51/94+.1;moveTraveler(t,-1.6,y,z,Math.PI,1);return}
 if(t<TT.t0-.1){trav_.visible=false;return}
 if(t<TT.x0){const z=Math.max(13.6,16-1.1*(t-TT.t0));moveTraveler(t,-3.2,75.02,z,Math.PI,z>13.61?1:0);return}
 if(t<TT.e0){trav_.visible=false;return}
 {const z=Math.max(52.5,58-1.3*(t-TT.e0));moveTraveler(t,4.5,terr(4.5,z),z,Math.PI,z>52.51?1:0)}}
function update(t){moveCamera(CK,t);traveler(t);
 GF.forEach((m,i)=>{const[x,z]=gfAt(i,t);m.position.set(x,-1.62+Math.sin(t*1.3+i)*.04,z);m.rotation.y=t*.05+i;GP[i][0]=x+.3;GP[i][1]=-1.5;GP[i][2]=z+.3});
 updateCrowds(t,900);SOLD.visible=t>TT.x0+.6&&t<TT.e0+1.2;updateBirds(t,0,95,0);
 // Alexander's army knocks the tower down, top first
 let anyUp=false;Z.st.forEach((p,k)=>{const[a,b]=fall(k);const f=1-ss(a,b,t);p.scale.y=Math.max(.001,f);p.visible=f>.002;if(f>.002)anyUp=true});
 {const[a,b]=fall(0);const f=1-ss(a,b,t);Z.stairs.scale.y=Math.max(.001,f);Z.stairs.visible=f>.002}
 Z.light.intensity=t<TT.h0+1?90:0;
 DST.forEach((s,i)=>{const k=6-(i%7),[a,b]=fall(k),u=(t-a)/2.6;if(u<0||u>1){s.material.opacity=0;return}const h=k<6?ZST[k][0]:12,y=k<6?ZST[k][1]+(ZST[k][2]-ZST[k][1])*.5:80;const an=hash(i,3)*6.28;
  s.position.set(Math.cos(an)*h*(1+u*.5),y*(1-ss(a,b,t))+u*14+4,Math.sin(an)*h*(1+u*.5));s.scale.setScalar(16+u*34);s.material.opacity=.7*Math.sin(u*Math.PI)});
 {const k=ss(TT.e0-.3,TT.hole-.2,t);for(const m of OLD){m.scale.y=Math.max(.001,1-k);m.visible=k<.995}}
 // the ghost rises at the end
 const gr=ss(TT.edge+.2,DUR-.15,t);GH.visible=gr>.01;GH.scale.y=Math.max(.001,gr);GH.children.forEach(k=>k.material.opacity=.14*gr);
 const G=cr(CK,2,t);const d=Math.hypot(C.position.x-G[0],C.position.y-G[1],C.position.z-G[2]);aimShadows(G[0]*.6,G[1]*.5,G[2]*.6,clamp(d*.9,45,260))}
// ---------- overlay ----------
const fmt=n=>n.toLocaleString('en-US');
const HK=[[TT.s0,0],[TT.g0,33],[TT.g0+.5,51],[TT.g0+1,57],[TT.g0+1.5,63],[TT.g0+2,69],[TT.g0+2.5,75],[TT.h0+.3,75],[TT.h91+.04,91]];
function graphics(t){
 {const gr=ss(TT.edge+.2,DUR-.15,t);if(gr>.01){const gs=[...ZST,[12,75,90]];for(const[h,y0,y1]of gs){const hz=y0==75?10.5:h,a=y0==75?y0+(y1-y0)*gr*0+15*gr*0:0;const Y0=y0*gr,Y1=y1*gr;
  line3([[-h,Y1,-hz],[h,Y1,-hz],[h,Y1,hz],[-h,Y1,hz]],gr*.9,true);for(const[cx,cz]of[[-h,hz],[h,hz],[h,-hz],[-h,-hz]])line3([[cx,Y0,cz],[cx,Y1,cz]],gr*.9)}}}
 if(t<TT.n0)counter('TOWER OF','BABEL?','','');
 else if(t<TT.b0)counter('BUILT ABOUT',fmt(Math.round(kf([[TT.n0+.3,0],[w('name','2600')+.05,2600]],t)/10)*10),'YEARS','AGO');
 else if(t<TT.s0)counter('BASE',Math.round(kf([[TT.b0+.3,0],[TT.b91+.04,91]],t))+' M','EACH','SIDE');
 else if(t<TT.x0){const v=Math.round(kf(HK,t));const k=ZST.findIndex(s=>v<=s[2]);counter('HEIGHT',v+' M',t<TT.h0?'STAGE':'TABLET:',t<TT.h0?String(t>TT.g0?Math.min(7,k+1+(v>=75&&t>TT.g0+2.6?1:0)):'1'):'91 M')}
 else if(t<TT.e0)counter('HEIGHT',Math.round(91*(1-ss(TT.tear-.1,fall(0)[1],t)))+' M','','');
 else counter('TODAY','0 M','A HOLE IN','THE GROUND');
 callouts([[.2,L.hook.end+.15,'BABYLON',' IRAQ'],[TT.n0+.2,L.name.end+.1,'HOUSE OF',' HEAVEN AND EARTH'],[TT.b0+.1,TT.ins-.1,'BASE',' 91 M'],[TT.ins-.1,L.base.end+.1,'MUD BRICK',' CORE'],
  [TT.s0,L.stairs.end+.1,'TRIPLE',' STAIRWAY'],[TT.g0,L.stages.end+.1,'7',' STAGES'],[TT.t0,TT.hd-.1,'TEMPLE',' OF MARDUK'],[TT.hd-.1,L.top.end+.1,'HERODOTUS',' 5TH C. BC'],
  [TT.h0,TT.deb-.6,'CLAY',' TABLET'],[TT.deb-.6,L.height.end+.1,'STILL',' DEBATED'],[TT.x0,TT.died-.1,'ALEXANDER',' 323 BC'],[TT.died-.1,L.twist.end+.1,'NEVER',' REBUILT'],[TT.e0,DUR+1,'BABYLON',' TODAY']],t);
 tag('ETEMENANKI',[0,92,0],fade(t,TT.et-.2,L.name.end),150,600);
 tag('EUPHRATES',[RX+10,0,-120],fade(t,w('name','house')-.2,L.name.end-.2),130,800);
 {const a=fade(t,TT.b91-1,TT.ins+.2,.3,.3);if(a>0){const k=ss(TT.b91-1,TT.b91,t);line3([[48.5,1,-45.5],[48.5,1,mix(-45.5,45.5,k)]],a);tag('91 M',[48.5,1,mix(-45.5,45.5,k)*.5],a,170,620)}}
 tag('MUD BRICK',[43.2,10,18],fade(t,TT.mud-.25,TT.bak-.25),180,620);
 tag('BAKED BRICK',[46,22,2],fade(t,TT.bak-.2,L.base.end+.3),150,700);
 tag('YOU',[trav_.position.x,trav_.position.y+2.2,trav_.position.z],fade(t,.3,1.9),130,900);
 for(let k=0;k<6;k++){const a=fade(t,TT.g0+k*.5,L.top.start+.6,.2,.4);if(a>0){const[h,,y]=ZST[k];line3([[-h,y+.3,-h],[h,y+.3,-h],[h,y+.3,h],[-h,y+.3,h]],a,true)}}
 tag('TEMPLE',[0,91,0],fade(t,TT.tem-.2,TT.hd),150,600);
 tag('COUCH',[0,76.4,-2.6],fade(t,TT.cou-.2,L.top.end+.2),260,600);
 tag('GOLDEN TABLE',[1.9,75.9,.6],fade(t,TT.gol-.2,L.top.end+.2),130,880);
 {const a=fade(t,TT.h91-1.2,L.height.end,.3,.3);if(a>0){const k=ss(TT.h91-1.2,TT.h91,t);line3([[60,0,48],[60,91*k,48]],a);if(k>.98)line3([[56,91,48],[64,91,48]],a);tag('91 M',[60,91*k,48],a,120,600);
   const b=fade(t,TT.wid-.4,L.height.end,.3,.3);if(b>0)line3([[-45.5,.6,60],[45.5,.6,60]],b)}}
 tag('ETEMENANKI',[0,-4,0],fade(t,TT.hole,TT.edge+.2),150,640);
}
