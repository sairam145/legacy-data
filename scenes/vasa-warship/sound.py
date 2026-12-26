from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"];E0=lambda i:L[i]["end"]
ids=[x["id"] for x in T["lines"]]
def atn(i,w,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1","j1"]
CHORD={"a1":[38,45,50,53,57],"b1":[43,50,55,58,62],"c1":[41,48,53,57,60],"d1":[38,45,50,53,56],"e1":[45,52,57,60,64],"f1":[36,43,48,51,55],"g1":[33,40,45,48,52],"h1":[41,48,53,57,60,65],"i1":[38,45,50,53,57],"j1":[43,50,55,59,62,67]}
for k,c in enumerate(CH):
    a=S0(c)-.5 if k else 0;b=S0(CH[k+1])-.5 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,700 if c in("g1","f1") else 1300)
# rhythm: tense pulse in the intro, steady work in the shipyard, rising during the voyage and the raising
ostinato(S0("a1"),S0("a6"),[62,65,69,74],.05,.5)
ostinato(S0("c1"),S0("c9"),[60,65,69,72],.05,.45)
ostinato(S0("e4"),S0("e8"),[64,69,72,76],.06,.4)
ostinato(S0("h2"),S0("h6"),[60,65,69,72],.05,.45)
ostinato(S0("j1"),D-3,[62,67,71,74],.045,.5)
def beat(x,y,g,bt=.5,pat=(0,3,4,6)):
    k=0
    while x+k*bt<y:
        if k%8 in pat:add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,S0("a4"),.4,.6);beat(S0("e5"),S0("e9"),.4,.45);beat(S0("h3"),S0("h6"),.35,.5,(0,4))
# water: waves in every scene on the surface
surf=["a1","a2","a4","a6","b3","b4","b6","c6","c8","d1","d2","d7","e1","e3","e4","e5","e6","e8","e10","e11","e12","f6","g3","h3","h6","h7","h8","j5","j6"]
for i in surf:waves(S0(i)-.3,E0(i)+.5,.09)
# creaking hull: slow low glides, separate events
def creak(x,g=.06):
    n=int(.9*SR);q=np.arange(n)/SR;f0=rng.uniform(140,260);v=np.sin(2*np.pi*(f0*q+18*np.sin(2*np.pi*1.3*q)))*np.sin(np.pi*q/.9)**2*(1+.5*np.sin(2*np.pi*31*q));add(fx,lp(v,900),x,g,rng.uniform(-.6,.6))
for i in ["a1","a3","b4","c8","d1","d2","d5","d6","e2","e5","e6","e7","e9","j6"]:
    u=S0(i)+rng.uniform(.2,1.2)
    while u<E0(i):creak(u,.07 if i[0] in"de" else .045);u+=rng.uniform(1.6,3.2)
# shipyard: hammers, saws (as separate strokes), adzes
taps(S0("c1"),E0("c3"),3.0,.12,300,1600);taps(S0("c5"),E0("c7"),2.2,.1,350,1800)
def saw(x,y,g=.05):
    u=x
    while u<y:
        n=int(.35*SR);q=np.arange(n)/SR;add(fx,bp(rng.normal(size=n),700,2000)*np.sin(np.pi*q/.35)**2,u,g,-.4);u+=rng.uniform(.5,.8)
saw(S0("c3")+.5,E0("c3"));saw(S0("c2")+2,S0("c2")+5)
# ballast stones dropped into the hold
u=S0("c9")+.3
while u<E0("c9"):add(fx,stone(.25*rng.uniform(.5,1)),u,1,rng.uniform(-.5,.5));u+=rng.uniform(.35,.8)
# thirty men running: bursts of footsteps, then the ship's lean
for k in range(6):
    x=S0("d5")+k*2.4
    if x>E0("d6")-1:break
    taps(x,x+1.8,22,.14,120,700)
    creak(x+1.9,.09)
# the voyage: gusts, the heel, water pouring in, the sinking
whoosh(S0("e6")+.2,3.5,.35);whoosh(S0("e8")+1.4,5,.5);whoosh(S0("e8")+3,3,.3)
taps(S0("e9")+.5,E0("e10"),26,.09,1200,5000)
def rumble(x,d,g):
    n=int(d*SR);q=np.arange(n)/SR;add(fx,lp(rng.normal(size=n),160)*np.sin(np.pi*q/d),x,g)
rumble(S0("e9"),6,.5);rumble(atn("e10","goes"),5,.6);add(mus,drum(.9,38),atn("e10","goes"))
taps(S0("e12"),E0("e12"),6,.08,400,1200)  # oars and splashes of the rescue boats
# the inquest: footsteps on a wooden floor, a quiet room
taps(S0("f2"),E0("f5"),1.1,.06,200,900)
add(mus,drum(.6,44),atn("f5","nobody"))
# under water: bubbles (tiny rising chirps), deep thuds
def bubbles(x,y,per,g=.03):
    u=x
    while u<y:
        n=int(.06*SR);q=np.arange(n)/SR;f0=rng.uniform(500,1400);add(fx,np.sin(2*np.pi*(f0*q+f0*3*q*q))*np.exp(-q*50),u,g*rng.uniform(.3,1),rng.uniform(-.8,.8));u+=rng.exponential(1/per)
for i in ["a5","g1","g2","g4","g5","g6","h1","h2","h4","h5"]:bubbles(S0(i),E0(i)+.4,4)
taps(S0("g4"),E0("g4"),1.5,.08,150,500)
# the raising: chains, cables, and the moment the timbers break the surface
taps(S0("h3"),E0("h5"),2.5,.08,1500,4000)
add(mus,drum(.9,40),atn("h6","break"));chime(atn("h6","break")+.1,(62,66,69,74),.05)
# museum: many separate footsteps of visitors
taps(S0("j2"),E0("j4"),3,.035,250,900)
chime(atn("i4","amsterdam"),(74,78,81),.04);chime(S0("j6")+.3,(62,67,71,74),.05)
for i in ids:whoosh(L[i]["start"]-.75,1.0,.08)
for c in CH[1:]:add(mus,drum(.8,42),S0(c)-.1)
finish()
