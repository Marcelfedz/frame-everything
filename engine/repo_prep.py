#!/usr/bin/env python3
"""Prepare a public GitHub repository for a Gitframe video.

    python3 engine/repo_prep.py <video-dir> <github-url> [--ref <sha|tag|branch>]

Writes <video-dir>/repo/:
  meta.json   GitHub metadata (stars, licence, dates, topics, languages, releases) + the pinned commit, with the
              date it was read. Every number a video says about the repo comes from here or from src/.
  src/        shallow clone pinned to that commit. DATA ONLY: never run, install or import anything from it.
              Cloned with symlinks off, hooks off and LFS smudge off.
  README.md   copy of the root README (plus README.*.md variants listed in meta.json)
  tree.txt    every tracked path with its size in bytes
  files.json  [{path, bytes, lines}] for text files under 2 MB

Needs git and an authenticated gh CLI.
"""
import json, os, re, subprocess, sys, datetime, pathlib, shutil

def sh(*args, cwd=None, check=True, env=None):
    r = subprocess.run(args, cwd=cwd, capture_output=True, text=True, env=env)
    if check and r.returncode != 0:
        sys.exit(f"repo_prep: {' '.join(args[:3])}… failed: {r.stderr.strip()[:400]}")
    return r.stdout

def gh(path):
    return json.loads(sh("gh", "api", "-H", "Accept: application/vnd.github+json", path))

def main():
    a = sys.argv[1:]
    if len(a) < 2:
        sys.exit(__doc__)
    out, url = pathlib.Path(a[0]).resolve(), a[1]
    ref = a[a.index("--ref") + 1] if "--ref" in a else None
    m = re.match(r"^(?:https?://)?github\.com/([\w.-]+)/([\w.-]+?)(?:\.git)?/?(?:[#?].*)?$", url.strip())
    if not m:
        sys.exit("repo_prep: expected https://github.com/<owner>/<repo>")
    owner, name = m.group(1), m.group(2)
    full = f"{owner}/{name}"
    rd = out / "repo"
    rd.mkdir(parents=True, exist_ok=True)

    info = gh(f"repos/{full}")
    if info.get("private"):
        sys.exit("repo_prep: private repository — Gitframe only explains public repos")
    langs = gh(f"repos/{full}/languages")
    try:
        rels = gh(f"repos/{full}/releases?per_page=5")
    except SystemExit:
        rels = []
    ref = ref or info["default_branch"]
    commit = gh(f"repos/{full}/commits/{ref}")
    sha = commit["sha"]

    src = rd / "src"
    if not (src / ".git").exists() or sh("git", "rev-parse", "HEAD", cwd=src, check=False).strip() != sha:
        if src.exists():
            shutil.rmtree(src)
        src.mkdir()
        env = dict(os.environ, GIT_LFS_SKIP_SMUDGE="1", GIT_TERMINAL_PROMPT="0")
        cfg = ["-c", "core.symlinks=false", "-c", "core.hooksPath=/dev/null", "-c", "advice.detachedHead=false"]
        sh("git", *cfg, "init", "-q", cwd=src, env=env)
        sh("git", *cfg, "remote", "add", "origin", f"https://github.com/{full}.git", cwd=src, env=env)
        sh("git", *cfg, "fetch", "-q", "--depth", "1", "origin", sha, cwd=src, env=env)
        sh("git", *cfg, "checkout", "-q", "FETCH_HEAD", cwd=src, env=env)

    paths = sh("git", "ls-files", "-z", cwd=src).split("\0")
    tree, files = [], []
    for p in filter(None, paths):
        f = src / p
        if f.is_symlink() or not f.is_file():
            continue
        b = f.stat().st_size
        tree.append(f"{b:>10}  {p}")
        if b < 2_000_000:
            try:
                txt = f.read_text("utf-8")
                files.append({"path": p, "bytes": b, "lines": txt.count("\n") + (1 if txt and not txt.endswith("\n") else 0)})
            except (UnicodeDecodeError, OSError):
                pass
    (rd / "tree.txt").write_text("\n".join(tree) + "\n")
    (rd / "files.json").write_text(json.dumps(files, indent=1))

    readmes = sorted(p for p in paths if re.match(r"^readme([._-][\w-]+)?\.(md|markdown|rst|txt)$", p, re.I))
    root_readme = next((p for p in readmes if re.match(r"^readme\.(md|markdown|rst|txt)$", p, re.I)), readmes[0] if readmes else None)
    if root_readme:
        shutil.copyfile(src / root_readme, rd / "README.md")

    meta = {
        "repo": full,
        "url": info["html_url"],
        "description": info.get("description"),
        "homepage": info.get("homepage"),
        "license": (info.get("license") or {}).get("spdx_id"),
        "stars": info["stargazers_count"],
        "forks": info["forks_count"],
        "watchers": info.get("subscribers_count"),
        "open_issues": info["open_issues_count"],
        "created": info["created_at"],
        "pushed": info["pushed_at"],
        "default_branch": info["default_branch"],
        "topics": info.get("topics", []),
        "language": info.get("language"),
        "languages_bytes": langs,
        "size_kb": info.get("size"),
        "archived": info.get("archived"),
        "releases": [{"tag": r["tag_name"], "name": r.get("name"), "published": r.get("published_at")} for r in rels],
        "commit": {"sha": sha, "date": commit["commit"]["committer"]["date"], "message": commit["commit"]["message"].split("\n")[0],
                   "url": f"https://github.com/{full}/tree/{sha}"},
        "readme": root_readme,
        "readmes": readmes,
        "tracked_files": len(tree),
        "checked": datetime.date.today().isoformat(),
    }
    (rd / "meta.json").write_text(json.dumps(meta, indent=2, ensure_ascii=False))
    print(f"{full} @ {sha[:10]} ({meta['commit']['date'][:10]}) — {meta['stars']:,} stars, {meta['license']}, {len(tree)} files, readme {root_readme}")

if __name__ == "__main__":
    main()
