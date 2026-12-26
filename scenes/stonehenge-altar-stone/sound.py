from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
pl=S0("plain");sa=S0("sarsen");bl=S0("blue");al=S0("altar");te=S0("test");fa=S0("far");ho=S0("how");en=S0("end")
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=50:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+14),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: a deep stone hit and an open chord
pad([40,47,52,55,59],0,pl,.5,1400);add(mus,drum(1,40),.05,1);add(fx,stone(.7),.05,1);chime(at("hook","scotland"),(76,79,83,88),.04)
# the plain at dawn: steps, workers, ropes creaking as the stone rises
pad([43,50,55,59,62],pl,sa,.45,1800);ostinato(pl,sa,[59,62,66,67],.07,.45);steps(.2,sa,.05);taps(3.4,8.4,5,.04,250,900)
add(fx,stone(.9),8.35,1,.3)
# sarsens: heavy steady beat, the haul
pad([38,45,50,53,57],sa,bl,.5,1100);beat(sa,bl,.5,.5,(0,4,6));taps(at("sarsen","dragged")-.3,bl,7,.05,200,700)
# bluestones: lighter, higher
pad([45,52,57,61,64],bl,al,.42,2200);ostinato(bl,al,[64,68,69,73],.06,.3);taps(bl,al,3,.025,1500,4000)
# the altar stone: quiet, a held breath
pad([41,48,53,56,60],al,te,.45,1200);add(mus,drum(.8,38),at("altar","look"),1)
# the test: glassy chimes for crystals
pad([44,51,56,59,63],te,fa,.4,2000);chime(at("test","2024"),(80,83,87),.035);chime(at("test","crystals"),(83,87,90,95),.045);taps(at("test","tiny"),fa,10,.015,5000,9000)
# Scotland: rising, big
pad([40,47,52,56,59,64],fa,ho,.55,2400);beat(fa,ho,.45,.36,(0,2,3,4,6));ostinato(fa,ho,[64,67,71,72],.08,.36);chime(at("far","700"),(76,80,83,88),.05)
# how: hauling taps, then oars and water
pad([38,45,50,53,57],ho,en,.45,1000);taps(ho,at("how","or"),12,.06,200,800);steps(ho,at("how","or"),.05)
waves(at("how","or"),en,.06);taps(at("how","rowed"),en+.3,3,.04,300,700)
# today: the fall, then calm back to the first frame
pad([41,48,53,57,60],en,D,.5,1500);tf=at("end","broken")-.1+.85
for k in range(6):add(fx,stone(1.0 if k==0 else .45*rng.uniform(.4,1)),tf+k*.09+rng.uniform(0,.03),1,rng.uniform(-.4,.4))
add(mus,drum(1.1,36),tf,1);taps(tf+.1,tf+1.4,14,.05,200,1200);chime(at("end","stonehenge"),(74,79,83,86),.04);steps(at("end","next"),D-.5,.05)
for x in(pl,sa,at("sarsen","dragged"),bl,al,te,fa,at("far","longest"),ho,en):whoosh(x-.35,1.0,.13)
whoosh(at("far","scotland")-.6,2.2,.2)
finish()
