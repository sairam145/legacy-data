from soundkit import *
def morse(a,txt,g=.07,u=.062,fr=620):
    M={"C":"-.-.","Q":"--.-","D":"-..","S":"...","O":"---","I":"..","E":".","N":"-.","A":".-","T":"-"}
    p=a
    for ch in txt:
        if ch==" ":p+=u*4;continue
        for s in M[ch]:
            d=u*(3 if s=="-" else 1);q=np.arange(int(d*SR))/SR;e=np.clip(q/.004,0,1)*np.clip((d-q)/.004,0,1);add(fx,(np.sin(2*np.pi*fr*q)+.35*np.sin(2*np.pi*fr*2*q))*e,p,g,.25);p+=d+u
        p+=u*2
    return p
def boom(a,g=1,f0=44,d=2.4):
    q=np.arange(int(d*SR))/SR;add(fx,np.sin(2*np.pi*(f0*q+18*(1-np.exp(-q*14))/14*1.6))*np.exp(-q*2.4)+.5*lp(rng.normal(size=len(q)),420)*np.exp(-q*3.2),a,g)
def scrape(a,d,g):
    u=0
    while u<d:
        n_=int(rng.uniform(.08,.3)*SR);q=np.arange(n_)/SR;f0=rng.uniform(140,900);add(fx,(bp(rng.normal(size=n_),f0*.7,f0*1.6)+.4*np.sin(2*np.pi*f0*.5*q+5*np.sin(2*np.pi*17*q)))*np.sin(np.pi*q*SR/n_),a+u,g*np.sin(np.pi*min(1,(u+.2)/(d+.3)))**.6*rng.uniform(.4,1),rng.uniform(-.9,-.1));u+=rng.exponential(.035)
def gush(a,d,g,lo=220,hi=1400):
    u=0
    while u<d:
        n_=int(rng.uniform(.05,.17)*SR);q=np.arange(n_)/SR;f0=rng.uniform(lo,hi);add(fx,bp(rng.normal(size=n_),f0*.7,f0*1.5)*np.sin(np.pi*q*SR/n_),a+u,g*np.sin(np.pi*min(1,(u+.25)/(d+.5)))**.5*rng.uniform(.3,1),rng.uniform(-.8,.8));u+=rng.exponential(.016)
def rocket(a,g=.5):whoosh(a,1.3,.5*g);boom(a+1.3,.9*g,52,1.8);taps(a+1.4,a+3,16,.12*g,1500,4200)
def bell(a,g=.3,m=79):
    q=np.arange(int(2.2*SR))/SR;add(fx,sum(w*np.sin(2*np.pi*f(m)*r*q)*np.exp(-q*k) for r,w,k in((1,1,2),(2.01,.6,3),(2.76,.5,4),(5.4,.3,8))),a,g)
def pulse(a,b,g=.5,bt=.5):
    k=0
    while a+k*bt<b:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.55,46 if k%4==0 else 62),a+k*bt,1,.18 if k%2 else -.18)
        k+=1

Dm=[38,45,50,53,57];Bb=[34,41,46,50,53];Gm=[31,43,50,55,58];A7=[33,45,49,52,55];F_=[41,48,53,57,60]
st=lambda l:L_[l]
L_={x["id"]:x["start"] for x in T["lines"]}
pad(Dm,0,st("cali"),.55,1100);pad(Bb,st("cali"),st("warn"),.42,900);pad(Gm,st("warn"),st("off"),.42,1100);pad(A7,st("off"),at("off","five"),.45,1000);pad(Dm,at("off","five"),st("sos"),.55,1500)
pad(Gm,st("sos"),st("rock"),.45,1200);pad(Bb,st("rock"),st("end"),.55,1600);pad(F_,st("end"),D,.5,1700)
ostinato(st("sos"),st("end"),[62,65,69,72],.09);pulse(0,st("cali")-.3,.5);pulse(at("off","five"),st("sos"),.75,.42);pulse(st("rock"),st("end"),.5)
rocket(.6,.6);rocket(at("hook","another")+.2,.3)
waves(st("cali"),st("warn"),.06);morse(at("warn","calls"),"ICE ICE",.06);morse(at("warn","operator")-.2,"DONE",.05,.05,720)
add(fx,stone(.6),at("off","switches")+.35);hit=at("off","hits");bell(at("off","five"),.25);bell(at("off","five")+.4,.25);boom(hit,1.0,40);scrape(hit,3.6,.30)
morse(st("sos"),"CQD CQD SOS",.08,.065)
for x in (at("rock","eight"),at("rock","they")):rocket(x-1.2,.25)
waves(st("end"),D,.07);chime(at("end","would"));finish()