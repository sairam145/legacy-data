from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
si=S0("site");ca=S0("carve");wh=S0("who");co=S0("count");go=S0("gob");fa=S0("farm");bu=S0("buried");en=S0("end")
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=50:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+14),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: a deep hit and a wide, old-sounding chord
pad([38,45,50,57,62],0,si,.5,1300);add(mus,drum(1.1,38),.05,1);add(fx,stone(.6),.05,1);chime(at("hook","farming"),(74,77,81,86),.04)
# the site: slow, a pulse, people moving around the stones
pad([41,48,53,56,60],si,ca,.45,1600);ostinato(si,ca,[56,60,63,65],.06,.5);steps(.3,7,.05);taps(si,ca,2,.03,300,1200)
# carvings: high glassy notes, flint taps
pad([43,50,55,58,62],ca,wh,.42,2200);chime(at("carve","foxes"),(79,82,86),.035);chime(at("carve","arms"),(82,86,89,94),.04);taps(ca,wh,4,.03,2500,6000)
# no metal, no wheels: the haul, a heavy beat, stone picks in the quarry
pad([36,43,48,51,55],wh,co,.5,1000);beat(wh,co,.5,.5,(0,4,6));taps(wh,co,8,.05,300,1500)
for k,wd in enumerate(("metal","wheels","writing")):add(mus,drum(.9,44+k*3),at("who",wd),1)
# the count: rising beat, a chime on each landmark
pad([40,47,52,55,59],co,go,.5,1800);beat(co,go,.42,.42,(0,2,4,6));ostinato(co,go,[59,62,66,67],.07,.42)
for wd in("2,000","4,500","5,000"):chime(at("count",wd),(76,79,83),.04)
# this hill: the big reveal
pad([38,45,50,54,57,62],go,fa,.6,2600);add(mus,drum(1.2,36),at("gob","11,600"),1);chime(at("gob","11,600"),(74,78,81,86,90),.055);whoosh(at("gob","about")-.3,2.4,.24)
# the plains: lighter, gazelle hooves, wind in the wheat as separate rustles
pad([45,52,57,61,64],fa,bu,.42,2000);ostinato(fa,bu,[64,68,69,73],.05,.5);taps(fa,at("farm","feeding"),14,.035,800,2500);taps(at("farm","feeding"),bu,5,.015,3000,7000)
# buried: rubble pours in, many small stones
pad([37,44,49,52,56],bu,en,.48,1000);b0=at("buried","reasons")-.2;b1=at("buried","buried")+.1
taps(b0,b1,26,.06,150,1400)
for k in range(5):add(fx,stone(.5*rng.uniform(.5,1)),b0+k*.6+rng.uniform(0,.2),1,rng.uniform(-.5,.5))
add(mus,drum(1,36),b1,1)
# end: quiet question, back to the first frame
pad([41,48,53,57,60,65],en,D,.5,1500);chime(at("end","hills"),(77,81,84,89),.045);steps(en,en+2.8,.05)
for x in(si,ca,wh,co,fa,bu,en):whoosh(x-.35,1.0,.13)
finish()
