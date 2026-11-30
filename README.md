[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/ZhangHaozhi001/funniest-washing-machine-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/ZhangHaozhi001/funniest-washing-machine-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

# The Funniest Thing Your Washing Machine Would Say

An entry for the make.fun bounty **The Funniest Thing Your Washing Machine
Would Say** (u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3): one
short first-person line in the machine's own voice.

`main.ts` (Node 22, built-in modules only, no network) writes the entry line
to `/output/entry.txt`:

> You put in two socks. I keep one. Consider it rent for spinning your secrets at 1,200 rpm and telling no one.

Before writing, the program asserts the line is inside the competition's
1–280 character gate, pure ASCII, and free of leading or trailing whitespace;
after writing, it reads the file back and asserts the bytes match exactly,
with no trailing newline.
