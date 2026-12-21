from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
dv=S0("dive");lp=S0("lump");gr=S0("gears");wt=S0("what");en=S0("end");ins=at("hook","inside")
pad([38,45,50,53,57],0,ins,.45,1500);pad([36,43,48,51,55],ins,lp,.55,700);pad([41,48,53,56,60],lp,gr,.45,1100);pad([45,52,57,60,64,69],gr,wt,.5,2000);pad([43,50,55,59,62,67],wt,en,.5,1700);pad([38,45,50,54,57,62],en,D,.55,1500)
ostinato(0,ins,[62,66,69,74],.08);ostinato(gr,wt,[69,72,76,81],.1,.25);ostinato(wt,en,[62,67,71,74],.1,.3)
def beat(x,y,g,bt=.5):
    k=0
    while x+k*bt<y:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,48 if k%4==0 else 66),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(gr,en,.5,.43)
def bubbles(x,y,g):
    u=x
    while u<y:
        q=np.arange(int(.12*SR))/SR;f0=rng.uniform(300,900);add(fx,np.sin(2*np.pi*f0*(1+3*q)*q)*np.exp(-q*40),u,g*rng.uniform(.3,1),rng.uniform(-.8,.8));u+=rng.exponential(.12)
bubbles(ins,lp+5.2,.09)
def breath(x,y,g):
    u=x
    while u<y:
        n=int(1.4*SR);q=np.arange(n)/SR;add(fx,bp(rng.normal(size=n),250,1400)*np.sin(np.pi*q/1.4)**2,u,g);u+=3.2
breath(at("dive","copper")-.3,at("dive","died")+.5,.05)
def tick(x,y,g,step=.18):
    u=x
    while u<y:
        q=np.arange(int(.05*SR))/SR;add(fx,np.sin(2*np.pi*2400*q)*np.exp(-q*160)+.5*rng.normal(size=len(q))*np.exp(-q*300),u,g,rng.uniform(-.3,.3));u+=step
tick(wt,en+5,.05)
for x in(at("lump","spotted")-.1,at("lump","gear")):add(fx,stone(.5),x)
for x in(ins,dv,at("dive","forty"),at("dive","one"),lp,at("lump","nobody"),at("lump","until"),gr,at("gears","teeth"),wt,at("what","where"),at("what","predicted"),at("what","olympic"),en,at("end","what")):whoosh(x-.35,1.0,.16)
taps(gr,at("gears","thirty")+.6,30,.05,1800,4200)
chime(at("lump","gear"));chime(at("what","eclipses")+.4);chime(at("end","what"));finish()
