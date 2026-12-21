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
# ---------- music ----------
P(0,st("a3"),[Dm,Bb],.5,1100);P(st("a3"),st("b1"),[F_],.55,1700)
P(st("b1"),st("c1"),[F_,C_,Dm,Bb],.4,1800);ostinato(st("b1"),en("b2b"),[65,69,72,77],.05)
P(st("c1"),st("c3"),[Dm,Gm],.42,1000);P(st("c3"),st("d1"),[Dm,A7,Gm,A7],.5,1400);ostinato(st("c5"),en("c6"),[62,65,69,72],.09)
P(st("d1"),st("e1"),[Dm,Gm,Bb,A7],.5,1500);ostinato(st("d2"),en("d6"),[62,65,69,74],.10)
P(st("e1"),st("e6"),[Gm,Dm,Bb],.42,1300);P(st("e6"),st("f1"),[Dm],.3,600)
P(st("f1"),st("g1"),[Dm,A7,Gm],.52,1500);ostinato(st("f1"),en("f4"),[62,65,69,72],.11)
P(st("g1"),st("g3"),[Gm],.4,900);P(st("g3"),st("h1"),[F_,Bb,F_,C_],.48,1900)
P(st("h1"),st("i1"),[Dm,Gm,Bb],.32,1000);keys(st("h1"),st("i1")-.5,[[62,65,69,74],[58,62,65,70]],1.1,.07)
P(st("i1"),st("j1"),[Gm,Dm],.38,1100);P(st("j1"),st("k1"),[F_,Bb,C_],.42,1700);keys(st("j1"),st("j3"),[[65,69,72,77],[65,70,74,77]],.6,.06)
P(st("k1"),D-.6,[Dm,Bb,F_],.5,1800);keys(st("k3"),D-1.2,[[65,70,74,77],[65,69,72,77]],.5,.07)
pulse(0,en("a2"),.5,.6);pulse(st("d3"),en("d4"),.75,.42);pulse(st("d6"),en("d6"),.5,.5);pulse(st("f1"),en("f2"),.7,.45);pulse(st("k1"),en("k1"),.4,.6)
heart(st("c3"),en("c4"),.5);heart(st("e6"),en("e6")+1,.45);tick(st("a3"),en("a3"),.05);tick(st("d1"),en("d1"),.045)
# ---------- effects ----------
waves(0,en("a1"),.05);morse(A("a2","headphones")-.3,"CQD",.04);horn(A("b2","leaves"),2.2,.24);waves(st("b1"),en("b3"),.06)
morse(A("c2","so")+.4,"CQD",.05,.05,700);morse(A("c3","come")-.1,"CQD CQD SOS",.085,.065);taps(A("c3b","scribbles"),A("c3b","scribbles")+1.6,9,.05,1500,3200)
steps(A("c5","runs"),A("c5","rostron"),.10) if "steps" in dir() else None
add(fx,stone(.6),A("c5","without")+.2)
for k in range(3):add(fx,stone(.25),A("c6","turn")+.6+k*.3,1,-.3)
waves(A("c6","turn"),en("c6"),.08)
taps(st("d3"),en("d3"),3.6,.12,200,900);[add(fx,stone(.3),A("d3","shovel")+k*.5,1,.2) for k in range(6)]
for w in("fifteen","sixteen","seventeen"):add(mus,drum(1,46),A("d4",w))
waves(st("d4"),en("d6"),.10);[creak(st("d5")+k*1.6,.08) for k in range(5)]
waves(st("e1"),en("e1"),.07);taps(st("e3"),en("e3"),2.4,.06,600,2000)
morse(A("e5","engine")-.2,"CQD",.05,.07);morse(A("e5b","cottam"),"SOS",.035,.07)
waves(st("f1"),en("f4"),.10);bell(A("f1","spot"),.25);bell(A("f1","spot")+.4,.25);whoosh(A("f1","miss")-.6,1.3,.25)
def rocket(a,g=.5):whoosh(a,1.3,.5*g);boom(a+1.3,.9*g,52,1.8);taps(a+1.4,a+3,16,.12*g,1500,4200)
for k in range(3):rocket(st("f3")+.2+k*4.6,.5)
add(fx,stone(.4),A("f4","green"));whoosh(st("g1")-.6,1.2,.18)
waves(st("g1"),en("g8"),.07);[add(fx,stone(.2),st("g5")+k*.6,1,-.3) for k in range(8)]
horn(A("g7b","californian")+.3,1.8,.12);chime(A("g8","seven"),g=.04)
morse(st("h4")+.5,"SOS",.035,.06);morse(A("h4","names")+.2,"NAMES",.04,.055,700) if False else None
waves(st("i1"),en("i1b"),.06);taps(st("i2"),en("i4"),30,.03,1200,3600);horn(A("i2","tugboats"),1.6,.12);cheer(A("i4","tens")-.2,4,.02)
chime(A("j1","gold"),g=.04);chime(A("j1","silver"),g=.04)
boom(A("j3","torpedoes")+.6,1.2,40,3);boom(A("j3","torpedoes")+1.8,.9,44,2.6);boom(A("j3","torpedoes")+3,.8,42,2.6);ping=lambda a,g=.1:add(fx,np.sin(2*np.pi*1150*np.arange(int(2.2*SR))/SR)*np.exp(-np.arange(int(2.2*SR))/SR*2.4),a,g)
ping(st("j4")+.3);ping(A("j4","1999"),.07);waves(st("j4b"),en("j4b"),.06);waves(st("k3"),D-1,.07)
for l in("b1","c1","d1","e1","f1","g1","h1","i1","j1"):whoosh(st(l)-.75,1.2,.16)
chime(A("k3","subscribe"));finish()
