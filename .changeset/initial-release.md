---
"@nicia-ai/prose-diff": minor
---

Initial release: pure markdown block-diff engine extracted from Corpus —
block parsing (`parseBlocks`/`parseBlocksWithRanges`), content-first block
matching (`matchBlocks`), order-preserving block alignment (`alignBlocks`),
block-level suggestion hunks (`diffSuggestion`/`diffToHunks`/`applyHunks`),
and a line-level prose diff (`lineDiff`/`diffSequences`) for rendering
within a hunk.
