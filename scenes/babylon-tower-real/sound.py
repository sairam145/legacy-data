from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
na=S0("name");ba=S0("base");st=S0("stairs");sg=S0("stages");tp=S0("top");he=S0("height");tw=S0("twist");en=S0("end")
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=48:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+12),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: deep hit and a wide, ancient-sounding chord (minor with a raised step), crowd murmur as tiny taps
pad([38,45,50,51,57],0,na,.5,1200);add(mus,drum(1.1,36),.05,1);chime(at("hook","real"),(74,75,79,86),.045);taps(0,na,6,.02,400,1400);steps(.3,na-.2,.07)
# the name: the city opens up, a slow pulse
pad([41,48,53,54,60],na,ba,.45,1700);ostinato(na,ba,[53,54,57,60],.05,.5);whoosh(na-.3,2.4,.2);chime(at("name","etemenanki"),(77,78,82,89),.05)
# the base: heavy, close to the bricks, masons' hammers as separate taps
pad([36,43,48,49,55],ba,st,.5,1100);beat(ba,st,.45,.6,(0,4));add(mus,drum(1,38),at("base","91"),1);taps(at("base","inside"),st,7,.045,600,2400);add(fx,stone(.5),at("base","mud"),1)
# the stairway: climbing, the traveler's footsteps, a rising line
pad([43,50,55,56,62],st,sg,.45,2100);ostinato(st,tp,[55,56,60,62,67],.06,.42);steps(st,sg+1,.09)
# the stages: each stage lights with a chime, rising
pad([45,52,57,58,64],sg,tp,.48,2500)
for k in range(6):chime(sg+.05+k*.5,(72+k*2,79+k*2),.035)
# the top: hushed and warm inside the temple, a far gust as separate rustles
pad([40,47,52,55,59],tp,he,.4,1500);taps(tp,he,4,.012,3000,7000);chime(at("top","couch"),(76,79,83),.04);chime(at("top","golden"),(83,86,91),.04)
# the height: big reveal at 91
pad([38,45,50,54,57,62],he,tw,.55,2600);whoosh(he-.2,2.4,.22);add(mus,drum(1.2,34),at("height","91"),1);chime(at("height","91"),(74,78,81,86,90),.055);beat(at("height","91")+.5,tw,.35,.5,(0,4,6))
# the twist: an army, drums marching, then stones falling as many separate hits
pad([36,43,48,51],tw,en,.5,1000);beat(tw,en,.55,.42,(0,2,4,6),42);taps(tw,at("twist","tear"),10,.03,250,900)
for k in range(7):a=at("twist","tear")-.1+k*.5;add(fx,stone(.55),a+.3,1,(-1)**k*.3);taps(a,a+.9,26,.05,150,1500)
add(mus,drum(1.2,32),at("twist","died"),1)
# the end: empty, open, wind as rustles; then the tower rises again in a bright chord back to the start
pad([41,48,53,56,60],en,at("end","stand"),.42,1300);taps(en,D,3,.01,2500,6000);steps(en,at("end","stand"),.06)
pad([38,45,50,51,57,62],at("end","stand")-.2,D,.5,2200);chime(at("end","rising"),(74,75,79,86,91),.05);whoosh(at("end","picture"),1.8,.16)
for x in(na,ba,st,sg,tp,he,tw,en):whoosh(x-.35,1.0,.12)
finish()
