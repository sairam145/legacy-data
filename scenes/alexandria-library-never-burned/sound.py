from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
re_,pl,fi,fa,wi,so,sc,en=[S0(k) for k in("real","plays","fire","fade","whatif","soph","sci","end")]
c48=at("fire","caesar");t145=at("fire","145")
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6):[add(mus,drum(g if k%4==0 else g*.55,48 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
crackle=lambda a,b,d,g:taps(a,b,d,g,1500,7000)
# hook: the fire in the harbor, low and tense
pad([38,45,50,53],0,re_,.5,900);add(mus,drum(1.0,40),0.02,1);add(mus,drum(.8,40),at("hook","burned"),1);crackle(0,re_,22,.07);taps(0,re_,6,.06,150,600);whoosh(re_-.5,1.2,.18)
# the founding: bright harbor, porters, a warm ostinato
pad([45,52,57,61,64],re_,pl,.42,1800);ostinato(re_,pl,[57,61,64,69],.08,.4);waves(re_,pl,.06);steps(re_+.3,pl);taps(at("real","ships")-.5,pl,5,.04,300,900);chime(at("real","285"),(76,81,85,88),.05)
# the official copies: quiet hall, a glint
pad([41,48,53,57,60],pl,fi,.4,1500);ostinato(pl,fi,[53,57,60,65],.06,.5);chime(at("plays","official"),(81,85,88,93),.05);chime(at("plays","originals"),(76,79,83,88),.04)
# no single fire: tension builds, scholars' footsteps leaving, then Caesar's fire
pad([40,47,52,55],fi,c48,.45,1100);beat(fi+.6,c48,.32,.5,(0,4));taps(t145,c48+.5,9,.05,250,800)
pad([36,43,48,51],c48,fa,.55,800);beat(c48,fa,.5,.45,(0,2,4,5,6));add(mus,drum(1.1,36),at("fire","48"),1);crackle(c48,fa+.6,26,.08);taps(c48,fa,5,.06,120,500);whoosh(c48-.4,1.4,.2)
# the slow decline: thin, empty, a few falling scrolls
pad([45,52,55],fa,wi,.32,700);taps(at("fade","scrolls"),wi,3,.04,400,1000)
# the one change: a chime and a rising, hopeful theme
chime(wi+.1,(74,78,81,86),.07);chime(at("whatif","stopped"),(81,86,90,93),.06);whoosh(wi-.2,1.6,.2)
pad([43,50,55,59,62],wi,so,.45,2000);ostinato(wi+.4,so,[62,67,71,74],.07,.3)
# Sophocles: the shelf of plays
pad([45,52,57,60,64],so,sc,.45,1900);ostinato(so,sc,[57,60,64,69],.07,.3);chime(at("soph","seven"),(69,72,76),.04);chime(at("soph","rest"),(81,84,88,93),.05);beat(so,sc,.28,.6,(0,4))
# science: the steam toy hisses in short bursts, a question
pad([41,48,53,57,62],sc,en,.42,1600);taps(sc,en,10,.03,3000,8000);ostinato(sc,en,[53,57,62,65],.06,.4)
# the question, and back to the fire
pad([45,52,57,61,64],en,D,.48,2000);ostinato(en,D-1,[57,61,64,69],.07,.35);chime(at("end","save"),(76,81,85,88),.05);steps(en,D-.4);crackle(D-.9,D,20,.05)
for x in(re_,pl,fi,fa,so,sc,en):whoosh(x-.35,1.0,.12)
finish()
