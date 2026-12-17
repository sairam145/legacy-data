from soundkit import *
Ls={L["id"]:L for L in T["lines"]}
A=lambda l,w,k=0:[x[1] for x in Ls[l]["words"] if x[0].lower().strip("“\"'").startswith(w)][k]
st=lambda l:Ls[l]["start"];en=lambda l:Ls[l]["end"]
# ---------- helpers ----------
def tone(m,d,g=1,harm=((1,1),(2,.45),(3,.3),(4,.18),(5,.1)),vib=0,at_=.06,rel=.12):
    q=np.arange(int(d*SR))/SR;fr=f(m);ph=2*np.pi*fr*q+vib*np.sin(2*np.pi*5.4*q)*np.clip(q/.3,0,1);e=np.clip(q/at_,0,1)*np.clip((d-q)/rel,0,1);return g*e*sum(a*np.sin(h*ph) for h,a in harm)
def violin(a,notes,g,pan=0,tr=0):
    u=a
    for m,d in notes:
        if m:add(mus,lp(tone(m+tr,d*1.06,1,((1,1),(2,.7),(3,.5),(4,.36),(5,.25),(6,.16),(7,.1)),.5,.07,.1),5200),u,g,pan)
        u+=d
    return u
def piano(a,m,g=.1,d=2.6):
    q=np.arange(int(d*SR))/SR;add(mus,sum(np.sin(2*np.pi*f(m)*h*q*(1+.0004*h*h))/h**1.5*np.exp(-q*(1.3+.5*h)) for h in range(1,7))*np.clip(q/.004,0,1),a,g,rng.uniform(-.35,.35))
def keys(a,b,chords,step,g=.09):
    k=0;u=a
    while u<b:
        c=chords[int((u-a)/(b-a)*len(chords))%len(chords)];piano(u,c[[0,2,1,3][k%4]%len(c)]+(12 if k%8>3 else 0),g);k+=1;u+=step
def bell(a,g=.3,m=79):
    q=np.arange(int(2.2*SR))/SR;add(fx,sum(w*np.sin(2*np.pi*f(m)*r*q)*np.exp(-q*k) for r,w,k in((1,1,2),(2.01,.6,3),(2.76,.5,4),(5.4,.3,8),(8.9,.2,14)))*np.clip(q/.002,0,1),a,g)
def horn(a,d,g=.3):
    q=np.arange(int(d*SR))/SR;e=np.clip(q/.25,0,1)*np.clip((d-q)/.5,0,1);add(fx,lp(sum(np.sin(2*np.pi*fr*h*q+.2*np.sin(2*np.pi*3*q))/h for fr in(98,123.5,147) for h in range(1,7)),1400)*e*.3,a,g)
M={"C":"-.-.","Q":"--.-","D":"-..","S":"...","O":"---","T":"-","I":"..","A":".-","N":"-.","E":"."}
def morse(a,txt,g=.07,u=.062,fr=620):
    p=a
    for ch in txt:
        if ch==" ":p+=u*4;continue
        for s in M[ch]:
            d=u*(3 if s=="-" else 1);q=np.arange(int(d*SR))/SR;e=np.clip(q/.004,0,1)*np.clip((d-q)/.004,0,1);add(fx,(np.sin(2*np.pi*fr*q)+.35*np.sin(2*np.pi*fr*2*q)+.2*np.sign(np.sin(2*np.pi*120*q))*np.sin(2*np.pi*fr*q))*e,p,g,.25);p+=d+u
        p+=u*2
    return p
def boom(a,g=1,f0=44,d=2.4):
    q=np.arange(int(d*SR))/SR;add(fx,np.sin(2*np.pi*(f0*q+18*(1-np.exp(-q*14))/14*1.6))*np.exp(-q*2.4)+.5*lp(rng.normal(size=len(q)),420)*np.exp(-q*3.2),a,g)
def crack(a,g=.6):
    q=np.arange(int(.5*SR))/SR;add(fx,bp(rng.normal(size=len(q)),300,3800)*np.exp(-q*22)+.6*np.sin(2*np.pi*95*q)*np.exp(-q*12),a,g,rng.uniform(-.6,.6))
def scrape(a,d,g):
    u=0
    while u<d:
        n_=int(rng.uniform(.08,.3)*SR);q=np.arange(n_)/SR;f0=rng.uniform(140,900);add(fx,(bp(rng.normal(size=n_),f0*.7,f0*1.6)+.4*np.sin(2*np.pi*f0*.5*q+5*np.sin(2*np.pi*17*q)))*np.sin(np.pi*q*SR/n_),a+u,g*np.sin(np.pi*min(1,(u+.2)/(d+.3)))**.6*rng.uniform(.4,1),rng.uniform(-.9,-.1));u+=rng.exponential(.035)
def gush(a,d,g,lo=220,hi=1400):
    u=0
    while u<d:
        n_=int(rng.uniform(.05,.17)*SR);q=np.arange(n_)/SR;f0=rng.uniform(lo,hi);add(fx,bp(rng.normal(size=n_),f0*.7,f0*1.5)*np.sin(np.pi*q*SR/n_),a+u,g*np.sin(np.pi*min(1,(u+.25)/(d+.5)))**.5*rng.uniform(.3,1),rng.uniform(-.8,.8));u+=rng.exponential(.016)
def cheer(a,d,g):
    u=0
    while u<d:
        n_=int(rng.uniform(.18,.45)*SR);q=np.arange(n_)/SR;f0=rng.uniform(170,430);v=sum(np.sin(2*np.pi*f0*k*(1+.04*np.sin(q*9))*q+k)/(1+abs(f0*k-750)/260) for k in range(1,8));add(fx,lp(v*np.sin(np.pi*q*SR/n_)**1.3,2300),a+u,g*np.sin(np.pi*min(1,(u+.1)/(d+.2)))*rng.uniform(.3,1),rng.uniform(-.9,.9));u+=rng.exponential(.02)
def creak(a,g=.12):
    d=rng.uniform(.7,1.5);q=np.arange(int(d*SR))/SR;f0=rng.uniform(70,150);fr=f0*(1+.5*q/d+.06*np.sin(2*np.pi*7*q));add(fx,lp(np.sin(2*np.pi*np.cumsum(fr)/SR)+.5*np.sign(np.sin(2*np.pi*np.cumsum(fr*1.5)/SR)),1100)*np.sin(np.pi*q/d)**2,a,g,rng.uniform(-.6,.6))
def pulse(a,b,g=.5,bt=.6,pat=(0,3,4,6)):
    k=0
    while a+k*bt<b:
        if k%8 in pat:add(mus,drum(g if k%4==0 else g*.55,46 if k%4==0 else 62),a+k*bt,1,.18 if k%2 else -.18)
        k+=1
def heart(a,b,g=.5,bt=1.0):
    u=a
    while u<b:add(mus,drum(g,42),u);add(mus,drum(g*.6,42),u+.24);u+=bt
def tick(a,b,g=.05):
    u=a;k=0
    while u<b:
        q=np.arange(int(.05*SR))/SR;add(fx,np.sin(2*np.pi*(2300 if k%2 else 1900)*q)*np.exp(-q*130),u,g,.2);u+=.5;k+=1
def P(a,b,ch,g,cut):  # long pads are split so the harmony keeps moving
    k=max(1,round((b-a)/11));s=(b-a)/k
    for i in range(k):pad(ch[i%len(ch)],a+i*s,a+(i+1)*s,g,cut)
Dm=[38,45,50,53,57,62];Bb=[34,41,46,50,53,58];Gm=[31,43,50,55,58,62];Am=[33,45,52,57,60,64];F_=[41,48,53,57,60,65];C_=[36,48,52,55,60,64];A7=[33,45,49,52,55,61];G_=[43,47,50,55,59,62];D_M=[38,45,50,54,57,62]
# ---------- music, part by part ----------
P(0,st("a3"),[Dm,Bb],.55,1100);P(st("a3"),st("b1"),[F_],.55,1700)
P(st("b1"),st("b3b"),[F_,C_,Dm,Bb,F_],.42,1900);P(st("b3b"),st("b4"),[Bb],.42,1700);P(st("b4"),st("d1"),[Gm,Am],.38,1300)
ostinato(st("b1"),en("b2"),[65,69,72,77],.06);ostinato(st("b4"),st("d1"),[62,67,70,74],.05)
P(st("d1"),st("d3"),[Gm,Bb],.4,1200);P(st("d3"),st("e1"),[Dm,Am,Dm],.36,850)
P(st("e1"),st("e2"),[Dm],.42,800);P(st("e2"),A("e4","11:40"),[Dm,A7],.55,1500);P(A("e4","11:40")+.3,st("e6"),[Bb],.36,800);P(st("e6"),st("f1"),[Gm],.42,900)
P(st("f1"),st("f3"),[Dm,Gm],.46,1200);P(st("f3"),st("g1"),[Am,Dm,Bb,A7],.42,1200);ostinato(st("f3"),en("f4"),[62,65,69,74],.07)
P(st("g1"),st("h1"),[Dm,Gm,Bb,A7],.46,1400);ostinato(st("g3"),en("g4"),[62,65,69,72],.10)
P(st("h1"),A("h2","band")-.3,[F_,Dm],.34,1200);P(A("h2","and"),st("h4"),[Dm,Gm],.36,1200);P(st("h4"),st("h6b"),[Bb,Gm,Dm],.42,1300);P(st("h6b"),st("h7"),[F_,Bb],.40,1500);P(st("h7"),st("i1"),[Gm,A7],.5,1400)
P(st("i1"),st("i2"),[Dm,Bb],.6,1700);P(st("i3"),A("i3","steel"),[A7],.55,1200);P(A("i3","steel"),st("i5"),[Dm,Gm],.62,1700);P(st("i5"),en("i5"),[Bb],.5,1100)
P(st("i5b"),st("j1"),[Dm],.26,600);P(st("j1"),st("j3"),[Gm,Dm,Bb],.30,800);P(st("j3"),st("j4b"),[Bb,F_],.46,1700);P(st("j4b"),st("k1"),[Gm,Dm],.36,1100)
P(st("k1"),st("k3"),[Am,Dm,Bb],.42,900);P(st("k3"),st("k4"),[F_],.4,1600);P(st("k4"),st("k5"),[Dm],.45,1300);P(st("k5"),D-.6,[Bb,F_],.5,1900)
keys(st("b3"),st("b4"),[[65,69,72,77],[64,67,72,76],[62,65,70,74]],.42,.055)
keys(st("h6b"),st("h7")-.6,[[65,69,72,76],[62,65,70,74],[60,65,69,72]],.62,.085)
keys(st("i5b"),st("j1"),[[62,65,69,74],[58,62,65,70]],1.24,.085);keys(st("j4"),st("j4b"),[[62,65,70,74]],.9,.08);keys(st("j4b"),st("k1")-.8,[[62,67,70,74],[62,65,69,74]],.8,.055)
keys(st("k5"),D-1.2,[[65,70,74,77],[65,69,72,77]],.5,.07)
# an original little waltz for the band
W=[(69,.5),(72,.5),(77,1.0),(76,.5),(74,.5),(72,1.0),(70,.5),(74,.5),(72,1.5)]
b0=A("h2","band")-.25;e1=violin(b0,W[:8],.05,.15);violin(b0,[(m-9 if m else 0,d) for m,d in W[:8]],.03,-.3)
W2=[(69,.9),(72,.6),(74,1.3),(72,.6),(70,.9),(69,1.4),(65,.8),(67,1.6)]
violin(st("i2")-.1,W2,.06,.15);violin(st("i2")-.1,[(m-12,d) for m,d in W2],.035,-.25);pad([41,48,53,57],st("i2"),en("i2"),.22,900)
violin(st("j4")+.6,[(74,1.2),(72,1.2),(70,1.4),(69,1.8)],.028,.1)
# ---------- drums and tension ----------
pulse(0,en("a1"),.55,.6);pulse(st("a3"),en("a3"),.5,.6);pulse(A("e2","he"),A("e4","11:40")-.2,.75,.42);pulse(st("f1"),en("f1"),.7,.45);pulse(st("g3"),en("g4"),.55,.45);pulse(st("h4"),en("h4"),.4,.6);pulse(st("i1"),en("i1"),.75,.5);pulse(A("i3","steel"),en("i4"),.8,.46);pulse(st("k4"),en("k4"),.4,.6)
heart(st("e1"),A("e2","he")-.3,.55);heart(st("f5"),en("f5"),.45);heart(st("h7"),en("h7"),.5);heart(st("k1")+5,en("k1"),.4)
tick(st("a3"),en("a3"),.05);tick(st("d5"),en("d5"),.045);tick(st("f5"),en("f5"),.04);tick(st("g4"),en("g4"),.05)
# ---------- effects ----------
horn(A("b1","just")-.3,2.4,.28);horn(A("b1","just")+2.5,1.2,.2);cheer(A("b1","titanic"),4.2,.028);waves(st("b1"),en("b1"),.07)
taps(A("b3","men"),en("b3"),3.2,.10,200,900);whoosh(st("b1")-.6,1.2,.2);whoosh(st("b2")-.5,1.3,.18)
for k in range(4):add(mus,drum(.8,50),A("b4","if")+k*.55)
gush(A("b4","if"),3.2,.05);morse(st("d1")+.6,"ICE ICE",.04);morse(A("d1","field"),"ICE ICE",.04);morse(A("d4","her"),"SAID ICE",.05);morse(A("d4","passenger"),"CAN I AND SO IT IS AND NO",.035,.05,700)
add(fx,stone(.5),A("d5","switches")+.28);waves(st("d3"),en("d3"),.045);waves(A("d2","but"),en("d2"),.06)
for k in range(3):bell(A("e2","rings")+.05+k*.42,.34)
for k in range(4):bell(A("e3","engines")-.1+k*.2,.13,86)
H=A("e4","11:40");boom(H,1.1,40);scrape(H,7.2,.30);[crack(H+rng.uniform(0,5),.25) for _ in range(12)];[add(fx,stone(.4),H+rng.uniform(.5,6),1,-.5) for _ in range(9)]
taps(A("e5","chunks"),en("e5"),2.2,.12,700,2400);gush(st("e6"),en("e6")-st("e6"),.035,160,700);[creak(st("e6")+2+k*3.1,.12) for k in range(3)]
B_=A("f1","bursts");boom(B_,1.0,46);gush(B_,en("f1")-B_+1,.12);taps(st("f1"),B_,3,.10,200,900);Dr=A("f1","drops");boom(Dr+.12,1.2,38);add(fx,stone(1.1),Dr+.12)
gush(st("f2"),en("f2")-st("f2"),.03,200,800)
for w in("one","two","three","four","five"):add(mus,drum(1.0,48),A("f3",w));gush(A("f3",w)-.1,.7,.07)
gush(A("f4","when"),en("f4")-A("f4","when"),.045)
for k in range(6):add(fx,stone(.28),st("f5b")+1.0+k*.17,1,.3 if k<3 else -.3)
cq=A("g1","cqd");morse(cq-.1,"CQD",.085,.07);morse(A("g1","sos")-.05,"SOS SOS SOS",.085,.07);morse(st("g3")+.4,"CQD",.04);whoosh(A("g3","her")-.5,1.3,.2);waves(A("g3","her"),en("g4"),.08)
for k in range(8):add(fx,stone(.16),A("h1","lifeboat")+k*.45,1,-.3);creak(A("h1","lifeboat")+.3+k*.8,.05) if k%2==0 else 0
cheer(A("h2","they"),3,.012)
def rocket(a,g=.5):whoosh(a,1.3,.30*g*2);boom(a+1.3,.8*g*1.6,52,1.8);taps(a+1.4,a+3,16,.07*g*2,1500,4200)
rocket(st("h3")-.2,.55);rocket(st("h3")+4.4,.3) if A("h3","on",1)>st("h3")+4.4 else 0
add(fx,lp(boom.__defaults__ and drum(.5,50),300),A("h3","on",1)+1.2,.5)
for k in range(7):creak(st("h4")+.8+k*1.5,.10)
gush(A("h5","third"),3.2,.05);taps(st("h6"),A("h6","not"),4.2,.11,110,420)
for k in range(5):creak(st("h7")+.6+k*2,.13)
gush(st("i1"),4.5,.10);[creak(st("i1")+.5+k*1.2,.16) for k in range(7)];Fn=A("i1","funnel");[crack(Fn+rng.uniform(0,.9),.6) for _ in range(5)];boom(Fn+2.0,1.5,38,3);gush(Fn+2.0,3.2,.2)
bl=A("i3","blink");add(fx,stone(.7),bl);add(fx,stone(.9),A("i3","go")+.05);Br=A("i3","steel");[crack(Br-.2+rng.uniform(0,2.6),.9) for _ in range(16)];boom(Br,1.7,36,3.4);boom(Br+1.1,1.2,42,3);boom(Br+2.6,1.3,38,3);gush(Br+2.2,5,.16);[creak(Br+k*.9,.22) for k in range(10)]
gush(A("i5","slides")-.4,5.2,.17);boom(A("i5","sea")-.2,.8,34,3.4)
waves(st("i5b")+1,en("j2"),.035);waves(st("j3"),en("j4"),.06);horn(A("j3","carpathia")+.2,2.0,.10)
for k in range(3):taps(st("j2")+5+k*2.4,st("j2")+5.5+k*2.4,10,.06,300,900)
taps(A("j4b","three"),en("j4b"),34,.030,1200,3600);cheer(A("j4b","thousands"),3.2,.010)
def ping(a,g=.12):
    q=np.arange(int(2.4*SR))/SR;add(fx,np.sin(2*np.pi*1150*q)*np.exp(-q*2.4)*np.clip(q/.005,0,1),a,g)
whoosh(A("k1","then")-.7,1.8,.26);ping(A("k1","french"));ping(A("k1","camera"));ping(A("k1","dark"),.08);boom(A("k1","boiler")-.1,.7,40);boom(A("k2","bow")-.1,.8,38);[creak(st("k2")+2+k*3,.08) for k in range(4)]
morse(A("k3","radios"),"SOS",.045);morse(A("k4","warning"),"ICE",.05);waves(st("k5"),D-1,.07);whoosh(st("k5")-.6,1.4,.2)
for l in("d1","e1","f1","g1","h1","i1","j1","k1"):whoosh(st(l)-.75,1.2,.16)
for l,w in(("a2","2,200"),("b4","remember"),("b5","1,178"),("e6","12"),("f3","five"),("h7","last"),("j4","705")):chime(A(l,w),g=.035) if l in("a2","b5","j4") else add(mus,drum(.9,44),A(l,w))
chime(A("k5","subscribe"));finish()
