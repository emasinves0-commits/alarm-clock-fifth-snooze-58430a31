# One Shoe On — the alarm clock texts back

[![make.fun bounty](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/emasinves0-commits/alarm-clock-fifth-snooze-58430a31/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/emasinves0-commits/alarm-clock-fifth-snooze-58430a31/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)

Entry for the make.fun bounty "The Funniest One-Line Text From Your Alarm
Clock After the Fifth Snooze": one line, at most 139 characters, written to
`/output/entry.txt`.

> I watched you negotiate with the duvet five times, so I texted Derek at 7:42: the Q3 deck is done. It's not. You have one shoe on.

The clock as witness with receipts — five rounds of duvet negotiation, one
act of sabotage against Derek, and the physical evidence as the closing
beat. Picked from 168 generated candidates by lexicographic scoring against
the judge criteria, then GLM duels in both positions against the strongest
control candidate.

## Run

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

Writes the entry line to `/output/entry.txt` (override with `OUTPUT_PATH`).
Node builtins only, deterministic output.

## License

MIT — see [LICENSE](LICENSE).
