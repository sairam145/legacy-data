from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
pa=S0("paint");me=S0("merc");bw=S0("bow");te=S0("tech");en=S0("end");pe=at("paint","curled")-.3;dr=at("merc","an");sh=at("tech","technology")
pad([36,43,48,51,55],0,at("hook","it's"),.55,1000);pad([41,48,53,57,60],at("hook","it's"),pa,.42,1300);pad([46,53,58,62,65,70],pa,pe,.5,1700);pad([39,46,51,54,58],pe,me,.42,900);pad([44,51,56,60,63,67],me,bw,.52,1800);pad([38,45,50,53,57],bw,te,.5,1000);pad([41,48,53,56,60],te,en,.44,1300);pad([36,43,48,51,55],en,D,.6,1100)
ostinato(at("hook","it's"),pa,[60,63,67,72],.07);ostinato(pa,pe,[58,62,65,70],.11);ostinato(dr,bw,[68,72,75,79],.09);ostinato(te,en,[60,65,68,72],.07)
def beat(x,y,g,bt=.5):
    k=0
    while x+k*bt<y:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(0,3.2,.4,.6);beat(at("paint","clay"),pe,.6);beat(bw,at("bow","nobody"),.6)
def heart(x,y,g):
    u=x
    while u<y:
        add(mus,drum(g,42),u);add(mus,drum(g*.6,42),u+.22);u+=.95
heart(me,dr,.55);heart(at("merc","and"),bw,.45)
def scrape(x,d,g):
    u=0
    while u<d:
        add(fx,stone(g*(.4+.6*rng.random())),x+u,1,rng.uniform(-.4,.4));u+=rng.uniform(.07,.16)
scrape(dr-.2,1.7,.28);scrape(sh-.2,1.7,.32)
for k in range(4):add(mus,drum(1.1-k*.2,40+k*2),sh+1.5+k*.012)
for x in(at("hook","it's"),at("hook","everyone"),pa,at("paint","clay"),at("paint","the"),at("paint","but"),me,dr,at("merc","rivers"),at("merc","and"),bw,at("bow","fire")-.2,at("bow","nobody"),te,sh,en):whoosh(x-.35,1.0,.18)
taps(pe,at("paint","minutes")+.5,16,.06,1600,3600)
for j in range(6):   # crossbow twangs and bolts
    x=at("bow","fire")-.15+.07*j;q=np.arange(int(.35*SR))/SR;add(fx,np.sin(2*np.pi*(180+60*np.exp(-q*30))*q)*np.exp(-q*14),x,.35,rng.uniform(-.6,.6));add(fx,stone(.4),x+.9,1,rng.uniform(-.5,.5))
def drops(x,y,g):
    u=x
    while u<y:
        q=np.arange(int(.5*SR))/SR;f0=rng.uniform(700,1500);add(fx,np.sin(2*np.pi*(f0+260*np.exp(-q*40))*q)*np.exp(-q*11),u,g*rng.uniform(.4,1),rng.uniform(-.8,.8));u+=rng.uniform(.35,.8)
drops(at("merc","rivers"),at("merc","and"),.05)
def hiss(x,d,g):
    n=int(d*SR);q=np.arange(n)/SR;add(fx,bp(rng.normal(size=n),2000,7000)*np.sin(np.pi*q/d),x,g)
hiss(at("merc","and"),5,.05)
chime(at("paint","bright"));chime(at("end","would"));finish()
