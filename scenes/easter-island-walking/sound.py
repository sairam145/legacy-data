from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
ids=[x["id"] for x in T["lines"]]
def atn(i,w,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1","j1"]
CHORD={"a1":[38,45,50,53,57],"b1":[41,48,53,57,60,65],"c1":[36,43,48,52,55],"d1":[38,45,50,53,57],"e1":[43,50,55,59,62],"f1":[45,52,57,61,64,69],"g1":[41,48,53,57,60],"h1":[36,43,48,51,55],"i1":[43,50,55,59,62,67],"j1":[38,45,50,54,57,62]}
for k,c in enumerate(CH):
    a=S0(c)-.5 if k else 0;b=S0(CH[k+1])-.5 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,1400 if c not in("h1","d1") else 900)
ostinato(S0("b1"),S0("c1"),[62,65,69,74],.06);ostinato(S0("e1"),S0("g1"),[57,62,64,69],.07,.4);ostinato(S0("i1"),D-2,[62,66,69,74],.06)
def beat(x,y,g,bt=.5):
    k=0
    while x+k*bt<y:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,S0("a3"),.45,.6);beat(S0("f1"),S0("f6"),.42,.5)
def waves(x,y,g):
    n=int((y-x)*SR);q=np.arange(n)/SR;w=lp(rng.normal(size=n),700)*(.55+.45*np.sin(2*np.pi*q/7.5))**2;add(fx,w/np.abs(w).max(),x,g)
for i in("a4","a4b","b1","b2","b3","b3b","b4","d6","h5","h6"):waves(L[i]["start"]-.3,L[i]["end"]+.5,.12)
def wind(x,y,g):
    n=int((y-x)*SR);q=np.arange(n)/SR;w=bp(rng.normal(size=n),300,1600)*(.6+.4*np.sin(2*np.pi*q/9));add(fx,w/np.abs(w).max(),x,g)
wind(0,D-1,.035)
def thud(x,g):add(fx,stone(g),x);add(mus,drum(g*.8,40),x)
def walk(x,y,g,step=1.43):
    u=x
    while u<y:thud(u,g*rng.uniform(.7,1));u+=step
for i in("a1","a2","e5","e7","e8","f4","f4b","f5b","f6","j1"):walk(L[i]["start"]+.3,L[i]["end"],.35)
def chant(x,y,g):
    u=x
    while u<y:
        for k in range(5):
            n=int(.45*SR);q=np.arange(n)/SR;f0=rng.uniform(110,170);v=sum(np.sin(2*np.pi*f0*h*q)/(h*h) for h in range(1,6))*np.sin(np.pi*q/.45)**1.5;add(fx,v,u+rng.uniform(0,.08),g*rng.uniform(.4,1),rng.uniform(-.7,.7))
        u+=1.43
for i in("a2","f3","f4"):chant(L[i]["start"]+.6,L[i]["end"],.05)
def chips(x,y,g):
    u=x
    while u<y:add(fx,stone(g*rng.uniform(.3,1)),u,1,rng.uniform(-.6,.6));u+=rng.uniform(.22,.5)
for i in("c3","c4","c4b"):chips(L[i]["start"],L[i]["end"],.3)
def topple(x):
    n=int(1.6*SR);q=np.arange(n)/SR;add(fx,lp(rng.normal(size=n),200)*np.exp(-q*2.5),x,.6);thud(x+.1,.9)
topple(atn("e4","fallen")+.2);topple(atn("h7","pulled")+.3);topple(atn("h7","pulled")+1.1)
for i in ids:whoosh(L[i]["start"]-.75,1.0,.09)
for c in CH[1:]:add(mus,drum(.8,42),S0(c)-.1)
chime(atn("g5","eyes")) ;chime(S0("j2"));finish()
