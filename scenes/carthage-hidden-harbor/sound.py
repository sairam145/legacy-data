from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
ga=S0("gate");tr=S0("trade");ci=S0("circle");sh=S0("sheds");co=S0("count");isl=S0("island");tw=S0("twist");en=S0("end")
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=50:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+14),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
def oars(a,b,g=.05):   # oar strokes: soft separate splashes, two per stroke
    u=a
    while u<b:taps(u,u+.12,30,g,600,2600);u+=2*3.1416/3.2
# hook: a deep hit, a mysterious wide chord, gulls of high chimes
pad([38,45,50,53,57],0,ga,.5,1300);add(mus,drum(1.1,38),.05,1);chime(at("hook","navy"),(74,77,81,86),.045);waves(0,ga,.05)
# the sea gate: rowing pulse, waves, the chain drops in many clinks
pad([40,47,52,55,59],ga,tr,.45,1600);ostinato(ga,tr,[55,59,62,64],.06,.5);waves(ga,tr,.07);oars(ga+.5,tr,.045)
c=at("gate","chains");taps(c-.3,c+1.4,34,.07,1500,5000);add(fx,stone(.5),c+1.2,1)
# merchant harbour: busy, many small sounds of work, lighter music
pad([43,50,55,59,62],tr,ci,.42,2000);beat(tr,ci,.4,.5,(0,4,6));taps(tr,ci,9,.03,300,1300);taps(tr,ci,3,.025,2000,4500);add(mus,drum(.9,40),at("trade","double"),1)
# the circle: the big reveal
pad([38,45,50,54,57,62],ci,sh,.6,2600);whoosh(ci-.2,2.6,.24);add(mus,drum(1.2,36),at("circle","325"),1);chime(at("circle","325"),(74,78,81,86,90),.055)
# the sheds: stately, stone colonnade, hammers in the yards
pad([41,48,53,57,60],sh,co,.45,1800);ostinato(sh,co,[60,64,65,69],.055,.5);taps(sh,co,5,.04,700,2200)
# the count: rising beat, ticks as the sheds light up
pad([40,47,52,55,59],co,isl,.5,1900);beat(co,isl,.42,.42,(0,2,4,6))
k0=co;k1=at("count","220")
for i in range(26):add(fx,np.sin(2*np.pi*f(84+i%5)*np.arange(int(.06*SR))/SR)*np.exp(-np.arange(int(.06*SR))/SR*60),k0+(k1-k0)*i/25,.05,(-1)**i*.4)
chime(k1,(76,79,83,88),.05);add(mus,drum(1,40),at("count","170"),1)
# the island: calm, high, wind as separate rustles, a far trumpet-like chime
pad([45,52,57,61,64],isl,tw,.42,2200);chime(at("island","admiral"),(69,76,81),.05);taps(isl,tw,4,.015,3000,7000);oars(isl,tw,.03)
# the twist: sudden drop, low and sparse
pad([36,43,48,51],tw,en,.5,900);add(mus,drum(1.2,34),at("twist","ten"),1);chime(at("twist","ten"),(62,65,69),.05)
# the end: fire as many crackles, then today, open and wide back to the first frame
pad([38,45,50,53,57],en,at("end","tunis")-.3,.5,1100);taps(en,at("end","tunis"),22,.04,500,3500);add(fx,stone(.6),at("end","146"),1)
pad([41,48,53,57,60,65],at("end","tunis")-.3,D,.5,1700);chime(at("end","circle"),(77,81,84,89),.05);waves(at("end","tunis"),D,.05)
for x in(ga,tr,ci,sh,co,isl,tw,en):whoosh(x-.35,1.0,.13)
finish()
