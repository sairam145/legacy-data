"""Runs in GitHub Actions. Uploads outbox/video.mp4 with its details. Needs the secret YT_TOKEN."""
import json,os,sys,datetime as dt
from zoneinfo import ZoneInfo
TZ=ZoneInfo("America/New_York");HOUR={"morning":10,"afternoon":14,"night":19}
def when(slot,used,now):
    day=now.astimezone(TZ).date()
    while True:
        w=dt.datetime.combine(day,dt.time(HOUR[slot]),TZ)
        if w>now+dt.timedelta(minutes=20) and w.isoformat() not in used:return w
        day+=dt.timedelta(days=1)
def body(d,mode,w):
    st={"privacyStatus":"public" if mode=="public" else "private","selfDeclaredMadeForKids":False,"containsSyntheticMedia":bool(d.get("realistic_ai",False))}
    if mode=="scheduled":st["publishAt"]=w.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    return {"snippet":{"title":d["title"],"description":d["description"]+"\n\nSources: "+", ".join(d["sources"])+"\n\n"+" ".join("#"+h.strip("# ").replace(" ","") for h in d["hashtags"]),"tags":d["tags"],"categoryId":"27","defaultLanguage":"en"},"status":st}
def main():
    log=json.load(open("published.json"));d=json.load(open("outbox/details.json"));mode=json.load(open("config.json"))["mode"]
    if d.get("publish_now"):mode="public"  # one-off: go public at once instead of waiting for the slot
    if any(p["slug"]==d["slug"] for p in log):return print("Already uploaded:",d["slug"])
    if not os.environ.get("YT_TOKEN"):sys.exit("YouTube sign-in is not set up: add the YT_TOKEN secret, then re-run this job. The video is safe in this branch.")
    w=when(d["slot"],{p.get("publish") for p in log},dt.datetime.now(dt.timezone.utc))
    from google.oauth2.credentials import Credentials
    from google.auth.transport.requests import Request
    from googleapiclient.discovery import build
    from googleapiclient.http import MediaFileUpload
    c=Credentials.from_authorized_user_info(json.loads(os.environ["YT_TOKEN"]),["https://www.googleapis.com/auth/youtube.upload"]);c.refresh(Request())
    r=build("youtube","v3",credentials=c).videos().insert(part="snippet,status",body=body(d,mode,w),media_body=MediaFileUpload("outbox/video.mp4",chunksize=8<<20,resumable=True));res=None
    while res is None:_,res=r.next_chunk(num_retries=5)
    if os.path.exists("outbox/thumbnail.jpg"):
        try:build("youtube","v3",credentials=c).thumbnails().set(videoId=res["id"],media_body=MediaFileUpload("outbox/thumbnail.jpg")).execute()
        except Exception as e:print("thumbnail not set:",e)
    log.append({"slug":d["slug"],"title":d["title"],"id":res["id"],"mode":mode,"publish":w.isoformat() if mode=="scheduled" else None});json.dump(log,open("published.json","w"),indent=1);print("UPLOADED https://youtu.be/"+res["id"],mode,w)
if __name__=="__main__":main()
