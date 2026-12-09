import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of comedy about Wi-Fi passwords: the password is named after
// the entrant's therapist, and the punchline turns on the double meaning
// of "drops the connection" — emotional and network at once.
const JOKE =
  "I named the Wi-Fi password after my therapist — she's the only one in this house who never drops the connection.";

function resolveOutputDir(): string {
  const dir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "";
  if (dir.trim() === "") {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

const outputDir = resolveOutputDir();
if ([...JOKE].length < 1 || [...JOKE].length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${[...JOKE].length}`);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE, "utf8");
