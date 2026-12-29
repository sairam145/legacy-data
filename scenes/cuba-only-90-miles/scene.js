// ---------- Only 90 miles: Key West to Havana, 1959 to 2026 ----------
// x = west to east on screen (left = east, like looking south from Key West), -z = south toward Cuba.
// The strait is shortened to about 2.2 km so one camera path can cross it; every object is at real size.
// Key West shore at z = 0, Havana's coast at z = -2205. Sea level y = 0.
const w=(id,x,n=0)=>at(id,x,n);
const HAV=-2205;
const morroD=(x,z)=>Math.hypot((x+170)*.8,z+2262);
function terr(x,z){
 if(z>-60)return mix(-7,.7,ss(-14,-5,z));                       // Key West, low and flat
 if(z<HAV+40){let h=mix(-7,1.6,ss(HAV+6,HAV-3,z));             // Havana: seawall line, then the city
  h=Math.max(h,mix(-7,15,ss(78,38,morroD(x,z))));               // the rock of El Morro, east of the harbour mouth
  if(x>-112&&x<-52&&z<HAV+10)h=Math.min(h,mix(1.6,-7,ss(-112,-100,x)*ss(-52,-64,x)));  // harbour channel
  return h+ss(HAV-150,HAV-600,z)*12*n2(x*.004,z*.004)}
 return -7}
ground('paved',0,0,420,300);ground('dry',0,-2300,800,360);
const SEA=sea(0,0,-1100,9000,9000);seas.forEach(m=>m.uniforms.fd.value=.00026);
S.fog.density=.00024;
// ---------- Key West: seawall, the buoy, houses, palms, visitors ----------
sc(mesh(box,trav,0,.25,-5.6),90,1.9,1.1);
const BUOY=southBuoy(0,.7,-1.2);BUOY.rotation.y=Math.PI+.62;
{const h=[];for(let i=0;i<9;i++)h.push([-52+i*12.5,34+hash(i,2)*6,9,6+2*hash(i,3),9]);houses(h)}
palms([[-14,6,1.1],[16,9],[24,4,1.2],[-26,12,.9],[34,16],[-38,20,1.15],[8,22,.9]]);
crowd(person('#fff',false),walkers(16,-30,30,3,24,7),['#3d7fbf','#f2f2f2','#e07a3d','#4f9a62','#d8c24a']);
// ---------- 1961: landing craft with exiles, heading south ----------
const LC=[];for(let i=0;i<5;i++){const b=landingCraft(i);LC.push(b)}
const lcPos=(i,t)=>[-70+i*13+(i%2)*5,0,-330-(i%2)*14-i*4-t*4.2];
// ---------- 1962: a Soviet freighter with long canvas-covered cargo, U.S. Navy destroyers on a line ----------
const FR=steelShip('freighter');const DS=[steelShip('destroyer'),steelShip('destroyer'),steelShip('destroyer')];
const DSP=[[70,-860,-.35],[-190,-905,-.25],[330,-815,-.42]];
// a cargo ship idle at anchor (trade cut off)
const CG=steelShip('freighter',false);CG.position.set(25,0,-1190);CG.rotation.y=Math.PI*.42;CG.children[2].visible=false;
// ---------- 2026: an oil tanker turning away ----------
const TK=steelShip('tanker');
// ---------- Havana: Malecón seawall, city, El Morro and its lighthouse ----------
sc(mesh(box,grey,330,1.1,HAV-.4),760,2.6,1.2);
{const h=[];for(let r=0;r<3;r++)for(let i=0;i<34;i++){const x=-30+i*21+hash(i,r+4)*5;if(x<-40)continue;h.push([x,HAV-28-r*24-hash(i,r)*4,15+hash(i,r+1)*5,8+12*hash(i,r+2)+r*3,14])}houses(h)}
palms([[20,HAV-12],[80,HAV-12,1.1],[150,HAV-12],[230,HAV-12,1.2],[300,HAV-12]]);
crowd(person('#fff',false),walkers(26,-20,520,HAV-6,HAV-12,11,()=>1.6),['#f2f2f2','#3d7fbf','#e8a33d','#c94b4b','#5aa1a8']);
const MOR=morroFort(-170,-2262,15);
// smoke over the harbour: many separate puffs (shown from the strike line on)
const SMK=[],SMK0=[-20,0,-2420];for(let i=0;i<22;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,color:'#5c5752',transparent:true,depthWrite:false,fog:true}));S.add(s);SMK.push(s)}
// ---------- camera ----------
const CK=[
 [0,[6.2,2.3,7.4],[.5,2.2,-3.2]],
 [2.6,[5.5,4.2,9.5],[-.3,2.0,-4]],
 [5.2,[-2,16,2],[-10,4,-120]],
 [8.2,[-20,22,-170],[-45,3,-360]],
 [10.6,[-18,12,-318],[-42,1.5,-385]],
 [14.2,[-58,7,-388],[-40,1.5,-405]],
 [17.4,[-75,18,-470],[-25,3,-640]],
 [20.2,[50,22,-940],[-25,8,-975]],
 [23.4,[140,26,-965],[-60,4,-880]],
 [26.4,[120,48,-1040],[0,4,-960]],
 [28.2,[90,40,-1080],[25,8,-1190]],
 [30.0,[-10,46,-1090],[90,14,-1480]],
 [33.6,[40,32,-1340],[110,6,-1480]],
 [37.2,[-10,26,-1470],[100,6,-1520]],
 [40.4,[40,50,-1720],[-40,18,-2330]],
 [43.6,[-10,42,-2060],[-110,14,-2290]],
 [46.4,[150,18,-2125],[60,10,-2250]],
 [49.4,[112,10,-2228],[118,0,-2160]],
 [DUR+.5,[117.2,5.2,-2213],[118.5,-4,-2150]]];
const TV0=[3.3,.7,-.3],TV1=[118,2.4,HAV-1.4];
function update(t){
 // the traveler: walks up beside the buoy at the start; at the end he stands on the Malecón looking north to Florida
 if(t<20){const k=ss(0,3.2,t);moveTraveler(t,TV0[0]+.9-k*.9,TV0[1],TV0[2]+1.4-k*1.4,Math.PI+.25,1-ss(2.6,3.4,t))}
 else moveTraveler(t,TV1[0],TV1[1],TV1[2],0,0);
 updateCrowds(t,900);updateBirds(t,0,30,-40);
 LC.forEach((b,i)=>{const p=lcPos(i,t);b.position.set(p[0],.15+.12*Math.sin(t*1.7+i),p[2]);b.rotation.set(.02*Math.sin(t*1.3+i),Math.PI,.03*Math.sin(t*1.1+i*2))});
 {const k=ss(19,30,t);FR.position.set(-25+k*30,0,-975+k*10);FR.rotation.y=mix(Math.PI*.82,Math.PI*1.55,k)}  // turns back
 DS.forEach((d,i)=>{const p=DSP[i];d.position.set(p[0]+Math.sin(p[2])*(t-20)*2.2,0,p[1]+Math.cos(p[2])*(t-20)*2.2);d.rotation.y=p[2]+Math.PI/2})
 {const k=ss(33,47,t);TK.position.set(120+k*40,0,-1520+k*25);TK.rotation.y=mix(Math.PI*.95,Math.PI*1.35,k)}
 const s0=L.strike.start-.6;SMK.forEach((s,i)=>{const life=9,age=((t+i*life/SMK.length)%life),k=age/life,on=ss(s0,s0+2,t)*(t>s0?1:0);s.position.set(SMK0[0]+(hash(i,2)-.5)*10+k*k*70,4+age*9,SMK0[2]+(hash(i,3)-.5)*10-k*20);s.scale.setScalar(10+k*55);s.material.opacity=.7*on*ss(0,.1,k)*(1-ss(.5,1,k));s.visible=on>0});
 moveCamera(CK,t);
 if(C.position.y<2.5)C.position.y=2.5;C.updateMatrixWorld();
 const g=cr(CK,2,t);aimShadows(g[0],Math.max(0,g[1]-4),g[2],t<3?30:t<46?150:90)}
// ---------- overlay ----------
const Y59=w('rev','1959'),Y61=w('bay','1961'),Y62=w('miss','1962'),Y26=w('oil','2026');
function year(t){return Math.round(kf([[0,1955],[Y59,1959],[Y61-.8,1959],[Y61,1961],[Y62-.6,1961],[Y62,1962],[w('emb','still'),1962],[Y26,2026]],t))}
function graphics(t){
 if(t<L.end.start)counter('YEAR',String(year(t)));
 else if(t<w('end','still'))counter('YEAR','2026','SINCE 1959:','67 YRS');
 else counter('YEAR','2026','STILL','~90 MI');
 callouts([[.15,L.rev.start-.05,'ONLY ~90',' MILES'],[L.rev.start,L.bay.start-.05,'1959',' REVOLUTION'],
  [L.bay.start,w('bay','within')-.05,'1961',' BAY OF PIGS'],[w('bay','within')-.05,L.miss.start-.05,'BEATEN IN',' 3 DAYS'],
  [L.miss.start,w('miss','for')-.05,'1962',' MISSILE CRISIS'],[w('miss','for')-.05,L.emb.start-.05,'13',' DAYS'],
  [L.emb.start,w('emb','that',1)-.05,'1962',' EMBARGO'],[w('emb','that',1)-.05,L.oil.start-.05,'STILL',' IN FORCE'],
  [L.oil.start,L.strike.start-.05,'2026',' OIL BLOCKADE'],[L.strike.start,L.end.start-.05,'MON 28 DEC',' U.S. STRIKE'],
  [L.end.start,DUR+1,'67 YEARS,',' SAME SEA']],t);
 tag('SOUTHERNMOST POINT',[0,3.9,-1.2],fade(t,.3,2.9),170,620);
 tag('KEY WEST',[-10,6,32],fade(t,3.1,5.4),150,620);
 tag('HAVANA',[150,6,HAV-40],fade(t,w('rev','havana')-.2,L.bay.start-.1),140,700);
 tag('EXILE BRIGADE',(p=>[p[0],2.4,p[2]])(lcPos(2,t)),fade(t,w('bay','exiles')-.2,w('bay','within')-.2),150,640);
 tag('SOVIET FREIGHTER',[FR.position.x,16,FR.position.z],fade(t,w('miss','soviet')-.2,w('miss','for')-.15),170,620);
 {const a=fade(t,w('miss','for')-.1,w('emb','that',1)-.1,.3,.3);if(a>0){line3(DS.map(d=>[d.position.x,3,d.position.z]).sort((p,q)=>p[0]-q[0]),a);tag('U.S. NAVY BLOCKADE',[DS[0].position.x,14,DS[0].position.z],a,170,620)}}
 tag('CARGO SHIP',[CG.position.x,18,CG.position.z],fade(t,w('emb','america')-.1,w('emb','that',1)-.2),170,620);
 tag('OIL TANKER',[TK.position.x,22,TK.position.z],fade(t,w('oil','oil')-.3,L.strike.start+.4),170,620);
 tag('HAVANA HARBOUR',[SMK0[0],30,SMK0[2]],fade(t,w('strike','direct')-.1,L.end.start+.3),170,620);
 tag('EL MORRO',[-160,24,-2262],fade(t,L.strike.start+.3,w('strike','direct')-.2),160,620);
 {const a=fade(t,w('end','still')-.3,DUR+1,.3,.01);if(a>0)tag('FLORIDA ~90 MI',[118,3,-1700],a,120,700)}}
