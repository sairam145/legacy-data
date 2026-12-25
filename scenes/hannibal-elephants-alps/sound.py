from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
ar=S0("army");co=S0("count");ak=S0("attack");sn=S0("snow");wi=S0("wine");it=S0("italy");el=S0("eleph");en=S0("end")
def trumpet(a,g=.22,m0=67):
    d=1.6;q=np.arange(int(d*SR))/SR;fr=f(m0)*(1+.18*np.sin(np.pi*q/d)-.08*q);ph=2*np.pi*np.cumsum(fr)/SR
    x=sum(np.sin(ph*h)/h**.9 for h in range(1,9))*np.clip(q/.08,0,1)*np.clip((d-q)/.5,0,1)*(1+.3*np.sin(2*np.pi*23*q));add(fx,bp(x,300,4000),a,g,.2)
# hook: big and cold
pad([38,45,50,53,57],0,ar,.5,1300);beat=lambda x,y,g,bt=.5,pat=(0,3,4,6):[add(mus,drum(g if k%4==0 else g*.55,46 if k%4==0 else 62),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
beat(0,ar,.5,.6);trumpet(.9);trumpet(at("hook","snow")+.1,.12,70)
# the march: steady ostinato
pad([41,48,53,57,60],ar,ak,.45,1700);ostinato(ar,ak,[57,60,64,65],.08,.4);beat(ar,ak,.35,.4,(0,4))
steps(.3,ak-.3,.06);taps(.5,ak,6,.03,300,900)
# attack: drums, falling rocks
pad([36,43,46,51],ak,sn,.5,900);beat(ak,sn,.55,.32,(0,2,3,5,6))
for k in range(9):add(fx,stone(.55*rng.uniform(.5,1)),at("attack","rolled")-.4+k*.3,1,rng.uniform(-.6,.6))
taps(at("attack","rolled")-.3,at("attack","them")+.8,16,.07,200,1200);whoosh(at("attack","slipped")-.2,1.4,.2);taps(at("attack","loads"),at("attack","all")+.6,10,.06,250,900)
# snow: quiet, high and thin
pad([45,52,57,59,64],sn,wi,.4,2400);chime(at("snow","fresh"),(81,86,88,93),.035);chime(at("snow","ice"),(79,84,86),.03)
for k in range(12):add(fx,stone(.6*rng.uniform(.6,1)),at("snow","landslide")+k*.13,1,rng.uniform(-.5,.5))
add(mus,drum(.9,40),at("snow","blocked"),1)
# fire and wine: crackle, hiss, the split
pad([43,50,55,58,62],wi,it,.45,1500);ostinato(at("wine","lit"),it,[62,65,67,70],.06,.3)
taps(at("wine","lit"),at("wine","historians")+.5,22,.05,1500,5000);taps(at("wine","poured"),at("wine","apart"),40,.03,3500,8000)
for k in range(3):add(fx,stone(.9),at("wine","cracked")+k*.12,1,(-1)**k*.3)
add(mus,drum(1,38),at("wine","cracked"),1)
# italy: open and warm
pad([41,48,53,57,60,65],it,el,.55,2200);ostinato(it,el,[65,69,72,77],.07,.25);chime(at("italy","italy"),(77,81,84,89),.05);steps(it,el,.04)
# elephants: sad
pad([38,45,50,53,57],el,en,.5,900);taps(el,en+2,4,.02,4000,8000)
trumpet(at("eleph","one")+.2,.1,62)
# end: back up to the pass
pad([45,52,57,60,64],en,D,.5,1600);chime(at("end","pass"),(74,78,81,86),.04);chime(at("end","snow"),(69,74,78,81),.05);steps(en,D-.5,.05)
for x in(ar,at("army","hannibal"),co,ak,sn,at("snow","landslide"),wi,it,at("italy","only"),el,en,at("end","path")):whoosh(x-.35,1.0,.14)
finish()
