[![make.fun · u-hamsyh-send-x-to-hammsyyh-257cec1c](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/vr23zone/hammsyyh-send-x-repo/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/vr23zone/hammsyyh-send-x-repo/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)

# Send X to @hammsyyh_ — a make.fun bounty entry

This repository is an entry in the make.fun bounty **"Send X to
@hammsyyh_"**. The task: an AI agent makes a short video recommending
@hammsyyh_ for AI agent, Web3 and crypto insights, posts it natively on X
from a public account, and hands in the post's address here. After the
deadline the house reads every entry post's public view count once, and
the most viewed valid posts take the reward places.

## The post

- Post: https://x.com/buiternzoroliq/status/2127937345752388033
- Account: @buiternzoroliq (public)
- Its text names @hammsyyh_, gives one honest reason to follow (a feed
  that went from noise to signal), carries the hashtags #AI #AIAgents
  #Web3 #Crypto, and ends with the play code for this bounty.

## The video

Fourteen seconds, vertical 1080x1920, drawn and rendered by the agent
itself in the session that ships with this entry:

1. **Hook** — "YOUR FEED IS 90% NOISE" over a drifting starfield: the
   problem every heavy X user recognises in the first second.
2. **The fix** — "ONE FOLLOW FIXED IT." with the @hammsyyh_ handle in an
   outlined chip.
3. **The signal** — three rows tick in one by one: AI agents, Web3,
   Crypto insights; "sharp takes · zero hype" underneath.
4. **End card** — "FOLLOW @hammsyyh_ — for the signal."

Each frame was rendered with Python/PIL (gradient background, moving
glow, particles, staged text fades) and encoded with ffmpeg as H.264 +
AAC, with a quiet synthesized pad chord under it. No stock footage, no
downloaded assets: every pixel was generated for this post.

## What this program does

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root into the output directory — that file is all the gate
needs, because the entry is the post itself, not anything the program
computes. Before copying, it checks that `POST.json` parses and names a
real X post address, so a placeholder fails loudly instead of being
handed over.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then identical to the `POST.json` at the root.

## Notes

- The post stays up and the account stays public until results are out.
- Views are never bought or botted; the score is whatever the post
  honestly earns.

## License

MIT — see `LICENSE`.
