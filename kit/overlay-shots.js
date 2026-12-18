// Short (1080x1920) made of camera shots: scene defines SH, shotAt(t), update(t,i), graphics(t)
const cv=document.getElementById('o');cv.width=Wd;cv.height=Ht;const X=cv.getContext('2d');
const YE='#FFDD33',WH='#fff',CY='#4FE3F5';
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(C);return[(v.x*.5+.5)*Wd,(-v.y*.5+.5)*Ht,v.z<1&&v.z>-1]};
function tx(s,x,y,font,col,al='left',o=10){X.font=font;X.textAlign=al;X.lineJoin='round';X.lineWidth=o;X.strokeStyle='rgba(12,12,18,.92)';X.strokeText(s,x,y);X.fillStyle=col;X.fillText(s,x,y)}
function line3(pts,a,close){ // world polyline clipped to the near plane
 X.globalAlpha=a;const cam=p=>V.set(...p).clone().applyMatrix4(C.matrixWorldInverse);const P2=[];const L3=close?[...pts,pts[0]]:pts;X.lineCap='round';for(const[cw,cs]of[[11,'rgba(10,20,28,.55)'],[5,CY]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();for(let i=1;i<L3.length;i++){let a0=cam(L3[i-1]),b0=cam(L3[i]);if(a0.z>-1&&b0.z>-1)continue;if(a0.z>-1)a0.lerp(b0,(-1-a0.z)/(b0.z-a0.z));if(b0.z>-1)b0.lerp(a0,(-1-b0.z)/(a0.z-b0.z));const s=v=>{const q=v.applyMatrix4(C.projectionMatrix);return[(q.x*.5+.5)*Wd,(-q.y*.5+.5)*Ht]};X.moveTo(...s(a0));X.lineTo(...s(b0))}X.stroke()}X.globalAlpha=1}
const fade=(t,a,b,i=.25,o=.25)=>Math.min(ss(a,a+i,t),1-ss(b-o,b,t));
function tag(s,p,a,up=190,yMin=420){if(a<=0)return;const q=proj(...p);if(!q[2])return;X.globalAlpha=a;X.font='800 82px BC';const w=X.measureText(s).width;const x=clamp(q[0],w/2+70,Wd-w/2-70),y=clamp(q[1]-up,yMin,1180);
 for(const[cw,cs]of[[10,'rgba(10,20,28,.55)'],[4,CY]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();X.moveTo(x,y+26);X.lineTo(q[0],mix(y+26,q[1],a));X.stroke();const l=x-w/2-24,r=x+w/2+24,T0=y-78,B=y+22,k=22;X.beginPath();X.moveTo(l+k,T0);X.lineTo(l,T0);X.lineTo(l,T0+k);X.moveTo(r-k,T0);X.lineTo(r,T0);X.lineTo(r,T0+k);X.moveTo(l+k,B);X.lineTo(l,B);X.lineTo(l,B-k);X.moveTo(r-k,B);X.lineTo(r,B);X.lineTo(r,B-k);X.stroke()}
 X.fillStyle=CY;X.beginPath();X.arc(q[0],mix(y+26,q[1],a),9,0,7);X.fill();tx(s,x,y,'800 82px BC',CY,'center');X.globalAlpha=1}
// caption groups: up to 4 words / 24 characters, broken at punctuation
const caps=[];for(const l of timing.lines){let g=[];const fl=()=>{if(g.length)caps.push(g);g=[]};for(const w of l.words){if(g.length>=4||(g.map(a=>a[0]).join(' ')+' '+w[0]).length>24)fl();g.push(w);if(/[.,?!]$/.test(w[0]))fl()}fl()}
caps.forEach((g,i)=>{g.s=g[0][1]-.04;const n=caps[i+1];g.e=n?Math.min(n[0][1]-.04,g[g.length-1][2]+.45):g[g.length-1][2]+.5});
// callouts top right: [from,to,'YELLOW',' WHITE']
function callouts(list,t){for(const[a,b,y,w]of list){const k=fade(t,a,b,.2,.2);if(k<=0)continue;X.globalAlpha=k;X.font='800 54px BC';const w1=X.measureText(y).width,w2=X.measureText(w).width,r=Wd-70,o=(1-k)*30;tx(w,r+o,172,'800 54px BC',WH,'right',9);tx(y,r-w2+o,172,'800 54px BC',YE,'right',9);X.fillStyle=YE;X.fillRect(r-w1-w2+o,186,w1+w2,5);X.globalAlpha=1}}
function counter(label,value,sub,subValue){tx(label,86,170,'800 50px BC',WH,'left',9);X.font='800 50px BC';X.fillStyle=YE;X.fillRect(86,182,X.measureText(label).width,5);tx(value,84,298,'800 124px BC',YE,'left',15);if(sub){tx(sub+' ',86,362,'800 54px BC',WH,'left',9);X.font='800 54px BC';tx(subValue,86+X.measureText(sub+' ').width,362,'800 54px BC',YE,'left',9)}}
function shade(){const g=X.createLinearGradient(0,0,0,460);g.addColorStop(0,'rgba(10,20,45,.42)');g.addColorStop(1,'rgba(10,20,45,0)');X.fillStyle=g;X.fillRect(0,0,Wd,460)}
function captions(t){
 // captions
 const c=caps.find(g=>t>=g.s&&t<g.e);if(c){let fs=70;X.font=`700 ${fs}px OS`;const sp=.27;let ws=c.map(w=>X.measureText(w[0].replace(/[.]$/,'')).width),tot=ws.reduce((a,b)=>a+b)+sp*fs*(c.length-1);if(tot>900){fs*=900/tot;ws=ws.map(w=>w*900/tot);tot=900}let x=(Wd-tot)/2;let on=0;c.forEach((w,i)=>{if(t>=w[1]-.03)on=i});
  c.forEach((w,i)=>{tx(w[0].replace(/[.]$/,''),x,1480,`700 ${fs}px OS`,i==on?YE:WH,'left',13);x+=ws[i]+sp*fs})}}

// ---------- run: the scene defines shotAt(t), update(t,shot) and graphics(t); cuts get a short dissolve ----------
const XF=.3;
window.renderAt=t=>{pU.tm.value=t;const i=shotAt(t);const a=SH[i][0];update(t,i);R.render(S,C);
 if(i>0&&t<a+XF){const g=document.createElement('canvas');g.width=Wd;g.height=Ht;g.getContext('2d').drawImage(R.domElement,0,0);update(t,i-1);R.render(S,C);X.globalAlpha=1;X.drawImage(R.domElement,0,0);X.globalAlpha=ss(0,1,(t-a)/XF);X.drawImage(g,0,0);X.globalAlpha=1;update(t,i)}else X.drawImage(R.domElement,0,0);
 shade();graphics(t);captions(t);return true};
window.frame=t=>{renderAt(t);return cv.toDataURL('image/jpeg',.93)};window.DUR=DUR;
await document.fonts.load('800 50px BC');await document.fonts.load('700 50px OS');window.ready=true;
