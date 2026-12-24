// Decides how much CI has to run for a change (.github/workflows/ci.yml).
//   node scripts/ci_scope.mjs <base-commit>   # prints "full" or "light" for base..HEAD
// "light": every changed file is listed below, and no record is built from any of them, so checking
// manifest.csv and the main and landing pages is enough. Anything else, including a file this list
// does not know, a missing base commit or an empty change, is "full".
import { execFileSync } from "node:child_process";

const LIGHT = [
  /^(index|start|more-than)\.html$/,
  /^manifest\.csv$/,
  /^assets\/(?!portraits\/)/, // the FHIR and IPS files name each portrait and its credit
  /^docs\//,
  /^chronos_artwork\//,
  /^outputs\//,
  /^[^/]+\.(md|xlsx)$/,
  /^LICENSE(-CODE|-DATA)?$/,
  /^scripts\/lib\/(start|more_than)_page\.mjs$/,
  /^\.github\/workflows\/pages\.yml$/
];

const scope = (files) => {
  const unknown = files.filter((file) => !LIGHT.some((pattern) => pattern.test(file)));
  if (!files.length) return ["full", "no changed files found"];
  if (unknown.length) return ["full", `${unknown.length} of ${files.length} changed files can affect records, for example ${unknown[0]}`];
  return ["light", `none of the ${files.length} changed files can affect records`];
};

let result;
const base = process.argv[2];
if (!/^[0-9a-f]{40}$/.test(base ?? "") || /^0+$/.test(base)) {
  result = ["full", "no base commit to compare with"];
} else {
  try {
    // --no-renames lists both the old and the new path of a moved file.
    const out = execFileSync("git", ["diff", "--name-only", "--no-renames", "-z", base, "HEAD"], { encoding: "utf8", maxBuffer: 1 << 28 });
    result = scope(out.split("\0").filter(Boolean));
  } catch {
    result = ["full", "the base commit could not be compared"];
  }
}
console.error(`${result[0]}: ${result[1]}`);
console.log(result[0]);
