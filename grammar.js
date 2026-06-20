/**
 * Minimal tree-sitter grammar for TaskPaper — Phase 1 stub.
 *
 * This is deliberately the DUMBEST grammar that generates with zero conflicts:
 * a document is just a sequence of lines. Its only purpose is to satisfy Zed's
 * "a language needs a grammar" requirement so the TaskPaper language registers
 * and the language server attaches.
 *
 * All real intelligence — outline, folding, completion, hover, diagnostics —
 * comes from the `taskpaper-lsp` Go server, NOT from this grammar. Syntax
 * highlighting is therefore flat until Phase 2.1 fleshes this out into real
 * task/project/note/tag classification (see skills/tree-sitter-minimal-grammar).
 *
 * To build:  npx tree-sitter generate
 * Publish the generated parser to its own repo and reference its commit from
 * the Zed extension's extension.toml ([grammars.taskpaper]).
 */
module.exports = grammar({
  name: 'taskpaper',

  rules: {
    document: $ => repeat($.line),
    line: $ => /[^\n]*\n?/,
  },
});
