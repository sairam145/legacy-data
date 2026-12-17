#!/usr/bin/env python3
"""python3 make.py <slug> voice            voiceover + word timings
   python3 make.py <slug> stills 0 5 12   test frames -> build/<slug>/sheet.jpg
   python3 make.py <slug> sound           soundtrack
   python3 make.py <slug> film            full render in 2 background processes (then: wait)
   python3 make.py <slug> wait            waits up to 9 minutes; repeat until it says DONE
   python3 make.py <slug> finish          join, mix, quality check -> outbox/"""
import sys,os,json,shutil,subprocess as sp,threading,http.server,functools,base64,time,pathlib
R=pathlib.Path(__file__).resolve().parent;FPS=30
slug,cmd,*a=sys.argv[1:];S=R/"scenes"/slug;B=R/"build"/slug;B.mkdir(parents=True,exist_ok=True)
run=lambda *c,**k:sp.run([str(x) for x in c],check=True,**k)
def prep():
    shutil.copy(R/"kit/index.html",B/"index.html");shutil.copy(S/"topic.json",B/"topic.json")
    k=lambda n:(R/"kit"/n).read_text()
    if not (S/"scene.js").exists():return  # voice comes first, the scene later
    (B/"build.js").write_text(k("core.js")+"\n"+k("parts.js")+"\n"+(S/"scene.js").read_text()+"\n"+k("overlay.js"))
def film(a,z,out):
    from playwright.sync_api import sync_playwright
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a):pass
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(H,directory=str(R)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport=dict(width=1080,height=1920))
        pg.on("console",lambda m:print("js:",m.text[:700],flush=True) if m.type=="error" else 0);pg.on("pageerror",lambda e:print("SCENE ERROR",e,flush=True))
        pg.set_default_timeout(180000);pg.goto(f"http://127.0.0.1:{srv.server_port}/build/{slug}/index.html")
        try:pg.wait_for_function("window.ready",timeout=90000)
        except Exception:sys.exit("The scene did not start. See the error above.")
        grab=lambda t:base64.b64decode(pg.evaluate(f"frame({t})").split(",")[1])
        if out is None:
            fs=[]
            for t in a:
                s=time.time();f=B/f"s_{float(t):06.2f}.jpg";f.write_bytes(grab(float(t)));fs.append(f);print(t,round(time.time()-s,2),"s")
            run("montage",*fs,"-resize","40%","-tile",f"{min(6,len(fs))}x","-geometry","+4+4",B/"sheet.jpg")
        else:
            tmp=str(out).replace(".mp4",".tmp.mp4");f=sp.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p","-c:v","libx264","-crf","21","-preset","veryfast","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709",tmp],stdin=sp.PIPE)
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
    (B/"l.txt").write_text("file p0.mp4\nfile p1.mp4\n");O=R/"outbox";O.mkdir(exist_ok=True)
    run("ffmpeg","-v","error","-y","-f","concat","-i",B/"l.txt","-i",B/"mixn.wav","-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-b:a","192k","-shortest","-movflags","+faststart",B/"video.mp4")
    r=sp.run([sys.executable,str(R/"tools/check.py"),slug]);
    if r.returncode:sys.exit("Not moved to outbox. Fix the problems above.")
    shutil.copy(B/"video.mp4",O/"video.mp4");shutil.copy(S/"details.json",O/"details.json");print("READY in outbox/")
