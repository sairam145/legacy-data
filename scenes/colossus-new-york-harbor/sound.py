from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
re_,my,fa,wi,co,po,en=[S0(k) for k in("real","myth","fall","whatif","compare","poem","end")]
sn=at("fall","snapped");kn=at("fall","knees");qk=at("fall","earthquake")
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6):[add(mus,drum(g if k%4==0 else g*.55,48 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: two giants in the harbor, a big low hit and a bright shimmer
pad([41,48,53,57],0,re_,.5,1200);add(mus,drum(1.0,40),0.02,1);chime(0.1,(77,81,84,89),.05);waves(0,re_+1,.07);whoosh(re_-.6,1.3,.2)
# the real Colossus: bronze rising, a metallic ostinato, rivets (small taps) as the height climbs
pad([45,52,57,60,64],re_,my,.42,1700);ostinato(re_+.2,my,[57,60,64,69],.08,.4);taps(at("real","raised"),at("real","33")+.2,9,.05,900,4200);chime(at("real","33"),(76,81,84,88),.05);steps(re_,re_+2.5)
# the myth: a questioning, thinner mood, a horn from the tour boat
pad([43,50,55,58],my,fa,.4,1300);ostinato(my,fa,[55,58,62,67],.06,.5);add(mus,drum(.5,58),at("myth","never"),1);whoosh(at("myth","never")-.2,.8,.16)
for k in range(2):pad([38],at("myth","ships")+k*1.2,at("myth","ships")+k*1.2+.6,.25,500)
# the fall: tension, the earthquake (many small knocks), the crash at the knees
pad([38,45,50,53],fa,wi,.5,900);beat(fa+.3,sn,.3,.5,(0,4));taps(qk,kn+.4,26,.07,120,700)
add(mus,drum(1.0,36),sn,1);add(mus,drum(1.2,32),kn+.45,1);add(mus,drum(.8,40),kn+.6,1);taps(kn+.4,kn+2.2,30,.06,150,900);whoosh(sn-.1,1.4,.22)
# the one change: a golden chime, rising
chime(wi+.2,(74,78,81,86),.07);chime(at("whatif","beside"),(81,86,90,93),.06);whoosh(wi,1.8,.2);pad([43,50,55,59,62],wi,co,.45,2000);ostinato(wi+.5,co,[62,67,71,74],.07,.3)
# compare: confident, a steady beat
pad([45,52,57,61,64],co,po,.45,1900);ostinato(co,po,[57,61,64,69],.07,.3);beat(co,po,.28,.5,(0,4));chime(at("compare","34"),(76,81),.04);chime(at("compare","46"),(81,85,88),.05);chime(at("compare","eye"),(76,81,85,88),.05)
# the poem: warm and quiet
pad([41,48,53,57,60],po,en,.42,1500);ostinato(po,en,[53,57,60,65],.06,.5);waves(po,en,.05)
# the question, then back to the hook
pad([41,48,53,57],en,D,.48,1800);ostinato(en,D-1,[53,57,60,65],.07,.35);chime(at("end","climb"),(77,81,84,89),.05);waves(en,D,.06);add(mus,drum(.7,40),D-.25,1)
for x in(re_,my,fa,co,po,en):whoosh(x-.35,1.0,.12)
finish()
