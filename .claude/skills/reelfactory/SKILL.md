---
name: reelfactory
description: Build a week of short vertical revision videos (reels) with captions, follow-up answers and voiceover scripts. Use when the user types /reelfactory or asks for revision reels or another week of reel content.
argument-hint: "[subject, level and week, e.g. GCSE maths week 2: fractions and ratio]"
---

# Reel factory

Request: $ARGUMENTS

Makes silent 1080 × 1920 MP4s, 32 seconds each: hook, question, pause, common mistake, method, answer. The renderer is `reels/render.js`, the design is `reels/template.html`, and `reels/week-1/` is the worked example.

## Steps

1. If the subject or level is missing, ask for it. Default to seven reels in the next unused `reels/week-N/` folder. Never overwrite an existing week.
2. Read `reels/week-1/reels.json` and `reels/week-1/README.md`, and check earlier weeks so topics don't repeat.
3. Check the topics against the exam board's current specification. If it can't be opened, say so in the README and the reply, and put no unit, tier or calculator claims in the videos.
4. Write `reels/week-N/reels.json` with original questions, never copied from past papers. Fields:
   - `id`: file name, starting with the day number
   - `hook`: two short lines split with `<br>`; it must not hint at a wrong answer
   - `q`: the question
   - `trap`: lines of the common mistake. Only the last line is crossed out, so that line must be the wrong one
   - `why`: why the mistake is wrong
   - `steps`: three `[working, label]` pairs
   - `answer`, `tip`
   - `fig`: leave out. It only draws week 1's 6 km by 8 km triangle; a new diagram needs a template change
5. Check every answer by calculation, including follow-up questions in captions.
6. Preview from the repository root: `node reels/render.js reels/week-N --stills <existing scratch folder>`. Look at the images. Fix any "outside safe area" warning, overlap or awkward line break.
7. Render: `node reels/render.js reels/week-N`. Seven reels take about 90 seconds. Check each file is 32 seconds, and look at frames from the finished videos.
8. Write `reels/week-N/README.md` in the week 1 layout: caption, answer to the caption question and voiceover for each day.
9. Send the user the videos and README. Say what was not verified. Do not post anything to social media.

Needs Playwright with Chromium, FFmpeg and the Inter font.
