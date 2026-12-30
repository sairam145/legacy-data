#!/usr/bin/env python3
"""python3 make.py <slug> voice            voiceover + word timings
   python3 make.py <slug> stills 0 5 12   test frames -> build/<slug>/sheet.jpg
   python3 make.py <slug> sound           soundtrack
   python3 make.py <slug> film            full render in 2 background processes (then: wait)
   python3 make.py <slug> wait            waits up to 9 minutes; repeat until it says DONE
   python3 make.py <slug> finish          join, mix, quality check -> outbox/"""
import sys,os,json,shutil,subprocess as sp,threading,http.server,functools,base64,time,pathlib
R=pathlib.Path(__file__).resolve().parent;FPS=30;PART=900  # long videos render in 30 s pieces, so a stop never loses much
slug,cmd,*a=sys.argv[1:];S=R/"scenes"/slug;B=R/"build"/slug;B.mkdir(parents=True,exist_ok=True)
WIDE=json.load(open(S/"topic.json")).get("format")=="wide"  # 1920x1080 long video instead of a Short
run=lambda *c,**k:sp.run([str(x) for x in c],check=True,**k)
def prep():
    shutil.copy(R/"kit/index.html",B/"index.html");shutil.copy(S/"topic.json",B/"topic.json")
    k=lambda n:(R/"kit"/n).read_text()
    TP=json.load(open(S/"topic.json"));parts=TP.get("parts")  # a Short can reuse another video's world: list of files under scenes/
    if parts:
        if not all((R/"scenes"/f).exists() for f in parts):return
        (S/"scene.js").write_text("\n".join((R/"scenes"/f).read_text() for f in parts))
    if not (S/"scene.js").exists():return  # voice comes first, the scene later
    core=k("core.js").replace("const Wd=1080,Ht=1920;","const Wd=1920,Ht=1080;") if WIDE else k("core.js")
    (B/"build.js").write_text(core+"\n"+k("parts.js")+"\n"+(S/"scene.js").read_text()+"\n"+k(TP.get("overlay","overlay-wide.js" if WIDE else "overlay.js")))
def film(a,z,out):
    from playwright.sync_api import sync_playwright
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a):pass
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(H,directory=str(R)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport=dict(width=1920,height=1080) if WIDE else dict(width=1080,height=1920))
        pg.on("console",lambda m:print("js:",m.text[:700],flush=True) if m.type=="error" else 0);pg.on("pageerror",lambda e:print("SCENE ERROR",e,flush=True))
        pg.set_default_timeout(180000);pg.goto(f"http://127.0.0.1:{srv.server_port}/build/{slug}/index.html")
        try:pg.wait_for_function("window.ready",timeout=90000)
        except Exception:sys.exit("The scene did not start. See the error above.")
        grab=lambda t:base64.b64decode(pg.evaluate(f"frame({t})").split(",")[1])
        if out is None:
            fs=[]
            if str(a[0]).startswith("#"):  # "#0-23" = the middle of shots 0 to 23, for scenes that set window.SHT
                q=pg.evaluate("window.SHT");x,y=map(int,a[0][1:].split("-"));k=float(a[1]) if len(a)>1 else .55;a=[round(s0+(s1-s0)*k,2) for s0,s1 in q[x:y+1]]
            for t in a:
                s=time.time();f=B/f"s_{float(t):06.2f}.jpg";f.write_bytes(grab(float(t)));fs.append(f);print(t,round(time.time()-s,2),"s")
            run("montage",*fs,"-resize","33%" if WIDE else "40%","-tile",f"{min(4 if WIDE else 6,len(fs))}x","-geometry","+4+4",B/"sheet.jpg")
        else:
            tmp=str(out).replace(".mp4",".tmp.mp4");f=sp.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p","-c:v","libx264","-crf","21","-preset","veryfast",*(["-maxrate","9M","-bufsize","18M"] if WIDE else []),"-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709",tmp],stdin=sp.PIPE)
            for i in range(a,z):
                f.stdin.write(grab(i/FPS))
                if i%60==0:print(i-a,"/",z-a,flush=True)
            f.stdin.close();assert f.wait()==0;os.rename(tmp,out);print("PART DONE",flush=True)
        b.close()
frames=lambda:int(json.load(open(B/"timing.json"))["duration"]*FPS)+2
if cmd=="voice":
    prep();run(sys.executable,R/"kit/voice.py",cwd=B)
    for l in json.load(open(B/"timing.json"))["lines"]:print(l["id"],l["start"]," ".join(f"{w[0]}@{w[1]}" for w in l["words"]))
elif cmd=="stills":prep();[f.unlink() for f in B.glob("s_*.jpg")];film(a,0,None)
elif cmd=="sound":
    run(sys.executable,S/"sound.py",cwd=B,env={**os.environ,"PYTHONPATH":str(R/"kit")})
    run("ffmpeg","-v","error","-y","-i",B/"mix.wav","-af","loudnorm=I=-14:TP=-1.2:LRA=11,aresample=48000",B/"mixn.wav")
elif cmd=="part":film(int(a[0]),int(a[1]),B/a[2])
elif cmd=="worker":  # takes the next missing piece until none is left
    n=frames()
    for i,x in enumerate(range(0,n,PART)):
        lock=B/f"w{i}.lock"
        try:os.close(os.open(lock,os.O_CREAT|os.O_EXCL))
        except FileExistsError:continue
        print("piece",i,flush=True);film(x,min(x+PART,n),B/f"w{i}.mp4")
elif cmd=="film" and WIDE:   # keeps finished pieces; "film fresh" starts over
    prep();n=frames();[f.unlink() for f in B.glob("w*.lock") if a==["fresh"] or not f.with_suffix(".mp4").exists()]
    if a==["fresh"]:[f.unlink() for f in B.glob("w*.mp4")]
    for i in(0,1):sp.Popen([sys.executable,__file__,slug,"worker"],stdout=open(B/f"log{i}","w"),stderr=sp.STDOUT,start_new_session=True)
    print("rendering",n,"frames in",-(-n//PART),"pieces")
elif cmd=="wait" and WIDE:
    N=-(-frames()//PART);g=lambda:len([f for f in B.glob("w*.mp4") if "tmp" not in f.name])
    for _ in range(57):
        if g()>=N:print("DONE");break
        time.sleep(10)
    print(g(),"of",N,"pieces");[print((B/f"log{i}").read_text()[-90:]) for i in(0,1)]
elif cmd=="film":
    prep();n=frames()
    for i,(x,y) in enumerate(((0,n//2),(n//2,n))):
        (B/f"p{i}.mp4").unlink(missing_ok=True);sp.Popen([sys.executable,__file__,slug,"part",str(x),str(y),f"p{i}.mp4"],stdout=open(B/f"log{i}","w"),stderr=sp.STDOUT,start_new_session=True)
    print("rendering",n,"frames")
elif cmd=="wait":
    for _ in range(54):
        if all((B/f"p{i}.mp4").exists() for i in(0,1)):print("DONE");break
        time.sleep(10)
    for i in(0,1):print((B/f"log{i}").read_text()[-160:])
elif cmd=="finish":
    (B/"l.txt").write_text("".join(f"file w{i}.mp4\n" for i in range(-(-frames()//PART))) if WIDE else "file p0.mp4\nfile p1.mp4\n");O=R/"outbox";O.mkdir(exist_ok=True)
    run("ffmpeg","-v","error","-y","-f","concat","-i",B/"l.txt","-i",B/"mixn.wav","-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-b:a","192k","-shortest","-movflags","+faststart",B/"video.mp4")
    r=sp.run([sys.executable,str(R/"tools/check.py"),slug]);
    if r.returncode:sys.exit("Not moved to outbox. Fix the problems above.")
    V=B/"video.mp4";I=R/"kit/intro-wide.mp4"
    if WIDE and I.exists():  # the channel intro goes in front of every long video, after the checks above passed
        V=B/"video_intro.mp4";f="[0:v]setsar=1,fps=30,format=yuv420p[v0];[1:v]setsar=1,fps=30,format=yuv420p[v1];[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];[1:a]aresample=48000,aformat=channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]"
        run("ffmpeg","-v","error","-y","-i",I,"-i",B/"video.mp4","-filter_complex",f,"-map","[v]","-map","[a]","-c:v","libx264","-crf","21","-preset","veryfast","-maxrate","9M","-bufsize","18M","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:a","aac","-b:a","192k","-movflags","+faststart",V);print("intro added")
    shutil.copy(V,O/"video.mp4");shutil.copy(S/"details.json",O/"details.json");print("READY in outbox/")
