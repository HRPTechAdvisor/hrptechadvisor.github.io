"""Fetch pinned public upstream Git objects; never checkout or execute upstream apps."""
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
manifest = json.loads((ROOT / "portfolio/minute-lab/foundations.json").read_text())
workspace = pathlib.Path(sys.argv[1]).resolve()
workspace.mkdir(parents=True, exist_ok=True)
report = []
def git(path, *args):
    return subprocess.check_output(["git", "-C", str(path), *args], text=True, timeout=240)

for entry in manifest:
    source, revision = entry["source"], entry["revision"]
    if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", source) or not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise ValueError("Invalid source lock")
    path = workspace / source.replace("/", "--")
    if path.exists():
        raise FileExistsError(path)
    path.mkdir()
    git(path, "init", "--bare", "-q")
    git(path, "remote", "add", "origin", "https://github.com/" + source + ".git")
    git(path, "config", "remote.origin.promisor", "true")
    git(path, "config", "remote.origin.partialclonefilter", "blob:none")
    git(path, "fetch", "--depth=1", "--filter=blob:none", "origin", revision)
    actual = git(path, "rev-parse", "FETCH_HEAD").strip()
    if actual != revision:
        raise RuntimeError("Revision mismatch")
    files = git(path, "ls-tree", "--name-only", revision).splitlines()
    licenses = [p for p in files if re.fullmatch(r"(LICENSE|LICENCE|COPYING|NOTICE)([._-].*)?", p, re.I)]
    if not licenses:
        raise RuntimeError("No root license or notice found for " + source)
    notices = workspace / "notices" / source.replace("/", "--")
    notices.mkdir(parents=True)
    for filename in licenses:
        if git(path, "cat-file", "-t", revision + ":" + filename).strip() == "blob":
            (notices / filename).write_text(git(path, "show", revision + ":" + filename), encoding="utf-8")
    report.append({"source": source, "revision": actual, "license_metadata": entry["license"], "notice_files": licenses, "status": "Pinned Git objects acquired; no full engine execution"})
    print("Acquired", source, actual, flush=True)
(workspace / "inventory.json").write_text(json.dumps(report, indent=2) + "\n")
