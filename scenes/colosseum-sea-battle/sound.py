from soundkit import *
h=at("fill","water");m=at("math","with");s=at("ship","deep");c=at("catch","dug");e=at("end","ancient")
pad([38,45,50,53,57],0,at("open","it's"),.5,1300);pad([41,48,53,57,60],at("open","it's"),h,.42,1100);pad([43,50,55,58,62],h,at("dio","an"),.46,1200);pad([46,53,58,62,65],at("dio","an"),at("math","is"),.44,1500);pad([45,52,57,60,64],at("math","is"),s,.42,1400);pad([38,45,50,53,57,62],s,c,.56,1900);pad([34,41,46,50,53],c,e,.46,800);pad([38,45,50,54,57,62],e,D,.5,1800)
ostinato(at("open","it's"),h,[57,60,65,69],.08);ostinato(at("math","is"),s,[57,60,64,69],.10);ostinato(s,c,[50,57,62,65,69],.14)
def beat(a,b,g=.5,bt=.5):
    k=0
    while a+k*bt<b:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,50 if k%4==0 else 68),a+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,3,.7);beat(h,at("dio","an"),.4);beat(m,s,.4);beat(s,c,.8,.428)
def cheer(a,d,g):   # hundreds of short separate voices, swelling and fading
    u=0
    while u<d:
        n_=int(rng.uniform(.18,.45)*SR);q=np.arange(n_)/SR;f0=rng.uniform(150,420);v=sum(np.sin(2*np.pi*f0*k*(1+.04*np.sin(q*9))*q+k)/(1+abs(f0*k-750)/260) for k in range(1,9));add(fx,lp(v*np.sin(np.pi*q*SR/n_)**1.3,2400),a+u,g*np.sin(np.pi*min(1,(u+.1)/(d+.2)))*rng.uniform(.3,1),rng.uniform(-.9,.9));u+=rng.exponential(.016)
cheer(.1,3.2,.05);cheer(at("open","tens"),2.8,.05);cheer(at("fill","ankle"),2.6,.05);cheer(s+1,5.2,.06);cheer(at("end","would"),2,.05)
waves(0,3.4,.12);waves(h,at("math","possible"),.10);waves(s-.5,c,.12);waves(e+1.6,D,.10)
def gush(a,d,g):   # pouring water: overlapping short splashes
    u=0
    while u<d:
        n_=int(rng.uniform(.05,.16)*SR);q=np.arange(n_)/SR;f0=rng.uniform(260,1500);add(fx,bp(rng.normal(size=n_),f0*.7,f0*1.5)*np.sin(np.pi*q*SR/n_),a+u,g*np.sin(np.pi*min(1,(u+.2)/(d+.4)))**.5*rng.uniform(.3,1),rng.uniform(-.8,.8));u+=rng.exponential(.014)
gush(h,5.2,.10);gush(at("math","water"),3.4,.08);gush(e+1.2,2.4,.09)
for x in(h,at("fill","ankle"),at("fill","knee"),at("fill","waist")):add(mus,drum(1,46),x)
for a,d in((2.9,1.4),(at("math","possible")-.2,1.8),(at("math","aqueduct")-.9,1.4),(at("math","1.5")-.6,1.5),(s-1,1.6),(c-.3,1.5),(e+1,1.5)):whoosh(a,d,.22)
taps(s+.5,c,5,.10,200,900);steps(at("open","the"),at("open","tens"),.08)
for k in range(8):add(fx,stone(.5*rng.random()+.2),c+.1+k*.14,1,rng.uniform(-.7,.7))
chime(at("end","would"));finish()
