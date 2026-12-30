from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"];E0=lambda i:L[i]["end"]
ids=[x["id"] for x in T["lines"]]
def atn(i,w,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1","j1"]
# a new mood for each part: warm dawn for the city, dusty and low for the buried mound, bright for the grid,
# watery and light for the wells and drains, calm for the bath, questioning for the kings, mysterious for the script,
# slow and dark for the end, open and quiet for today
CHORD={"a1":[45,52,57,60,64],"b1":[40,47,52,55,59],"c1":[43,50,55,59,62],"d1":[45,52,57,61,64,69],"e1":[47,54,59,62,66],"f1":[41,48,53,57,60,65],
 "g1":[38,45,50,53,57],"h1":[40,47,50,55,59],"i1":[36,43,48,51,55],"j1":[45,52,57,60,64,69]}
for k,c in enumerate(CH):
    a=S0(c)-.5 if k else 0;b=S0(CH[k+1])-.5 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,700 if c in("b1","i1") else 1300)
ostinato(S0("a1"),S0("a6"),[69,72,76,81],.05,.5)
ostinato(S0("c3"),S0("c8"),[67,71,74,79],.045,.45)
ostinato(S0("d4"),S0("d7"),[69,73,76,81,85],.045,.42)
ostinato(S0("e5"),S0("e9"),[71,74,78,83],.04,.45)
ostinato(S0("f2"),S0("f6"),[65,69,72,77],.035,.55)
ostinato(S0("h3"),S0("h7"),[64,67,71,74],.04,.5)
ostinato(S0("i5"),S0("i8"),[60,63,67,72],.045,.45)
ostinato(S0("j8"),D-2,[69,72,76,81],.045,.5)
def beat(x,y,g,bt=.5,pat=(0,3,4,6)):
    k=0
    while x+k*bt<y:
        if k%8 in pat:add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,S0("a5"),.3,.6);beat(S0("c4"),E0("c7"),.38,.45);beat(S0("d5"),E0("d6"),.35,.5);beat(S0("h4"),E0("h6"),.3,.55);beat(S0("i5"),E0("i7"),.4,.5)
# footsteps of the traveler
for i in ["a1","a6","b1","b2","b8","c2","c9","d1","e5","f1","g7","i2","j2","j8","j10","j11"]:steps(S0(i)+.3,E0(i),.08)
# the busy city: many separate soft steps and voices-like knocks, never a constant noise
for i in ["a1","a2","a6","b8","c9","d4","e2","g7","j11"]:taps(S0(i),E0(i),6,.03,200,800)
# the 1920s dig: spades and baskets, separate small knocks
for i in ["b4","b5","b6","i5","i6","i7"]:taps(S0(i),E0(i),5,.07,300,1800)
# water: drips into wells, flowing drains, the pool
for i in ["d1","d2","d4","e3","e5","e6","e7","f2","f3","f6"]:
    u=S0(i)+.4
    while u<E0(i):add(fx,np.sin(2*np.pi*rng.uniform(900,1600)*np.arange(int(.08*SR))/SR)*np.exp(-np.arange(int(.08*SR))/SR*60),u,.05*rng.uniform(.4,1),rng.uniform(-.6,.6));u+=rng.uniform(.4,1.3)
for i in ["e5","f2","h7"]:waves(S0(i)-.2,E0(i)+.4,.05)
# bricks being added round the well (d8), rubble today
for i in ["d7","d8"]:
    u=S0(i)+.5
    while u<E0(i):add(fx,stone(.12*rng.uniform(.5,1)),u,1,rng.uniform(-.5,.5));u+=rng.uniform(.5,1.1)
# the flood (i4) and the 2022 rain (j6): many separate drops
for i in ["i4","j6"]:taps(S0(i),E0(i),40,.025,1500,6000)
# wind over the empty mound and the ruins (short separate gusts)
for i in ["b1","i9","j1","j4","j7"]:
    u=S0(i)+.4
    while u<E0(i)-1:whoosh(u,2.4,.1);u+=rng.uniform(3,5)
# reveal moments
chime(atn("b4","1922"),(64,69,73,76,81),.05);chime(atn("d5","700"),(69,73,76,81,85),.05);chime(S0("f2")+.4,(65,69,72,77),.04)
chime(S0("h2")+.6,(64,67,71,76),.04);chime(atn("j4","1980"),(57,64,69,72),.04);chime(S0("j11")+1,(57,64,69,72,76,81),.06)
add(mus,drum(.9,38),S0("i3")+.2)
for i in ids:whoosh(L[i]["start"]-.75,1.0,.07)
for c in CH[1:]:add(mus,drum(.8,42),S0(c)-.1)
finish()
