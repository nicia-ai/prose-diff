// @ts-check
import vitest from "@vitest/eslint-plugin";
import eslint from "@eslint/js";
import configPrettier from "eslint-config-prettier";
import functional from "eslint-plugin-functional";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";

// Shape mirrors @typegraph/eslint-config's "library" preset (strict +
// stylistic type-checked typescript-eslint, eslint-plugin-functional,
// import sort, vitest for tests), inlined because this is a single-package
// repo with no workspace to host a shared config package.
//
// Deliberately WITHOUT eslint-plugin-unicorn and WITHOUT
// tseslint.configs.recommendedTypeChecked, unlike TypeGraph's own config:
// this package's src/ is a verbatim lift from Corpus (see AGENTS.md /
// mission — algorithms and formatting unchanged), and Corpus's own
// long-standing eslint config (strictTypeChecked + stylisticTypeChecked,
// no unicorn, no recommendedTypeChecked) is what that code was written
// and reviewed against. Adding unicorn or recommendedTypeChecked here
// would force cosmetic-only rewrites of code this repo is not supposed to
// change.

const ignores = [
  "coverage/**",
  "dist/**",
  "node_modules/**",
  "eslint.config.mjs",
  "*.config.ts",
  "*.config.mjs",
];

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  configPrettier,
  functional.configs.externalTypeScriptRecommended,

  { ignores },
  {
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
  },
  { plugins: { "simple-import-sort": simpleImportSort } },
  {
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        { allowNumber: true },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      "@typescript-eslint/no-non-null-assertion": "error",
      // block-parse's mdast switch is a deliberate node-kind allowlist
      // (frontmatter/definition/footnote nodes carry no anchorable body
      // content and are skipped by design, documented at the call site) —
      // not an oversight. `functional.configs.externalTypeScriptRecommended`
      // is the only thing in this config that turns the rule on; Corpus's
      // own eslint config (which this file was written and reviewed
      // against) never enabled it.
      "@typescript-eslint/switch-exhaustiveness-check": "off",
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },
  {
    files: ["tests/**/*.ts"],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/expect-expect": "off",
      // Property tests narrow a discriminated union before asserting on
      // its variant-specific fields — the conditional IS the narrowing.
      "vitest/no-conditional-expect": "off",
    },
  },
);
