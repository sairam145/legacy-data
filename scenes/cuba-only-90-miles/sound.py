from soundkit import *
L={x["id"]:x for x in T["lines"]};S0=lambda i:L[i]["start"]
rv,by,ms,em,oi,st,en=(S0(k) for k in ("rev","bay","miss","emb","oil","strike","end"))
th2=next(x[1] for x in L["emb"]["words"][1:] if x[0].lower().startswith("that"))
beat=lambda x,y,g,bt=.5,pat=(0,4),f0=48:[add(mus,drum(g if k%4==0 else g*.55,f0 if k%4==0 else f0+10),x+k*bt,1,.2 if k%2 else -.2) for k in range(int((y-x)/bt)) if k%8 in pat]
# hook: the quay at Key West. Warm open chord, small waves, gulls as tiny high taps, the traveler's last steps
pad([45,52,57,61],0,rv,.45,1400);waves(0,rv,.06);taps(.3,rv,2.5,.02,3000,6500);steps(0,3.1,.08);chime(at("hook","90"),(69,73,76,81),.045)
# 1959: lift off over the sea, a rising pulse
whoosh(rv-.5,2.2,.24);pad([43,50,55,59],rv,by,.42,1500);ostinato(rv,by,[55,59,62,67],.06,.5);add(mus,drum(1,40),at("rev","1959"),1)
# 1961: the landing craft. Low marching drum, engines as separate dull taps
whoosh(by-.4,1.8,.2);pad([40,47,52,55],by,ms,.5,1100);beat(by,ms,.38,.5,(0,2,4,6),44);taps(by,ms-1,7,.03,120,500);add(mus,drum(1.1,34),at("bay","within"),1)
# 1962: the crisis. Dark, tense ticking, a hit on "missiles", sparse heartbeat for the 13 days
pad([37,44,49,52],ms,em,.5,1000);ostinato(ms,em,[49,52,56,61],.065,.25);add(mus,drum(1.2,32),at("miss","missiles"),1);beat(at("miss","for"),em,.3,.5,(0,1),40)
# embargo: the years roll on. Steady, colder, slowly rising chord changes
whoosh(em-.4,1.6,.18);pad([39,46,51,55],em,th2,.45,1300);pad([41,48,53,56],th2,oi,.45,1500);ostinato(th2,oi,[53,56,60,65],.05,.25)
# 2026: the tanker. Low pulse, a wash of waves at the ship
pad([36,43,48,51],oi,st,.5,1000);beat(oi,st,.34,.5,(0,4),42);waves(oi+1,st,.05);add(mus,drum(1.1,33),at("oil","2026"),1)
# the strike: one heavy hit, then quiet tension
whoosh(st-.5,1.8,.22);add(mus,drum(1.4,30),at("strike","struck"),1);add(fx,stone(.4),at("strike","struck")+.05,1);pad([34,41,46,49],st,en,.5,900);ostinato(at("strike","the"),en,[46,49,53,58],.045,.5)
# end: back to the opening chord, open sea, gulls
pad([45,52,57,61,64],en,D,.45,1600);waves(en,D,.06);taps(en,D,2,.02,3000,6500);chime(at("end","still"),(69,73,76,81),.05)
finish()
