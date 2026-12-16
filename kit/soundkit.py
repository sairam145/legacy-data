"""Sound library. A scene's sound.py starts with: from soundkit import *  ... and ends with: finish()"""
import numpy as np,json,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt,fftconvolve
SR=48000;T=json.load(open("timing.json"));D=T["duration"]+.4;n=int(D*SR);t=np.arange(n)/SR;rng=np.random.default_rng(4)
at=lambda l,w:next(x[1] for L in T["lines"] if L["id"]==l for x in L["words"] if x[0].lower().startswith(w))
f=lambda m:440*2**((m-69)/12)
lp=lambda x,c,o=2:sosfilt(butter(o,c,"low",fs=SR,output="sos"),x);hp=lambda x,c:sosfilt(butter(2,c,"high",fs=SR,output="sos"),x);bp=lambda x,a,b:sosfilt(butter(2,[a,b],"band",fs=SR,output="sos"),x)
mus=np.zeros((2,n));fx=np.zeros((2,n))
def add(b,x,at_,g=1,pan=0):
    i=int(at_*SR)
    if i<0 or i>=n:return
    x=x[:n-i];b[0,i:i+len(x)]+=x*g*(1-max(0,pan));b[1,i:i+len(x)]+=x*g*(1+min(0,pan))
def pad(ms,a,b,g,cut):
    L=int((b-a+2.2)*SR);q=np.arange(L)/SR;e=np.clip(q/1.6,0,1)*np.clip((b-a+2.2-q)/2.2,0,1)
    for ch in(0,1):
        x=np.zeros(L)
        for m in ms:
            for d in(-.07,.0,.06):
                h=f(m+d)*(1+.0006*(ch*2-1));p=rng.random()*6.28
                for k in range(1,7):x+=np.sin(2*np.pi*h*k*q+p*k+.15*np.sin(2*np.pi*4.6*q+m))/k**1.35
        x=lp(x,cut)*e*g/len(ms);i=int(a*SR);x=x[:n-i];mus[ch,i:i+len(x)]+=x
def drum(g=1,f0=52):
    q=np.arange(int(1.5*SR))/SR;return g*(np.sin(2*np.pi*(f0*q+26*(1-np.exp(-q*22))/22*1.6))*np.exp(-q*4.2)+.35*lp(rng.normal(size=len(q)),900)*np.exp(-q*34))
def stone(g=1):
    q=np.arange(int(.8*SR))/SR;return g*(np.sin(2*np.pi*62*q)*np.exp(-q*11)+.9*bp(rng.normal(size=len(q)),180,1500)*np.exp(-q*26)+.22*bp(rng.normal(size=len(q)),400,3500)*np.exp(-q*7))
def whoosh(a,d,g=.22):
    q=np.arange(int(d*SR))/SR;add(fx,bp(rng.normal(size=len(q)),250,1700)*np.sin(np.pi*q/d)**2,a,g)
def steps(a,b,g=.12):
    """footsteps of the traveler between two times"""
    u=a
    while u<b:
        q=np.arange(int(.12*SR))/SR;add(fx,bp(rng.normal(size=len(q)),250,2200)*np.exp(-q*42),u,g);u+=np.pi/7.5
def taps(a,b,per_sec,g=.12,lo=500,hi=3500):
    """many separate small impacts (stones, hammers, hooves). Use this, never constant noise"""
    u=a
    while u<b:
        n_=int(.09*SR);q=np.arange(n_)/SR;f0=rng.uniform(lo,hi);add(fx,(np.sin(2*np.pi*f0*q)*.5+bp(rng.normal(size=n_),f0*.6,min(f0*1.6,9000)))*np.exp(-q*rng.uniform(45,110)),u,g*rng.uniform(.3,1),rng.uniform(-.8,.8));u+=rng.exponential(1/per_sec)
def waves(a,b,g=.08):
    q=np.arange(int((b-a)*SR))/SR;add(fx,bp(rng.normal(size=len(q)),250,1300)*np.clip(np.sin(q*1.1),0,1)**2*np.clip(q/1,0,1)*np.clip((b-a-q)/1,0,1),a,g)
def chime(a,notes=(74,78,81,86),g=.05):
    q=np.arange(int(3.5*SR))/SR
    for k,m in enumerate(notes):add(fx,np.sin(2*np.pi*f(m)*q)*np.exp(-q*1.8)*np.clip(q/.01,0,1),a+k*.08,g,(-1)**k*.5)
def ostinato(a,b,chord,g=.11,bt=.5):
    for k in range(int((b-a)/bt)):
        for e in(0,.25):
            q=np.arange(int(.45*SR))/SR;m=chord[(k*2+(1 if e else 0))%len(chord)]+12;add(mus,sum(np.sin(2*np.pi*f(m)*h*q)/h**1.7 for h in range(1,6))*np.exp(-q*8)*np.clip(q/.006,0,1),a+k*bt+e,g,.45 if e else -.45)
def finish():
    global mus
    q=np.arange(int(2.2*SR))/SR
    for c in(0,1):
        ir=lp(rng.normal(size=len(q)),3800)*np.exp(-q*3.2);ir/=np.sqrt((ir**2).sum());mus[c]=mus[c]*.8+.30*fftconvolve(mus[c],ir)[:n];fx[c]=fx[c]*.85+.22*fftconvolve(fx[c],ir)[:n]
    v,s=sf.read("voice.wav");v=resample_poly(v,SR//s,1);v=np.pad(v,(0,max(0,n-len(v))))[:n];v=hp(v,75);v=v+.35*lp(v,190)
    env=np.sqrt(lp(v**2,6).clip(0));v=v*(np.maximum(env,.03)/.12)**-.28;v=v/np.abs(v).max()*.8
    duck=1-.45*np.clip(lp(np.abs(v),3)/.06,0,1);m2=mus*.26/(np.sqrt((mus**2).mean())+1e-9)*.15
    mix=v+m2*duck+np.tanh(fx*.55)*(.55+.45*duck)*.5;mix*=np.clip((D-t)/.5,0,1)*np.clip(t/.02,0,1)
    sf.write("mix.wav",(np.tanh(mix*1.05)*.95).T,SR)
