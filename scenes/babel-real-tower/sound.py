from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"];E0=lambda i:L[i]["end"]
def atn(i,w,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1","j1"]
# a new mood for each part: warm modal for the city, dark for war, bright for the climb, low and quiet for today
CHORD={"a1":[40,47,52,55,59],"b1":[45,52,57,61,64],"c1":[38,45,50,53,57],"d1":[43,50,55,59,62],"e1":[45,52,57,61,64,69],"f1":[41,48,53,57,60],"g1":[43,50,55,58,62],"h1":[38,45,50,53,57,62],"i1":[36,43,48,51,55],"j1":[40,47,52,55,59,64]}
for k,c in enumerate(CH):
    a=S0(c)-.5 if k else 0;b=S0(CH[k+1])-.5 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,700 if c in("c1","i1") else 1300)
ostinato(S0("a1"),S0("a5"),[64,67,71,76],.05,.5)
ostinato(S0("b3"),S0("b8"),[69,73,76,81],.04,.45)
ostinato(S0("d6"),S0("d8")+6,[67,71,74,79],.05,.42)
ostinato(S0("e1"),S0("e8"),[69,73,76,81,85],.05,.4)
ostinato(S0("f3"),S0("f6"),[65,69,72,77],.04,.45)
ostinato(S0("g2"),S0("g6"),[67,70,74,79],.045,.45)
ostinato(S0("h6"),S0("h9"),[62,65,69,74],.045,.5)
ostinato(S0("i4"),S0("i6"),[60,63,67,72],.05,.4)
ostinato(S0("j7"),D-2,[64,67,71,76],.045,.5)
def beat(x,y,g,bt=.5,pat=(0,3,4,6)):
    k=0
    while x+k*bt<y:
        if k%8 in pat:add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,S0("a4"),.3,.6);beat(S0("c3"),S0("c5"),.45,.45);beat(S0("d6"),E0("d8"),.35,.5);beat(S0("e5"),E0("e7"),.35,.45);beat(S0("i1"),S0("i5"),.4,.45)
# footsteps of the traveler
for i in ["a1","a6","b3","b7","e1","e2","e5","f9","h9"]:steps(S0(i)+.3,E0(i),.08)
# brick makers: moulds slapped, bricks stacked (separate small knocks)
for i in ["d1","d4","d5"]:taps(S0(i),E0(i),3,.08,250,1400)
# builders on the rising tower
for i in ["c5","c6","c7","d6","d7","d8"]:taps(S0(i),E0(i),4,.06,300,1800)
# kiln fire crackle
taps(S0("d4"),E0("d4"),10,.03,2000,6000)
# Sennacherib's attack: marching feet and fire
for i in ["c3","c4"]:taps(S0(i),E0(i),9,.06,120,500);taps(S0(i),E0(i),8,.025,2000,6000)
add(fx,drum(1.0,40),atn("c4","wrecked"),1)
# crowds of people in the city: many separate soft steps
for i in ["a5","b2","b8","h3","h6","h7","h9"]:taps(S0(i),E0(i),6,.03,200,800)
# Alexander's army, then rubble falling and carts
for i in ["i1"]:taps(S0(i),E0(i),12,.07,120,600)
for i in ["i4","i2"]:
    u=S0(i)+.3
    while u<E0(i):add(fx,stone(.16*rng.uniform(.4,1)),u,1,rng.uniform(-.6,.6));u+=rng.uniform(.3,.8)
add(mus,drum(.9,38),atn("i5","died"))
# wind at the top and over the empty site (short separate gusts)
for i in ["e6","e7","e9","f8","j5","j6","j6b"]:
    u=S0(i)+.4
    while u<E0(i)-1:whoosh(u,2.4,.11);u+=rng.uniform(3,5)
# the river
for i in ["b1","d1","h4"]:waves(S0(i)-.3,E0(i)+.4,.06)
# night: quiet chimes like stars
for k in range(5):chime(S0("e9")+.6+k*1.4,(76+k,81+k),.03)
# reveal moments
chime(atn("e7","ninety"),(64,69,73,76,81),.05);chime(S0("f4")+.5,(69,73,76),.04);chime(S0("j3")+.4,(64,67,71,76),.04)
chime(atn("j8","ninety"),(52,59,64,67,71,76),.06);whoosh(S0("j7")+2,6,.2)
for i in [x["id"] for x in T["lines"]]:whoosh(L[i]["start"]-.75,1.0,.07)
for c in CH[1:]:add(mus,drum(.8,42),S0(c)-.1)
finish()
