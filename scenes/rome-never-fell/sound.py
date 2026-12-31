from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"];E0=lambda i:L[i]["end"]
ids=[x["id"] for x in T["lines"]]
def atn(i,w,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1","j1"]
# a mood per part: dark open, proud empire, uneasy cracks, tense fleet, quiet end, hopeful change, bright 500s, warm books, thinking, open ending
CHORD={"a1":[38,45,50,53,57],"b1":[43,50,55,59,62,67],"c1":[40,47,52,55,59],"d1":[38,45,50,53,56],"e1":[36,43,48,51,55],"f1":[41,48,53,57,60,64],"g1":[43,50,55,59,62],"h1":[45,52,57,61,64],"i1":[40,47,52,55,59,62],"j1":[41,48,53,57,60,65]}
for k,c in enumerate(CH):
    a=S0(c)-.5 if k else 0;b=S0(CH[k+1])-.5 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,1500 if c not in("a1","d1","e1") else 900)
ostinato(S0("b1"),S0("c1")-1,[67,71,74,79],.06);ostinato(S0("d5"),S0("d8"),[62,65,69,74],.07,.4);ostinato(S0("g1"),S0("g4"),[67,71,74,79],.06);ostinato(S0("j1"),S0("j6"),[65,69,72,77],.05)
def beat(x,y,g,bt=.5):
    k=0
    while x+k*bt<y:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,S0("a3"),.4,.6);beat(S0("d5"),S0("d10"),.45,.5);beat(S0("c6"),E0("c6"),.35,.55)
# the sea: waves at every coast shot
for i in("a1","a2","a5","d6","d7","d8","d9","d10","e9","f1","f2","f3","f6","j5","j6"):waves(L[i]["start"]-.3,L[i]["end"]+.5,.11)
# crackling fire: many small separate pops
def crackle(x,y,rate,g):taps(x,y,rate,g,900,5200)
for i,r in(("a1",14),("a2",22),("d8",8),("d9",26),("j6",14),("f1",10),("c6",16)):crackle(L[i]["start"],L[i]["end"]+.4,r,.07)
for i in("f2",):crackle(S0(i),S0(i)+3,6,.05)
# wind gusts: separate whooshes
for i in("a5","d8","e9","f1","f2","f3","j6"):
    u=S0(i)
    while u<E0(i):whoosh(u,1.8,.07);u+=rng.uniform(1.6,3.2)
# city life: footsteps, market chatter as many short taps, cart wheels
for i in("b4","b5","b6","g1","g2","g3","j3","j4","i9"):taps(S0(i),E0(i),9,.03,300,1500)
for i in("b9","b7","h8"):steps(S0(i),E0(i),.1);taps(S0(i),E0(i),3,.04,180,600)
for i in("e1","e2","a3"):taps(S0(i),E0(i),4,.04,200,900)
for i in("e4",):taps(S0(i),E0(i),3.2,.08,250,700)
# library: page and scroll rustles
for i in("h2","h3","h4","i2","i3"):taps(S0(i),E0(i),2,.03,2000,6000)
# steam toy hiss as short puffs
u=S0("i2")+1
while u<E0("i3"):whoosh(u,.35,.05);u+=.6
# hard hits on key moments
for w in(("d2","take"),("d4","sack"),("d9","fire"),("e2","removes"),("c6","march")):add(mus,drum(.8,40),atn(*w))
for c in CH[1:]:add(mus,drum(.7,42),S0(c)-.1)
for i in ids:whoosh(L[i]["start"]-.75,1.0,.08)
chime(atn("f1","imagine"));chime(atn("h4","maybe"));chime(S0("j5"));finish()
