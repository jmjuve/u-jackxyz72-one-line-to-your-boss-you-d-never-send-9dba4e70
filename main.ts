// The Unsent Draft — one line to a boss, chosen the way the brief judges it.
//
// Every office worker keeps a drafts folder full of honesty. This program
// keeps six of those drafts, scores each against the published criteria
// (a real boss moment, humour in one read, specificity over generic gripes,
// relatability, no-consequences honesty), throws out anything that breaks
// the 1-200 character gate, and sends exactly one line to /output/entry.txt.
// Deterministic: same drafts, same winner, every run. No network, no deps.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';

interface Draft {
  line: string;
  // Hand-scored 0-10 against the brief, most important criterion first.
  bossMoment: number; // is it plainly said TO a boss about a named moment?
  humour: number; // lands in one read, punchline last
  specificity: number; // one true detail, not "my boss is annoying"
  relatability: number; // typed-and-deleted by every reader at least once
  honesty: number; // no-consequences candour, not corporate-safe
}

const DRAFTS: Draft[] = [
  {
    line: "You gave the promotion to your nephew and the work to me, which is efficient: he got the title, I got the job, and you got to call it merit.",
    bossMoment: 10,
    humour: 9,
    specificity: 10,
    relatability: 9,
    honesty: 10,
  },
  {
    line: "Love how my idea needed your name on it to survive the all-hands; next quarter I'll pitch it as your nephew so it gets promoted too.",
    bossMoment: 10,
    humour: 9,
    specificity: 9,
    relatability: 8,
    honesty: 9,
  },
  {
    line: "Your 'quick question' at 6pm on Friday ate my whole weekend, so I've billed the hours to the meeting that could have been this message.",
    bossMoment: 9,
    humour: 8,
    specificity: 9,
    relatability: 10,
    honesty: 8,
  },
  {
    line: "Congrats on turning 'per my last email' into a management style: ignore it, then call a meeting to ask me to resend it.",
    bossMoment: 9,
    humour: 8,
    specificity: 8,
    relatability: 9,
    honesty: 8,
  },
  {
    line: "Your feedback sandwich had no filling, so I ate the compliment, skipped the criticism, and I'm still the one on a performance plan.",
    bossMoment: 9,
    humour: 8,
    specificity: 8,
    relatability: 8,
    honesty: 9,
  },
  {
    line: "Next 2am 'quick question' gets my out-of-office and a photo of me asleep, captioned: per my last dream.",
    bossMoment: 9,
    humour: 9,
    specificity: 8,
    relatability: 8,
    honesty: 9,
  },
  {
    line: "You renamed final_v7_REAL to final_v8 and called it leadership; my performance review is just your calendar with my name on it.",
    bossMoment: 9,
    humour: 7,
    specificity: 10,
    relatability: 7,
    honesty: 8,
  },
];

// The gate, exactly as published: UTF-8 text, 1-200 characters, not only
// white space. One line means one line: no embedded newline sneaks through.
function passesGate(line: string): boolean {
  const chars = [...line].length;
  return chars >= 1 && chars <= 200 && line.trim().length > 0 && !line.includes('\n');
}

// Brevity pocket: full marks between 90 and 160 characters, where a line
// has room for one true detail and still stops before it explains itself.
function brevity(line: string): number {
  const chars = [...line].length;
  if (chars >= 90 && chars <= 160) return 10;
  if (chars < 90) return Math.max(0, 10 - (90 - chars) / 9);
  return Math.max(0, 10 - (chars - 160) / 6);
}

// Weights follow the brief's order: boss moment first, then humour,
// specificity, relatability, honesty; brevity only breaks near-ties.
function score(draft: Draft): number {
  return (
    5 * draft.bossMoment +
    4 * draft.humour +
    3 * draft.specificity +
    2 * draft.relatability +
    2 * draft.honesty +
    1 * brevity(draft.line)
  );
}

const eligible = DRAFTS.filter((draft) => passesGate(draft.line));
if (eligible.length === 0) {
  throw new Error('every draft broke the gate; the boss wins this round');
}

// Highest score wins; an exact tie goes to the shorter line, mirroring the
// competition's own tie-break, so the choice never depends on array order
// alone.
eligible.sort(
  (a, b) => score(b) - score(a) || [...a.line].length - [...b.line].length,
);
const winner = eligible[0].line;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', winner + '\n', 'utf8');
chmodSync('/output/entry.txt', 0o644);

console.log(winner);
console.log(`(${[...winner].length} characters, gate: 1-200, drafts judged: ${eligible.length})`);
