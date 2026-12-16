import re
s=open('../short/sound.py').read()
a=s.index("W=[at(");b=s.index("# hall")
new='''J=[(at("mam","walk"),1.75),(at("par","past"),1.4),(at("cle","step"),1.35),(at("col","right"),1.1),(at("col","more"),3.3),(at("fly","just"),1.5)]
L0={l["id"]:l["start"] for l in T["lines"]};sec=[0]+[L0[k] for k in("pyr","mam","par","cle","col")]+[at("fly","near"),at("fly","people"),L0["end"],D]
ch=[[38,45,50,57],[38,45,50,53,57],[41,48,53,57,60],[36,43,48,55,60],[43,50,55,58,62],[34,41,46,53,58],[41,48,53,60,65],[43,50,55,59,62,67],[38,45,50,54,57,62]]
for i,c in enumerate(ch):pad(c,max(0,sec[i]-.3),sec[i+1],[.40,.36,.36,.40,.40,.44,.46,.66,.56][i],[800,700,900,1000,900,1200,1400,2600,1900][i])
bt=.5
for i in range(1,8):
    for k in range(int((sec[i+1]-sec[i])/bt)):
        u=sec[i]+k*bt
        if k%4 in(0,3) or i>=5:add(mus,drum(.45 if k%4==0 else .2,52 if k%4==0 else 70),u,1,.2 if k%2 else -.2)
        for e in(0,.25):
            q=np.arange(int(.45*SR))/SR;m=ch[i][(k*2+(1 if e else 0))%len(ch[i])]+(24 if ch[i][(k*2)%len(ch[i])]<50 else 12);x=sum(np.sin(2*np.pi*f(m)*h*q)/h**1.7 for h in range(1,6))*np.exp(-q*8)*np.clip(q/.006,0,1);add(mus,x,u+e,.12,.45 if e else -.45)
# footsteps while he walks, and a rush of air on each jump
u=.1
while u<D-2.4:
    if not any(a-.1<u<a+d for a,d in J):
        q=np.arange(int(.12*SR))/SR;add(fx,bp(rng.normal(size=len(q)),250,2200)*np.exp(-q*42),u,.13)
    u+=np.pi/7.5
for a,d in J:
    q=np.arange(int((d+.5)*SR))/SR;e=np.sin(np.pi*np.clip(q/(d+.5),0,1))**1.5;x=bp(rng.normal(size=len(q)),220,1500)*e*.5+bp(rng.normal(size=len(q)),1500,5000)*e**2*.22;add(fx,x,a-.2,1);add(fx,drum(1.1,44),a+d*.93);add(mus,drum(.8,44),a+d*.93)
def tone(a,d,fs,g,w=lambda q:1):q=np.arange(int(d*SR))/SR;add(fx,sum(np.sin(2*np.pi*np.cumsum(np.full(len(q),h)*w(q))/SR)/(k+1) for k,h in enumerate(fs))*np.sin(np.pi*q/d)**.7,a,g)
a=at("mam","mammoths");tone(a+.1,1.5,[92,184,276,368,460,552],.10,lambda q:1+.5*np.sin(np.pi*q/1.5)+.02*np.sin(q*70));w0=at("mam","walk")+1.5
q=np.arange(int(6.5*SR))/SR;add(fx,bp(rng.normal(size=len(q)),400,1400)*(.5+.5*np.sin(q*1.7))*np.sin(np.pi*q/6.5),w0,.09)
for k in range(9):add(fx,stone(.16*rng.random()+.05),at("par","athens")+k*.47,1,rng.uniform(-.7,.7))
q=np.arange(int(6*SR))/SR;add(fx,lp(hp(rng.normal(size=len(q)),250),1300)*(.6+.4*np.sin(q*2.2))*np.sin(np.pi*q/6),at("cle","cleopatra")-.3,.09)
q=np.arange(int(2.6*SR))/SR;add(fx,bp(rng.normal(size=len(q)),350,1500)*np.sin(np.pi*q/2.6)*(.8+.2*np.sin(q*9)),at("col","opens")-.4,.22)
q=np.arange(int(3*SR))/SR;add(fx,(np.sign(np.sin(2*np.pi*38*q))*.5+lp(rng.normal(size=len(q)),700))*np.sin(np.pi*q/3)**.6*(.6+.4*np.sin(2*np.pi*19*q)),at("fly","first")-.2,.13)
q=np.arange(int(4*SR))/SR;e=np.clip(q/.5,0,1)*np.exp(-np.clip(q-1.6,0,9)*1.1);add(fx,lp(rng.normal(size=len(q)),190)*2.4*e+bp(rng.normal(size=len(q)),200,1100)*.45*e*(.6+.4*np.sign(np.sin(q*67))),at("fly","just")+.4,.62)
q=np.arange(int(3.5*SR))/SR
for k,m in enumerate([74,78,81,86]):add(fx,np.sin(2*np.pi*f(m)*q)*np.exp(-q*1.8)*np.clip(q/.01,0,1),at("end","80")+k*.09,.05,(-1)**k*.5)
for c in(0,1):fx[c]+=bp(rng.normal(size=n),180,700)*(.6+.4*np.sin(t*.7+c))*.014
'''
open('sound.py','w').write(s[:a]+new+s[b:])
