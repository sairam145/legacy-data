from soundkit import *
import re
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"];E0=lambda i:L[i]["end"]
def atn(i,w,n=0):return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
def beat(x,y,g,bt=.5,pat=(0,3,4,6),f0=46):
    k=0
    while x+k*bt<y:
        if k%8 in pat:add(mus,drum(g if k%4==0 else g*.5,f0 if k%4==0 else f0+14),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
# parts and their moods
CH=["a1","b1","c1","d1","e1","f1","g1","h1","i1","j1","k1","z1"]
CHORD={"a1":[38,45,50,53,57],      # tense, minor: the strike
       "b1":[43,50,55,59,62],      # 1959: warm, major, crowds
       "c1":[40,47,52,55,59],      # the invasion: dark minor
       "d1":[37,44,49,52,56],      # thirteen days: lowest, most tense
       "e1":[41,48,53,57,60],      # the embargo: slow, open
       "f1":[45,52,57,61,64,69],   # the thaw: bright
       "g1":[39,46,51,54,58],      # the blockade: cold
       "h1":[36,43,48,51,55],      # dark island: low and sparse
       "i1":[38,45,50,53,57],      # the strike
       "j1":[42,49,54,57,61],      # two versions
       "k1":[40,47,52,56,59],      # unknowns
       "z1":[38,45,50,54,57,62]}   # open ending
for k,c in enumerate(CH):
    a=S0(c)-.5 if k else 0;b=S0(CH[k+1])-.5 if k+1<len(CH) else D
    pad(CHORD[c],a,b,.42,650 if c in("d1","h1") else 1300 if c!="f1" else 1900)
# rhythm figures, a different one in each part
ostinato(S0("a1"),S0("a4"),[50,53,57,62],.05,.5)
ostinato(S0("b2"),S0("b5"),[55,59,62,67],.05,.25)
ostinato(S0("c1"),S0("c4"),[52,55,59,64],.05,.5)
ostinato(S0("d1"),S0("d5"),[49,52,56,61],.06,.25)
ostinato(S0("e5"),S0("e7"),[53,57,60,65],.04,.5)
ostinato(S0("f1"),S0("f5"),[57,61,64,69,73],.045,.25)
ostinato(S0("g3"),S0("g5"),[51,54,58,63],.045,.5)
ostinato(S0("i2"),S0("i5"),[50,53,57,62],.06,.25)
ostinato(S0("j7"),S0("k1"),[54,57,61,66],.045,.5)
ostinato(S0("z1"),D-3,[50,54,57,62],.04,.5)
beat(0,S0("a3"),.35,.55);beat(S0("b2"),S0("b4"),.28,.25,(0,3,6));beat(S0("c1"),S0("c4"),.4,.45);beat(S0("d3"),S0("d5"),.38,.5,(0,4));beat(S0("i1"),S0("i5"),.45,.45);beat(S0("g4"),S0("g5"),.3,.5,(0,4))
# waves on the sea wall
for i in ["a5","b7","d6","f4","h2","k4","z1","z2"]:waves(S0(i)-.3,E0(i)+.4,.06)
# the traveler walking
for i in ["a5","h2","k4"]:steps(S0(i)+.3,E0(i),.08)
# crowds: many separate soft footsteps and claps
for i in ["b2","j3","f4"]:taps(S0(i),E0(i),9,.035,200,900)
taps(S0("b2"),E0("b2"),5,.03,1500,4000)
# 1950s cars passing: short separate whooshes
for i in ["a5","b3","b6","e4","f1","z1"]:
    u=S0(i)+.6
    while u<E0(i)-1:whoosh(u,1.6,.05);u+=rng.uniform(2.5,4.5)
# landing at the Bay of Pigs: boat engines as soft knocks, distant thuds
for i in ["c2","c3"]:taps(S0(i),E0(i),7,.04,80,300)
for k in range(4):add(fx,drum(.4,36),S0("c3")+1+k*1.7,1,rng.uniform(-.5,.5))
# spy plane: high wind; ships: low horns as soft drums
whoosh(S0("d1")+.3,5,.12);whoosh(S0("d3")+.2,4,.08)
for i in ["d3","d4","h4"]:add(mus,drum(.5,33),S0(i)+.8,1)
# missiles lowered: metal knocks
taps(S0("d5")+1,E0("d5"),3,.05,300,1500)
# vote bars
for k in range(3):chime(S0("e6")+1+k*.4,(64+k*3,69+k*3),.035)
# flag raised again
chime(S0("f2")+.8,(69,73,76,81),.05)
# the lights going out: soft low clicks, one by one
for i in ["h1","e3"]:
    u=S0(i)+1
    while u<E0(i):add(fx,drum(.18,60),u,1,rng.uniform(-.6,.6));u+=rng.uniform(.6,1.4)
for k in range(5):chime(S0("h5")+.5+k*1.3,(74+k,79+k),.03)
# the strike: jets pass, low hits, crackle as separate small sounds
whoosh(S0("a1")+1.6,3.2,.22);whoosh(S0("i1")+.5,3.5,.3);whoosh(S0("i2")+.4,3,.26);whoosh(S0("i4")+1,3.5,.22)
for k in range(4):add(mus,drum(1.0,32),S0("i2")+3+k*.6,1,(-1)**k*.3)
taps(S0("i2")+3,E0("i3"),8,.03,700,3000)
# chapter hits and soft transitions
for c in CH[1:]:add(mus,drum(.8,40),S0(c)-.1)
for i in [x["id"] for x in T["lines"]]:whoosh(L[i]["start"]-.75,1.0,.06)
chime(atn("a5","90"),(62,66,69,74),.05);chime(atn("z2","90"),(50,57,62,66,69,74),.06);whoosh(S0("z3")-.2,5,.18)
# long video (11 minutes): the same final mix as soundkit's finish(), done in float32 one channel at a time to fit in memory
import soundkit as K,gc
from scipy.signal import oaconvolve
def finish():
    m=K.mus.astype(np.float32);fx_=K.fx.astype(np.float32);K.mus=K.fx=None;gc.collect()
    q=np.arange(int(2.2*SR))/SR
    for c in(0,1):
        ir=lp(rng.normal(size=len(q)),3800)*np.exp(-q*3.2);ir=(ir/np.sqrt((ir**2).sum())).astype(np.float32)
        m[c]=m[c]*.8+.30*oaconvolve(m[c],ir)[:n];fx_[c]=fx_[c]*.85+.22*oaconvolve(fx_[c],ir)[:n];gc.collect()
    v,s=sf.read("voice.wav",dtype="float32");v=resample_poly(v,SR//s,1).astype(np.float32);v=np.pad(v,(0,max(0,n-len(v))))[:n]
    v=hp(v,75).astype(np.float32);v=(v+.35*lp(v,190)).astype(np.float32)
    env=np.sqrt(lp(v**2,6).clip(0)).astype(np.float32);v=(v*(np.maximum(env,.03)/.12)**-.28).astype(np.float32);del env;v=v/np.abs(v).max()*.8
    duck=(1-.45*np.clip(lp(np.abs(v),3)/.06,0,1)).astype(np.float32);k=.26/(np.sqrt((m.astype(np.float64)**2).mean())+1e-9)*.15
    fe=(np.clip((D-t)/.5,0,1)*np.clip(t/.02,0,1)).astype(np.float32)
    for c in(0,1):m[c]=np.tanh((v+m[c]*k*duck+np.tanh(fx_[c]*.55)*(.55+.45*duck)*.5)*fe*1.05)*.95
    sf.write("mix.wav",m.T,SR)
finish()
