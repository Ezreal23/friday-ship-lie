// The Friday Ship Lie-Off — one line, 140 chars or fewer.
// The most convincing lie a developer tells themselves right before
// shipping on a Friday, as it would arrive in a release-day chat.
//
// The line: the canonical Friday self-deception — "I'll fix it Monday" —
// plus a turn on the scapegoat: Monday-me, personified as a genius who
// loves surprises. The Friday context is explicit ("It's Friday, so..."),
// the lie is the exact words of a tired shipper, and the punch lands on
// the last two words. No off-by-one, no works-on-my-machine.
const line =
  "It's Friday, so if it breaks, I'll fix it Monday — and Monday-me is a genius who loves surprises.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 140, `entry must be 140 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/^[A-Za-z']/.test(trimmed), "entry must start with a word character");
ok(/Friday/i.test(trimmed), "entry must be about a Friday ship");
ok(/Monday/i.test(trimmed), "entry must name the deferred fix day");
ok(!/\b(off-by-one|works on my machine)\b/i.test(trimmed), "entry must avoid the stale angles");
ok(
  /surprises\.$/.test(trimmed),
  "entry must end on the punch (the last word is the payoff)"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
