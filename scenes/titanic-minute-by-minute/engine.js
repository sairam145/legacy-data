// shared Titanic shot engine for Shorts. The shots file before it defines SH, sh(), K and graphics(t)
// ---------- extra props ----------
const LB=lifeboat(22,false,5);LB.visible=false;S.add(LB);const ropes=[0,1].map(()=>{const m=mesh(new T.CylinderGeometry(.035,.035,1,5),LM('#cbb98f'),0,0,0);m.visible=false;return m});
const CL=[lifeboat(26,true,21),lifeboat(14,true,22),lifeboat(30,true,23)];CL.forEach(b=>{b.visible=false;S.add(b)});const LOWE=lifeboat(5,true,31);{const g=new T.Group();g.position.set(0,.25,3.2);folk(g,[[0,0,0,0,'officer',.1]]);LOWE.add(g);LOWE.visible=false;S.add(LOWE)}
const DEB=mk('deb');{const a=[],b=[];for(let i=0;i<170;i++){const x=(hash(i,1)-.5)*110,z=(hash(i,2)-.5)*110;(i%3?a:b).push([x,.0,z,i%3?.3+1.6*hash(i,3):.34,i%3?.07:.12,i%3?.18+.25*hash(i,4):.42,hash(i,5)*6])}add(DEB,inst(box,LM('#7d5a38'),a));add(DEB,inst(box,LM('#e9e2cc'),b))}
const CALf=new T.Group();CALI.add(CALf);folk(CALf,[[-4.9,17.1,22.5,-1.6,'officer',.05],[-4.6,17.1,21.2,-1.3,'suit3',.05]]);
const farG=glowS(S,0,0,0,30,'#ffd9a0',.9);farG.visible=false;
const berg_=(x,z,y=-2,r=0)=>{BERG.visible=true;BERG.position.set(x,y,z);BERG.rotation.y=r};
const boatAt=(b,x,z,r,t,y=-.1)=>{b.visible=true;b.position.set(x,y+.05*Math.sin(t+x),z);b.rotation.set(.01*Math.sin(t*.7+x),r,.02*Math.sin(t*.9+z));row(b,t+x)};
const rope=(i,a,b)=>{const m=ropes[i];m.visible=true;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.y=Math.abs(a[1]-b[1])};
const lower=(t,y,s=-1,z=57)=>{LB.visible=true;LB.position.set(s*15.4,y,z);LB.rotation.set(.02*Math.sin(t),0,.03*Math.sin(t*1.1));rope(0,[s*15.4,20.1,z-3.6],[s*15.4,y+.8,z-3.6]);rope(1,[s*15.4,20.1,z+3.6],[s*15.4,y+.8,z+3.6])};
const lvs=f=>{for(let i=0;i<16;i++)lv.value[i]=f(i)};
const under=(k,t)=>{const[a,b]=[TT.G[0],TT.G[1]]};
const shotAt=t=>{let i=0;while(i<SH.length-1&&t>=SH[i+1][0])i++;return i};
const uOf=(t,i)=>(t-SH[i][0])/((i<SH.length-1?SH[i+1][0]:DUR+.1)-SH[i][0]);
const clkOf=(o,u)=>{const c=o.clk||o.m;return c?mix(c[0],c[1],clamp(u)):null};
const _v=new T.Vector3();
function cam(o,u,t){const K=o.cam,e=u<0?0:u>1?1:u*.82+.18*(u*u*(3-2*u));let P=cr(K,1,e),G=cr(K,2,e);if(u>1){const d=.05;const Pa=cr(K,1,1-d);P=P.map((v,i)=>v+(v-Pa[i])/d*(u-1)*.8)}if(o.loc){const g=TT.G[o.half||0];P=g.localToWorld(new T.Vector3(...P)).toArray();G=g.localToWorld(new T.Vector3(...G)).toArray()}
 const out=o.set&&/radio|corr|stair|bridge|mail|boil|eng/.test(o.set[0]);const k=out?.35:1;C.position.set(P[0]+Math.sin(t*.8)*.05*k,P[1]+Math.sin(t*1.1+1)*.05*k,P[2]+Math.cos(t*.7)*.05*k);C.up.set(0,1,0);C.lookAt(G[0],G[1],G[2]);if(o.tilt)C.rotateZ(out?o.tilt*.5:0);C.updateMatrixWorld();S.userData.sky.position.copy(C.position);return[P,G]}
const SPL=[];for(let i=0;i<70;i++){const s=glowS(S,0,0,0,4,'#cfdcf2',.6);s.material.map=puffT;s.material.blending=T.NormalBlending;s.visible=false;SPL.push(s)}
function splash(t,x,y,z,w,k){SPL.forEach((s,i)=>{const u=(t*.6+hash(i,1))%1;s.visible=k>0;s.position.set(x+(hash(i,2)-.5)*w,y+9*u*(1-u)*(1+hash(i,3)*2),z+(hash(i,4)-.5)*w*.9);s.scale.setScalar(2+7*u);s.material.opacity=k*.42*Math.sin(Math.PI*u)})}
function update(t,i){const o=SH[i][1],u=uOf(t,i);env(o.env);if(o.sun)sunD.set(...o.sun).normalize();if(o.dim){hemi.intensity*=o.dim;sun.intensity*=o.dim}
 for(const k in SETS)SETS[k].visible=false;for(const s of o.set||[])SETS[s].visible=true;SETS.cut.visible=!!o.cut;SETS.dock.position.z=0;
 const m=o.m?mix(o.m[0],o.m[1],u):0;TT.root.visible=!o.noShip&&!o.cut;TT.root.position.set(0,0,0);TT.G.forEach(g=>g.visible=true);shU.lit.value=o.env==D_||o.env=='dawn'?.25:1;shU.rust.value=0;TT.tearM.forEach(q=>q.visible=false);
 seaW.visible=!o.noSea&&!o.cut;seaW.position.y=o.seaY||0;seaU.ship.value=o.noShip||o.cut?0:1;seaU.spd.value=o.spd||0;seaU.off.value=o.spd?t*11*(o.spd<1?.5:1):0;seaU.hs.value.set(1,1);if(o.hull){seaU.ship.value=.5;seaU.hs.value.set(...o.hull)}seaU.glow.value.w=0;bergM.userData.u.bk.value=o.bk||1;trim(Math.max(0,m));for(const z in TT.fun){const f=TT.fun[z];f.visible=true;f.rotation.set(0,0,0);f.position.set(0,19.5,+z)}TT.props.forEach((p,k)=>p.rotation.z=(o.spd?t*5:0)*(k%2?1:-1)+k);
 for(const k in deckP)for(const g of deckP[k])g.visible=!!(o.deck&&o.deck.includes(k));pairG.visible=!!o.pair;iceDeck.visible=!!o.iceD;GASH.visible=!!o.gash;extraB.visible=!!o.extra;boatsLeft(o.left||0);water(t,o.wb||0);
 BERG.visible=LB.visible=LOWE.visible=farG.visible=PLN.visible=PAPER.visible=snow.visible=false;RK.visible=false;CL.forEach(b=>b.visible=false);ropes.forEach(b=>b.visible=false);SPL.forEach(s=>s.visible=false);ROV.visible=!!o.rov;spot.intensity=0;bubbles(t,!!o.gash);if(S.userData.rovBack){FL.add(ROV);S.userData.rovBack=0}
 const l=o.lights||[];lights(l[0],l[1]);smoke(t,o.smoke?o.smoke[1]:0,o.smoke?o.smoke[0]:'#fff',9,0,[48,21,-7],o.src);
 for(const n of['stair','corr','radio','eng','bridge'])SETS[n].rotation.set(0,0,0);if(o.tilt&&o.set)for(const n of o.set)SETS[n].rotation.x=o.tilt*.8;COw.position.y=o.wet?.16+.25*ss(K.wet0-.5,K.wet1+.5,t):-3;
 jet(t,0);wdoor.position.y=4.9;BOw.visible=false;bubbles(t,!!o.gash);if(SETS.boil.visible)fire(t);
 CARP.position.set(0,0,0);CARP.rotation.y=0;if(o.carpAt){CARP.position.set(o.carpAt[0],0,o.carpAt[1]);CARP.rotation.y=o.carpAt[2]}FIELD.position.set(0,0,0);if(o.fieldMove)FIELD.position.set(70,0,120-(t-K.g3)*9);else if(o.set&&o.set.includes('cali'))FIELD.position.set(0,0,0);
 if(SETS.radio.visible){const[a,b,c]=o.radio||[1,1,0];opG.visible=!!a;bedG.visible=true;bedG.children[3].visible=bedG.children[4].visible=bedG.children[5].visible=!!c;raLamp.visible=!!a;const on=b&&Math.sin(t*13+3*Math.sin(t*2.3))>.1;spark.visible=!!on;spark.scale.setScalar(b==2?1.1:.6);if(on&&b==2)PL[0].color.set('#b8d4ff')}
 if(SETS.bridge.visible){BRf.visible=o.br=='f';BRa.visible=o.br=='a';BRs.visible=o.br=='s';wheel.rotation.z=0}
 for(const k of['stair','radio'])if(SETS[k].visible&&clkOf(o,u)!=null){const mm=(23*60+40+clkOf(o,u)+1440)%720;SETS[k].userData.h[0].rotation.z=-mm/720*6.283;SETS[k].userData.h[1].rotation.z=-(mm%60)/60*6.283}else if(SETS[k].visible){SETS[k].userData.h[0].rotation.z=1.2;SETS[k].userData.h[1].rotation.z=-1.6}
 if(o.f1){const a=K.f1,k=o.f1==2?1:Math.pow(ss(a-.2,a+2.6,t),1.6);const f=TT.fun[48];f.rotation.set(.1*k,0,1.75*k);f.position.set(-13*k,19.5-9*k,48);f.visible=k<.995;if(o.splash==1){const s=ss(a+1.7,a+2.2,t)*(1-ss(a+4.5,a+6.5,t));splash(t,-34,0,46,26,s)}}
 if(SETS.map.visible){const k=mix(o.map[0],o.map[1],clamp(u)),n=Math.floor(k*(routeM.length-1));routeM.forEach((q,j)=>q.visible=j<=n);const p=routeM[n].position,q=routeM[Math.max(0,n-2)].position;const ms=o.ms||1;mapShip.position.set(p.x,.35,p.z);mapShip.rotation.y=Math.atan2(p.x-q.x,p.z-q.z);mapShip.scale.setScalar(ms);restM.forEach(r=>r.visible=!o.two);routeM.forEach(r=>r.scale.setScalar(o.two?.25:ms<1?.6:1));const iceOn=o.two?9:(t-K.d1)*2.6;mapIce.forEach((b,j)=>{b.visible=j<iceOn;b.scale.setScalar((o.two?.22:.55+.5*ms)*(.4+.5*hash(j,5)))});const P=[mapXY(-50.25,42.0),mapXY(-49.05,41.1)];mapS2.forEach((b,j)=>{b.visible=!!o.two;b.position.set(P[j][0],.35,P[j][2]);b.scale.set(.06,.06,.035).multiplyScalar(.09*1.0);b.rotation.y=-.9})}
 if(o.rk&&u<1.05){const k=t-SH[i][0]-.1;const f=rocket(k%4.6,6,20,60,k>4.6?108:102);hemi.intensity+=f*1.1;sun.intensity+=f*.8}
 if(o.far){FIELD.position.y=-13;farG.visible=true;farG.position.set(-1150,7,-620);farG.scale.setScalar(34);const k=(t-K.far+.2)%4.6;rocket(k,-1150,10,-620,185);rkL.intensity=0}
 if(o.band)VIO.forEach(([b,x],j)=>b.position.x=.13*Math.sin(t*3.1+j*1.3));
 if(o.snow){snow.visible=true;spot.intensity=0}
 if(o.wreck!==undefined){shU.lit.value=0;shU.rust.value=1;for(const z in TT.fun)TT.fun[z].visible=false;boatsLeft(14);TT.tearM.forEach(q=>q.visible=true);setHalf(0,.02,60,5.2);setHalf(1,-.06,-78,3.5,.16,0,0,0);TT.G[0].visible=o.wreck!=1;TT.G[1].visible=o.wreck==1}
 seaU.lit.value=shU.lit.value;
 if(o.dive){const d=t;if(ROV.parent!==S){S.add(ROV);S.userData.rovBack=1}ROV.visible=true;ROV.position.set(0,0,0);ROV.rotation.set(.12,.5+.2*u,0);snow.position.set(0,-20+((t*7)%20)-10,0);lights([9,2,3,4,'#bfe4ff'])}else snow.position.set(0,0,0);
 if(o.rov){const p=o.rov[0].map((v,k)=>mix(v,o.rov[1][k],u));ROV.position.set(...p);ROV.lookAt(...o.spotT);spot.position.set(...p);spot.target.position.set(...o.spotT);spot.target.updateMatrixWorld();spot.intensity=26;lights([20,p[0],p[1]+1,p[2],'#bfe4ff'])}
 if(o.cut)cutTrim(0,0);if(typeof extra=="function")extra(t,o,u);if(o.fn)o.fn(u,t,i);if(o.splash>1&&t>K.tBr){const z=o.splash==3?-62:-24;splash(t,0,0,z,38,o.splash==3?ss(K.tDn-1,K.tDn+1,t)*(1-ss(K.tDn+3.5,K.tDn+5.5,t)):ss(K.tBr,K.tBr+1,t)*(1-ss(K.tFl+3,K.tFl+5,t)))}
 TT.lampM.opacity=.75*shU.lit.value;seaU.lit.value=shU.lit.value;if(o.splash&&t>K.tDn+2.2)seaU.ship.value=0;TT.root.updateMatrixWorld(true);const[P,G]=cam(o,clamp(u,0,1.2),t);
 if(snow.visible&&!o.dive)snow.position.set(C.position.x,C.position.y-18,C.position.z);if(SETS.rain.visible)RN.position.set(C.position.x-12,C.position.y-20-((t*26)%9)+4,C.position.z-32);
 trav_.visible=false;if(o.tr){const p=onShip(o.tr[0],o.tr[1],o.tr[2]);moveTraveler(t,p.x,p.y,p.z,o.tr[3],o.tr[4])}if(o.trW){const q=o.trW;if(q[4])moveTraveler(t,q[0]+Math.min(4.6,5.6*u),q[1],q[2],q[3],q[4]);else moveTraveler(t,q[0],q[1],q[2],q[3],0)}
 if(o.paper){PAPER.visible=true;const k=ss(0,.12,u);const f=new T.Vector3(0,0,-1).applyQuaternion(C.quaternion),r=new T.Vector3(1,0,0).applyQuaternion(C.quaternion);PAPER.position.copy(C.position).addScaledVector(f,1.95).addScaledVector(r,.42);PAPER.position.y-=.02+(1-k)*1.4;PAPER.quaternion.copy(C.quaternion);PAPER.rotateY(-.22);PAPER.rotateZ(-.05+.015*Math.sin(t))}
 for(const f of folkAll)if(vis(f.m))setFolk(f,t);
 const out=o.set&&/radio|corr|stair|mail|boil|eng|bridge/.test(o.set[0]);const r=o.sh||(out?16:o.cut?150:o.loc?45:o.env=='abyss'?60:150);aimShadows(...(o.sh||o.loc||out||o.env=='abyss'?[mix(P[0],G[0],.8),mix(P[1],G[1],.6),mix(P[2],G[2],.8)]:[0,5,0]),r)}
// ---------- text on screen ----------