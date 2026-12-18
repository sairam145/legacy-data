C.fov=56;C.updateProjectionMatrix();
ENV.night=['#16295e','#3a5694','#2a3f70',.00042,'#a9c0f5','#3a4a70',2.1,'#b9cdfb',1.9,'#0b1d3a',1,0,[-.55,.6,.45]];// brighter night for phone screens

const K={d1:0,g3:0,far:0,wet0:1e9,wet1:1e9,f1:1e9,tBr:1e9,tDn:1e9,tFl:1e9};
const SH=[];const sh=(l,w,o)=>SH.push([w?at(l,...(Array.isArray(w)?w:[w]))-.12:(l=='hook'?0:L[l].start-.3),o]);
const N='night',D_='day';
const fmt=m=>{let x=Math.round((23*60+40+m)*60)/60;x=((x%1440)+1440)%1440;let h=Math.floor(x/60),q=Math.floor(x%60);return((h+11)%12+1)+':'+String(q).padStart(2,'0')+(h<12?' AM':' PM')};
const CO_L=[],TG=[];const co=(l,w,d,a,b)=>{const s=at(l,...(Array.isArray(w)?w:[w]));CO_L.push([s-.1,s+d,a,b])};const tg=(l,w,d,s,p,up=190)=>{const a=w?at(l,...(Array.isArray(w)?w:[w])):L[l].start;TG.push([a,a+d,s,p,up])};
function shortG(t){const i=shotAt(t),o=SH[i][1],u=uOf(t,i),m=clkOf(o,u);
 if(o.num&&SETS.cut.visible)for(let k=o.num[0];k<o.num[1];k++){const p=cutS.localToWorld(new T.Vector3(-1,-8,(EG[k]+EG[k+1])/2));const q=proj(p.x,p.y,p.z);if(lv.value[k]>p.y-2.2&&q[2])tx(String(k+1),q[0],q[1]+28,'800 92px BC',k<4?YE:'#ff6b4a','center',12)}
 for(const[a,b,s,p,up]of TG){const k=fade(t,a,b,.25,.2);if(k>0)tag(s,p(),k,up)}
 if(m!=null&&!o.noClock)counter("SHIP'S TIME",fmt(m),o.sub?o.sub[0]:null,o.sub?o.sub[1]:null);else if(o.hud)counter(o.hud[0],o.hud[1]);
 if(o.who){tx('RADIO ROOM',86,450,'800 54px BC',WH,'left',9);tx(o.who,86,516,'800 58px BC',CY,'left',9)}
 callouts(CO_L,t);if(t>DUR-1.2){X.fillStyle=`rgba(4,8,18,${.7*ss(DUR-1,DUR-.1,t)})`;X.fillRect(0,0,Wd,Ht)}}
const hit=at('off','hits');const bz=t=>112+(hit-t)*11,bx_=t=>mix(-6,-37,ss(hit-10,hit-1,t));const BM=(u,t)=>berg_(bx_(t),bz(t),-2,.6);
const CAL={env:N,noShip:1,set:['field','cali'],hull:[.62,.51]};
sh('hook',null,{env:N,m:[72,76],deck:['boats'],left:3,wb:3,rk:1,cam:[[0,[-150,16,250],[0,46,30]],[1,[-128,14,218],[0,50,30]]]});
sh('hook','another',{...CAL,far:1,clk:[76,78],cam:[[0,[-1.9,19.35,24.9],[-40,23,3]],[1,[-2.3,19.2,24.4],[-40,23,3]]]});
sh('cali',null,{...CAL,clk:[-80,-79],cam:[[0,[-70,10,150],[0,16,0]],[1,[-60,14,128],[0,16,0]]]});
sh('cali','boxed',{...CAL,clk:[-79,-78],cam:[[0,[40,60,120],[0,0,-20]],[1,[30,48,100],[0,4,-20]]]});
const RC={env:'inside',noShip:1,noSea:1,set:['radio'],lights:[[6.5,.9,1.9,-.9],[2.6,-1,2.4,1.4]]};
sh('warn',null,{...RC,who:'THE CALIFORNIAN',clk:[-40,-39],radio:[1,1,0],cam:[[0,[2.2,1.95,1.3],[-.6,1.1,-1.6]],[1,[1.8,1.8,.8],[-.5,1.12,-1.6]]]});
sh('warn','operator',{...RC,who:'THE TITANIC',clk:[-39,-38],lights:[[9,-.6,2.4,.2],[4,1.6,2.3,1]],radio:[1,2,0],cam:[[0,[-2.2,1.75,.6],[.4,1.15,-1.7]],[1,[-1.7,1.6,-.1],[.35,1.2,-1.6]]]});
sh('off',null,{...RC,who:'THE CALIFORNIAN',clk:[-6,-5],radio:[1,0,0],cam:[[0,[1.5,1.7,.7],[.1,1.15,-1.6]],[1,[1.3,1.65,.4],[.1,1.2,-1.6]]],fn:(u,t)=>{const k=1-ss(at('off','switches')+.3,at('off','switches')+.45,t);PL[0].intensity*=k;PL[1].intensity*=.3+.7*k;raLamp.visible=k>.5}});
sh('off','goes',{...RC,who:'THE CALIFORNIAN',clk:[-5,-4],dim:.7,lights:[[2.2,-1,2.4,1.6,'#8fb0ff'],null],radio:[0,0,1],cam:[[0,[.9,2.1,2.5],[-2,.8,.4]],[1,[.4,1.95,2.1],[-2,.8,.4]]]});
sh('off','five',{env:N,m:[-.4,0],spd:1,fn:BM,cam:[[0,[42,26,178],[-10,10,100]],[1,[34,22,160],[-12,11,92]]]});
sh('off','iceberg',{env:N,m:[0,.4],spd:1,fn:(u,t)=>{BM(u,t);TT.root.position.x=.12*Math.sin(t*38)*ss(hit-.1,hit+.1,t)*(1-ss(hit+2,hit+3.5,t))},cam:[[0,[30,30,150],[-16,8,96]],[1,[26,28,120],[-18,9,66]]]});
sh('sos',null,{...RC,who:'THE TITANIC',clk:[35,37],lights:[[7,-.6,2.4,.2],[4,1.6,2.3,1]],radio:[1,2,0],tilt:.03,cam:[[0,[-1.0,1.75,-.5],[-.9,1.3,-2]],[1,[-.7,1.65,-.75],[-.95,1.3,-2]]]});
sh('sos','californian',{...CAL,clk:[37,40],cam:[[0,[30,9,90],[-10,15,-60]],[1,[26,10,78],[-14,15,-60]]],fn:()=>{farG.visible=true;farG.position.set(-330,9,-1300);farG.scale.setScalar(38)}});
sh('sos','nobody',{...RC,who:'THE CALIFORNIAN',clk:[40,42],dim:.7,lights:[[2.2,-1,2.4,1.6,'#8fb0ff'],null],radio:[0,0,1],cam:[[0,[1.0,2.2,2.6],[-1.6,.85,-.2]],[1,[.4,1.9,2.1],[-2,.8,.3]]]});
sh('rock',null,{...CAL,far:1,clk:[85,88],cam:[[0,[-1.6,19.6,26.5],[-40,24,3]],[1,[-2.1,19.4,25.2],[-40,24,3]]]});
sh('rock','eight',{...CAL,far:1,clk:[88,95],cam:[[0,[50,26,70],[-300,40,-200]],[1,[44,24,60],[-300,40,-200]]]});
sh('rock','they',{...CAL,dim:.9,clk:[95,100],cam:[[0,[-62,8,66],[0,17,0]],[1,[-54,9,56],[0,17,0]]]});
sh('end',null,{env:'dawn',noShip:1,set:['field','carp'],clk:[350,352],carpAt:[30,-190,.9],cam:[[0,[-30,8,60],[6,7,-60]],[1,[-26,12,52],[8,9,-60]]],fn:(u,t)=>{boatAt(CL[0],-8,16,2.7,t);boatAt(CL[2],16,-14,2.4,t)}});
sh('end','would',{env:'dawn',noShip:1,set:['field','cali'],hull:[.62,.51],noClock:1,clk:[352,353],cam:[[0,[-80,14,110],[0,14,0]],[1,[-68,12,92],[0,14,0]]]});
K.far=at('hook','another')-.3;
co('warn','shut',2.8,'“SHUT UP,',' I AM BUSY”');co('off','five',3,'5 MIN',' LATER');co('sos','closest',3,'CLOSEST',' SHIP');co('rock','eight',3.4,'8',' ROCKETS');co('end','would',3,'WOULD',' YOU?');
tg('cali',null,3.2,'THE CALIFORNIAN',()=>[0,26,0],230);tg('hook','another',2.6,'TITANIC',()=>[-1150,60,-620],240);
SH.sort((a,b)=>a[0]-b[0]);for(const c of CO_L)for(const d of CO_L)if(d[0]>c[0]+.01&&d[0]<c[1])c[1]=d[0]-.02;
function graphics(t){shortG(t)}
window.SHT=SH.map((s,i)=>[s[0],i<SH.length-1?SH[i+1][0]:DUR]);console.error('shots '+SH.length);
