from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
sh,ga,hy,fi,af,wi,en=[S0(k) for k in("ship","gas","hydro","fire","after","whatif","end")]
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6):[add(mus,drum(g if k%4==0 else g*.55,48 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: a hit on the fire photo, then a light, playful shimmer for the balloon
add(mus,drum(1.0,36),0.02,1);pad([38,45,50,53],0,2.2,.42,900);chime(2.1,(79,83,86,91),.05);pad([43,50,55,59],2.0,sh,.42,1600);whoosh(sh-.6,1.2,.16)
# 1936: grand and calm, the age of giant airships
pad([41,48,53,57,60],sh,ga,.45,1700);ostinato(sh+.2,ga,[53,57,60,65],.06,.35);chime(at("ship","jumbo"),(77,81,84),.045)
# helium and the ban: tighter, a firm beat, a low thud on 'banned'
pad([40,47,52,55],ga,hy,.44,1200);ostinato(ga,hy,[52,55,59,64],.06,.25);beat(ga+.2,hy,.28,.5,(0,4));add(mus,drum(.9,34),at("gas","banned"),1)
# hydrogen: uneasy, thin
pad([39,46,51,54],hy,fi,.4,800);taps(hy+.2,fi-.1,10,.04,300,1500)
# the landing and the fire: pulse, then many small crackles (not a hiss)
pad([37,44,49,52],fi,af,.44,1000);ostinato(fi,at("fire","caught"),[49,52,56,61],.06,.25);add(mus,drum(1.2,32),at("fire","caught"),1);whoosh(at("fire","caught")-.3,1.6,.22)
taps(at("fire","caught"),af+.5,40,.06,1500,6000)
# after: quiet, slow
pad([36,43,48,52],af,wi,.4,700);chime(at("after","survived"),(72,76,79),.04)
# what if: hollow and open, with a gentle pulse
pad([38,45,50,54,57],wi,en,.42,1100);ostinato(wi+.3,en,[50,54,57,62],.05,.5);chime(at("whatif","imagine"),(74,78,81),.045);beat(at("whatif","others"),en,.22,.5,(0,4))
# question and back to the hook
pad([43,50,55,59],en,D,.45,1500);ostinato(en,D-.6,[55,59,62,67],.06,.35);chime(at("end","balloon"),(79,83,86,91),.05);add(mus,drum(.8,36),D-.3,1)
for x in(ga,hy,fi,wi,en):whoosh(x-.35,1.0,.1)
finish()
