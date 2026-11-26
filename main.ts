// gps-shortcut-v2 — make.fun entry for "The GPS Swears It Was a Shortcut".
// The GPS's own one-line excuse, in its own voice.
// Beat 1: the map routes us through a wedding. Beat 2: the priest asks.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PICK =
  "The map routed us through a wedding just as the priest asked if anyone objected. I objected. The groom has not stopped smiling since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
if (PICK.length < 1 || PICK.length > 200) {
  throw new Error(`pick is ${PICK.length} characters, gate is 1-200`);
}
writeFileSync(target, PICK, "utf8");
chmodSync(target, 0o644);
