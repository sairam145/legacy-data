from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
pl,dg,lo,ro,fi,de,wa,en=[S0(i) for i in("place","dig","lower","roman","fire","depth","water","end")]
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=50:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+14),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: the whole cutaway, a deep hit and a bell-like chime
pad([40,47,52,56,59],0,pl,.5,1400);add(mus,drum(1.2,38),.05,1);chime(at("hook","another"),(76,79,83,88),.05)
# the upper church: warm, bright, walking pulse, footsteps, bell on 1108
pad([45,52,57,61,64],pl,dg,.45,2000);ostinato(pl,dg,[57,61,64,69],.055,.5);steps(pl,dg,.05)
chime(at("place","colosseum"),(81,84,88),.04);add(mus,drum(1.0,40),at("place","1108"),1);chime(at("place","1108"),(69,76,81),.06)
# the dig: separate shovel knocks, a low beat
pad([41,48,53,56,60],dg,lo,.42,1500);beat(dg,lo,.36,.5,(0,4,6))
u=at("dig","dug")
while u<at("dig","rubble")+.6:taps(u,u+.06,30,.08,150,800);u+=.75
add(fx,stone(.45),at("dig","rubble"),1)
# the lower church: older, echoing, sparse chimes
pad([38,45,50,53,57],lo,ro,.5,1100);add(mus,drum(1.0,36),at("lower","392"),1);chime(at("lower","392"),(62,69,74),.055);chime(at("lower","debated"),(60,63,67),.04)
# Roman rooms and the temple: minor, mysterious, slow drum
pad([36,43,48,51,55],ro,fi,.5,1000);beat(ro,fi,.4,.6,(0,4));add(mus,drum(1.1,34),at("roman","200"),1);chime(at("roman","mithras"),(63,67,70,75),.05)
for k in range(10):chime(at("roman","hidden")+k*.32,(87+(k*3)%7,),.01)
# the fire: crackles as many small dry snaps
pad([35,42,47,50],fi,de,.48,850);taps(fi,de-.2,9,.05,1800,6000);taps(fi,de-.2,4,.06,300,900);add(mus,drum(1.25,33),at("fire","64"),1)
# depth: whoosh up and out, ticks down the ruler, hit on twenty
pad([40,47,52,55,59],de,wa,.5,1700);whoosh(de-.3,2.2,.22);ostinato(de,wa,[52,55,59,64],.05,.42)
a,b=at("depth","from"),at("depth","20")
for i in range(21):q=np.arange(int(.05*SR))/SR;add(fx,np.sin(2*np.pi*f(88-i%9)*q)*np.exp(-q*60),a+(b-a)*i/20,.045,(-1)**i*.4)
add(mus,drum(1.2,36),b,1);add(fx,stone(.3),at("depth","rubble"),1)
# water: dark and quiet, the stream as many tiny separate drops and trickles
pad([33,40,45,48,52],wa,en,.42,700);taps(wa,en+.6,22,.035,1400,5200);taps(wa,en+.6,14,.04,350,1100)
for k in range(14):chime(at("water","water")+k*.27,(84+(k*5)%9,),.012)
# end: back up into the light, open chord
pad([45,52,57,61,64,69],en,D,.5,2100);ostinato(en,D,[57,61,64,69],.05,.5);add(mus,drum(1.0,40),at("end","newest"),1);chime(at("end","layer"),(76,81,85,88),.055)
for x in(pl,dg,lo,ro,fi,de,wa,en):whoosh(x-.35,1.0,.12)
finish()
