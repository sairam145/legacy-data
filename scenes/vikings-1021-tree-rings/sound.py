from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
pl,wd,st,co,la,cb,sy,en=[S0(i) for i in("place","wood","storm","count","land","columbus","stay","end")]
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=50:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+14),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: open sea, a deep hit, gulls as high chimes, waves
pad([38,45,50,53,57],0,pl,.5,1300);add(mus,drum(1.1,38),.05,1);waves(0,pl,.07);chime(at("hook","america"),(74,78,81,86),.045)
# the settlement: warm, walking pulse, steps on grass
pad([43,50,55,59,62],pl,wd,.45,1700);ostinato(pl,wd,[55,59,62,67],.06,.5);steps(pl,wd-.5,.06);add(mus,drum(.9,40),at("place","eight"),1);waves(pl,wd,.03)
# the wood: chopping as separate knocks, low beat
pad([41,48,53,57,60],wd,st,.42,1500);beat(wd,st,.38,.5,(0,4,6))
u=wd+.3
while u<at("wood","the"):taps(u,u+.05,40,.09,180,900);u+=.9
add(fx,stone(.4),at("wood","metal"),1);chime(at("wood","metal"),(81,84),.04)
# the storm: drop to dark, shimmering high notes for the aurora
pad([36,43,48,51,55],st,co,.55,900);whoosh(at("storm","huge")-.3,2.6,.24);add(mus,drum(1.2,34),at("storm","993"),1);chime(at("storm","993"),(69,76,81,88),.06)
for k in range(18):chime(at("storm","huge")+k*.38,(88+(k*5)%12,),.012)
# the count: ticks climbing, one per ring
pad([40,47,52,55,59],co,la,.48,1700)
a,b=at("count","counted"),at("count","bark")
for i in range(28):q=np.arange(int(.06*SR))/SR;add(fx,np.sin(2*np.pi*f(80+i%7)*q)*np.exp(-q*60),a+(b-a)*i/27,.05,(-1)**i*.4)
# land: three hits, one per tree, then 1021
pad([45,52,57,61,64],la,cb,.5,2100);beat(la,cb,.4,.42,(0,2,4,6))
for x in(at("land","three"),[x[1] for x in L["land"]["words"] if x[0].lower().startswith("three")][1],at("land","different")):add(mus,drum(.8,44),x,1)
add(mus,drum(1.2,36),at("land","1021"),1);chime(at("land","1021"),(76,79,83,88),.055)
# columbus: wide and open, rising
pad([38,45,50,54,57,62],cb,sy,.55,2500);whoosh(cb-.2,2.4,.22);ostinato(cb,sy,[57,62,64,69],.055,.42);waves(cb,sy,.05);add(mus,drum(1.1,38),at("columbus","columbus"),1)
# stay: sparse, wind as separate rustles
pad([36,43,48,52],sy,en,.45,1000);taps(sy,en,5,.015,3000,7000);chime(at("stay","debated"),(62,65,69),.045)
# end: warm, back to the stump, ticks again, open chord
pad([41,48,53,57,60,65],en,D,.5,1800);ostinato(en,D,[53,57,60,65],.05,.5);chime(at("end","rings"),(77,81,84,89),.05);waves(at("end","name")-1,D,.04)
for i in range(8):q=np.arange(int(.06*SR))/SR;add(fx,np.sin(2*np.pi*f(84+i%5)*q)*np.exp(-q*60),at("end","rings")+.15+i*.12,.04,(-1)**i*.4)
for x in(pl,wd,st,co,la,cb,sy,en):whoosh(x-.35,1.0,.12)
finish()
