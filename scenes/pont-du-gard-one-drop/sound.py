from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
wh_=S0("what");wy=S0("why");sp=S0("spring");hi=S0("hills");cr_=S0("cross");fa=S0("fall");ar=S0("arrive");en=S0("end")
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=50:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+14),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
def drips(a,b,rate,g=.03):taps(a,b,rate,g,1800,5200)   # running water as many small separate droplets
# hook: a wide, bright chord, a deep hit, the river below in small splashes
pad([43,50,55,59,62],0,wh_,.5,1700);add(mus,drum(1.0,40),.05,1);chime(at("hook","2.5"),(79,83,86,91),.04);taps(0,wh_,5,.02,400,1400);steps(.2,wh_,.04)
# the bridge: stately pulse, footsteps on the stone top
pad([40,47,52,55,59],wh_,wy,.48,1500);ostinato(wh_,wy,[59,62,64,67],.055,.5);steps(wh_,11.2,.045);add(mus,drum(.9,42),at("what","49"),1);add(fx,stone(.5),at("what","mortar"),1)
# not a road: the slabs open, water appears
pad([45,52,57,60,64],wy,sp,.45,2200);chime(at("why","covered"),(76,81,84,88),.04);drips(at("why","channel")-.4,sp,9);whoosh(at("why","one")-.2,2.6,.26)
# the spring: gentle, clear, trickles
pad([48,55,60,64,67],sp,hi,.42,2600);drips(sp,hi,16,.035);chime(at("spring","water"),(84,88,91),.035)
# through the hills: travelling beat
pad([43,50,55,58,62],hi,cr_,.48,1800);beat(hi,cr_,.45,.42,(0,2,4,6));ostinato(hi,cr_,[62,65,67,70],.06,.42);drips(hi,cr_,10,.025);whoosh(at("hills","bridge")-.6,1.6,.2)
# the blocks: heavy, slow
pad([36,43,48,51,55],cr_,fa,.55,1000);add(mus,drum(1.1,38),at("cross","six"),1);add(fx,stone(.6),at("cross","six"),1);add(fx,stone(.4),at("cross","weight"),1,.3)
# the whole fall: high and wide
pad([41,48,53,57,60,65],fa,ar,.5,2400);ostinato(fa,ar,[65,69,72,76],.05,.5);chime(at("fall","17"),(77,81,84,89),.05);whoosh(fa+.2,2.8,.2)
# Nimes: arrival, splash into the basin, the city murmurs as many small sounds
pad([43,50,55,59,62],ar,en,.48,2000);beat(ar,en,.38,.5,(0,4,6));add(mus,drum(1.0,40),at("arrive","27"),1)
tp=at("arrive","pours");taps(tp-.1,tp+1.2,40,.05,700,4000);drips(tp,en,18,.03);taps(at("arrive","fountains")-.3,en,6,.02,300,1100);chime(at("arrive","basin"),(74,79,83,86),.04)
# end: open, warm, a question
pad([40,47,52,56,59,64],en,D,.5,1600);ostinato(en,D-1,[59,64,66,71],.045,.6);chime(at("end","years"),(76,80,83,88),.05);drips(en,D-1.5,6,.02)
for x in(wh_,wy,sp,hi,cr_,fa,ar,en):whoosh(x-.35,1.0,.12)
finish()
