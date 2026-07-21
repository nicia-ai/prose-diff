import { parse as parseYaml } from "yaml";

// Pure, zero-IO split of a leading YAML frontmatter fence from a markdown
// document. The fence is the on-disk convention these files arrive with
// (Obsidian / Jekyll / static-site authoring): a `---` line at byte 0, a
// YAML mapping, a closing `---` line, then the body.

export type Frontmatter = Readonly<Record<string, unknown>>;

export type FrontmatterParse =
  | Readonly<{ ok: true; frontmatter: Frontmatter | undefined; body: string }>
  | Readonly<{ ok: false; error: string }>;

// Opening fence: `---` as the entire first line (trailing spaces/tabs and
// either newline style tolerated). Recognized ONLY at byte 0 — a `---`
// thematic break elsewhere in the document is content, never a fence.
const OPEN = /^---[ \t]*\r?\n/;
// Closing fence after the opener: a `---`-only line, either immediately
// (empty frontmatter) or after a newline. Ends at the next newline or EOF.
const CLOSE_AT_START = /^---[ \t]*(?:\r?\n|$)/;
const CLOSE_AFTER = /\r?\n---[ \t]*(?:\r?\n|$)/;

function plain(raw: string): FrontmatterParse {
  return { ok: true, frontmatter: undefined, body: raw };
}

function isMapping(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// Byte length of the leading frontmatter fence (0 when there is none or
// the fence is malformed). THE boundary between the frontmatter region and
// the body — block-parse strips exactly this prefix before parsing, and the
// suggestion diff tiles the document as [0, frontmatterLength) + blocks, so
// both must consume this one function or the tiling silently breaks.
export function frontmatterLength(raw: string): number {
  const parsed = parseFrontmatter(raw);
  return parsed.ok ? raw.length - parsed.body.length : 0;
}

export function parseFrontmatter(raw: string): FrontmatterParse {
  const open = OPEN.exec(raw);
  if (open === null) return plain(raw);

  const rest = raw.slice(open[0].length);

  let yamlText: string;
  let body: string;
  const atStart = CLOSE_AT_START.exec(rest);
  if (atStart !== null) {
    yamlText = "";
    body = rest.slice(atStart[0].length);
  } else {
    const close = CLOSE_AFTER.exec(rest);
    // An unterminated opener is not a fence — treat the whole document as
    // body so a stray leading `---` (or a paste-in-progress) never blocks
    // a save or hides content.
    if (close === null) return plain(raw);
    yamlText = rest.slice(0, close.index);
    body = rest.slice(close.index + close[0].length);
  }

  let parsed: unknown;
  try {
    parsed = parseYaml(yamlText);
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }

  // Empty / whitespace-only frontmatter is "no metadata", not an error.
  if (parsed === null || parsed === undefined) {
    return { ok: true, frontmatter: undefined, body };
  }
  if (!isMapping(parsed)) {
    return { ok: false, error: "frontmatter must be a YAML mapping" };
  }
  return {
    ok: true,
    frontmatter: Object.keys(parsed).length === 0 ? undefined : parsed,
    body,
  };
}
