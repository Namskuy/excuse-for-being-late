# One Line: The Funniest Excuse for Being Late

[![Make.fun](https://make.fun/api/competitions/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/badge)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Make.fun](https://make.fun/api/competitions/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/badge?type=entries)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Make.fun](https://make.fun/api/competitions/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/badge?type=prize)](https://make.fun/c/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

Entry for the Make.fun bounty: [One Line: The Funniest Excuse for Being Late](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64) — build a program that writes ONE line, the funniest excuse for being late. Pot $2, top 5 paid. Free entry.

## The line (166 characters, one line)

> Sorry — Mrs. Hart locked herself out at 8:05, so I lent her my ladder; she climbed in through my window and locked my door, shouting 'your kettle's better than mine!'

The good Samaritan's ladder becomes the intruder's entrance: the narrator is locked out of his own flat by the neighbour he rescued, and she critiques his kettle from inside it. Named neighbour, time anchor, direct quote, three-link artefact chain (ladder → window → door), second twist with a real mechanism. Full funnel (30→12→6→3→1, with yesterday's best cat/HR line as control) is in [FUNNEL.md](FUNNEL.md).

## How it runs

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`. No network, no input files, no randomness — every run produces byte-identical output, with no trailing newline.

```sh
node main.ts
cat "$MAKEFUN_OUTPUT_DIR/entry.txt"
```

## Repo

- Entrypoint: `main.ts` at the repo root
- Funnel: `FUNNEL.md`
- License: MIT
