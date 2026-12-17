from soundkit import *
w=at("well","nearby");f=at("well","clay");a=at("army","down");pe=at("paint","peeled")-.5;dn=at("down","deeper");rv=at("merc","rivers");lg=at("merc","legend");sh=at("end","that")
hl=0.0 if False else 3.4
pad([36,43,48,51,55],0,3.3,.55,1000);pad([41,48,53,57,60],3.3,w,.42,1300);pad([38,45,50,53,57],w,a,.46,900);pad([46,53,58,62,65,70],a,at("paint","they"),.54,1700);pad([43,50,55,59,62],at("paint","they"),pe,.48,1900);pad([39,46,51,54,58],pe,dn,.42,900);pad([36,43,48,51,55],dn,rv,.5,900);pad([44,51,56,60,63,67],rv,lg,.54,1800);pad([41,48,53,56,60],lg,sh,.46,1300);pad([36,43,48,51,55],sh,D,.6,1100)
ostinato(3.4,w,[60,63,67,72],.07);ostinato(a,at("paint","they"),[58,62,65,70],.12);ostinato(rv,lg,[68,72,75,79],.10);ostinato(lg,sh,[60,65,68,72],.07)
def beat(x,y,g,bt=.5):
    k=0
    while x+k*bt<y:
        if k%8 in(0,3,4,6):add(mus,drum(g if k%4==0 else g*.5,46 if k%4==0 else 64),x+k*bt,1,.2 if k%2 else -.2)
        k+=1
beat(a,at("paint","they"),.75);beat(at("merc","soil"),sh,.4);beat(0,2.4,.4,.6)
def heart(x,y,g):
    u=x
    while u<y:
        add(mus,drum(g,42),u);add(mus,drum(g*.6,42),u+.22);u+=.95
heart(w,f,.6);heart(dn,rv,.55)
def scrape(x,d,g):   # heavy door: many short stone grinds
    u=0
    while u<d:
        add(fx,stone(g*(.4+.6*rng.random())),x+u,1,rng.uniform(-.4,.4));u+=rng.uniform(.07,.16)
scrape(.2,1.1,.22);scrape(at("merc","an")-.3,1.7,.28);scrape(sh-.1,1.7,.32)
for k in range(4):add(mus,drum(1.1-k*.2,40+k*2),sh+1.65+k*.012)
add(fx,stone(1),sh+1.65)
for x,d in((2.45,1.5),(f-1.3,1.3),(a-.3,1.2),(at("down","shut")-.6,1.4),(dn-.3,2.0),(rv-.6,1.3),(at("merc","ceiling")-.4,1.2)):whoosh(x,d,.22)
taps(at("well","farmers"),at("well","hit"),2.2,.28,180,520);add(fx,stone(1),at("well","hit")+.05)
taps(pe,at("paint","minutes")+.5,16,.06,1600,3600)
steps(at("merc","an")+.6,rv,.10);steps(at("end","still"),sh,.10)
def drops(x,y,g):   # slow metal drips over the mercury
    u=x
    while u<y:
        q=np.arange(int(.5*SR))/SR;f0=rng.uniform(700,1500);add(fx,np.sin(2*np.pi*(f0+260*np.exp(-q*40))*q)*np.exp(-q*11),u,g*rng.uniform(.4,1),rng.uniform(-.8,.8));u+=rng.uniform(.35,.8)
drops(rv,sh,.05);drops(.2,2.3,.04)
chime(at("paint","bright"));chime(at("merc","stars"));finish()
