export { alignBlocks, type BlockAlignment } from "./block-align";
export {
  type Block,
  BLOCK_KINDS,
  type BlockKind,
  type BlockOrigin,
  computeIdf,
  matchBlocks,
  type MatchedBlock,
  type MatchResult,
  MODIFIED_SIMILARITY_THRESHOLD,
  type NextBlock,
  signature,
  tokenSimilarity,
} from "./block-match";
export {
  BLOCK_PARSER_VERSION,
  parseBlocks,
  parseBlocksWithRanges,
  type ParsedBlock,
  processor,
} from "./block-parse";
export { type DiffLine, type DiffOp, diffSequences, lineDiff } from "./diff";
export { frontmatterLength } from "./frontmatter";
export { asBlockId, type BlockId, type Id } from "./ids";
export {
  applyHunks,
  type ApplyHunksInput,
  computeProposalOutcome,
  CREATE_PROPOSAL_BASE_VERSION,
  diffSuggestion,
  diffToHunks,
  type Hunk,
  HUNK_OPS,
  type HunkOp,
  isCreateProposal,
  MAX_HUNKS_PER_SUGGESTION,
  type ProposalOutcome,
  type ProposalStatus,
  SUGGESTION_GRANULARITIES,
  type SuggestionDiff,
  type SuggestionGranularity,
} from "./suggestion";
