"""topic.json -> voice.wav + timing.json (word-level timings)
Sounds like a person, not a reader: each sentence is spoken on its own, with a real pause after it,
a soft breath before longer sentences, and a pace that can change per line ("speed" on a line).
A line may also set "breath": false to skip its breath, or "pause" (seconds) for its sentence pauses."""
import json,re,sys,os,numpy as np,sherpa_onnx as so,soundfile as sf,difflib
M=os.environ.get("MODELS",os.path.expanduser("~/models")); K=f"{M}/kokoro-en-v0_19"; W=f"{M}/sherpa-onnx-whisper-base.en/base.en"
T=json.load(open("topic.json")); V=T["voice"]
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=f"{K}/model.onnx",voices=f"{K}/voices.bin",tokens=f"{K}/tokens.txt",data_dir=f"{K}/espeak-ng-data"),num_threads=2)))
def units(t):  # -> [(display, spoken)]
    out=[]
    for m in re.finditer(r"\{([^|]+)\|([^}]+)\}(\S*)|(\S+)",t):
        out.append((m[1]+m[3],m[2]+m[3]) if m[1] else (m[4],m[4]))
    return out
def sentences(u):  # split a line's units after . ? ! (and after a dash or colon used as a beat)
    out=[[]]
    for d,s in u:
        out[-1].append((d,s))
        if re.search(r"[.?!:]$|—$",s) and not re.fullmatch(r"(Mr|Mrs|Dr|St|vs|U\.S|a\.m|p\.m)\.",s): out.append([])
    return [x for x in out if x]
def rnd(i,k):  # deterministic 0..1
    return (np.sin(i*12.9898+k*78.233)*43758.5453)%1
def breath(sr,dur,g,seed):  # a soft intake of breath: band-limited noise with a rise and fall, no steady hiss
    n=int(sr*dur);rng=np.random.default_rng(seed);w=rng.standard_normal(n).astype(np.float32)
    F=np.fft.rfft(w);f=np.fft.rfftfreq(n,1/sr);F*=np.exp(-((np.log(f+1)-np.log(1800))**2)/1.8)*(f>300)*(1+.4*(f>4000));w=np.fft.irfft(F,n).astype(np.float32)
    env=np.sin(np.linspace(0,np.pi,n))**1.6*np.linspace(.7,1,n);w=w*env;return w/np.abs(w).max()*g
def say(u,speed):  # one sentence -> trimmed audio and word times relative to its start
    a=tts.generate(" ".join(s for _,s in u),sid=V["speaker"],speed=speed)
    sr=a.sample_rate; x=np.array(a.samples,dtype=np.float32)
    nz=np.where(np.abs(x)>0.01)[0]; x=x[max(0,nz[0]-480):nz[-1]+1800]
    # silences split the sentence into spoken chunks, which align to commas
    f=240; e=np.array([np.sqrt(np.mean(x[i:i+f]**2)) for i in range(0,len(x),f)]); q=e<0.012
    gaps=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if j-i>=9 and i>3 and j<len(q)-12: gaps.append((i*f/sr,j*f/sr,j-i))
            i=j
        else: i+=1
    P=[k for k,(d,s) in enumerate(u[:-1]) if s[-1] in ",.?!;:"]
    wt=lambda s:len(re.findall(r"[aeiouy]+",s.lower()))*1.0+0.12*len(s)+0.3
    cum=np.cumsum([wt(s) for _,s in u]); tot=cum[-1]; dur=len(x)/sr
    anch=[];used=0;ue=0
    for k in P:   # nearest silence to the expected position
        ex=cum[k]/tot*dur
        c=[g for g in gaps if g[0]>used+.55*(ex-ue) and abs((g[0]+g[1])/2-ex)<0.9]
        if c: g=max(c,key=lambda g:g[2]-60*abs((g[0]+g[1])/2-ex)); anch.append((k,g[0],g[1])); used=g[1]
        ue=ex
    words=[];s0=0.02;k0=0
    for k,a0,a1 in anch+[(len(u)-1,dur-0.07,dur)]:
        ws=np.array([wt(s) for _,s in u[k0:k+1]]);c=np.concatenate([[0],np.cumsum(ws)/ws.sum()])
        for n in range(k0,k+1): words.append([u[n][0],round(s0+c[n-k0]*(a0-s0),3),round(s0+c[n-k0+1]*(a0-s0),3)])
        s0=a1;k0=k+1
    return sr,x,words,len(anch),len(P)
audio=[];t=0.0;lines=[];sr=24000;B=[]  # B: breaths, mixed in under the gaps
for li,L in enumerate(T["lines"]):
    sp=L.get("speed",V["speed"]);ss=sentences(units(L["text"]));start=t;words=[];pa=co=0
    for si,u in enumerate(ss):
        if si:  # a real pause between sentences, a little different each time
            last=ss[si-1][-1][1];p=L.get("pause",(.42 if last.endswith("?") else .3 if last.endswith(".") else .2)+.12*rnd(li,si))
            long=len(u)>=7 and L.get("breath",True)
            if long: p=max(p,.42)
            n=int(p*sr);audio.append(np.zeros(n,np.float32))
            if long: B.append((t+p-.36,.32,li*10+si))
            t+=n/sr
        sr,x,w,a_,p_=say(u,sp);pa+=a_;co+=p_
        words+=[[d,round(t+a,3),round(t+b,3)] for d,a,b in w];audio.append(x);t+=len(x)/sr
    lines.append(dict(id=L["id"],start=round(start,3),end=round(t,3),words=words,pauses=pa,commas=co))
    g=L["gap"]
    if li+1<len(T["lines"]):
        nxt=T["lines"][li+1]
        if nxt.get("breath",True) and len(units(nxt["text"]))>=6:  # breathe in before the next line
            g=max(g,.42);B.append((t+g-.38,.34,li*10+9))
    n=int(g*sr);audio.append(np.zeros(n,np.float32));t+=n/sr
y=np.concatenate(audio);pk=np.abs(y).max()
for b0,d,seed in B:  # breaths sit well under the voice (about -30 dB)
    i=int(b0*sr);z=breath(sr,d,pk*.032,seed);j=min(len(y),i+len(z));y[i:j]+=z[:j-i]
sf.write("voice.wav",y/np.abs(y).max()*0.9,sr)
json.dump(dict(duration=round(t,3),lines=lines),open("timing.json","w"),indent=1)
for l in lines: print(l["id"],l["start"],l["end"],l["pauses"],"/",l["commas"])
print("total",round(t,2),"breaths",len(B))
# independent check: transcribe the result and print what was actually said
r=so.OfflineRecognizer.from_whisper(encoder=W+"-encoder.int8.onnx",decoder=W+"-decoder.int8.onnx",tokens=W+"-tokens.txt",num_threads=2)
for l in lines:
    s=r.create_stream(); s.accept_waveform(sr,y[int(l["start"]*sr):int(l["end"]*sr)]); r.decode_stream(s); print("heard:",s.result.text)
