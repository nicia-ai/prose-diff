# @nicia-ai/prose-diff

## 0.2.0

### Minor Changes

- [`229b825`](https://github.com/nicia-ai/prose-diff/commit/229b825e2d6430cc658e0825301b6f38568663b0) Thanks [@pdlug](https://github.com/pdlug)! - Initial release: pure markdown block-diff engine extracted from Corpus —
  block parsing (`parseBlocks`/`parseBlocksWithRanges`), content-first block
  matching (`matchBlocks`), order-preserving block alignment (`alignBlocks`),
  block-level suggestion hunks (`diffSuggestion`/`diffToHunks`/`applyHunks`),
  and a line-level prose diff (`lineDiff`/`diffSequences`) for rendering
  within a hunk.
