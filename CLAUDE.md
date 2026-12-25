# Legacy Data: how to make one Short

You run unattended. Make ONE new 3D history Short and push it. Do not ask questions.
Quality bar: the two Shorts in `examples/`. Publish nothing weaker. No video is better than a bad one.

## Steps
1. `bash setup.sh`
2. Read `topics.json` and `published.json`. Pick one idea that is not used, and not close to the last 5 videos in subject or structure.
3. Check every fact and number with web search: at least 2 good sources. Drop what you cannot confirm. Say "about" for estimates and "still debated" where it is.
4. Create `scenes/<slug>/` with the four files below.
5. `python3 make.py <slug> voice`, then use the printed word times for everything on screen.
6. Build the scene. `python3 make.py <slug> stills <times>` and LOOK at `build/<slug>/sheet.jpg`. Check at least 16 moments, two rounds or more. Fix what is wrong.
7. `sound`, `film`, `wait` (repeat until DONE), `finish`. Fix every FAIL and repeat.
8. LOOK at `build/<slug>/final.jpg`. If anything is blocked, empty, dark or ugly, fix it.
9. Add the slug to `used` in `topics.json`, then deliver (see the end).

## Files in scenes/<slug>/
- `topic.json`: voice speaker 6, speed 1.03, and 7-9 lines with id, text, gap. Write numbers as `{560|five hundred and sixty}` (shown | spoken).
- `scene.js`: define `terr(x,z)`, build the world with the kit, then `update(t)` and `graphics(t)`. See `scenes/_kit-test/scene.js` for a small one and `examples/*/scene_full.js` for complete ones with special models to borrow.
- `sound.py`: starts with `from soundkit import *`, ends with `finish()`.
- `details.json`: slug, title (under 70 characters), description (2-4 short paragraphs), hashtags (3-5), tags (8-12), slot ("morning" = 10 AM, "afternoon" = 2 PM, "night" = 7 PM New York time, given in your task), sources (2+ links), realistic_ai false.

## Script
- 125-155 words, 45-60 seconds. The first line is a "What if" or a surprising claim, under 4 seconds.
- One number that keeps climbing or falling: height, depth, year, distance, day. It drives the counter and lands on its exact value as it is spoken.
- One fact people will want to argue about or send to a friend. End on the viewer or on an image that leads back to the first frame.
- Each video needs its own angle and shape. Never reuse sentences or the "At X meters" pattern twice in a row: YouTube does not monetize templated videos.
- Plain words. No invented quotes. No real modern people. No gore.

## Picture
- One continuous camera path, no cuts. Something new in view every 3-5 seconds. Start wide and striking: the first frame is the thumbnail.
- Our guide, the traveler in the red cloak (`moveTraveler`), appears in every video, including the first 5 seconds.
- Build at least 2 new models for each video from simple shapes with detail. Do not only rearrange kit parts. Move a good new model into `kit/parts.js` as a function so later videos can use it.
- Real sizes in metres. Show scale with people.
- Camera at least 2 m from every object, never through walls, roofs or trees. Night scenes must stay easy to see on a phone.
- Counter top left (`counter`), callouts top right (`callouts`, one at a time), cyan tags on real objects (`tag`). Keep tags between y 560 and 1180. Captions are automatic at the bottom: keep the main subject above them.

## Sound
- Use `pad`, `drum`, `ostinato`, `whoosh`, `steps`, `taps`, `waves`, `chime`. Change the mood in each part.
- Never use constant noise or a long hum. Rain, stones and crowds are many separate small sounds.

## Kit quick list
core: `LM(color)`, `mesh(geo,mat,x,y,z)`, `sc(mesh,sx,sy,sz)`, `inst(geo,mat,[[x,y,z,sx,sy,sz,turn]],colorFn)`, `box`, `prism()`, `cyl`, `merge`, `mat(opts,glsl)`, `marble trav grey wood dark gold white red`, `person(cloth,long)`, `crowd(geo,walkers(n,x0,x1,z0,z1,seed),colors)`, `trees(oak|cyp,n,x0,x1,seed,near,far)`, `kf(keys,t)`, `ss(a,b,t)`, `at(lineId,word)`, `L[id].start/.end`, `DUR`, `S.fog.density`
parts: `ground(kind)`, `sea`, `houses`, `temple`, `colosseum`, `lighthouse`, `castle`, `pyramid`, `palms`, `ship/rowShip`, `mamG`
frame: `moveTraveler`, `updateCrowds`, `updateBirds`, `moveCamera(CK,t,dx)`, `aimShadows(x,y,z,radius)`
Everything must be a pure function of `t`. Use `hash(i,seed)`, never Math.random.

## Deliver
    git checkout -b claude/outbox-<slug>
    git add scenes topics.json kit && git add -f outbox/video.mp4 outbox/details.json
    git commit -m "Short: <title>" && git push -u origin claude/outbox-<slug>
GitHub uploads it to YouTube. Change nothing in `.github`, `tools`, `config.json` or `published.json`.
Also send the video to the user with SendUserFile and one line: title and slot.
If the push fails, still send the video and say the push failed.
If you cannot reach the quality bar, push nothing and say why in two sentences.

## Daily schedule (fixed)
- 10 AM: Short (slot "morning"). 2 PM: Short (slot "afternoon"). 7 PM: 10-minute video (slot "night").
- Videos are uploaded scheduled to go public at their slot time. Every description ends with its hashtags.
- Any topic is allowed if it can go viral: ancient history, mysteries, wars, and current geopolitics. For current events: two independent reputable sources for every claim, no opinion, no side-taking, no invented quotes, real modern people only as named facts (never voiced, never shown as 3D likenesses).

## The 10-minute video (slot "night")
- `topic.json` with `"format":"wide"`, speed 0.97, 60-80 lines, voice total 610-660 s (10 min 10 s at least). Chapters every 60-90 s.
- `"overlay":"overlay-wide.js"`. `scene.js` defines `SH` (shots with `[start, camFrom, lookFrom, camTo, lookTo]`), `shotAt(t)`, `window.SHT`, `update(t,i)`, `graphics(t)` with `chapter(...)`, `counter`, `callouts`, and `window.thumb` for the thumbnail. See `scenes/easter-island-walking/` and `scenes/carpathia-rescue/`.
- `film fresh`, then `wait` until every piece is done, `finish`, then `python3 tools/thumb.py <slug>` and copy `build/<slug>/thumbnail.jpg` to `outbox/thumbnail.jpg` (add it with `git add -f`).
- Same quality rules: new world, new models, checked facts, LOOK at stills before the full render.
