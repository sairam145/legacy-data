"""Quality gate. Exit code 1 = the video must not be published."""
import sys,os,json,re,subprocess as sp,pathlib,difflib,numpy as np,soundfile as sf
R=pathlib.Path(__file__).resolve().parent.parent;slug=sys.argv[1];B=R/"build"/slug;S=R/"scenes"/slug;V=B/"video.mp4";bad=[]
def ok(c,m):print(("ok    " if c else "FAIL  ")+m);(None if c else bad.append(m))
WIDE=json.load(open(S/"topic.json")).get("format")=="wide"  # long 1920x1080 video
p=json.loads(sp.check_output(["ffprobe","-v","error","-show_entries","format=duration,size:stream=codec_type,width,height,duration","-of","json",str(V)]))
d=float(p["format"]["duration"]);v=next(s for s in p["streams"] if s["codec_type"]=="video")
if WIDE:ok(600<=d<=1200,f"length {d/60:.2f} min (10-20)");ok((v["width"],v["height"])==(1920,1080),"size 1920x1080");ok(abs(float(v["duration"])-float(next(s for s in p["streams"] if s["codec_type"]=="audio")["duration"]))<.5,"picture and sound have the same length");print(f"      file {int(p['format']['size'])/1e6:.0f} MB")
else:ok(30<=d<=90,f"length {d:.1f} s (30-90)");ok((v["width"],v["height"])==(1080,1920),"size 1080x1920");ok(int(p["format"]["size"])<95e6,f"file {int(p['format']['size'])/1e6:.0f} MB (under 95)")
DARK,FLAT=(3.5,2.5) if WIDE else (28,9)  # night scenes are dark on purpose
g=np.frombuffer(sp.check_output(["ffmpeg","-v","error","-i",str(V),"-vf","fps=4,crop=iw:ih*0.5:0:ih*0.22,scale=54:48,format=gray","-f","rawvideo","-"]),np.uint8).reshape(-1,48,54).astype(float)
m,sd=g.mean((1,2)),g.std((1,2));ts=lambda q:[round(i/4,1) for i in np.where(q)[0]][:8]
hi=np.percentile(g.reshape(len(g),-1),99,axis=1);blk=(m<DARK)&(hi<120);blk[-3:]=False  # the last 0.7 s may fade out; dark AND no bright detail; a lit ship at night passes
ok(not blk.any(),f"no nearly black moments {ts(blk)}");ok((sd<FLAT).sum()<=1,f"no blank or blocked view {ts(sd<FLAT)}")
mv=np.abs(np.diff(g,axis=0)).mean((1,2));ok((mv<(.03 if WIDE else .12)).sum()<4,f"picture keeps moving {ts(mv<(.03 if WIDE else .12))}")
e=sp.run(["ffmpeg","-i",str(V),"-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr;I=float(re.findall(r"I:\s+(-?[\d.]+) LUFS",e)[-1]);ok(-16<=I<=-12.5,f"loudness {I} LUFS")
sp.run(["ffmpeg","-v","error","-y","-i",str(V),"-ac","1","-ar","16000",str(B/"a16.wav")],check=True);y,_=sf.read(B/"a16.wav",dtype="float32")
# steady hiss behind the voice
L=json.load(open(B/"timing.json"))["lines"]
from scipy.signal import butter,sosfilt
x=sosfilt(butter(4,[2500,5500],"band",fs=16000,output="sos"),y);f=640;e2=np.array([20*np.log10(np.sqrt((x[i:i+f]**2).mean())+1e-9) for i in range(0,len(x)-f,f)]);h=np.percentile(e2,92)-np.percentile(e2,12)
ok(h>26,f"no steady hiss: {h:.0f} dB between voice and background (over 26; good Shorts 31, a noisy video 21)")
import sherpa_onnx as so
W=os.path.expanduser("~/models/sherpa-onnx-whisper-base.en/base.en");r=so.OfflineRecognizer.from_whisper(encoder=W+"-encoder.int8.onnx",decoder=W+"-decoder.int8.onnx",tokens=W+"-tokens.txt",num_threads=2);heard=""
for l in L:
    q=r.create_stream();q.accept_waveform(16000,y[int(max(0,l["start"]-.1)*16000):int((l["end"]+.15)*16000)]);r.decode_stream(q);heard+=" "+q.result.text
n=lambda s:re.findall(r"[a-z]+",re.sub(r"\d[\d,.]*","",s.lower()));script=" ".join(re.sub(r"\{([^|]+)\|[^}]+\}",r"\1",l["text"]) for l in json.load(open(S/"topic.json"))["lines"])
q=difflib.SequenceMatcher(None,n(script),n(heard)).ratio();ok(q>.85,f"speech understood {q:.0%} (over 85%)\n        heard:{heard}")
D=json.load(open(S/"details.json"));ok(0<len(D["title"])<=100 and not re.search("[<>]",D["title"]+D["description"]) and 3<=len(D["hashtags"])<=5 and sum(len(t)+3 for t in D["tags"])<480,"title, description, hashtags and tags fit YouTube");ok(D.get("slot") in("morning","afternoon","night"),"slot is morning, afternoon or night");ok(len(D.get("sources",[]))>=2,"at least 2 fact sources")
sp.run(["ffmpeg","-v","error","-y","-i",str(V),"-vf",f"fps=40/{d},scale=480:-2,tile=5x8" if WIDE else f"fps=24/{d},scale=300:-2,tile=8x3","-frames:v","1",str(B/"final.jpg")]);print("LOOK AT build/%s/final.jpg yourself before publishing."%slug)
sys.exit(1 if bad else 0)
