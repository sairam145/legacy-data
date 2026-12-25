from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"];E0=lambda i:L[i]["end"]
ids=[x["id"] for x in T["lines"]]
def atn(i,w,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1"]
CHORD={"a1":[45,52,57,60,64],"b1":[41,48,53,57,60,65],"c1":[38,45,50,53,57],"d1":[36,43,48,51,55],"e1":[43,50,55,58,62],"f1":[33,40,45,48,52],"g1":[36,43,48,51,55],"h1":[41,48,53,57,60],"i1":[43,50,55,59,62,67]}
for k,c in enumerate(CH):
    a=S0(c)-.5 if k else 0;b=S0(CH[k+1])-.5 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,1500 if c in("a1","b1","h1","i1") else 850)
# morning: light plucked pattern; return of it today
ostinato(0,S0("a4"),[64,69,72,76],.05,.6);ostinato(S0("b1"),S0("b6"),[65,69,72,77],.05,.55);ostinato(S0("h7"),S0("i2"),[65,69,72,77],.045,.55);ostinato(S0("i6"),D-2,[64,69,72,76],.05,.6)
def beat(x,y,g,bt=.5,f0=48):
    k=0
    while x+k*bt<y:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,f0 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(S0("c1"),E0("c3"),.5,.5);beat(S0("d4"),E0("d6"),.35,.45);beat(S0("f2"),E0("f3"),.5,.4,42);beat(S0("g3"),E0("g4"),.55,.4,40);beat(S0("i2"),E0("i4"),.3,.55)
# street life in the morning: footsteps and small taps of a working town
for i in("a1","b2","b8"):steps(S0(i),E0(i),.1)
taps(S0("a2"),E0("a2"),3,.05,300,1200);taps(S0("b7"),E0("b7"),2.5,.08,600,2500)
# earthquake rumble as separate thuds
for k in range(10):add(fx,stone(.5*(1-k/12)),atn("b6","huge")+k*.22+rng.uniform(0,.1),1,rng.uniform(-.5,.5))
for k in range(4):add(fx,stone(.18),S0("b8")+1+k*1.4,1,rng.uniform(-.5,.5))
# the blast
add(mus,drum(1.0,34),atn("c1","explodes")-.05);add(fx,stone(1.0),atn("c1","explodes"));whoosh(atn("c1","explodes")-.4,2.5,.35)
for k in range(14):add(fx,stone(.4*(1-k/16)),atn("c1","explodes")+.2+k*.35+rng.uniform(0,.15),1,rng.uniform(-.6,.6))
# pumice falling: many separate light taps, rising with depth
taps(S0("d1")+2,E0("d1"),3,.05,1500,5000)
taps(S0("d2"),E0("d9"),14,.07,1200,5200)
taps(S0("e3"),E0("e4b"),9,.05,1200,5200)
taps(S0("f8"),E0("g2"),12,.06,1000,4500)
for i in("d3","d4","d5","g2"):steps(S0(i),E0(i),.09)
# roof collapse
t0=S0("d8")+1.2
for k in range(8):add(fx,stone(.7*(1-k/10)),t0+k*.18+rng.uniform(0,.08),1,rng.uniform(-.4,.4))
# sea and oars
for i in("c4","c5","c6","e1","e2","e3","e5","f4","f5"):waves(S0(i)-.3,E0(i)+.5,.10)
for i in("e2","e3"):taps(S0(i),E0(i),2.6,.05,200,700)
# surges: rolling low thuds and whooshes
for i,n in(("f2",6),("f2b",6),("f3",5),("f6",7),("g3",8),("g4",6)):
    for k in range(n):whoosh(S0(i)+k*(E0(i)-S0(i))/n,1.6,.16);add(fx,stone(.35),S0(i)+k*(E0(i)-S0(i))/n+.3,1,rng.uniform(-.5,.5))
# diggers, tourists
taps(S0("h1"),E0("h1"),2,.08,400,1800);taps(S0("g6"),E0("g6"),2,.06,400,1800)
for i in("h7","h8","i5"):steps(S0(i),E0(i),.07)
for i in ids:whoosh(S0(i)-.7,.9,.07)
for c in CH[1:]:add(mus,drum(.8,42),S0(c)-.1)
chime(atn("b10","charcoal"));chime(atn("h5","dna"),(76,79,83,88));chime(atn("h6","man"),(74,77,81,86));chime(S0("i7"),(69,72,76,81))
finish()
