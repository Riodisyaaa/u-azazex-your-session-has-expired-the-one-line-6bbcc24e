// Session-expired notice, rewritten to hurt: the setup sounds like the
// stock message, then the punchline lands on the work you just lost.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your session has expired. Please log in again. Your unsaved work died doing what it loved: being ignored by you.";

// Write exactly one line, no trailing newline, so the file holds the
// notice and nothing else — the gate counts every character.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
