from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
import re
def atn(i,w,n):
    return [x[1] for x in L[i]["words"] if re.sub("[^a-z0-9]","",x[0].lower()).startswith(w)][n]
wh=S0("where");sz=S0("size");hw=S0("how");qk=S0("quake");en=S0("end")
pad([38,45,50,53,57],0,wh,.5,1200);pad([40,47,52,55,59,64],wh,sz,.5,1800);pad([36,43,48,51,55],sz,hw,.5,900);pad([41,48,53,56,60],hw,qk,.45,1300);pad([35,42,47,50,54],qk,at("quake","these"),.55,700);pad([43,50,55,58,62,67],at("quake","these"),en,.5,1900);pad([38,45,50,54,57,62],en,D,.55,1500)
ostinato(wh,sz,[62,65,69,74],.09);ostinato(hw,qk,[57,60,64,69],.09,.3);ostinato(at("quake","these"),D-1,[62,67,69,74],.08)
for k in range(int((hw-sz)/1.4)):add(mus,drum(.6,46),sz+k*1.4)
for x in(.4,1.6):add(fx,stone(.35),x)
add(fx,stone(.6),1.65)
def pounds(x,y,g):
    u=x
    while u<y:
        add(fx,stone(g*rng.uniform(.5,1)),u,1,rng.uniform(-.5,.5));u+=rng.uniform(.14,.3)
pounds(hw,at("how","tried"),.45);pounds(at("how","trimmed")-.1,atn("how","tried",1)-.2,.35)
for x in(at("how","place")-.2,at("how","until")+.2):add(fx,stone(.8),x);add(mus,drum(.7,42),x)
def rumble(x,d,g):
    n=int(d*SR);q=np.arange(n)/SR;y=lp(rng.normal(size=n),120)*np.sin(np.pi*q/d)**.5;add(fx,y/np.abs(y).max(),x,g)
rumble(at("quake","earthquake")-.1,3.4,.7);pounds(at("quake","earthquake"),at("quake","settle")+.4,.3)
for x in(at("hook","and"),wh,at("where","built"),sz,atn("size","the",1),hw,at("how","tried"),at("how","until"),qk,at("quake","these"),en):whoosh(x-.35,1.0,.16)
chime(at("how","neighbors"));chime(at("end","could"));finish()
