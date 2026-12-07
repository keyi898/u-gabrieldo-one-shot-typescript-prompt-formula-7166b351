// One-Shot TypeScript Prompt Formula — writes the reusable prompt formula
// to <output dir>/entry.txt (MAKEFUN_OUTPUT_DIR overrides the output dir,
// defaulting to "output" next to the working directory). Node 22, stdlib only,
// deterministic: no clock, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const FORMULA = `You are a senior TypeScript engineer. Build [PROJECT]: [FEATURE]. Ship it in one pass — production-ready, zero known bugs, no placeholders, no TODOs, no stubs.

Non-negotiable rules:
- Strict mode on. No \`any\`, no \`@ts-ignore\` / \`@ts-expect-error\`, no \`!\` non-null assertions, no \`as unknown\` casts. Type every boundary: inputs, outputs, errors.
- Handle every failure explicitly with typed errors. Never swallow an error or log-and-continue.
- Test every new behaviour; nothing ships untested.
- Run \`tsc --noEmit\` and [LINT_COMMAND]. Both must pass with zero errors and zero warnings before you say done.

Verify loop: build → test → fix → re-run until green, then paste the passing build and test output as proof. If a check fails, fix the cause — never weaken the check.

Variants: [COMMANDS] lists this project's exact build, test and lint commands. Fill in the brackets per project, then paste as-is. Greenfield: delete the [COMMANDS] line.`;

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA + "\n", "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${FORMULA.length} characters)`);
