# tree-sitter-taskpaper

A minimal [tree-sitter](https://tree-sitter.github.io/) grammar for the
[TaskPaper](https://www.taskpaper.com/) outline format, used by the
[`zed-taskpaper`](https://github.com/cognociente/zed-taskpaper) Zed extension to
register the TaskPaper language.

This grammar is intentionally a **stub**: it parses a document as a flat
sequence of lines. All structural intelligence (outline, folding, completion,
hover, diagnostics) is provided by the `taskpaper-lsp` language server, not by
this grammar. Real syntax-highlighting node types (task/project/note/tag) are a
later refinement.

## Build

```sh
npx tree-sitter generate
npx tree-sitter parse example.taskpaper
```

The generated parser lives in `src/`.
