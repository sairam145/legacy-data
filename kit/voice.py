"""topic.json -> voice.wav + timing.json (word-level timings)"""
import json,re,sys,os,numpy as np,sherpa_onnx as so,soundfile as sf,difflib
M=os.environ.get("MODELS",os.path.expanduser("~/models")); K=f"{M}/kokoro-en-v0_19"; W=f"{M}/sherpa-onnx-whisper-base.en/base.en"
T=json.load(open("topic.json")); 
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=f"{K}/model.onnx",voices=f"{K}/voices.bin",tokens=f"{K}/tokens.txt",data_dir=f"{K}/espeak-ng-data"),num_threads=2)))
def units(t):  # -> [(display, spoken)]
    out=[]
    for m in re.finditer(r"\{([^|]+)\|([^}]+)\}(\S*)|(\S+)",t):
        out.append((m[1]+m[3],m[2]+m[3]) if m[1] else (m[4],m[4]))
    return out
audio=[];t=0.0;lines=[];sr=24000
for L in T["lines"]:
    u=units(L["text"]); a=tts.generate(" ".join(s for _,s in u),sid=T["voice"]["speaker"],speed=T["voice"]["speed"])
    sr=a.sample_rate; x=np.array(a.samples,dtype=np.float32)
    nz=np.where(np.abs(x)>0.01)[0]; x=x[max(0,nz[0]-480):nz[-1]+1800]
    # silences split the line into spoken chunks, which align to punctuation
    f=240; e=np.array([np.sqrt(np.mean(x[i:i+f]**2)) for i in range(0,len(x),f)]); q=e<0.012
    gaps=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if j-i>=9 and i>3 and j<len(q)-12: gaps.append((i*f/sr,j*f/sr,j-i))
            i=j
        else: i+=1
    P=[k for k,(d,s) in enumerate(u[:-1]) if s[-1] in ",.?!"]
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
        for n in range(k0,k+1): words.append([u[n][0],round(t+s0+c[n-k0]*(a0-s0),3),round(t+s0+c[n-k0+1]*(a0-s0),3)])
        s0=a1;k0=k+1
    lines.append(dict(id=L["id"],start=round(t,3),end=round(t+dur,3),words=words,pauses=len(anch),commas=len(P)))
    audio+=[x,np.zeros(int(L["gap"]*sr),np.float32)]; t+=dur+int(L["gap"]*sr)/sr
y=np.concatenate(audio); sf.write("voice.wav",y/np.abs(y).max()*0.9,sr)
json.dump(dict(duration=round(t,3),lines=lines),open("timing.json","w"),indent=1)
for l in lines: print(l["id"],l["start"],l["end"],l["pauses"],"/",l["commas"])
print("total",t)
# independent check: transcribe the result and print what was actually said
r=so.OfflineRecognizer.from_whisper(encoder=W+"-encoder.int8.onnx",decoder=W+"-decoder.int8.onnx",tokens=W+"-tokens.txt",num_threads=2)
for l in lines:
    s=r.create_stream(); s.accept_waveform(sr,y[int(l["start"]*sr):int(l["end"]*sr)]); r.decode_stream(s); print("heard:",s.result.text)
