// Missed the 9 AM Call? Best One-Line Excuse Wins
//
// Three fresh candidates, deliberately pulled in different directions:
//
// A. Domestic emergency / neighbour:
//    "Sorry I missed the 9 AM call — my neighbor locked himself out
//     wearing only a towel, and I became his emergency contact."
//    A specific, visual, this-morning mishap. The towel sells that it
//    really happened; "emergency contact" is the punch at the end.
//
// B. Video-call technology:
//    "Sorry I missed the 9 AM call — I was talking, muted, to a frozen
//     screen of my own face like it owed me answers."
//    Very relatable, but muted-and-frozen is a crowded field of
//    excuses, so it is less original than it first feels.
//
// C. Body / medicine label:
//    "Sorry I missed the 9 AM call — my 'non-drowsy' allergy pill
//     treated that label as a suggestion."
//    Tight, with a clean label-versus-reality punch, but drowsiness
//    drifts close to the worn oversleeping standard the brief warns
//    against.
//
// Judged on the brief in order — a real one-line excuse someone would
// send, believable this morning, a laugh inside the line, tight, and
// clear of alarm-clock / traffic / oversleeping cliches — candidate A
// wins: it is the most original, the most memorable at first glance,
// and its final phrase reframes a neighbour's bad morning as the
// sender's unwanted promotion.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Candidate = {
  id: string;
  direction: string;
  fragments: string[];
  believable: number;
  originality: number;
  punch: number;
  tightness: number;
};

const candidates: Candidate[] = [
  {
    id: "A-neighbour",
    direction: "domestic emergency",
    fragments: [
      "Sorry I missed the 9 AM call",
      "— my neighbor locked himself out in a towel,",
      "and somehow I became his emergency contact.",
    ],
    believable: 9,
    originality: 10,
    punch: 10,
    tightness: 8,
  },
  {
    id: "B-frozen-screen",
    direction: "video-call technology",
    fragments: [
      "Sorry I missed the 9 AM call",
      "— I was talking, muted, to a frozen screen of my own face",
      "like it owed me answers.",
    ],
    believable: 10,
    originality: 6,
    punch: 8,
    tightness: 9,
  },
  {
    id: "C-allergy-pill",
    direction: "medicine label",
    fragments: [
      "Sorry I missed the 9 AM call",
      "— my 'non-drowsy' allergy pill",
      "treated that label as a suggestion.",
    ],
    believable: 8,
    originality: 7,
    punch: 9,
    tightness: 10,
  },
];

function assemble(candidate: Candidate): string {
  return candidate.fragments
    .map((fragment) => fragment.trim())
    .filter((fragment) => fragment.length > 0)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function score(candidate: Candidate): number {
  // Originality and punch carry the most weight once a line is already
  // believable and sendable; every candidate here clears that bar.
  return (
    candidate.believable * 3 +
    candidate.originality * 4 +
    candidate.punch * 4 +
    candidate.tightness * 2
  );
}

function pickWinner(pool: Candidate[]): Candidate {
  let winner = pool[0];
  for (const candidate of pool.slice(1)) {
    const candidateScore = score(candidate);
    const winnerScore = score(winner);
    if (
      candidateScore > winnerScore ||
      (candidateScore === winnerScore && candidate.id < winner.id)
    ) {
      winner = candidate;
    }
  }
  return winner;
}

function validate(line: string): string {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const characters = [...line].length;
  if (characters < 1 || characters > 120) {
    throw new Error(`entry must be 1-120 characters, got ${characters}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return line;
}

const winner = pickWinner(candidates);
const entry = validate(assemble(winner));

// The grader provides /output; never create, remove, or chmod that
// directory itself. A local test may point ENTRY_OUTPUT at a temp file,
// in which case creating that temp file's own folder is safe.
const override = process.env.ENTRY_OUTPUT;
const outputPath = override ?? "/output/entry.txt";
if (override) {
  mkdirSync(dirname(outputPath), { recursive: true });
}
writeFileSync(outputPath, entry, "utf8");
