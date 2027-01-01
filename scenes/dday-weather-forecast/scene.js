// Photo Short: the D-Day weather forecast. Real public-domain photos (see img/credits.txt), slow zooms and crossfades.
function terr(){return -50}
await photos(['00.jpg','01.jpg','03.jpg','04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg']);
function update(t){C.position.set(0,10,0);C.lookAt(0,10,-10)}
const w=(id,x,n=0)=>at(id,x,n),st=id=>L[id].start,en=id=>L[id].end;
// shots: [photo, from, to, start, end, bw]
const SHOTS=[
 ['00.jpg',[.5,.52,1.0],[.5,.6,1.16],-.4,3.2],
 ['10.jpg',[.45,.55,1.0],[.38,.5,1.16],2.85,st('storm')+.2],
 ['03.jpg',[.55,.55,1.04],[.5,.48,1.22],st('storm')-.15,w('storm','thousands')-.2],
 ['01.jpg',[.25,.55,1.0],[.62,.5,1.1],w('storm','thousands')-.55,st('ireland')+.15],
 ['05.jpg',[.3,.5,1.0],[.58,.45,1.12],st('ireland')-.2,st('stagg')+.15],
 ['10.jpg',[.5,.4,1.04],[.5,.34,1.18],st('stagg')-.2,w('stagg','eisenhower')-.05],
 ['04.jpg',[.42,.42,1.0],[.3,.36,1.28],w('stagg','eisenhower')-.4,st('land')+.1],
 ['00.jpg',[.5,.62,1.32],[.5,.55,1.0],st('land')-.25,st('whatif')+.15],
 ['08.jpg',[.4,.55,1.0],[.55,.5,1.14],st('whatif')-.2,w('whatif','june')-.2],
 ['07.jpg',[.6,.5,1.0],[.5,.45,1.14],w('whatif','june')-.55,w('storm2','storm')-.2],
 ['09.jpg',[.45,.5,1.0],[.38,.42,1.2],w('storm2','storm')-.55,w('storm2','landing')-.1],
 ['10.jpg',[.5,.7,1.12],[.45,.66,1.26],w('storm2','landing')-.45,st('end')+.15],
 ['04.jpg',[.3,.36,1.3],[.3,.33,1.45],st('end')-.2,DUR-.9],
 ['00.jpg',[.5,.5,1.0],[.5,.52,1.0],DUR-1.25,DUR+.5]];
// screen position of a point (u,v) of a photo during a shot (same cover-fit maths as the kit)
function pp(i,u,v,t){const[n,f,g,a,b]=SHOTS[i],im=PH[n],k=clamp((t-a)/(b-a)),q=k*k*(3-2*k)*.35+k*.65;const cx=mix(f[0],g[0],q),cy=mix(f[1],g[1],q),z=mix(f[2],g[2],q);
 const s=Math.max(Wd/im.width,Ht/im.height)*z,W=im.width*s,H=im.height*s,x=clamp(Wd/2-cx*W,Wd-W,0),y=clamp(Ht/2-cy*H,Ht-H,0);return[x+u*W,y+v*H]}
// cyan label with a pointer, like the 3D tags
function lab(s,i,u,v,t,a,up=200){if(a<=0)return;const[px,py]=pp(i,u,v,t);X.globalAlpha=a;X.font='800 76px BC';const wd=X.measureText(s).width;const x=clamp(px,wd/2+70,Wd-wd/2-70),y=clamp(py-up,560,1180);
 for(const[cw,cs]of[[10,'rgba(10,20,28,.55)'],[4,CY]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();X.moveTo(x,y+24);X.lineTo(px,mix(y+24,py,a));X.stroke()}
 X.fillStyle=CY;X.beginPath();X.arc(px,mix(y+24,py,a),9,0,7);X.fill();tx(s,x,y,'800 76px BC',CY,'center',10);X.globalAlpha=1}
function graphics(t){
 X.fillStyle='#000';X.fillRect(0,0,Wd,Ht);
 SHOTS.forEach(([n,f,g,a,b])=>shot(n,t,a,b,{from:f,to:g,bw:n!='05.jpg'}));
 // hook text
 {const a=1-ss(st('storm')-.5,st('storm'),t);if(a>0){X.globalAlpha=a;tx('CHECKED YOUR',Wd/2,470,'800 128px BC',WH,'center',16);tx('WEATHER APP?',Wd/2,640,'800 168px BC',YE,'center',18);
  const b=ss(st('h2')-.1,st('h2')+.2,t);X.globalAlpha=a*b;tx('ONE FORECAST DECIDED D-DAY',Wd/2,760,'800 74px BC',WH,'center',12);X.globalAlpha=1}}
 // counter: the date climbs 5 > 6 > 19 June 1944
 {const a=ss(st('storm')-.2,st('storm')+.2,t)*(1-ss(st('end')-.3,st('end'),t));if(a>0){const d=kf([[w('storm','june'),5],[w('land','june'),5],[w('land','june')+.3,6],[w('whatif','next'),6],[w('whatif','june')+.2,19]],t);
  X.globalAlpha=a;counter('D-DAY · 1944',Math.round(d)+' JUNE');X.globalAlpha=1}}
 // WHAT IF badge for the imagined part
 {const a=fade(t,st('whatif'),st('end')-.1,.3,.3);if(a>0){X.globalAlpha=a;const r=Wd-70;X.font='800 58px BC';const w1=X.measureText('WHAT IF').width;X.fillStyle='rgba(190,40,30,.92)';X.fillRect(r-w1-34,232,w1+34,72);tx('WHAT IF',r-17,288,'800 58px BC',WH,'right',0);tx('THEY HAD WAITED',r,350,'800 42px BC',YE,'right',8);X.globalAlpha=1}}
 callouts([[st('storm'),w('storm','but')-.1,'PLANNED:',' 5 JUNE 1944'],[w('storm','but')-.1,en('storm')+.2,'STORM:',' INVASION ON HOLD'],
  [st('ireland'),w('ireland','read')-.1,'BLACKSOD,',' COUNTY MAYO'],[w('ireland','read')-.1,en('ireland')+.2,'MAUREEN FLAVIN,',' AGE 21'],
  [st('stagg'),w('stagg','eisenhower')-.1,'STAGG:',' A SHORT BREAK'],[w('stagg','eisenhower')-.1,en('stagg')+.2,'DECISION:',' GO ON 6 JUNE'],
  [st('land'),en('land')+.2,'6 JUNE:',' 150,000+ TROOPS'],
  [w('storm2','that')-.1,w('storm2','landing')-.1,'REAL STORM:',' 19-22 JUNE'],[w('storm2','landing')-.1,en('storm2')+.2,'A FORECASTER:',' "CATASTROPHE"'],
  [st('end'),DUR-.8,'YOUR CALL:',' GO OR WAIT?']],t);
 // labels on the real things
 lab('NEUTRAL IRELAND',4,.56,.3,t,fade(t,w('ireland','post')-.1,en('ireland')),240);
 lab('EISENHOWER',6,.3,.28,t,fade(t,w('stagg','eisenhower'),en('stagg')+.1),220);
 lab('LANDING CRAFT',3,.58,.66,t,fade(t,w('storm','thousands')-.2,en('storm')),230);
 lab('ARTIFICIAL HARBOR',9,.45,.5,t,fade(t,w('whatif','next')-.1,w('storm2','storm')-.3),230);
 lab('WRECKED, JUNE 1944',10,.4,.55,t,fade(t,w('storm2','wrecked')-.2,w('storm2','landing')-.2),230)}
window.thumb=()=>makeThumb(()=>shot('00.jpg',1,0,2,{from:[.5,.62,1.05],to:[.5,.62,1.05],bw:true}),['ONE FORECAST','DECIDED','D-DAY'],[WH,YE,WH],Ht*.08);
