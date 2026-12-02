import * as fs from "node:fs";

// One line selling sunscreen to a vampire.
// The pitch is "vampire-tested" — the same trust language as
// "dermatologist-tested", but for the undead — and the payoff is a
// beach day that ends with a sunburn instead of a chalk outline:
// the vampire walks away from the sun, which is exactly what the
// sunscreen is for. No coffin, mirror or garlic joke; the vampire is
// named outright and the sunscreen does the saving.
const text =
  "SPF 50, vampire-tested: your next beach day ends with a sunburn, not a chalk outline.";

// Gate: one line, 1-199 characters, UTF-8, not only whitespace.
// The line is 85 characters, all ASCII, so it is 85 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a smaller text wins an exact tie on the leaderboard.
if (text.length !== 85) {
  throw new Error(`Expected the 85-character line, got ${text.length}`);
}
if (text.length < 1 || text.length > 199) {
  throw new Error(`Expected 1-199 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
