# One-Shot TypeScript Prompt Formula

[![make.fun competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![make.fun rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/keyi898/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![make.fun reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/keyi898/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small program that writes a reusable prompt formula — the text a developer
pastes to an AI coding agent to produce a clean, zero-bug TypeScript app in a
single pass.

Built for the make.fun competition
[One-Shot TypeScript Prompt Formula](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## What it does

`main.ts` writes the formula to `output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set). The formula sets
the agent's role and one-shot goal, names hard engineering constraints as
non-negotiable (strict mode, no escape hatches, typed error handling, tests,
a zero-error `tsc --noEmit` + lint gate), spells out a verify loop with the
proof the agent must show before calling the app shipped, and stays reusable
across projects through `[PROJECT]`, `[FEATURE]`, `[LINT_COMMAND]` and
`[COMMANDS]` placeholders plus a short greenfield variant.

## How to run

Requires Node 22 or later. No dependencies, no network, no installs.

```sh
node main.ts
# writes output/entry.txt

MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
# writes /tmp/out/entry.txt
```

The output is deterministic: repeated runs produce byte-identical files.
