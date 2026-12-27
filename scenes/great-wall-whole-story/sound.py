from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"];E0=lambda i:L[i]["end"]
def atn(i,w,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1","j1"]
# pentatonic-leaning chords, a new mood for each part
CHORD={"a1":[38,45,50,54,57],"b1":[43,50,55,59,62],"c1":[40,47,52,55,59],"d1":[36,43,48,51,55],"e1":[41,48,53,57,60],"f1":[38,45,50,54,57,62],"g1":[45,52,57,60,64],"h1":[33,40,45,48,52],"i1":[43,50,55,59,62],"j1":[38,45,50,54,57,62]}
for k,c in enumerate(CH):
    a=S0(c)-.5 if k else 0;b=S0(CH[k+1])-.5 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,700 if c in("d1","h1") else 1300)
ostinato(S0("a1"),S0("a7"),[62,66,69,74],.05,.5)
ostinato(S0("b4"),S0("b7"),[67,71,74,79],.04,.45)
ostinato(S0("c4"),S0("c6"),[64,67,71,76],.05,.45)
ostinato(S0("d3"),S0("d5"),[60,63,67,72],.05,.4)
ostinato(S0("e6"),S0("e8"),[65,69,72,77],.05,.45)
ostinato(S0("f4"),S0("f7"),[62,66,69,74],.05,.45)
ostinato(S0("g5"),S0("h1"),[69,72,76,81],.045,.4)
ostinato(S0("i4"),S0("i8"),[67,71,74,79],.05,.45)
ostinato(S0("j5"),D-3,[62,66,69,74],.045,.5)
def beat(x,y,g,bt=.5,pat=(0,3,4,6)):
    k=0
    while x+k*bt<y:
        if k%8 in pat:add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,S0("a5"),.35,.6);beat(S0("d1"),S0("d5"),.4,.5);beat(S0("f2"),S0("f4"),.4,.45);beat(S0("h4"),S0("h8"),.45,.45)
# footsteps of the traveler on the wall
for i in ["a1","a6","b1","i1","i3","j4","j6"]:steps(S0(i)+.3,E0(i),.08)
# rammers pounding earth: many separate thuds
for i in ["c4","c5"]:
    u=S0(i)+.2
    while u<E0(i):add(fx,stone(.18*rng.uniform(.5,1)),u,1,rng.uniform(-.6,.6));u+=rng.uniform(.25,.6)
# hooves of riders: quick separate taps
for i in ["c3","d3","f2","f3","h1","h5"]:taps(S0(i),E0(i),14,.08,150,700)
# marching army: steady separate steps
for i in ["d1","d4","h3","h7"]:taps(S0(i),E0(i),9,.06,120,500)
# workers, bricks, kiln fire crackle (separate clicks)
for i in ["d5","f4","f6","f8"]:taps(S0(i),E0(i),2.5,.08,300,1600)
taps(S0("f6"),E0("f6"),12,.03,2000,6000)
# desert wind gusts (short, separate)
for i in ["e1","e3","e5","e8","i5","j1"]:
    u=S0(i)+.5
    while u<E0(i)-1:whoosh(u,2.2,.12);u+=rng.uniform(3,5)
# rising into the sky
whoosh(S0("b4"),6,.25);whoosh(S0("b5"),7,.3);whoosh(S0("b6"),8,.3)
# signals: cannon shots and beacons
add(fx,drum(1.0,40),S0("g5")+2.5,1);add(fx,drum(.8,38),S0("h2")+1)
for k in range(4):chime(S0("e7")+.5+k*1.3,(74+k*2,78+k*2),.035)
for k in range(8):add(fx,drum(.35,48),S0("g7")+.3+k*.6,1,(-1)**k*.4)
# sea at the eastern end
for i in ["a7","h4","j5"]:waves(S0(i)-.3,E0(i)+.5,.08)
# the gate opens: slow creak, then a drum
def creak(x,d=2.4,g=.08):
    n_=int(d*SR);q=np.arange(n_)/SR;v=np.sin(2*np.pi*(90*q+12*np.sin(2*np.pi*.9*q)))*np.sin(np.pi*q/d)**2*(1+.5*np.sin(2*np.pi*23*q));add(fx,lp(v,700),x,g)
creak(S0("h6")+1.8);add(mus,drum(.9,40),atn("h6","opened"))
# tourists on the restored wall
taps(S0("j3"),E0("j3"),3,.035,250,900)
chime(atn("i7","21196"),(62,66,69,74,78),.05);chime(S0("b7")+2,(74,78,81),.04);chime(S0("j6")+.3,(62,66,69,74),.05)
for i in [x["id"] for x in T["lines"]]:whoosh(L[i]["start"]-.75,1.0,.07)
for c in CH[1:]:add(mus,drum(.8,42),S0(c)-.1)
finish()
