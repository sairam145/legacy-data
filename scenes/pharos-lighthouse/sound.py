from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
ba,sq,up,tp,mi,na,fa,en=[S0(k) for k in("base","square","upper","top","mirror","name","fall","end")]
beat=lambda x,y,g,bt=.5,pat=(0,3,4,6):[add(mus,drum(g if k%4==0 else g*.55,48 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: wide and bright, the sea at the pier
pad([45,52,57,61,64],0,ba,.45,1800);chime(.1,(81,85,88,93),.05);chime(at("hook","lighthouse"),(76,81,85,88),.05);waves(0,ba+1,.07);beat(0,ba,.35,.6,(0,4))
# the city and the island: warm ostinato
pad([41,48,53,57,60],ba,sq,.45,1600);ostinato(ba,sq,[57,60,65,69],.08,.4);waves(ba,sq,.05)
# the ramp: hooves and feet, steady pulse
pad([43,50,55,59,62],sq,up,.42,1500);ostinato(sq,up,[55,59,62,67],.07,.32);beat(sq,up,.3,.4,(0,4));taps(sq,up,7,.05,400,1100);steps(at("square","first"),up)
# climbing: rising chords, a rush of air
pad([45,52,57,60,64],up,tp,.45,2000);ostinato(up,tp,[64,67,72,76],.07,.25);whoosh(at("upper","eight")-.3,1.2,.16);whoosh(at("upper","round")-.3,1.1,.16)
taps(at("upper","fire"),tp,14,.04,2500,7000)
# the top: open and big
pad([38,45,50,54,57,62],tp,mi,.55,2600);chime(at("top","100"),(74,78,81,86),.06);chime(at("top","kilometres"),(81,86,88,93),.04);taps(tp,mi,12,.035,2500,7000)
# the mirror legend: tension, then let go
pad([40,47,52,55,59],mi,na,.5,1100);beat(at("mirror","set")-1,at("mirror","almost"),.5,.35,(0,2,3,5,6));whoosh(at("mirror","set")-.3,1.4,.22)
taps(at("mirror","ships"),at("mirror","almost")+.6,26,.06,1500,6000);add(mus,drum(.9,40),at("mirror","fire"),1);chime(at("mirror","legend"),(69,72,76),.04)
# the name: quiet, chisel, plaster falling
pad([45,52,57,60,64],na,fa,.38,1300);taps(at("name","carved"),at("name","stone")+.4,10,.09,2500,5500);taps(at("name","hid"),at("name","plaster")+.3,8,.03,600,1400)
taps(at("name","wrote"),at("name","top"),5,.03,900,2000);taps(at("name","fell")-.1,at("name","away")+1.6,30,.07,700,3500);chime(at("name","stayed"),(76,79,83,88),.05)
# the fall: low drums and many falling stones
pad([33,40,45,48],fa,en,.55,700);beat(fa,en,.45,.4,(0,2,4,5,6))
for k in range(26):add(fx,stone(.7*rng.uniform(.4,1)),at("fall","earthquakes")+k*.09+rng.uniform(0,.05),1,rng.uniform(-.7,.7))
add(mus,drum(1.1,36),at("fall","down"),1);taps(at("fall","earthquakes"),en+1,20,.06,150,900)
# the fort, and the name that lives on
pad([41,48,53,57,60],en,at("end","but"),.45,1500);for_=at("end","fort");[add(fx,stone(.35),for_+k*.2,1,(-1)**k*.4) for k in range(6)]
pad([45,52,57,61,64,69],at("end","but")-.2,D,.55,2400);ostinato(at("end","but"),D-1,[64,69,73,76],.07,.3);chime(at("end","faro"),(81,85,88,93),.06);chime(at("end","phare"),(76,81,85,88),.05);waves(at("end","today"),D,.06)
for x in(ba,sq,at("square","it"),up,tp,mi,na,fa,en):whoosh(x-.35,1.0,.13)
finish()
