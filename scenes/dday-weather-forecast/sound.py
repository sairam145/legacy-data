from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
h2,sm,ir,sg,ld,wi,s2,en=[S0(k) for k in("h2","storm","ireland","stagg","land","whatif","storm2","end")]
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6):[add(mus,drum(g if k%4==0 else g*.55,46 if k%4==0 else 62),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
rain=lambda a,b,d,g:taps(a,b,d,g,2500,8000)
# hook: surf and a low hit on the beach photo
pad([38,45,50,53],0,sm,.5,1000);add(mus,drum(1.0,38),0.02,1);waves(0,sm+.5,.09);chime(at("h2","forecast"),(74,79,83),.04)
# the storm: rain as many small drops, tense pulse, gusts
pad([36,43,48,51],sm,ir,.5,900);beat(sm+.3,ir,.35,.5,(0,4));rain(at("storm","storm")-.3,ir+.3,40,.035);whoosh(at("storm","storm")-.2,1.6,.2);whoosh(at("storm","rolled"),1.4,.16);waves(sm,ir,.07)
# Ireland: a lonely lighthouse, thin and quiet, a morse-like tick
pad([45,52,57],ir,sg,.36,1400);[add(fx,drum(.12,900),ir+.6+k*.18,1) for k in range(14) if k%4!=3];chime(at("ireland","twenty"),(76,81,84),.04)
# Stagg and the decision: rising ostinato, a hit on "go"
pad([41,48,53,57],sg,ld,.44,1600);ostinato(sg,ld,[53,57,60,65],.07,.4);add(mus,drum(1.1,40),at("stagg","go"),1);whoosh(at("stagg","go")-.3,1.0,.18)
# the landing: drums, surf, many distant impacts
pad([38,45,50,55],ld,wi,.5,1200);beat(ld,wi,.55,.45,(0,2,4,6));taps(ld,wi,8,.05,90,400);waves(ld,wi,.08)
# what if: a chime, held breath
chime(wi+.15,(74,78,81,86),.06);pad([43,50,55,58],wi,s2,.42,1500);ostinato(wi+.4,s2,[55,58,62,67],.05,.5)
# the real storm of 19-22 June: heavy rain, surf, thunder hits
pad([34,41,46,49],s2,en,.55,800);rain(s2,en,60,.04);waves(s2,en,.11);add(mus,drum(1.2,32),at("storm2","storm"),1);add(mus,drum(1.0,34),at("storm2","wrecked"),1);add(mus,drum(.9,36),at("storm2","catastrophe"),1);whoosh(s2,2,.22)
# the question, back to the hook
pad([41,48,53,57],en,D,.45,1500);chime(at("end","go"),(76,81,84,88),.05);waves(en,D,.08);add(mus,drum(.8,38),D-.2,1)
for x in(h2,sm,ir,sg,ld,s2,en):whoosh(x-.35,.9,.1)
finish()
