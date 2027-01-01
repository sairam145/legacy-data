// Apollo 11: the 1202 alarm. Real NASA photos, a counter of program alarms, then the What If.
function terr(){return -50}
await photos(['as11-40-5903.jpg','as11-44-6642.jpg','as11-44-6581.jpg','as11-37-5437.jpg','dsky.jpg','as11-36-5390.jpg','S69-39817.jpg','as11-37-5505.jpg','as11-40-5878.jpg','AS12-48-7133.jpg','as12-47-6988.jpg','S69-40023.jpg']);
function update(t){C.position.set(0,10,0);C.lookAt(0,10,-10)}
const A=(id,w)=>at(id,w);
// the shot list: [file, start, end, options]
const SHOTS=[
 ['as11-40-5903.jpg',-.4,3.95,{from:[.52,.32,1.05],to:[.52,.26,1.22]}],
 ['as11-44-6642.jpg',3.6,L.alarm.start+.2,{from:[.5,.55,1.0],to:[.47,.52,1.2]}],
 ['as11-44-6581.jpg',L.alarm.start-.15,A('alarm','when')-.1,{from:[.5,.5,1.05],to:[.5,.52,1.25]}],
 ['as11-37-5437.jpg',A('alarm','when')-.45,L.memory.start+.2,{from:[.55,.5,1.0],to:[.6,.55,1.18]}],
 ['dsky.jpg',L.memory.start-.15,A('memory','and')+.1,{from:[.55,.55,1.0],to:[.5,.5,1.18]}],
 ['as11-36-5390.jpg',A('memory','and')-.25,L.drop.start+.35,{from:[.55,.45,1.02],to:[.58,.4,1.2]}],
 ['dsky.jpg',L.drop.start,A('drop','drops')+.05,{from:[.42,.42,1.25],to:[.39,.36,1.5]}],
 ['as11-44-6581.jpg',A('drop','drops')-.3,L.go.start+.2,{from:[.5,.62,1.35],to:[.5,.58,1.1]}],
 ['S69-39817.jpg',L.go.start-.15,A('go','alarm')-.05,{from:[.42,.62,1.05],to:[.38,.6,1.25]}],
 ['as11-37-5437.jpg',A('go','alarm')-.4,L.land.start+.2,{from:[.4,.7,1.2],to:[.35,.75,1.35]}],
 ['as11-37-5505.jpg',L.land.start-.15,A('land','calls')+.1,{from:[.55,.45,1.0],to:[.6,.5,1.18]}],
 ['as11-40-5878.jpg',A('land','calls')-.25,L.whatif.start+.25,{from:[.6,.6,1.0],to:[.62,.62,1.2]}],
 ['AS12-48-7133.jpg',L.whatif.start-.1,A('whatif','next')-.05,{from:[.45,.55,1.0],to:[.42,.55,1.2],bw:true}],
 ['as12-47-6988.jpg',A('whatif','next')-.4,L.end.start+.2,{from:[.45,.55,1.0],to:[.52,.55,1.22]}],
 ['S69-40023.jpg',L.end.start-.15,A('end','next')+.25,{from:[.5,.45,1.0],to:[.5,.4,1.15],bw:true}],
 ['as11-40-5903.jpg',A('end','next')-.1,DUR+.4,{from:[.52,.4,1.35],to:[.52,.32,1.05]}]];
// where a point of a photo lands on screen (same math as shot/drawPhoto)
function pt(n,t,a,b,o,px,py){const im=PH[n],f=o.from,g=o.to,k=clamp((t-a)/(b-a)),u=k*k*(3-2*k)*.35+k*.65,cx=mix(f[0],g[0],u),cy=mix(f[1],g[1],u),z=mix(f[2],g[2],u);
 const s=Math.max(Wd/im.width,Ht/im.height)*z,w=im.width*s,h=im.height*s,x=clamp(Wd/2-cx*w,Wd-w,0),y=clamp(Ht/2-cy*h,Ht-h,0);return[x+px*w,y+py*h]}
function arrow(label,p,lx,ly,a){if(a<=0)return;X.globalAlpha=a;X.lineCap='round';for(const[cw,cs]of[[10,'rgba(10,20,28,.55)'],[4,CY]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();X.moveTo(lx,ly+20);X.lineTo(mix(lx,p[0],a),mix(ly+20,p[1],a));X.stroke()}
 X.fillStyle=CY;X.beginPath();X.arc(mix(lx,p[0],a),mix(ly+20,p[1],a),9,0,7);X.fill();tx(label,lx,ly,'800 70px BC',CY,'center');X.globalAlpha=1}
// the flashing program alarm panel
function alarm(code,t,a,b){const k=fade(t,a,b,.12,.2);if(k<=0)return;const on=Math.floor((t-a)*3)%2==0?1:.55;X.globalAlpha=k;X.fillStyle='rgba(8,10,16,.78)';X.fillRect(Wd/2-300,690,600,250);X.strokeStyle=YE;X.lineWidth=6;X.strokeRect(Wd/2-300,690,600,250);
 tx('PROGRAM ALARM',Wd/2,760,'800 58px BC',WH,'center',8);X.globalAlpha=k*on;tx(code,Wd/2,900,'800 150px BC',YE,'center',14);X.globalAlpha=1}
function graphics(t){
 for(const[n,a,b,o]of SHOTS)shot(n,t,a,b,o);
 // hook: big text for silent viewers
 const h=fade(t,-1,2.4,.1,.35);if(h>0){X.globalAlpha=h;tx('A PHONE TRICK',Wd/2,1140,'800 112px BC',WH,'center',13);tx('SAVED THE MOON LANDING',Wd/2,1260,'800 84px BC',YE,'center',11);X.globalAlpha=1}
 // counter: program alarms, one to five
 const ks=[A('alarm','1202'),A('memory','flooding'),A('drop','restarts'),A('go','alarm'),A('go','5')];const n=ks.filter(k=>t>=k).length;
 const c=fade(t,ks[0]-.1,L.whatif.start,.2,.3);if(c>0){X.globalAlpha=c;counter('ALARMS',String(n));X.globalAlpha=1}
 alarm('1202',t,A('alarm','1202')-.05,L.memory.start+.35);
 alarm(t<A('go','5')?'1201':'1202',t,A('go','alarm')-.05,L.land.start);
 callouts([[L.alarm.start,A('alarm','1202')-.1,'JULY',' 1969'],[A('memory','about'),L.drop.start,'MEMORY',' 4 KB'],[L.drop.start+.1,L.go.start,'MIT',' SOFTWARE'],[A('go','26')-.1,A('go','alarm')-.1,'AGE',' 26'],
  [A('land','30')-.1,L.whatif.start-.05,'FUEL CALL',' 30 S'],[L.whatif.start,L.end.start-.05,'WHAT',' IF'],[L.end.start+.1,DUR,'YOUR',' CALL?']],t);
 // tags on real things
 let s=SHOTS[4];arrow('REAL APOLLO DSKY',pt(s[0],t,s[1],s[2],s[3],.52,.55),Wd/2,620,fade(t,A('memory','computer'),A('memory','and'),.3,.2));
 s=SHOTS[6];arrow('RESTART',pt(s[0],t,s[1],s[2],s[3],.382,.318),Wd/2-60,1300,fade(t,A('drop','restarts')-.2,A('drop','blink')+.35,.3,.2));
 s=SHOTS[8];arrow('MISSION CONTROL',pt(s[0],t,s[1],s[2],s[3],.42,.75),Wd/2,620,fade(t,L.go.start+.2,A('go','alarm')-.3,.3,.2));
 s=SHOTS[10];arrow('EAGLE\'S SHADOW',pt(s[0],t,s[1],s[2],s[3],.62,.42),Wd/2-120,640,fade(t,A('land','touch'),A('land','calls'),.3,.2));
 s=SHOTS[12];const w1=fade(t,L.whatif.start+.3,A('whatif','next')-.2,.3,.2);if(w1>0){X.globalAlpha=w1;tx('REAL PHOTO: APOLLO 12, NOV 1969',Wd/2,1180,'800 52px BC',CY,'center',9);X.globalAlpha=1}
 s=SHOTS[13];arrow('PETE CONRAD',pt(s[0],t,s[1],s[2],s[3],.43,.62),Wd/2+60,700,fade(t,A('whatif','pete')-.2,L.end.start,.3,.2));
}
window.thumb=()=>makeThumb(()=>shot('as11-40-5903.jpg',1,0,2,{from:[.52,.28,1.12],to:[.52,.28,1.12]}),['A PHONE TRICK','SAVED THE','MOON LANDING'],[WH,WH,YE],Ht*.5);
