"""Fetch source snapshots only. Does not install, build, execute, or merge upstream code."""
import json, pathlib, subprocess, tempfile, tarfile, hashlib, sys
from datetime import datetime, timezone

root = pathlib.Path(__file__).resolve().parent
catalog = json.loads((root / "sources.json").read_text())
output = root / "snapshots"
output.mkdir(exist_ok=True)
results = []
for item in catalog["candidates"]:
    repo = item["repo"]
    name = repo.replace("/", "--")
    try:
        with tempfile.TemporaryDirectory() as tmp:
            dest = pathlib.Path(tmp) / "repo"
            subprocess.run(["git", "-c", "core.hooksPath=/dev/null", "clone", "--depth", "1", "--no-tags", "--no-checkout", "https://github.com/" + repo + ".git", str(dest)], check=True, timeout=600)
            rev = subprocess.check_output(["git", "-C", str(dest), "rev-parse", "HEAD"], text=True).strip()
            paths = subprocess.check_output(["git", "-C", str(dest), "ls-tree", "-r", "--name-only", "HEAD"], text=True).splitlines()
            licenses = [p for p in paths if pathlib.PurePosixPath(p).name.lower().startswith(("license","licence","copying","notice"))]
            if not licenses:
                raise ValueError("No license or notice files found; manual review required")
            archive = output / (name + "-" + rev[:12] + ".tar.gz")
            subprocess.run(["git", "-C", str(dest), "archive", "--format=tar.gz", "--output=" + str(archive), "HEAD"], check=True, timeout=600)
            digest = hashlib.file_digest(archive.open("rb"), "sha256").hexdigest()
            results.append({**item,"commit":rev,"archive":archive.name,"sha256":digest,"bytes":archive.stat().st_size,"license_paths":licenses,"status":"downloaded"})
    except Exception as e:
        results.append({**item,"status":"failed","error":str(e)})
    print(repo, results[-1]["status"], flush=True)
(output / "manifest.json").write_text(json.dumps({"collected_at":datetime.now(timezone.utc).isoformat(),"results":results},indent=2))
if not any(r["status"]=="downloaded" for r in results):
    sys.exit("No source snapshots collected")
