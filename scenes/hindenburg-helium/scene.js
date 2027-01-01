// Hindenburg: built for helium, flown on hydrogen. Real 1936-37 photos, a burn-time counter, then the What If.
function terr(){return -50}
await photos(['burn.jpg','bday.jpg','hangar.jpg','side.jpg','cells.jpg','below.jpg','build.jpg','nose.jpg','fall.jpg','dis2.jpg','city.jpg','crew.jpg','lounge.jpg','milan.jpg']);
function update(t){C.position.set(0,10,0);C.lookAt(0,10,-10)}
const A=(id,w)=>at(id,w);
// the shot list: [file, start, end, options]
const SHOTS=[
 ['burn.jpg',-.4,2.45,{from:[.5,.52,1.0],to:[.56,.5,1.12]}],
 ['bday.jpg',2.1,L.ship.start+.25,{from:[.5,.4,1.0],to:[.5,.36,1.15]}],
 ['hangar.jpg',L.ship.start-.1,A('ship','fly')-.05,{from:[.62,.55,1.0],to:[.7,.6,1.18]}],
 ['side.jpg',A('ship','fly')-.4,L.gas.start+.2,{from:[.5,.5,1.06],to:[.5,.5,.96],fit:true}],
 ['cells.jpg',L.gas.start-.15,A('gas','in')+.05,{from:[.5,.55,1.0],to:[.5,.42,1.2]}],
 ['below.jpg',A('gas','in')-.3,L.hydro.start+.2,{from:[.55,.45,1.0],to:[.58,.4,1.18],bw:true}],
 ['build.jpg',L.hydro.start-.15,L.fire.start+.2,{from:[.5,.35,1.0],to:[.5,.3,1.18]}],
 ['nose.jpg',L.fire.start-.15,A('fire','it')-.1,{from:[.5,.5,.94],to:[.5,.5,1.04],fit:true}],
 ['burn.jpg',A('fire','it')-.45,A('fire','seconds')-.2,{from:[.66,.4,1.3],to:[.62,.45,1.08]}],
 ['fall.jpg',A('fire','seconds')-.55,A('after','passenger')+.05,{from:[.5,.45,1.0],to:[.52,.42,1.2]}],
 ['dis2.jpg',A('after','passenger')-.3,L.whatif.start+.25,{from:[.36,.5,1.0],to:[.33,.5,1.15]}],
 ['city.jpg',L.whatif.start-.1,A('whatif','airships')-.05,{from:[.36,.34,1.2],to:[.36,.3,1.4],bw:true}],
 ['crew.jpg',A('whatif','airships')-.4,A('whatif','others')+.05,{from:[.5,.4,1.0],to:[.52,.35,1.18],bw:true}],
 ['hangar.jpg',A('whatif','others')-.3,L.end.start+.2,{from:[.72,.72,1.15],to:[.66,.66,1.0],bw:true}],
 ['lounge.jpg',L.end.start-.15,A('end','balloon')+.1,{from:[.5,.5,1.0],to:[.5,.55,1.18]}],
 ['milan.jpg',A('end','balloon')-.25,A('end','gas')-.15,{from:[.35,.35,1.0],to:[.32,.32,1.18]}],
 ['burn.jpg',A('end','gas')-.5,DUR+.4,{from:[.56,.5,1.12],to:[.5,.52,1.0]}]];
function arrow(label,px,py,lx,ly,a){if(a<=0)return;X.globalAlpha=a;X.lineCap='round';for(const[cw,cs]of[[10,'rgba(10,20,28,.55)'],[4,CY]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();X.moveTo(lx,ly+20);X.lineTo(mix(lx,px,a),mix(ly+20,py,a));X.stroke()}
 X.fillStyle=CY;X.beginPath();X.arc(mix(lx,px,a),mix(ly+20,py,a),9,0,7);X.fill();tx(label,lx,ly,'800 64px BC',CY,'center',9);X.globalAlpha=1}
// a dark label box in the middle of the frame
function stamp(l1,l2,t,a,b,col=YE){const k=fade(t,a,b,.15,.25);if(k<=0)return;X.globalAlpha=k;const y=700;X.fillStyle='rgba(8,10,16,.72)';X.fillRect(Wd/2-400,y,800,230);X.strokeStyle=col;X.lineWidth=6;X.strokeRect(Wd/2-400,y,800,230);
 tx(l1,Wd/2,y+92,'800 64px BC',WH,'center',8);tx(l2,Wd/2,y+190,'800 76px BC',col,'center',10);X.globalAlpha=1}
// the size comparison drawn under the real photo: Hindenburg 245 m, Boeing 747 about 71 m
function scale(t){const a=A('ship','more')-.1,k=fade(t,a,L.gas.start,.3,.3);if(k<=0)return;const x0=90,full=900,g=clamp((t-a)/.8),j=clamp((t-A('ship','jumbo')+.2)/.6);X.globalAlpha=k;
 X.fillStyle=YE;X.fillRect(x0,1050,full*g,26);tx('HINDENBURG  245 M',x0,1030,'800 52px BC',YE,'left',8);
 X.fillStyle=CY;X.fillRect(x0,1150,full*71/245*j,26);if(j>0){X.globalAlpha=k*j;tx('JUMBO JET  71 M',x0,1130,'800 52px BC',CY,'left',8)}X.globalAlpha=1}
function graphics(t){
 for(const[n,a,b,o]of SHOTS)shot(n,t,a,b,o);
 // hook: big text for silent viewers
 const h=fade(t,-1,2.3,.1,.35);if(h>0){X.globalAlpha=h;tx('YOUR PARTY BALLOON',Wd/2,1120,'800 100px BC',WH,'center',13);tx('HAS THE GAS IT NEEDED',Wd/2,1240,'800 84px BC',YE,'center',11);X.globalAlpha=1}
 // counter: seconds of fire, 0 to 34, landing on 34 as it is spoken
 const c0=A('fire','caught'),c1=A('fire','34'),c=fade(t,c0-.3,L.whatif.start-.1,.2,.3);
 if(c>0){X.globalAlpha=c;counter('SECONDS',String(Math.round(34*clamp((t-c0)/(c1-c0)))));X.globalAlpha=1}
 scale(t);
 stamp('U.S. LAW, 1927','NO HELIUM EXPORTS',t,A('gas','banned')-.15,L.hydro.start+.1);
 stamp('BY JUNE 1939','PLANES FLY THE ATLANTIC',t,A('whatif','planes')-.15,L.end.start,CY);
 stamp('HYDROGEN','LIGHTER, CHEAPER, IT BURNS',t,A('hydro','hydrogen')-.1,L.fire.start,'#FF8A3D');
 callouts([[L.ship.start+.1,A('ship','more')-.15,'YEAR',' 1936'],[L.gas.start,A('gas','banned')-.2,'HELIUM',' CANNOT BURN'],[L.fire.start+.1,A('fire','caught')-.2,'6 MAY',' 1937'],
  [L.after.start,L.whatif.start-.05,'SURVIVED',' 62 OF 97'],[L.whatif.start,L.end.start-.05,'WHAT',' IF'],[L.end.start+.1,DUR,'YOUR',' CALL?']],t);
 // tags on real things
 arrow('GAS CELLS',850,820,Wd/2,620,fade(t,A('gas','designed'),A('gas','in')-.2,.3,.2));
 const w0=fade(t,L.fire.start+.3,A('fire','it')-.2,.3,.2);if(w0>0){X.globalAlpha=w0;tx('THE HINDENBURG, 1936',Wd/2,1120,'800 52px BC',CY,'center',9);X.globalAlpha=1}
 const w1=fade(t,L.whatif.start+.3,A('whatif','others')-.2,.3,.2);if(w1>0){X.globalAlpha=w1;tx('REAL PHOTOS, 1936',Wd/2,1180,'800 52px BC',CY,'center',9);X.globalAlpha=1}
}
window.thumb=()=>makeThumb(()=>shot('burn.jpg',1,0,2,{from:[.5,.56,1.0],to:[.5,.56,1.0]}),['BALLOON GAS','COULD HAVE','SAVED IT'],[WH,WH,YE]);
