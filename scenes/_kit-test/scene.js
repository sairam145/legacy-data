function terr(x,z){return -9*ss(60,110,-z-40*0)*ss(120,170,x)}
ground('paved');sea(420,-6,-300,520,460);
temple(0,0,-70);colosseum(-170,-150);lighthouse(260,-6,-260);castle(-60,150,1.2);pyramid(700,-900);
{const h=[];for(let i=0;i<24;i++)h.push([-110+i*10.5,i%2?-16:17,9,6+3*hash(i,2),9]);houses(h)}
palms([[40,-30],[52,-34,1.2],[70,24]]);trees(oak,40,-200,100,5,24,120);
crowd(person('#fff',true),walkers(120,-90,100,-9,9,3),['#f3ecdc','#c8553d','#e2c48d','#5f7f8c']);
{const m=mesh(mamG,furM,20,0,-26);m.rotation.y=1}
const s1=ship('#b3352a',true);
const CK=[[0,[-60,7,6],[0,9,-30]],[3.5,[-20,22,30],[30,12,-60]],[5.5,[80,26,20],[250,40,-240]],[DUR+.5,[120,20,-10],[255,45,-250]]];
function update(t){moveTraveler(t,-52+t*1.3,0,1,Math.PI/2,1);updateCrowds(t);updateBirds(t,20,40,-60);s1.position.set(215-t*1.5,-6,-150);s1.rotation.y=-1.2;rowShip(s1,t);moveCamera(CK,t);aimShadows(0,0,-30,150)}
function graphics(t){counter('HEIGHT',Math.round(100*ss(4,6.5,t))+' M','STEP','12');callouts([[.3,3,'KIT',' TEST']],t);tag('LIGHTHOUSE',[260,95,-260],fade(t,at('b','lighthouse'),DUR),160,560)}
