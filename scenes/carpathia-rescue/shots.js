// ---------- Carpathia film: new props on top of the Titanic world ----------
const K={d1:0,g3:0,far:0,wet0:1e9,wet1:1e9,f1:1e9,tBr:1e9,tDn:1e9,tFl:1e9};
const SH=[];const sh=(l,w,o)=>SH.push([w?at(l,...(Array.isArray(w)?w:[w]))-.12:(l=='a1'?0:L[l].start-.35),o]);
const N='night',D_='day';
// rope ladders, lights and people along the Carpathia's right side (x<0)
const LAD=new T.Group();CARP.add(LAD);{const rope=LM('#c9b48a');for(const z of[-30,-12,6,24]){for(const s of[-.32,.32])mesh(new T.CylinderGeometry(.08,.08,9.6,6),rope,-9.0,4.6,z+s*1.4,LAD);for(let y=.4;y<9.2;y+=.42)mesh(new T.BoxGeometry(.1,.1,.95),LM('#d8c49a'),-9.0,y,z,LAD);glowS(LAD,-9.4,10.2,z,4,'#ffc274',.85)}}
const LADP=new T.Group();LAD.add(LADP);folk(LADP,[[-9.35,5.6,-30,1.57,'beltF',.02],[-9.35,2.3,-12,1.57,'beltM',.02],[-9.35,7.0,6,1.57,'fur',.02],[-9.35,3.4,24,1.57,'beltF2',.02]]);
const CDK=new T.Group();CARP.add(CDK);folk(CDK,[...rnd(34,201,-7.4,-5.2,9.05,-40,30,['beltF','fur','lady3','beltM','suit2','beltF2','steward','officer'],-1.5),...rnd(24,207,-3,3,9.05,-46,-36,['steward','beltF','fur','lady4','suit3','beltM'])]);
const BLK=new T.Group();CARP.add(BLK);{const l=[];for(let i=0;i<40;i++)l.push([-6.6+1.2*hash(i,3),9.2+.15*Math.floor(hash(i,4)*4),-30+60*hash(i,5),1.2,.16,.8,hash(i,6)]);BLK.add(add(BLK,inst(box,LM('#8a7a62'),l)))}
// men standing on an upside-down lifeboat
const FLIP=new T.Group();S.add(FLIP);FLIP.visible=false;{const m=new T.Mesh(boatG,vcM);m.rotation.z=Math.PI;m.position.y=.55;m.castShadow=true;FLIP.add(m);const l=[];for(let i=0;i<14;i++)l.push([(i%2-.5)*.55+.08*hash(i,2),.56,-3.4+i*.52,(i%2?1:-1)*1.57+(hash(i,3)-.5)*.5,pick(i,['stoker','officer','suit2','beltM','night']),.03]);folk(FLIP,l)}
// green flare
const GREEN=glowS(S,0,0,0,10,'#7dff9a',1);GREEN.visible=false;const greenL=new T.PointLight('#7dff9a',0,90,1);S.add(greenL);
// silver cup and gold medal for the awards
const CUP=mk('cup');{B3(CUP,LM('#1a1410'),0,-.25,0,30,.5,30);B3(CUP,LM('#2a1c14'),0,.9,-.4,4,1.8,3);const pr=[[0,0],[.9,0],[.95,.12],[.35,.25],[.18,.6],[.2,1.2],[.55,1.55],[1.05,2.1],[1.25,2.9],[1.3,3.4],[1.22,3.45]].map(([r,y])=>new T.Vector2(r,y));const cup=mesh(new T.LatheGeometry(pr,48),new T.MeshPhongMaterial({color:'#c9ced6',specular:'#ffffff',shininess:120,emissive:'#202328'}),0,1.8,-.4,CUP);for(const s of[-1,1]){const h=mesh(new T.TorusGeometry(.55,.09,10,24,Math.PI),cup.material,s*1.3,4.6,-.4,CUP);h.rotation.z=s>0?-Math.PI/2:Math.PI/2}const md=new T.Group();md.position.set(3.2,1.84,.8);CUP.add(md);const gm=new T.MeshPhongMaterial({color:'#e2ad3c',specular:'#fff2c0',shininess:90,emissive:'#3a2808'});mesh(new T.CylinderGeometry(.75,.75,.1,48),gm,0,0,0,md);mesh(new T.TorusGeometry(.75,.06,8,48).rotateX(Math.PI/2),gm,0,.04,0,md);mesh(new T.CylinderGeometry(.5,.5,.12,40),new T.MeshPhongMaterial({color:'#c08a2a',specular:'#ffe6a0',shininess:60,emissive:'#2a1c06'}),0,.03,0,md);sc(mesh(box,LM('#7a1820'),0,.06,-1.2,md),.5,.04,1.3);CUP.userData.md=md;CUP.userData.cup=cup}
const cupL=new T.SpotLight('#fff3dc',0,40,.5,.6,1);S.add(cupL,cupL.target);
const TGB=new T.Group();S.add(TGB);TGB.visible=false;mesh(merge([[hullGeo(-134,134.3).scale(.07,.13,.09),'#2a2622',0],[new T.BoxGeometry(1.6,1.6,4).translate(0,2.2,-2),'#d9d2c0',0],[new T.CylinderGeometry(.4,.4,3,10).translate(0,3.8,0),'#2a2622',0]]),vcM,0,0,0,TGB);
// ---------- helpers ----------
const CNs={env:N,noShip:1,set:['field','carp'],spd:1,hull:[.62,.634],smoke:['#2b2f3c',.9],src:[0,33,0]};
const CN=(o)=>({...CNs,...o,fn:(u,t,i)=>{FIELD.position.set(70,0,160-(t-SH[i][0])*9);o.fn2&&o.fn2(u,t,i)}});
const CQ=(o)=>({env:N,noShip:1,set:['field','carp'],hull:[.62,.634],...o});
const DW=(o)=>({env:'dawn',noShip:1,set:['field','carp'],hull:[.62,.634],...o});
const RC=(o)=>({env:'inside',noShip:1,noSea:1,set:['radio'],who:'THE CARPATHIA',lights:[[8,.9,1.9,-.6],[4,-1,2.4,1.4]],radio:[1,1,0],...o});
const BRc=(o)=>({env:'inside',noShip:1,set:['bridge'],br:'f',seaY:-19,lights:[[7,0,2.8,.6],[4,-2,1.9,1.6]],...o});
const COR=(o)=>({env:'inside',noShip:1,noSea:1,set:['corr'],lights:[[6,0,2.5,8],[6,0,2.5,-4]],...o});
const MAPo=(o)=>({env:'studio',set:['map'],noShip:1,noSea:1,map:[1,1],ms:.10,two:1,...o});
const ROOM=n=>({env:'inside',noShip:1,noSea:1,set:[n]});
const R1=(a,b)=>[[0,a],[1,b]];const cm=(p0,g0,p1,g1)=>[[0,p0,g0],[1,p1,g1]];
const carpBoats=(t,n,far=1)=>{for(let k=0;k<n;k++){const b=WB[k];b.visible=true;const a=hash(k,40)*6.28,r=(40+90*hash(k,41))*far;b.position.set(-30+Math.cos(a)*r,-.1+.05*Math.sin(t+k),Math.sin(a)*r*1.4);b.rotation.set(0,Math.atan2(-b.position.x,-b.position.z),.015*Math.sin(t+k));row(b,t+k)}};
const ladB=(t,y=.0)=>{[[-13.3,-30],[-13.3,-12]].forEach(([x,z],k)=>boatAt(CL[k],x,z,0,t,y))};
// ---------- shots ----------
sh('a1',null,MAPo({clk:[40,41],cam:cm([-23,14,40],[-25,0,23.4],[-24,8,32],[-25.3,0,24])}));
sh('a1','heading',CQ({clk:[41,42],cam:cm([-150,12,200],[0,14,0],[-128,10,172],[0,14,0])}));
sh('a1','her',RC({clk:[42,43],radio:[1,0,0],cam:cm([2.2,1.95,1.3],[-.6,1.1,-1.6],[1.8,1.8,.8],[-.5,1.12,-1.6])}));
sh('a1','her',RC({who:"CAPTAIN'S CABIN",clk:[43,44],dim:.7,lights:[[2.2,-1,2.4,1.6,'#8fb0ff'],null],radio:[0,0,1],cam:cm([1.0,2.2,2.6],[-1.6,.85,-.2],[.4,1.9,2.1],[-2,.8,.3])}));
SH[SH.length-1][0]=at('a1','her',1)-.12;
sh('a2','one',RC({clk:[44,45],cam:cm([.9,1.85,.2],[.2,1.65,-.95],[.7,1.8,-.1],[.2,1.65,-.95])}));
sh('a2','other',BRc({clk:[45,46],cam:cm([3.1,2.0,2.4],[-.7,1.5,-3],[1.7,1.9,1.5],[-.4,1.55,-3])}));
sh('a2','drive',CN({clk:[46,48],cam:cm([96,26,-120],[0,10,40],[84,22,-110],[0,10,40])}));
sh('a2b',null,CN({clk:[48,50],dim:.8,cam:cm([-60,40,300],[0,10,0],[-50,30,250],[0,12,0])}));
sh('a3',null,CN({clk:[50,52],title:1,cam:cm([-46,9,275],[0,20,60],[-26,6,205],[0,20,60])}));
// part 1
sh('b1',null,{env:D_,noShip:1,set:['carp'],hull:[.62,.634],spd:1,smoke:['#5a5450',.6],src:[0,33,0],hud:['RMS CARPATHIA','1903'],chap:['PART 1','THE SHIP NOBODY NOTICED'],cam:cm([-150,30,160],[0,12,0],[-120,22,130],[0,12,0]),sh:120});
sh('b1','two',{env:D_,set:['carp'],carpAt:[-70,-40,0],spd:1,hud:['SIZE','TWO THIRDS'],cam:cm([-260,60,240],[-30,10,-10],[-240,50,200],[-30,10,-10]),sh:260});
sh('b1','built',{env:D_,noShip:1,set:['carp'],hull:[.62,.634],spd:1,src:[0,33,0],smoke:['#5a5450',.6],hud:['RMS CARPATHIA','1903'],cam:cm([30,6,140],[0,12,40],[24,5,120],[0,13,30]),sh:120});
sh('b2',null,{env:D_,noShip:1,set:['dock','carp'],carpAt:[10.2,0,0],hud:['NEW YORK','APRIL 11, 1912'],cam:cm([-160,50,200],[14,10,0],[-130,40,170],[14,10,0]),sh:150,fn:(u,t)=>flags(t)});
sh('b2','almost',{env:D_,noShip:1,set:['dock','carp'],carpAt:[-40,0,0],hud:['NEW YORK','APRIL 11, 1912'],cam:cm([40,8,150],[-30,10,20],[38,8,140],[-30,10,10]),sh:150,fn:(u,t)=>{CARP.position.set(mix(-20,-60,u),0,mix(0,-30,u));flags(t)}});
sh('b2b',null,COR({hud:['AT SEA','APRIL 1912'],cam:cm([.25,1.75,15.5],[0,1.4,0],[0,1.7,12.8],[0,1.4,0])}));
sh('b2b','none',{env:D_,noShip:1,set:['carp'],hull:[.62,.634],spd:1,src:[0,33,0],smoke:['#5a5450',.6],hud:['AT SEA','APRIL 1912'],cam:cm([-24,15,10],[-6,10,-30],[-20,14,0],[-6,10,-40]),sh:60});
sh('b3',null,{env:D_,noShip:1,set:['carp'],hull:[.62,.634],spd:1,src:[0,33,0],smoke:['#5a5450',.6],hud:['TOP SPEED','14.5 KNOTS'],cam:cm([60,8,-100],[0,10,20],[50,7,-80],[0,10,20]),sh:150});
sh('b4',null,BRc({hud:['CAPTAIN','ARTHUR ROSTRON'],cam:cm([-1.6,1.85,2.4],[.7,1.45,-.7],[-1.0,1.75,1.8],[.7,1.5,-.6])}));
sh('b4','electric',BRc({hud:['CAPTAIN','ARTHUR ROSTRON'],br:'a',cam:cm([2.6,1.9,1.2],[.6,1.6,-1.2],[2.2,1.85,.8],[.6,1.6,-1.2])}));
// part 2
sh('c1',null,CQ({clk:[30,32],chap:['PART 2','THE CALL'],cam:cm([-118,9,150],[0,11,10],[-92,11,104],[0,12,0])}));
sh('c1','harold',RC({clk:[32,35],cam:cm([2.5,1.95,1.5],[-.4,1.15,-1.7],[1.9,1.8,1.0],[-.4,1.15,-1.7])}));
sh('c2',null,RC({clk:[35,37],cam:cm([.9,1.85,.2],[.2,1.65,-.95],[.6,1.8,0],[.2,1.65,-.95])}));
sh('c2',['so',1],RC({clk:[37,39],radio:[1,2,0],lights:[[7,-.6,2.4,.2],[4,1.6,2.3,1]],cam:cm([-1.0,1.75,-.5],[-.9,1.3,-2],[-.7,1.65,-.75],[-.95,1.3,-2])}));
sh('c3',null,RC({clk:[39,40],radio:[1,2,0],cam:cm([-1.6,1.4,.4],[-1.2,1.3,-2],[-1.4,1.35,.0],[-1.25,1.35,-2])}));
sh('c3b',null,RC({clk:[40,41],cam:cm([.5,2.0,-.6],[.3,.85,-1.5],[.45,1.9,-.7],[.3,.85,-1.5])}));
sh('c3b','out',{env:N,m:[42,43],deck:['boats'],left:1,cam:cm([-180,14,170],[0,14,10],[-160,12,150],[0,16,10])});
sh('c4',null,RC({clk:[43,45],radio:[1,2,0],cam:cm([2.2,1.95,1.3],[-.6,1.1,-1.6],[1.8,1.8,.8],[-.5,1.12,-1.6])}));
sh('c5',null,COR({clk:[45,47],dim:.6,cam:cm([0,1.6,-15],[0,1.4,10],[0,1.6,4],[0,1.4,20])}));
sh('c5','rostron',RC({who:"CAPTAIN'S CABIN",clk:[47,48],dim:.7,lights:[[2.2,-1,2.4,1.6,'#8fb0ff'],null],radio:[0,0,1],cam:cm([.9,2.1,2.5],[-2,.8,.4],[.4,1.95,2.1],[-2,.8,.4])}));
sh('c5',['then',1],RC({who:"CAPTAIN'S CABIN",clk:[48,49],lights:[[5,-1,2.4,1.6],null],radio:[0,0,1],cam:cm([-1,1.3,2.6],[-2.2,.85,.4],[-1.3,1.2,2.2],[-2.2,.85,.4])}));
sh('c6',null,BRc({clk:[50,52],br:'a',cam:cm([-1.9,1.85,2.6],[.7,1.45,-.7],[-1.1,1.75,1.9],[.7,1.5,-.6])}));
sh('c6','turn',CQ({clk:[52,54],cam:cm([-160,70,-60],[0,6,0],[-150,62,-40],[0,6,0]),fn:(u,t)=>{CARP.rotation.y=mix(0,2.6,ss(0,1,u))}}));
sh('c6','only',BRc({clk:[54,55],br:'a',cam:cm([2.6,1.9,1.2],[.6,1.6,-1.2],[2.2,1.85,.8],[.6,1.6,-1.2])}));
// part 3
sh('d1',null,MAPo({clk:[55,58],chap:['PART 3','THE RACE'],race:1,cam:cm([-22,30,44],[-25,0,22],[-24,22,36],[-25,0,23])}));
sh('d1',['and',1],BRc({clk:[58,60],cam:cm([3.1,2.0,2.4],[-.7,1.5,-3],[1.7,1.9,1.5],[-.4,1.55,-3])}));
sh('d1b',null,BRc({clk:[60,62],br:'a',cam:cm([-2.2,1.9,2.8],[.7,1.5,-2.2],[-1.5,1.8,1.9],[.8,1.55,-2.2])}));
sh('d1b',['and',1],CN({clk:[62,65],cam:cm([-120,11,232],[0,10,70],[-96,9,196],[0,10,60])}));
sh('d2',null,COR({clk:[65,70],dim:.45,lights:[[3,0,2.5,8,'#a8c0ff'],[3,0,2.5,-4,'#a8c0ff']],cam:cm([-.35,1.8,14.5],[.1,1.35,4],[-.2,1.7,11.8],[.1,1.35,0])}));
sh('d2','every',{...ROOM('eng'),clk:[70,75],lights:[[40,-4,8,3],[34,7,6,4]],cam:cm([11,4.4,9.5],[-1,3.4,-4],[7,3.4,8.6],[-1,3.4,-4]),fn:(u,t)=>crank(t*1.4)});
sh('d3',null,{...ROOM('boil'),clk:[75,80],lights:[[46,-5,3,1,'#ff9440'],[46,6,3,1,'#ff9440']],cam:cm([-12.5,3.4,11],[1,2.4,-5],[-4,2.6,9.2],[2,2.5,-5]),fn:(u,t)=>fire(t*1.3)});
sh('d3','they',{...ROOM('boil'),clk:[80,85],lights:[[46,-5,3,1,'#ff9440'],[46,6,3,1,'#ff9440']],cam:cm([-6,1.5,3.6],[-9.6,1.4,-3],[-7.4,1.6,2.6],[-9.6,1.5,-3]),fn:(u,t)=>fire(t*1.3)});
sh('d3','tonight',{...ROOM('boil'),clk:[85,90],lights:[[46,-5,3,1,'#ff9440'],[46,6,3,1,'#ff9440']],cam:cm([9.5,3.2,10.5],[-9,2.2,0],[6.5,2.6,9.2],[-12,2,1]),fn:(u,t)=>fire(t*1.3)});
sh('d4',null,CN({clk:[90,95],cam:cm([38,7,168],[0,8,96],[31,5,146],[0,9,84])}));
sh('d4','fifteen',CN({clk:[95,97],hudS:'15',cam:cm([-60,8,40],[0,10,60],[-54,7,52],[0,10,70])}));
sh('d4','sixteen',CN({clk:[97,98],hudS:'16',cam:cm([20,3,-80],[0,10,40],[16,3,-60],[0,10,40])}));
sh('d4','seventeen',CN({clk:[98,100],hudS:'17',cam:cm([70,40,140],[0,8,0],[60,30,110],[0,8,-20])}));
sh('d5',null,COR({clk:[100,104],dim:.5,lights:[[3,0,2.5,8,'#a8c0ff'],[3,0,2.5,-4,'#a8c0ff']],cam:cm([.3,1.75,14],[0,1.2,2],[.1,1.7,11.5],[0,1.2,0])}));
sh('d5','stewards',COR({clk:[104,108],dim:.5,lights:[[3,0,2.5,8,'#a8c0ff'],[3,0,2.5,-4,'#a8c0ff']],cam:cm([-.6,1.6,12.4],[1,1.4,9.3],[-.5,1.6,11.6],[1,1.4,9.3])}));
sh('d6',null,CN({clk:[108,112],dim:.85,cam:cm([-235,8,250],[0,34,30],[-200,10,200],[0,32,20])}));
sh('d6','racing',CN({clk:[112,118],dim:.75,cam:cm([0,13,64],[0,6,400],[0,12.5,70],[0,5,400]),fn2:(u,t)=>berg_(-50,260-60*u,-2,1)}));
// part 4
sh('e1',null,CN({clk:[120,124],chap:['PART 4','GETTING READY'],cam:cm([2,12.5,74],[0,8,300],[1,12.2,76],[0,8,300]),fn2:(u,t)=>berg_(70,300-50*u,-2,2)}));
sh('e1','crow',CN({clk:[124,128],cam:cm([30,40,110],[0,30,60],[24,36,100],[0,30,58])}));
sh('e1','every',CN({clk:[128,130],cam:cm([-1.5,13,63],[-60,6,400],[-1.5,12.7,66],[-40,6,400])}));
sh('e2',null,CN({clk:[130,134],cam:cm([-150,24,170],[0,15,20],[-138,22,150],[0,15,16])}));
sh('e2','three',{...ROOM('stair'),clk:[134,138],lights:[[46,0,10,3],[26,0,6,12]],cam:cm([0,2.6,14],[0,5.2,-6],[0,4.4,9.2],[0,5.8,-6])});
sh('e3',null,COR({clk:[138,141],cam:cm([.25,1.75,15.5],[0,1.4,0],[0,1.7,12.8],[0,1.4,0])}));
sh('e3','every',BRc({clk:[141,144],br:'a',cam:cm([-1.9,1.85,2.6],[.7,1.45,-.7],[-1.1,1.75,1.9],[.7,1.5,-.6])}));
sh('e4',null,CQ({clk:[144,148],lad:1,cam:cm([-44,6,60],[-9,6,-6],[-36,5,46],[-9,6,-10])}));
sh('e4','bags',CQ({clk:[148,150],lad:1,cam:cm([-20,4.5,10],[-9,5,-12],[-18,4,4],[-9,5,-12])}));
sh('e5',null,RC({clk:[150,152],cam:cm([2.5,1.95,1.5],[-.4,1.15,-1.7],[1.9,1.8,1.0],[-.4,1.15,-1.7])}));
sh('e5','engine',RC({clk:[152,154],radio:[1,2,0],cam:cm([-1.0,1.75,-.5],[-.9,1.3,-2],[-.7,1.65,-.75],[-.95,1.3,-2])}));
sh('e5b',null,RC({clk:[154,157],cam:cm([.9,1.85,.2],[.2,1.65,-.95],[.7,1.8,-.1],[.2,1.65,-.95])}));
sh('e6',null,RC({clk:[157,160],radio:[1,0,0],dim:.7,cam:cm([.6,1.8,0],[.2,1.65,-.95],[.55,1.78,-.05],[.2,1.65,-.95])}));
// part 5
sh('f1',null,CN({clk:[185,188],chap:['PART 5','THE ICE'],dim:.8,cam:cm([0,13,64],[0,6,400],[0,12.5,70],[0,5,400]),fn2:(u,t)=>berg_(mix(6,-20,ss(.5,1,u)),240-150*u,-2,1)}));
sh('f1','rostron',CN({clk:[188,190],dim:.8,cam:cm([70,64,-40],[-8,4,60],[60,52,-10],[-12,5,60]),fn2:(u,t)=>{berg_(40,150-80*u,-2,1);CARP.rotation.y=-.25*ss(0,1,u)}}));
sh('f2',null,CN({clk:[190,200],dim:.8,cam:cm([34,9,172],[-8,14,104],[30,8,164],[-10,14,100]),fn2:(u,t)=>berg_(-45,220-90*u,-2,2)}));
sh('f2','any',CN({clk:[200,210],dim:.75,cam:cm([-70,6,10],[0,12,0],[-62,5,-4],[0,12,-4]),fn2:(u,t)=>berg_(-120,80-110*u,-2,.4)}));
sh('f2b',null,{...ROOM('boil'),clk:[210,220],lights:[[46,-5,3,1,'#ff9440'],[46,6,3,1,'#ff9440']],cam:cm([-12.5,3.4,11],[1,2.4,-5],[-4,2.6,9.2],[2,2.5,-5]),fn:(u,t)=>fire(t*1.3)});
sh('f3',null,CN({clk:[225,235],rkC:1,cam:cm([-118,9,150],[0,40,10],[-92,11,104],[0,46,0])}));
sh('f4',null,CN({clk:[240,248],dim:.8,cam:cm([0,13,64],[-40,2,500],[0,12.5,70],[-40,2,500]),flare:[-60,600]}));
sh('f4','its',{env:N,noShip:1,clk:[248,255],flare:[0,0],cam:cm([-15,3.4,17],[0,2,0],[-11,2.8,13.5],[0,2.1,-2]),fn:(u,t)=>boatAt(CL[1],0,0,.9,t)});
// part 6
sh('g1',null,CQ({clk:[260,262],chap:['PART 6','DAWN'],cam:cm([-90,14,110],[0,12,0],[-80,12,96],[0,12,0])}));
sh('g1','and',{env:N,noShip:1,set:['deb'],clk:[262,265],dim:1.8,lights:[[30,5,5,8,'#b9ceff'],[26,-8,5,-4,'#b9ceff']],cam:cm([0,2.6,24],[0,.6,0],[0,1.7,12],[0,.9,-10])});
sh('g2',null,CQ({clk:[270,272],lad:1,dim:1.2,cam:cm([-44,6,60],[-9,6,-6],[-36,5,46],[-9,6,-10]),fn:(u,t)=>boatAt(CL[1],-13.4,-28+6*u,0,t)}));
sh('g2','rostron',BRc({clk:[272,275],br:'a',cam:cm([2.6,1.9,1.2],[.6,1.6,-1.2],[2.2,1.85,.8],[.6,1.6,-1.2])}));
sh('g3',null,DW({clk:[320,325],cam:cm([-34,9,58],[6,6,-60],[-28,14,50],[8,8,-60])}));
sh('g3','icebergs',DW({clk:[325,330],cam:cm([-150,60,210],[10,0,-100],[-120,120,190],[10,0,-120])}));
sh('g4',null,DW({clk:[330,350],cam:cm([-160,8,120],[0,10,0],[-140,7,100],[0,10,0]),fn:(u,t)=>carpBoats(t,8,1.4-.4*u)}));
sh('g4b',null,{env:'dawn',noShip:1,set:['field'],clk:[350,370],flip:1,cam:cm([-12,3,12],[0,1.6,0],[-9,2.6,9],[0,1.6,0])});
sh('g5',null,DW({clk:[380,400],lad:1,cam:cm([-30,5,-2],[-9,5,-18],[-26,4.5,-8],[-9,5,-20]),fn:(u,t)=>ladB(t)}));
sh('g5','some',DW({clk:[400,410],lad:1,cam:cm([-13,8,-4],[-9,6.6,-12],[-12,7.6,-6],[-9,6.5,-12]),fn:(u,t)=>ladB(t)}));
sh('g6',null,DW({clk:[420,440],deckC:1,cam:cm([-12,13.5,40],[-6,9.8,0],[-11,12.5,30],[-6,9.8,-10])}));
sh('g7',null,DW({clk:[530,532],deckC:1,cam:cm([-60,12,70],[0,10,0],[-50,11,60],[0,10,0]),fn:(u,t)=>carpBoats(t,2,.6)}));
sh('g7b',null,{env:'dawn',noShip:1,set:['field','cali','carp'],carpAt:[260,-200,.5],hull:[.62,.51],clk:[532,535],cam:cm([-118,14,104],[60,13,-40],[-100,17,84],[60,13,-40])});
sh('g7b','she',{env:'dawn',noShip:1,set:['deb'],clk:[535,540],cam:cm([0,3.4,22],[1,.4,0],[0,2.3,13],[2,.9,-8])});
sh('g8',null,DW({clk:[540,545],cam:cm([-74,13,74],[0,10,6],[-62,11,58],[0,10,4])}));
// part 7
sh('h1',null,DW({clk:[550,555],deckC:1,chap:['PART 7','THE NAMES'],cam:cm([-10.6,10.8,-20],[-6,10.4,10],[-10.5,10.7,-14],[-6,10.4,14])}));
sh('h2',null,DW({clk:[560,565],deckC:1,cam:cm([-150,6,-70],[0,14,0],[-130,8,-50],[0,14,6])}));
sh('h3',null,{env:'studio',set:['map'],noShip:1,noSea:1,map:[1,1],ms:.10,two:1,home:1,hud:['APRIL 15, 1912','HEADING HOME'],cam:cm([-24,60,70],[-30,0,22],[-34,64,80],[-45,0,24])});
sh('h4',null,RC({hud:['RADIO ROOM','NAMES FIRST'],cam:cm([2.5,1.95,1.5],[-.4,1.15,-1.7],[1.9,1.8,1.0],[-.4,1.15,-1.7]),radio:[1,2,0]}));
sh('h4','newspapers',RC({hud:['RADIO ROOM','NAMES FIRST'],radio:[1,1,0],cam:cm([.9,1.85,.2],[.2,1.65,-.95],[.7,1.8,-.1],[.2,1.65,-.95])}));
// part 8
sh('i1',null,{env:N,noShip:1,set:['carp','rain'],hull:[.62,.634],spd:1,smoke:['#2b2f3c',.7],src:[0,33,0],dim:.8,hud:['APRIL 16, 1912','STORMS AND FOG'],chap:['PART 8','NEW YORK'],cam:cm([-120,14,140],[0,12,0],[-100,12,120],[0,12,0])});
sh('i1b',null,COR({hud:['APRIL 17, 1912','ON BOARD'],cam:cm([-.35,1.8,14.5],[.1,1.35,4],[-.2,1.7,11.8],[.1,1.35,0])}));
sh('i2',null,{env:N,noShip:1,set:['dock','carp','rain'],carpAt:[-40,0,0],hud:['APRIL 18, 1912','NEW YORK'],lights:[[80,30,14,40],[70,28,14,-30]],tug:1,cam:cm([60,20,180],[-30,9,20],[50,16,160],[-30,9,10]),sh:90});
sh('i2','reporters',{env:N,noShip:1,set:['dock','carp','rain'],carpAt:[-40,0,0],hud:['APRIL 18, 1912','NEW YORK'],lights:[[80,30,14,40],[70,28,14,-30]],tug:1,cam:cm([-90,6,150],[-40,6,90],[-82,6,140],[-40,6,80]),sh:90});
sh('i3',null,{env:N,noShip:1,set:['dock','rain'],hud:['APRIL 18, 1912','WHITE STAR PIER'],lights:[[80,30,14,40],[70,28,14,-30]],cam:cm([-22,7,78],[14,2,30],[-18,6,70],[14,2,28]),sh:70,fn:(u,t)=>{[0,1,2].forEach(k=>{const b=CL[k];b.visible=true;b.position.set(14-k*1,-.1,20+k*11);b.rotation.set(0,.02*k,0)})}});
sh('i4',null,{env:N,noShip:1,set:['dock','carp','rain'],carpAt:[10.2,0,0],hud:['APRIL 18, 1912','PIER 54'],lights:[[80,30,14,40],[70,28,14,-30]],cam:cm([46,15,86],[14,9,0],[43,12,70],[14,9,-10]),sh:80});
// part 9
sh('j1',null,{env:'studio',noShip:1,noSea:1,set:['cup'],chap:['PART 9','AFTERWARDS'],cup:1,cam:cm([7,5.5,13],[1.4,2.8,0],[6,4.6,11],[1.6,2.6,0])});
sh('j1','survivors',{env:'studio',noShip:1,noSea:1,set:['cup'],cup:1,cam:cm([-3,6,9],[0,3,-.4],[-2,5,7],[0,3.2,-.4])});
sh('j2',null,{env:'studio',noShip:1,noSea:1,set:['cup'],cup:1,cam:cm([8,4.5,9],[1.4,2.6,0],[7,4,8],[1.8,2.4,.2])});
sh('j2','rostron',{env:D_,noShip:1,set:['carp'],hull:[.62,.634],spd:1,smoke:['#5a5450',.6],src:[0,33,0],hudOff:1,cam:cm([60,8,-100],[0,10,20],[50,7,-80],[0,10,20]),sh:150});
sh('j3',null,{env:D_,noShip:1,set:['carp'],hull:[.62,.634],spd:1,smoke:['#5a5450',.6],src:[0,33,0],hud:['JULY 17, 1918','OFF IRELAND'],cam:cm([-150,30,160],[0,12,0],[-120,22,130],[0,12,0]),sh:120});
sh('j3','torpedoes',{env:'dawn',noShip:1,set:['carp'],hull:[.62,.634],hud:['JULY 17, 1918','OFF IRELAND'],torp:1,cam:cm([-120,8,40],[0,10,0],[-110,7,30],[0,10,0]),sh:120});
sh('j4',null,{env:'abyss',noShip:1,noSea:1,set:['floor','carp'],carpAt:[0,-102],wreckC:1,snow:1,rov:[[-26,18,-40],[-22,16,-50]],spotT:[0,8,-100],hud:['DEPTH','~150 M'],cam:cm([-46,20,-30],[0,6,-100],[-38,16,-44],[0,6,-100])});
sh('j4b',null,{env:'dawn',noShip:1,set:['carp'],hull:[.62,.634],spd:.6,smoke:['#4a4048',.6],src:[0,33,0],hudOff:1,sun:[.35,.15,.92],cam:cm([-70,14,-150],[0,20,60],[-110,30,-230],[0,18,60]),sh:170});
// part 10
sh('k1',null,CQ({hudOff:1,cam:cm([-90,14,110],[0,12,0],[-80,12,96],[0,12,0])}));
sh('k1','tired',RC({hudOff:1,cam:cm([.9,1.85,.2],[.2,1.65,-.95],[.7,1.8,-.1],[.2,1.65,-.95])}));
sh('k1','captain',BRc({hudOff:1,cam:cm([3.1,2.0,2.4],[-.7,1.5,-3],[1.7,1.9,1.5],[-.4,1.55,-3])}));
sh('k1','slow',CN({hudOff:1,cam:cm([96,26,-120],[0,10,40],[84,22,-110],[0,10,40])}));
sh('k2',null,{env:'dawn',noShip:1,set:['field'],hudOff:1,cam:cm([-34,9,58],[6,6,-60],[-28,14,50],[8,8,-60]),fn:(u,t)=>{boatAt(CL[0],-8,16,2.7,t);boatAt(CL[2],16,-14,2.4,t);boatAt(CL[1],-30,-40,2.6,t)}});
sh('k3',null,DW({hudOff:1,cam:cm([-150,24,170],[0,15,20],[-138,22,150],[0,15,16])}));
sh('k3','tell',DW({hudOff:1,sun:[.35,.15,.92],cam:cm([-70,14,-150],[0,20,60],[-110,30,-230],[0,18,60])}));
SH.sort((a,b)=>a[0]-b[0]);
// extra per-shot work after the shared update
const upd0=()=>{};function extra(t,o,u){LAD.visible=!!o.lad||!!o.deckC||envN=='dawn';LADP.visible=!!o.lad;CDK.visible=!!o.deckC||!!o.lad;BLK.visible=CDK.visible;FLIP.visible=!!o.flip;TGB.visible=!!o.tug;GREEN.visible=false;greenL.intensity=0;cupL.intensity=0;
 if(SETS.carp.visible){shU.lit.value=envN=='night'?1:.25}
 if(o.flip){FLIP.position.set(0,.05*Math.sin(t*.7),0);FLIP.rotation.set(.02*Math.sin(t*.9),.4,.03*Math.sin(t*1.1))}
 if(o.flare){GREEN.visible=true;const s=.8+.2*Math.sin(t*17);GREEN.position.set(o.flare[0],o.flare[1]?14:3.6,o.flare[1]+(o.flare[1]?0:0));GREEN.scale.setScalar(o.flare[1]?60*s:6*s);if(!o.flare[1]){greenL.position.set(0,3.6,0);greenL.intensity=40*s}}
 if(o.rkC){const k=(t-SH[shotAt(t)][0]+.2)%4.6;const f=rocket(k,0,34,10,130);hemi.intensity+=f*.9;sun.intensity+=f*.6}
 if(o.tug){TGB.position.set(-10,0,mix(150,120,u));TGB.rotation.y=Math.PI}
 if(o.cup){cupL.position.set(5,12,10);cupL.target.position.set(1,2,0);cupL.target.updateMatrixWorld();cupL.intensity=220;CUP.userData.md.rotation.x=-.4;hemi.intensity*=.8}
 if(o.torp){const a=at('j3','torpedoes');for(const k of[0,1,2]){}splash(t,-9,0,-10,30,ss(a+.6,a+1.2,t)*(1-ss(a+5,a+7,t)));smoke(t,.9,'#3b3532',3,0,[48],[-8,4,-10]);CARP.rotation.z=.05*ss(a+1,L.j3.end,t)}
 if(o.wreckC){CARP.position.y=flY(0,-102)-2;CARP.rotation.set(0,.4,.08);shU.lit.value=0;shU.rust.value=1;smo.forEach(s=>s.visible=false)}
 if(o.home){restM.forEach(r=>r.visible=true)}
 if(o.race){const p0=mapXY(-49.05,41.1),p1=mapXY(-49.95,41.75),k=clamp(u*.15);mapS2[1].position.set(mix(p0[0],p1[0],k),.35,mix(p0[2],p1[2],k))}}
// ---------- text on screen ----------
const fmt=m=>{let x=Math.round((23*60+40+m)*60)/60;x=((x%1440)+1440)%1440;let h=Math.floor(x/60),q=Math.floor(x%60);return((h+11)%12+1)+':'+String(q).padStart(2,'0')+(h<12?' AM':' PM')};
const miles=m=>m<55?58:m>=260?0:58*(1-(m-55)/205);
const CO_L=[];const co=(l,w,d,a,b)=>{const s=at(l,...(Array.isArray(w)?w:[w]));CO_L.push([s-.1,s+d,a,b])};
co('a1','fifty',4,'58 MILES',' FROM THE TITANIC');co('b1','two',3.6,'170 M',' VS 269 M');co('b2','seven',3.4,'700+',' PASSENGERS');co('b3','fourteen',3.6,'TOP SPEED',' 14.5 KNOTS');co('b4','forty',3,'AGE 43,',' 3 MONTHS IN COMMAND');co('b4','electric',3.4,'“THE ELECTRIC',' SPARK”');
co('c1','harold',4,'HAROLD COTTAM,',' AGE 21');co('c3','come',5.5,'“COME AT ONCE.',' WE HAVE STRUCK A BERG”');co('c6','turn',2.8,'“TURN THE SHIP',' AROUND”');
co('d1','fifty',3.6,'58 MILES',' = 4 HOURS');co('d2','shuts',4.2,'HEATING',' OFF');co('d6','no',2.6,'NO MOON,',' FULL SPEED');
co('e1','extra',4,'EXTRA',' LOOKOUTS');co('e2','three',3.6,'3 DOCTORS,',' 3 HOSPITALS');co('e5','engine',4,'“ENGINE ROOM',' GETTING FLOODED”');co('f3','fifteen',3.4,'ROCKETS EVERY',' ~15 MIN');co('f4','green',3,'GREEN',' FLARE');
co('g2','two',3,'LIFEBOAT',' NO. 2');co('g3','twenty',3.6,'~20 BIG',' ICEBERGS');co('g4b','thirty',4,'~30 MEN,',' ONE UPTURNED BOAT');co('g7','eight',3,'8:30 AM,',' THE LAST ONE');co('g8','seven',4,'705',' SAVED');
co('h3','canada',2.6,'CANADA:',' CLOSER');co('h3','new',3,'NEW YORK:',' WHERE THEY WERE GOING');co('i2','thursday',3.4,'APRIL 18,',' 9:30 PM');co('i4','tens',4,'TENS OF THOUSANDS',' WAITING');
co('j1','congress',3,'CONGRESSIONAL',' GOLD MEDAL');co('j1','silver',4,'SILVER CUP,',' FROM THE SURVIVORS');co('j3','three',3.6,'3',' TORPEDOES');co('j3','five',2.6,'5',' CREW LOST');co('j4','1999',3,'WRECK FOUND',' 1999');
for(const c of CO_L)for(const d of CO_L)if(d[0]>c[0]+.01&&d[0]<c[1])c[1]=d[0]-.02;
const TG=[];const tg=(l,w,d,s,p,o={})=>{const a=w?at(l,...(Array.isArray(w)?w:[w])):L[l].start;TG.push([a,a+d,s,p,o])};
tg('a1',null,3.4,'TITANIC',()=>mapShip.position.toArray(),{up:180,y0:150});tg('a1','small',2.6,'CARPATHIA',()=>mapS2[1].position.toArray(),{up:60,y0:420,col:'#8df0a8'});tg('d1',null,4,'CARPATHIA',()=>mapS2[1].position.toArray(),{up:70,y0:420,col:'#8df0a8'});tg('d1',null,4,'TITANIC',()=>mapShip.position.toArray(),{up:150,y0:150});
tg('b1','two',3.4,'CARPATHIA',()=>[-70,30,-40],{up:90});tg('b1','two',3.4,'TITANIC',()=>[0,40,40],{up:90});tg('f4','green',3,'LIFEBOAT 2',()=>[-60,14,600],{up:120,col:'#8df0a8'});
tg('g7b',null,3,'THE CALIFORNIAN',()=>[0,26,0],{up:100});tg('h3','canada',2.6,'CANADA',()=>{const p=mapXY(-63.6,44.6);return[p[0],.4,p[2]]},{up:80});tg('h3','new',3,'NEW YORK',()=>{const p=mapXY(-74,40.7);return[p[0],.4,p[2]]},{up:80});
function graphics(t){const i=shotAt(t),o=SH[i][1],u=uOf(t,i),m=clkOf(o,u);
 for(const[a,b,s,p,q]of TG){const k=fade(t,a,b,.25,.2);if(k>0)tag(s,p(),k,q.up||120,q.col||CY,56,q.y0)}
 if(o.who){if(o.who=="CAPTAIN'S CABIN")tx(o.who,66,330,'800 46px BC',CY,'left',8);else{tx('RADIO ROOM,',66,330,'800 46px BC',WH,'left',8);X.font='800 46px BC';tx(' '+o.who,66+X.measureText('RADIO ROOM,').width,330,'800 46px BC',CY,'left',8)}}
 if(!o.hudOff){if(o.hudS)counter('SPEED',o.hudS+' KNOTS',"SHIP'S TIME",fmt(m));else if(m!=null&&!o.hud){const d=miles(m);counter("SHIP'S TIME",fmt(m),'TO THE TITANIC',m>=260?'ON SCENE':Math.max(1,Math.round(d))+' MILES')}else if(o.hud)counter(o.hud[0],o.hud[1])}
 callouts(CO_L,t);
 if(o.chap){const a=SH[i][0]+.35;chapter(o.chap[0],o.chap[1],fade(t,a,a+3.2,.35,.35))}
 if(o.title){const a=SH[i][0]+.5,k=fade(t,a,SH[i+1][0]-.4,.5,.4);X.globalAlpha=k;tx('THE RESCUE',960,470,'800 250px BC',WH,'center',20);tx("CARPATHIA'S RACE THROUGH THE ICE",960,570,'800 76px BC',YE,'center',12);X.globalAlpha=1}
 if(t>DUR-2.6){X.fillStyle=`rgba(4,8,18,${.75*ss(DUR-1.4,DUR-.2,t)})`;X.fillRect(0,0,Wd,Ht)}}
window.SHT=SH.map((s,i)=>[s[0],i<SH.length-1?SH[i+1][0]:DUR]);console.error('shots '+SH.length);
window.thumb=()=>{const t=L.d4.start+3;const i=shotAt(t);pU.tm.value=t;update(t,i);hemi.intensity*=1.5;sun.intensity*=1.5;C.position.set(-70,12,150);C.lookAt(0,14,10);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);R.render(S,C);X.drawImage(R.domElement,0,0);const g=X.createLinearGradient(0,0,0,Ht);g.addColorStop(.55,'rgba(4,8,20,0)');g.addColorStop(1,'rgba(4,8,20,.8)');X.fillStyle=g;X.fillRect(0,0,Wd,Ht);tx('58 MILES OF ICE',960,1010,'800 190px BC',YE,'center',30);return cv.toDataURL('image/jpeg',.94)};
