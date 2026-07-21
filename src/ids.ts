// Branded identifier for a block within a document version. Block ids are
// derived, non-canonical side state: minted by the block matcher when a new
// block appears and carried forward across versions so comment / suggestion
// anchors survive edits and moves.
//
// The brand is type-level only (zero runtime cost — the constructor is an
// identity function). Mirrors the branding pattern of the host application
// this engine was extracted from; construct via `asBlockId` at a boundary,
// never with a bare `as` cast elsewhere.

declare const brand: unique symbol;
type Branded<B extends string> = Readonly<{ [brand]: B }>;
export type Id<B extends string> = string & Branded<B>;

export type BlockId = Id<"BlockId">;

export const asBlockId = (s: string): BlockId => s as BlockId;
