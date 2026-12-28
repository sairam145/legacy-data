from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
fo=S0("found");gr=S0("grow");sp=S0("spain");fl=S0("flood");cl=S0("clay");an=S0("angel");pu=S0("pump");st=S0("steps");en=S0("end")
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=50:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+14),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: modern city, a pulse, then the rewind
pad([41,48,53,56,60],0,fo,.5,1800);add(mus,drum(1.0,40),.05,1);taps(0,1.6,7,.02,500,2500);whoosh(1.5,1.8,.3);chime(at("hook","lake"),(84,81,77,72),.045)
# the island city: open, water lapping as small splashes, paddles
pad([45,52,57,60,64],fo,gr,.45,2200);ostinato(fo,gr,[64,67,69,72],.05,.55);taps(fo,gr,5,.025,300,1100);chime(at("found","1325"),(76,79,83,88),.04)
# growth: busier, market taps, gentle drums
pad([43,50,55,59,62],gr,sp,.46,2000);beat(gr,sp,.35,.5,(0,4,6),56);taps(gr,sp,9,.03,600,2600)
# conquest: heavy hits, stones falling, then bells for the cathedral
pad([36,43,48,51,55],sp,fl,.55,1000);add(mus,drum(1.2,36),at("spain","1521"),1);t0=at("spain","conquered")
taps(t0-.4,t0+1.2,28,.06,150,1300)
for k in range(4):add(fx,stone(.5),t0-.3+k*.35,1,rng.uniform(-.5,.5))
chime(at("spain","1607")-.3,(67,71,74,79),.05);taps(at("spain","draining"),fl,3,.02,300,900)
# the flood: rising, rain as many separate drops
pad([38,45,50,53,57],fl,cl,.55,1300);beat(fl,cl,.4,.5,(0,2,4,6),44);r0=at("flood","flood")-.4;taps(r0,cl,45,.022,1500,6000);taps(r0,cl,6,.035,200,800);whoosh(r0,2.4,.26)
# canals empty, the city spreads: lighter, building taps
pad([43,50,55,58,62],cl,an,.46,2200);ostinato(cl,an,[62,65,67,70],.05,.42);taps(cl,an,10,.03,800,3000)
# the Angel: bright, ceremonial
pad([45,52,57,61,64],an,pu,.5,2600);chime(at("angel","1910"),(76,80,83,88),.05);chime(at("angel","nine"),(88,91,95),.035);steps(an+.3,an+3,.04)
# pumps and sinking: low, slow pulses, creaks as small taps
pad([33,40,45,48,52],pu,st,.55,800);beat(pu,st,.45,.6,(0,4),38);taps(pu,st,4,.04,90,400);add(mus,drum(1.2,33),at("pump","ten"),1)
# steps added: one tap per step
pad([40,47,52,55,59],st,en,.48,1600)
for k in range(14):add(fx,stone(.25),at("steps","fell")+k*.14,1,.3*((-1)**k))
# end: back to today, open question
pad([41,48,53,56,60,65],en,D,.5,1800);ostinato(en,D-1,[60,65,67,72],.045,.6);chime(at("end","sinking"),(76,72,69,64),.05);taps(en,D-1,5,.02,500,2500)
for x in(fo,gr,sp,fl,cl,an,pu,st,en):whoosh(x-.35,1.0,.12)
finish()
