// Splits the records into parts that CI checks at the same time (.github/workflows/ci.yml), and
// proves afterwards that no record was left out.
//   node scripts/ci_records.mjs list <part> <parts>     # the folders of one part, parts counted from 0
//   node scripts/ci_records.mjs verify <folder> [root]  # every record is in the part files exactly once
// "verify" takes the records from git and not from the folders on disk, so that it does not repeat a
// mistake made by "list".
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GROUPS = ["pilots", "cases", "tests/fixtures"];
const [mode, first, second] = process.argv.slice(2);
const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fail = (message) => { console.error(message); process.exit(1); };

if (mode === "list") {
  const part = Number(first), parts = Number(second);
  if (!Number.isInteger(part) || !Number.isInteger(parts) || part < 0 || part >= parts) fail("usage: list <part> <parts>, parts counted from 0");
  const records = GROUPS.flatMap((group) => {
    const dir = path.join(here, group);
    if (!existsSync(dir)) return [];
    return readdirSync(dir).filter((name) => existsSync(path.join(dir, name, "case.json"))).sort().map((name) => `${group}/${name}`);
  });
  const mine = records.filter((_, index) => index % parts === part);
  if (!mine.length) fail(`Part ${part} of ${parts} has no records.`);
  console.log(mine.join("\n"));
} else if (mode === "verify" && first) {
  const tracked = execFileSync("git", ["ls-files", "-z", "--", ...GROUPS], { cwd: second ?? here, encoding: "utf8", maxBuffer: 1 << 28 });
  const expected = tracked.split("\0").filter((file) => /^(pilots|cases|tests\/fixtures)\/[^/]+\/case\.json$/.test(file)).map((file) => path.posix.dirname(file));
  const files = readdirSync(first).filter((name) => name.endsWith(".txt"));
  const checked = files.flatMap((name) => readFileSync(path.join(first, name), "utf8").split(/\r?\n/).filter(Boolean));
  const missing = expected.filter((record) => !checked.includes(record));
  const extra = checked.filter((record, index) => !expected.includes(record) || checked.indexOf(record) !== index);
  if (!expected.length) fail("No records found in git.");
  if (missing.length) fail(`Records not checked by any part: ${missing.join(", ")}`);
  if (extra.length) fail(`Records checked twice or not in git: ${extra.join(", ")}`);
  console.log(`All ${expected.length} records were checked once, in ${files.length} parts.`);
} else {
  fail("usage: list <part> <parts> | verify <folder> [root]");
}
