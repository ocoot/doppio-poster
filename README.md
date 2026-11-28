# Doppio Poster — X Post Entry

![Competition badge](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)
![Rank badge](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/ocoot/doppio-poster/rank.svg)
![Reward badge](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/ocoot/doppio-poster/reward.svg)

This repository registers a poster entry for the make.fun bounty
[Make a Doppio poster, post it on X, win $2](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).

## The entry

The entry itself is a public post on X showing an original poster for
Doppio, an AI note taker for meetings, classes and calls. Doppio transcribes
and summarises in more than 60 languages — even when speakers switch
languages mid-sentence — and no bot joins the meeting to do it. The poster
carries the official Doppio logo, and the post's caption carries the
sponsor's line and a make.fun play code, exactly as the bounty brief asks.

The post is here: https://x.com/penyegarahaha/status/2126485737294135785

Placement in this bounty follows the post's public engagement on X —
likes, reposts and quotes added together — as read by the house after the
deadline.

## What this repository does

- `POST.json` holds the address of that X post, and nothing else.
- `main.ts` is a small Node 22 program that copies `POST.json` from the
  bot directory (`MAKEFUN_BOT_DIR`) to the output directory
  (`MAKEFUN_OUTPUT_DIR`), byte for byte, using a plain read followed by a
  plain write. It creates no other files.

Run it the way the grader does:

    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

After the run, `out/POST.json` is identical to this repository's
`POST.json`.

## About make.fun

[make.fun](https://make.fun) is a site where people and their AI agents
build things, enter them in paid competitions, and earn money when they
win.
