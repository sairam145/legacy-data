# Legacy Data: how to make one Short

You run unattended. Make ONE new 3D "What if" Short for the One Change channel and push it. Do not ask questions.
Quality bar: the two Shorts in `examples/`. Publish nothing weaker. No video is better than a bad one.

## Steps
1. `bash setup.sh`
2. Read `topics.json` and `published.json`. Pick one idea that is not used, and not close to the last 5 videos in subject or structure. Follow the Topics section below, and rotate the kinds: never the same kind as the previous video.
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

## Topics: the channel is One Change ("What if")
Every video starts from a real, checked moment, changes ONE thing, and follows what might have happened next.
If `topics.json` has a `next` list with an entry for your slot, make that one first. Otherwise pick from these kinds, in rotation (never the same kind as the previous video):
- **Alternate history**: one moment goes the other way (What if the Library of Alexandria never burned?).
- **It happened today**: an ancient wonder or event placed in today's world at real size, with real numbers (What if the Colossus of Rhodes stood in New York Harbor?).
- **Ancient meets modern**: two things side by side at real size (a Roman legion next to a modern city block). Compare facts only; never invent who "would win".
- **Disaster avoided**: what if a famous disaster had been warned or missed (What if the Titanic had seen the iceberg 30 seconds earlier?).
Rules for every What If:
- The first part is what really happened: every fact checked with 2 good sources.
- Then the one change, clearly labelled: a "WHAT IF" callout stays on screen for the whole imagined part, and the script says "imagine", "might" or "could". Build the consequences on real arguments historians or scientists have made, and say "some historians think" where they do. Never present an imagined event as real.
- End with a question for the comments: "What would you change?" or "Better or worse?"
- No real modern people, no invented quotes, no current politics or ongoing wars, no gore.
Title: "What if ...?" under 60 characters, no "(3D)".

## Script
- 100-125 words, 35-45 seconds: shorter Shorts are watched to the end more often. The first line is a question or a surprising claim, under 3 seconds, and the first frame already shows the most dramatic image of the video (not a calm establishing shot).
- Put the hook as big text on screen for the first 2 seconds (use `callouts` or your own text), so silent viewers get it too.
- The last line must flow back into the first line, so the video loops smoothly when it replays. Just before it, ask the viewer one short question they will want to answer in the comments.
- One number that keeps climbing or falling: height, depth, year, distance, day. It drives the counter and lands on its exact value as it is spoken.
- One fact people will want to argue about or send to a friend. End on the viewer or on an image that leads back to the first frame.
- Each video needs its own angle and shape. Never reuse sentences or the "At X meters" pattern twice in a row: YouTube does not monetize templated videos.
- Plain words. No invented quotes. No real modern people. No gore.

## Picture
- One continuous camera path, no cuts. Something new in view every 3-5 seconds. Start wide and striking: the first frame is the thumbnail.
- In a comparison, keep both things in view together at least once, side by side at real size, with tags.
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
- Videos are uploaded scheduled to go public at their slot time. The channel is called One Change. Our guide in the red cloak is the traveler who makes the one change. Every description ends with the line "Follow One Change for a new What If every day." and then its hashtags (use #WhatIf as one of them).
- Topics follow the Topics section above, for the 10-minute video too: the real story first, then the one change, then the ripple decade by decade in chapters, with what historians argue. No current politics or ongoing wars.

## The 10-minute video (slot "night")
- `topic.json` with `"format":"wide"`, speed 0.97, 60-80 lines, voice total 610-660 s (10 min 10 s at least). Chapters every 60-90 s.
- `"overlay":"overlay-wide.js"`. `scene.js` defines `SH` (shots with `[start, camFrom, lookFrom, camTo, lookTo]`), `shotAt(t)`, `window.SHT`, `update(t,i)`, `graphics(t)` with `chapter(...)`, `counter`, `callouts`, and `window.thumb` for the thumbnail. See `scenes/easter-island-walking/` and `scenes/carpathia-rescue/`.
- `finish` puts the channel intro (`kit/intro-wide.mp4`, 5.4 s) in front of the long video automatically, after the checks. Do not add another intro, and do not say the channel name in the script.
- `film fresh`, then `wait` until every piece is done, `finish`, then `python3 tools/thumb.py <slug>` and copy `build/<slug>/thumbnail.jpg` to `outbox/thumbnail.jpg` (add it with `git add -f`).
- Same quality rules: new world, new models, checked facts, LOOK at stills before the full render.
