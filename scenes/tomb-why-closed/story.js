// ---------- why the tomb stays shut ----------
const rvX=z=>13*Math.sin(z*.085+.6)+4*Math.sin(z*.21);
function terr2(x,z){const d=deep;deep=false;const y=terr(x,z);deep=d;return y}
const rodG=new T.CylinderGeometry(1,1,1,6);
// crossbows on stands inside the chamber, aimed at the door
const XB=[[-4,-7],[4,-7],[-7.5,-10],[7.5,-10],[-2,-12],[2,-12]].map(([x,z])=>{const g=new T.Group();g.position.set(x,FY,z);g.rotation.y=Math.atan2(-x*.25,9-z)*1;g.scale.setScalar(1.5);
 mesh(merge([[cyl(.09,.12,1.1,0,.55,0,7),'#4a3220'],[new T.BoxGeometry(.16,.13,1.4).translate(0,1.2,.1),'#6a4426'],[new T.TorusGeometry(.62,.045,6,18,Math.PI).rotateX(Math.PI/2).translate(0,1.24,.72),'#3a2a1c'],[new T.BoxGeometry(1.24,.015,.015).translate(0,1.24,.25),'#e8dcc0'],[new T.BoxGeometry(.08,.08,.5).translate(0,1.1,-.5),'#8a6a30']]),vcM,0,0,0,g);S.add(g);return g});
const bolts=XB.map(()=>{const m=mesh(merge([[cyl(.025,.025,.9,0,0,0,5).rotateX(Math.PI/2),'#e8d6a0'],[new T.ConeGeometry(.05,.16,5).rotateX(Math.PI/2).translate(0,0,.5),'#9a9a92']]),vcM);m.castShadow=false;return m});
// scientists and mercury vapor above the tomb
const sci=[[4,14,0],[-6,10,1],[9,3,2]].map(([x,z,i])=>{const o=mesh(person('#f2f2ee',false),vcM,x,0,z);o.rotation.y=i*2.1;o.scale.setScalar(1.15);mesh(merge([[new T.BoxGeometry(.3,.2,.12).translate(0,1.0,.22),'#ffb400'],[cyl(.012,.012,.5,0,1.25,.25,4),'#333']]),vcM,0,0,0,o);return o});
const xbL=new T.PointLight('#ffb060',0,26,1.3);xbL.position.set(0,FY+5,-8);S.add(xbL);const vap=[];for(let i=0;i<46;i++){const s=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,color:'#cfdae6'}));s.visible=false;S.add(s);vap.push(s)}
// ---------- timing ----------
const tDoor=at('merc','an'),tPeel=at('paint','curled'),tFire=at('bow','fire'),tShut=at('tech','technology');
const doorOpen=t=>ss(tDoor-.2,tDoor+1.6,t)*(1-ss(tShut-.2,tShut+1.6,t));
const SH=[[0,[3.6,-27.6,17.5],[-.5,-25.2,0],[1.4,-27.9,13.5],[0,-25.6,0]],[at('hook','its'),[70,84,168],[0,24,0],[150,66,212],[0,22,0]],[at('hook','everyone'),[238,48,170],[40,20,0],[205,56,195],[10,22,0]],
 [L.paint.start,[356,15,70],[329,1,39],[340,7,53],[330,.6,40]],[at('paint','clay')-.1,[342,-3.5,41],[320,-6.3,39],[356,-2.9,47],[322,-6.8,42]],[at('paint','the',1)-.1,[334.2,-5.0,41.6],[328,-5.9,40.2],[331.8,-5.2,41.3],[328,-5.7,40.3]],[at('paint','but')-.1,[331.5,-5.25,41.3],[328,-5.62,40.3],[331.1,-5.35,39.9],[328,-5.55,40.35]],
 [L.merc.start,[0,-13,-8],[0,-30,-40],[0,-17,-13],[0,-30,-42]],[tDoor-.1,[.3,-26.6,9],[0,-25.5,-20],[-.8,-25.9,2.5],[0,-26,-20]],[at('merc','rivers')-.1,[-4.5,-24.2,-7],[-9.5,-30,-24],[-8.6,-27.3,-15],[-10.5,-30,-32]],
 [at('merc','and')-.1,[24,60,30],[0,53,4],[17,57.5,22],[0,53,4]],[L.bow.start,[6,-25.5,-17],[0,-29,-4],[4.5,-26,-14],[0,-29,-4]],[at('bow','fire')-.2,[0,-21,-2.5],[0,-29.5,-10],[0,-22,-2],[0,-29.5,-9]],[at('bow','nobody')-.1,[2,-24.5,-14],[0,-27,-46],[0,-24,-18],[0,-27,-46]],
 [L.tech.start,[180,74,190],[0,26,0],[140,62,150],[0,26,0]],[tShut-.3,[4,-23.5,-26],[0,-27.5,0],[2.5,-24.5,-19],[0,-27.5,0]],[L.end.start,[1.2,-26.6,12],[0,-25.6,0],[3.6,-27.6,17.5],[-.5,-25.2,0]]];
const shotAt=t=>{let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;return i};
const LA=new T.Vector3();
function cam(t,i){const s=SH[i],e=i+1<SH.length?SH[i+1][0]:DUR+.5,k=ss(0,1,(t-s[0])/(e-s[0]));C.position.set(...s[1].map((v,j)=>mix(v,s[3][j],k)));LA.set(...s[2].map((v,j)=>mix(v,s[4][j],k)));C.lookAt(LA)}
function update(t,i){cam(t,i);const P=[C.position.x,C.position.y,C.position.z];
 deep=P[1]<0||P[1]<HT+3&&Math.hypot(P[0],P[2]-30)<4||Math.hypot(P[0]-330,P[2]-40)<3&&P[1]<6;
 const nearS=P[0]<200&&Math.hypot(P[0],P[2]-30)<5,tomb=P[0]<200&&P[1]<(nearS?-25:-20)?1:0,pit=P[0]>250&&P[1]<-1?1:0,shaft=P[0]<200&&P[1]<HT&&P[1]>=-25&&nearS?1:0;
 S.userData.sky.visible=!tomb;beam.visible=pit==1;pitL.intensity=pit?17:0;S.userData.wellLid.visible=false;
 sun.intensity=tomb?0:pit?1.5:4.3;sun.castShadow=!tomb;const sk=shaft?ss(-25,-13,P[1]):0;hemi.intensity=tomb?.34:pit?1.3:shaft?mix(.34,2.6,sk):.78;if(tomb){hemi.color.set('#7f95c8');hemi.groundColor.set('#6b4a2c')}else if(pit||shaft){hemi.color.set('#f3dcbc');hemi.groundColor.set('#9a7048')}else{hemi.color.set('#9dbfee');hemi.groundColor.set('#a67c4c')}
 S.fog.color.set(tomb?'#0a0d18':pit?'#3a2a1c':'#e3cfae');S.fog.density=tomb?.0095:pit?.012:shaft?mix(.0095,.0007,sk):.0007;const low=P[0]<200&&P[1]<40;const fk=.9+.1*Math.sin(t*13)+.06*Math.sin(t*29);pl[0].intensity=low?130*fk:0;pl[1].intensity=low?55*fk:0;pl[2].intensity=low?60:0;
 torches.forEach((s,j)=>s.scale.setScalar(3.3+.5*Math.sin(t*14+j*2)+.3*Math.sin(t*31+j)));lamps.forEach((s,j)=>s.scale.setScalar(2.2+.25*Math.sin(t*12+j*1.7)));
 const o=doorOpen(t);leaf[0].rotation.y=1.45*o;leaf[1].rotation.y=-1.45*o;
 xbL.intensity=(i==11||i==12)?70:0;paintU.pt.value=t<L.paint.start?0:ss(at('paint','once')-.1,at('paint','bright')+.2,t)*(1-ss(tPeel-.4,at('paint','minutes'),t))*1.1;
 // bolts fly from each crossbow toward the door
 XB.forEach((g,j)=>{const b=bolts[j],k=(t-tFire+.15-.07*j)/.9;b.visible=k>0&&k<1.25&&tomb==1;if(!b.visible)return;g.updateMatrixWorld();b.scale.setScalar(3);const q=Math.min(k,1),a=new T.Vector3(0,1.24,.7).applyMatrix4(g.matrixWorld),z=new T.Vector3(g.position.x*.35,FY+1.4,-1.3);b.position.lerpVectors(a,z,q);b.lookAt(z.x+(z.x-a.x),z.y+(z.y-a.y),z.z+(z.z-a.z))});
 // vapor over the hill in 2020
 const vv=i==10;sci.forEach(s=>{s.visible=vv;s.position.y=terr2(s.position.x,s.position.z)});vap.forEach((s,j)=>{s.visible=vv;if(!vv)return;const ph=(t*.12+hash(j,1))%1,x=(hash(j,2)*2-1)*20,z=(hash(j,3)*2-1)*20;s.position.set(x+ph*3,HT+.5+ph*7,z);s.scale.setScalar(4+6*ph);s.material.opacity=.5*Math.sin(ph*Math.PI)});
 // traveler
 trav_.visible=false;if(i==0||i==16||i==15)moveTraveler(t,-.9,FY,8.2,Math.PI,0);else if(i==1||i==2||i==14)moveTraveler(t,3.2,terr2(3.2,38),38,Math.PI*.15,0);else if(i>=4&&i<=6)moveTraveler(t,330.6,PY,42.6,-Math.PI/2+.5,0);else if(i==8||i==9){const k=ss(tDoor+1,at('merc','inside')+.4,t);moveTraveler(t,-1.2,FY+.02,mix(8,-12,k),Math.PI,k>0&&k<1?1:0)}else if(i==10)moveTraveler(t,-3,terr2(-3,6),6,.6,0);else if(i==12)moveTraveler(t,-1.1,FY,8.6,Math.PI,0);
 updateCrowds(t,300);birds.visible=!tomb&&!pit&&!shaft;updateBirds(t,P[0]<200?20:300,P[0]<200?80:30,20);
 if(pit)aimShadows(335,-6,40,30);else if(P[0]>240)aimShadows(330,0,40,40);else if(i==10)aimShadows(0,HT,0,40);else aimShadows(0,20,20,230)}
function graphics(t){counter('SEALED FOR','2,200+ YRS');
 callouts([[.15,at('hook','its')-.2,'NEVER',' OPENED'],[at('paint','1974')-.1,at('paint','clay')-.2,'CHINA,',' 1974'],[at('paint','painted')-.1,tPeel-.4,'TRUE',' COLORS'],[tPeel-.3,L.paint.end+.2,'GONE',' IN MINUTES'],[at('merc','historian')-.1,at('merc','rivers')-.2,'SIMA QIAN,',' ~100 BC'],[at('merc','2020')-.1,L.merc.end+.2,'2020',' STUDY'],[at('bow','nobody')-.1,L.bow.end+.2,'UNPROVEN',''],[at('end','some')-.1,DUR+2,'STILL',' SEALED']],t);
 tag("FIRST EMPEROR'S TOMB",[0,HT+1,0],fade(t,at('hook','everyone'),L.hook.end+.2),170,560);tag('CLAY ARMY',[326,-4.5,40],fade(t,at('paint','army'),at('paint','the',1)),190,560);tag('RIVER OF MERCURY',[rvX(-27),FY+.1,-27],fade(t,at('merc','rivers')+.2,at('merc','and')),200,560);tag('MERCURY VAPOR',[0,HT+6,0],fade(t,at('merc','vapor')-.6,L.merc.end+.2),200,560);tag('CROSSBOWS',[0,FY+2,-9],fade(t,at('bow','crossbows'),at('bow','fire')-.2),200,560)}
window.thumb=null;
