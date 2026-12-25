from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
dm=S0("dome");wy=S0("why");lp=S0("lumps");mt=S0("mit");hl=S0("heal");ts=S0("test");en=S0("end")
pad([38,45,50,53,57],0,dm,.5,1400);pad([41,48,53,57,60,65],dm,wy,.5,2000);pad([36,43,48,51,55],wy,lp,.5,800);pad([43,50,55,58,62],lp,hl,.45,1400);pad([45,52,57,60,64,69],hl,en,.5,1700);pad([38,45,50,54,57,62],en,D,.55,1900)
ostinato(dm,wy,[62,65,69,74],.08);ostinato(mt,hl,[57,62,64,69],.09,.3);ostinato(hl,en,[64,69,71,76],.08,.25)
def beat(x,y,g,bt=.5):
    k=0
    while x+k*bt<y:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,48 if k%4==0 else 66),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,dm,.45,.55);beat(mt,ts,.4,.45)
steps(.3,dm-.3,.08)
for k in range(5):add(fx,stone(.5*rng.uniform(.6,1)),at("why","crumble")+k*.18,1,rng.uniform(-.5,.5))
add(fx,stone(.7),at("heal","crack"));add(fx,stone(.6),at("test","cracked"))
taps(at("heal","water")-.1,at("heal","dissolves"),10,.05,1400,3000);taps(at("test","water")-.1,at("test","within"),10,.05,1400,3000)
taps(at("end","rain")-.4,D,60,.04,2000,6000)
for x in(dm,at("dome","concrete"),at("dome","hole"),wy,at("why","so"),lp,mt,at("mit","quicklime"),hl,ts,en,at("end","rain")):whoosh(x-.35,1.0,.15)
chime(at("dome","three"));chime(at("test","sealed"));chime(at("end","look"));finish()
