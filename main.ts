// One Word Monday entry: "again"
// Monday's defining feeling is the repeat — the week starting over,
// the alarm, the inbox, the routine, all of it again. One short word,
// instantly recognised, fresh rather than the obvious "tired" or "ugh",
// with deadpan wit, and it needs no explanation to stand on its own.
// Written with no trailing newline so the text stays as small as possible.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY = "again";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, ENTRY, "utf8");
