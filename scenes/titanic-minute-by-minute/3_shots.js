// ---------- extra props ----------
const LB=lifeboat(22,false,5);LB.visible=false;S.add(LB);const ropes=[0,1].map(()=>{const m=mesh(new T.CylinderGeometry(.035,.035,1,5),LM('#cbb98f'),0,0,0);m.visible=false;return m});
const CL=[lifeboat(26,true,21),lifeboat(14,true,22),lifeboat(30,true,23)];CL.forEach(b=>{b.visible=false;S.add(b)});const LOWE=lifeboat(5,true,31);{const g=new T.Group();g.position.set(0,.25,3.2);folk(g,[[0,0,0,0,'officer',.1]]);LOWE.add(g);LOWE.visible=false;S.add(LOWE)}
const DEB=mk('deb');{const a=[],b=[];for(let i=0;i<170;i++){const x=(hash(i,1)-.5)*110,z=(hash(i,2)-.5)*110;(i%3?a:b).push([x,.0,z,i%3?.3+1.6*hash(i,3):.34,i%3?.07:.12,i%3?.18+.25*hash(i,4):.42,hash(i,5)*6])}add(DEB,inst(box,LM('#7d5a38'),a));add(DEB,inst(box,LM('#e9e2cc'),b))}
const CALf=new T.Group();CALI.add(CALf);folk(CALf,[[-4.9,17.1,22.5,-1.6,'officer',.05],[-4.6,17.1,21.2,-1.3,'suit3',.05]]);
const farG=glowS(S,0,0,0,30,'#ffd9a0',.9);farG.visible=false;
// ---------- timing ----------
const hit=at('e4','1140');const bz=t=>112+(hit-t)*11,bx_=t=>mix(-6,-37,ss(hit-10,hit-1,t));
const SH=[];const sh=(l,w,o)=>SH.push([w?at(l,...(Array.isArray(w)?w:[w]))-.12:(l=='a1'?0:L[l].start-.35),o]);
const N='night',D_='day';
const berg_=(x,z,y=-2,r=0)=>{BERG.visible=true;BERG.position.set(x,y,z);BERG.rotation.y=r};
const boatAt=(b,x,z,r,t,y=-.1)=>{b.visible=true;b.position.set(x,y+.05*Math.sin(t+x),z);b.rotation.set(.01*Math.sin(t*.7+x),r,.02*Math.sin(t*.9+z));row(b,t+x)};
const rope=(i,a,b)=>{const m=ropes[i];m.visible=true;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.y=Math.abs(a[1]-b[1])};
const lower=(t,y,s=-1,z=57)=>{LB.visible=true;LB.position.set(s*15.4,y,z);LB.rotation.set(.02*Math.sin(t),0,.03*Math.sin(t*1.1));rope(0,[s*15.4,20.1,z-3.6],[s*15.4,y+.8,z-3.6]);rope(1,[s*15.4,20.1,z+3.6],[s*15.4,y+.8,z+3.6])};
const lvs=f=>{for(let i=0;i<16;i++)lv.value[i]=f(i)};
const under=(k,t)=>{const[a,b]=[TT.G[0],TT.G[1]]};
// --- opening
sh('a1',null,{env:N,m:[157,157.4],deck:['stern'],wb:9,left:14,cam:[[0,[128,5,-205],[0,24,-70]],[1,[96,8,-186],[0,27,-74]]]});
sh('a1','every',{env:N,m:[157.4,157.9],deck:['stern'],wb:9,left:14,cam:[[0,[-165,30,40],[0,14,-36]],[1,[-140,20,10],[0,16,-44]]]});
sh('a2',null,{env:N,m:[-30,-30],spd:1,smoke:['#2b2f3c',.9],cam:[[0,[205,15,200],[0,14,10]],[1,[160,20,120],[0,15,0]]],hudOff:1});
sh('a2','only',{env:'dawn',noShip:1,set:['field'],hudOff:1,cam:[[0,[-26,7,34],[0,2,-10]],[1,[-20,6,28],[0,3,-14]]],fn:(u,t)=>{boatAt(CL[0],-6,6,.6,t);boatAt(CL[1],12,-14,-.4,t);boatAt(CL[2],-24,-26,1.2,t)}});
sh('a3',null,{env:N,m:[-30,-30],spd:1,smoke:['#2b2f3c',.9],hudOff:1,title:1,cam:[[0,[-46,9,275],[0,20,60]],[1,[-26,6,205],[0,20,60]]]});
// --- the first voyage
sh('b1',null,{env:D_,set:['dock'],smoke:['#5a5450',.75],hud:['SOUTHAMPTON','APRIL 10, 1912'],chap:['PART 1','THE FIRST VOYAGE'],cam:[[0,[-190,62,230],[10,10,0]],[1,[-140,44,185],[10,12,10]]],sh:170});
sh('b1','just',{env:D_,set:['dock'],smoke:['#5a5450',.75],hud:['SOUTHAMPTON','12:05 PM'],cam:[[0,[39,9.5,96],[2,17,40]],[1,[37,9,78],[4,18,30]]],sh:70,fn:(u,t)=>{SETS.dock.position.z=-u*9;flags(t)},trW:[33,3.5,78,-2.2,0]});
sh('b1','heading',{env:D_,smoke:['#5a5450',.75],spd:1,hud:['SOUTHAMPTON','12:05 PM'],cam:[[0,[-105,10,235],[0,16,60]],[1,[-80,8,200],[0,17,60]]],sh:150});
sh('b2',null,{env:D_,noSea:1,set:['eiffel'],cam:[[0,[110,30,-430],[-10,120,0]],[.4,[20,90,-560],[-4,135,0]],[1,[-70,120,-600],[-4,142,0]]],sh:330,sun:[-.45,.5,-.72],fn:()=>{for(const i of[0,1])setHalf(i,-Math.PI/2,-134.3,0)}});
sh('b3',null,{env:'inside',set:['stair'],noShip:1,noSea:1,lights:[[46,0,10,3],[26,0,6,12]],cam:[[0,[0,2.6,14],[0,5.2,-6]],[1,[0,4.4,9.2],[0,5.8,-6]]]});
sh('b3','far',{env:'inside',set:['boil'],noShip:1,noSea:1,lights:[[46,-5,3,1,'#ff9440'],[46,6,3,1,'#ff9440']],cam:[[0,[-12.5,3.4,11],[1,2.4,-5]],[1,[-4,2.6,9.2],[2,2.5,-5]]],fn:(u,t)=>fire(t)});
sh('b3b',null,{env:D_,spd:1,deck:['calm'],loc:1,hud:['AT SEA','APRIL 1912'],cam:[[0,[-9.9,19.5,66],[-8.9,18.4,36]],[1,[-9.6,19.3,58],[-8.9,18.4,26]]],sh:60});
sh('b3b','and',{env:D_,set:['dock'],hud:['AT SEA','APRIL 1912'],hudOff:1,cam:[[0,[36,7.4,-62],[25,4.9,-30]],[1,[34,7,-54],[25,4.9,-20]]],sh:60,fn:(u,t)=>flags(t)});
sh('b4',null,{env:'studio',cut:1,cam:[[0,[-250,30,-20],[0,8,0]],[1,[-205,12,14],[0,7,12]]],fn:()=>lvs(()=>-40)});
sh('b4','if',{env:'studio',cut:1,num:[0,4],cam:[[0,[-140,11,74],[0,4,74]],[1,[-104,7,90],[0,2,90]]],fn:(u,t)=>{const a=at('b4','if');cutTrim(.030*ss(a,a+3,t),0);lvs(i=>i<4?mix(-11,-1.2-i*.5,ss(a+i*.55,a+i*.55+1.5,t)):-40)}});
sh('b5',null,{env:D_,spd:1,deck:['calm'],loc:1,hud:['LIFEBOATS','20'],cam:[[0,[-36,25,66],[-9,17.5,34]],[1,[-31,22.5,46],[-9,17.8,20]]],sh:80});
sh('b5','but',{env:D_,spd:1,smoke:['#5a5450',.7],hud:['LIFEBOATS','20'],cam:[[0,[-120,52,120],[0,14,10]],[1,[-150,40,80],[0,14,0]]],sh:160});
// --- the warnings
sh('d1',null,{env:'studio',set:['map'],noShip:1,noSea:1,hud:['APRIL 14, 1912','SUNDAY'],chap:['PART 2','THE WARNINGS'],map:[.30,.80],cam:[[0,[-2,70,74],[-4,0,14]],[1,[-14,40,58],[-16,0,20]]]});
sh('d2',null,{env:'studio',set:['map'],noShip:1,noSea:1,hud:['APRIL 14, 1912','SUNDAY'],map:[.80,.88],ms:.55,cam:[[0,[-18,26,48],[-19,0,20]],[1,[-20,19,40],[-21.5,0,21]]]});
sh('d2','but',{env:'dawn',spd:1,smoke:['#4a4048',.8],hud:['APRIL 14, 1912','SUNSET'],sun:[-.8,.14,-.5],cam:[[0,[150,10,170],[0,14,20]],[1,[128,12,120],[0,15,10]]],sh:150});
sh('d2',['so',1],{env:'dawn',spd:1,smoke:['#4a4048',.8],hud:['SPEED','22 KNOTS'],sun:[-.8,.14,-.5],cam:[[0,[38,7,168],[0,8,96]],[1,[31,5,146],[0,9,84]]],sh:110});
sh('d3',null,{env:N,m:[-70,-60],spd:1,smoke:['#2b2f3c',.8],cam:[[0,[-235,8,250],[0,34,30]],[1,[-200,10,200],[0,32,20]]]});
sh('d3',['its',0],{env:N,noShip:1,clk:[-60,-55],dim:.5,bk:.6,cam:[[0,[105,4,150],[0,14,0]],[1,[80,4,118],[0,14,0]]],fn:()=>berg_(0,0)});
sh('d4',null,{env:N,noShip:1,set:['field','cali'],clk:[-40,-39],hull:[.62,.51],cam:[[0,[-118,14,104],[0,13,0]],[1,[-100,17,84],[0,13,0]]]});
sh('d4','her',{env:'inside',noShip:1,noSea:1,set:['radio'],who:'THE CALIFORNIAN',clk:[-39,-38],lights:[[6.5,.9,1.9,-.9],[2.6,-1,2.4,1.4]],radio:[1,1,0],cam:[[0,[2.5,1.95,1.5],[-.5,1.1,-1.6]],[1,[2.1,1.8,1.0],[-.4,1.12,-1.6]]]});
sh('d4','but',{env:'inside',noShip:1,noSea:1,set:['radio'],who:'THE TITANIC',clk:[-38,-36],lights:[[9,-.6,2.4,.2],[4,1.6,2.3,1]],radio:[1,1,0],cam:[[0,[-2.5,1.75,.5],[.4,1.15,-1.7]],[1,[-1.9,1.6,-.1],[.35,1.2,-1.6]]]});
sh('d5',null,{env:'inside',noShip:1,noSea:1,set:['radio'],who:'THE CALIFORNIAN',clk:[-8,-6],lights:[[6.5,.9,1.9,-.9],[2.4,-1,2.4,1.4]],radio:[1,0,0],cam:[[0,[1.7,1.7,.8],[.1,1.15,-1.6]],[1,[1.45,1.65,.5],[.1,1.2,-1.6]]],fn:(u,t)=>{const k=1-ss(at('d5','switches')+.2,at('d5','switches')+.35,t);PL[0].intensity*=k;PL[1].intensity*=.3+.7*k;raLamp.visible=k>.5}});
sh('d5','goes',{env:'inside',noShip:1,noSea:1,set:['radio'],who:'THE CALIFORNIAN',clk:[-6,-5],dim:.7,lights:[[2.2,-1,2.4,1.6,'#8fb0ff'],null],radio:[0,0,1],cam:[[0,[.9,2.0,2.5],[-2,.8,.4]],[1,[.5,1.9,2.2],[-2,.8,.4]]]});
sh('d5','five',{env:N,m:[-5,-4],spd:1,smoke:['#2b2f3c',.8],cam:[[0,[-22,7,330],[0,20,80]],[1,[-14,6,262],[0,21,80]]]});
// --- the iceberg
const BM=(u,t)=>berg_(bx_(t),bz(t),-2,.6);
sh('e1',null,{env:N,m:[-3,-2],spd:1,loc:1,deck:['look'],chap:['PART 3','ICEBERG'],cam:[[0,[5.4,32.2,108],[0,30.5,98]],[1,[3.2,31.6,104],[0,30.7,98]]]});
sh('e1','those',{env:N,m:[-2,-1],spd:1,loc:1,deck:['look'],cam:[[0,[1.9,32.6,96.4],[-.6,24,200]],[1,[1.7,32.2,96.9],[-.6,25,200]]]});
sh('e2',null,{env:N,m:[-.7,-.6],spd:1,loc:1,deck:['look'],fn:BM,bk:.42,cam:[[0,[1.8,32.2,96.7],[-.8,22,260]],[1,[1.6,31.9,97.2],[-.8,20,260]]]});
sh('e2','he',{env:N,m:[-.6,-.5],spd:1,loc:1,deck:['look'],fn:BM,cam:[[0,[2.3,31.3,102.6],[0,30.9,98.4]],[1,[1.9,31.2,101.8],[0,31,98.4]]]});
sh('e2','iceberg',{bk:.7,env:N,m:[-.5,-.4],spd:1,loc:1,fn:BM,cam:[[0,[3,19.5,116],[-1,14,220]],[1,[2,18.5,124],[-1,14,220]]]});
sh('e3',null,{env:'inside',noShip:1,set:['bridge'],br:'f',seaY:-19,clk:[-.4,-.3],lights:[[7,0,2.8,.6],[4,-2,1.9,1.6]],cam:[[0,[3.1,2.0,2.4],[-.7,1.5,-3]],[1,[1.7,1.9,1.5],[-.4,1.55,-3]]],fn:(u,t)=>{berg_(6,-250+60*u,-20,1);wheel.rotation.z=-5*ss(L.e3.start+1.2,L.e3.start+3.6,t);tele.forEach(h=>h.rotation.z=2.2*Math.sin(ss(L.e3.start+3,L.e3.start+4.6,t)*5)*.6)}});
sh('e3','but',{env:N,m:[-.3,-.15],spd:1,smoke:['#2b2f3c',.7],fn:BM,cam:[[0,[72,64,40],[-8,4,160]],[1,[60,52,60],[-12,5,160]]]});
sh('e3',['and',1],{env:N,m:[-.15,-.1],spd:1,fn:BM,cam:[[0,[34,9,172],[-8,14,104]],[1,[30,8,164],[-10,14,100]]]});
sh('e4',null,{env:N,m:[-.1,-.05],spd:1,fn:BM,loc:1,cam:[[0,[5,20.6,100],[-12,15,180]],[1,[4,19.8,104],[-18,15,160]]]});
sh('e4',['then',0],{env:N,m:[0,.3],spd:1,fn:(u,t)=>{BM(u,t);TT.root.position.x=.12*Math.sin(t*38)*ss(hit-.1,hit+.1,t)*(1-ss(hit+2.5,hit+4,t))},cam:[[0,[30,30,150],[-16,8,96]],[.45,[26,26,132],[-18,8,78]],[1,[26,30,96],[-20,10,30]]]});
sh('e5',null,{env:'inside',noShip:1,noSea:1,set:['corr'],clk:[1,2.5],lights:[[7,0,2.5,8],[7,0,2.5,-4]],cam:[[0,[.25,1.75,15.5],[0,1.4,0]],[1,[0,1.7,12.8],[0,1.4,0]]]});
sh('e5','on',{env:N,m:[4,6],deck:['ice'],loc:1,iceD:1,cam:[[0,[-.5,15.6,94],[-6,11.3,86]],[1,[-2.5,14.2,93.4],[-5.6,11.4,86.6]]],fn:(u,t)=>{const k=(t*.55)%1,b=Math.floor(t*.55)%2;kick.position.set(mix(-5,-3.6,b?1-k:k),11.3+.5*Math.sin(k*3.14),mix(87,88.6,b?1-k:k));kick.rotation.set(t*5,t*3,0)}});
sh('e6',null,{env:'under',m:[6,7],noSea:1,gash:1,cam:[[0,[-92,-17,168],[-8,-4,84]],[1,[-58,-11,140],[-10,-4,84]]],fn:()=>berg_(-64,-30,-2,.6)});
sh('e6','its',{env:'under',m:[7,8],noSea:1,gash:1,cam:[[0,[-27,-7.2,128],[-9,-5.2,100]],[1,[-27,-7.6,84],[-13,-5.6,62]]]});
// --- the math
sh('f1',null,{env:'inside',noShip:1,noSea:1,set:['boil'],hud:['BOILER ROOM 6','11:40 PM'],chap:['PART 4','THE MATH'],lights:[[44,-4,3,1,'#ff9440'],[40,7,3,2,'#ff9440']],cam:[[0,[9.5,3.2,10.5],[-9,2.2,0]],[1,[6.5,2.6,9.2],[-12,2,1]]],fn:(u,t)=>{const a=at('f1','bursts');fire(t);jet(t,ss(a-.1,a+.2,t));BOw.position.y=mix(-.05,.75,ss(a,a+5,t));BOw.visible=t>a}});
sh('f1','they',{env:'inside',noShip:1,noSea:1,set:['boil'],hud:['BOILER ROOM 6','11:40 PM'],lights:[[38,6,3,1,'#ff9440'],[26,12,5,6,'#ff6a4a']],cam:[[0,[6,2.6,-.6],[14,2,2.8]],[1,[8,2.4,-.3],[15,2,3]]],fn:(u,t)=>{fire(t);jet(t,1);BOw.visible=true;BOw.position.y=.75;const a=at('f1','drops');wdoor.position.y=mix(4.9,1.65,ss(a-.6,a+.15,t))},trW:[12.2,.35,3.1,1.57,1.4]});
sh('f2',null,{env:'inside',noShip:1,noSea:1,set:['mail'],clk:[20,21],lights:[[12,-3,3.4,1],[12,4,3.4,0]],cam:[[0,[6.2,2.9,5],[-1.5,1.1,-1.5]],[1,[4.6,2.5,4.5],[-1,1.2,-1]]],fn:(u,t)=>mail(t,.5+.12*u)});
sh('f2','bags',{env:'inside',noShip:1,noSea:1,set:['mail'],clk:[21,22],lights:[[12,-3,3.4,1],[12,4,3.4,0]],cam:[[0,[-5.5,1.7,3.4],[0,.6,-2]],[1,[-4.2,1.5,2.6],[1,.6,-2]]],fn:(u,t)=>mail(t,.64+.05*u)});
sh('f3',null,{env:'studio',cut:1,num:[0,6],clk:[22,24],cam:[[0,[-104,7,92],[0,1,90]],[1,[-90,4,88],[0,0,88]]],fn:(u,t)=>{cutTrim(mix(.02,.034,u),0);const w=['one','two','three','four','five','sixth'].map(x=>at('f3',x));lvs(i=>i<6?mix(-11.5,i==5?-9.2:-2.5+.4*i,ss(w[i]-.2,w[i]+.9,t)):-40)}});
sh('f4',null,{env:'studio',cut:1,num:[0,9],clk:[24,27],cam:[[0,[-128,10,76],[0,2,76]],[.5,[-112,8,74],[0,0,74]],[1,[-140,9,60],[0,-1,58]]],fn:(u,t)=>{const a=at('f4','when'),b=at('f4','spills')-.6;const th=mix(.034,.125,ss(a,L.f4.end+.5,t));cutTrim(th,0,-1.5*ss(a,L.f4.end,t));lvs(i=>{const wall=(i<3?7.6:4.6)-Math.sin(th)*EG[Math.min(i+1,15)]-1.5*ss(a,L.f4.end,t);if(i<5)return mix(-2.5+.4*i,Math.min(1.0,wall+.4),ss(a,b+.2,t));const s=b+(i-5)*1.55;return i<9?mix(i==5?-9.2:-12-Math.sin(th)*EG[i],Math.min(.3,wall+.2),ss(s,s+2,t)):-60})}});
sh('f5',null,{env:'inside',noShip:1,set:['bridge'],br:'a',seaY:-19,clk:[27,29],lights:[[7,.4,2.8,.8],[4,-2,2,2]],cam:[[0,[-1.9,1.85,2.6],[.7,1.45,-.7]],[1,[-1.1,1.75,1.9],[.7,1.5,-.6]]]});
sh('f5',['and',1],{env:N,m:[29,31],loc:1,deck:['calm'],cam:[[0,[-34,23.5,58],[-9,18,26]],[1,[-30,22.5,48],[-9,18,16]]]});
sh('f5b',null,{env:'inside',noShip:1,noSea:1,set:['corr'],clk:[31,33],tilt:.02,lights:[[7,0,2.5,8],[7,0,2.5,-4]],cam:[[0,[-.35,1.8,14.5],[.1,1.35,4]],[1,[-.2,1.7,11.8],[.1,1.35,0]]]});
sh('f5b','its',{env:N,m:[33,35],loc:1,deck:['calm'],cam:[[0,[-10.1,19.4,62],[-8.9,18.4,36]],[1,[-9.8,19.2,54],[-8.9,18.4,26]]],tr:[-9.9,17.1,46,.2,0]});
// --- the calls
sh('g1',null,{env:'inside',noShip:1,noSea:1,set:['radio'],who:'THE TITANIC',clk:[35,36],chap:['PART 5','CALLING FOR HELP'],lights:[[9,-.6,2.4,.2],[4,1.6,2.3,1]],radio:[1,1,0],tilt:.03,cam:[[0,[2.5,1.95,1.6],[-.4,1.15,-1.7]],[1,[1.9,1.8,1.0],[-.4,1.15,-1.7]]]});
sh('g1',['first',0],{env:'inside',noShip:1,noSea:1,set:['radio'],who:'THE TITANIC',clk:[36,40],lights:[[7,-.6,2.4,.2],[4,1.6,2.3,1]],radio:[1,2,0],tilt:.03,cam:[[0,[-1.0,1.75,-.55],[-.9,1.3,-2]],[1,[-.7,1.65,-.75],[-.95,1.3,-2]]]});
sh('g2',null,{env:N,noShip:1,set:['field','cali'],clk:[40,42],hull:[.62,.51],cam:[[0,[46,15,70],[-10,15,-60]],[1,[40,16,62],[-14,15,-60]]],fn:(u,t)=>{farG.visible=true;farG.position.set(-330,9,-1300);farG.scale.setScalar(38)}});
sh('g2','but',{env:'inside',noShip:1,noSea:1,set:['radio'],who:'THE CALIFORNIAN',clk:[42,44],dim:.7,lights:[[2.2,-1,2.4,1.6,'#8fb0ff'],null],radio:[0,0,1],cam:[[0,[1.2,2.1,2.6],[-1.4,.9,-.4]],[1,[.5,1.8,2.1],[-2,.8,.3]]]});
sh('g3',null,{env:'studio',set:['map'],noShip:1,noSea:1,clk:[45,46],map:[1,1],ms:.10,two:1,cam:[[0,[-23,11,36],[-25,0,23.4]],[1,[-24,7.5,31.5],[-25.3,0,24]]]});
sh('g3','her',{env:N,noShip:1,set:['field','carp'],fieldMove:1,spd:1,hull:[.62,.634],clk:[46,50],smoke:['#2b2f3c',.9],src:[0,33,0],cam:[[0,[-118,9,150],[0,11,10]],[1,[-92,11,104],[0,12,0]]]});
sh('g3',['tonight',0],{env:N,noShip:1,set:['field','carp'],fieldMove:1,spd:1,hull:[.62,.634],clk:[50,54],smoke:['#2b2f3c',.9],src:[0,33,0],cam:[[0,[44,11,190],[0,14,20]],[1,[34,8,150],[0,14,20]]],fn:(u,t)=>berg_(-58,90-150*u,-2,2)});
sh('g4',null,{env:N,noShip:1,set:['field','carp'],fieldMove:1,spd:1,hull:[.62,.634],clk:[54,56],smoke:['#2b2f3c',.9],src:[0,33,0],cam:[[0,[96,26,-120],[0,10,40]],[1,[84,22,-110],[0,10,40]]]});
sh('g4',['the',0],{env:N,m:[58,60],loc:0,cam:[[0,[175,13,205],[0,13,20]],[1,[158,12,180],[0,13,20]]]});
// --- the boats
sh('h1',null,{env:N,m:[65,66],deck:['boats'],left:1,chap:['PART 6','THE LIFEBOATS'],fn:(u,t)=>lower(t,mix(16.5,3,ss(0,1.1,u))),cam:[[0,[-50,15,90],[-13,12,55]],[1,[-40,8,80],[-14,8,56]]]});
sh('h2',null,{env:N,m:[66,68],loc:1,deck:['boats','calm'],left:1,cam:[[0,[-10.2,19.6,66],[-9,18.3,42]],[1,[-9.9,19.4,62.5],[-9,18.3,38]]]});
sh('h2','band',{env:N,m:[68,69],loc:1,deck:['band'],left:1,band:1,cam:[[0,[-13.2,19.2,15],[-8.6,18.2,18]],[1,[-12.8,19,14.4],[-8.6,18.3,18]]]});
sh('h2','and',{env:N,m:[69,70],deck:['boats'],left:1,fn:(u,t)=>lower(t,15.2-1.2*u),cam:[[0,[-14.4,21.2,49.4],[-16.3,11,58]],[1,[-14.8,21.6,50],[-17.3,7,58]]]});
sh('h3',null,{env:N,m:[70,85],deck:['boats'],left:3,wb:3,rk:'h3',cam:[[0,[-225,9,200],[0,58,20]],[1,[-208,10,178],[0,60,20]]]});
sh('h3',['on',1],{env:N,noShip:1,set:['field','cali'],clk:[85,90],hull:[.62,.51],cam:[[0,[-1.9,19.35,24.9],[-40,23,3]],[1,[-2.3,19.2,24.4],[-40,23,3]]],far:1});
sh('h3','he',{env:N,noShip:1,set:['field','cali'],clk:[90,94],hull:[.62,.51],far:1,cam:[[0,[95,14,86],[0,14,0]],[1,[84,16,70],[0,14,0]]]});
sh('h4',null,{env:N,m:[95,98],deck:['boats'],left:6,wb:5,cam:[[0,[-120,11,232],[0,10,70]],[1,[-96,9,196],[0,10,60]]]});
sh('h4',['the',1],{env:N,m:[98,108],deck:['boats'],left:10,wb:7,cam:[[0,[-104,6,60],[-10,12,20]],[1,[-92,5.5,44],[-10,13,10]]],fn:(u,t)=>{lower(t,mix(13,1,u),-1,-37);boatAt(CL[2],-62,30,-1.2,t)}});
sh('h5',null,{env:'inside',noShip:1,noSea:1,set:['stair'],clk:[108,110],tilt:.075,lights:[[42,0,10,3],[24,0,6,12]],cam:[[0,[-6.5,4.2,12.5],[1.5,4.6,-5]],[1,[-5,4.4,11],[1.5,4.8,-5]]]});
sh('h5',['in',1],{env:'inside',noShip:1,noSea:1,set:['corr'],clk:[110,112],tilt:.06,lights:[[6,0,2.5,8],[5,0,2.5,-4]],wet:1,cam:[[0,[.3,1.75,14],[0,1.2,2]],[1,[.1,1.7,11.5],[0,1.2,0]]],late:'third'});
sh('h6',null,{env:'inside',noShip:1,noSea:1,set:['eng'],clk:[112,118],tilt:.05,lights:[[40,-4,8,3],[34,7,6,4]],cam:[[0,[11,4.4,9.5],[-1,3.4,-4]],[1,[7,3.4,8.6],[-1,3.4,-4]]],fn:(u,t)=>{crank(t);ENw.position.y=.12}});
sh('h6','not',{env:N,m:[120,122],deck:['boats'],left:10,wb:10,cam:[[0,[-170,8,-70],[0,14,0]],[1,[-150,8,-50],[0,14,6]]]});
sh('h6b',null,{env:N,m:[124,126],loc:1,left:10,pair:1,cam:[[0,[-13.4,19.2,30.4],[-9.3,18.35,26.9]],[1,[-12.5,18.95,29.1],[-9.3,18.4,26.9]]]});
sh('h6b','so',{env:N,m:[126,129],loc:1,left:10,pair:1,deck:['boats'],cam:[[0,[-12.6,18.9,24.2],[-9.3,18.4,27.1]],[1,[-13.3,19.2,22.8],[-9.3,18.4,27.1]]]});
sh('h7',null,{env:N,m:[145,146],deck:['stern','boats'],left:14,wb:12,cam:[[0,[-92,7,130],[0,8,52]],[1,[-80,6,112],[0,9,46]]]});
sh('h7','more',{env:N,m:[146,147],loc:1,half:1,deck:['stern'],left:14,cam:[[0,[-6,24.5,-72],[0,14.5,-112]],[1,[-3,22.5,-78],[0,15,-116]]]});
sh('h7',['the',2],{env:'inside',noShip:1,set:['bridge'],br:'s',seaY:-3.2,clk:[147,149],tilt:-.13,lights:[[5,0,2.8,.8],null],cam:[[0,[3.4,1.9,1.6],[.4,1.5,-2.6]],[1,[2.8,1.8,.9],[.5,1.55,-2.6]]]});
// --- the end
sh('i1',null,{env:N,m:[152,154],deck:['stern'],left:14,wb:12,chap:['PART 7','THE END'],f1:1,splash:1,cam:[[0,[-104,15,118],[0,14,34]],[1,[-88,12,100],[0,14,26]]]});
sh('i1',['and',1],{env:N,m:[154,155.6],deck:['stern'],left:14,wb:12,f1:2,cam:[[0,[78,5,-196],[0,18,-106]],[1,[66,7,-182],[0,22,-104]]]});
sh('i2',null,{env:N,m:[155.6,156],loc:1,deck:['band'],left:14,band:1,cam:[[0,[-13.3,19.3,21.6],[-8.6,18.3,17.6]],[1,[-12.5,19.1,22.2],[-8.6,18.4,17.6]]]});
const tOff=at('i3','go'),tBl=at('i3','blink'),tBr=at('i3','steel'),tFl=at('i4','back'),tUp=at('i4','then'),tDn=at('i5','slides');
const brk=t=>{const k=ss(tBr,tBr+2.6,t),s=ss(tBr+1.2,L.i4.start+4.5,t);const th0=.35;setHalf(0,mix(th0,.80,k),-28,-3*k-120*s);const back=ss(tBr+.2,tBr+3.2,t),up=ss(tUp,tUp+6.5,t),dn=Math.pow(ss(tDn-.6,tDn+4.2,t),1.4);const th=mix(mix(th0,.05,back),1.36,up);setHalf(1,th,mix(-28,-62,back),mix(0,-2,back)-13*up-118*dn,.0,.35*up);TT.tearM.forEach(m=>m.visible=k>.01);seaU.ship.value=1;seaU.th.value=Math.tan(Math.min(.35,th))*(1-up);seaU.pz.value=-40};
const END=(u,t)=>{shU.lit.value=t<tBl?1:t<tBl+.16?.05:t<tOff?.9:Math.max(0,.55*(1-ss(tOff,tOff+.3,t)));if(t>tBr)brk(t)};
sh('i3',null,{env:N,m:[157.6,158],deck:['stern'],left:14,wb:12,f1:2,fn:END,cam:[[0,[178,12,-150],[0,20,-40]],[1,[168,11,-140],[0,20,-40]]]});
sh('i3','then',{env:N,m:[158,158.4],deck:['stern'],left:14,wb:12,f1:2,fn:END,splash:2,cam:[[0,[118,9,10],[0,18,-30]],[1,[108,9,-6],[0,17,-32]]]});
sh('i4',null,{env:N,m:[158.4,159.3],left:14,wb:12,f1:2,fn:END,splash:2,cam:[[0,[196,8,-130],[0,16,-56]],[.5,[190,8,-128],[0,18,-60]],[1,[176,7,-122],[0,32,-62]]]});
sh('i5',null,{env:N,m:[160,160],left:14,wb:14,f1:2,fn:(u,t)=>{END(u,t);boatAt(CL[0],146,-112,-1.2,t)},splash:3,cam:[[0,[160,3.6,-124],[0,28,-62]],[.55,[158,3.8,-122],[0,14,-62]],[1,[157,4,-121],[0,12,-62]]]});
sh('i5b',null,{env:N,noShip:1,clk:[162,175],cam:[[0,[-15,3.4,17],[0,2,0]],[1,[-11,2.8,13.5],[0,2.1,-2]]],fn:(u,t)=>{boatAt(CL[0],0,0,.9,t);boatAt(CL[2],19,-22,.3,t);boatAt(CL[1],-30,-40,1.3,t)}});
// --- after
sh('j1',null,{env:N,noShip:1,clk:[175,185],set:['deb'],chap:['PART 8','THE COLD'],lights:[[30,5,5,8,'#b9ceff'],[26,-8,5,-4,'#b9ceff']],cam:[[0,[0,3.4,22],[1,.4,0]],[1,[0,2.3,13],[2,.9,-8]]],fn:(u,t)=>{boatAt(CL[0],13,-24,.9,t);boatAt(CL[2],-22,-44,1.6,t)}});
sh('j2',null,{env:N,noShip:1,clk:[185,195],cam:[[0,[-10,9,13],[0,.6,0]],[1,[-7.5,7,11],[0,.7,0]]],fn:(u,t)=>{boatAt(CL[1],0,0,.5,t);boatAt(CL[2],26,-18,-.4,t)}});
sh('j2','officer',{env:N,noShip:1,clk:[195,210],set:['deb'],cam:[[0,[-12,3,15],[0,1.6,0]],[1,[-8.5,2.4,12],[0,1.7,1]]],fn:(u,t)=>boatAt(LOWE,0,-4+6*u,0,t)});
sh('j3',null,{env:N,noShip:1,clk:[255,262],cam:[[0,[-9,3,14],[6,4,-60]],[1,[-7.5,2.7,12],[8,4,-60]]],fn:(u,t)=>{boatAt(CL[0],0,0,2.6,t);farG.visible=true;farG.position.set(130,10,-900);farG.scale.setScalar(34+6*u);}});
sh('j3','and',{env:'dawn',noShip:1,set:['field','carp'],clk:[310,322],carpAt:[30,-190,.9],cam:[[0,[-34,9,58],[6,6,-60]],[1,[-28,14,50],[8,8,-60]]],fn:(u,t)=>{boatAt(CL[0],-8,16,2.7,t);boatAt(CL[2],16,-14,2.4,t);boatAt(CL[1],-30,-40,2.6,t)}});
sh('j3',['theres',1],{env:'dawn',noShip:1,set:['field','carp'],clk:[322,336],carpAt:[30,-190,.9],cam:[[0,[-150,95,210],[10,0,-100]],[1,[-120,120,190],[10,0,-120]]],fn:(u,t)=>{boatAt(CL[0],-8,16,2.7,t);boatAt(CL[2],16,-14,2.4,t);boatAt(CL[1],-30,-40,2.6,t)}});
sh('j4',null,{env:'dawn',noShip:1,set:['field','carp'],clk:[336,520],cam:[[0,[-74,13,74],[0,10,6]],[1,[-62,11,58],[0,10,4]]],fn:(u,t)=>{boatAt(CL[0],-14,24,.1,t);boatAt(CL[2],-15,8,0,t);boatAt(CL[1],-27,38,.5,t)}});
sh('j4b',null,{env:N,noShip:1,set:['dock'],hud:['APRIL 15, 1912','NEW YORK'],paper:1,lights:[[60,34,12,60],[50,30,12,20]],cam:[[0,[37,6.4,84],[25,6.2,50]],[1,[36,6.2,80],[25,6.2,46]]],sh:60});
sh('j4b','three',{env:N,noShip:1,set:['dock','carp','rain'],carpAt:[10.2,0,0],hud:['APRIL 18, 1912','NEW YORK'],lights:[[80,30,14,40],[70,28,14,-30]],cam:[[0,[46,15,86],[14,9,0]],[1,[43,12,70],[14,9,-10]]],sh:80});
// --- the wreck
sh('k1',null,{env:D_,noShip:1,hud:['ABOVE THE WRECK','1985'],chap:['PART 9','FOUND'],cam:[[0,[0,34,60],[0,14,-200]],[1,[0,12,10],[0,-6,-60]]]});
sh('k1','then',{env:'abyss',noShip:1,noSea:1,dive:1,snow:1,hud:['DEPTH','dive'],cam:[[0,[7,0,9],[0,.5,0]],[1,[5.6,1.4,7.6],[0,0,0]]]});
sh('k1',['and',1],{env:'abyss',noShip:1,noSea:1,set:['floor'],snow:1,rov:[[17,10,-104],[15,8.6,-107]],spotT:[9,3,-118],hud:['DEPTH','3,800 M'],cam:[[0,[-5,7.2,-96],[8,3,-117]],[1,[0,5.2,-104],[9,3,-118]]]});
sh('k2',null,{env:'abyss',noSea:1,set:['floor'],wreck:0,snow:1,rov:[[-9,21,152],[-5,19.5,146]],spotT:[0,16,124],hud:['DEPTH','3,800 M'],cam:[[0,[-27,13,172],[0,13.5,122]],[1,[-17,18.5,156],[0,15,118]]]});
sh('k2',['the',2],{env:'abyss',noSea:1,set:['floor'],wreck:1,snow:1,rov:[[-34,26,-78],[-32,24,-84]],spotT:[0,10,-110],hud:['DEPTH','3,800 M'],cam:[[0,[-58,22,-52],[0,9,-108]],[1,[-50,19,-64],[0,9,-110]]]});
sh('k2','that',{env:'abyss',noSea:1,set:['floor'],wreck:2,snow:1,rov:[[-7,15,-52],[-4,13,-48]],spotT:[0,6,-21],hud:['DEPTH','3,800 M'],cam:[[0,[-22,14,-62],[0,8,-20]],[1,[-14,11,-54],[0,8,-20]]]});
sh('k3',null,{env:D_,spd:1,extra:1,left:14,loc:1,deck:['calm'],hud:['AFTER 1912','NEW RULES'],cam:[[0,[-50,30,86],[-8,18,20]],[1,[-40,25,62],[-8,18,8]]],sh:90});
sh('k3','radios',{env:'inside',noShip:1,noSea:1,set:['radio'],hud:['AFTER 1912','NEW RULES'],lights:[[9,.9,1.9,-.6],[5,-1,2.4,1.4]],radio:[1,1,0],cam:[[0,[2.3,1.8,.9],[0,1.2,-1.7]],[1,[1.8,1.7,.5],[0,1.2,-1.7]]]});
sh('k3',['and',1],{env:D_,noShip:1,hud:['NORTH ATLANTIC','TODAY'],cam:[[0,[-70,30,120],[0,26,0]],[1,[-56,34,104],[4,30,0]]],fn:(u,t)=>{berg_(0,0,-2,1);const a=-.9+u*1.3;PLN.visible=true;PLN.position.set(Math.sin(a)*60+4,50,Math.cos(a)*40-24);PLN.rotation.set(0,a+1.57,-.25,'YXZ')},sh:90});
sh('k4',null,{env:N,m:[-30,-30],hudOff:1,spd:1,smoke:['#2b2f3c',.9],cam:[[0,[-150,24,170],[0,15,20]],[1,[-138,22,150],[0,15,16]]]});
sh('k4','one',{env:'inside',noShip:1,noSea:1,set:['radio'],hudOff:1,lights:[[9,-.6,2.4,.2],[4,1.6,2.3,1]],radio:[1,1,0],cam:[[0,[-2.1,1.7,.2],[.35,1.15,-1.7]],[1,[-1.8,1.6,-.1],[.35,1.2,-1.6]]]});
sh('k4',['a',0],{env:N,m:[-30,-30],hudOff:1,spd:.45,cam:[[0,[36,6,160],[0,9,90]],[1,[32,5.5,148],[0,9,84]]]});
sh('k4',['a',1],{env:'inside',noShip:1,noSea:1,set:['radio'],hudOff:1,lights:[[6.5,.9,1.9,-.9],[2.4,-1,2.4,1.4]],radio:[1,1,0],cam:[[0,[1.8,1.75,.9],[.1,1.15,-1.6]],[1,[1.5,1.65,.5],[.1,1.2,-1.6]]]});
sh('k4','change',{env:N,m:[-30,-30],hudOff:1,spd:1,smoke:['#2b2f3c',.9],cam:[[0,[95,66,-60],[-20,4,50]],[1,[80,58,-90],[-30,6,20]]],fn:(u,t)=>berg_(-96,170-150*u,-2,.6)});
sh('k5',null,{env:'dawn',spd:1,smoke:['#4a4048',.7],hudOff:1,sun:[.35,.15,.92],loc:1,tr:[0,14.55,127.5,0,0],cam:[[0,[-5.5,18.4,112],[2,17.2,150]],[1,[-3.4,17.6,117.5],[2,17.4,150]]],sh:60});
sh('k5','and',{env:'dawn',spd:1,smoke:['#4a4048',.7],hudOff:1,sun:[.35,.15,.92],cam:[[0,[-70,14,-150],[0,20,60]],[1,[-110,30,-230],[0,18,60]]],sh:170});
SH.sort((a,b)=>a[0]-b[0]);
const shotAt=t=>{let i=0;while(i<SH.length-1&&t>=SH[i+1][0])i++;return i};
const uOf=(t,i)=>(t-SH[i][0])/((i<SH.length-1?SH[i+1][0]:DUR+.1)-SH[i][0]);
const clkOf=(o,u)=>{const c=o.clk||o.m;return c?mix(c[0],c[1],clamp(u)):null};
const _v=new T.Vector3();
function cam(o,u,t){const K=o.cam,e=u<0?0:u>1?1:u*.82+.18*(u*u*(3-2*u));let P=cr(K,1,e),G=cr(K,2,e);if(u>1){const d=.05;const Pa=cr(K,1,1-d);P=P.map((v,i)=>v+(v-Pa[i])/d*(u-1)*.8)}if(o.loc){const g=TT.G[o.half||0];P=g.localToWorld(new T.Vector3(...P)).toArray();G=g.localToWorld(new T.Vector3(...G)).toArray()}
 const out=o.set&&/radio|corr|stair|bridge|mail|boil|eng/.test(o.set[0]);const k=out?.35:1;C.position.set(P[0]+Math.sin(t*.8)*.05*k,P[1]+Math.sin(t*1.1+1)*.05*k,P[2]+Math.cos(t*.7)*.05*k);C.up.set(0,1,0);C.lookAt(G[0],G[1],G[2]);if(o.tilt)C.rotateZ(out?o.tilt*.5:0);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);return[P,G]}
const SPL=[];for(let i=0;i<70;i++){const s=glowS(S,0,0,0,4,'#cfdcf2',.6);s.material.map=puffT;s.material.blending=T.NormalBlending;s.visible=false;SPL.push(s)}
function splash(t,x,y,z,w,k){SPL.forEach((s,i)=>{const u=(t*.6+hash(i,1))%1;s.visible=k>0;s.position.set(x+(hash(i,2)-.5)*w,y+9*u*(1-u)*(1+hash(i,3)*2),z+(hash(i,4)-.5)*w*.9);s.scale.setScalar(2+7*u);s.material.opacity=k*.42*Math.sin(Math.PI*u)})}
function update(t,i){const o=SH[i][1],u=uOf(t,i);env(o.env);if(o.sun)sunD.set(...o.sun).normalize();if(o.dim){hemi.intensity*=o.dim;sun.intensity*=o.dim}
 for(const k in SETS)SETS[k].visible=false;for(const s of o.set||[])SETS[s].visible=true;SETS.cut.visible=!!o.cut;SETS.dock.position.z=0;
 const m=o.m?mix(o.m[0],o.m[1],u):0;TT.root.visible=!o.noShip&&!o.cut;TT.root.position.set(0,0,0);TT.G.forEach(g=>g.visible=true);shU.lit.value=o.env==D_||o.env=='dawn'?.25:1;shU.rust.value=0;TT.tearM.forEach(q=>q.visible=false);
 seaW.visible=!o.noSea&&!o.cut;seaW.position.y=o.seaY||0;seaU.ship.value=o.noShip||o.cut?0:1;seaU.spd.value=o.spd||0;seaU.off.value=o.spd?t*11*(o.spd<1?.5:1):0;seaU.hs.value.set(1,1);if(o.hull){seaU.ship.value=.5;seaU.hs.value.set(...o.hull)}seaU.glow.value.w=0;bergM.userData.u.bk.value=o.bk||1;trim(Math.max(0,m));for(const z in TT.fun){const f=TT.fun[z];f.visible=true;f.rotation.set(0,0,0);f.position.set(0,19.5,+z)}TT.props.forEach((p,k)=>p.rotation.z=(o.spd?t*5:0)*(k%2?1:-1)+k);
 for(const k in deckP)for(const g of deckP[k])g.visible=!!(o.deck&&o.deck.includes(k));pairG.visible=!!o.pair;iceDeck.visible=!!o.iceD;GASH.visible=!!o.gash;extraB.visible=!!o.extra;boatsLeft(o.left||0);water(t,o.wb||0);
 BERG.visible=LB.visible=LOWE.visible=farG.visible=PLN.visible=PAPER.visible=snow.visible=false;RK.visible=false;CL.forEach(b=>b.visible=false);ropes.forEach(b=>b.visible=false);SPL.forEach(s=>s.visible=false);ROV.visible=!!o.rov;spot.intensity=0;bubbles(t,!!o.gash);if(S.userData.rovBack){FL.add(ROV);S.userData.rovBack=0}
 const l=o.lights||[];lights(l[0],l[1]);smoke(t,o.smoke?o.smoke[1]:0,o.smoke?o.smoke[0]:'#fff',9,0,[48,21,-7],o.src);
 for(const n of['stair','corr','radio','eng','bridge'])SETS[n].rotation.set(0,0,0);if(o.tilt&&o.set)for(const n of o.set)SETS[n].rotation.x=o.tilt*.8;COw.position.y=o.wet?.16+.25*ss(at('h5',o.late)-.5,L.h5.end+.5,t):-3;
 jet(t,0);wdoor.position.y=4.9;BOw.visible=false;bubbles(t,!!o.gash);if(SETS.boil.visible)fire(t);
 CARP.position.set(0,0,0);CARP.rotation.y=0;if(o.carpAt){CARP.position.set(o.carpAt[0],0,o.carpAt[1]);CARP.rotation.y=o.carpAt[2]}FIELD.position.set(0,0,0);if(o.fieldMove)FIELD.position.set(70,0,120-(t-L.g3.start)*9);else if(o.set&&o.set.includes('cali'))FIELD.position.set(0,0,0);
 if(SETS.radio.visible){const[a,b,c]=o.radio||[1,1,0];opG.visible=!!a;bedG.visible=true;bedG.children[3].visible=bedG.children[4].visible=bedG.children[5].visible=!!c;raLamp.visible=!!a;const on=b&&Math.sin(t*13+3*Math.sin(t*2.3))>.1;spark.visible=!!on;spark.scale.setScalar(b==2?1.1:.6);if(on&&b==2)PL[0].color.set('#b8d4ff')}
 if(SETS.bridge.visible){BRf.visible=o.br=='f';BRa.visible=o.br=='a';BRs.visible=o.br=='s';wheel.rotation.z=0}
 for(const k of['stair','radio'])if(SETS[k].visible&&clkOf(o,u)!=null){const mm=(23*60+40+clkOf(o,u)+1440)%720;SETS[k].userData.h[0].rotation.z=-mm/720*6.283;SETS[k].userData.h[1].rotation.z=-(mm%60)/60*6.283}else if(SETS[k].visible){SETS[k].userData.h[0].rotation.z=1.2;SETS[k].userData.h[1].rotation.z=-1.6}
 if(o.f1){const a=at('i1','first'),k=o.f1==2?1:Math.pow(ss(a-.2,a+2.6,t),1.6);const f=TT.fun[48];f.rotation.set(.1*k,0,1.75*k);f.position.set(-13*k,19.5-9*k,48);f.visible=k<.995;if(o.splash==1){const s=ss(a+1.7,a+2.2,t)*(1-ss(a+4.5,a+6.5,t));splash(t,-34,0,46,26,s)}}
 if(SETS.map.visible){const k=mix(o.map[0],o.map[1],clamp(u)),n=Math.floor(k*(routeM.length-1));routeM.forEach((q,j)=>q.visible=j<=n);const p=routeM[n].position,q=routeM[Math.max(0,n-2)].position;const ms=o.ms||1;mapShip.position.set(p.x,.35,p.z);mapShip.rotation.y=Math.atan2(p.x-q.x,p.z-q.z);mapShip.scale.setScalar(ms);restM.forEach(r=>r.visible=!o.two);routeM.forEach(r=>r.scale.setScalar(o.two?.25:ms<1?.6:1));const iceOn=o.two?9:(t-L.d1.start)*2.6;mapIce.forEach((b,j)=>{b.visible=j<iceOn;b.scale.setScalar((o.two?.22:.55+.5*ms)*(.4+.5*hash(j,5)))});const P=[mapXY(-50.25,42.0),mapXY(-49.05,41.1)];mapS2.forEach((b,j)=>{b.visible=!!o.two;b.position.set(P[j][0],.35,P[j][2]);b.scale.set(.06,.06,.035).multiplyScalar(.09*1.0);b.rotation.y=-.9})}
 if(o.rk&&u<1.05){const k=t-SH[i][0]-.1;const f=rocket(k%4.6,6,20,60,k>4.6?108:102);hemi.intensity+=f*1.1;sun.intensity+=f*.8}
 if(o.far){FIELD.position.y=-13;farG.visible=true;farG.position.set(-1150,7,-620);farG.scale.setScalar(34);const k=(t-at('h3','on',1)+.2)%4.6;rocket(k,-1150,10,-620,185);rkL.intensity=0}
 if(o.band)VIO.forEach(([b,x],j)=>b.position.x=.13*Math.sin(t*3.1+j*1.3));
 if(o.snow){snow.visible=true;spot.intensity=0}
 if(o.wreck!==undefined){shU.lit.value=0;shU.rust.value=1;for(const z in TT.fun)TT.fun[z].visible=false;boatsLeft(14);TT.tearM.forEach(q=>q.visible=true);setHalf(0,.02,60,5.2);setHalf(1,-.06,-78,3.5,.16,0,0,0);TT.G[0].visible=o.wreck!=1;TT.G[1].visible=o.wreck==1}
 seaU.lit.value=shU.lit.value;
 if(o.dive){const d=t;if(ROV.parent!==S){S.add(ROV);S.userData.rovBack=1}ROV.visible=true;ROV.position.set(0,0,0);ROV.rotation.set(.12,.5+.2*u,0);snow.position.set(0,-20+((t*7)%20)-10,0);lights([9,2,3,4,'#bfe4ff'])}else snow.position.set(0,0,0);
 if(o.rov){const p=o.rov[0].map((v,k)=>mix(v,o.rov[1][k],u));ROV.position.set(...p);ROV.lookAt(...o.spotT);spot.position.set(...p);spot.target.position.set(...o.spotT);spot.target.updateMatrixWorld();spot.intensity=26;lights([20,p[0],p[1]+1,p[2],'#bfe4ff'])}
 if(o.cut)cutTrim(0,0);if(o.fn)o.fn(u,t,i);if(o.splash>1&&t>tBr){const z=o.splash==3?-62:-24;splash(t,0,0,z,38,o.splash==3?ss(tDn-1,tDn+1,t)*(1-ss(tDn+3.5,tDn+5.5,t)):ss(tBr,tBr+1,t)*(1-ss(tFl+3,tFl+5,t)))}
 TT.lampM.opacity=.75*shU.lit.value;seaU.lit.value=shU.lit.value;if(o.splash&&t>tDn+2.2)seaU.ship.value=0;TT.root.updateMatrixWorld(true);const[P,G]=cam(o,clamp(u,0,1.2),t);
 if(snow.visible&&!o.dive)snow.position.set(C.position.x,C.position.y-18,C.position.z);if(SETS.rain.visible)RN.position.set(C.position.x-12,C.position.y-20-((t*26)%9)+4,C.position.z-32);
 trav_.visible=false;if(o.tr){const p=onShip(o.tr[0],o.tr[1],o.tr[2]);moveTraveler(t,p.x,p.y,p.z,o.tr[3],o.tr[4])}if(o.trW){const q=o.trW;if(q[4])moveTraveler(t,q[0]+Math.min(4.6,5.6*u),q[1],q[2],q[3],q[4]);else moveTraveler(t,q[0],q[1],q[2],q[3],0)}
 if(o.paper){PAPER.visible=true;const k=ss(0,.12,u);const f=new T.Vector3(0,0,-1).applyQuaternion(C.quaternion),r=new T.Vector3(1,0,0).applyQuaternion(C.quaternion);PAPER.position.copy(C.position).addScaledVector(f,1.95).addScaledVector(r,.42);PAPER.position.y-=.02+(1-k)*1.4;PAPER.quaternion.copy(C.quaternion);PAPER.rotateY(-.22);PAPER.rotateZ(-.05+.015*Math.sin(t))}
 for(const f of folkAll)if(vis(f.m))setFolk(f,t);
 const out=o.set&&/radio|corr|stair|mail|boil|eng|bridge/.test(o.set[0]);const r=o.sh||(out?16:o.cut?150:o.loc?45:o.env=='abyss'?60:150);aimShadows(...(o.sh||o.loc||out||o.env=='abyss'?[mix(P[0],G[0],.8),mix(P[1],G[1],.6),mix(P[2],G[2],.8)]:[0,5,0]),r)}
// ---------- text on screen ----------
const fmt=m=>{let x=Math.round((23*60+40+m)*60)/60;x=((x%1440)+1440)%1440;let h=Math.floor(x/60),q=Math.floor(x%60);return[((h+11)%12+1)+':'+String(q).padStart(2,'0')+(h<12?' AM':' PM'),h<12]};
function mini(m,a){if(a<=0)return;const th=kf(PIT,m),pz=kf(PZ,m);const x0=1706,y0=212,k=.98;X.save();X.globalAlpha=a;X.fillStyle='rgba(8,14,28,.55)';X.beginPath();X.roundRect(x0-156,y0-62,312,112,12);X.fill();X.beginPath();X.roundRect(x0-156,y0-62,312,112,12);X.clip();X.translate(x0+pz*k,y0);X.rotate(th);X.translate(-pz*k,0);X.fillStyle='#f3f3ee';X.fillRect(-88*k,-19*k,158*k,9*k);X.fillStyle='#e09a4a';for(const z of[48,21,-7,-37])X.fillRect((z-3)*k,-41*k,6.5*k,23*k);X.fillStyle='#1b1d26';X.strokeStyle='#e8e8e8';X.lineWidth=2.5;X.beginPath();X.moveTo(-134*k,-13*k);X.lineTo(134*k,-13*k);X.lineTo(130*k,10*k);X.lineTo(-120*k,10*k);X.closePath();X.fill();X.stroke();X.restore();X.save();X.globalAlpha=a*.62;X.fillStyle='#1f7fc0';X.beginPath();X.roundRect(x0-156,y0,312,50,[0,0,12,12]);X.fill();X.globalAlpha=a;X.fillStyle='#bfe9ff';X.fillRect(x0-156,y0-1,312,3);X.restore()}
const CO_L=[];const co=(l,w,d,a,b)=>{const s=at(l,...(Array.isArray(w)?w:[w]));CO_L.push([s-.1,s+d,a,b])};
co('a2','2200',4,'2,200+',' PEOPLE ON BOARD');co('b2','269',3.4,'269 M',' LONG');co('b3','twenty',4.6,'29 BOILERS,',' 600 TONS A DAY');co('b4','sixteen',3.2,'16',' SECTIONS');co('b4','remember',3.2,'SAFE WITH',' 4 FLOODED');co('b5','hold',5.5,'1,178 SEATS,',' 2,200+ PEOPLE');co('d1','at',5.5,'6+',' ICE WARNINGS');co('d3','no',2.8,'NO WIND,',' NO MOON');co('d4','shut',2.6,'“SHUT UP,',' I AM BUSY”');co('e1','they',3.6,'NO',' BINOCULARS');co('e2','iceberg',2.4,'ICEBERG,',' RIGHT AHEAD');co('e3','fifty',3.6,'52,000 TONS',' AT 11 M/S');co('e4','1140',4.6,'IMPACT',' ON THE RIGHT SIDE');co('e6','12',5.2,'12 SQ FT',' OF OPENINGS');co('f3','she',5,'5 FLOODED.',' LIMIT IS 4');co('f5',['an',1],4.6,'90 MINUTES',' LEFT, MAYBE');co('g1','cqd',2,'CQD',' CQD  CQD');co('g1','sos',2.6,'SOS',' SOS  SOS');co('g3','fifty',4,'CARPATHIA,',' 58 MILES AWAY');co('g3','seventeen',4,'17',' KNOTS');co('g4','three',2.2,'RESCUE:',' 3+ HOURS');co('g4','has',1.4,'TITANIC:',' 2 HOURS');co('h1','sixty',4.2,'65 SEATS,',' UNDER 30 PEOPLE');co('h5','first',3,'1ST CLASS:',' 6 IN 10 LIVED');co('h5','third',3.4,'3RD CLASS:',' 1 IN 4 LIVED');co('h6b','ida',5,'IDA & ISIDOR',' STRAUS');co('h7','fifteen',4,'1,500+',' STILL ON BOARD');co('j1','two',4,'WATER:',' -2°C / 28°F');co('j2','hundreds',4.4,'HUNDREDS',' OF EMPTY SEATS');co('j2','officer',5,'OFFICER',' HAROLD LOWE');co('j4','705',2.6,'705',' SAVED');co('j4','fifteen',2.4,'~1,500',' LOST');co('k2','600',4,'BOW AND STERN:',' 600 M APART');co('k3','enough',3,'1.',' A SEAT FOR EVERYONE');co('k3','day',2.6,'2.',' RADIO DAY AND NIGHT');co('k3','patrol',4.4,'3.',' THE ICE PATROL');co('k4','one',1.6,'1.',' THE WARNING');co('k4','slower',1.2,'2.',' THE SPEED');co('k4','radio',1.9,'3.',' THE RADIO');
for(const c of CO_L)for(const d of CO_L)if(d[0]>c[0]+.01&&d[0]<c[1])c[1]=d[0]-.02;
const TG=[];const tg=(l,w,d,s,p,o={})=>{const a=w?at(l,...(Array.isArray(w)?w:[w])):L[l].start;TG.push([a,a+d,s,p,o])};
tg('b2','269',6,'TITANIC  269 M',()=>[0,262,0],{up:30,y0:110});tg('b2','taller',6,'TALLEST BUILDING  213 M',()=>[-140,212,0],{up:20,y0:110});tg('b2','only',3.6,'EIFFEL TOWER  300 M',()=>[130,300,0],{up:30,y0:110});
tg('d1','all',7,'ICE WARNINGS',()=>{const p=mapXY(-50.6,42.6);return[p[0],1,p[2]]},{up:170});tg('d2',null,3.4,'TITANIC',()=>mapShip.position.toArray(),{up:130});tg('d3','iceberg',2.4,'ICEBERG',()=>[0,24,0],{up:110});
tg('d4',['californian',0],2.6,'THE CALIFORNIAN',()=>[0,26,0],{up:110});tg('e2','black',2.4,'?',()=>[bx_(pU.tm.value),24,bz(pU.tm.value)],{up:90});
tg('g2',null,4.4,'TITANIC',()=>[-330,12,-1300],{up:120});tg('g3',['carpathia',0],2.2,'CARPATHIA',()=>{const p=mapXY(-49.05,41.1);return[p[0],.4,p[2]]},{up:110,col:'#8df0a8'});tg('g3','fifty',3.6,'TITANIC',()=>mapShip.position.toArray(),{up:190,y0:130});tg('g3','fifty',3.6,'CALIFORNIAN',()=>{const p=mapXY(-50.25,42.0);return[p[0],.4,p[2]]},{up:30,y0:250,col:'#ffa884'});
tg('h3','californian',3.2,'TITANIC’S ROCKETS',()=>[-1150,190,-620],{up:90});tg('h5','out',0.01,'',()=>[0,0,0]);tg('i1','propellers',2.6,'PROPELLERS',()=>onShip(0,-5,-120,1).toArray(),{up:120});tg('j3','carpathia',2.2,'CARPATHIA',()=>[130,16,-900],{up:110});tg('k1','boiler',.75,'A BOILER',()=>[9,5,-118],{up:130});tg('k2','then',3,'THE BOW',()=>onShip(0,16,130,0).toArray(),{up:130});tg('k2','stern',3.4,'THE STERN',()=>onShip(0,14,-110,1).toArray(),{up:130});
tg('f2','mail',3,'MAIL ROOM',()=>[-2,2.6,-5.4],{up:60});
function graphics(t){const i=shotAt(t),o=SH[i][1],u=uOf(t,i),m=clkOf(o,u);
 if(o.num&&SETS.cut.visible)for(let k=o.num[0];k<o.num[1];k++){const p=cutS.localToWorld(new T.Vector3(-1,-8,(EG[k]+EG[k+1])/2));const q=proj(p.x,p.y,p.z);if(lv.value[k]>p.y-2.2)tx(String(k+1),q[0],q[1]+20,'800 66px BC',k<4?YE:'#ff6b4a','center',10)}
 for(const[a,b,s,p,q]of TG){const k=fade(t,a,b,.25,.2);if(k>0&&s)tag(s,p(),k,q.up||120,q.col||CY,56,q.y0)}
 if(o.who){X.globalAlpha=1;tx('RADIO ROOM,',66,300,'800 46px BC',WH,'left',8);X.font='800 46px BC';tx(' '+o.who,66+X.measureText('RADIO ROOM,').width,300,'800 46px BC',CY,'left',8)}
 if(!o.hudOff){if(m!=null&&!(o.hud)){const left=160-m;const[s]=fmt(m);if(t>hit-.05&&left>0&&m>=0){const h=Math.floor(left/60),q=Math.max(1,Math.ceil(left%60));const hh=q==60?h+1:h,qq=q==60?0:q;counter("SHIP'S TIME",s,'SHE SINKS IN',(hh?hh+' H ':'')+qq+' MIN');}else if(m>=160&&m<200&&t>tDn+3.6)counter("SHIP'S TIME",s,'TITANIC','IS GONE');else counter("SHIP'S TIME",s);}else if(o.hud){const v=o.hud[1]=='dive'?(Math.round(mix(250,3800,clamp(u))/10)*10).toLocaleString('en-US')+' M':o.hud[1];counter(o.hud[0],v)}}
 if(m!=null&&m>=.5&&m<158.2&&t>hit+1&&!o.hudOff&&!o.hud&&t<tBr&&t>L.b1.start)mini(m,1);
 callouts(CO_L,t);
 if(o.chap){const a=SH[i][0]+.35;chapter(o.chap[0],o.chap[1],fade(t,a,a+3.2,.35,.35))}
 if(o.title){const a=SH[i][0]+.5,k=fade(t,a,SH[i+1][0]-.4,.5,.4);X.globalAlpha=k;tx('TITANIC',960,470,'800 300px BC',WH,'center',20);tx('THE LAST NIGHT, MINUTE BY MINUTE',960,570,'800 78px BC',YE,'center',12);X.globalAlpha=1}
 if(t>DUR-2.6){X.fillStyle=`rgba(4,8,18,${.75*ss(DUR-1.4,DUR-.2,t)})`;X.fillRect(0,0,Wd,Ht)}}

window.SHT=SH.map((s,i)=>[s[0],i<SH.length-1?SH[i+1][0]:DUR]);console.error('shots '+SH.length);
// thumbnail: window.thumb() draws one 1920x1080 picture
window.thumb=()=>{const t=SH[1][0]+1;pU.tm.value=t;update(t,1);for(const d of Object.keys(deckP))for(const g of deckP[d])g.visible=false;hemi.intensity*=1.5;sun.intensity*=1.6;C.position.set(-150,14,-6);C.lookAt(0,30,-62);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);R.render(S,C);X.drawImage(R.domElement,0,0);const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(0,'rgba(4,8,20,.15)');g.addColorStop(.6,'rgba(4,8,20,0)');g.addColorStop(1,'rgba(4,8,20,.75)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('3 MINUTES LEFT',960,1010,'800 250px BC',YE,'center',34);return cv.toDataURL('image/jpeg',.94)};
