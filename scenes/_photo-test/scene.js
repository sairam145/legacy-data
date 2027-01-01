// smallest photo Short: two archive photos, a crossfade, counter, callout, tag-free. See kit/parts.js shot()
function terr(){return -50}
await photos(['p0.jpg','p1.jpg']);
function update(t){C.position.set(0,10,0);C.lookAt(0,10,-10)}
function graphics(t){shot('p0.jpg',t,-.4,L.b.start+.2,{from:[.3,.5,1],to:[.6,.45,1.15],bw:true});shot('p1.jpg',t,L.b.start-.15,DUR+.4,{from:[.5,.5,1],to:[.5,.5,1.1],fit:true});
 counter('YEAR','19'+(40+Math.round(5*clamp(t/DUR))));callouts([[.2,DUR,'PHOTO',' TEST']],t)}
window.thumb=()=>makeThumb(()=>shot('p0.jpg',1,0,2,{from:[.4,.5,1.1],to:[.4,.5,1.1],bw:true}),['WHY YOUR','PHONE CLOCK','WORKS LIKE THIS']);
