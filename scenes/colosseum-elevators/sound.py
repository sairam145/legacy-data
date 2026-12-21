from soundkit import *
L={x["id"]:x for x in T["lines"]}
u=L["under"]["start"];l=L["lift"]["start"];c=L["cue"]["start"];tt=L["test"]["start"];e=L["end"]["start"]
pad([38,45,50,53,57],0,u,.5,1300);pad([36,43,48,52,55],u,l,.46,1000);pad([41,48,53,57,60],l,c,.44,1200);pad([43,50,55,58,62],c,tt,.5,1600);pad([38,45,50,53,57],tt,e,.4,1100);pad([38,45,50,54,57,62],e,D,.5,1800)
ostinato(l,c,[50,57,60,65],.09);ostinato(c,tt,[55,62,67,70],.12,.43)
def beat(a,b,g=.5,bt=.5):
    k=0
    while a+k*bt<b:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,50 if k%4==0 else 68),a+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,3.3,.6);beat(c,tt,.7,.43);beat(e,D-1,.4)
def cheer(a,d,g):
    v_=0
    while v_<d:
        n_=int(rng.uniform(.18,.45)*SR);q=np.arange(n_)/SR;f0=rng.uniform(150,420);v=sum(np.sin(2*np.pi*f0*k*(1+.04*np.sin(q*9))*q+k)/(1+abs(f0*k-750)/260) for k in range(1,9));add(fx,lp(v*np.sin(np.pi*q*SR/n_)**1.3,2400),a+v_,g*np.sin(np.pi*min(1,(v_+.1)/(d+.2)))*rng.uniform(.3,1),rng.uniform(-.9,.9));v_+=rng.exponential(.016)
cheer(.1,2.4,.035);cheer(at("hook","lion"),2.4,.07);cheer(at("cue","pop"),2.6,.07);cheer(e+.2,2.4,.05)
def roar(a,g=.5,d=1.3,f=70):   # low growl: rough noise through a falling band
    n=int(d*SR);q=np.arange(n)/SR;x=rng.normal(size=n)*(1+.6*np.sin(2*np.pi*f*q));y=bp(x,90,700)*np.sin(np.pi*q/d)**.6;add(fx,y/np.abs(y).max(),a,g)
roar(at("hook","lion")+.2,.32);roar(at("lift","animal"),.18,1.0);roar(at("cue","lions"),.22,1.0)
def creak(a,b,g=.06):   # wooden capstan and pulley
    k=a
    while k<b:
        n=int(.25*SR);q=np.arange(n)/SR;f0=rng.uniform(180,320);y=np.sin(2*np.pi*(f0+120*q)*q)*np.sin(np.pi*q/.25)*(1+np.sign(np.sin(2*np.pi*31*q)))/2;add(fx,bp(y,150,1800),k,g,rng.uniform(-.5,.5));k+=rng.uniform(.35,.7)
creak(at("lift","eight"),L["lift"]["end"]);creak(at("test","lift")-1.4,at("test","wolf"));creak(at("end","would"),D,.05)
steps(at("lift","eight"),at("lift","and"),.07)
for x in(at("hook","opens"),at("lift","trapdoor"),at("test","lift")):add(mus,drum(1,44),x)
for k in range(6):add(mus,drum(.6,48),at("cue","pop")+.08*k,1,rng.uniform(-.6,.6))
for x in(at("hook","walks"),at("test","into")):add(fx,stone(.5),x)
for k in range(6):add(fx,stone(.35),at("cue","pop")+.4+.08*k,1,rng.uniform(-.7,.7))
for a in(u-.3,at("under","two")-.4,at("under","called")-.4,l-.3,at("lift","eight")-.4,at("lift","and")-.4,at("lift","right")-.4,c-.3,at("cue","so")-.4,at("cue","all")-.4,tt-.3,e-.3,at("end","would")-.4):whoosh(a,1.0,.16)
taps(c+.5,c+3.5,4,.06,300,1200)
chime(at("end","would"));finish()
