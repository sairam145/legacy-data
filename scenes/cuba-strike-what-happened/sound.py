from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
cr,po,dr,us,cu,ti,tw,en=(S0(k) for k in ("cross","port","drones","us","cuba","ties","two","end"))
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6),f0=46:[add(mus,drum(g if k%4==0 else g*.5,f0 if k%4==0 else f0+12),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: low hit, dark minor chord, distant gulls as high taps, small waves on the quay
add(mus,drum(1.2,34),.02,1);pad([38,45,48,53],0,cr,.5,900);waves(0,cr,.05);taps(0,cr,3,.02,2500,6000);chime(at("hook","struck"),(62,65,69),.04)
# the crossing: whoosh up, rising pulse while the counter climbs
whoosh(cr-.6,2.2,.26);pad([41,48,53,56],cr,po,.45,1500);ostinato(cr,po,[53,56,60,65],.07,.25);add(mus,drum(1,38),at("cross","90"),1);chime(at("cross","90"),(72,75,79),.05)
# the port: descending in, steady low beat
whoosh(po-.4,1.8,.2);pad([36,43,48,51],po,dr,.5,1100);beat(po,dr,.35,.5,(0,4))
# the drones: tense ticks, a hit on "destroyed", crackles as separate small sounds
pad([37,44,49,52],dr,us,.5,1300);ostinato(dr,us,[49,52,56,61],.06,.25);d0=at("drones","destroyed");add(mus,drum(1.1,32),d0,1);add(fx,stone(.5),d0+.05,1);taps(d0,us,10,.03,700,3000)
# what Washington says: firmer, brighter, a steady march
pad([41,48,53,57],us,cu,.42,1800);beat(us,cu,.32,.5,(0,2,4,6),50);chime(at("us","success"),(77,81,84),.04)
# what Havana says: change of key, softer, waves again
whoosh(cu-.5,1.6,.18);pad([39,46,51,54],cu,ti,.45,1300);waves(cu,ti,.04);ostinato(cu,ti,[51,54,58,63],.05,.5)
# ties cut: sparse and low
pad([34,41,46,49],ti,tw,.5,800);add(mus,drum(1.1,33),at("ties","cutting"),1);chime(at("ties","diplomatic"),(58,61,65),.04)
# two versions: two alternating figures
pad([38,45,50,53],tw,en,.45,1400);ostinato(tw,at("two","or"),[50,53,57,62],.06,.5);ostinato(at("two","or"),en,[49,53,56,61],.06,.5)
# the end: wide, open, back over the sea
whoosh(en-.5,2.4,.22);pad([38,45,50,54,57,62],en,D,.45,1700);waves(en,D,.04);chime(at("end","crossed"),(74,78,81,86),.05)
finish()
