from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
re_,sc,tw,im,ri,ak,lo=[S0(i) for i in("real","sci","twist","imagine","ripple","ask","loop")]
W=lambda l,word,k=0:[x[1] for x in L[l]["words"] if x[0].lower().strip(".,?!'").replace("'","").startswith(word)][k]
def crackle(a,b,g=.05):taps(a,b,26,g,600,5000);taps(a,b,8,g*.8,150,700)
# hook: the docks burn, a deep hit, crackling fire as many small pops
pad([38,45,50,53,57],0,re_,.5,1100);add(mus,drum(1.2,36),.05,1);crackle(0,re_-.2,.05);waves(0,re_,.04);whoosh(1.9,1.4,.18)
# the real library: calm, scholarly, a gentle pulse and turning pages as taps
pad([43,50,55,59,62],re_,sc,.42,2000);ostinato(re_,sc,[55,59,62,67],.05,.5);taps(re_+1,sc,4,.02,2500,5000);chime(W("real","scrolls"),(74,78,81),.04)
# science: curious; steam hiss is many short puffs, the ball ticks as it spins
pad([45,52,57,60,64],sc,tw,.42,2200);chime(W("sci","earth"),(76,81,83,88),.045)
u=W("sci","hero")
while u<tw:taps(u,u+.06,30,.02,3000,8000);u+=.35
# the twist: drop, low drums, fire at the docks
pad([36,43,48,51],tw,im,.5,900);add(mus,drum(1.2,34),W("twist","twist"),1)
c=W("twist","caesars");crackle(c,W("twist","library"),.06);add(fx,stone(.5),W("twist","48"),1)
for k in range(6):add(mus,drum(.7,42),c+k*.6,1,(-1)**k*.2)
# fading: sparse, falling single notes as scrolls vanish
for k in range(8):chime(W("twist","library")+k*.35,(74-k*2,),.03)
# imagine: a bright lift into the golden timeline
whoosh(im-.3,2.0,.22);chime(im+.1,(69,73,76,81,85),.06);pad([41,48,53,57,60,65],im,ak,.52,2600)
# ripple: the engine thumps (separate beats), rising pulse
ostinato(ri,ak,[53,57,60,65],.06,.42);e=W("ripple","engine")
for k in range(int((ak-e)/.42)):add(mus,drum(.6,46),e+k*.42,1,.15)
add(mus,drum(1.0,38),W("ripple","myth"),1)
# ask and loop: warm, open, back toward the start
pad([38,45,50,54,57,62],ak,D,.5,1600);chime(W("ask","better"),(77,81,84),.045);waves(ak,D,.04);whoosh(D-1.4,1.3,.16)
for x in(re_,sc,tw,ri,ak):whoosh(x-.35,1.0,.12)
finish()
