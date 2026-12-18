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
const hit=at('hit','scraped');const bz=t=>112+(hit-t)*11,bx_=t=>mix(-6,-37,ss(hit-10,hit-1,t));const BM=(u,t)=>berg_(bx_(t),bz(t),-2,.6);
const CU={env:'studio',cut:1};const lev=(i,k)=>mix(-11.5,-2.5+.4*i,k);
sh('hook',null,{...CU,num:[0,4],noClock:1,cam:[[0,[-170,26,190],[0,-1,104]],[1,[-150,20,178],[0,-2,106]]],fn:(u,t)=>{cutTrim(.02,0);lvs(i=>i<4?lev(i,ss(.2+i*.45,1.2+i*.45,t)):-40)}});
sh('hook','iceberg',{...CU,num:[0,5],noClock:1,cam:[[0,[-150,20,178],[0,-2,106]],[1,[-138,16,170],[0,-3,106]]],fn:(u,t)=>{const a=at('hook','five');cutTrim(.03,0);lvs(i=>i<4?lev(i,1):i==4?lev(4,ss(a-.2,a+.8,t)):-40)}});
sh('hull',null,{...CU,noClock:1,cam:[[0,[-230,60,170],[0,6,10]],[1,[-200,40,150],[0,6,14]]],fn:()=>lvs(()=>-40)});
sh('hull','flood',{...CU,num:[0,4],noClock:1,cam:[[0,[-160,16,180],[0,0,104]],[1,[-144,12,172],[0,-1,106]]],fn:(u,t)=>{const a=at('hull','flood');cutTrim(.03*ss(a,a+2.5,t),0);lvs(i=>i<4?lev(i,ss(a+i*.4,a+i*.4+1.2,t)):-40)}});
sh('hit',null,{env:N,m:[-.2,0],spd:1,fn:BM,cam:[[0,[42,26,178],[-10,10,100]],[1,[34,22,160],[-12,11,92]]]});
sh('hit','scraped',{env:N,m:[0,.3],spd:1,fn:(u,t)=>{BM(u,t);TT.root.position.x=.12*Math.sin(t*38)*ss(hit-.1,hit+.1,t)*(1-ss(hit+2,hit+3.5,t))},cam:[[0,[30,30,150],[-16,8,96]],[1,[26,26,110],[-20,9,50]]]});
sh('hit','openings',{env:'under',dim:2.4,lights:[[60,-30,-4,118,'#bfe6ff'],[40,-26,-4,80,'#bfe6ff']],m:[1,2],noSea:1,gash:1,cam:[[0,[-30,-7.4,138],[-9,-5.4,100]],[1,[-29,-7.8,96],[-13,-5.6,66]]]});
sh('count',null,{...CU,num:[0,6],clk:[20,22],cam:[[0,[-150,12,176],[0,-1,104]],[1,[-138,9,168],[0,-2,104]]],fn:(u,t)=>{cutTrim(mix(.02,.034,u),0);const w=['one','two','three','four','five'].map(x=>at('count',x));lvs(i=>i<5?mix(-11.5,-2.5+.4*i,ss(w[i]-.2,w[i]+.7,t)):-40)}});
sh('why',null,{...CU,num:[0,9],clk:[22,26],cam:[[0,[-150,14,170],[0,0,100]],[.5,[-170,14,150],[0,-1,86]],[1,[-210,16,120],[0,-2,64]]],fn:(u,t)=>{const a=at('why','as'),b=at('why','poured')-.4;const th=mix(.034,.125,ss(a,L.why.end+.5,t));cutTrim(th,0,-1.5*ss(a,L.why.end,t));lvs(i=>{const wall=(i<3?7.6:4.6)-Math.sin(th)*EG[Math.min(i+1,15)]-1.5*ss(a,L.why.end,t);if(i<5)return mix(-2.5+.4*i,Math.min(1.0,wall+.4),ss(a,b+.2,t));const s=b+(i-5)*1.2;return i<9?mix(-12-Math.sin(th)*EG[i],Math.min(.3,wall+.2),ss(s,s+1.6,t)):-60})}});
sh('end',null,{env:'inside',noShip:1,set:['bridge'],br:'a',seaY:-19,clk:[28,30],lights:[[7,.4,2.8,.8],[4,-2,2,2]],cam:[[0,[-1.6,1.85,2.4],[.7,1.45,-.7]],[1,[-1.0,1.75,1.8],[.7,1.5,-.6]]]});
sh('end','she',{env:N,m:[157,157.6],deck:['stern'],wb:9,left:14,cam:[[0,[150,6,-240],[0,30,-74]],[1,[120,9,-214],[0,34,-74]]]});
sh('end','would',{env:N,m:[150,151],deck:['stern'],left:14,wb:12,noClock:1,cam:[[0,[-150,24,170],[0,10,30]],[1,[-130,20,150],[0,12,26]]]});
co('hook','five',3,'LIMIT 4.',' OPENED 5');co('hull','sixteen',3,'16',' SECTIONS');co('hit','twelve',3.4,'12 SQ FT',' OF OPENINGS');co('end','hour',2.4,'ESTIMATE:',' 1.5 H');co('end','two',3,'REALITY:',' 2 H 40 MIN');co('end','would',3,'WOULD',' YOU?');
tg('hit','openings',2.8,'THE OPENINGS',()=>onShip(-14,-5.5,90).toArray(),230);
SH.sort((a,b)=>a[0]-b[0]);for(const c of CO_L)for(const d of CO_L)if(d[0]>c[0]+.01&&d[0]<c[1])c[1]=d[0]-.02;
function graphics(t){shortG(t)}
window.SHT=SH.map((s,i)=>[s[0],i<SH.length-1?SH[i+1][0]:DUR]);console.error('shots '+SH.length);
