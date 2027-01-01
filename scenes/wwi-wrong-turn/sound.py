from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"];E0=lambda i:L[i]["end"]
ids=[x["id"] for x in T["lines"]]
def w(i,word,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(word)][n]
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1","j1"]
# a mood per chapter: curious present, bright uneasy morning, tense corner, rolling crisis, heavy war,
# paper and stamps, ticking clocks, relief and new maps, open what-if, thoughtful end
CHORD={"a1":[41,48,53,57,60],"b1":[43,50,55,59,62],"c1":[38,45,50,53,57],"d1":[36,43,48,51,55],"e1":[34,41,46,49,53],
 "f1":[45,52,57,60,64],"g1":[43,50,55,59,62,66],"h1":[41,48,53,57,60,65],"i1":[40,47,52,55,59,62],"j1":[41,48,53,57,60]}
for k,c in enumerate(CH):
    a=S0(c)-.6 if k else 0;b=S0(CH[k+1])-.6 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,1400 if c not in("c1","e1") else 850)
def beat(x,y,g,bt=.5,pat=(0,3,4,6)):
    k=0
    while x+k*bt<y:
        if k%8 in pat:add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 62),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
# opening: light pulse under the hook
ostinato(S0("a3"),S0("b1")-1,[65,69,72,77],.05,.5)
# the morning in Sarajevo: crowd murmur as many small taps, horses and car
taps(S0("b3"),E0("b4"),7,.03,250,1200);ostinato(S0("b3"),S0("b6"),[67,71,74,79],.045,.5)
whoosh(w("b6","throws")-.2,1.2,.2);add(mus,drum(1.1,38),w("b7","explodes"),1);taps(w("b7","explodes"),w("b7","explodes")+1.8,22,.06,300,2500)
# the wrong turn: slow heartbeat that tightens
beat(S0("c3"),S0("c9"),.35,.75,(0,4));beat(S0("c6"),S0("c9"),.3,.5,(0,2,4,6))
add(mus,drum(1.0,40),w("c6","brakes"),1);add(mus,drum(1.3,34),w("c9","fires"),1);add(mus,drum(1.0,36),w("c9","fires")+.45,1)
# one month: rolling drums like carriages, crowds cheering as many taps
beat(S0("d4"),E0("d5"),.4,.5);ostinato(S0("d4"),E0("d5"),[60,63,67,72],.05,.5)
taps(S0("d6"),E0("d6"),16,.035,300,1800)
# four years: distant thuds, many separate small impacts, never a drone
taps(S0("e1"),E0("e2"),3,.06,60,220);taps(S0("e2b"),E0("e2b"),5,.03,400,2000)
# passport: stamps and paper
for i in("f4","f7","f8","f10"):
    u=S0(i)+.3
    while u<E0(i):add(fx,drum(.25,180),u,1,rng.uniform(-.4,.4));u+=rng.uniform(1.1,2.2)
taps(S0("f2"),E0("f3"),2.5,.03,2500,6500)
# clocks: ticking as separate taps
for i in("g1","g2","g3","g6"):
    u=S0(i)
    while u<E0(i):add(fx,drum(.12,1400 if int((u-S0(i))*2)%2 else 1100),u,1,.3 if int(u*2)%2 else -.3);u+=.5
chime(w("g2","forward"),(74,79,83),.05)
# the map: silence falls, then celebration
add(mus,drum(1.2,36),w("h2","eleven",1),1);taps(S0("h2b"),E0("h2b"),18,.04,300,2200);chime(S0("h2b")+.2,(76,81,84,88),.05)
ostinato(S0("h5"),E0("h6"),[65,69,72,77],.05,.5);add(mus,drum(.9,40),w("h7","five"),1)
# what if: a chime, a held breath, a gentle pulse
chime(w("i2","imagine"),(74,78,81,86),.06);ostinato(S0("i3"),E0("i3"),[64,67,71,76],.045,.5)
beat(S0("i5"),E0("i6"),.25,1.0,(0,));ostinato(S0("i9"),E0("i12"),[64,67,71,74],.04,.5)
# end
chime(S0("j2"),(76,81,84),.05);add(mus,drum(.8,38),D-.3,1)
for c in CH[1:]:add(mus,drum(.7,42),S0(c)-.15,1);whoosh(S0(c)-.9,1.1,.12)
for i in ids:whoosh(L[i]["start"]-.7,.9,.05)
finish()
