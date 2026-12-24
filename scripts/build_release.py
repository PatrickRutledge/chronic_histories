"""Build the downloadable dataset package from a commit.

    python -I scripts/build_release.py --version 0.3.0 [--commit HEAD] [--out DIR]

Writes to .work/release/<version>/ (or --out):

- chronos-archive-<version>.zip            records in the modern date frame
- chronos-archive-<version>-true-date.zip  the same records in the true-date frame
- manifest.csv, README.md                  also inside the first archive
- SHA256SUMS

Files are read from the commit, not the working folder, so local edits and line-ending settings
cannot change the result: the same commit and version always give the same bytes. Records flagged
recent_death in manifest.csv are left out (docs/release/publishing.md). HTML pages and full
validator reports are left out too; the pages are on the site.
"""
import argparse
import collections
import csv
import hashlib
import io
import json
import re
import subprocess
import sys
import tarfile
import zipfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
EXCLUDED_FLAG = "recent_death"
BANNER = "SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD"
SHARED = ["LICENSE", "LICENSE-DATA", "LICENSE-CODE", "NOTICE.md", "COMMERCIAL-USE.md", "CITATION.cff",
          "schema/case.schema.json", "docs/date-shifting.md", "docs/validation.md"]
CARD = "docs/release/dataset-card.md"
ZIP_DATE = (1980, 1, 1, 0, 0, 0)
RECORD_FILE = re.compile(
    r"case\.json|sources\.md|terminology\.md"
    r"|generated/(ccda\.xml|ccda/[^/]+\.xml|fhir-bundle\.json|ips-bundle\.json|notes/[^/]+\.md"
    r"|provenance\.csv|conformance/summary\.json)")
TRUE_DATE_FILE = re.compile(
    r"generated/true-date/(case\.json|ccda\.xml|ccda/[^/]+\.xml|fhir-bundle\.json|ips-bundle\.json"
    r"|notes/[^/]+\.md|provenance\.csv)")
REQUIRED = ["case.json", "sources.md", "terminology.md", "generated/ccda.xml",
            "generated/fhir-bundle.json", "generated/ips-bundle.json", "generated/provenance.csv"]


def read_commit(commit):
    """Every wanted file in the commit, by path, exactly as Git stores it."""
    command = ["git", "-c", "core.autocrlf=false", "archive", "--format=tar", commit, "--",
               "cases", "pilots", "manifest.csv", CARD, *SHARED]
    files = {}
    with subprocess.Popen(command, cwd=REPO, stdout=subprocess.PIPE) as process:
        with tarfile.open(fileobj=process.stdout, mode="r|") as tar:
            for member in tar:
                parts = member.name.split("/", 2)
                if parts[0] in ("cases", "pilots"):
                    if len(parts) < 3 or not (RECORD_FILE.fullmatch(parts[2]) or TRUE_DATE_FILE.fullmatch(parts[2])):
                        continue
                if member.isfile():
                    files[member.name] = tar.extractfile(member).read()
        process.stdout.read()
    if process.returncode:
        sys.exit("git archive failed")
    return files


def write_zip(path, entries):
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
        for name in sorted(entries):
            info = zipfile.ZipInfo(name, ZIP_DATE)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.create_system = 3
            info.external_attr = 0o644 << 16
            archive.writestr(info, entries[name])


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--version", required=True)
    parser.add_argument("--commit", default="HEAD")
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    out = args.out or REPO / ".work" / "release" / args.version
    out.mkdir(parents=True, exist_ok=True)

    files = read_commit(args.commit)
    citation = files["CITATION.cff"].decode("utf-8")
    if not re.search(rf"^version: {re.escape(args.version)}$", citation, re.M):
        sys.exit(f"CITATION.cff does not say version {args.version}")

    rows = list(csv.DictReader(io.StringIO(files["manifest.csv"].decode("utf-8-sig"))))
    kept = [row for row in rows if EXCLUDED_FLAG not in row["flags"].split("; ")]
    not_passing = [row["case_id"] for row in kept if not row["conformance"].startswith("pass")]
    if not kept or not_passing:
        sys.exit(f"Records without a current conformance pass: {not_passing}")

    root = f"chronos-archive-{args.version}"
    main_entries, true_entries = {}, {}
    paths = {row["path"] for row in kept}
    for name, content in files.items():
        parts = name.split("/", 2)
        if "/".join(parts[:2]) in paths:
            target = true_entries if parts[2].startswith("generated/true-date/") else main_entries
            target[f"{root}/{name}"] = content
    for row in kept:
        missing = [name for name in REQUIRED if f"{root}/{row['path']}/{name}" not in main_entries]
        if missing:
            sys.exit(f"{row['case_id']} is missing {missing}")
        case = json.loads(main_entries[f"{root}/{row['path']}/case.json"])
        if case["record_classification"]["banner"] != BANNER:
            sys.exit(f"{row['case_id']} has no synthetic-record banner")

    manifest = io.StringIO(newline="")
    writer = csv.DictWriter(manifest, fieldnames=rows[0].keys(), lineterminator="\n")
    writer.writeheader()
    writer.writerows(kept)
    manifest = manifest.getvalue().encode("utf-8")

    def tally(column):
        return ", ".join(f"{count} {value}" for value, count in
                         collections.Counter(row[column] for row in kept).most_common())

    true_date = sum(name.endswith("/true-date/case.json") for name in true_entries)
    values = {
        "version": args.version,
        "records": len(kept),
        "working_set": len(rows),
        "left_out": len(rows) - len(kept),
        "true_date": true_date,
        "sex": tally("sex"),
        "era": tally("era"),
        "american": sum(row["nationality"] == "American" for row in kept),
    }
    card = re.sub(r"\{\{(\w+)\}\}", lambda match: str(values[match[1]]), files[CARD].decode("utf-8")).encode("utf-8")

    # The archives carry the card without the YAML header that Hugging Face reads.
    plain_card = re.sub(rb"\A---\n.*?\n---\n+", b"", card, flags=re.S)
    for entries in (main_entries, true_entries):
        entries[f"{root}/README.md"] = plain_card
        entries[f"{root}/manifest.csv"] = manifest
        for name in SHARED:
            entries[f"{root}/{name}"] = files[name]

    outputs = [f"{root}.zip", f"{root}-true-date.zip", "manifest.csv", "README.md"]
    write_zip(out / outputs[0], main_entries)
    write_zip(out / outputs[1], true_entries)
    (out / "manifest.csv").write_bytes(manifest)
    (out / "README.md").write_bytes(card)
    sums = "".join(f"{hashlib.sha256((out / name).read_bytes()).hexdigest()}  {name}\n" for name in outputs)
    (out / "SHA256SUMS").write_bytes(sums.encode())

    print(f"{len(kept)} records ({true_date} with a true-date version), {len(rows) - len(kept)} left out")
    for name in outputs:
        print(f"{(out / name).stat().st_size / 1e6:8.1f} MB  {name}")
    print(out)


if __name__ == "__main__":
    main()
