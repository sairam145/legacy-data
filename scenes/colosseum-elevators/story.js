// ---------- the hidden lifts under the arena ----------
water.visible=false;fleet.forEach(b=>b.visible=false);herd.forEach(m=>m.visible=false);falls.forEach(f=>f.visible=false);foam.forEach(s=>s.visible=false);
const rodG=new T.CylinderGeometry(1,1,1,6);
function rod(m,r,p=S){const o=mesh(rodG,m,0,0,0,p);o.castShadow=false;o.userData.r=r;return o}
function setRod(o,a,b){const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length()||1e-3;o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.scale.set(o.userData.r,l,o.userData.r);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
const ropeM=LM('#c9a46a'),bars=LM('#5a3a20');
// animals: body + four legs that swing when they walk; they face +z
function animal(kind){const g=new T.Group(),C0={lion:'#c9944a',bear:'#4e3424',leo:'#d9a441',wolf:'#8d8a84'}[kind],big=kind=='bear'?1.18:1;
 const P=[[new T.SphereGeometry(1,16,12).scale(.4*big,.44*big,1.0),C0,0,.98,0],[new T.SphereGeometry(.27*big,14,10),C0,0,1.3,1.02],[new T.SphereGeometry(1,10,8).scale(.13,.12,kind=='wolf'?.28:.19),kind=='bear'?'#6a4a34':C0,0,1.2,1.32],[new T.SphereGeometry(.06,8,6),'#1a120c',0,1.24,kind=='wolf'?1.6:1.5]];
 const parts=P.map(([gg,c,x,y,z])=>[gg.translate(x,y,z),c]);
 if(kind=='lion')parts.push([new T.SphereGeometry(.44,14,10).scale(1,1.05,.8).translate(0,1.3,.86),'#7a4520']);
 if(kind=='lion'||kind=='leo'||kind=='wolf')parts.push([cyl(.04,.025,1.0,0,0,0,6).rotateX(-.9).translate(0,1.2,-1.25),C0]);
 if(kind=='lion')parts.push([new T.SphereGeometry(.09,8,6).translate(0,.86,-1.62),'#5a3218']);
 if(kind=='wolf'||kind=='leo')for(const s of[-1,1])parts.push([new T.ConeGeometry(.07,.2,6).translate(s*.13,1.55,.98),C0]);
 if(kind=='bear')for(const s of[-1,1])parts.push([new T.SphereGeometry(.08,8,6).translate(s*.2,1.58,.98),C0]);
 if(kind=='leo')for(let i=0;i<26;i++){const a=hash(i,3)*6.28,v=hash(i,4)*2-1;parts.push([new T.SphereGeometry(.05,6,5).translate(Math.cos(a)*.41*Math.sqrt(1-v*v),.98+Math.sin(a)*.45*Math.sqrt(1-v*v),v*.95),'#4a3018'])}
 for(const s of[-1,1])parts.push([new T.SphereGeometry(.05,6,5).translate(s*.11,1.36,1.24),'#120c08']);
 mesh(merge(parts),vcM,0,0,0,g);g.userData.legs=[];
 for(const[x,z]of[[-.22,.62],[.22,.62],[-.22,-.6],[.22,-.6]]){const l=new T.Group();l.position.set(x*big,.9,z);mesh(cyl(.1*big,.085*big,.9,0,-.45,0,7),LM(C0),0,0,0,l);g.add(l);g.userData.legs.push(l)}
 g.scale.setScalar(.8);S.add(g);return g}
function pose(a,x,y,z,h,walk,t){a.visible=true;a.position.set(x,y+(walk?Math.abs(Math.sin(t*9))*.05:0),z);a.rotation.y=h;a.userData.legs.forEach((l,i)=>l.rotation.x=walk?Math.sin(t*9+(i==0||i==3?0:Math.PI))*.55:0)}
// a lift: four posts in the shaft, a barred cage on a platform, a trapdoor leaf in the floor
const B=-7.45,TOP=FL-2.25,CH=2.1;
function lift(x,z,hole){const g=new T.Group();sc(mesh(box,wood,0,.08,0,g),2.0,.16,2.0);const P=[];for(const sx of[-1,1])for(const sz of[-1,1])P.push([cyl(.07,.07,CH,sx*.95,CH/2,sz*.95,6),'#5a3a20']);
 for(const s of[-1,1]){P.push([new T.BoxGeometry(2.0,.1,.1).translate(0,CH,s*.95),'#6a4426'],[new T.BoxGeometry(.1,.1,2.0).translate(s*.95,CH,0),'#6a4426']);for(let i=1;i<6;i++){P.push([cyl(.03,.03,CH,-.95+i*.317,CH/2,s*.95,5),'#4a2e18'],[cyl(.03,.03,CH,s*.95,CH/2,-.95+i*.317,5),'#4a2e18'])}}
 mesh(merge(P),vcM,0,0,0,g);g.position.set(x,B,z);S.add(g);
 const post=[];for(const sx of[-1,1])for(const sz of[-1,1])post.push([cyl(.13,.13,7.0,x+sx*1.15,-4.1,z+sz*1.15,7),'#6a4426']);post.push([new T.BoxGeometry(2.6,.22,.22).translate(x,FL-.32,z+1.15),'#6a4426'],[new T.BoxGeometry(2.6,.22,.22).translate(x,FL-.32,z-1.15),'#6a4426'],[new T.BoxGeometry(.22,.22,2.6).translate(x,FL-.45,z),'#5a3a20']);mesh(merge(post),vcM);
 const leaf=new T.Group();leaf.position.set(x-1.05,FL-.02,z);sc(mesh(box,wood,1.05,-.06,0,leaf),2.1,.12,2.1);S.add(leaf);
 const rope=rod(ropeM,.035);return{g,x,z,hole,leaf,rope}}
const M=lift(6,2.05,0),W=lift(-8.5,-2.05,1);
const EX=[[-8.5,2.05],[15.5,-6.15],[-15.5,-6.15],[8.5,10.25],[-1.2,-10.25],[22.5,6.15]].map((p,i)=>lift(p[0],p[1],i+2));
const EK=['lion','bear','leo','lion','bear','leo'],EA=EX.map((l,i)=>animal(EK[i]));
const lion1=animal('lion'),lion2=animal('lion'),wolf=animal('wolf');
// the capstan for lift M: a post and drum turned by eight men on four bars
const CAP=new T.Group();CAP.position.set(12,-7.4,2.05);S.add(CAP);
{mesh(merge([[cyl(.34,.38,2.3,0,1.15,0,14),'#6a4426'],[cyl(.5,.5,.7,0,.75,0,16),'#7a5230'],[new T.BoxGeometry(2.8,.14,.14).translate(0,1.3,0),'#5a3a20'],[new T.BoxGeometry(.14,.14,2.8).translate(0,1.3,0),'#5a3a20']]),vcM,0,0,0,CAP);
 const man=person('#fff',false);const mm=[];for(let k=0;k<4;k++)for(const r of[.8,1.25]){const a=k*Math.PI/2;mm.push([Math.cos(a)*r,0,Math.sin(a)*r,a])}
 const cols=['#b08050','#9a6a3a','#c6a070','#8a5a34'];mm.forEach(([x,y,z,a],i)=>{const o=mesh(man,vcM,x,y,z,CAP);o.rotation.y=-a+Math.PI;o.rotation.x=0;o.scale.setScalar(1.05);o.children.forEach(c=>c);o.material=vcM;})}
const capRope=[rod(ropeM,.035),rod(ropeM,.035)];
const torch=new T.PointLight('#ffb060',0,16,1.6);torch.position.set(9,-4.6,2.05);S.add(torch);
const torch2=new T.PointLight('#ffb060',0,14,1.6);torch2.position.set(13.5,-4.6,2.05);S.add(torch2);
// dust puffs where animals land
const dust=[];for(let i=0;i<40;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,color:'#d8bf94'}));s.visible=false;S.add(s);dust.push(s)}
// ---------- timing ----------
const tOpen=at('hook','opens'),tLion=at('hook','lion'),tCut=at('under','sand'),tRope=at('lift','ropes'),tDoor=at('lift','trapdoor'),tPop=at('cue','pop'),tWolf=at('test','wolf'),tLiftW=at('test','lift');
const ramp=(t,a,b)=>ss(a,b,t);
// platform height of each lift over time
const yM=t=>t<at('hook','romans')?B:t<L.hook.end+.25?mix(B,TOP,ramp(t,.9,tOpen-.15)):t<tRope?B:mix(B,TOP,ramp(t,tRope,tDoor-.2));
const yE=(t,i)=>{const a=at('cue','machines')+.25*i;return t<L.end.start?mix(B,TOP,ramp(t,a,a+1.6)):B};
const yW=t=>mix(B,TOP,ramp(t,tLiftW-1.6,tWolf-.35));
const capA=t=>(yM(t)-B)*1.4+(t>at('end','would')?-(t-at('end','would'))*.5:0);
const holeM=t=>t<L.hook.end+.3?ramp(t,tOpen-.25,tOpen+.25)*(1-ramp(t,L.hook.end-.4,L.hook.end+.1)):ramp(t,tDoor-.1,tDoor+.4)*(1-ramp(t,L.test.start-.5,L.test.start));
const holeE=(t,i)=>{const a=tPop-.35+.08*i;return ramp(t,a,a+.3)*(1-ramp(t,L.test.start-.4,L.test.start))};
const holeW=t=>ramp(t,tLiftW-.3,tLiftW+.2);
const cutV=t=>{let k=ramp(t,tCut,tCut+1.4)*(1-ramp(t,at('cue','could'),at('cue','pop')-.05));k=Math.max(k,ramp(t,at('end','backstage')-.3,at('end','backstage')+1.1));return k>0?mix(-46,47,k):-99};
const crowdOn=t=>!(t>L.test.start&&t<L.end.start);
// ---------- shots: [start, camera from, look from, camera to, look to] ----------
const SH=[[0,[30,22,34],[6,-.6,2],[24,15,28],[6,-.6,2]],[at('hook','then')-.1,[13,2.3,9],[6.3,-.2,2.05],[11.4,1.6,7.6],[6.6,-.1,2.3]],
 [L.under.start,[-32,30,40],[2,-5,0],[-22,23,31],[2,-5,0]],[at('under','a',1)-.1,[-14,4,15],[4,-5.6,0],[-5,2.6,11],[4,-5.6,0]],[at('under','called')-.1,[0,27,20],[0,-6,0],[0,22,15],[0,-6,0]],
 [L.lift.start,[10.8,-4.4,2.5],[6,-5.6,2.05],[10.2,-4.8,2.3],[6,-5.8,2.05]],[at('lift','eight')-.1,[17,-4.3,2.7],[12,-6.3,2.05],[16.2,-4.8,2.3],[12,-6.5,2.05]],
 [at('lift','and')-.1,[10.4,-5.8,2.6],[6,-5.3,2.05],[9.8,-3.9,2.5],[6,-2.6,2.05]],[at('lift','right')-.1,[9.4,2.6,6.4],[6,-1.6,2.05],[8.8,2.2,5.6],[6,-1.4,2.05]],
 [L.cue.start,[0,32,31],[0,-5,0],[0,27,25],[0,-5,0]],[at('cue','so')-.1,[-31,6.5,23],[0,-1,0],[-26,5.2,18],[0,-1,0]],[at('cue','all')-.1,[34,24,37],[0,-.6,0],[28,17,30],[0,-.6,0]],
 [L.test.start,[-3.3,1.5,3.4],[-8.5,-.3,-2.05],[-4.4,1.1,2.5],[-8.5,-.2,-2.05]],[at('test','the',1)-.1,[-20,9,20],[-8,-.4,-.5],[-16,7,17],[-7,-.4,0]],
 [L.end.start,[30,27,39],[0,-4,0],[37,31,45],[0,-4,0]],[at('end','would')-.1,[17.2,-4.2,2.7],[12,-6.3,2.05],[16.4,-4.9,2.3],[12,-6.5,2.05]]];
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};
const LA=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));C.position.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));C.lookAt(LA)}
function placeLift(l,y,h,t){l.g.position.y=y;cut.hs.value[l.hole].set(l.x,l.z,h);l.leaf.rotation.z=-1.55*h;l.leaf.visible=true;setRod(l.rope,[l.x,y+CH,l.z],[l.x,FL-.4,l.z])}
function free(a,l,t,t0,dir,y0){// leap out of the cage onto the sand, then walk
 const k=ramp(t,t0,t0+.55),w=Math.max(0,t-t0-.55);const dx=Math.sin(dir),dz=Math.cos(dir);const d=2.0*k+1.25*w;
 pose(a,l.x+dx*d,mix(y0,FL,k)+Math.sin(k*Math.PI)*1.1,l.z+dz*d,dir,k>=1,t);a.rotation.x=-Math.sin(k*Math.PI)*.4}
function update(t,i){cam(t,i);
 const cv=cutV(t);cut.cut.value=cv;if(window.CRW)CRW.visible=crowdOn(t);updateCrowds(t,900);updateBirds(t,0,70,0);
 exU.ex.value=t<at('hook','then')?.35:.95;
 const ym=yM(t);placeLift(M,ym,holeM(t),t);placeLift(W,yW(t),holeW(t),t);EX.forEach((l,j)=>placeLift(l,yE(t,j),holeE(t,j),t));
 // ropes from lift M over a beam to the capstan drum
 setRod(capRope[0],[6,FL-.4,2.05],[12,FL-.4,2.05]);setRod(capRope[1],[12,FL-.4,2.05],[12.5,-6.6,2.05]);CAP.rotation.y=capA(t);
 const under=C.position.y<3&&cv>-50;torch.intensity=under?30:0;torch2.intensity=under?30:0;
 // lion 1: the hook
 if(t<L.hook.end+.2){if(t<tLion-.1)pose(lion1,M.x,ym+.16,M.z,.9,false,t);else free(lion1,M,t,tLion-.1,.95,TOP+.16)}else lion1.visible=false;
 // lion 2: rides lift M from the bottom; stays in the cage
 lion2.visible=t>L.hook.end+.2&&t<L.test.start;if(lion2.visible)pose(lion2,M.x,ym+.16,M.z,Math.PI/2,false,t);
 // the other animals pop up through their trapdoors
 EA.forEach((a,j)=>{const l=EX[j],t0=tPop-.1+.08*j;a.visible=t>L.cue.start-.2&&t<L.test.start;if(!a.visible)return;if(t<t0)pose(a,l.x,yE(t,j)+.16,l.z,j*.9,false,t);else free(a,l,t,t0,j*.9+.4,TOP+.16)});
 // the wolf, 2015
 wolf.visible=t>L.test.start&&t<L.end.start;if(wolf.visible){if(t<tWolf-.15)pose(wolf,W.x,yW(t)+.16,W.z,.8,false,t);else free(wolf,W,t,tWolf-.15,.75,TOP+.16)}
 // dust where they land
 const L0=[[lion1,tLion+.45]].concat(EA.map((a,j)=>[a,tPop+.37+.08*j]),[[wolf,tWolf+.4]]);let n=0;
 dust.forEach(s=>s.visible=false);for(const[a,tl]of L0){const v=(t-tl)/1.3;if(v<0||v>1||!a.visible)continue;for(let q=0;q<5&&n<dust.length;q++,n++){const s=dust[n],ang=q*1.26;s.visible=true;s.position.set(a.position.x+Math.cos(ang)*(.4+1.3*v),FL+.25+.3*v,a.position.z+Math.sin(ang)*(.4+1.3*v));s.scale.setScalar(.8+1.6*v);s.material.opacity=.6*(1-v)}}
 trav_.visible=false;if(t<L.hook.end)moveTraveler(t,4.2,FL,5.6,2.6,0);else if(t>L.lift.start&&t<at('lift','and')-.1)moveTraveler(t,8.2,-7.4,1.0,-1.2,0);else if(t>L.test.start&&t<L.end.start)moveTraveler(t,-7.2,FL,2.6,-2.6,0);else if(t>at('end','would')-.2)moveTraveler(t,14.6,-7.4,1.0,-1.9,0);
 const out=C.position.y>14;aimShadows(out?0:C.position.x*.5,-2,out?0:C.position.z*.5,out?62:24)}
function graphics(t){const i=shotAt(t),wolfT=t>L.test.start&&t<L.end.start;const y=wolfT?yW(t):yM(t),dep=Math.max(0,(TOP-y));counter(wolfT?'WOLF LIFT':'LIFT DEPTH',dep.toFixed(1)+' M');
 callouts([[.15,at('hook','then')-.2,'ROME,',' AD 80'],[at('under','two')-.1,at('under','called')-.2,'2 LEVELS',' UNDER THE SAND'],[at('lift','eight')-.1,at('lift','and')-.2,'8 MEN',' PER CAPSTAN'],[at('cue','sixty')-.1,at('cue','so')-.2,'~60',' MACHINES'],[at('test','2015')-.1,at('test','used'),'2015',' RECONSTRUCTION'],[at('test','first')-.1,L.test.end+.2,'FIRST IN',' ~1,500 YEARS'],[at('end','two')-.1,at('end','would')-.2,'2,000',' YEARS AGO']],t);
 tag('HYPOGEUM',[0,-3.5,0],fade(t,at('under','called'),L.under.end+.2),200,560);tag('CAPSTAN',[12,-4.3,2.05],fade(t,at('lift','capstan')-.3,at('lift','and')-.1),190,560);tag('TRAPDOOR',[6,FL,2.05],fade(t,at('lift','trapdoor')-.4,L.lift.end+.3),200,560);
 tag('LION',[EA[0].position.x,EA[0].position.y+2,EA[0].position.z],fade(t,at('cue','lions'),at('cue','could')),150,560);tag('BEAR',[EA[1].position.x,EA[1].position.y+2.2,EA[1].position.z],fade(t,at('cue','bears'),at('cue','pop')),150,560);tag('LEOPARD',[EA[2].position.x,EA[2].position.y+2,EA[2].position.z],fade(t,at('cue','leopards'),at('cue','all')),150,560);
 tag('LIVE WOLF',[wolf.position.x,wolf.position.y+2,wolf.position.z],fade(t,at('test','wolf'),at('test','the',1)),190,560)}
window.thumb=null;
