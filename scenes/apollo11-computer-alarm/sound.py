from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
al,me,dr,go,la,wi,en=[S0(k) for k in("alarm","memory","drop","go","land","whatif","end")]
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6):[add(mus,drum(g if k%4==0 else g*.55,48 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
def beep(t,n=2,g=.05):  # the program-alarm tone: short bright chimes, not a hum
    for k in range(n):chime(t+k*.33,(88,88),g)
# hook: wide and calm, a soft hit and a bright shimmer (space, the phone)
pad([40,47,52,55,59],0,al,.45,1400);add(mus,drum(.9,40),0.02,1);chime(0.15,(76,79,83,88),.05);chime(at("hook","saved"),(79,83,86,91),.05);whoosh(al-.6,1.3,.18)
# descent: a pulsing ostinato, tension rising
pad([38,45,50,53],al,me,.45,1100);ostinato(al+.2,me,[50,53,57,62],.07,.25);beat(al+.3,me,.3,.5,(0,4))
beep(at("alarm","1202"),3);add(mus,drum(.9,36),at("alarm","1202"),1)
# memory: thin and tight, little relay clicks for the flooding radar
pad([37,44,49,52],me,dr,.42,900);taps(at("memory","radar"),dr-.1,34,.05,900,4000);ostinato(me,dr,[49,52,56,61],.06,.22)
# the software copes: brighter, steadier
pad([41,48,53,57,60],dr,go,.44,1700);ostinato(dr+.2,go,[53,57,60,65],.07,.3);chime(at("drop","restarts"),(77,81,84),.05);beat(dr,go,.28,.5,(0,4))
# Houston: confident drums, alarm after alarm
pad([43,50,55,59],go,la,.45,1500);beat(go,la,.34,.5,(0,3,4,6));chime(at("go","go"),(79,83,86),.05)
beep(at("go","alarm"),2,.045);beep(at("go","5"),2,.045)
# touchdown: tension then release
pad([38,45,50,54],la,wi,.45,1000);taps(la,at("land","calls"),14,.05,200,900);add(mus,drum(1.1,34),at("land","fuel")+.3,1);chime(at("land","fuel")+.35,(74,79,83,86),.06);whoosh(wi-.5,1.4,.2)
# the what if: hollow, uncertain
pad([36,43,48,51],wi,en,.4,800);ostinato(wi+.4,en,[48,51,55,58],.05,.5);add(mus,drum(.6,40),at("whatif","aborted"),1);chime(at("whatif","conrad"),(72,75,79),.045)
# question and back to the hook
pad([40,47,52,55,59],en,D,.46,1500);ostinato(en,D-.6,[52,55,59,64],.06,.35);chime(at("end","go"),(76,79,83,88),.05);add(mus,drum(.7,40),D-.25,1)
for x in(me,dr,go,la,en):whoosh(x-.35,1.0,.11)
finish()
