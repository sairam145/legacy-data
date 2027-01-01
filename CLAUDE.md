# Legacy Data: how to make one Short

You run unattended. Make ONE new Short for the One Change channel and push it. Do not ask questions.
The look is REAL: archive photos and film frames of real events, not cartoon 3D. 3D is only for what no camera ever saw (a map, a cut-away, the imagined part).
Publish nothing that looks cheap. No video is better than a bad one.

## Steps
1. `bash setup.sh`
2. Read `topics.json` and `published.json`. Pick one idea that is not used, and not close to the last 5 videos in subject or structure. Follow the Topics section below.
3. Check every fact and number with web search: at least 2 good sources. Drop what you cannot confirm. Say "about" for estimates and "still debated" where it is.
4. Find the photos (see Photos). Download them into `scenes/<slug>/img/` and LOOK at every one with Read before you use it.
5. Create `scenes/<slug>/` with the four files below.
6. `python3 make.py <slug> voice`, then use the printed word times for everything on screen.
7. Build the scene. `python3 make.py <slug> stills <times>` and LOOK at `build/<slug>/sheet.jpg`. Check at least 16 moments, two rounds or more. Fix what is wrong.
8. `sound`, `film`, `wait` (repeat until DONE), `finish`. Fix every FAIL and repeat.
9. LOOK at `build/<slug>/final.jpg`. If anything is blocked, empty, dark, blurry or ugly, fix it.
10. Thumbnail (every video, Shorts too): define `window.thumb` in scene.js, run `python3 tools/thumb.py <slug>`, LOOK at `build/<slug>/thumbnail.jpg`, copy it to `outbox/thumbnail.jpg`.
11. Add the slug to `used` in `topics.json` (and remove your `next` entry if you used one), then deliver (see the end).

## Files in scenes/<slug>/
- `topic.json`: voice speaker 6, speed 1.03, and 7-9 lines with id, text, gap. Write numbers as `{560|five hundred and sixty}` (shown | spoken). Natural voice (see Voice below): a line may set its own `speed`, `pause` or `"breath": false`.
- `scene.js`: for a photo video, `function terr(){return -50}`, `await photos([...])`, an empty `update(t)` that parks the camera, and `graphics(t)` that draws `shot(...)`s, then counter, callouts and tags. See `scenes/_photo-test/scene.js`. 3D scenes: see `scenes/colossus-new-york-harbor/` and `scenes/_kit-test/`.
- `img/`: the photos, each JPG at most 2400 px on its long side (resize with PIL), plus `img/credits.txt`: file, title, author, license, source page URL.
- `sound.py`: starts with `from soundkit import *`, ends with `finish()`.
- `details.json`: slug, title (the hook, then 2-3 hashtags, under 100 characters; see Title), description (2-4 short paragraphs, then a "Photos:" line crediting every non-public-domain photo with author and license), hashtags (3-5), tags (8-12), slot ("morning" = 10 AM, "afternoon" = 2 PM, "night" = 7 PM New York time, given in your task), sources (2+ links), realistic_ai false.

## Topics: the channel is One Change
Every video finds ONE decision, accident or argument from real history that still shapes the viewer's life today, shows what really happened, and asks what would be different if it had gone the other way.
LEAD WITH THE PRESENT, NOT THE PAST. Nobody cares about a random year until they know why it affects them now.
- Not "The 1884 Meridian Conference" but "Why your phone's clock works like this (and the 1884 argument behind it)".
- The title, the thumbnail and the first line all start from something the viewer knows, uses or sees today: their phone, their money, their map, their language, their food, their flights, their country's borders.
If `topics.json` has a `next` entry for your slot, make that one first. Otherwise pick from `ideas`, favouring what people love and can see in real photos:
- The World Wars and their turning points (a decision, a code, a weather forecast, a wrong turn) and what they changed in today's world.
- The Cold War, the space race, the Moon landing, the fall of the Berlin Wall.
- Famous disasters and near misses (Titanic, Hindenburg, Apollo 13, Chernobyl) and the safety rules we have because of them.
- Inventions and standards we use every day (time zones, the QWERTY keyboard, the shipping container, penicillin, the internet).
- Ancient history only when it has a strong link to today and good photos of the real place.
Rules:
- The first part is what really happened: every fact checked with 2 good sources, shown with real photos of it.
- Then the one change, clearly labelled: a "WHAT IF" callout stays on screen for the whole imagined part, and the script says "imagine", "might" or "could". Build it on real arguments historians have made ("some historians think"). Never present an imagined event as real.
- End with a question for the comments, then a line that leads back to the first line.
- Real historical public figures may appear in real archive photos. No invented quotes, no living private people, no current politics or ongoing wars, no gore, no bodies or casualties on screen, no symbols of hate shown large (crop or blur them).
Title: present first, the hook part under 60 characters, curiosity without lying, then 2-3 hashtags at the end of the title itself (whole title under 100 characters). Shorts end with `#history #shorts` or one topic tag plus `#shorts`; the 10-minute video ends with `#history` and one topic tag, no `#shorts`. Examples: "Why your phone's clock works like this #history #shorts", "Your passport exists because of World War One #history #ww1", "The forecast that decided D-Day #dday #shorts". No "(3D)". The same hashtags also go in `hashtags`.

## Script
- 95-115 words, 35-45 seconds (the natural pauses and breaths add about 3 seconds). The first line speaks to the viewer's present in under 3 seconds ("Your phone's clock is set by an argument from 1884."), and the first frame already shows the most striking real photo of the video.
- Put the hook as big text on screen for the first 2 seconds, so silent viewers get it too.
- One number that keeps climbing or falling (year, distance, days, people). It drives the counter and lands on its exact value as it is spoken.
- One fact people will want to argue about or send to a friend.
- Just before the end, one short question for the comments; the last line flows back into the first so the loop is smooth.
- Each video needs its own angle and shape. Never reuse sentences or patterns from the last videos: YouTube does not monetize templated videos.
- Plain words. No invented quotes.

## Photos
- Search Wikimedia Commons first (commons.wikimedia.org: most US government photos, National Archives, Library of Congress, NASA, US Navy and Army, and anything before 1930 are public domain), then NASA, the Library of Congress and the US National Archives. Use only public domain, CC0, CC BY or CC BY-SA, and record the license in `img/credits.txt`. Never use news-agency, Getty, AP or stock photos, screenshots from films, or anything whose license you cannot see.
- Use the Commons API (commons.wikimedia.org/w/api.php) with a User-Agent header, one request every 3-5 s, and retry 429 errors after 15-60 s. Full-text search is often "too busy": list a category's files instead (generator=categorymembers). Download the 1920 px thumbnail, not the original (prop=imageinfo&iiurlwidth=1920 gives thumburl): originals get refused with 429. Keep each download script under 8 minutes or run it in the background. See `scenes/dday-weather-forecast/` for a finished photo Short. If downloads are refused by the network settings, make the video in 3D instead (realistic materials, real places, no cartoon guide), and tell the user in the notification that photo downloads were blocked and that upload.wikimedia.org and commons.wikimedia.org need to be allowed under Settings > Capabilities.
- 8-14 photos for a Short. Real and specific: the actual ship, the actual room, the actual crowd, not a generic illustration. Colour or black and white both fine; `bw:true` for old tinted scans.
- No blurry, tiny, watermarked or heavily damaged images. A painting is fine when labelled "PAINTING, 1890" in a callout.

## Voice: sound like a person telling a story, not reading
- `kit/voice.py` speaks each sentence on its own, leaves a real pause after it (longer after a question), and adds a soft breath before longer sentences and lines. This only works if the script gives it places to breathe:
- Write for the ear: short sentences, mostly 4-12 words, mixed with a few longer ones. Use full stops where a storyteller would stop; a very short sentence after a long one lands hard ("Passenger airships never did.").
- Change the pace with the mood: set `speed` per line, about 1.06 for quick context, 1.00-1.03 normal, 0.94-0.98 for the dramatic moment, the reveal and the closing question. Never the same speed on every line.
- Vary `gap` between lines: 0.25 inside a run of facts, 0.5-0.7 before a big turn (the disaster, the "imagine", the question).
- Read the `heard:` lines after `voice`, and listen for rushing: if two sentences run together, split them.

## Picture
- `shot(name,t,t0,t1,{from,to,fit,bw})`: every shot moves (slow zoom or pan, at least 8% change), lasts 2.5-5 s and crossfades into the next (overlap 0.35 s). Aim the zoom at the faces or the object the script names at that moment.
- Landscape photos in the vertical frame: crop to the subject with `from`/`to`, or `fit:true` to show the whole photo on a blurred copy of itself when the whole scene matters.
- Maps, comparisons and the imagined part may use 3D or drawn graphics (`line3`, `tag`, the kit models), in a realistic style. The first frame is a real photo.
- Counter top left (`counter`), callouts top right (`callouts`, one at a time), cyan tags on real things (`tag` in 3D; in photos draw your own arrow and label). Keep tags between y 560 and 1180. Captions are automatic at the bottom: keep faces and the main subject above them.

## Thumbnail (every video)
- `window.thumb=()=>makeThumb(()=>shot('best.jpg',1,0,2,{from:[cx,cy,z],to:[cx,cy,z]}),['LINE 1','LINE 2','LINE 3'],[WH,YE,WH]);` in scene.js (3D: draw `update(t);R.render(S,C);X.drawImage(R.domElement,0,0)` instead).
- One real, dramatic photo with one clear subject (a face, a ship, an explosion of light), 2-3 lines and at most 6 words of huge text that state the present-day hook ("YOUR PHONE CLOCK", "BECAUSE OF 1884"). The text must not cover the subject's face. It must read on a phone at the size of a thumb.

## Sound
- Use `pad`, `drum`, `ostinato`, `whoosh`, `steps`, `taps`, `waves`, `chime`. Change the mood in each part.
- Never use constant noise or a long hum. Rain, gunfire, engines, stones and crowds are many separate small sounds.

## Kit quick list
photos: `await photos([names])`, `shot(name,t,t0,t1,{from:[cx,cy,zoom],to:[cx,cy,zoom],fit,bw})`, `makeThumb(drawFn,lines,colors)`
core: `LM(color)`, `mesh(geo,mat,x,y,z)`, `sc(mesh,sx,sy,sz)`, `inst(geo,mat,[[x,y,z,sx,sy,sz,turn]],colorFn)`, `box`, `prism()`, `cyl`, `merge`, `mat(opts,glsl)`, `marble trav grey wood dark gold white red`, `person(cloth,long)`, `crowd(geo,walkers(n,x0,x1,z0,z1,seed),colors)`, `trees(oak|cyp,n,x0,x1,seed,near,far)`, `kf(keys,t)`, `ss(a,b,t)`, `fade(t,a,b)`, `at(lineId,word)`, `L[id].start/.end`, `DUR`, `tx(text,x,y,font,color,align,outline)`
parts: `ground(kind)`, `sea`, `houses`, `temple`, `colosseum`, `lighthouse`, `castle`, `pyramid`, `palms`, `ship/rowShip`, `steelShip`, `warshipG`, `landingCraft`, `tourBoat`, `libertyGeo`, `colossusGeo`, `segG`, `ellG`
frame: `updateCrowds`, `updateBirds`, `moveCamera(CK,t,dx)`, `aimShadows(x,y,z,radius)`
Everything must be a pure function of `t`. Use `hash(i,seed)`, never Math.random.

## Deliver
    git checkout -b claude/outbox-<slug>
    git add scenes topics.json kit && git add -f outbox/video.mp4 outbox/details.json outbox/thumbnail.jpg
    git commit -m "Short: <title>" && git push -u origin claude/outbox-<slug>
GitHub uploads it to YouTube with the thumbnail. Change nothing in `.github`, `tools`, `config.json` or `published.json`.
Also send the video and the thumbnail to the user with SendUserFile and one line: title and slot.
If the push fails, still send the video and say the push failed.
If you cannot reach the quality bar, push nothing and say why in two sentences.

## Daily schedule (fixed)
- 10 AM: Short (slot "morning"). 2 PM: Short (slot "afternoon"). 7 PM: 10-minute video (slot "night").
- Videos are uploaded scheduled to go public at their slot time. The channel is called One Change. Every description ends with the line "Follow One Change for the one decision behind the world you live in." and then its hashtags (#History as one of them).
- Topics follow the Topics section above, for the 10-minute video too: today's world first, then the real story in chapters with real photos, the one change, and what historians argue it would have meant. No current politics or ongoing wars.

## The 10-minute video (slot "night")
- `topic.json` with `"format":"wide"`, speed 0.97 (vary it per line as in Voice), 60-80 lines, voice total 610-660 s (10 min 10 s at least). Chapters every 60-90 s.
- `"overlay":"overlay-wide.js"`. Photo video: 60-120 photos, each shot 4-8 s, `shot()` works in the wide frame too. Define `window.SHT` as the list of `[start,end]` of your shots, `graphics(t)` with `chapter(...)`, `counter`, `callouts`, and `window.thumb` (1920x1080). 3D references: `scenes/easter-island-walking/` and `scenes/carpathia-rescue/`.
- `finish` puts the channel intro (`kit/intro-wide.mp4`, 5.4 s) in front of the long video automatically, after the checks. Do not add another intro, and do not say the channel name in the script.
- `film fresh`, then `wait` until every piece is done, `finish`, then the thumbnail as in step 10.
- Same quality rules: real photos, checked facts, LOOK at stills before the full render.
