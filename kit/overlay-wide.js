// overlay for 1920x1080 long videos: same functions as overlay.js, placed for a wide picture
const cv=document.getElementById('o');cv.width=Wd;cv.height=Ht;const X=cv.getContext('2d');
const YE='#FFDD33',WH='#fff',CY='#4FE3F5';
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(C);return[(v.x*.5+.5)*Wd,(-v.y*.5+.5)*Ht,v.z<1&&v.z>-1]};
function tx(s,x,y,font,col,al='left',o=9){X.font=font;X.textAlign=al;X.lineJoin='round';X.lineWidth=o;X.strokeStyle='rgba(12,12,18,.92)';X.strokeText(s,x,y);X.fillStyle=col;X.fillText(s,x,y)}
const fade=(t,a,b,i=.25,o=.25)=>Math.min(ss(a,a+i,t),1-ss(b-o,b,t));
function tag(s,p,a,up=120,col=CY,fs=56,y0=290){if(a<=0)return;const q=proj(...p);if(!q[2]||q[0]<-60||q[0]>Wd+60)return;X.globalAlpha=a;X.font=`800 ${fs}px BC`;const w=X.measureText(s).width;const x=clamp(q[0],w/2+60,Wd-w/2-60),y=clamp(q[1]-up,y0,800);
 for(const[cw,cs]of[[8,'rgba(10,20,28,.55)'],[3,col]]){X.lineWidth=cw;X.strokeStyle=cs;X.beginPath();X.moveTo(x,y+18);X.lineTo(q[0],mix(y+18,q[1],a));X.stroke();const l=x-w/2-18,r=x+w/2+18,T0=y-fs*.95,B=y+15,k=16;X.beginPath();X.moveTo(l+k,T0);X.lineTo(l,T0);X.lineTo(l,T0+k);X.moveTo(r-k,T0);X.lineTo(r,T0);X.lineTo(r,T0+k);X.moveTo(l+k,B);X.lineTo(l,B);X.lineTo(l,B-k);X.moveTo(r-k,B);X.lineTo(r,B);X.lineTo(r,B-k);X.stroke()}
 X.fillStyle=col;X.beginPath();X.arc(q[0],mix(y+18,q[1],a),6,0,7);X.fill();tx(s,x,y,`800 ${fs}px BC`,col,'center',8);X.globalAlpha=1}
const caps=[];for(const l of timing.lines){let g=[];const fl=()=>{if(g.length)caps.push(g);g=[]};for(const w of l.words){if(g.length>=7||(g.map(a=>a[0]).join(' ')+' '+w[0]).length>38)fl();g.push(w);if(/[.,?!]$/.test(w[0])&&(g.length>2||/[.?!]$/.test(w[0])))fl()}fl()}
caps.forEach((g,i)=>{g.s=g[0][1]-.04;const n=caps[i+1];g.e=n?Math.min(n[0][1]-.04,g[g.length-1][2]+.45):g[g.length-1][2]+.5});
function callouts(list,t){for(const[a,b,y,w]of list){const k=fade(t,a,b,.2,.2);if(k<=0)continue;X.globalAlpha=k;X.font='800 58px BC';const w1=X.measureText(y).width,w2=X.measureText(w).width,r=Wd-64,o=(1-k)*30;tx(w,r+o,112,'800 58px BC',WH,'right',9);tx(y,r-w2+o,112,'800 58px BC',YE,'right',9);X.fillStyle=YE;X.fillRect(r-w1-w2+o,126,w1+w2,5);X.globalAlpha=1}}
function counter(label,value,sub,subValue,a=1){X.globalAlpha=a;tx(label,66,92,'800 40px BC',WH,'left',8);X.font='800 40px BC';X.fillStyle=YE;X.fillRect(66,102,X.measureText(label).width,4);tx(value,64,200,'800 104px BC',YE,'left',13);if(sub){tx(sub+' ',66,252,'800 42px BC',WH,'left',8);X.font='800 42px BC';tx(subValue,66+X.measureText(sub+' ').width,252,'800 42px BC',YE,'left',8)}X.globalAlpha=1}
// chapter title, lower left
function chapter(n,s,a){if(a<=0)return;X.globalAlpha=a;const o=(1-a)*-40;X.font='800 120px BC';const w=X.measureText(s).width;X.fillStyle='rgba(8,12,22,.62)';X.fillRect(0,640,w+170+o,190);X.fillStyle=YE;X.fillRect(0,640,14,190);tx(n,70+o,694,'800 44px BC',YE,'left',8);tx(s,68+o,800,'800 120px BC',WH,'left',12);X.globalAlpha=1}
function shade(){const g=X.createLinearGradient(0,0,0,300);g.addColorStop(0,'rgba(6,12,28,.45)');g.addColorStop(1,'rgba(6,12,28,0)');X.fillStyle=g;X.fillRect(0,0,Wd,300);const h=X.createLinearGradient(0,820,0,Ht);h.addColorStop(0,'rgba(6,12,28,0)');h.addColorStop(1,'rgba(6,12,28,.5)');X.fillStyle=h;X.fillRect(0,820,Wd,260)}
function captions(t){const c=caps.find(g=>t>=g.s&&t<g.e);if(c){let fs=58;X.font=`700 ${fs}px OS`;const sp=.27;let ws=c.map(w=>X.measureText(w[0].replace(/[.]$/,'')).width),tot=ws.reduce((a,b)=>a+b)+sp*fs*(c.length-1);let x=(Wd-tot)/2,on=0;c.forEach((w,i)=>{if(t>=w[1]-.03)on=i});c.forEach((w,i)=>{tx(w[0].replace(/[.]$/,''),x,992,`700 ${fs}px OS`,i==on?YE:WH,'left',11);x+=ws[i]+sp*fs})}}
// ---------- run: the scene defines shotAt(t), update(t,shot) and graphics(t); cuts get a short dissolve ----------
const XF=.3;
window.renderAt=t=>{pU.tm.value=t;const i=shotAt(t);const a=SH[i][0];update(t,i);R.render(S,C);
 if(i>0&&t<a+XF){const g=document.createElement('canvas');g.width=Wd;g.height=Ht;g.getContext('2d').drawImage(R.domElement,0,0);update(t,i-1);R.render(S,C);X.globalAlpha=1;X.drawImage(R.domElement,0,0);X.globalAlpha=ss(0,1,(t-a)/XF);X.drawImage(g,0,0);X.globalAlpha=1;update(t,i)}else X.drawImage(R.domElement,0,0);
 shade();graphics(t);captions(t);return true};
window.frame=t=>{renderAt(t);return cv.toDataURL('image/jpeg',.93)};window.DUR=DUR;
await document.fonts.load('800 50px BC');await document.fonts.load('700 50px OS');window.ready=true;
